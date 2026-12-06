import { test, expect } from '../helpers/fixtures.mjs';

const TITLES = ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot'];
const rows = (page) => page.locator('#library-items > li');
const row = (page, title) => rows(page).filter({ has: page.locator('h3', { hasText: title }) });
const shownTitles = (page) => rows(page).locator('h3').allTextContents();

// Saves the pieces, opens My Library and sorts it by title.
async function openLibrary(app, page) {
  await app.open({ hash: 'analysis' });
  await page.waitForFunction(() => !!window.__etude.scoreLibraryStore);
  await page.evaluate(async (titles) => {
    const store = window.__etude.scoreLibraryStore;
    for (const title of titles) await store.librarySave(new File([title], `${title}.musicxml`), { title, composer: 'Composer' });
  }, TITLES);
  await page.reload();
  const tab = page.locator('#an-tab-library');
  if (await tab.getAttribute('aria-selected') !== 'true') await tab.click();
  const details = page.locator('#score-library');
  if (!await details.evaluate((node) => node.open)) await details.locator('summary').click();
  await expect(rows(page)).toHaveCount(TITLES.length);
  await page.locator('#library-sort').selectOption('title');
  await expect.poll(() => shownTitles(page)).toEqual(TITLES);
}

// Marks each row's element, so a row that comes back can be told from a row built anew.
const markRows = (page) => page.locator('#library-items').evaluate((list) => {
  for (const node of list.children) node.dataset.benchMark = node.querySelector('h3').textContent;
});
const marks = (page) => page.locator('#library-items').evaluate((list) =>
  Array.from(list.children, (node) => node.dataset.benchMark ?? null));

test('clearing a search brings the same rows back in order, with what changed while they were hidden', async ({ app, page }) => {
  await openLibrary(app, page);
  await markRows(page);
  const search = page.locator('#library-search');
  await search.fill('alp');
  await expect.poll(() => shownTitles(page)).toEqual(['Alpha']);

  // While the other rows are hidden: a change to the shown row and a new sort order.
  await row(page, 'Alpha').locator('[data-library-action=favorite]').click();
  await expect(row(page, 'Alpha').locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#library-sort').selectOption('title');
  await page.locator('#library-sort').selectOption('composer');

  await search.fill('');
  await expect.poll(() => shownTitles(page)).toEqual(TITLES);
  expect(await marks(page)).toEqual(TITLES);
  for (const title of TITLES) {
    await expect(row(page, title).locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', String(title === 'Alpha'));
  }

  // Selecting all while filtered selects only what is shown.
  await search.fill('bra');
  await expect.poll(() => shownTitles(page)).toEqual(['Bravo']);
  await page.locator('#library-select-all').check();
  await search.press('Control+a');
  await search.press('Backspace');
  await expect.poll(() => shownTitles(page)).toEqual(TITLES);
  await expect(search).toBeFocused();
  for (const title of TITLES) {
    await expect(row(page, title).locator('[data-library-action=select]')).toBeChecked({ checked: title === 'Bravo' });
  }
  await expect(page.locator('#library-delete-selected')).toBeEnabled();
});

test('a row hidden by a search comes back with its menu closed and its editor still open', async ({ app, page }) => {
  await openLibrary(app, page);
  const search = page.locator('#library-search');

  const charlie = row(page, 'Charlie');
  await charlie.locator('[data-library-action=more]').click();
  await expect(charlie.locator('[role=menu]')).toBeVisible();
  await search.fill('delta');
  await expect.poll(() => shownTitles(page)).toEqual(['Delta']);
  await search.fill('');
  await expect.poll(() => shownTitles(page)).toEqual(TITLES);
  await expect(charlie.locator('[role=menu]')).toBeHidden();
  await expect(charlie.locator('[data-library-action=more]')).toHaveAttribute('aria-expanded', 'false');

  await charlie.locator('[data-library-action=more]').click();
  await charlie.locator('[data-library-action=edit]').click();
  const editor = charlie.locator('.score-library-editor');
  await expect(editor).toBeVisible();
  const titleField = editor.locator('input').first();
  await titleField.fill('Charlie draft');
  await search.fill('echo');
  await expect.poll(() => shownTitles(page)).toEqual(['Echo']);
  await search.fill('');
  await expect(rows(page)).toHaveCount(TITLES.length);
  await expect(editor).toBeVisible();
  await expect(titleField).toHaveValue('Charlie draft');
  await editor.locator('.score-library-editor-commit button').first().click();
  await expect(row(page, 'Charlie draft')).toHaveCount(1);
  await expect.poll(() => page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList())
    .some((item) => item.title === 'Charlie draft'))).toBe(true);
});

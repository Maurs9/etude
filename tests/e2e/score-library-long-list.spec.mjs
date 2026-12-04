import { test, expect } from '../helpers/fixtures.mjs';

const PIECES = 150;
const rows = (page) => page.locator('#library-items > li');
const row = (page, index) => rows(page).nth(index);
const title = (index) => `Piece ${String(index).padStart(3, '0')}`;

// Opens a library of many rated pieces, sorted by title. Some carry a note, so the rows differ in height.
async function openLongLibrary(app, page) {
  await app.open({ hash: 'analysis' });
  await page.waitForFunction(() => !!window.__etude.scoreLibraryStore);
  await page.evaluate(async (count) => {
    const store = window.__etude.scoreLibraryStore, ratings = [];
    for (let i = 0; i < count; i++) {
      const name = `Piece ${String(i).padStart(3, '0')}`;
      const { item } = await store.librarySave(new File([name], `${name}.musicxml`), { title: name, composer: 'Composer' });
      if (i % 7 === 3) await store.libraryUpdate(item.id, { notes: 'Slow practice, hands apart, then together. '.repeat(4) });
      ratings.push({ id: item.id, rating: { version: 1, stars: 1 + (i % 40) / 10 } });
    }
    await store.libraryUpdateLevels(ratings);
  }, PIECES);
  await page.reload();
  const tab = page.locator('#an-tab-library');
  if (await tab.getAttribute('aria-selected') !== 'true') await tab.click();
  const details = page.locator('#score-library');
  if (!await details.evaluate((node) => node.open)) await details.locator('summary').click();
  await expect(rows(page)).toHaveCount(PIECES);
  await page.locator('#library-sort').selectOption('title');
  await expect(rows(page).first().locator('h3')).toHaveText(title(0));
}

// Whether the browser draws the row's title: a row it skips is not drawn until it nears the screen.
const drawn = (locator) => locator.locator('h3').evaluate((node) => node.checkVisibility({ contentVisibilityAuto: true }));
// Whether the middle of the element is what a tap there would reach: nothing clips or covers it.
const reachable = (locator) => locator.evaluate((node) => {
  const box = node.getBoundingClientRect(), hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
  return !!hit && node.contains(hit);
});

for (const [name, size] of [['phone', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 800 }]]) {
  test(`a long library draws only the rows near the screen and keeps menus and the editor usable (${name})`, async ({ app, page }) => {
    await page.setViewportSize(size);
    await openLongLibrary(app, page);
    await expect.poll(() => drawn(row(page, PIECES - 1))).toBe(false);
    await row(page, PIECES - 1).scrollIntoViewIfNeeded();
    await expect.poll(() => drawn(row(page, PIECES - 1))).toBe(true);

    const middle = row(page, 80);
    await expect(middle.locator('h3')).toHaveText(title(80));
    await middle.locator('[data-library-action=more]').click();
    const items = middle.locator('[role=menuitem]:visible');
    await expect(items.first()).toBeVisible();
    for (const item of await items.all()) {
      await item.scrollIntoViewIfNeeded();
      expect(await reachable(item), await item.textContent()).toBe(true);
    }

    await middle.locator('[data-library-action=edit]').click();
    await expect(middle.locator('.score-library-editor')).toBeVisible();
    // The edited row comes to the top of the list, under the column headings, with Save at hand.
    await expect.poll(() => middle.evaluate((node) => {
      const list = node.closest('.score-library-scroll'), head = list.querySelector('.score-library-columns');
      return Math.abs(node.getBoundingClientRect().top - list.getBoundingClientRect().top - (head?.offsetHeight ?? 0));
    })).toBeLessThan(3);
    expect(await reachable(middle.locator('.score-library-editor-commit button').first())).toBe(true);
  });
}

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { test, expect, handleAppDialog } from '../helpers/fixtures.mjs';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function score(title = 'Library Alpha', composer = 'Composer Alpha', step = 'C') {
  return `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>${escape(title)}</work-title></work><identification><creator type="composer">${escape(composer)}</creator></identification><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${Array.from({ length: 4 }, (_, bar) => `<measure number="${bar + 1}">${bar ? '' : '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${Array.from({ length: 4 }, () => `<note><pitch><step>${step}</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>`).join('')}</measure>`).join('')}</part></score-partwise>`;
}
const file = (name, text = score()) => ({ name, mimeType: 'application/xml', buffer: Buffer.from(text) });
const rows = page => page.locator('#library-items > li');
const row = (page, title) => rows(page).filter({ has: page.locator('h2', { hasText: title }) });
async function library(page) {
  if (await page.locator('#an-back').isVisible()) {
    await page.locator('#an-back').click();
    await expect(page.locator('#an-catalog')).toBeVisible();
  }
  const libTab = page.locator('#an-tab-library');
  if (await libTab.count() && await libTab.getAttribute('aria-selected') !== 'true')
    await libTab.click();
  const details = page.locator('#score-library');
  if (!await details.evaluate(node => node.open)) await details.locator('summary').click();
}
async function settled(page) {
  await expect(page.locator('.score-library-content')).toHaveAttribute('aria-busy', 'false');
}
async function openRow(page, title) {
  await row(page, title).locator('[data-library-action=open]').click();
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await settled(page);
}

async function exportFromSettings(page) {
  await page.locator('#settingsBtn').click();
  const pending = page.waitForEvent('download');
  await page.locator('#exportBtn').click();
  const backup = await pending;
  const bytes = readFileSync(await backup.path());
  await page.locator('#drawerClose').click();
  return bytes;
}

async function selectBackup(page, bytes) {
  await page.locator('#settingsBtn').click();
  const pending = page.waitForEvent('filechooser');
  await page.locator('#importBtn').click();
  await (await pending).setFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(bytes) });
}

async function restoreLegacyLibrary(page, bytes) {
  await selectBackup(page, bytes);
  expect((await handleAppDialog(page, 'accept', { waitHidden: false })).type).toBe('confirm');
  expect((await handleAppDialog(page)).type).toBe('alert');
  await page.locator('#drawerClose').click();
}

test('a difficulty rating that completes outside Pieces is saved on return', async ({ app, page }) => {
  const title = 'Deferred rating';
  const filename = 'deferred-rating.musicxml';
  await app.open({ hash: 'today' });
  const id = await page.evaluate(async ({ xml, title, filename }) => {
    const { scoreLibraryStore } = window.__etude;
    const { item } = await scoreLibraryStore.librarySave(new File([xml], filename), { title, composer: '' });
    const gate = Promise.withResolvers();
    const originalText = File.prototype.text;
    window.__ratingRead = { count: 0, release: gate.resolve };
    File.prototype.text = async function () {
      if (this.name === filename) {
        window.__ratingRead.count++;
        await gate.promise;
      }
      return originalText.call(this);
    };
    return item.id;
  }, { xml: score(title), title, filename });
  const readRating = () => page.evaluate(async id =>
    (await window.__etude.scoreLibraryStore.libraryGet(id)).item.difficultyRating ?? null, id);

  await page.evaluate(() => window.__etude.show('analysis'));
  await library(page);
  const rating = row(page, title).locator('.score-library-rating');
  await expect(rating).toHaveAttribute('data-rated', 'false');
  await page.waitForFunction(() => window.__ratingRead.count === 1);
  await page.evaluate(() => window.__etude.show('today'));
  await expect(page.locator('#view-today')).toHaveClass(/active/);
  await page.evaluate(() => window.__ratingRead.release());
  await expect(rating).toHaveAttribute('data-rated', 'true');
  expect(await readRating()).toBeNull();

  await page.evaluate(() => window.__etude.show('analysis'));
  await expect.poll(readRating).toMatchObject({ version: 2 });
  expect(await page.evaluate(() => window.__ratingRead.count)).toBe(1);
});

test('retries a transient difficulty read failure when returning to Pieces', async ({ app, page }) => {
  const title = 'Retry rating';
  const filename = 'retry-rating.musicxml';
  const nextTitle = 'Next rating';
  await app.open();
  const id = await page.evaluate(async ({ xml, title, filename, nextXml, nextTitle }) => {
    const store = window.__etude.scoreLibraryStore;
    await store.librarySave(new File([nextXml], 'next-rating.musicxml'), { title: nextTitle, composer: '' });
    const { item } = await store.librarySave(new File([xml], filename), { title, composer: '' });
    const originalText = File.prototype.text;
    window.__retryRatingReads = 0;
    File.prototype.text = async function () {
      if (this.name === filename && ++window.__retryRatingReads === 1) throw new DOMException('Temporary read failure', 'NotReadableError');
      return originalText.call(this);
    };
    return item.id;
  }, { xml: score(title), title, filename, nextXml: score(nextTitle), nextTitle });
  const readRating = () => page.evaluate(async id =>
    (await window.__etude.scoreLibraryStore.libraryGet(id)).item.difficultyRating ?? null, id);

  await page.evaluate(() => window.__etude.show('analysis'));
  await library(page);
  await expect(row(page, nextTitle).locator('.score-library-rating')).toHaveAttribute('data-rated', 'true');
  await expect.poll(() => page.evaluate(() => window.__retryRatingReads)).toBe(1);
  expect(await readRating()).toBeNull();
  await page.evaluate(() => window.__etude.show('today'));
  await page.evaluate(() => window.__etude.show('analysis'));
  await expect.poll(readRating).toMatchObject({ version: 2 });
  expect(await page.evaluate(() => window.__retryRatingReads)).toBe(2);
});

test('on a phone a failed import is scrolled into view and says why each file failed', async ({ app, page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles([file('broken.mxl', 'not an archive'), file('notes.txt', 'text')]);
  await expect(page.locator('#library-status')).toContainText('Failed: 2.');
  await settled(page);
  const failures = page.locator('#library-failures li');
  await expect(failures).toHaveText([
    'broken.mxl: This .mxl archive couldn’t be unpacked.',
    '“notes.txt” isn’t a MIDI or MusicXML file. Use .mid, .midi, .xml, .musicxml or .mxl.',
  ]);
  const seen = node => {
    const r = node.getBoundingClientRect(), top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !!top && node.contains(top);
  };
  await expect.poll(() => page.locator('#library-status').evaluate(seen)).toBe(true);
  await expect.poll(() => failures.last().evaluate(seen)).toBe(true);
});

// WCAG contrast of two computed CSS colours (rgb()/rgba() over an opaque background).
const contrastIn = (page, fgSelector, bgSelector) => page.evaluate(([fgSel, bgSel]) => {
  const rgb = str => str.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
  const lum = c => rgb(c).map(v => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; })
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const a = lum(getComputedStyle(document.querySelector(fgSel)).color), b = lum(getComputedStyle(document.querySelector(bgSel)).backgroundColor);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}, [fgSelector, bgSelector]);

for (const theme of ['light', 'dark']) {
  test(`a failed import reads as an error in the ${theme} theme; a clean import keeps the plain status`, async ({ app, page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await app.open({ hash: 'analysis', saved: { v: 3, lang: 'en', theme, data: {} } });
    await library(page);
    const plain = await page.locator('#library-protection').evaluate(node => getComputedStyle(node).color);
    await page.locator('#library-files').setInputFiles([file('good.musicxml'), file('broken.mxl', 'not an archive')]);
    await expect(page.locator('#library-status')).toContainText('Failed: 1.');
    await settled(page);
    const look = await page.evaluate(() => {
      const status = getComputedStyle(document.getElementById('library-status'));
      const list = getComputedStyle(document.getElementById('library-failures'));
      const bad = getComputedStyle(document.documentElement).getPropertyValue('--bad').trim();
      const probe = document.createElement('i');
      probe.style.color = bad;
      document.body.append(probe);
      const badColor = getComputedStyle(probe).color;
      probe.remove();
      return { badColor, statusColor: status.color, statusWeight: status.fontWeight, listColor: list.color, border: list.borderLeftStyle, borderWidth: list.borderLeftWidth, borderColor: list.borderLeftColor };
    });
    expect(look.statusColor).toBe(look.badColor);
    expect(Number(look.statusWeight)).toBeGreaterThanOrEqual(600);
    expect(look.listColor).toBe(look.badColor);
    expect(look.listColor).not.toBe(plain);
    expect(look).toMatchObject({ border: 'solid', borderWidth: '3px', borderColor: look.badColor });
    expect(await contrastIn(page, '#library-failures', '#score-library')).toBeGreaterThanOrEqual(4.5);
    expect(await contrastIn(page, '#library-status', '#score-library')).toBeGreaterThanOrEqual(4.5);

    // The next import without failures looks as it always did.
    await page.locator('#library-files').setInputFiles(file('another.musicxml', score('Library Beta', 'Composer Beta', 'D')));
    await expect(page.locator('#library-status')).toContainText('Added: 1. Already stored: 0. Failed: 0.');
    await settled(page);
    await expect(page.locator('#library-status')).not.toHaveAttribute('data-failed');
    await expect(page.locator('#library-failures')).toBeHidden();
    const ink = await page.locator('#score-library').evaluate(node => getComputedStyle(node).color);
    await expect(page.locator('#library-status')).toHaveCSS('color', ink);
    await expect(page.locator('#library-status')).toHaveCSS('font-weight', '400');
  });
}

test('an empty library opens by itself with its message first and no search, sort or filters; one score restores them', async ({ app, page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await app.open({ hash: 'analysis' });
  await page.locator('#an-tab-library').click();
  const details = page.locator('#score-library');
  await expect(details).toHaveAttribute('open', '');
  await expect(page.locator('.score-library-empty')).toBeVisible();
  await expect(page.locator('.score-library-empty')).toHaveText('No scores yet. Add MusicXML, MXL or MIDI files.');
  await expect(page.locator('.score-library-toolbar')).toBeHidden();
  await expect(page.locator('#library-search')).toBeHidden();
  // The message is the first thing in the open library; the import controls above it still work.
  expect(await page.locator('.score-library-content').evaluate(node => node.firstElementChild?.classList.contains('score-library-empty'))).toBe(true);
  await expect(page.locator('#an-choose-files')).toBeVisible();
  await expect(page.locator('#an-choose-files')).toBeEnabled();

  // Closing it is kept: a redraw (here for a new language) does not open it again.
  await details.locator('summary').click();
  await expect(details).not.toHaveAttribute('open', '');
  await page.evaluate(() => window.__etude.setLang('fr'));
  await expect(details.locator('summary')).toHaveText('Ma bibliothèque (0)');
  await expect(details).not.toHaveAttribute('open', '');
  await page.evaluate(() => window.__etude.setLang('en'));
  await expect(details.locator('summary')).toHaveText('My Library (0)');
  await details.locator('summary').click();

  await page.locator('#library-files').setInputFiles(file('alpha.musicxml'));
  await expect(rows(page)).toHaveCount(1);
  await expect(page.locator('.score-library-toolbar')).toBeVisible();
  await expect(page.locator('#library-search')).toBeVisible();
  // A search that finds nothing keeps the toolbar, and its message comes after it, as before.
  await page.locator('#library-search').fill('no such piece');
  await expect(page.locator('.score-library-empty')).toBeVisible();
  await expect(page.locator('.score-library-toolbar')).toBeVisible();
  expect(await page.evaluate(() => {
    const toolbar = document.querySelector('.score-library-toolbar'), empty = document.querySelector('.score-library-empty');
    return !!(toolbar.compareDocumentPosition(empty) & Node.DOCUMENT_POSITION_FOLLOWING);
  })).toBe(true);
});

test('a library row separates title and composer without a dot that could start the composer line', async ({ app, page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles(file('long.musicxml', score('Für Elise in A Minor', 'Ludwig van Beethoven (1770–1827)')));
  const composer = rows(page).first().locator('.score-library-composer');
  await expect(composer).toHaveText('Ludwig van Beethoven (1770–1827)');
  const layout = () => composer.evaluate(node => {
    const title = node.parentElement.querySelector('h2').getBoundingClientRect(), box = node.getBoundingClientRect();
    return { before: getComputedStyle(node, '::before').content, wrapped: box.top >= title.bottom - 1, gap: box.left - title.right };
  });
  const phone = await layout();
  expect(phone.wrapped).toBe(true);
  expect(phone.before).toBe('none');
  // On a wide screen both share a line, apart by a clear gap.
  await page.setViewportSize({ width: 1280, height: 800 });
  const desk = await layout();
  expect(desk.wrapped).toBe(false);
  expect(desk.gap).toBeGreaterThanOrEqual(10);
});

test('MusicXML imports recover titles and composers from credits and repair reimported placeholders', async ({ app, page }) => {
  const withCredits = (title, composer, step) => score('Untitled score', 'Composer / arranger', step)
    .replace('<part-list>', `<credit page="1"><credit-type>title</credit-type><credit-words>${title}</credit-words></credit><credit page="1"><credit-type>composer</credit-type><credit-words>${composer}</credit-words></credit><part-list>`);
  const existing = withCredits('Printed title', 'Printed composer', 'C');
  await app.open({ hash: 'analysis' });
  const saved = await page.evaluate(async (xml) => {
    const store = window.__etude.scoreLibraryStore;
    const { item } = await store.librarySave(new File([xml], 'existing.musicxml'), {
      title: 'Untitled score', composer: 'Composer / arranger',
    });
    await store.libraryUpdate(item.id, { favorite: true, tags: ['Practice'] });
    return item;
  }, existing);
  await library(page);
  await page.locator('#library-files').setInputFiles([
    file('existing.musicxml', existing),
    file('another.musicxml', withCredits('Another printed title', 'Another composer', 'D')),
    file('filename fallback.musicxml', score('Untitled score', 'Composer / arranger', 'E')),
  ]);
  await expect(page.locator('#library-status')).toContainText('Added: 2. Already stored: 1. Failed: 0.');
  await expect(rows(page)).toHaveCount(3);
  await expect(row(page, /^Printed title$/).locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'true');
  await expect(row(page, /^Printed title$/)).toContainText('Printed composer');
  await expect(row(page, 'Another printed title')).toContainText('Another composer');
  await expect(row(page, 'filename fallback')).toHaveCount(1);
  await expect(page.locator('#library-items')).not.toContainText('Composer / arranger');
  const repaired = await page.evaluate(async (id) => (await window.__etude.scoreLibraryStore.libraryGet(id)).item, saved.id);
  expect(repaired).toMatchObject({
    title: 'Printed title', composer: 'Printed composer', favorite: true, tags: ['Practice'],
    name: saved.name, addedAt: saved.addedAt,
  });
  const untyped = score('Untitled score', 'Composer / arranger', 'F')
    .replace('<part-list>', '<credit page="1"><credit-words font-size="22">Untitled score</credit-words></credit><credit page="1"><credit-words font-size="12">Composer / arranger</credit-words></credit><part-list>');
  const tidied = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, 'application/xml');
    const title = window.__etude.anXmlTidy(doc, 'Fallback title');
    return { title, credits: [...doc.querySelectorAll('credit')].map((c) => c.textContent.trim()) };
  }, untyped);
  expect(tidied).toEqual({ title: 'Fallback title', credits: [] });
});

test('library multi-import is persistent, searchable, duplicate-safe, and resumes each piece after reload', async ({ app, page }) => {
  await app.open({ hash: 'analysis', lang: 'ro' });
  await expect(page.locator('#an-tab-builtin')).toHaveAttribute('aria-selected', 'true');
  const chooseFiles = page.getByRole('button', { name: 'Alege fișiere', exact: true });
  await expect(chooseFiles).toBeEnabled();
  const pickFiles = page.waitForEvent('filechooser');
  await chooseFiles.press('Enter');
  const chooser = await pickFiles;
  expect(chooser.isMultiple()).toBe(true);
  const alpha = score();
  await chooser.setFiles([
    file('alpha.musicxml', alpha), file('beta.xml', score('Library Beta', 'Composer Beta', 'D')),
    file('renamed.xml', alpha), file('broken.xml', 'not a score'), file('document.pdf', '%PDF'),
  ]);
  await expect(page.locator('#an-tab-library')).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#library-status')).toContainText('Adăugate: 2. Deja stocate: 1. Eșuate: 2.');
  await expect(rows(page)).toHaveCount(2);
  await expect(page.locator('#library-failures')).toContainText('broken.xml');
  await expect(page.locator('#library-failures')).toContainText('document.pdf');
  expect(await page.evaluate(() => window.__etude.AN.source)).toBeNull();
  const favorite = row(page, 'Library Alpha').locator('[data-library-action=favorite]');
  await favorite.press('Enter');
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await expect(favorite).toBeFocused();
  const favorites = page.locator('[data-library-tab=favorites]');
  await favorites.click();
  await expect(rows(page)).toHaveCount(1);
  await favorite.press('Enter');
  await expect(rows(page)).toHaveCount(0);
  await expect(favorites).toBeFocused();
  await page.locator('[data-library-tab=all]').click();
  await favorite.press('Enter');
  await expect(favorite).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#library-search').fill('composer beta');
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page).locator('h2')).toHaveText('Library Beta');
  await page.locator('#library-search').fill('');
  await openRow(page, 'Library Alpha');
  await page.locator('#an-tools-btn').click();
  await page.locator('#score-speed').selectOption('75');
  await page.locator('#an-tools-btn').click();
  await page.evaluate(async () => {
    const E = window.__etude;
    E.pracSet('hands', 'lh');
    E.pracSet('wait', true);
    E.pracSet('metro', true);
    E.scoreSetLook('night');
    E.FALL.position = 3.25;
    E.scoreIdle();
    await E.anLibraryFlush();
    E.show('today');
    await E.anLibraryFlush();
  });
  expect(await page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList()).find(item => item.title === 'Library Alpha').resume)).toMatchObject({ position: 3.25, speed: 75, hands: 'lh', wait: true, metronome: true, look: 'night' });
  await page.evaluate(() => window.__etude.show('analysis'));
  expect(await page.evaluate(() => window.__etude.FALL.position)).toBe(3.25);
  await page.reload();
  await page.waitForFunction(() => !!window.__etude?.show);
  await library(page);
  await expect(rows(page)).toHaveCount(2);
  await expect(row(page, 'Library Alpha').locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'true');
  await openRow(page, 'Library Alpha');
  await page.locator('#an-tools-btn').click();
  await expect(page.locator('#score-speed')).toHaveValue('75');
  expect(await page.evaluate(() => ({ position: window.__etude.FALL.position, hands: window.__etude.PRAC.hands, wait: window.__etude.PRAC.wait, metro: window.__etude.PRAC.metro, look: window.__etude.SCORE.look }))).toEqual({ position: 3.25, hands: 'lh', wait: true, metro: true, look: 'night' });
  await library(page);
  await page.locator('[data-library-tab=recent]').click();
  await expect(rows(page)).toHaveCount(1);
});

test('the Pieces bar imports folders recursively and handles a folder without scores', async ({ app, page }, info) => {
  await app.open({ hash: 'analysis' });
  const scores = info.outputPath('scores');
  const nested = info.outputPath('scores', 'nested');
  const noScores = info.outputPath('notes');
  mkdirSync(nested, { recursive: true });
  mkdirSync(noScores);
  writeFileSync(info.outputPath('notes', 'readme.txt'), 'No score here');
  writeFileSync(info.outputPath('scores', 'alpha.musicxml'), score());
  writeFileSync(info.outputPath('scores', 'nested', 'beta.XML'), score('Library Beta'));
  writeFileSync(info.outputPath('scores', 'nested', 'cover.pdf'), '%PDF');

  async function chooseFolder(path) {
    const pending = page.waitForEvent('filechooser');
    await page.getByRole('button', { name: 'Choose folder' }).click();
    await (await pending).setFiles(path);
  }
  await chooseFolder(noScores);
  await expect(page.locator('#an-catalog-status')).toHaveText(/No MIDI, MusicXML or MXL scores/);
  await expect(page.locator('#an-tab-builtin')).toHaveAttribute('aria-selected', 'true');
  await chooseFolder(scores);
  await expect(page.locator('#library-status')).toHaveText('Added: 2. Already stored: 0. Failed: 0.');
  await expect(rows(page)).toHaveCount(2);
  await expect(page.locator('#an-catalog')).toBeVisible();
  await chooseFolder(scores);
  await expect(page.locator('#library-status')).toHaveText('Added: 0. Already stored: 2. Failed: 0.');
  await expect(rows(page)).toHaveCount(2);
});

test('dropping several scores on the Pieces bar adds them to My Library', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const drop = page.locator('#an-drop');
  const dataTransfer = await page.evaluateHandle(xml => {
    const transfer = new DataTransfer();
    xml.forEach((source, index) => transfer.items.add(new File([source], `score-${index}.musicxml`)));
    return transfer;
  }, [score(), score('Library Beta')]);
  await drop.dispatchEvent('dragenter', { dataTransfer });
  await expect(drop).toHaveClass(/\bis-over\b/);
  await drop.dispatchEvent('drop', { dataTransfer });
  await expect(drop).not.toHaveClass(/\bis-over\b/);
  await expect(page.locator('#library-status')).toHaveText('Added: 2. Already stored: 0. Failed: 0.');
  await expect(rows(page)).toHaveCount(2);
  await expect(page.locator('#an-panel')).toBeHidden();
});

test('failed replacement imports never overwrite the current piece checkpoint', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles(file('alpha.xml'));
  await expect(rows(page)).toHaveCount(1);
  await page.evaluate(async () => { window.__etude.FALL.position = 3.25; await window.__etude.anLibraryFlush(); });
  for (const extension of ['xml', 'mxl', 'mid']) {
    await page.locator('#an-file').setInputFiles(file(`broken.${extension}`, 'not a valid score'));
    await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.AN.error);
    await page.evaluate(() => window.__etude.anLibraryFlush());
    const checkpoint = await page.evaluate(async () => ({
      position: window.__etude.FALL.position,
      stored: (await window.__etude.scoreLibraryStore.libraryList())[0].resume.position,
    }));
    expect(checkpoint, extension).toEqual({ position: 3.25, stored: 3.25 });
  }
});

test('a tempo change while stopped updates the clock and is saved with the piece', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles(file('alpha.xml'));
  await expect(rows(page)).toHaveCount(1);
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { window.__etude.scoreSeekTo(4); await window.__etude.anLibraryFlush(); });
  await expect(page.locator('#fall-clock')).toHaveText('0:04');
  await page.evaluate(() => { const speed = document.getElementById('score-speed'); speed.value = '50'; speed.dispatchEvent(new Event('change', { bubbles: true })); });
  await expect(page.locator('#fall-clock')).toHaveText('0:08');
  await expect.poll(() => page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList())[0].resume?.speed)).toBe(50);
});

test('failed overlapping imports and navigation retain the pre-import cursor', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles(file('alpha.xml'));
  await expect(rows(page)).toHaveCount(1);
  const result = await page.evaluate(async () => {
    const E = window.__etude;
    E.FALL.position = 3.25;
    await E.anLibraryFlush();
    for (const navigate of [false, true]) {
      let release;
      let started;
      const reading = new Promise(resolve => { started = resolve; });
      const slow = new File(['not valid MIDI'], 'slow.mid');
      slow.arrayBuffer = () => new Promise(resolve => { release = resolve; started(); });
      const pending = E.anOpenFile(slow);
      await reading;
      if (navigate) E.show('today');
      else await E.anOpenFile(new File(['invalid MIDI'], 'another.mid'));
      release(new TextEncoder().encode('invalid MIDI').buffer);
      await pending;
      if (navigate) E.show('analysis');
      await E.anLibraryFlush();
      if (E.FALL.position !== 3.25) return E.FALL.position;
    }
    return (await E.scoreLibraryStore.libraryList())[0].resume.position;
  });
  expect(result).toBe(3.25);
});

test('ordinary file opening saves the original once and does not disturb progress data', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => localStorage.setItem('library-test-sentinel', 'keep'));
  await page.locator('#an-file').setInputFiles(file('direct.xml'));
  await expect(rows(page)).toHaveCount(1);
  await library(page);
  const download = page.waitForEvent('download');
  await rows(page).locator('[data-library-action=more]').click();
  await rows(page).locator('[data-library-action=download]').click();
  const original = await download;
  expect(readFileSync(await original.path(), 'utf8')).toBe(score());
  await page.locator('#an-file').setInputFiles(file('another-name.xml'));
  await expect(rows(page)).toHaveCount(1);
  expect(await page.evaluate(() => localStorage.getItem('library-test-sentinel'))).toBe('keep');
  await page.evaluate(() => window.__etude.anLibraryFlush());
});

test('Settings backup transfers progress, score originals, favorites, notes and resume state', async ({ app, page, browser }) => {
  await app.open({ hash: 'analysis', saved: { v: 3, lang: 'ro', data: { totalReviews: 7 } } });
  await library(page);
  await page.locator('#library-files').setInputFiles(file('alpha.xml'));
  await expect(rows(page)).toHaveCount(1);
  await rows(page).locator('[data-library-action=favorite]').click();
  await settled(page);
  await openRow(page, 'Library Alpha');
  await page.evaluate(async () => {
    const { FALL, scoreLibraryStore } = window.__etude;
    FALL.position = 2;
    const [item] = await scoreLibraryStore.libraryList();
    await scoreLibraryStore.libraryUpdate(item.id, { notes: 'Măsura 2' });
  });
  // Opening Settings from the player exports the latest checkpoint.
  const bytes = await exportFromSettings(page);
  const parsed = JSON.parse(bytes.toString());
  expect(parsed).toMatchObject({
    app: 'etude-backup', version: 1,
    progress: { v: 3, data: { totalReviews: 7 } },
    library: { app: 'etude-score-library', version: 1 },
  });
  expect(parsed.library.files).toHaveLength(1);
  const context = await browser.newContext({ serviceWorkers: 'block' });
  try {
    const other = await context.newPage();
    await other.goto(new URL('#analysis', page.url()).href);
    await other.waitForFunction(() => !!window.__etude?.show);
    await library(other);
    await expect(rows(other)).toHaveCount(0);
    await expect(other.locator('.score-library-transfer')).toHaveCount(0);
    for (const invalid of [
      { ...parsed, progress: { v: 3, data: { totalReviews: 'invalid' } } },
      { ...parsed, library: { ...parsed.library, files: [{}] } },
    ]) {
      await selectBackup(other, JSON.stringify(invalid));
      expect(await handleAppDialog(other)).toMatchObject({ type: 'alert', message: /doesn’t look like an Étude backup/ });
      await other.locator('#drawerClose').click();
      await expect(rows(other)).toHaveCount(0);
      expect(await other.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(0);
    }
    await selectBackup(other, bytes);
    const reloaded = other.waitForEvent('load');
    expect(await handleAppDialog(other, 'accept', { waitHidden: false })).toMatchObject({
      type: 'confirm',
      message: /Replace the progress and settings on this device.*add the scores/,
    });
    await reloaded;
    await other.waitForFunction(() => !!document.querySelector('#keys .key'));
    await expect(other.locator('#drawer')).toHaveAttribute('aria-hidden', 'false');
    await other.locator('#drawerClose').click();
    await library(other);
    expect(await other.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(7);
    await expect(rows(other)).toHaveCount(1);
    await expect(rows(other).locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'true');
    await expect(rows(other).locator('.score-library-user-note')).toContainText('Măsura 2');
    await openRow(other, 'Library Alpha');
    expect(await other.evaluate(() => window.__etude.FALL.position)).toBe(2);
    const stored = await other.evaluate(async () => {
      const lib = window.__etude.scoreLibraryStore;
      return (await lib.libraryGet((await lib.libraryList())[0].id)).file.text();
    });
    expect(stored).toBe(score());
    await library(other);
    await restoreLegacyLibrary(other, JSON.stringify(parsed.library));
    await expect(rows(other)).toHaveCount(1);
  } finally { await context.close(); }
});

test('Settings reports a partial restore if saving progress fails and retries without duplicate scores', async ({ app, page, browser }) => {
  await app.open({ hash: 'analysis', saved: { v: 3, data: { totalReviews: 7 } } });
  await page.locator('#library-files').setInputFiles(file('alpha.xml'));
  await expect(rows(page)).toHaveCount(1);
  const bytes = await exportFromSettings(page);
  const context = await browser.newContext({ serviceWorkers: 'block' });
  try {
    const other = await context.newPage();
    await other.goto(new URL('#today', page.url()).href);
    await other.waitForFunction(() => !!document.querySelector('#keys .key'));
    await other.evaluate(() => {
      window.__writeProgress = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'ptt-v3') throw new DOMException('Storage is full', 'QuotaExceededError');
        return window.__writeProgress.call(this, key, value);
      };
    });
    await selectBackup(other, bytes);
    expect((await handleAppDialog(other, 'accept', { waitHidden: false })).type).toBe('confirm');
    expect(await handleAppDialog(other)).toMatchObject({ type: 'alert', message: /imported scores are already in your library/ });
    const saved = () => other.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews);
    expect(await saved()).toBe(0);
    expect(await other.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList()).length)).toBe(1);
    await other.evaluate(() => { Storage.prototype.setItem = window.__writeProgress; });
    await other.locator('#drawerClose').click();
    await selectBackup(other, bytes);
    const reloaded = other.waitForEvent('load');
    expect((await handleAppDialog(other, 'accept', { waitHidden: false })).type).toBe('confirm');
    await reloaded;
    await other.waitForFunction(() => !!window.__etude?.scoreLibraryStore);
    expect(await saved()).toBe(7);
    expect(await other.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList()).length)).toBe(1);
  } finally { await context.close(); }
});

test('malformed restore and deletion preserve the open score and never resurrect a removed library item', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles(file('alpha.xml'));
  await expect(rows(page)).toHaveCount(1);
  await library(page);
  await selectBackup(page, '{broken');
  expect(await handleAppDialog(page)).toMatchObject({ type: 'alert', message: /doesn’t look like an Étude backup/ });
  await page.locator('#drawerClose').click();
  await expect(rows(page)).toHaveCount(1);
  await rows(page).locator('[data-library-action=more]').click();
  await rows(page).locator('[data-library-action=delete]').click();
  await handleAppDialog(page, 'accept');
  await expect(rows(page)).toHaveCount(0);
  await page.evaluate(() => window.__etude.anLibraryFlush());
  expect(await page.evaluate(async () => ({ items: (await window.__etude.scoreLibraryStore.libraryList()).length, notes: window.__etude.AN.notes.length, error: window.__etude.AN.error }))).toEqual({ items: 0, notes: 16, error: null });
});

test('unavailable browser storage does not block ordinary score opening or pretend that a save succeeded', async ({ app, page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'indexedDB', { configurable: true, value: undefined }));
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#an-file').setInputFiles(file('alpha.xml'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await expect(page.locator('#library-status')).toContainText('Could not save');
  expect(await page.evaluate(() => window.__etude.AN.notes.length)).toBe(16);
});

for (const width of [320, 600, 1024]) {
  test(`library controls remain usable at ${width}px with translated and untrusted titles`, async ({ app, page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await app.open({ hash: 'analysis', lang: 'ro' });
    await library(page);
    const title = '<img src=x onerror=alert(1)> — Studiu cu un titlu foarte lung pentru bibliotecă';
    await page.locator('#library-files').setInputFiles(file('untrusted.xml', score(title)));
    await expect(rows(page)).toHaveCount(1);
    await expect(rows(page).locator('h2')).toHaveText(title);
    expect(await rows(page).locator('img,script').count()).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const controls = await page.locator('#score-library button:visible,#an-drop button:visible,#library-search,#library-sort').evaluateAll(nodes => nodes.map(node => { const r = node.getBoundingClientRect(); return { height: r.height, right: r.right }; }));
    expect(controls.every(control => control.height >= 43 && control.right <= width + 1)).toBe(true);
    await page.locator('#library-toggle-filters').click();
    const secondaryControls = await page.locator('#library-filter,#library-composer-filter,#library-tag-filter,#library-group').evaluateAll(nodes => nodes.map(node => { const r = node.getBoundingClientRect(); return { height: r.height, right: r.right }; }));
    expect(secondaryControls.every(control => control.height >= 43 && control.right <= width + 1)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('#library-toggle-filters').click();
    if (width === 1024) {
      const bottoms = await page.locator('#library-search,#library-sort').evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().bottom));
      expect(Math.abs(bottoms[0] - bottoms[1])).toBeLessThanOrEqual(1);
    }
    await page.evaluate(() => window.__etude.setLang('fr'));
    await expect(page.locator('#score-library summary')).toContainText('Ma bibliothèque');
    await page.screenshot({ path: info.outputPath(`library-${width}.png`), fullPage: true });
  });
}

test('a saved score reopens offline after the installed app is warm @sw', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.waitForFunction(() => !!navigator.serviceWorker?.controller);
  await library(page);
  await page.locator('#library-files').setInputFiles(file('offline.xml'));
  await expect(rows(page)).toHaveCount(1);
  await page.context().setOffline(true);
  try {
    await page.reload();
    await page.waitForFunction(() => !!window.__etude?.show);
    await library(page);
    await expect(rows(page)).toHaveCount(1);
    await openRow(page, 'Library Alpha');
    expect(await page.evaluate(() => window.__etude.AN.notes.length)).toBe(16);
    await page.evaluate(() => window.__etude.anLibraryFlush());
  } finally { await page.context().setOffline(false); }
});

test('library supports inline organization, study status, progress, notes, sorting, filtering and grouping', async ({ app, page, browser }) => {
  await app.open({ hash: 'analysis', lang: 'ro' });
  await library(page);
  await page.locator('#library-files').setInputFiles([
    file('bach-1.xml', score('Prelude in C', 'J. S. Bach', 'C')),
    file('chopin-1.xml', score('Waltz in A Minor', 'F. Chopin', 'E')),
    file('untitled-1.xml', score('Warmup Study', '', 'G')),
  ]);
  await expect(rows(page)).toHaveCount(3);
  await page.evaluate(async () => {
    const store = window.__etude.scoreLibraryStore;
    const prelude = (await store.libraryList()).find(item => item.title === 'Prelude in C');
    await store.libraryUpdate(prelude.id, { level: 'Nivel 2' });
  });

  await row(page, 'Waltz in A Minor').locator('[data-library-action=more]').click();
  await row(page, 'Waltz in A Minor').locator('[data-library-action=status]').click();
  await settled(page);
  await expect(row(page, 'Waltz in A Minor').locator('.score-library-badge-status')).toContainText('În lucru');
  await page.locator('[data-library-tab=in_progress]').click();
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page).locator('h2')).toHaveText('Waltz in A Minor');
  await page.locator('[data-library-tab=all]').click();

  await row(page, 'Prelude in C').locator('[data-library-action=more]').click();
  await row(page, 'Prelude in C').locator('[data-library-action=edit]').click();
  const editor1 = row(page, 'Prelude in C').locator('.score-library-editor');
  await expect(editor1.locator('[data-library-field=level]')).toHaveCount(0);
  await editor1.locator('[data-library-field=tags]').fill('Baroc, Examen, baroc');
  await editor1.locator('[data-library-field=status]').selectOption('in_progress');
  await editor1.locator('[data-library-field=progress]').fill('65');
  await editor1.locator('[data-library-field=notes]').fill('Măsurile 1-4 mâna stângă lent');
  await editor1.locator('[data-library-action=save-edit]').click();
  await settled(page);

  await row(page, 'Warmup Study').locator('[data-library-action=more]').click();
  await row(page, 'Warmup Study').locator('[data-library-action=edit]').click();
  const editor2 = row(page, 'Warmup Study').locator('.score-library-editor');
  await editor2.locator('[data-library-field=composer]').fill('J. S. Bach');
  await editor2.locator('[data-library-field=tags]').fill('Încălzire');
  await editor2.locator('[data-library-field=status]').selectOption('mastered');
  await editor2.locator('[data-library-field=progress]').fill('100');
  await editor2.locator('[data-library-action=save-edit]').click();
  await settled(page);

  await expect(row(page, 'Prelude in C').locator('.score-library-badges')).toContainText('În lucru');
  await expect(row(page, 'Prelude in C').locator('.score-library-badges')).toContainText('Progres: 65%');
  await expect(row(page, 'Prelude in C')).not.toContainText('Nivel 2');
  await expect(row(page, 'Prelude in C').locator('.score-library-badges')).toContainText('Baroc');
  await expect(row(page, 'Prelude in C').locator('.score-library-badges')).toContainText('Examen');
  await expect(row(page, 'Prelude in C').locator('.score-library-user-note')).toContainText('Notiță: Măsurile 1-4 mâna stângă lent');

  await page.locator('[data-library-tab=mastered]').click();
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page).locator('h2')).toHaveText('Warmup Study');
  await page.locator('[data-library-tab=all]').click();

  await page.locator('#library-sort').selectOption('title');
  expect(await rows(page).locator('h2').allTextContents()).toEqual(['Prelude in C', 'Waltz in A Minor', 'Warmup Study']);
  await page.locator('#library-sort').selectOption('progress_desc');
  expect(await rows(page).locator('h2').allTextContents()).toEqual(['Warmup Study', 'Prelude in C', 'Waltz in A Minor']);
  await page.locator('#library-sort').selectOption('added');

  await expect(page.locator('#library-reset-filters')).toHaveCount(0);
  await page.locator('#library-toggle-filters').click();
  await page.locator('#library-composer-filter').selectOption('J. S. Bach');
  await expect(page.locator('#library-composer-filter')).toHaveAttribute('data-active', 'true');
  await expect(page.locator('#library-reset-filters')).toHaveCount(1);
  await expect(rows(page)).toHaveCount(2);
  await page.locator('#library-toggle-filters').click();
  await expect(page.locator('#library-active-chips')).toBeVisible();
  await expect(page.locator('#library-toggle-filters')).toContainText('Filtre (1)');
  await page.locator('#library-toggle-filters').click();
  await expect(page.locator('#library-level-filter')).toHaveCount(0);
  await expect(rows(page)).toHaveCount(2);
  await page.locator('#library-reset-filters').click();
  await expect(page.locator('#library-reset-filters')).toHaveCount(0);
  await expect(rows(page)).toHaveCount(3);

  await page.locator('#library-tag-filter').selectOption('Examen');
  await expect(rows(page)).toHaveCount(1);
  await expect(rows(page).locator('h2')).toHaveText('Prelude in C');
  await page.locator('#library-tag-filter').selectOption('');

  await page.locator('#library-group').selectOption('composer');
  const composerHeadings = await rows(page).locator('.score-library-group-heading:not([hidden])').allTextContents();
  expect(composerHeadings).toEqual(['F. Chopin (1)', 'J. S. Bach (2)']);

  await expect(page.locator('#library-group option[value=level]')).toHaveCount(0);

  await page.locator('#library-group').selectOption('tag');
  const tagHeadings = await rows(page).locator('.score-library-group-heading:not([hidden])').allTextContents();
  expect(tagHeadings).toEqual(['Baroc (1)', 'Încălzire (1)', 'Fără etichete (1)']);

  await page.locator('#library-group').selectOption('status');
  const statusHeadings = await rows(page).locator('.score-library-group-heading:not([hidden])').allTextContents();
  expect(statusHeadings).toEqual(['În lucru (2)', 'Stăpânită (1)']);

  await page.reload();
  await page.waitForFunction(() => !!window.__etude?.show);
  await library(page);
  await expect(row(page, 'Prelude in C').locator('.score-library-badges')).toContainText('În lucru');
  await expect(row(page, 'Prelude in C').locator('.score-library-badges')).toContainText('Progres: 65%');
  await expect(row(page, 'Prelude in C').locator('.score-library-user-note')).toContainText('Măsurile 1-4 mâna stângă lent');
  await expect(row(page, 'Warmup Study').locator('p').first()).toHaveText('J. S. Bach');

  const { library: legacyLibrary } = JSON.parse((await exportFromSettings(page)).toString());

  const context = await browser.newContext({ serviceWorkers: 'block' });
  try {
    const other = await context.newPage();
    await other.goto(page.url());
    await other.waitForFunction(() => !!window.__etude?.show);
    await library(other);
    await restoreLegacyLibrary(other, JSON.stringify(legacyLibrary));
    await expect(row(other, 'Prelude in C').locator('.score-library-badges')).toContainText('In progress');
    await expect(row(other, 'Prelude in C').locator('.score-library-badges')).toContainText('Progress: 65%');
    await expect(row(other, 'Prelude in C')).not.toContainText('Nivel 2');
    expect(await other.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList())
      .find(item => item.title === 'Prelude in C')?.level)).toBe('Nivel 2');
    await expect(row(other, 'Prelude in C').locator('.score-library-badges')).toContainText('Baroc');
    await expect(row(other, 'Prelude in C').locator('.score-library-badges')).toContainText('Examen');
    await expect(row(other, 'Prelude in C').locator('.score-library-user-note')).toContainText('Note: Măsurile 1-4 mâna stângă lent');
  } finally { await context.close(); }
});

test('the editor saves too many, repeated and too long tags as the library keeps them', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles([file('tags.xml', score('Tag Study', 'Composer'))]);
  await expect(rows(page)).toHaveCount(1);
  await settled(page);
  const long = 'L'.repeat(80);
  // 25 entries: two repeats of "Alpha" in other cases, an 80-character tag, and 22 distinct tags.
  const entered = ['Alpha', 'alpha', long, 'ALPHA', ...Array.from({ length: 21 }, (_, i) => `Tag ${i + 1}`)];
  expect(entered).toHaveLength(25);
  await row(page, 'Tag Study').locator('[data-library-action=more]').click();
  await row(page, 'Tag Study').locator('[data-library-action=edit]').click();
  const editor = row(page, 'Tag Study').locator('.score-library-editor');
  await editor.locator('[data-library-field=tags]').fill(entered.join(', '));
  await editor.locator('[data-library-action=save-edit]').click();
  await settled(page);
  await expect(editor).toHaveCount(0);
  const expected = ['Alpha', 'L'.repeat(64), ...Array.from({ length: 18 }, (_, i) => `Tag ${i + 1}`)];
  const stored = await page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList())[0].tags);
  expect(stored).toEqual(expected);
  await row(page, 'Tag Study').locator('[data-library-action=more]').click();
  await row(page, 'Tag Study').locator('[data-library-action=edit]').click();
  await expect(editor.locator('[data-library-field=tags]')).toHaveValue(expected.join(', '));
});

test('library search preserves filter controls and keyboard focus on an active filter chip', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles(file('alpha.musicxml'));
  await settled(page);
  await page.locator('#library-toggle-filters').click();
  await page.locator('#library-composer-filter').selectOption('Composer Alpha');
  await page.locator('#library-toggle-filters').click();
  const chip = page.locator('.score-library-chip').first();
  await chip.focus();
  const stable = await page.evaluate(() => {
    const option = document.querySelector('#library-composer-filter option'), focused = document.activeElement;
    const search = document.querySelector('#library-search');
    search.value = 'alpha'; search.dispatchEvent(new Event('input', { bubbles: true }));
    return { option: option === document.querySelector('#library-composer-filter option'), focus: document.activeElement === focused };
  });
  expect(stable).toEqual({ option: true, focus: true });
  await page.keyboard.press('Enter');
  await expect(page.locator('.score-library-chip')).toHaveCount(0);
  await expect(page.locator('#library-toggle-filters')).toBeFocused();
});

test('new search rows remain disabled until an in-flight library operation finishes', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles(file('alpha.musicxml'));
  await settled(page);
  const state = await page.evaluate(() => {
    document.querySelector('[data-library-action=favorite]').click();
    const search = document.querySelector('#library-search');
    for (const value of ['no match anywhere', '']) {
      search.value = value; search.dispatchEvent(new Event('input', { bubbles: true }));
    }
    return { busy: document.querySelector('.score-library-content').getAttribute('aria-busy'), disabled: document.querySelector('[data-library-action=select]').disabled };
  });
  expect(state).toEqual({ busy: 'true', disabled: true });
  await settled(page);
  await expect(row(page, 'Library Alpha').locator('[data-library-action=select]')).toBeEnabled();
  await expect(row(page, 'Library Alpha').locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'true');
});

test('library selection has a full touch target and actions fit narrow screens', async ({ app, page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await app.open({ hash: 'analysis', lang: 'ro' });
  await library(page);
  await page.locator('#library-files').setInputFiles(file('alpha.musicxml'));
  await settled(page);
  const target = page.locator('.score-library-row-select');
  const bounds = await target.boundingBox();
  expect(bounds.width).toBeGreaterThanOrEqual(44);
  expect(bounds.height).toBeGreaterThanOrEqual(44);
  await target.click();
  await expect(page.locator('[data-library-action=select]')).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('reopening a saved MIDI score via file input restores its saved reconstruction settings', async ({ app, page }) => {
  const midiBytes = (() => {
    const track = Buffer.from('00903c400091404060803c000081400000ff2f00', 'hex');
    const head = Buffer.from('4d54686400000006000000010060', 'hex');
    const trkHead = Buffer.from('4d54726b00000000', 'hex');
    trkHead.writeUInt32BE(track.length, 4);
    return Buffer.concat([head, trkHead, track]);
  })();
  const midiFile = { name: 'duet.mid', mimeType: 'audio/midi', buffer: midiBytes };

  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles(midiFile);
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.kind === 'midi');
  await expect(rows(page)).toHaveCount(1);

  await page.locator('#an-tools-btn').click();
  await page.locator('#an-recon-btn').click();
  await expect(page.locator('#an-recon')).toBeVisible();
  await page.locator('#an-hands').selectOption('tracks');
  await page.waitForFunction(() => window.__etude.AN.recon.hands === 'tracks' && !window.__etude.AN.loading);
  await page.locator('#an-grid').selectOption('8');
  await page.waitForFunction(() => window.__etude.AN.recon.grid === 8 && !window.__etude.AN.loading);
  await page.evaluate(() => window.__etude.anLibraryFlush());

  await page.locator('#an-file').setInputFiles(file('other.xml', score('Other Score')));
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.kind === 'xml');
  await expect(rows(page)).toHaveCount(2);

  await page.locator('#an-file').setInputFiles(midiFile);
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.kind === 'midi');
  await expect(page.locator('#an-hands')).toHaveValue('tracks');
  await expect(page.locator('#an-grid')).toHaveValue('8');

  await page.evaluate(() => window.__etude.anLibraryFlush());
  const savedRecon = await page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList()).find(item => item.name === 'duet.mid')?.resume?.recon);
  expect(savedRecon).toMatchObject({ hands: 'tracks', grid: 8 });
});

test('row action menu (⋯) supports keyboard navigation and Escape return focus after import', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis' });
  await expect(page.locator('#an-tab-builtin')).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('button', { name: 'Choose files' })).toBeEnabled();
  await page.locator('#library-files').setInputFiles(file('menu-test.xml', score('Menu Study')));
  await expect(rows(page)).toHaveCount(1);
  await page.reload();
  await expect(page.locator('#an-tab-library')).toHaveAttribute('aria-selected', 'true');

  const more = row(page, 'Menu Study').locator('[data-library-action=more]');
  await more.focus();
  await page.keyboard.press('ArrowDown');
  await expect(row(page, 'Menu Study').locator('.score-library-secondary')).toBeVisible();
  await expect(row(page, 'Menu Study').locator('[data-library-action=edit]')).toBeFocused();
  await page.keyboard.press('End');
  await expect(row(page, 'Menu Study').locator('[data-library-action=delete]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(row(page, 'Menu Study').locator('.score-library-secondary')).toBeHidden();
  await expect(more).toBeFocused();
});

test('row menu items carry no aria-pressed, titles are h2 and the search and sort fields have a 3:1 boundary', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles(file('menu-state.xml', score('Menu State')));
  await expect(rows(page)).toHaveCount(1);
  await settled(page);
  const item = row(page, 'Menu State');
  expect(await item.locator('h2').count()).toBe(1);
  await expect(page.locator('#library-items h3')).toHaveCount(0);
  const status = item.locator('[data-library-action=status]'), edit = item.locator('[data-library-action=edit]');
  for (const button of [status, edit]) {
    await expect(button).toHaveAttribute('role', 'menuitem');
    await expect(button).not.toHaveAttribute('aria-pressed', /.*/);
  }
  await item.locator('[data-library-action=more]').click();
  await status.click();
  await settled(page);
  await expect(status).toHaveAttribute('data-status', /^(?!none$)/);
  await expect(status).not.toHaveAttribute('aria-pressed', /.*/);
  // The set state keeps its highlight without the attribute.
  await expect(status).toHaveAttribute('data-active', 'true');
  const accent = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim());
  expect(accent).toBe('#1e4266');
  await expect(status).toHaveCSS('border-top-color', 'rgb(30, 66, 102)');
  const ratios = await page.evaluate(() => {
    const rgb = s => s.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
    const lum = c => c.map(v => v / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    // The fields are filled with the card colour they sit on, so the border is the whole boundary.
    return ['#library-search', '#library-sort'].map(sel => {
      const cs = getComputedStyle(document.querySelector(sel));
      return ratio(rgb(cs.borderTopColor), rgb(cs.backgroundColor));
    });
  });
  for (const r of ratios) expect(r).toBeGreaterThanOrEqual(3);
});

test('typing in search keeps the shown rows and their current state', async ({ app }) => {
  const page = await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles([
    file('prelude.xml', score('Prelude', 'J. S. Bach', 'C')),
    file('waltz.xml', score('Waltz', 'F. Chopin', 'E')),
  ]);
  await expect(rows(page)).toHaveCount(2);
  await settled(page);
  await row(page, 'Waltz').locator('[data-library-action=favorite]').click();
  await settled(page);
  const search = page.locator('#score-library input[type=search]');
  const kept = await row(page, 'Waltz').elementHandle();
  await search.fill('Walt');
  await expect(rows(page)).toHaveCount(1);
  expect(await kept.evaluate(node => node.isConnected)).toBe(true);
  await expect(row(page, 'Waltz').locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'true');
  await search.fill('');
  await expect(rows(page)).toHaveCount(2);
  await expect(row(page, 'Prelude').locator('[data-library-action=favorite]')).toHaveAttribute('aria-pressed', 'false');
  await expect(row(page, 'Prelude')).toContainText('J. S. Bach');
});

// Opens a long library piece in the player and waits until the hidden library has drawn what the open saves and the
// open's own delayed checkpoint is stored (the hidden list does not redraw for checkpoints), so that later mutations and
// reads belong to what the test does next.
async function openLongPiece(app, page) {
  const bars = Array.from({ length: 24 }, (_, bar) => `<measure number="${bar + 1}">${bar ? '' : '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${'<note><pitch><step>C</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>'.repeat(4)}</measure>`).join('');
  const long = `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>Library Long</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${bars}</part></score-partwise>`;
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles(file('long.xml', long));
  await expect(rows(page)).toHaveCount(1);
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await expect(page.locator('#an-catalog')).toBeHidden();
  await expect(page.locator('#library-items [data-rated="true"]')).toHaveCount(1);
  await expect.poll(async () => (await storedResume(page))?.measure).toBe('1');
}
const savedResume = page => page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList())[0].resume);
// Reads the open piece's checkpoint by id, without listing the library (a list is what the tests below count).
const storedResume = page => page.evaluate(async () => {
  const id = /#analysis\/lib\/([^/?]+)/.exec(location.hash)?.[1];
  return id ? (await window.__etude.scoreLibraryStore.libraryGet(decodeURIComponent(id)))?.item.resume ?? null : null;
});
async function playWatchingLibrary(page) {
  await page.evaluate(async () => {
    window.libraryWrites = 0;
    new MutationObserver(records => { window.libraryWrites += records.length; })
      .observe(document.getElementById('library-items'), { subtree: true, childList: true, characterData: true, attributes: true });
    await window.__etude.scorePlay(false, 0);
  });
}

test('a checkpoint during playback saves without redrawing the hidden library, which shows it back in the catalog', async ({ app, page }) => {
  await openLongPiece(app, page);
  await playWatchingLibrary(page);
  await expect.poll(async () => (await savedResume(page)).position, { timeout: 10_000 }).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__etude.SCORE.playing)).toBe(true);
  expect(await page.evaluate(() => window.libraryWrites)).toBe(0);
  await library(page);
  const { measure } = await savedResume(page);
  await expect(row(page, 'Library Long')).toContainText(`Resume: bar ${measure},`);
});

test('the delayed checkpoint of a setting changed during playback does not redraw the hidden library', async ({ app, page }) => {
  await openLongPiece(app, page);
  await playWatchingLibrary(page);
  await page.evaluate(() => { const speed = document.getElementById('score-speed'); speed.value = '75'; speed.dispatchEvent(new Event('change', { bubbles: true })); });
  await expect.poll(async () => (await savedResume(page)).speed).toBe(75);
  // The next checkpoint comes from the play timer, seconds later: any redraw the delayed one started has landed by then.
  const { position } = await savedResume(page);
  await expect.poll(async () => (await savedResume(page)).position, { timeout: 10_000 }).toBeGreaterThan(position);
  expect(await page.evaluate(() => window.__etude.SCORE.playing)).toBe(true);
  expect(await page.evaluate(() => window.libraryWrites)).toBe(0);
});

// Counts every list of the library's metadata store from the first page load on.
async function countMetadataLists(page) {
  await page.addInitScript(() => {
    window.metadataLists = 0;
    const getAll = IDBObjectStore.prototype.getAll;
    IDBObjectStore.prototype.getAll = function (...args) {
      if (this.name === 'metadata') window.metadataLists++;
      return getAll.apply(this, args);
    };
  });
}
// Steps bars on the paused player and checks the hidden library was neither listed nor redrawn for their checkpoints.
async function pausedSeeksWithoutRedraw(page) {
  await page.evaluate(() => {
    window.metadataLists = 0;
    window.libraryWrites = 0;
    new MutationObserver(records => { window.libraryWrites += records.length; })
      .observe(document.getElementById('library-items'), { subtree: true, childList: true, characterData: true, attributes: true });
  });
  expect(await page.evaluate(() => window.__etude.SCORE.playing)).toBe(false);
  // Each bar step queues its own delayed checkpoint; wait until it is stored before the next one.
  for (const measure of ['2', '3', '4']) {
    await page.evaluate(() => window.__etude.scoreSeekBar(1));
    await expect.poll(async () => (await storedResume(page))?.measure).toBe(measure);
  }
  await expect(page.locator('#an-catalog')).toBeHidden();
  expect(await page.evaluate(() => ({ lists: window.metadataLists, writes: window.libraryWrites }))).toEqual({ lists: 0, writes: 0 });
}

test('checkpoints saved while the player is paused do not re-list or redraw the hidden library; Back shows them', async ({ app, page }) => {
  await countMetadataLists(page);
  await openLongPiece(app, page);
  await pausedSeeksWithoutRedraw(page);
  await library(page);
  await expect(row(page, 'Library Long')).toContainText('Resume: bar 4,');
  expect(await page.evaluate(() => window.metadataLists)).toBeGreaterThan(0);
  await openRow(page, 'Library Long');
  await expect(page.locator('#an-catalog')).toBeHidden();
  // The resume state shown in the list is the one the piece reopens at.
  expect(await page.evaluate(() => String(window.__etude.anMeasureAt(window.__etude.scoreBeatAt(window.__etude.fallTime())).number))).toBe('4');
});

test('a paused checkpoint is shown in the library after leaving Pieces and coming back', async ({ app, page }) => {
  await countMetadataLists(page);
  await openLongPiece(app, page);
  await pausedSeeksWithoutRedraw(page);
  await page.evaluate(() => window.__etude.show('today'));
  await expect(page.locator('#view-analysis')).toBeHidden();
  await page.evaluate(() => { location.hash = '#analysis'; });
  await expect(page.locator('#an-catalog')).toBeVisible();
  await library(page);
  await expect(row(page, 'Library Long')).toContainText('Resume: bar 4,');
});

test('redrawing the library replaces only the row text and badges that changed', async ({ app }) => {
  const page = await app.open({ hash: 'analysis' });
  await library(page);
  await page.locator('#library-files').setInputFiles([
    file('prelude.xml', score('Prelude', 'J. S. Bach', 'C')),
    file('waltz.xml', score('Waltz', 'F. Chopin', 'E')),
  ]);
  await expect(page.locator('#library-items [data-rated="true"]')).toHaveCount(2);
  await settled(page);
  // Replaced text and badge nodes after one synchronous redraw of the same library.
  const redraw = () => page.evaluate(() => {
    const observer = new MutationObserver(() => {});
    observer.observe(document.getElementById('library-items'), { subtree: true, childList: true, characterData: true });
    document.getElementById('library-sort').dispatchEvent(new Event('change'));
    const replaced = observer.takeRecords().length;
    observer.disconnect();
    return replaced;
  });
  expect(await redraw()).toBe(0);

  const waltz = row(page, 'Waltz');
  const badge = waltz.locator('.score-library-badge-status');
  await expect(badge).toHaveCount(0);
  for (const status of ['in_progress', 'mastered']) {
    await waltz.locator('[data-library-action=more]').click();
    await waltz.locator('[data-library-action=status]').click();
    await settled(page);
    await expect(badge).toHaveAttribute('data-status', status);
    expect(await waltz.locator('[data-library-action=status]').textContent()).toContain(await badge.textContent());
    expect(await redraw()).toBe(0);
  }
  await waltz.locator('[data-library-action=more]').click();
  await waltz.locator('[data-library-action=status]').click();
  await settled(page);
  await expect(badge).toHaveCount(0);
  await expect(waltz.locator('.score-library-badges')).toBeHidden();
});

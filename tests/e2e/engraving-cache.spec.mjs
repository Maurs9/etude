import { test, expect, handleAppDialog } from '../helpers/fixtures.mjs';

// Engravings kept between visits: a score that was drawn before opens from the saved page, without the engraver.
// Only a published build keeps them (it carries a build identifier); the dev server and the standalone file never do.
const DEV = !!process.env.ETUDE_DEV_SERVER || process.env.npm_lifecycle_event === 'test:dev';
const DATABASE = 'etude-engraving-cache-v1';

const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function score(title = 'Kept Study', step = 'C') {
  return `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>${escape(title)}</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${Array.from({ length: 4 }, (_, bar) => `<measure number="${bar + 1}">${bar ? '' : '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${Array.from({ length: 4 }, () => `<note><pitch><step>${step}</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>`).join('')}</measure>`).join('')}</part></score-partwise>`;
}

const surface = page => page.waitForFunction(() => typeof window.__etude?.pcOpen === 'function' && typeof window.__etude.scoreSnapshotSave === 'function');
async function openPlayer(app, page, options = {}) {
  await app.open({ hash: 'analysis', ...options });
  await surface(page);
  // The other views are prepared in the background and need the engraver; these tests say when it may load.
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; });
}
// A new visit in the same browser: storage stays, the page and everything it loaded do not.
async function revisit(page) {
  await page.evaluate(() => history.replaceState(null, '', '#analysis'));
  await page.reload();
  await surface(page);
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; });
}
async function openPiece(page, id) {
  await page.evaluate(pieceId => window.__etude.pcOpen(pieceId), id);
  await settled(page, id);
}
const settled = (page, id) => page.waitForFunction(pieceId => {
  const api = window.__etude, box = document.getElementById('an-roll');
  return !api.AN.loading && api.AN.source?.id === pieceId && !!api.SCORE.geo && !api.SCORE.stale && box.getAttribute('aria-busy') === 'false';
}, id);
async function toCatalog(page) {
  await page.locator('#an-back').click();
  await expect(page.locator('#an-catalog')).toBeVisible();
}
// An imported score is on the desk and My Library has finished saving it and restoring its place.
async function imported(page) {
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.notes.length === 16 && !!window.__etude.SCORE.geo);
  await expect(page.locator('#an-msg')).toContainText('Saved to My Library');
}
async function openLibrary(page) {
  const tab = page.locator('#an-tab-library');
  if (await tab.getAttribute('aria-selected') !== 'true') await tab.click();
  const details = page.locator('#score-library');
  if (!await details.evaluate(node => node.open)) await details.locator('summary').click();
  await expect(page.locator('#library-items > li')).toHaveCount(1);
}
const save = page => page.evaluate(() => window.__etude.scoreSnapshotSave());
const stats = page => page.evaluate(() => ({ ...window.__etude.scoreSnapshotStats }));
const engraverLoaded = page => page.evaluate(() => typeof window.opensheetmusicdisplay === 'object');
// What the player shows and holds for the open score, with every element as its position on the page.
const presentation = (page, { ids = true } = {}) => page.evaluate((keepIds) => {
  const api = window.__etude, S = api.SCORE, box = document.getElementById('an-roll'), sheet = box.querySelector('.an-sheet');
  const copy = sheet.cloneNode(true);
  copy.querySelectorAll('.sc-cursor, .sc-mrect, .sc-nn-layer').forEach(node => node.remove());
  const all = [...sheet.querySelectorAll('*')], at = element => all.indexOf(element);
  const round = value => Math.round(value * 10) / 10, origin = sheet.getBoundingClientRect();
  // Colouring a note leaves a record of its own colours on it, also when it ends up as it was: not part of the drawing.
  // The engraver numbers its elements with a counter that runs on through a visit.
  const painted = copy.innerHTML.replace(/\sdata-original-(?:fill|stroke)="[^"]*"/g, '');
  const markup = keepIds ? painted : painted.replace(/\sid="[^"]*"/g, '');
  // Boxes are measured on the page, and a measurement moves by a hair with the scroll position: compare hundredths.
  const steady = value => typeof value === 'number' ? Math.round(value * 100) / 100
    : Array.isArray(value) ? value.map(steady)
      : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, steady(item)])) : value;
  return steady({
    markup,
    heads: [...S.heads].map(([note, list]) => [note, list.map(at)]),
    spelling: [...S.heads].flatMap(([, list]) => list.map(element => S.headSpell?.get(element) ?? null)),
    geo: { ...S.geo, pages: S.geo.pages.map(element => element ? at(element) : -1) },
    syms: S.syms.map(sym => ({ ...sym, el: sym.el ? at(sym.el) : -1, page: at(sym.page) })),
    boxes: [...S.heads].map(([, list]) => { const rect = list[0].getBoundingClientRect(); return [round(rect.left - origin.left), round(rect.top - origin.top), round(rect.width)]; }),
    fit: S.fit ?? null, zoom: S.engine.getZoom(), layout: box.dataset.layout, look: box.dataset.look, width: sheet.style.width,
    pedal: box.dataset.pedalUnresolved ?? null,
    signature: S.renderedSig.slice(S.renderedSig.indexOf('|') + 1), classes: box.className,
  });
}, ids);
// The saved records, without creating the database when the app has not.
const records = page => page.evaluate(async (name) => {
  if (!(await indexedDB.databases()).some(database => database.name === name)) return [];
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(name);
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const db = open.result, request = db.transaction('meta').objectStore('meta').getAll();
      request.onsuccess = () => { db.close(); resolve(request.result); };
      request.onerror = () => { db.close(); reject(request.error); };
    };
  });
}, DATABASE);
// Changes the one saved record in place.
const tamper = (page, change) => page.evaluate(async ({ name, source }) => {
  const edit = new Function('body', 'meta', source);
  const gzip = async text => new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
  const gunzip = async bytes => new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  const db = await new Promise((resolve, reject) => { const open = indexedDB.open(name); open.onsuccess = () => resolve(open.result); open.onerror = () => reject(open.error); });
  const ask = request => new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
  const [meta] = await ask(db.transaction('meta').objectStore('meta').getAll());
  const body = await ask(db.transaction('body').objectStore('body').get(meta.id));
  const record = { markup: await gunzip(body.markup), data: body.data };
  edit(record, meta);
  const packed = await gzip(record.markup);
  const transaction = db.transaction(['meta', 'body'], 'readwrite');
  transaction.objectStore('meta').put(meta);
  transaction.objectStore('body').put({ markup: packed, data: record.data }, meta.id);
  await new Promise((resolve, reject) => { transaction.oncomplete = resolve; transaction.onerror = () => reject(transaction.error); });
  db.close();
}, { name: DATABASE, source: change });

test.describe('engravings kept between visits', () => {
  test.skip(DEV, 'only a published build keeps engravings');

  test('a score drawn before opens again from the kept page, the same as the engraver drew it', async ({ app, page }) => {
    await openPlayer(app, page);
    await openPiece(page, 'canon');
    const drawn = await presentation(page);
    expect(drawn.heads.length).toBeGreaterThan(20);
    expect(await stats(page)).toEqual({ restored: 0, saved: 0 });
    expect(await save(page)).toBe(true);
    expect(await stats(page)).toEqual({ restored: 0, saved: 1 });
    expect(await records(page)).toHaveLength(1);

    await revisit(page);
    await openPiece(page, 'canon');
    expect(await stats(page)).toEqual({ restored: 1, saved: 0 });
    expect(await engraverLoaded(page)).toBe(false);
    expect(await presentation(page)).toEqual(drawn);
    await expect(page.locator('#an-roll')).not.toHaveClass(/is-loading/);

    // The kept page is played and marked like a drawn one.
    const head = page.locator('#an-roll [data-i]').nth(5);
    await head.scrollIntoViewIfNeeded();
    await head.click();
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.heads.size)).toBe(drawn.heads.length);
    await page.evaluate(() => window.__etude.scorePlay(false, 0));
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing)).toBe(true);
    await expect(page.locator('#an-roll .sc-cursor').first()).toBeAttached();
    await page.evaluate(() => window.__etude.scoreStop());
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing)).toBe(false);
    expect(await engraverLoaded(page)).toBe(false);
  });

  test('an imported score is kept, and My Library opens it again with its saved place and settings', async ({ app, page }) => {
    await openPlayer(app, page);
    await page.locator('#an-file').setInputFiles({ name: 'kept.musicxml', mimeType: 'application/xml', buffer: Buffer.from(score()) });
    await imported(page);
    const drawn = await presentation(page);
    expect(await save(page)).toBe(true);

    await revisit(page);
    await openLibrary(page);
    await page.locator('#library-items > li [data-library-action=open]').click();
    // The library puts back the saved view, look, zoom and place after the score opens: none of them draws the page again.
    await imported(page);
    expect(await stats(page)).toEqual({ restored: 1, saved: 0 });
    expect(await engraverLoaded(page)).toBe(false);
    expect(await presentation(page)).toEqual(drawn);
  });

  test('a kept page that is drawn again gets the engraver first and comes out as a fresh drawing does', async ({ app, page }) => {
    // Another look, another view, another zoom: each draws the page again.
    const redrawn = async (change, done, value) => {
      await page.evaluate(change, value);
      await page.waitForFunction(done, value);
      await settled(page, 'canon');
      return presentation(page, { ids: false });
    };
    const changes = async () => [
      await redrawn(() => window.__etude.scoreSetLook('night'), () => window.__etude.SCORE.renderedLook === 'night'),
      await redrawn(() => window.__etude.scoreSetView('cont'), () => window.__etude.SCORE.renderedLayout === 'cont'),
      await redrawn(() => window.__etude.scoreZoom(1.3), () => window.__etude.SCORE.renderedZoom === 1.3),
    ];

    await openPlayer(app, page);
    await openPiece(page, 'canon');
    const first = await presentation(page, { ids: false });
    // The engraver's own drawings of the three changes, then back to where the score opened.
    const fresh = await changes();
    expect(fresh.map(shown => [shown.look, shown.layout])).toEqual([['night', first.layout], ['night', 'cont'], ['night', 'cont']]);
    expect(fresh[2].zoom).toBeGreaterThan(fresh[1].zoom);
    await redrawn(() => window.__etude.scoreZoom(1), () => window.__etude.SCORE.renderedZoom === 1);
    await redrawn(view => window.__etude.scoreSetView(view), view => window.__etude.SCORE.renderedLayout === view, first.layout);
    expect(await redrawn(() => window.__etude.scoreSetLook('paper'), () => window.__etude.SCORE.renderedLook === 'paper')).toEqual(first);
    expect(await save(page)).toBe(true);

    await revisit(page);
    await openPiece(page, 'canon');
    expect(await stats(page)).toMatchObject({ restored: 1 });
    expect(await engraverLoaded(page)).toBe(false);
    expect(await presentation(page, { ids: false })).toEqual(first);
    expect(await changes()).toEqual(fresh);
    expect(await engraverLoaded(page)).toBe(true);
  });

  test('a kept page gives way to the other views and to a new window width', async ({ app, page }) => {
    await openPlayer(app, page);
    await openPiece(page, 'canon');
    const shown = await page.evaluate(() => window.__etude.SCORE.renderedLayout);
    expect(await save(page)).toBe(true);
    await revisit(page);
    await openPiece(page, 'canon');
    expect(await stats(page)).toMatchObject({ restored: 1 });
    const notes = await page.evaluate(() => window.__etude.SCORE.heads.size);

    await page.evaluate(() => window.__etude.scoreSetView('fall'));
    await expect.poll(() => page.evaluate(() => window.__etude.FALL.mode)).toBe('fall');
    expect(await engraverLoaded(page)).toBe(false);
    await page.evaluate(view => window.__etude.scoreSetView(view), shown);
    await expect.poll(() => page.evaluate(() => window.__etude.FALL.mode)).toBe('score');
    await settled(page, 'canon');
    expect(await page.evaluate(() => window.__etude.SCORE.heads.size)).toBe(notes);

    const width = await page.evaluate(() => window.__etude.SCORE.layoutWidth);
    await page.setViewportSize({ width: 900, height: 700 });
    await page.waitForFunction(before => window.__etude.SCORE.layoutWidth !== before && typeof window.opensheetmusicdisplay === 'object', width);
    await settled(page, 'canon');
    expect(await page.evaluate(() => window.__etude.SCORE.heads.size)).toBe(notes);
    expect(await page.evaluate(() => document.querySelectorAll('#an-roll [data-i]').length)).toBeGreaterThanOrEqual(notes);
  });

  test('the page is kept by itself once the player is quiet, and not while it plays', async ({ app, page }) => {
    await openPlayer(app, page);
    await openPiece(page, 'mary');
    await page.evaluate(() => window.__etude.scorePlay(false, 0));
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing)).toBe(true);
    // Longer than the wait before a page is kept.
    await page.waitForFunction(() => window.__etude.SCORE.playing && (window.__etudeKeptCheck ??= performance.now()) + 3200 < performance.now());
    expect(await stats(page)).toEqual({ restored: 0, saved: 0 });
    await page.evaluate(() => window.__etude.scoreStop());
    await expect.poll(() => stats(page), { timeout: 20_000 }).toEqual({ restored: 0, saved: 1 });
    expect(await records(page)).toHaveLength(1);
  });

  test('a kept page is used only for the width, zoom, look, language and build it was drawn for', async ({ app, page }) => {
    await openPlayer(app, page);
    await openPiece(page, 'mary');
    expect(await save(page)).toBe(true);
    const [record] = await records(page), look = await page.evaluate(() => window.__etude.SCORE.look);

    // Each visit changes one thing before the score opens; the engraver then draws it, and nothing is restored.
    const fresh = async (prepare) => {
      await revisit(page);
      await page.evaluate(() => { window.__etude.scoreSnapshotEnabled = false; });
      await prepare();
      await page.evaluate(() => { window.__etude.scoreSnapshotEnabled = true; });
      await openPiece(page, 'mary');
      expect(await stats(page)).toMatchObject({ restored: 0 });
      expect(await engraverLoaded(page)).toBe(true);
      // What was kept is still there for a visit that matches it.
      expect(await records(page)).toEqual([record]);
    };
    await fresh(() => page.evaluate(() => { document.querySelector('meta[name="etude-build"]').content = 'ffffffffffffffff'; }));
    await fresh(() => page.setViewportSize({ width: 1000, height: 720 }));
    await page.setViewportSize({ width: 1280, height: 720 });
    await fresh(() => page.evaluate(() => window.__etude.setLang('ro')));
    await page.evaluate(() => window.__etude.setLang('en'));
    await fresh(() => page.evaluate(() => { window.__etude.SCORE.look = window.__etude.SCORE.look === 'night' ? 'paper' : 'night'; }));

    // The look is remembered with the other settings: put back, the visit matches again.
    await revisit(page);
    await page.evaluate(shown => { window.__etude.SCORE.look = shown; }, look);
    await openPiece(page, 'mary');
    expect(await stats(page)).toMatchObject({ restored: 1 });
  });

  test('a damaged record is dropped and the engraver draws the score', async ({ app, page }) => {
    await openPlayer(app, page);
    await openPiece(page, 'mary');
    const drawn = await presentation(page, { ids: false });
    const damaged = async (change) => {
      expect(await save(page)).toBe(true);
      await tamper(page, change);
      await revisit(page);
      await openPiece(page, 'mary');
      expect(await stats(page)).toMatchObject({ restored: 0 });
      expect(await engraverLoaded(page)).toBe(true);
      expect(await presentation(page, { ids: false })).toEqual(drawn);
      expect(await records(page)).toEqual([]);
    };
    // Markup that is not the page the positions were taken from.
    await damaged('body.markup = body.markup.replace("<svg", "<g></g><svg");');
    // A notehead position that points at another element.
    await damaged('body.data.heads[0][1] = [0];');
    // A stored value of another shape.
    await damaged('body.data = { count: 1 };');
    await damaged('body.markup = "";');

    // A good page is kept again afterwards.
    expect(await save(page)).toBe(true);
    await revisit(page);
    await openPiece(page, 'mary');
    expect(await stats(page)).toMatchObject({ restored: 1 });
  });

  test('deleting a score from the library forgets the kept pages, and the one on the desk is not kept again', async ({ app, page }) => {
    await openPlayer(app, page);
    await page.locator('#an-file').setInputFiles({ name: 'kept.musicxml', mimeType: 'application/xml', buffer: Buffer.from(score()) });
    await imported(page);
    expect(await save(page)).toBe(true);
    expect(await records(page)).toHaveLength(1);

    await toCatalog(page);
    await openLibrary(page);
    const rows = page.locator('#library-items > li');
    await rows.locator('[data-library-action=more]').click();
    await rows.locator('[data-library-action=delete]').click();
    await handleAppDialog(page, 'accept');
    await expect(rows).toHaveCount(0);
    expect(await records(page)).toEqual([]);
    expect(await save(page)).toBe(false);
    expect(await records(page)).toEqual([]);

    // A score opened afterwards is kept as before.
    await openPiece(page, 'mary');
    expect(await save(page)).toBe(true);
    expect(await records(page)).toHaveLength(1);
  });

  test('storage that fails never stops a score from opening', async ({ app, page }) => {
    await page.addInitScript((name) => {
      const open = IDBFactory.prototype.open;
      IDBFactory.prototype.open = function (database, ...rest) {
        if (database === name && window.__engravingStorageDown) throw new DOMException('down', 'UnknownError');
        return open.call(this, database, ...rest);
      };
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (...args) {
        if (this.transaction.db.name === name && window.__engravingWritesFail) throw new DOMException('full', 'QuotaExceededError');
        return put.apply(this, args);
      };
    }, DATABASE);
    await openPlayer(app, page);
    await openPiece(page, 'mary');
    const drawn = await presentation(page, { ids: false });

    // A write that fails: nothing is reported as kept, and the cache is left alone for the rest of the visit.
    await page.evaluate(() => { window.__engravingWritesFail = true; });
    expect(await save(page)).toBe(false);
    await page.evaluate(() => { window.__engravingWritesFail = false; });
    expect(await save(page)).toBe(false);
    expect(await stats(page)).toEqual({ restored: 0, saved: 0 });
    expect(await records(page)).toEqual([]);

    // A database that cannot be opened at all.
    await revisit(page);
    await page.evaluate(() => { window.__engravingStorageDown = true; });
    await openPiece(page, 'mary');
    expect(await presentation(page, { ids: false })).toEqual(drawn);
    expect(await save(page)).toBe(false);
    await toCatalog(page);
    await openPiece(page, 'mary');
    expect(await stats(page)).toEqual({ restored: 0, saved: 0 });
  });
});

test('a build without an identifier keeps no engravings', async ({ app, page }) => {
  await openPlayer(app, page);
  // The dev server's page has none; a published page loses it here.
  await page.evaluate(() => document.querySelector('meta[name="etude-build"]')?.remove());
  await openPiece(page, 'mary');
  expect(await save(page)).toBe(false);
  await toCatalog(page);
  await openPiece(page, 'mary');
  expect(await stats(page)).toEqual({ restored: 0, saved: 0 });
  expect(await page.evaluate(async name => (await indexedDB.databases()).some(database => database.name === name), DATABASE)).toBe(false);
});

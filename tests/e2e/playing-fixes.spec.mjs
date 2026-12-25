import { test, expect } from '../helpers/fixtures.mjs';

// What a player meets at the keys: answers given one note at a time, the shortcuts after a click on a checkbox, the pedal
// at the end of a session, written grace notes, and Read on a phone held sideways.
const fakePiano = (page) => page.addInitScript(() => {
  const port = { id: 'usb-1', name: 'Digital Piano', type: 'input', state: 'connected', connection: 'open', onmidimessage: null };
  const access = { inputs: new Map([[port.id, port]]), outputs: new Map(), sysexEnabled: false, onstatechange: null };
  window.__send = (...bytes) => port.onmidimessage({ data: new Uint8Array(bytes), timeStamp: performance.now() });
  Object.defineProperty(navigator, 'requestMIDIAccess', { configurable: true, value: async () => access });
});
const ask = (page, id, key) => page.evaluate(([id, key]) => {
  const api = window.__etude;
  api.SES.q = { it: api.ITEM_BY_ID[id], mode: 'play', key, idx: 0, anchor: null, missed: false, hinted: false };
  api.presentQuestion(api.SES.q);
}, [id, key]);
const tap = (page, ...midis) => page.evaluate((list) => { for (const m of list) { window.__etude.handleNoteOn(m, 90, 'pointer:1'); window.__etude.handleNoteOff(m, 'pointer:1'); } }, midis);

test('an interval can be answered one key at a time', async ({ app }) => {
  const page = await app.open({ hash: 'practice', dock: false });
  await page.evaluate(() => window.__etude.startSession({ cat: 'interval', mode: 'play', key: '0' }));
  await ask(page, 'iv:7', 0);
  await tap(page, 60);
  await expect(page.locator('#q-verdict')).not.toHaveClass(/good|bad/);
  await tap(page, 67);
  await expect(page.locator('#q-verdict')).toHaveClass(/good/);
});

test('the right answer picked after a wrong try on the keys is not called wrong', async ({ app }) => {
  const page = await app.open({ hash: 'practice', dock: false, saved: { v: 3, lang: 'en', data: { settings: { earKeys: true } } } });
  await page.evaluate(() => window.__etude.startSession({ cat: 'interval', mode: 'ear', key: '0' }));
  await expect(page.locator('#q-ansmode')).toBeVisible();
  const [root, semi] = await page.evaluate(() => { const { q } = window.__etude.SES; return [q.ek.target[0], q.it.semi]; });
  await expect(page.locator('#q-verdict')).toHaveText(/Your turn/, { timeout: 15_000 });
  await tap(page, root, root + (semi === 1 ? 2 : 1));
  await expect(page.locator('#q-verdict')).toHaveClass(/bad/);
  await page.locator('#q-ansmode button:not([data-v=keys])').click();
  await page.locator(`#q-answers [data-k="${semi}"]`).click();
  await expect(page.locator('#q-verdict')).toHaveText('Right this time.');
});

test('the letter keys still play after a click on a checkbox', async ({ app }) => {
  const page = await app.open({ hash: 'practice', dock: true });
  await page.evaluate(() => window.__etude.startSession({ cat: 'chord', mode: 'play', key: '0' }));
  await page.locator('#ses-autonext').click();
  await expect(page.locator('#ses-autonext')).toBeFocused();
  await page.keyboard.down('a');
  expect(await page.evaluate(() => window.__etude.held.size)).toBe(1);
  await page.keyboard.up('a');
});

test('the pedal starts another session from the summary, only when a piano is connected', async ({ app }) => {
  await fakePiano(app.page);
  const page = await app.open({ hash: 'today', dock: false });
  await page.locator('#midiChip').click();
  await expect(page.locator('#midiText')).toHaveText('Digital Piano');
  await page.evaluate(() => window.__etude.startSession());
  await ask(page, 'ch:maj', 2);
  await page.evaluate(() => { for (const m of [62, 66, 69]) window.__send(0x90, m, 90); });
  await expect(page.locator('#q-verdict')).toHaveClass(/good/);
  await page.locator('#ses-end').click();
  await expect(page.locator('#summary')).toBeVisible();
  await expect(page.locator('#sum-pedal')).toBeVisible();
  await page.evaluate(() => window.__send(0xB0, 64, 127));
  await expect(page.locator('#summary')).toBeHidden();
  await expect(page.locator('#session')).toBeVisible();
});

test('a written grace note is not a wrong key', async ({ app }) => {
  const note = (step, extra = '', dur = '<duration>4</duration>') => `<note>${extra}<pitch><step>${step}</step><octave>4</octave></pitch>${dur}<voice>1</voice><type>${extra ? 'eighth' : 'whole'}</type></note>`;
  const xml = `<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>${note('D', '<grace slash="yes"/>', '')}${note('C')}</measure><measure number="2">${note('E')}</measure></part></score-partwise>`;
  const page = await app.open({ hash: 'analysis', dock: false });
  await page.locator('#an-file').setInputFiles({ name: 'grace.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.SCORE.geo);
  await page.evaluate(async () => { const a = window.__etude; a.pracSet('countIn', false); a.pracSet('wait', true); await a.scorePlay(false, 0); });
  await page.waitForFunction(() => { const a = window.__etude; return a.PRAC.bar && a.actx.currentTime >= a.SCORE.run.segs[0].a0; });
  await tap(page, 62);
  const wrong = () => page.evaluate(() => window.__etude.PRAC.stats.wrong);
  expect(await wrong()).toBe(0);
  await tap(page, 66); // F♯ is not written anywhere
  expect(await wrong()).toBe(1);
  await tap(page, 62, 60);
  await expect.poll(() => page.evaluate(() => window.__etude.PRAC.stats.perfect + window.__etude.PRAC.stats.good)).toBe(1);
});

test.describe('a phone held sideways', () => {
test.use({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true });
test('Read shows both staves of a system', async ({ app, page }) => {
  await app.open({ hash: 'read', dock: false });
  await page.locator('#rdn-book-go').click();
  await page.locator('#rd-mobile-start:visible, #rd-go:visible').first().click();
  await expect(page.locator('body')).toHaveClass(/rd-live/);
  await expect.poll(() => page.evaluate(() => {
    const staff = document.querySelector('#rd-staff'), box = staff.getBoundingClientRect();
    return { onScreen: box.top >= 0 && box.bottom <= innerHeight + 1, height: staff.clientHeight, hidden: staff.scrollHeight - staff.clientHeight };
  })).toMatchObject({ onScreen: true });
  expect(await page.locator('#rd-staff').evaluate((staff) => staff.clientHeight)).toBeGreaterThan(140);
});
});

test('a first visit names the notes the way the browser language does', async ({ browser, baseURL }) => {
  for (const [locale, notation] of [['de-DE', 'german'], ['fr-FR', 'solfege'], ['en-US', 'letter']]) {
    const context = await browser.newContext({ locale, baseURL, serviceWorkers: 'block' });
    const page = await context.newPage();
    await page.goto('etude.html');
    await expect.poll(() => page.evaluate(() => { const raw = localStorage.getItem('ptt-v3'); return raw && JSON.parse(raw).notation; })).toBe(notation);
    await context.close();
  }
});

import { test, expect } from '../helpers/fixtures.mjs';

// A drill at the piano, without the mouse: a right answer opens the next question, a miss shows the notes and waits for them.
const fakePiano = (page) => page.addInitScript(() => {
  const port = { id: 'usb-1', name: 'Digital Piano', type: 'input', state: 'connected', connection: 'open', onmidimessage: null };
  const access = { inputs: new Map([[port.id, port]]), outputs: new Map(), sysexEnabled: false, onstatechange: null };
  const send = (status, midi) => port.onmidimessage({ data: new Uint8Array([status, midi, 90]), timeStamp: performance.now() });
  window.__midi = { down: (...midis) => midis.forEach((m) => send(0x90, m)), up: (...midis) => midis.forEach((m) => send(0x80, m)) };
  Object.defineProperty(navigator, 'requestMIDIAccess', { configurable: true, value: async () => access });
});
const down = (page, ...midis) => page.evaluate((m) => window.__midi.down(...m), midis);
const up = (page, ...midis) => page.evaluate((m) => window.__midi.up(...m), midis);
const ask = (page, id, key) => page.evaluate(([id, key]) => {
  const api = window.__etude;
  api.SES.q = { it: api.ITEM_BY_ID[id], mode: 'play', key, idx: 0, anchor: null, missed: false, hinted: false };
  api.presentQuestion(api.SES.q);
}, [id, key]);

async function openDrill(app, { piano = true, settings } = {}) {
  if (piano) await fakePiano(app.page);
  const page = await app.open({ hash: 'practice', dock: false, saved: { v: 3, lang: 'en', data: settings ? { settings } : {} } });
  if (piano) {
    await page.locator('#midiChip').click();
    await expect(page.locator('#midiText')).toHaveText('Digital Piano');
  }
  await page.evaluate(() => window.__etude.startSession({ cat: 'chord', mode: 'play', key: '2' }));
  await expect(page.locator('#session')).toBeVisible();
  await ask(page, 'ch:dim', 2);
  return page;
}

test('a right answer moves on once the keys are up', async ({ app }) => {
  const page = await openDrill(app);
  await expect(page.locator('#ses-autonext')).toBeChecked();
  await down(page, 62, 65, 68);
  await expect(page.locator('#q-verdict')).toHaveClass(/good/);
  await page.waitForTimeout(1600); // longer than the pause: the chord is still held
  await expect(page.locator('#ses-count')).toContainText('#1');
  await up(page, 62, 65, 68);
  await expect(page.locator('#ses-count')).toContainText('#2 · 1/1');
  await expect(page.locator('#q-next')).toBeHidden();
});

test('a miss names the right notes and waits until they are played', async ({ app }) => {
  const page = await openDrill(app);
  await down(page, 61, 62, 63);
  await expect(page.locator('#q-verdict')).toHaveClass(/bad/);
  await up(page, 61, 62, 63);
  await expect(page.locator('.ans-names')).toHaveText('D–F–A♭');
  await expect(page.locator('.ans-kb')).toBeVisible();
  expect(await page.locator('.ans-kb .on').evaluateAll((keys) => keys.map((k) => Number(k.dataset.m)).sort())).toEqual([62, 65, 68]);
  await expect(page.locator('.ans-go')).toBeVisible();
  await down(page, 53, 56, 62); // another octave and inversion
  await up(page, 53, 56, 62);
  await expect(page.locator('#ses-count')).toContainText('#2 · 0/1');
  await expect(page.locator('#q-notes')).toBeHidden();
});

test('without a piano the drill waits for Next, and the choice is kept', async ({ app }) => {
  const page = await openDrill(app, { piano: false });
  await expect(page.locator('#ses-autonext')).not.toBeChecked();
  await page.locator('#q-reveal').click();
  await expect(page.locator('.ans-names')).toHaveText('D–F–A♭');
  await expect(page.locator('.ans-go')).toHaveCount(0);
  await expect(page.locator('.ans-kb')).toBeVisible();
  await page.locator('#dock-kb-toggle').click(); // the big keyboard lights the same keys
  await expect(page.locator('.ans-kb')).toBeHidden();
  await page.locator('#ses-autonext').check();
  await expect(page.locator('.ans-go')).toBeVisible();
  expect(await page.evaluate(() => window.__etude.data.settings.autoNext)).toBe(true);
});

test('the saved choice to wait wins over a connected piano', async ({ app }) => {
  const page = await openDrill(app, { settings: { autoNext: false } });
  await expect(page.locator('#ses-autonext')).not.toBeChecked();
  await down(page, 62, 65, 68);
  await expect(page.locator('#q-verdict')).toHaveClass(/good/);
  await up(page, 62, 65, 68);
  await page.waitForTimeout(1600);
  await expect(page.locator('#ses-count')).toContainText('#1');
});

test('a scale run with a wrong note starts again on its first note', async ({ app }) => {
  await fakePiano(app.page);
  const page = await app.open({ hash: 'practice', dock: false });
  await page.locator('#midiChip').click();
  await expect(page.locator('#midiText')).toHaveText('Digital Piano');
  await page.evaluate(() => window.__etude.startSession({ cat: 'technique', mode: 'play', key: '0' }));
  const rising = await page.locator('#tq-drill .tq-cell').evaluateAll((cells) => cells.map((cell) => Number(cell.dataset.m)));
  for (const midi of [rising[0], rising[0] + 1, ...rising.slice(1), ...rising.slice(0, -1).reverse()]) {
    await down(page, midi);
    await up(page, midi);
  }
  await expect(page.locator('#q-elab')).toContainText('Play the first note to try again.');
  await down(page, rising[0]);
  await up(page, rising[0]);
  await expect(page.locator('#q-next')).toBeHidden();
  await expect(page.locator('#tq-drill .tq-cell').first()).toHaveClass(/done/);
});

for (const [name, viewport] of [['a laptop', { width: 1366, height: 768 }], ['a phone', { width: 390, height: 844 }], ['a phone on its side', { width: 844, height: 390 }]]) {
  test(`only the question is on screen during a drill on ${name}`, async ({ app, page }) => {
    await page.setViewportSize(viewport);
    await openDrill(app, { piano: false });
    for (const id of ['#nav', '#modeBar', '#bottomNav', '#settingsBtn', '#helpBtn', '#menuBtn']) await expect(page.locator(id)).toBeHidden();
    await page.locator('#q-reveal').click();
    await expect(page.locator('#q-next')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#ses-end')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.keyboard.press('Escape');
    await expect(page.locator('#session')).toBeHidden();
    await expect(page.locator('#settingsBtn')).toBeVisible();
  });
}

test('Escape closes Settings first and ends the drill only after', async ({ app }) => {
  const page = await openDrill(app, { piano: false });
  await page.locator('#settingsBtn').dispatchEvent('click');
  await expect(page.locator('#drawer')).toHaveClass(/\bon\b/);
  await page.keyboard.press('Escape');
  await expect(page.locator('#drawer')).not.toHaveClass(/\bon\b/);
  await expect(page.locator('#session')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#session')).toBeHidden();
});

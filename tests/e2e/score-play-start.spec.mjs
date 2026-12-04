import { test, expect } from '../helpers/fixtures.mjs';

// Four bars of middle C (two seconds each at 120), then a C7 that no earlier note shares a recording with.
const note = (step, octave) => `<note><pitch><step>${step}</step><octave>${octave}</octave></pitch><duration>4</duration><type>whole</type></note>`;
const bars = [note('C', 4), note('C', 4), note('C', 4), note('C', 4), note('C', 7)];
const xml = `<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${bars.map((n, i) => `<measure number="${i + 1}">${i ? '' : '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction><sound tempo="120"/></direction>'}${n}</measure>`).join('')}</part></score-partwise>`;

// Holds back the C7 recording until release(), then opens the score.
async function openWithLateRecording(app, page) {
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  const held = { requests: 0 };
  await page.route(/\/96(-[\w-]+)?\.mp3/, async (route) => {
    // The dev server also imports the file's address as a module; only the recording itself is held.
    if (route.request().resourceType() !== 'fetch') { await route.continue(); return; }
    held.requests++;
    await gate;
    await route.continue();
  });
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'late.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(() => window.__etude.pracSet('countIn', false));
  return { held, release };
}
const playing = (page) => page.evaluate(() => window.__etude.SCORE.playing);
const decoded = (page) => page.evaluate(() => window.__etude.pianoBank.buffers.has(96));

test('playing starts without waiting for recordings needed only later, and decodes them while it plays', async ({ app, page }) => {
  const { held, release } = await openWithLateRecording(app, page);
  await page.evaluate(() => { void window.__etude.scorePlay(false, 0); });
  await expect.poll(() => playing(page)).toBe(true);
  await expect.poll(() => held.requests).toBeGreaterThan(0);
  expect(await decoded(page)).toBe(false);
  release();
  await expect.poll(() => decoded(page)).toBe(true);
  await page.evaluate(() => window.__etude.scoreStop());
});

test('playing from a later bar still waits for the recording of the note it starts on', async ({ app, page }) => {
  const { held, release } = await openWithLateRecording(app, page);
  await page.evaluate(() => { window.__started = window.__etude.scorePlay(false, 8); });
  await expect.poll(() => held.requests).toBeGreaterThan(0);
  expect(await playing(page)).toBe(false);
  release();
  await page.evaluate(() => window.__started);
  expect(await playing(page)).toBe(true);
  await page.evaluate(() => window.__etude.scoreStop());
});

import { test, expect } from '../helpers/fixtures.mjs';

// A dense score is laid out in steps. Switching to Falling notes between two steps suspends the sheet;
// that is not an engraving failure, so the newly opened score must stay open.
const note = step => `<note><pitch><step>${step}</step><octave>4</octave></pitch><duration>1</duration><type>eighth</type></note>`;
const bar = index => `<measure number="${index + 1}">${index ? '' : '<attributes><divisions>2</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${['C', 'D', 'E', 'F', 'G', 'F', 'E', 'D'].map(note).join('')}</measure>`;
const dense = `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>Dense Study</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${Array.from({ length: 200 }, (_, index) => bar(index)).join('')}</part></score-partwise>`;

test('choosing Falling notes while a dense score is still being laid out keeps that score', async ({ app }) => {
  const page = app.page;
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.locator('#an-file').setInputFiles({ name: 'dense.xml', mimeType: 'application/xml', buffer: Buffer.from(dense) });
  const during = await page.waitForFunction(() => {
    const a = window.__etude;
    if (!a.AN.loading || !a.SCORE.engine || !a.AN.notes.length || a.AN.notes.length < 1025) return false;
    document.querySelector('[data-score-mode="fall"]').click();
    return { loading: a.AN.loading };
  }, undefined, { polling: 5, timeout: 30000 });
  expect(await during.jsonValue()).toEqual({ loading: true });
  await page.waitForFunction(() => !window.__etude.AN.loading, undefined, { timeout: 30000 });
  expect(await page.evaluate(() => ({ error: window.__etude.AN.error?.k ?? null, notes: window.__etude.AN.notes.length, mode: window.__etude.FALL.mode })))
    .toEqual({ error: null, notes: 1600, mode: 'fall' });
});

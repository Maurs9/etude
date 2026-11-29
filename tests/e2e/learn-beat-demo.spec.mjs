import { test, expect } from '../helpers/fixtures.mjs';

// Rhythm & meter has three "listen" buttons. Pressing them in quick succession must replace the previous
// demo instead of layering its pending metronome clicks on top of the new one.
test('rapid presses on the meter demos silence the previous demo\'s clicks', async ({ app }) => {
  const page = app.page;
  await page.addInitScript(() => {
    const oscillators = [];
    const original = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function createOscillator() {
      const osc = original.call(this);
      const rec = { osc, ctx: this, startAt: null, lastStop: null };
      const start = osc.start.bind(osc);
      const stop = osc.stop.bind(osc);
      osc.start = (when = 0) => { rec.startAt = when; return start(when); };
      osc.stop = (when = 0) => { rec.lastStop = when; return stop(when); };
      oscillators.push(rec);
      return osc;
    };
    // Clicks that are still going to sound: scheduled in the future and not cancelled by stop(<=start).
    window.__pendingClicks = () => oscillators.filter((r) =>
      r.startAt !== null && r.startAt > r.ctx.currentTime && r.lastStop !== null && r.lastStop > r.startAt).length;
  });
  await app.open({ hash: 'learn' });
  await page.locator('#learnToc button[data-li]', { hasText: 'Rhythm & meter' }).click();

  const demos = page.locator('#learnBody button.demo[data-demo^="beat:"]');
  await expect(demos).toHaveCount(3);
  await expect(demos.nth(0)).toHaveText('Play 4/4');

  for (const index of [0, 1, 2]) await demos.nth(index).click();

  // beat:68 schedules 12 clicks; the 8 + 6 clicks of the two earlier demos must have been cancelled.
  const pending = await page.evaluate(() => window.__pendingClicks());
  expect(pending).toBeGreaterThan(0);
  expect(pending).toBeLessThanOrEqual(12);
});

test('a quiz answer still waiting for the piano stays silent after leaving Learn', async ({ app }) => {
  const page = app.page;
  await app.open({ hash: 'learn' });
  await page.locator('#lq [data-lq="start"]').click();
  // Answer the multiple-choice questions until one asks for notes.
  const show = page.locator('#lq [data-lq="show"]');
  while (!(await show.count())) {
    await page.locator('#lq .lq-o').first().click();
    await page.locator('#lq [data-lq="next"]').click();
  }
  await page.evaluate(() => {
    const api = window.__etude;
    window.__answerNotes = 0;
    api.previewNote = () => { window.__answerNotes++; };
    api.preparePiano = () => new Promise(resolve => { window.__pianoReady = () => resolve(true); });
  });
  await show.click();
  await page.locator('#nav [data-view=today]').click();
  await page.evaluate(async () => { window.__pianoReady(); await Promise.resolve(); });
  expect(await page.evaluate(() => window.__answerNotes)).toBe(0);
});

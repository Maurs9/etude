import { test, expect } from '../helpers/fixtures.mjs';

// Changing a practice option while a piece is playing re-schedules the run in place; it must not announce
// a new count-in bar, only a fresh Play does.
async function openPlaying(app, page) {
  await app.open({ hash: 'analysis' });
  await page.evaluate(async () => {
    const a = window.__etude;
    await a.pcOpen('mary');
  });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
}

for (const [option, value] of [['metroOnly', true], ['hear', false], ['acc', true]]) {
  test(`toggling ${option} during playback keeps playing without a new count-in`, async ({ app }) => {
    const page = app.page;
    await openPlaying(app, page);
    await page.evaluate(() => window.__etude.pracSet('countIn', true));

    await page.evaluate(() => window.__etude.scorePlay(false, 0));
    await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run?.ci)).toBe(true);   // a fresh Play counts in
    // let the count-in finish
    await page.waitForFunction(() => {
      const a = window.__etude;
      return a.actx.currentTime > a.SCORE.run.segs[0].a0 + 0.05;
    }, undefined, { timeout: 8000 });
    await expect(page.locator('#pr-count')).toBeHidden();

    await page.evaluate(([k, v]) => window.__etude.pracSet(k, v), [option, value]);
    await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.playing)).toBe(true);
    const state = await page.evaluate(() => ({ ci: window.__etude.SCORE.run?.ci ?? null }));
    expect(state.ci).toBeNull();
    await expect(page.locator('#pr-count')).toBeHidden();

    // Play from a stop still counts in
    await page.evaluate(() => window.__etude.scoreStop?.());
    await page.evaluate(() => window.__etude.scorePlay(false, 0));
    await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run?.ci)).toBe(true);
  });
}

test('changing the tempo during playback keeps playing without a new count-in', async ({ app }) => {
  const page = app.page;
  await openPlaying(app, page);
  await page.evaluate(() => window.__etude.pracSet('countIn', true));
  await page.evaluate(() => window.__etude.scorePlay(false, 0));
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run?.ci)).toBe(true);
  await page.waitForFunction(() => {
    const a = window.__etude;
    return a.actx.currentTime > a.SCORE.run.segs[0].a0 + 0.05;
  }, undefined, { timeout: 8000 });
  await page.evaluate(() => { const speed = document.getElementById('score-speed'); speed.value = '75'; speed.dispatchEvent(new Event('change', { bubbles: true })); });
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.playing && window.__etude.SCORE.run?.segs[0].f)).toBe(0.75);
  expect(await page.evaluate(() => window.__etude.SCORE.run?.ci ?? null)).toBeNull();
});

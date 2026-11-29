import { test, expect } from '../helpers/fixtures.mjs';

// "Previous bar" during playback: late in a bar it returns to that bar's start; pressed again right after,
// it steps back one bar.
test('previous bar during playback returns to this bar first, then steps back', async ({ app }) => {
  const page = app.page;
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);

  const seek = elapsed => page.evaluate(async elapsed => {
    const a = window.__etude;
    a.pracSet('countIn', false);
    const bars = a.anMeasures().map(m => a.scoreSeconds(m.start));
    await a.scorePlay(false, bars[3] + elapsed);
    a.scoreSeekBar(-1);
    const position = a.fallTime();
    a.scoreStop();
    return { position, bars };
  }, elapsed);

  const late = await seek(0.9);
  expect(late.position).toBeCloseTo(late.bars[3], 0);
  expect(late.position).toBeGreaterThan(late.bars[3] - 0.25);
  const early = await seek(0.1);
  expect(early.position).toBeLessThan(early.bars[3] - 0.25);
});

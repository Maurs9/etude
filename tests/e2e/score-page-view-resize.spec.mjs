import { test, expect } from '../helpers/fixtures.mjs';

// Page view must follow a resize across the short-landscape rule, and must not re-engrave when the sheet
// it would draw has the same width.
async function openPage(app, viewport) {
  const page = app.page;
  await page.setViewportSize(viewport);
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(() => window.__etude.scoreSetView('page', false));
  await page.waitForFunction(() => window.__etude.SCORE.renderedLayout === 'page' && !!window.__etude.SCORE.geo);
  return page;
}
const rendered = page => page.evaluate(() => window.__etude.SCORE.renderedViewport);

test('Page view is laid out again when the window becomes short', async ({ app }) => {
  const page = await openPage(app, { width: 1200, height: 700 });
  await page.setViewportSize({ width: 1200, height: 500 });
  await expect.poll(async () => (await rendered(page))?.height, { timeout: 5000 }).toBe(500);
});

test('a one-pixel resize of a zoomed Page view keeps the engraving', async ({ app }) => {
  const page = await openPage(app, { width: 1000, height: 800 });
  await page.evaluate(() => window.__etude.scoreZoom(1.3));
  await page.waitForFunction(() => window.__etude.SCORE.renderedZoom === 1.3 && !!window.__etude.SCORE.geo);
  const before = await rendered(page);
  await page.setViewportSize({ width: 1001, height: 800 });
  await page.waitForTimeout(800); // longer than the resize debounce
  expect(await rendered(page)).toEqual(before);
});

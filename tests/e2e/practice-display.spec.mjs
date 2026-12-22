import { test, expect } from '../helpers/fixtures.mjs';

// What is read from the piano while playing: the notes and fingers of a scale, the result, and the whole piece in Read.
const startScale = async (app, spec = {}) => {
  const page = await app.open({ hash: 'practice', dock: true });
  await page.evaluate(() => window.__etude.startSession({ cat: 'technique', mode: 'play', key: '6' }));
  await expect(page.locator('#tq-drill')).toBeVisible();
  if (spec.octaves) {
    await page.locator('[data-tq-act="options"]').click();
    await page.locator('[data-tq="octaves"] [data-v="2"]').click();
    await page.locator('[data-tq="hands"] [data-v="both"]').click();
    await page.locator('[data-tq-act="options"]').click();
  }
  return page;
};

for (const [name, viewport] of [['a laptop', { width: 1366, height: 768 }], ['a tablet', { width: 1024, height: 768 }], ['a phone', { width: 390, height: 844 }], ['a phone on its side', { width: 844, height: 390 }]]) {
  test(`the notes and fingers of a scale stay above the open keyboard on ${name}`, async ({ app, page }) => {
    await page.setViewportSize(viewport);
    await startScale(app);
    // Polled: the drill scrolls to its top on the frame after it opens.
    await expect.poll(async () => {
      const strip = await page.locator('.tq-strip').boundingBox(), dock = await page.locator('#dock').boundingBox();
      return strip.y >= 0 && strip.y + strip.height <= dock.y;
    }).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test('two octaves hands together fit a narrow phone in rows of eight, in solfège too', async ({ app, page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await startScale(app, { octaves: 2 });
  await page.evaluate(() => { document.querySelector('#set-notation [data-v="solfege"]').click(); });
  await expect(page.locator('.tq-cell span').first()).toHaveText('Fa♯');
  const cells = await page.locator('.tq-cell').evaluateAll((all) => all.map((c) => ({ top: Math.round(c.getBoundingClientRect().top), over: c.scrollWidth > c.clientWidth })));
  expect(cells).toHaveLength(15);
  expect(new Set(cells.map((c) => c.top)).size).toBe(2);
  expect(cells.some((c) => c.over)).toBe(false);
});

test('the scale choices fold away, keep focus while choosing, and close when playing starts', async ({ app }) => {
  const page = await startScale(app);
  const options = page.locator('[data-tq-act="options"]'), panel = page.locator('#tq-opts');
  await expect(panel).toBeHidden();
  await expect(options).toHaveText('Options: 1 octave · Right hand');
  await options.click();
  await expect(options).toHaveAttribute('aria-expanded', 'true');
  await page.locator('[data-tq="hands"] [data-v="lh"]').click();
  await expect(panel).toBeVisible();
  await expect(page.locator('[data-tq="hands"] [data-v="lh"]')).toBeFocused();
  await expect(options).toHaveText('Options: 1 octave · Left hand');
  const first = await page.locator('.tq-cell').first().getAttribute('data-m');
  await page.evaluate((m) => { window.__etude.handleNoteOn(m, 90, 'test'); window.__etude.handleNoteOff(m, 'test'); }, Number(first));
  await expect(page.locator('.tq-cell').first()).toHaveClass(/done/);
  await expect(panel).toBeHidden();
  await expect(options).toHaveAttribute('aria-expanded', 'false');
});

test('the expanded player shows an eight-bar piece whole on a laptop', async ({ app, page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await app.open({ hash: 'read', dock: false });
  await page.locator('#rdn-book-go').click();
  await expect(page.locator('#rd-staff svg')).toBeVisible();
  await page.locator('#rd-fs').click();
  await expect(page.locator('body')).toHaveAttribute('data-stage', 'immersive');
  await expect.poll(() => page.locator('#rd-staff').evaluate((paper) => paper.scrollHeight - paper.clientHeight)).toBeLessThanOrEqual(1);
  const fit = await page.locator('#rd-staff').evaluate((paper) => {
    const p = paper.getBoundingClientRect(), s = paper.querySelector('svg').getBoundingClientRect();
    return { inside: s.top >= p.top && s.bottom <= p.bottom + 1, scale: window.__etude.SR.render.scale };
  });
  expect(fit.inside).toBe(true);
  expect(fit.scale).toBeGreaterThanOrEqual(0.85);
});

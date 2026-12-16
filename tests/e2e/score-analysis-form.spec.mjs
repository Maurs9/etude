import { test, expect } from '../helpers/fixtures.mjs';

// The analysis overview tells a student which bars repeat, and each repeated passage loops from one button.
async function openPiece(app, page, id) {
  await app.open({ hash: 'analysis' });
  if (!await page.locator('#pc-pick').evaluate((d) => d.open))
    await page.locator('#pc-sum').click();
  await page.locator(`#pc-list .pc-item[data-piece="${id}"]`).click();
  await page.waitForFunction((pid) => !window.__etude.AN.loading && window.__etude.AN.source?.id === pid && !!window.__etude.SCORE.geo, id);
  if (!await page.locator('#an-side').isVisible())
    await page.locator('#an-side-btn').click();
  await expect(page.locator('#an-side')).toBeVisible();
  await page.locator('#an-tabs [data-tab="piece"]').click();
}

test('the overview lists the repeated bars and loops a repeated passage', async ({ app, page }) => {
  // Ode to Joy: bars 5–6 repeat bars 1–2; 8 written bars, 6 different.
  await openPiece(app, page, 'ode');
  const form = page.locator('#an-ws .an-form');
  await expect(form).toBeVisible();
  await expect(form.locator('dt')).toHaveText('Repeats');
  await expect(form.locator('dd')).toContainText('8 bars, 6 different');
  await expect(form.locator('li')).toHaveText(['bars 5–6 repeat bars 1–2']);
  const loop = form.getByRole('button', { name: 'Loop bars 1–2' });
  await expect(loop).toHaveText('1–2');
  await loop.click();
  const ab = await page.evaluate(() => {
    const E = window.__etude;
    return [E.PRAC.A, E.PRAC.B, E.scoreSeconds(E.SCORE.measures[0].start), E.scoreSeconds(E.SCORE.measures[1].end)];
  });
  expect(ab[0]).toBeCloseTo(ab[2], 3);
  expect(ab[1]).toBeCloseTo(ab[3], 3);
  await expect(page.locator('#an-loop')).toBeFocused();
});

test('the repeats row is hidden when no bar repeats', async ({ app, page }) => {
  // Oh, Rhody: every bar is different.
  await openPiece(app, page, 'rhody');
  await expect(page.locator('#an-ws .an-over')).toBeVisible();
  await expect(page.locator('#an-ws .an-form')).toHaveCount(0);
});

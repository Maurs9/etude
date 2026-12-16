import { readFileSync } from 'node:fs';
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

test('Für Elise: the overview shows its repeats, and Start here loops the hardest bars at a practice speed', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'fur-elise-beethoven.mxl', mimeType: 'application/vnd.recordare.musicxml', buffer: readFileSync(new URL('../fixtures/fur-elise-beethoven.mxl', import.meta.url)) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  if (!await page.locator('#an-side').isVisible())
    await page.locator('#an-side-btn').click();
  await page.locator('#an-tabs [data-tab="piece"]').click();

  // 106 written bars, 51 different; the reprise of bars 40–60 comes back at bars 84–104 (printed numbers, after a pickup bar 0).
  const form = page.locator('#an-ws .an-form');
  await expect(form.locator('dd')).toContainText('106 bars, 51 different');
  await expect(form.locator('li').first()).toHaveText('bars 84–104 repeat bars 40–60');
  await expect(form.locator('li')).toHaveCount(3);

  const card = page.locator('#an-start .an-start');
  await expect(card).toBeVisible();
  const heading = card.getByRole('heading');
  await expect(heading).toHaveText(/^Start here: bars \d+(–\d+)?$/);
  await expect(card.locator('p')).not.toBeEmpty();
  const [, from, to = from] = /bars (\d+)(?:–(\d+))?/.exec(await heading.textContent());
  const button = card.getByRole('button', { name: /^Loop at \d+%$/ });
  const pct = /(\d+)%/.exec(await button.textContent())[1];
  expect(Number(pct)).toBeLessThan(100);
  await button.click();
  const ab = await page.evaluate(([a, b]) => {
    const E = window.__etude, ms = E.SCORE.measures, first = ms.find((m) => m.number === a), last = ms.find((m) => m.number === b);
    return [E.PRAC.A, E.PRAC.B, E.scoreSeconds(first.start), E.scoreSeconds(last.end), document.querySelector('#score-speed').value];
  }, [from, to]);
  expect(ab[0]).toBeCloseTo(ab[2], 3);
  expect(ab[1]).toBeCloseTo(ab[3], 3);
  expect(ab[4]).toBe(pct);
  await expect(page.locator('#an-loop')).toBeFocused();
});

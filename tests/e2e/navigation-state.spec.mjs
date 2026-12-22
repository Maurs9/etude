import { test, expect } from '../helpers/fixtures.mjs';
import { STRINGS } from '../../src/locales/index.js';

const active = page => page.evaluate(() => window.__etude.view0());
const running = page => page.evaluate(() => !!window.__etude.SES?.active);
const modal = page => page.evaluate(() => history.state?.modal ?? null);

async function answerQuestions(page, count) {
  for (let i = 0; i < count; i++) {
    await page.locator('#q-reveal').click();
    await page.locator('#q-next').click();
  }
}

async function startTodayDrill(app) {
  const page = await app.open();
  await page.locator('#startBtn').click();
  await expect(page.locator('#session')).toBeVisible();
  await expect.poll(() => modal(page)).toBe('session');
  return page;
}

test.describe('Back during a drill', () => {
  test('ends the drill and stays in the app', async ({ app }) => {
    const page = await startTodayDrill(app);
    await page.goBack();
    await expect(page.locator('#session')).toBeHidden();
    await expect(page.locator('#today-home')).toBeVisible();
    expect(page.url()).toContain('etude.html');
    expect(await running(page)).toBe(false);
  });

  test('closes Settings first, then the drill', async ({ app }) => {
    const page = await startTodayDrill(app);
    // The drill hides the header; Settings can still open over it.
    await page.locator('#settingsBtn').dispatchEvent('click');
    await expect(page.locator('#drawer')).toHaveClass(/\bon\b/);
    await page.goBack();
    await expect(page.locator('#drawer')).not.toHaveClass(/\bon\b/);
    expect(await running(page)).toBe(true);
    await page.goBack();
    await expect(page.locator('#session')).toBeHidden();
  });

  test('is not left behind as a dead step after End', async ({ app }) => {
    const page = await app.open();
    await page.evaluate(() => window.__etude.show('practice'));
    await page.locator('#pr-start').click();
    await expect.poll(() => modal(page)).toBe('session');
    await page.locator('#ses-end').click();
    await expect(page.locator('#session')).toBeHidden();
    await expect.poll(() => modal(page)).toBe(null);
    await page.goBack();
    await expect.poll(() => active(page)).toBe('today');
  });

  for (const view of ['progress', 'analysis']) {
    test(`gives its history entry to ${view} when you navigate there mid-drill`, async ({ app }) => {
      const page = await startTodayDrill(app);
      await page.evaluate(name => window.__etude.show(name), view);
      await expect.poll(() => active(page)).toBe(view);
      expect(await running(page)).toBe(false);
      await page.goBack();
      await expect.poll(() => active(page)).toBe('today');
      await page.goForward();
      await expect.poll(() => active(page)).toBe(view);
    });
  }

  test('keeps an unfinished placement to resume', async ({ app }) => {
    const page = await app.open();
    await page.locator('#placeBtn').click();
    await answerQuestions(page, 1);
    await expect(page.locator('#ses-count')).toHaveText('2/12');
    await expect.poll(() => modal(page)).toBe('session');
    await page.goBack();
    await expect(page.locator('#session')).toBeHidden();
    const resume = page.getByRole('button', { name: STRINGS.en.place_resume });
    await expect(resume).toBeFocused();
    await resume.click();
    await expect(page.locator('#ses-count')).toHaveText('2/12');
  });

  test('completes a placement whose last question is already answered', async ({ app }) => {
    const page = await app.open();
    await page.locator('#placeBtn').click();
    await answerQuestions(page, 11);
    await page.locator('#q-reveal').click();
    await expect(page.locator('#q-next')).toBeVisible();
    await page.goBack();
    await expect(page.locator('#sum-title')).toHaveText(STRINGS.en.sum_place);
    await expect(page.locator('#placeBtn')).not.toHaveText(STRINGS.en.place_resume);
  });

  test('needs one press to leave the page after a reload mid-drill', async ({ app }) => {
    const page = await app.open({ hash: 'learn' });
    await page.evaluate(() => window.__etude.show('today'));
    await page.locator('#startBtn').click();
    await expect.poll(() => modal(page)).toBe('session');
    await page.reload();
    await page.waitForFunction(() => typeof window.__etude?.show === 'function');
    await expect.poll(() => modal(page)).toBe(null);
    await page.goBack();
    await expect.poll(() => active(page)).toBe('learn');
  });
});

test('after installing from a browser tab, Settings says where to open the app @sw', async ({ page }) => {
  await page.goto('etude.html');
  const status = page.locator('#set-pwa-status');
  await expect(status).toHaveText(STRINGS.en.pwa_ready, { timeout: 20000 });
  await page.evaluate(() => window.dispatchEvent(new Event('appinstalled')));
  await expect(status).toHaveText(STRINGS.en.pwa_installed_tab);
});

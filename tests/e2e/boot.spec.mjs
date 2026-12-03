import { test, expect, APP } from '../helpers/fixtures.mjs';

// The app's entry module, on the built site and on the dev server; and Today, which the shell loads while it starts.
const ENTRY = /(assets\/etude-[^/]+\.js|domain\/views-runtime\.ts)(\?.*)?$/;
const TODAY = /(assets\/today-[^/]+\.js|features\/today\/index\.ts)(\?.*)?$/;
const GERMAN = /ui-de(?:-[^/?]+)?\.(?:js|ts)(?:\?.*)?$/;

// Holds every matching request until release() is called.
async function hold(page, pattern) {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const state = { requested: false, release };
  await page.route(pattern, async route => { state.requested = true; await gate; await route.continue(); });
  return state;
}

const booted = page => page.waitForFunction(() => document.querySelector('#keys .key') && !document.documentElement.hasAttribute('data-boot'));

test.describe('starting up', () => {
  test('a saved dark theme is painted before the app runs', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(() => localStorage.setItem('ptt-v3', JSON.stringify({ v: 3, lang: 'en', theme: 'dark', data: {} })));
    const entry = await hold(page, ENTRY);
    await page.goto(APP, { waitUntil: 'commit' });
    await expect.poll(() => entry.requested).toBe(true);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    entry.release();
    await booted(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('a slow start shows a loading bar and keeps unfilled content unseen', async ({ page }) => {
    const entry = await hold(page, ENTRY);
    await page.goto(APP, { waitUntil: 'commit' });
    await expect(page.locator('.boot-wait')).toBeVisible();
    await expect(page.locator('#today-plan')).toBeHidden();
    entry.release();
    await booted(page);
    await expect(page.locator('.boot-wait')).toHaveCount(0);
    await expect(page.locator('#today-plan')).toBeVisible();
  });

  test('loading Today does not push the page down and back', async ({ page }) => {
    const today = await hold(page, TODAY);
    await page.goto(APP, { waitUntil: 'commit' });
    await expect(page.locator('#view-today [data-lazy-loading]')).toBeAttached();
    const top = () => page.locator('#greet-title').evaluate(node => Math.round(node.getBoundingClientRect().top + scrollY));
    const before = await top();
    today.release();
    await booted(page);
    expect(Math.abs(await top() - before)).toBeLessThanOrEqual(8);
  });

  test('an error on the way up leaves no failure message over a running app', async ({ page }) => {
    const today = await hold(page, TODAY);
    await page.goto(APP, { waitUntil: 'commit' });
    await expect.poll(() => today.requested).toBe(true);
    await page.evaluate(() => window.dispatchEvent(new ErrorEvent('error', { message: 'isolated' })));
    const box = page.getByRole('alert').filter({ hasText: 'could not start' });
    await expect(box).toBeVisible();
    today.release();
    await booted(page);
    await expect(box).toHaveCount(0);
  });

  test('a language still downloading is marked on its button', async ({ app, page }) => {
    await app.open();
    const german = await hold(page, GERMAN);
    await page.locator('#settingsBtn').click();
    const button = page.locator('#set-lang button[data-v="de"]');
    await button.click();
    await expect.poll(() => german.requested).toBe(true);
    await expect(button).toHaveAttribute('aria-busy', 'true');
    german.release();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(button).not.toHaveAttribute('aria-busy', 'true');
  });
});

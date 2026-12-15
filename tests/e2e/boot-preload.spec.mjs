import { test, expect, APP } from '../helpers/fixtures.mjs';

// The inline head script of etude.html starts the saved language's strings and the opening route's feature chunk next to
// the entry module (the build writes the chunk map into #etude-boot-preload), and the closed Settings drawer must not
// make a non-Romanian interface download Inter latin-ext. The dev server has no chunk map: the script must do nothing.
const DEV = !!process.env.ETUDE_DEV_SERVER || process.env.npm_lifecycle_event === 'test:dev';
const INTER_EXT = /inter-latin-ext/;

// Records what the head already holds when parsing ends (before any module script runs), CSP violations, and every
// script request.
async function watchBoot(page) {
  const scripts = [];
  const csp = [];
  page.on('request', request => {
    const path = new URL(request.url()).pathname;
    if (/\.(?:m?js|ts)$/.test(path)) scripts.push(path);
  });
  page.on('console', message => {
    if (/Content Security Policy|Refused to (?:execute|load)/i.test(message.text())) csp.push(message.text());
  });
  await page.addInitScript(() => {
    window.__cspViolations = [];
    document.addEventListener('securitypolicyviolation', event => window.__cspViolations.push(`${event.violatedDirective} ${event.blockedURI}`));
    document.addEventListener('readystatechange', () => {
      if (document.readyState !== 'interactive') return;
      window.__headPreloads = [...document.head.querySelectorAll('link[rel="modulepreload"]')]
        .map(link => ({ href: link.getAttribute('href'), crossorigin: link.getAttribute('crossorigin') }));
      window.__entryRan = !!window.__etude;
    });
  });
  return {
    scripts,
    async expectClean() {
      expect(csp, 'CSP console messages').toEqual([]);
      expect(await page.evaluate(() => window.__cspViolations), 'CSP violations').toEqual([]);
    },
  };
}
const booted = page => page.waitForFunction(() => typeof window.__etude?.show === 'function' && !document.documentElement.hasAttribute('data-app-pending') && document.querySelector('#keys .key'));
const preloadNames = page => page.evaluate(() => window.__headPreloads.map(link => link.href));
// Preloads the head script added: the ones after Vite's entry modulepreloads are only chunks the entry graph lacks.
const chunk = name => new RegExp(`^\\./assets/${name}-[\\w-]{8}\\.js$`);

test.describe('built site', () => {
  test.skip(DEV, 'the dev server serves modules, not hashed chunks, so there is no chunk map to preload from');

  test('a saved Romanian #practice preloads ui-ro and the practice chunk from the head; nothing is fetched twice', async ({ app, page }) => {
    const watch = await watchBoot(page);
    await app.open({ lang: 'ro', hash: 'practice' });
    expect(await page.evaluate(() => window.__entryRan)).toBe(false);
    const preloads = await page.evaluate(() => window.__headPreloads);
    const hrefs = preloads.map(link => link.href);
    for (const name of ['ui-ro', 'ui-base', 'practice'])
      expect(hrefs.some(href => chunk(name).test(href)), `${name} is preloaded in <head>`).toBe(true);
    expect(hrefs.some(href => chunk('ui-en').test(href)), 'Romanian boot never loads ui-en').toBe(false);
    expect(hrefs.some(href => chunk('today').test(href)), 'only the opening route is preloaded').toBe(false);
    // Vite's own entry script and modulepreloads use crossorigin (anonymous): the preloads match it, so import() reuses them.
    expect(new Set(preloads.map(link => link.crossorigin))).toEqual(new Set(['']));
    await expect(page.locator('html')).toHaveAttribute('lang', 'ro');
    await expect(page.locator('#view-practice')).toHaveClass(/active/);
    const counts = new Map();
    for (const path of watch.scripts) counts.set(path, (counts.get(path) ?? 0) + 1);
    expect([...counts].filter(([, n]) => n > 1), 'scripts requested more than once').toEqual([]);
    expect(watch.scripts.some(path => /\/ui-ro-[\w-]{8}\.js$/.test(path))).toBe(true);
    expect(watch.scripts.some(path => /\/ui-en-[\w-]{8}\.js$/.test(path)), 'no wrong language is downloaded').toBe(false);
    await watch.expectClean();
  });

  test('an unknown saved language falls back to English like the app, and an unknown hash preloads Today', async ({ app, page }) => {
    const watch = await watchBoot(page);
    await app.open({ saved: { v: 3, lang: 'xx', data: {} }, hash: 'nowhere' });
    const hrefs = await preloadNames(page);
    expect(hrefs.filter(href => /\/ui-/.test(href))).toEqual([expect.stringMatching(chunk('ui-en'))]);
    expect(hrefs.some(href => chunk('today').test(href))).toBe(true);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await watch.expectClean();
  });

  test.describe('with a German browser', () => {
    test.use({ locale: 'de-DE' });

    test('an unreadable save follows the browser language like the app and still starts', async ({ app, page }) => {
      const watch = await watchBoot(page);
      await page.addInitScript(() => {
        if (sessionStorage.getItem('__seeded')) return;
        sessionStorage.setItem('__seeded', '1');
        localStorage.clear();
        localStorage.setItem('ptt-v3', '{"v":3,"lang":"ro",');
      });
      await page.goto(APP + '#analysis/builtin/x');
      await booted(page);
      const hrefs = await preloadNames(page);
      expect(hrefs.filter(href => /\/ui-/.test(href)).sort()).toEqual([expect.stringMatching(chunk('ui-base')), expect.stringMatching(chunk('ui-de'))]);
      expect(hrefs.some(href => chunk('score-player').test(href))).toBe(true);
      await expect(page.locator('html')).toHaveAttribute('lang', 'de');
      await watch.expectClean();
      expect(app.errors.map(error => error.message)).toEqual([]);
    });
  });

  test('the published HTML carries the chunk map as inert JSON for the head script', async ({ page }) => {
    const response = await page.request.get(APP);
    const html = await response.text();
    const block = /<script type="application\/json" id="etude-boot-preload">([^<]*)<\/script>/.exec(html);
    expect(block, 'the build injects the map').not.toBeNull();
    const map = JSON.parse(block[1]);
    expect(Object.keys(map.ui).sort()).toEqual(['de', 'en', 'es', 'fr', 'it', 'pt-BR', 'ro']);
    for (const files of [...Object.values(map.ui), ...Object.values(map.views)])
      for (const file of files) expect(file).toMatch(/^\.\/assets\/[\w-]+\.js$/);
    for (const file of new Set([...Object.values(map.ui), ...Object.values(map.views)].flat()))
      expect((await page.request.get(new URL(file, response.url()).href)).ok(), `${file} is published`).toBe(true);
  });
});

test('without a chunk map (dev server) the head script preloads nothing and the app starts', async ({ app, page }) => {
  test.skip(!DEV, 'the built site always has the map');
  const watch = await watchBoot(page);
  await app.open({ lang: 'ro', hash: 'practice' });
  await expect(page.locator('#etude-boot-preload')).toHaveCount(0);
  expect(await preloadNames(page)).toEqual([]);
  await watch.expectClean();
});

test('an English first visit to Today never downloads Inter latin-ext; a Romanian interface does', async ({ app, browser, page }) => {
  const fonts = [];
  page.on('request', request => { if (INTER_EXT.test(request.url())) fonts.push(request.url()); });
  const watch = await watchBoot(page);
  await page.goto(APP);
  await booted(page);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#view-today')).toHaveClass(/active/);
  expect(fonts, 'English Today requests no latin-ext Inter').toEqual([]);
  expect(await page.evaluate(() => [...document.fonts].some(face => face.family.replace(/["']/g, '') === 'Inter' && /U\+100-/i.test(face.unicodeRange) && face.status !== 'unloaded'))).toBe(false);
  // Closed, the language names draw in system fonts; open, in Inter as before.
  const romana = page.locator('#set-lang button[data-v="ro"]');
  expect(await romana.evaluate(el => getComputedStyle(el).fontFamily)).toMatch(/^system-ui/);
  await page.locator('#settingsBtn').click();
  await expect(page.locator('#drawer')).toHaveClass(/\bon\b/);
  await expect(romana).toHaveText('Română');
  expect(await romana.evaluate(el => getComputedStyle(el).fontFamily)).toMatch(/^Inter\b|^"Inter"/);
  await watch.expectClean();

  const context = await browser.newContext({ serviceWorkers: 'block' });
  try {
    const roPage = await context.newPage();
    const roFonts = [], roErrors = [];
    roPage.on('pageerror', error => roErrors.push(error.message));
    roPage.on('request', request => { if (INTER_EXT.test(request.url())) roFonts.push(request.url()); });
    await roPage.addInitScript(() => localStorage.setItem('ptt-v3', JSON.stringify({ v: 3, lang: 'ro', data: {} })));
    await roPage.goto(new URL(APP, page.url()).href);
    await booted(roPage);
    await expect(roPage.locator('html')).toHaveAttribute('lang', 'ro');
    await expect.poll(() => roFonts.length, 'Romanian text loads Inter latin-ext').toBeGreaterThan(0);
    expect(roErrors).toEqual([]);
  } finally {
    await context.close();
  }
});

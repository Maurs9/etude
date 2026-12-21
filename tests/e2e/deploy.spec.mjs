import { test, expect } from '@playwright/test';
import { createHash } from 'node:crypto';
import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { build } from '../../scripts/build.mjs';
import { publishedManifest } from '../../scripts/generate-sw.mjs';
import { serve } from '../../scripts/serve.mjs';

// The published site: what scripts/build.mjs puts in dist/etude/, served under /etude/ as on
// https://maurs9.github.io/etude/. Each worker builds its own copy into a temporary folder.
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
async function hashes(dir) {
  const out = {};
  for (const entry of await readdir(dir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const file = join(entry.parentPath, entry.name);
    out[relative(dir, file).split(sep).join('/')] = sha256(await readFile(file));
  }
  return out;
}
const stop = server => new Promise(done => { server.closeAllConnections(); server.close(() => done()); });
const booted = page => page.waitForFunction(() => !document.documentElement.hasAttribute('data-app-pending') && document.querySelector('#keys .key'));

let tmp, server, base;
test.beforeAll(async () => {
  tmp = await mkdtemp(join(tmpdir(), 'etude-site-'));
  await build(join(tmp, 'etude'));
  server = await serve(tmp);
  base = `http://127.0.0.1:${server.address().port}/etude/`;
});
test.afterAll(async () => {
  if (server) await stop(server);
  if (tmp) await rm(tmp, { recursive: true, force: true });
});

test('the build publishes exactly the files the app loads, byte for byte', async () => {
  const actual = await hashes(join(tmp, 'etude'));
  for (const file of ['index.html', 'etude.html', 'manifest.webmanifest', 'sw.js'])
    expect(actual[file], `${file} is published`).toBeTruthy();
  expect(Object.keys(actual).filter(file => file.endsWith('.mp3'))).toHaveLength(30);
  expect(Object.keys(actual).some(file => file.startsWith('assets/') && file.endsWith('.js'))).toBe(true);
  expect(Object.keys(actual).some(file => file.startsWith('assets/') && file.endsWith('.css'))).toBe(true);
  const worker = await readFile(join(tmp, 'etude', 'sw.js'), 'utf8');
  const match = worker.match(/const PRECACHE = (\[[\s\S]*?\]);/);
  expect(match, 'generated worker has a precache manifest').toBeTruthy();
  expect(JSON.parse(match[1])).toEqual(await publishedManifest(join(tmp, 'etude')));
});

test('building twice gives the same site', async () => {
  const again = await mkdtemp(join(tmpdir(), 'etude-site-'));
  try {
    await build(join(again, 'etude'));
    expect(await hashes(join(again, 'etude'))).toEqual(await hashes(join(tmp, 'etude')));
  } finally {
    await rm(again, { recursive: true, force: true });
  }
});

// Only temporary folders here: if the guard broke, a test aimed at the repo would delete it.
test('the build refuses a folder that isn\'t empty, other than dist/etude/', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'etude-guard-'));
  try {
    await writeFile(join(dir, 'keep.txt'), 'keep');
    await expect(build(dir)).rejects.toThrow(/Refusing to build/);
    expect(await readdir(dir)).toEqual(['keep.txt']);
    await rm(join(dir, 'keep.txt'));
    await build(dir);
    expect(await readdir(dir)).toContain('etude.html');
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('the manifest keeps its URLs, and everything it points to is published', async ({ request }) => {
  const manifestUrl = base + 'manifest.webmanifest';
  const res = await request.get(manifestUrl);
  expect(res.status()).toBe(200);
  const manifest = await res.json();
  const at = url => new URL(url, manifestUrl).href;
  // Installed apps are tied to these: changing them would orphan every installation.
  expect([at(manifest.id), at(manifest.start_url), at(manifest.scope)]).toEqual([base + 'etude.html', base + 'etude.html', base]);
  expect(manifest.icons.length).toBeGreaterThan(0);
  for (const url of [at(manifest.start_url), ...manifest.icons.map(icon => at(icon.src))])
    expect((await request.get(url)).status(), url).toBe(200);
});

test('/etude/ opens the app, keeping the query and the hash', async ({ page }) => {
  const errors = [], failed = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('response', res => { if (res.url().startsWith(base) && res.status() >= 400) failed.push(`${res.status()} ${res.url()}`); });
  page.on('requestfailed', req => {
    // The entry document replaces itself with etude.html. Chromium may report that
    // successful client-side redirect as an aborted navigation before its body finishes.
    const entryRedirect = req.isNavigationRequest() && req.url() === base + '?from=test' && req.failure()?.errorText === 'net::ERR_ABORTED';
    if (req.url().startsWith(base) && !entryRedirect) failed.push(`failed ${req.url()}`);
  });
  await page.goto(base + '?from=test#explore');
  await expect(page).toHaveURL(base + 'etude.html?from=test#explore');
  await booted(page);
  await expect(page.locator('#view-explore')).toBeVisible();
  expect(await page.evaluate(() => '__etude' in window)).toBe(false);
  // Every same-origin file the page links to (the icon, and the manifest that a script adds over http) is published.
  const links = await page.evaluate(() => [...document.querySelectorAll('link[href]')].map(l => l.href).filter(h => h.startsWith(location.origin)));
  expect(links).toContain(base + 'manifest.webmanifest');
  for (const url of links) expect((await page.request.get(url)).status(), url).toBe(200);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

test('production build navigates every view cleanly without __etude or test-surface chunks', async ({ page }) => {
  const assets = await readdir(join(tmp, 'etude', 'assets'));
  expect(assets.some(file => file.includes('test-surface-wiring'))).toBe(false);

  const errors = [], failed = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('response', res => { if (res.url().startsWith(base) && res.status() >= 400) failed.push(`${res.status()} ${res.url()}`); });
  page.on('requestfailed', req => { if (req.url().startsWith(base)) failed.push(`failed ${req.url()}`); });

  await page.goto(base + 'etude.html#today');
  await booted(page);
  expect(await page.evaluate(() => '__etude' in window)).toBe(false);

  const renderedContent = {
    today: '#goaldots > i',
    explore: '#refRoot option',
    sing: '#si-level option',
    learn: '#learnBody .learn-content',
    analysis: '#pc-list button[data-piece]',
    practice: '#pr-keys [role="radio"]',
    read: '#rdn-today-go',
    progress: '#progStats .s',
  };
  for (const [viewId, content] of Object.entries(renderedContent)) {
    await page.evaluate((id) => { location.hash = '#' + id; }, viewId);
    const view = page.locator(`#view-${viewId}`);
    await expect(view).toBeVisible();
    await expect(view.locator(content).first(), `${viewId} renders ${content}`).toBeAttached();
    await expect(page.locator('#locale-load-error, .notation-reload'), `${viewId} load errors`).toHaveCount(0);
  }
  expect(await page.evaluate(() => '__etude' in window)).toBe(false);
  expect(failed).toEqual([]);
  expect(errors).toEqual([]);
});

// Only a production build can show this: test-surface builds load every feature at boot.
test('opening Learn asks for the lessons while the Learn feature is still on its way', async ({ page }) => {
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(/\/assets\/learn-[\w-]{8}\.js$/, async route => { await gate; await route.continue(); });
  await page.goto(base + 'etude.html#today');
  await booted(page);
  const lessons = Promise.all([/\/assets\/learn-en-[\w-]{8}\.js$/, /\/assets\/learn-staves-[\w-]{8}\.js$/]
    .map(url => page.waitForRequest(url, { timeout: 10_000 })));
  await page.evaluate(() => { location.hash = '#learn'; });
  try { await lessons; } finally { release(); }
  await expect(page.locator('#learnBody .learn-content')).toContainText('12 different notes');
  await expect(page.locator('#locale-load-error, #learnBody [role=alert]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

// The early request must not cost a retry: what fails there is asked for again by the feature.
test('Learn still opens when the early request for its drawings fails once', async ({ page }) => {
  const staves = /\/assets\/learn-staves-[\w-]{8}\.js$/;
  let release, requests = 0;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(/\/assets\/learn-[\w-]{8}\.js$/, async route => { await gate; await route.continue(); });
  await page.route(staves, route => (requests++ ? route.continue() : route.abort()));
  await page.goto(base + 'etude.html#today');
  await booted(page);
  const dropped = page.waitForEvent('requestfailed', { predicate: request => staves.test(request.url()), timeout: 10_000 });
  await page.evaluate(() => { location.hash = '#learn'; });
  try { await dropped; } finally { release(); }
  await expect(page.locator('#learnBody .learn-content')).toContainText('12 different notes');
  await expect(page.locator('#locale-load-error, #learnBody [role=alert]')).toHaveCount(0);
});

// Only a production build keeps Practice unloaded on #today (test-surface builds preload it at boot).
test('starting Practice from Today and navigating to Learn before the chunk arrives does not open a session on Learn', async ({ page }) => {
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  const practiceChunk = /\/assets\/practice-[\w-]{8}\.js$/;
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(practiceChunk, async route => { await gate; await route.continue(); });

  await page.goto(base + 'etude.html#today');
  await booted(page);
  const chunkRequested = page.waitForRequest(practiceChunk, { timeout: 10_000 });
  const chunkResponded = page.waitForResponse(res => practiceChunk.test(res.url()) && res.status() === 200, { timeout: 10_000 });
  await page.locator('#startBtn').click();
  await chunkRequested;

  await page.locator('#nav [data-view="learn"]').click();
  await expect(page.locator('#view-learn')).toHaveClass(/\bactive\b/);
  await expect(page).toHaveURL(/#learn$/);

  release();
  await chunkResponded;
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 50)));

  await expect(page.locator('#view-learn')).toHaveClass(/\bactive\b/);
  await expect(page.locator('#session')).not.toHaveClass(/\bon\b/);
  await expect(page.locator('#session')).toBeHidden();
  expect(await page.evaluate(() => history.state?.modal)).not.toBe('session');
  await expect(page.locator('#today-home')).not.toHaveAttribute('hidden', '');
  expect(errors).toEqual([]);
});

test('Practice load failure toast dismisses on navigation, suppresses stale retry, and opens when retried on Today', async ({ page, context }) => {
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  const practiceChunk = /\/assets\/practice-[\w-]{8}\.js$/;

  // 1) Initial load fails (abort both Vite modulepreload and dynamic import) -> toast appears -> leaving dismisses it.
  let failPractice = true;
  let releaseRetry;
  const retryGate = new Promise(resolve => { releaseRetry = resolve; });
  await page.route(practiceChunk, async route => {
    if (failPractice) {
      await route.abort();
      return;
    }
    await retryGate;
    await route.continue();
  });

  await page.goto(base + 'etude.html#today');
  await booted(page);
  await page.locator('#startBtn').click();
  await expect(page.locator('#locale-load-error[data-lazy-owner="practice"] [data-lazy-retry]')).toBeVisible();
  await page.locator('#nav [data-view="learn"]').click();
  await expect(page.locator('#view-learn')).toHaveClass(/\bactive\b/);
  await expect(page.locator('#locale-load-error')).toHaveCount(0);

  // 2) Return to Today, trigger failure again, switch route to gated success, click Retry, then leave for Learn before it arrives.
  await page.locator('#nav [data-view="today"]').click();
  await expect(page.locator('#view-today')).toHaveClass(/\bactive\b/);
  await page.locator('#startBtn').click();
  const retryBtn = page.locator('#locale-load-error[data-lazy-owner="practice"] [data-lazy-retry]');
  await expect(retryBtn).toBeVisible();

  failPractice = false;
  const retryRequested = page.waitForRequest(practiceChunk, { timeout: 10_000 });
  const retryResponded = page.waitForResponse(res => practiceChunk.test(res.url()) && res.status() === 200, { timeout: 10_000 });
  await retryBtn.click();
  await retryRequested;
  await page.locator('#nav [data-view="learn"]').click();
  await expect(page.locator('#view-learn')).toHaveClass(/\bactive\b/);
  releaseRetry();
  await retryResponded;
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 50)));

  await expect(page.locator('#view-learn')).toHaveClass(/\bactive\b/);
  await expect(page.locator('#session')).not.toHaveClass(/\bon\b/);
  await expect(page.locator('#session')).toBeHidden();
  expect(await page.evaluate(() => history.state?.modal)).not.toBe('session');

  // 3) Fresh page: fail initial load, stay on Today, click Retry -> session opens normally.
  const fresh = await context.newPage();
  fresh.on('pageerror', err => errors.push(err.message));
  let freshFail = true;
  await fresh.route(practiceChunk, async route => {
    if (freshFail) await route.abort();
    else await route.continue();
  });
  await fresh.goto(base + 'etude.html#today');
  await booted(fresh);
  await fresh.locator('#startBtn').click();
  await expect(fresh.locator('#locale-load-error[data-lazy-owner="practice"] [data-lazy-retry]')).toBeVisible();
  freshFail = false;
  await fresh.locator('#locale-load-error [data-lazy-retry]').click();
  await expect(fresh.locator('#session')).toHaveClass(/\bon\b/);
  await expect(fresh.locator('#session')).toBeVisible();
  await expect(fresh.locator('#locale-load-error')).toHaveCount(0);
  await expect.poll(() => fresh.evaluate(() => history.state?.modal)).toBe('session');
  await fresh.close();
  expect(errors).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('/etude/ still leads to the app', async ({ page }) => {
    await page.goto(base);
    await expect(page).toHaveURL(base + 'etude.html');
  });
});

// @sw: needs a live service worker, so it runs in the `sw` project. It stops its own server instead of only
// emulating offline, so the worker really can't reach the network.
test('the installed site opens offline under /etude/, with its manifest and icons', { tag: '@sw' }, async ({ page, context }) => {
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  const own = await serve(tmp);
  try {
    const site = `http://127.0.0.1:${own.address().port}/etude/`;
    await page.goto(site + 'etude.html');
    await booted(page);
    expect(await page.evaluate(async () => (await navigator.serviceWorker.ready).scope)).toBe(site);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    const urls = await page.evaluate(async () => {
      const links = [...document.querySelectorAll('link[href]')].map(l => l.href).filter(h => h.startsWith(location.origin));
      const manifestUrl = new URL('manifest.webmanifest', location.href).href;
      const manifest = await (await fetch(manifestUrl)).json();
      return [...new Set([...links, manifestUrl, ...manifest.icons.map(icon => new URL(icon.src, manifestUrl).href)])];
    });

    await stop(own);
    await context.setOffline(true);
    await page.reload();
    await booted(page);
    const interSubsets = await page.evaluate(async () => {
      const latin = await document.fonts.load('400 16px "Inter"', 'ÂâÎî');
      const extended = await document.fonts.load('900 16px "Inter"', 'ĂăȘșȚț');
      return [latin.length, extended.length, latin[0] !== extended[0]];
    });
    expect(interSubsets).toEqual([1, 1, true]);
    for (const lic of ['inter-OFL.txt', 'bodoni-moda-OFL.txt', 'mr-de-haviland-OFL.txt', 'bravura-OFL.txt']) {
      expect(await page.evaluate(f => fetch(`licenses/${f}`).then(r => r.text()), lic), lic).toContain('SIL Open Font License');
    }
    const osmdNotice = await page.evaluate(() => fetch('licenses/osmd-third-party.txt').then(r => r.text()));
    expect(osmdNotice).toContain('Copyright 2019 PhonicScore');
    expect(osmdNotice).toContain('Mohit Muthanna Cheppudira');
    await page.locator('#nav [data-view=progress]').click();
    await expect(page.locator('#progStats .s')).toHaveCount(5);
    await page.locator('#nav [data-view=practice]').click();
    await page.locator('#pr-t-scale').click();
    await page.locator('#pr-songs summary').click();
    await expect(page.locator('#practiceHintsList [data-hint]')).toHaveCount(4);
    await page.locator('#practiceHintsList [data-hint-family="all"]').click();
    await expect(page.locator('#practiceHintsList [data-hint]')).toHaveCount(21);
    for (const url of urls) expect(await page.evaluate(u => fetch(u).then(r => r.status, () => 'failed'), url), url).toBe(200);
    const privacy = await context.newPage();
    await privacy.goto(site + 'privacy.html');
    await expect(privacy).toHaveTitle(/Privacy Policy/);
    await privacy.close();
    await page.goto(site);   // the folder URL too: the worker answers it with the app
    await booted(page);
    expect(errors).toEqual([]);
  } finally {
    await context.setOffline(false);
    if (own.listening) await stop(own);
  }
});

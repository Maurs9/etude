import { test, expect } from '../helpers/fixtures.mjs';

const tooSmall = (page, root) => page.locator(root).evaluateAll(nodes => nodes
  .filter(node => { const box = node.getBoundingClientRect(); return box.width && box.height && (box.height < 43.5 || box.width < 43.5); })
  .map(node => `${node.id || node.textContent.trim()} ${Math.round(node.getBoundingClientRect().width)}x${Math.round(node.getBoundingClientRect().height)}`));

// Contrast of an element's top border against what is behind it, from computed colours.
const borderContrast = locator => locator.first().evaluate(node => {
  const channels = value => value.match(/[\d.]+/g).map(Number);
  const light = ([r, g, b]) => { const f = c => (c /= 255) <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  let host = node.parentElement, behind = [255, 255, 255];
  while (host) {
    const [r, g, b, a = 1] = channels(getComputedStyle(host).backgroundColor);
    if (a > .9) { behind = [r, g, b]; break; }
    host = host.parentElement;
  }
  const one = light(channels(getComputedStyle(node).borderTopColor)), two = light(behind);
  return (Math.max(one, two) + .05) / (Math.min(one, two) + .05);
});

test.describe('touch sizes on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('header, Settings and help controls are at least 44px', async ({ app }) => {
    const page = await app.open();
    expect(await tooSmall(page, 'header button')).toEqual([]);
    await page.locator('#settingsBtn').click();
    await expect(page.locator('#drawerClose')).toBeInViewport();
    expect(await tooSmall(page, '#drawer button, #drawer select')).toEqual([]);
    await page.keyboard.press('Escape');
    await page.locator('#helpBtn').click();
    await expect(page.locator('#helpClose')).toBeVisible();
    await expect.poll(() => tooSmall(page, '#helpClose')).toEqual([]);
  });

  test('the score Display and Study tools menus have 44px controls', async ({ app }) => {
    const page = await app.open({ hash: 'analysis', dock: true });
    await page.locator('#pc-list .pc-item').first().click();
    await expect(page.locator('#an-roll svg').first()).toBeVisible();
    for (const menu of ['disp', 'tools']) {
      await page.locator(`#an-${menu}-btn`).click();
      await expect(page.locator(`#an-${menu}-pop`)).toBeVisible();
      await expect.poll(() => tooSmall(page, `#an-${menu}-pop button, #an-${menu}-pop select`)).toEqual([]);
      await expect(page.locator('#an-fab')).toBeHidden();
      const dockTop = await page.locator('.dock').evaluate(node => node.getBoundingClientRect().top);
      await expect.poll(() => page.locator(`#an-${menu}-pop`).evaluate(node => node.getBoundingClientRect().bottom)).toBeLessThanOrEqual(dockTop);
      await page.keyboard.press('Escape');
    }
  });

  test('the key labels are at least 10px', async ({ app }) => {
    const page = await app.open({ dock: true });
    const size = await page.locator('#keys .white .lbl').first().evaluate(node => parseFloat(getComputedStyle(node).fontSize));
    expect(size).toBeGreaterThanOrEqual(10);
  });
});

test('the header with 44px controls still fits a 320px phone', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true });
  const page = await context.newPage();
  await page.goto('etude.html');
  await expect(page.locator('#keys .key').first()).toBeAttached();
  const right = await page.locator('#settingsBtn').evaluate(node => node.getBoundingClientRect().right);
  expect(right).toBeLessThanOrEqual(320);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await context.close();
});

for (const theme of ['light', 'dark']) {
  test(`unchosen choices have a boundary of at least 3:1 in the ${theme} theme`, async ({ app }) => {
    const page = await app.open({ saved: { v: 3, lang: 'en', theme, data: {} }, hash: 'read' });
    await expect(page.locator('.rdn-slot:not(.done)').first()).toBeVisible();
    expect(await borderContrast(page.locator('.rdn-slot:not(.done)'))).toBeGreaterThanOrEqual(3);
    expect(await borderContrast(page.locator('.rdn-num:not(.next)'))).toBeGreaterThanOrEqual(3);
    await page.locator('#settingsBtn').click();
    expect(await borderContrast(page.locator('#set-lang button[aria-pressed="false"]'))).toBeGreaterThanOrEqual(3);
  });
}

test('headings do not skip a level on Learn, Pieces, Progress and Method', async ({ app }) => {
  const page = await app.open();
  for (const view of ['learn', 'analysis', 'progress', 'method']) {
    await page.evaluate(name => window.__etude.show(name), view);
    const headings = page.locator(`#view-${view} :is(h1,h2,h3,h4,h5)`);
    await expect.poll(() => headings.count()).toBeGreaterThan(1);
    const levels = await headings.evaluateAll(nodes => nodes.filter(node => node.getClientRects().length).map(node => Number(node.tagName[1])));
    const skips = levels.filter((level, i) => i > 0 && level > levels[i - 1] + 1);
    expect(skips, `${view}: ${levels.join(' ')}`).toEqual([]);
  }
});

test('forced colours keep the keyboard and the chosen option visible', async ({ app }) => {
  const page = await app.open({ dock: true });
  await page.emulateMedia({ forcedColors: 'active' });
  const white = page.locator('#keys .white').first();
  expect(await white.evaluate(node => getComputedStyle(node).backgroundImage)).toContain('gradient');
  await page.locator('#settingsBtn').click();
  const fill = pressed => page.locator(`#set-theme button[aria-pressed="${pressed}"]`).first().evaluate(node => getComputedStyle(node).backgroundColor);
  expect(await fill('true')).not.toBe(await fill('false'));
});

test('a request for more contrast strengthens rules and secondary text', async ({ app }) => {
  const page = await app.open({ hash: 'method' });
  const card = page.locator('#view-method .principle');
  expect(await borderContrast(card)).toBeLessThan(3);
  await page.emulateMedia({ contrast: 'more' });
  expect(await borderContrast(card)).toBeGreaterThanOrEqual(7);
});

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

test('Dark Today keeps readable text, controls and keyboard focus against its surfaces', async ({ app, page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await app.open({ saved: { v: 3, lang: 'en', theme: 'dark', data: {} } });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.keyboard.press('Tab');
  const start = page.locator('#startBtn');
  await start.focus();
  await start.hover();
  const ratios = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const token = name => root.getPropertyValue(name).trim();
    const canvas = document.createElement('canvas').getContext('2d');
    const light = color => {
      canvas.clearRect(0, 0, 1, 1);
      canvas.fillStyle = color;
      canvas.fillRect(0, 0, 1, 1);
      const rgb = Array.from(canvas.getImageData(0, 0, 1, 1).data).slice(0, 3).map(c => {
        const v = c / 255;
        return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
      });
      return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
    };
    const ratio = (a, b) => {
      const one = light(a), two = light(b);
      return (Math.max(one, two) + .05) / (Math.min(one, two) + .05);
    };
    const surfaces = ['--paper', '--paper2', '--card'].map(token);
    const style = selector => getComputedStyle(document.querySelector(selector));
    const next = style('.plan-item[aria-current="step"]');
    const badge = style('.plan-item[aria-current="step"] .ck');
    const cta = style('#startBtn');
    const switchContrast = (selector) => {
      const track = document.querySelector(selector);
      return ratio(getComputedStyle(track, '::after').backgroundColor, getComputedStyle(track).backgroundColor);
    };
    const text = Object.fromEntries(['--ink', '--ink2', '--muted', '--faint'].map(name =>
      [name, Math.min(...[...surfaces, next.backgroundColor].map(bg => ratio(token(name), bg)))]));
    return {
      themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      bodyWeight: style('body').fontWeight,
      text: {
        ...text,
        primary: ratio(cta.color, cta.backgroundColor),
        step: ratio(badge.color, badge.backgroundColor),
        license: ratio(style('.osmd-lic').color, style('body').backgroundColor),
        footer: ratio(style('footer').color, style('body').backgroundColor),
      },
      controls: {
        boundary: Math.min(...[...surfaces, next.backgroundColor].map(bg => ratio(token('--ctl-line'), bg))),
        focus: cta.outlineStyle === 'none' ? 0 : Math.min(...surfaces.map(bg => ratio(cta.outlineColor, bg))),
        switchChecked: switchContrast('#set-synth + .track'),
        switchUnchecked: switchContrast('#set-wake + .track'),
      },
    };
  });
  expect(ratios.themeColor).toBe('#121110');
  expect(ratios.bodyWeight).toBe('400');
  for (const [name, ratio] of Object.entries(ratios.text)) expect(ratio, name).toBeGreaterThanOrEqual(4.5);
  for (const [name, ratio] of Object.entries(ratios.controls)) expect(ratio, name).toBeGreaterThanOrEqual(3);
});

test('Today progress animates in place and motion preferences suppress movement', async ({ app, page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await app.open();
  const animateProgress = count => page.evaluate(count => {
    const { data, todayN, refreshToday } = window.__etude;
    const bar = document.querySelector('#plan-list [data-plan="review"] .plan-bar i');
    const dot = document.querySelector('#goaldots i');
    const segment = document.querySelector('#plan-segs i');
    const nodes = [bar, dot, segment];
    nodes.forEach(node => getComputedStyle(node).backgroundColor);
    Object.assign(data, { todayDay: todayN(), todayCount: count, revDay: todayN(), revToday: count });
    refreshToday();
    return nodes.map(node => node.getAnimations().map(anim => anim.transitionProperty));
  }, count);
  const [bar, dot, segment] = await animateProgress(6);
  expect(bar).toContain('width');
  expect(dot).toContain('background-color');
  expect(segment).toContain('background-color');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await animateProgress(12)).toEqual([[], [], []]);
  const tool = page.locator('#tools .tool').first();
  await tool.hover();
  await page.mouse.down();
  try {
    await expect(tool).toHaveCSS('transform', 'none');
    await expect(tool.locator('.tool-go')).toHaveCSS('transform', 'none');
  } finally {
    await page.mouse.up();
  }
});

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
  const step = page.locator('.plan-item[aria-current="step"] .ck');
  await expect(step).toHaveCSS('forced-color-adjust', 'none');
  expect(await step.evaluate(node => getComputedStyle(node).color !== getComputedStyle(node).backgroundColor)).toBe(true);
  await page.locator('#settingsBtn').click();
  const fill = pressed => page.locator(`#set-theme button[aria-pressed="${pressed}"]`).first().evaluate(node => getComputedStyle(node).backgroundColor);
  expect(await fill('true')).not.toBe(await fill('false'));
});

test('a request for more contrast strengthens rules and secondary text', async ({ app }) => {
  const page = await app.open({ hash: 'method' });
  const card = page.locator('#view-method .principle');
  expect(await borderContrast(card)).toBeLessThan(3);
  await page.emulateMedia({ contrast: 'more', reducedMotion: 'reduce' });
  expect(await borderContrast(card)).toBeGreaterThanOrEqual(7);
  await page.evaluate(() => { window.__etude.theme = 'dark'; window.__etude.applyTheme(); });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const switches = await page.evaluate(() => {
    const canvas = document.createElement('canvas').getContext('2d');
    const light = color => {
      canvas.clearRect(0, 0, 1, 1);
      canvas.fillStyle = color;
      canvas.fillRect(0, 0, 1, 1);
      const rgb = Array.from(canvas.getImageData(0, 0, 1, 1).data).slice(0, 3).map(c => {
        const v = c / 255;
        return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
      });
      return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
    };
    const ratio = (a, b) => (Math.max(light(a), light(b)) + .05) / (Math.min(light(a), light(b)) + .05);
    const check = sel => {
      const track = document.querySelector(sel);
      return ratio(getComputedStyle(track, '::after').backgroundColor, getComputedStyle(track).backgroundColor);
    };
    return { checked: check('#set-synth + .track'), unchecked: check('#set-wake + .track') };
  });
  expect(switches.checked).toBeGreaterThanOrEqual(3);
  expect(switches.unchecked).toBeGreaterThanOrEqual(3);
});

test('Dark score selection and count-in keep contrast on both Paper and Night sheets', async ({ app }) => {
  const page = await app.open({ saved: { v: 3, lang: 'en', theme: 'dark', data: {} }, hash: 'analysis' });
  await expect(page.locator('#an-roll')).toBeAttached();
  const measure = look => page.evaluate(look => {
    const roll = document.getElementById('an-roll');
    roll.dataset.look = look;
    document.body.dataset.scoreLook = look; // the app sets both (scoreShowLook)
    const sheetBg = look === 'paper' ? '#fffefa' : '#1d1a17';
    const marquee = document.createElement('div');
    marquee.className = 'an-marquee';
    document.body.append(marquee);
    const count = document.getElementById('pr-count');
    const canvas = document.createElement('canvas').getContext('2d');
    const composite = (fg, bg) => {
      canvas.fillStyle = bg;
      canvas.fillRect(0, 0, 1, 1);
      canvas.fillStyle = fg;
      canvas.fillRect(0, 0, 1, 1);
      const rgb = Array.from(canvas.getImageData(0, 0, 1, 1).data).slice(0, 3).map(c => {
        const v = c / 255;
        return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4;
      });
      return .2126 * rgb[0] + .7152 * rgb[1] + .0722 * rgb[2];
    };
    const ratio = (fg, bg) => {
      const one = composite(fg, bg), two = composite(bg, bg);
      return (Math.max(one, two) + .05) / (Math.min(one, two) + .05);
    };
    const selection = ratio(getComputedStyle(marquee).borderTopColor, sheetBg);
    const countIn = ratio(getComputedStyle(count).color, sheetBg);
    marquee.remove();
    return { selection, countIn };
  }, look);
  for (const look of ['paper', 'night']) {
    const res = await measure(look);
    expect(res.selection, `${look} selection`).toBeGreaterThanOrEqual(3);
    expect(res.countIn, `${look} countIn`).toBeGreaterThanOrEqual(3);
  }
});

test('Settings headings and sight-reading generator render minimalist monochrome SVG icons', async ({ app }) => {
  const page = await app.open({ hash: 'read' });
  await page.locator('#rd-gen').waitFor({ state: 'attached' });
  await expect(page.locator('#rd-gen svg.btn-ic[aria-hidden="true"]')).toHaveCount(1);
  expect(await page.locator('#rd-gen').textContent()).not.toContain('🎲');
  await page.locator('#settingsBtn').click();
  await expect(page.locator('#drawer h3 svg.set-ic[aria-hidden="true"]')).toHaveCount(9);
  await page.locator('#set-lang button[data-v="ro"]').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'ro');
  await expect(page.locator('#drawer h3 svg.set-ic[aria-hidden="true"]')).toHaveCount(9);
  await expect(page.locator('#rd-gen svg.btn-ic[aria-hidden="true"]')).toHaveCount(1);
  expect(await page.locator('#rd-gen').textContent()).not.toContain('🎲');
});

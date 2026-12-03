import { test, expect } from '../helpers/fixtures.mjs';
import { STRINGS } from '../../src/locales/index.js';

// Keyboard reach, screen names and control boundaries (WCAG 2.1.1, 2.4.2, 1.4.11).

test('Practice > Progressions: arrow keys, Home and End move between Exercise and Play along', async ({ app }) => {
  const page = await app.open({ hash: 'practice' });
  await page.locator('#pr-t-prog').click();
  const drill = page.locator('#pr-prog-split [data-v="drill"]'), along = page.locator('#pr-prog-split [data-v="along"]');
  await expect(drill).toHaveAttribute('aria-selected', 'true');
  await expect(along).toHaveAttribute('tabindex', '-1');
  await drill.focus();
  await page.keyboard.press('ArrowRight');
  await expect(along).toBeFocused();
  await expect(along).toHaveAttribute('aria-selected', 'true');
  await expect(along).toHaveAttribute('tabindex', '0');
  await expect(page.locator('#pr-mode button[data-v="along"]')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Home');
  await expect(drill).toBeFocused();
  await expect(drill).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(along).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowLeft');
  await expect(drill).toHaveAttribute('aria-selected', 'true');
});

for (const [hash, start] of [['today', '#startBtn'], ['practice', '#pr-start']]) {
  test(`${hash}: starting a drill and Next keep the keyboard on the question`, async ({ app }) => {
    const page = await app.open({ hash });
    await page.locator(start).focus();
    await page.keyboard.press('Enter');
    const prompt = page.locator('#q-prompt');
    await expect(page.locator('#session')).toBeVisible();
    await expect(prompt).toBeFocused();
    await page.locator('#q-reveal').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#q-next')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#q-next')).toBeHidden();
    await expect(prompt).toBeFocused();
    // The next Tab goes on inside the drill instead of starting over at the keys.
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => document.getElementById('session').contains(document.activeElement))).toBe(true);
  });
}

test('the tab title names the screen in the interface language', async ({ app }) => {
  const page = await app.open({ hash: 'learn' });
  await expect(page).toHaveTitle(`${STRINGS.en.nav_learn} — Étude`);
  await page.evaluate(() => window.__etude.show('practice'));
  await expect(page).toHaveTitle(`${STRINGS.en.nav_drills} — Étude`);
  await page.evaluate(() => window.__etude.show('read'));
  await expect(page).toHaveTitle(`${STRINGS.en.nav_read} — Étude`);
  await page.evaluate(() => window.__etude.show('today'));
  await expect(page).toHaveTitle(`${STRINGS.en.nav_today} — Étude`);
  await page.locator('#settingsBtn').click();
  await page.locator('#set-lang button[data-v="ro"]').click();
  await expect(page).toHaveTitle(`${STRINGS.ro.nav_today} — Étude`);
  await page.keyboard.press('Escape');
  await page.locator('#nav button[data-view="analysis"]').click();
  await expect(page).toHaveTitle(`${STRINGS.ro.nav_scores} — Étude`);
});

test('control borders reach 3:1 against the page and the card in both themes', async ({ app }) => {
  const page = await app.open({ hash: 'practice' });
  const measure = () => page.evaluate(() => {
    const rgb = (s) => s.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
    const lum = (c) => c.map((v) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); })
      .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
    const ratio = (a, b) => { const l1 = lum(rgb(a)), l2 = lum(rgb(b)); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
    const root = getComputedStyle(document.documentElement);
    const paper = root.getPropertyValue('--paper').trim(), card = root.getPropertyValue('--card').trim();
    const toRgb = (hex) => { const h = hex.replace('#', ''); return `rgb(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)})`; };
    // An icon button, a mode button, a select, the MIDI chip and a plain button.
    const controls = ['#settingsBtn', '#modeNav button[aria-current="false"]', 'select', '#midiChip', '.btn:not(.primary)'];
    return controls.map((sel) => {
      const el = document.querySelector(sel);
      if (!el) return { sel, page: 0, card: 0 };
      const border = getComputedStyle(el).borderTopColor;
      return { sel, page: ratio(border, toRgb(paper)), card: ratio(border, toRgb(card)) };
    });
  });
  for (const theme of ['light', 'dark']) {
    await page.evaluate((t) => { window.__etude.theme = t; window.__etude.applyTheme(); }, theme);
    for (const r of await measure()) {
      expect(r.page, `${theme} ${r.sel} on the page`).toBeGreaterThanOrEqual(3);
      expect(r.card, `${theme} ${r.sel} on a card`).toBeGreaterThanOrEqual(3);
    }
  }
});

test('the mode bar has its own landmark name, and each language button names its language', async ({ app }) => {
  const page = await app.open({ hash: 'practice' });
  await expect(page.locator('#modeNav')).toHaveAttribute('aria-label', STRINGS.en.nav_practice);
  await page.evaluate(() => window.__etude.show('learn'));
  await expect(page.locator('#modeNav')).toHaveAttribute('aria-label', STRINGS.en.nav_learn);
  for (const v of ['en', 'ro', 'es', 'fr', 'de', 'it', 'pt-BR'])
    await expect(page.locator(`#set-lang button[data-v="${v}"]`)).toHaveAttribute('lang', v);
});

test('the Learn outline lists sections, not the headings of lesson widgets', async ({ app, page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await app.open({ hash: 'learn' });
  await page.evaluate(() => window.__etude.learnReady);
  const chapters = page.locator('#learnToc button[data-li]');
  let checked = 0;
  for (let i = 0; i < await chapters.count(); i++) {
    await chapters.nth(i).click();
    const widgetHeads = await page.locator('#learnBody [data-widget] h4').allTextContents();
    if (!widgetHeads.length) continue;
    const entries = (await page.locator('#learnRail [data-lsec]').allTextContents()).map((t) => t.trim());
    for (const head of widgetHeads) expect(entries).not.toContain(head.replace(/^[^\p{L}\p{N}]+/u, '').trim());
    checked++;
  }
  expect(checked).toBeGreaterThan(0);
});

test('long lists are one Tab stop with arrow keys inside: Learn chapters, the circle of fifths, the drill grid', async ({ app, page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await app.open({ hash: 'learn' });
  await page.evaluate(() => window.__etude.learnReady);
  const lists = [
    { open: async () => {}, items: '#learnToc button[data-li]' },
    { open: async () => { await page.evaluate(() => window.__etude.show('explore')); }, items: '#view-explore .cof-k' },
    { open: async () => { await page.evaluate(() => window.__etude.show('read')); await page.locator('#rdt-drills').click(); }, items: '#rdx-ladder .rdx-lv' },
  ];
  for (const { open, items } of lists) {
    await open();
    const all = page.locator(items);
    await expect(all.first()).toBeVisible();
    // Exactly one item is in the Tab order.
    expect(await all.evaluateAll((els) => els.filter((el) => el.tabIndex === 0).length), items).toBe(1);
    const start = all.locator('xpath=self::*[@tabindex="0"]').first();
    await start.focus();
    const before = await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 80));
    await page.keyboard.press('ArrowRight');
    const after = await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 80));
    expect(after, items).not.toBe(before);
    // The item focused last is now the Tab stop.
    expect(await all.evaluateAll((els) => els.filter((el) => el.tabIndex === 0).length), items).toBe(1);
    await page.keyboard.press('Home');
    expect(await page.evaluate((sel) => document.activeElement === [...document.querySelectorAll(sel)].find((el) => el.getClientRects().length), items), items).toBe(true);
  }
});

test('a 320px phone holds the German answer switch of an ear drill', async ({ app, page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await app.open({ hash: 'practice', lang: 'de' });
  await page.locator('#pr-t-interval').click();
  await page.locator('#pr-mode button[data-v="ear"]').click();
  await page.locator('#pr-mobile-start').click();
  await expect(page.locator('#q-ansmode')).toBeVisible();
  const fit = await page.evaluate(() => {
    const box = document.getElementById('q-ansmode').getBoundingClientRect();
    return { left: box.left, right: box.right, width: document.documentElement.clientWidth, page: document.documentElement.scrollWidth,
      clipped: [...document.querySelectorAll('#q-ansmode button')].filter(b => b.scrollWidth > b.clientWidth).map(b => b.textContent) };
  });
  expect(fit.left).toBeGreaterThanOrEqual(0);
  expect(fit.right).toBeLessThanOrEqual(fit.width);
  expect(fit.page).toBeLessThanOrEqual(fit.width);
  expect(fit.clipped).toEqual([]);
});

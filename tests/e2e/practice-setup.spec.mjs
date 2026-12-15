import { test, expect, todayN } from '../helpers/fixtures.mjs';

// The Practice setup screen ("Drill one thing"): Continue strip, topic cards, How to answer, key chips, Start.
const TOPICS = ['interval', 'chord', 'scale', 'prog', 'melody'];
// Which modes each topic keeps visible, and which is initially pressed.
const RULES = {
  interval: { visible: ['play', 'ear', 'keys'], pressed: 'play' },
  chord: { visible: ['play', 'ear', 'keys'], pressed: 'play' },
  scale: { visible: ['tech', 'play', 'ear'], pressed: 'play' },
  prog: { visible: ['play', 'ear'], pressed: 'play' },
  melody: { visible: [], pressed: null },
};
// Play along shows for Progressions only (practice-moved.spec.mjs); the hidden button is left out here.
const modeState = page => page.evaluate(() => [...document.querySelectorAll('#pr-mode:not([hidden]) button:not([hidden])')].map(b => ({ v: b.dataset.v, off: b.disabled, on: b.getAttribute('aria-pressed') === 'true' })));
const checkedTopic = page => page.evaluate(() => [...document.querySelectorAll('#pr-topics [role=radio][aria-checked=true]')].map(b => b.dataset.v));
const noPageScroll = page => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
const lastDrill = { cat: 'chord', mode: 'ear', keys: false, key: '2', c: 4, n: 5, day: todayN() };

test.describe('Practice setup', () => {
  test('each topic card selects its topic and applies its mode rules', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    await expect(page.locator('#pr-topics [role=radio]')).toHaveCount(5);
    for (const cat of TOPICS) {
      await page.locator(`#pr-t-${cat}`).click();
      expect(await checkedTopic(page)).toEqual([cat]);
      await expect(page.locator(`#pr-t-${cat}`)).toHaveAttribute('tabindex', '0');
      const modes = await modeState(page);
      expect(modes.map(m => m.v), cat).toEqual(RULES[cat].visible);
      expect(modes.filter(m => m.off), cat).toEqual([]);
      expect(modes.find(m => m.on)?.v ?? null, cat).toEqual(RULES[cat].pressed);
      expect(await page.evaluate(() => window.__etude.prChoice().cat)).toBe(cat);
      await expect(page.locator('#pr-prog-split')).toBeVisible({ visible: cat === 'prog' });
      await expect(page.locator('#pr-mel-cfg')).toBeVisible({ visible: cat === 'melody' });
    }
    // Note: in scale Tech mode, SRS note appears; in regular mode note is hidden.
    await page.locator('#pr-t-scale').click();
    await page.locator('#pr-mode button[data-v="tech"]').click();
    await expect(page.locator('#pr-mode-note')).toBeVisible();
    // The four review topics show their mastered counts; melodies show none.
    for (const cat of TOPICS.slice(0, 4)) await expect(page.locator(`#pr-t-${cat}-m`)).toContainText(/^\d+ mastered of \d+$/);
    await expect(page.locator('#pr-t-melody-m')).toBeHidden();
  });

  test('an ear mode is saved as the on-keys choice, and Start runs the chosen drill', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    await page.locator('#pr-t-chord').click();
    await page.locator('#pr-mode button[data-v="keys"]').click();
    expect(await page.evaluate(() => window.__etude.data.settings.earKeys)).toBe(true);
    await page.locator('#pr-mode button[data-v="ear"]').click();
    expect(await page.evaluate(() => window.__etude.data.settings.earKeys)).toBe(false);
    await expect(page.locator('#pr-mode-hint')).toHaveText('Listen to the sound and identify it from multiple choices.');
    await expect(page.locator('#pr-start')).toHaveText('Start exercise');
    await page.locator('#pr-start').click();
    await expect(page.locator('#session')).toBeVisible();
    expect(await page.evaluate(() => window.__etude.SES.targeted)).toEqual({ cat: 'chord', mode: 'ear', key: 'all', chordTier: 'triads' });
  });

  test('the key chips set the key, one chip at a time', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    const chips = page.locator('#pr-keys [role=radio]');
    await expect(chips).toHaveCount(13);
    await expect(chips.first()).toHaveText('All keys');
    await expect(chips.first()).toHaveAttribute('aria-checked', 'true');
    await page.locator('#pr-keys [data-v="7"]').click();
    await expect(page.locator('#pr-keys [aria-checked=true]')).toHaveCount(1);
    await expect(page.locator('#pr-keys [data-v="7"]')).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('#pr-key')).toHaveValue('7');
    await expect(page.locator('#pr-start')).toHaveText('Start exercise');
    // Arrow keys move through the chips and select.
    await page.locator('#pr-keys [data-v="7"]').focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#pr-keys [data-v="8"]')).toBeFocused();
    await expect(page.locator('#pr-key')).toHaveValue('8');
    await page.locator('#pr-start').click();
    expect(await page.evaluate(() => window.__etude.SES.targeted)).toEqual({ cat: 'interval', mode: 'play', key: '8' });
  });

  test('the Continue strip shows the last drill and restarts it with one tap', async ({ app }) => {
    const page = await app.open({ saved: { v: 3, lang: 'en', data: { lastDrill } }, hash: 'practice' });
    const strip = page.locator('#pr-last');
    await expect(strip).toBeVisible();
    await expect(strip).toContainText('Last drill · Chords · Recognise chord · D — 4 / 5 correct (80%)');
    await page.locator('#pr-redo').click();
    await expect(page.locator('#session')).toBeVisible();
    expect(await page.evaluate(() => window.__etude.SES.targeted)).toEqual({ cat: 'chord', mode: 'ear', key: '2', chordTier: 'triads' });
    expect(await page.evaluate(() => window.__etude.data.settings.earKeys)).toBe(false);
    // The setup now holds that drill too, so Start after End runs it again.
    await page.locator('#ses-end').click();
    expect(await page.evaluate(() => window.__etude.prChoice())).toEqual({ cat: 'chord', mode: 'ear', key: '2' });
  });

  test('Continue runs a by-ear Progressions drill by ear, even when the saved record says on keys', async ({ app }) => {
    const saved = { v: 3, lang: 'en', data: { lastDrill: { cat: 'prog', mode: 'ear', keys: true, key: '9', c: 1, n: 2, day: todayN() } } };
    const page = await app.open({ saved, hash: 'practice' });
    await expect(page.locator('#pr-last')).toContainText('Last drill · Progressions · Recognise progression · A — 1 / 2 correct (50%)');
    await page.locator('#pr-t-interval').click();
    await page.locator('#pr-mode button[data-v="play"]').click();
    await page.locator('#pr-redo').click();
    expect(await page.evaluate(() => window.__etude.SES.targeted)).toEqual({ cat: 'prog', mode: 'ear', key: '9' });
  });

  test('no Continue strip before the first drill', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    await expect(page.locator('#pr-last')).toBeHidden();
  });

  // The Today focus cards are gone; the topic cards replace them (practice-moved.spec.mjs checks Today).
  test('from Today, the Practice tab and a topic card set up that topic', async ({ app }) => {
    const page = await app.open();
    await expect(page.locator('#focusGrid')).toHaveCount(0);
    await page.locator('#nav button[data-view="practice"]').click();
    await expect(page.locator('#view-practice')).toHaveClass(/active/);
    await page.locator('#pr-t-prog').click();
    expect(await checkedTopic(page)).toEqual(['prog']);
    await expect(page.locator('#pr-mode button[data-v="keys"]')).toBeDisabled();
    await expect(page.locator('#pr-topics')).not.toHaveClass(/focus-grid/);
    expect(await page.locator('#pr-topics').evaluate(el => getComputedStyle(el).display)).toBe('grid');
  });

  test('a Progress "Needs work" item opens Practice on its topic, with the topic rules applied', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    await page.locator('#pr-mode button[data-v="keys"]').click(); // the saved preference, which Progressions cannot use
    await page.evaluate(() => {
      const api = window.__etude, it = api.ITEMS.find(x => x.cat === 'prog');
      api.data.srs[it.id] = { box: 1, ease: 2.5, due: 0, reps: 4, lapses: 2, last: 0 };
      api.show('progress');
    });
    await page.locator('#weakList button').first().click();
    await expect(page.locator('#view-practice')).toHaveClass(/active/);
    expect(await checkedTopic(page)).toEqual(['prog']);
    await expect(page.locator('#pr-mode button[data-v="keys"]')).toBeDisabled();
    await expect(page.locator('#pr-mode button[data-v="ear"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#pr-start')).toBeFocused();
  });

  test('a Learn link opens Practice on its topic', async ({ app }) => {
    const page = await app.open();
    await page.evaluate(() => {
      const a = document.createElement('a');
      a.href = '#';
      a.dataset.go = 'practice';
      a.dataset.cat = 'scale';
      document.getElementById('learnBody').appendChild(a);
      a.click();
    });
    await expect(page.locator('#view-practice')).toHaveClass(/active/);
    expect(await checkedTopic(page)).toEqual(['scale']);
  });

  test('the topic cards are a radio group: arrow keys, Home and End move and select', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    await expect(page.locator('#pr-topics')).toHaveAttribute('role', 'radiogroup');
    await expect(page.locator('#pr-topics [tabindex="0"]')).toHaveCount(1);
    await page.locator('#pr-t-interval').focus();
    const step = async (key, cat) => {
      await page.keyboard.press(key);
      await expect(page.locator(`#pr-t-${cat}`)).toBeFocused();
      expect(await checkedTopic(page)).toEqual([cat]);
    };
    await step('ArrowRight', 'chord');
    await step('ArrowDown', 'scale');
    await step('ArrowLeft', 'chord');
    await step('End', 'melody');
    await step('ArrowRight', 'interval'); // wraps around
    await step('ArrowUp', 'melody');
    await step('Home', 'interval');
    await expect(page.locator('#pr-topics [tabindex="0"]')).toHaveCount(1);
    // Tab leaves the group in one step, and Shift+Tab comes back to the checked card.
    await page.keyboard.press('Tab');
    await expect(page.locator('#pr-mode button[data-v="play"]')).toBeFocused();
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#pr-t-interval')).toBeFocused();
  });

  for (const width of [390, 360]) {
    test(`at ${width}px: two cards across, key selector uses 4x3 grid with All keys above, no sideways page scroll`, async ({ app, page }) => {
      await page.setViewportSize({ width, height: 844 });
      await app.open({ saved: { v: 3, lang: 'en', data: { lastDrill } }, hash: 'practice' });
      await expect(page.locator('#pr-last')).toBeVisible();
      expect(await noPageScroll(page)).toBe(true);
      expect(await page.locator('#pr-topics').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(2);
      expect(await page.locator('#pr-keys').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(4);
      const keyGrid = await page.evaluate(() => {
        const all = document.querySelector('#pr-keys [data-v="all"]').getBoundingClientRect();
        const c0 = document.querySelector('#pr-keys [data-v="0"]').getBoundingClientRect();
        return { allBottom: all.bottom, c0Top: c0.top, allWidth: all.width, c0Width: c0.width };
      });
      expect(keyGrid.allBottom).toBeLessThanOrEqual(keyGrid.c0Top);
      expect(keyGrid.allWidth).toBeGreaterThan(keyGrid.c0Width * 3);
      await page.locator('#pr-keys [data-v="11"]').click();
      await expect(page.locator('#pr-keys [data-v="11"]')).toBeInViewport();
      expect(await noPageScroll(page)).toBe(true);
      const start = await page.locator('#pr-start').boundingBox(), panel = await page.locator('.pr-setup').boundingBox();
      expect(start.width).toBeGreaterThan(panel.width - 50); // full width inside the panel
      // Touch targets: 44px or more.
      for (const sel of ['#pr-topics [role=radio]', '#pr-keys [role=radio]', '#pr-mode button:not([hidden])', '#pr-start', '#pr-redo']) {
        const sizes = await page.locator(sel).evaluateAll(els => els.map(el => { const r = el.getBoundingClientRect(); return Math.min(r.width, r.height); }));
        for (const s of sizes) expect(s, sel).toBeGreaterThanOrEqual(44);
      }
    });
  }

  test('five cards across on an ultra-wide screen (3+2 on laptop), in the light and the dark theme', async ({ app, page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await app.open({ hash: 'practice' });
    expect(await page.locator('#pr-topics').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(3);
    await page.setViewportSize({ width: 1440, height: 900 });
    expect(await page.locator('#pr-topics').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length)).toBe(5);
    const look = () => page.locator('#pr-t-interval').evaluate(el => ({ bg: getComputedStyle(el).backgroundColor, ink: getComputedStyle(el.querySelector('.k')).color }));
    const light = await look();
    await page.evaluate(() => { window.__etude.theme = 'dark'; window.__etude.applyTheme(); });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    // The cards fade between themes (.focus transition), so wait for the end colours.
    await expect.poll(async () => { const dark = await look(); return dark.bg !== light.bg && dark.ink !== light.ink; }).toBe(true);
  });

  test('wide screens: "How to answer" lines up with "Key" beside it; Progressions keep their split above it', async ({ app, page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await app.open({ hash: 'practice' });
    const tops = () => page.evaluate(() => ['pr-mode-h', 'pr-key-h', 'pr-prog-split'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().top)));
    for (const topic of ['interval', 'chord', 'scale']) {
      await page.locator(`#pr-t-${topic}`).click();
      const [mode, key] = await tops();
      expect(Math.abs(mode - key), topic).toBeLessThanOrEqual(1);
    }
    // Progressions: the Exercise / Play along split is the first row, level with Key; How to answer follows below it.
    await page.locator('#pr-t-prog').click();
    await expect(page.locator('#pr-prog-split')).toBeVisible();
    const [mode, key, split] = await tops();
    expect(Math.abs(split - key)).toBeLessThanOrEqual(1);
    expect(mode).toBeGreaterThan(split + 20);
  });

  test('wide screens: sub-config pills stay tight to content, 6x2 key grid sits beside options, Start closes at right', async ({ app, page }) => {
    for (const [width, height, cols] of [[1280, 800, 3], [1440, 900, 5], [1920, 1080, 5]]) {
      await page.setViewportSize({ width, height });
      await app.open({ hash: 'practice' });
      // Verify Intervals sub-config .seg tracks shrink-wrap tightly to their buttons (track padding + gaps only).
      await page.locator('#pr-t-interval').click();
      await page.locator('#pr-mode button[data-v="ear"]').click();
      const segTight = await page.evaluate(() => {
        const check = (id) => {
          const el = document.getElementById(id);
          const btns = [...el.querySelectorAll('button')];
          const sumW = btns.reduce((s, b) => s + b.getBoundingClientRect().width, 0);
          return el.getBoundingClientRect().width - sumW;
        };
        return { styleGap: check('pr-iv-style'), dirGap: check('pr-dir') };
      });
      expect(segTight.styleGap, `${width}px pr-iv-style`).toBeLessThan(20);
      expect(segTight.dirGap, `${width}px pr-dir`).toBeLessThan(20);
      expect(await page.locator('#pr-keys').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), `${width}px key cols`).toBe(6);

      await page.locator('#pr-t-prog').click();
      await page.locator('#pr-prog-split [data-v="along"]').click();
      const r = await page.evaluate(() => {
        const b = s => document.querySelector(s).getBoundingClientRect();
        return { split: b('#pr-prog-split'), key: b('#pr-key-h'), keys: b('#pr-keys'), start: b('#pr-start'), along: b('#pr-along'), panel: b('.pr-setup'), scroll: document.documentElement.scrollWidth };
      });
      const where = `${width}px`;
      expect(Math.abs(r.split.top - r.key.top), where).toBeLessThan(20);
      expect(r.key.left, where).toBeGreaterThan(r.panel.left + r.panel.width / 2 - 40);
      expect(r.keys.right, where).toBeLessThanOrEqual(r.panel.right + 1);
      expect(r.along.top, where).toBeGreaterThan(r.keys.bottom);
      expect(r.start.right, where).toBeGreaterThan(r.panel.right - 40);
      expect(r.scroll, where).toBeLessThanOrEqual(width);
      expect(await page.locator('#pr-topics').evaluate(el => getComputedStyle(el).gridTemplateColumns.split(' ').length), where).toBe(cols);
    }
  });

  for (const theme of ['light', 'dark']) {
    test(`selection hierarchy and WCAG AA contrast hold in the ${theme} theme`, async ({ app, page }) => {
      await app.open({ hash: 'practice', saved: { v: 3, theme, gen: '', data: {} } });
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const audit = await page.evaluate(() => {
        const toRgb = (str) => {
          const c = document.createElement('canvas');
          c.width = c.height = 1;
          const ctx = c.getContext('2d');
          ctx.fillStyle = str;
          ctx.fillRect(0, 0, 1, 1);
          const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
          return [r / 255, g / 255, b / 255];
        };
        const lum = (rgb) => rgb.map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
          .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
        const cr = (fg, bg) => {
          const l1 = lum(toRgb(fg)), l2 = lum(toRgb(bg));
          return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        };
        const segActive = getComputedStyle(document.querySelector('#pr-mode button[aria-pressed="true"]'));
        const keyActive = getComputedStyle(document.querySelector('#pr-keys [aria-checked="true"]'));
        const startBtn = getComputedStyle(document.querySelector('#pr-start'));
        return {
          segBg: segActive.backgroundColor,
          keyBg: keyActive.backgroundColor,
          startBg: startBtn.backgroundColor,
          segCr: cr(segActive.color, segActive.backgroundColor),
          keyCr: cr(keyActive.color, keyActive.backgroundColor),
          startCr: cr(startBtn.color, startBtn.backgroundColor),
          segBorder: segActive.borderTopColor,
          keyRadius: keyActive.borderRadius,
        };
      });
      // Solid accent fill is reserved for the primary CTA; selections share soft-accent styling.
      expect(audit.segBg, theme).not.toBe(audit.startBg);
      expect(audit.keyBg, theme).not.toBe(audit.startBg);
      expect(audit.segBg, theme).toBe(audit.keyBg);
      expect(audit.segCr, `${theme} seg contrast`).toBeGreaterThanOrEqual(4.5);
      expect(audit.keyCr, `${theme} key contrast`).toBeGreaterThanOrEqual(4.5);
      expect(audit.startCr, `${theme} CTA contrast`).toBeGreaterThanOrEqual(4.5);
      expect(audit.keyRadius, `${theme} key radius`).toBe('8px');
    });
  }

  test('the setup follows the language and the note names', async ({ app }) => {
    const page = await app.open({ hash: 'practice' });
    await page.locator('#pr-keys [data-v="10"]').click();
    await page.evaluate(() => window.__etude.setLang('de'));
    await expect(page.locator('#pr-t-prog-n')).toHaveText('Akkordfolgen');
    await expect(page.locator('#pr-t-melody-d')).toHaveText('Hör dir eine kurze Melodie an und spiele sie auf den Tasten nach.');
    await expect(page.locator('#pr-keys [data-v="all"]')).toHaveText('Alle Tonarten');
    await expect(page.locator('#pr-keys [data-v="10"]')).toHaveAttribute('aria-checked', 'true');
    await expect(page.locator('#pr-start')).toHaveText('Übung starten');
  });
});

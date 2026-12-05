import { readFileSync } from 'node:fs';
import { test, expect } from '../helpers/fixtures.mjs';

test('a pending score-tools import does not show a false startup failure', async ({ page }) => {
  let release;
  let intercepted = 0;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(/score-(?:tools|import|svg-post|midi)(?:-.*\.js|\.ts)/, async route => {
    intercepted++;
    await gate;
    await route.continue();
  });
  try {
    await page.goto('etude.html#analysis/builtin/mary');
    await page.waitForFunction(() => document.documentElement.hasAttribute('data-app-pending'));
    await expect.poll(() => intercepted).toBeGreaterThan(0);
    await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 0)));
    await expect(page.locator('body > [role=alert]')).toHaveCount(0);
  } finally { release(); }
  await page.waitForFunction(() => typeof window.__etude?.show === 'function');
  await expect(page.locator('body > [role=alert]')).toHaveCount(0);
  await expect(page.locator('#view-analysis')).toHaveClass(/active/);
  await expect(page.locator('#an-panel')).toBeVisible();
});

test('Explore and Pieces catalog defer score tools until a piece is opened', async ({ app }) => {
  const page = await app.open({ hash: 'explore' });
  const requested = () => page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
  expect((await requested()).some(url => /score-tools|score-import\.ts|score-svg-post\.ts|score-midi\.ts/.test(url))).toBe(false);
  await page.evaluate(() => window.__etude.show('analysis'));
  await expect(page.locator('#view-analysis')).toHaveClass(/active/);
  await expect(page.locator('#pc-list .pc-item').first()).toBeVisible();
  expect((await requested()).some(url => /score-tools|score-import\.ts|score-svg-post\.ts|score-midi\.ts/.test(url))).toBe(false);
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  await page.waitForFunction(() => typeof window.__etude.scoreXmlNotes === 'function');
  expect((await requested()).some(url => /score-tools|score-import\.ts/.test(url))).toBe(true);
});

test('a failed library module can be retried without reloading or losing the open view', async ({ app }) => {
  const page = await app.open({ hash: 'explore' });
  let requests = 0;
  await page.route(/score-library-ui(?:-.*\.js|\.ts)/, async route => {
    requests++;
    if (requests === 1) await route.abort('failed');
    else await route.continue();
  });
  await page.evaluate(() => window.__etude.show('analysis'));
  await expect(page.locator('#an-tab-library')).toBeVisible();
  await page.locator('#an-tab-library').click();
  const retry = page.locator('#score-library-root > button');
  await expect(retry).toBeVisible();
  await retry.click();
  await expect(retry).toHaveCount(0);
  await expect(page).toHaveURL(/#analysis$/);
  await expect(page.locator('#score-library')).toBeVisible();
  expect(requests).toBe(2);
});

test('large scores render completely while the event loop continues to respond', async ({ app }) => {
  const page = await app.open({ hash: 'analysis' });
  const measures = Array.from({ length: 512 }, (_, i) => `<measure number="${i + 1}">${i ? '' : '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${['C', 'E', 'G', 'E'].map(step => `<note><pitch><step>${step}</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>`).join('')}</measure>`).join('');
  const xml = `<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${measures}</part></score-partwise>`;
  await page.evaluate(() => {
    window.__renderTicks = 0;
    window.__renderTimer = setInterval(() => {
      if (window.__etude.SCORE.engine && document.querySelector('#an-roll').getAttribute('aria-busy') === 'true') window.__renderTicks++;
    }, 0);
  });
  try {
    await page.locator('#an-file').setInputFiles({ name: 'large.xml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
    await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo && document.querySelector('#an-roll').getAttribute('aria-busy') === 'false');
    const state = await page.evaluate(() => ({ notes: window.__etude.AN.notes.length, bound: window.__etude.SCORE.heads.size, ticks: window.__renderTicks }));
    expect(state.notes).toBe(2048);
    expect(state.bound).toBe(2048);
    expect(state.ticks).toBeGreaterThan(2);
    // Supersede a queued redraw, then switch to the continuous view. Neither
    // cancellation nor the drawing batches may drop the final measures.
    await page.evaluate(() => {
      const e = window.__etude;
      e.SCORE.zoom = 1.2; e.scoreLayout();
      e.SCORE.layout = 'cont'; e.scoreLayout();
    });
    await page.waitForFunction(() => document.querySelector('#an-roll').getAttribute('aria-busy') === 'false');
    expect(await page.evaluate(() => window.__etude.SCORE.heads.size)).toBe(2048);
  } finally { await page.evaluate(() => clearInterval(window.__renderTimer)); }
});

test('mode changes reuse complete scores and refresh cached note labels', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  // This covers loads started by a visible switch, so nothing is prepared in the background.
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  const roll = page.locator('#an-roll');
  const ready = async (mode) => {
    await expect(roll).toHaveAttribute('aria-busy', 'false');
    await expect(roll).toHaveAttribute('data-layout', mode);
    await expect(roll.locator('.an-sheet')).toHaveCount(1);
  };
  const switchMode = async (mode) => {
    const popover = page.locator('#an-disp-pop');
    if (!await popover.isVisible()) await page.locator('#an-disp-btn').click();
    await popover.locator(`[data-score-mode="${mode}"]`).click();
    await ready(mode);
  };
  await switchMode('fit');
  await page.evaluate(() => {
    const e = window.__etude;
    e.pracSet('names', true);
    window.originalFit = {
      engine: e.SCORE.engine, container: document.querySelector('#an-roll .an-sheet'),
      spelling: e.SCORE.headSpell, renders: 0,
    };
    const original = e.SCORE.engine.render.bind(e.SCORE.engine);
    e.SCORE.engine.render = () => { window.originalFit.renders++; original(); };
    e.scoreSetView('cont');
    e.scoreSetView('fit'); // Cancel a pending load before its new renderer is mounted.
  });
  await ready('fit');
  await expect(roll.locator('.sc-nn-layer').first()).toBeAttached();
  const letterName = await roll.locator('.sc-nn-layer text').first().textContent();
  await switchMode('cont');
  expect(await page.evaluate(() => window.__etude.SCORE.engine === window.originalFit.engine)).toBe(false);
  await page.evaluate(() => window.__etude.pracSet('names', false));
  await switchMode('fit');
  await expect(roll.locator('.sc-nn-layer')).toHaveCount(0);
  expect(await page.evaluate(() => {
    const e = window.__etude, original = window.originalFit;
    return {
      same: e.SCORE.engine === original.engine && e.SCORE.headSpell === original.spelling
        && document.querySelector('#an-roll .an-sheet') === original.container,
      renders: original.renders,
      bound: e.SCORE.heads.size > 0 && [...e.SCORE.heads.values()].flat().every(note => note.isConnected),
    };
  })).toEqual({ same: true, renders: 0, bound: true });
  await page.evaluate(async () => { await window.__etude.scorePlay(false, 0); window.activeRun = window.__etude.SCORE.run; });
  await switchMode('cont');
  await page.locator('#set-notation button[data-v="solfege"]').dispatchEvent('click');
  await page.evaluate(() => window.__etude.pracSet('names', true));
  await switchMode('fit');
  await expect(roll.locator('.sc-nn-layer text').first()).not.toHaveText(letterName);
  expect(await page.evaluate(() => !!window.activeRun && window.__etude.SCORE.run === window.activeRun)).toBe(true);
});

test('every score mode stays ready after its first visit until the zoom changes', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  // Visible switches only: background preparation is covered separately.
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  const roll = page.locator('#an-roll');
  const switchMode = async (mode) => {
    const popover = page.locator('#an-disp-pop');
    if (!await popover.isVisible()) await page.locator('#an-disp-btn').click();
    await popover.locator(`[data-score-mode="${mode}"]`).click();
    await expect(roll).toHaveAttribute('aria-busy', 'false');
    await expect(roll).toHaveAttribute('data-layout', mode);
    await expect(roll.locator('.an-sheet')).toHaveCount(1);
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe(mode);
  };
  const views = {};
  for (const mode of ['fit', 'page', 'cont']) {
    await switchMode(mode);
    views[mode] = await page.evaluate(() => {
      const e = window.__etude, engine = e.SCORE.engine, original = engine.render.bind(engine);
      const view = { engine, container: document.querySelector('#an-roll .an-sheet'), renders: 0 };
      engine.render = () => { view.renders++; original(); };
      (window.scoreViews ??= []).push(view);
      return window.scoreViews.length - 1;
    });
  }
  for (const mode of ['fit', 'cont', 'page', 'fit']) {
    await switchMode(mode);
    expect(await page.evaluate((index) => {
      const e = window.__etude, view = window.scoreViews[index];
      return e.SCORE.engine === view.engine && document.querySelector('#an-roll .an-sheet') === view.container
        && [...e.SCORE.heads.values()].flat().every(note => note.isConnected);
    }, views[mode])).toBe(true);
  }
  expect(await page.evaluate(() => window.scoreViews.map(view => view.renders))).toEqual([0, 0, 0]);
  // A new zoom drops the hidden views, so returning to one draws it again at that zoom.
  await page.evaluate(() => window.__etude.scoreZoom(1.25));
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await switchMode('page');
  expect(await page.evaluate((index) => window.__etude.SCORE.engine === window.scoreViews[index].engine, views.page)).toBe(false);
  expect(await page.evaluate(() => {
    const score = window.__etude.SCORE;
    return score.zoom !== 1 && score.renderedZoom === score.zoom;
  })).toBe(true);
});

test('idle scores prepare the other views in the background and pause while playing', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await expect(roll).toHaveAttribute('data-layout', 'page');
  const cached = () => page.evaluate(() => [...window.__etude.scoreCachedLayouts.keys()].sort());
  await expect.poll(cached, { timeout: 30_000 }).toEqual(['cont', 'fit']);
  // The hidden copy of the panel is gone once the views are ready.
  await expect(page.locator('#an-stage > .an-score')).toHaveCount(1);
  await page.evaluate(() => {
    const e = window.__etude;
    window.prepared = [...e.scoreCachedLayouts.values()].map(entry => {
      const view = { layout: entry.layout, engine: entry.engine, container: entry.container, renders: 0 };
      const original = entry.engine.render.bind(entry.engine);
      entry.engine.render = () => { view.renders++; original(); };
      return view;
    });
  });
  for (const mode of ['fit', 'cont']) {
    const popover = page.locator('#an-disp-pop');
    if (!await popover.isVisible()) await page.locator('#an-disp-btn').click();
    await popover.locator(`[data-score-mode="${mode}"]`).click();
    await expect(roll).toHaveAttribute('data-layout', mode);
    await expect(roll).toHaveAttribute('aria-busy', 'false');
    expect(await page.evaluate((mode) => {
      const e = window.__etude, view = window.prepared.find(item => item.layout === mode);
      const heads = [...e.SCORE.heads.values()].flat();
      return {
        same: e.SCORE.engine === view.engine && roll().querySelector('.an-sheet') === view.container,
        layout: e.SCORE.renderedLayout,
        bound: heads.length === e.AN.notes.length && heads.every(head => head.isConnected && roll().contains(head)),
        geometry: !!e.SCORE.geo && e.SCORE.geo.pages.every(pageEl => !!pageEl && roll().contains(pageEl)),
        hidden: !!roll().closest('[aria-hidden="true"], [inert]'),
      };
      function roll() { return document.querySelector('#an-roll'); }
    }, mode)).toEqual({ same: true, layout: mode, bound: true, geometry: true, hidden: false });
  }
  expect(await page.evaluate(() => window.prepared.map(view => view.renders))).toEqual([0, 0]);
  // A new zoom drops the prepared views. Nothing is prepared again while the score plays.
  await page.evaluate(async () => {
    const e = window.__etude;
    e.scoreZoom(1.25);
    await e.scorePlay(false, 0);
  });
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  expect(await page.evaluate(() => {
    const e = window.__etude;
    return { playing: e.SCORE.playing, ready: e.scorePrewarmReady(), cached: e.scoreCachedLayouts.size, hosts: document.querySelectorAll('#an-stage > .an-score').length };
  })).toEqual({ playing: true, ready: false, cached: 0, hosts: 1 });
  await page.evaluate(() => window.__etude.scoreStop());
  await expect.poll(cached, { timeout: 30_000 }).toEqual(['fit', 'page']);
  expect(await page.evaluate(() => [...window.__etude.scoreCachedLayouts.values()].every(entry => entry.zoom === window.__etude.SCORE.zoom))).toBe(true);
});

test('a window resized during background preparation gets a page drawn for its new size', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  const switchMode = async (mode) => {
    const popover = page.locator('#an-disp-pop');
    if (!await popover.isVisible()) await page.locator('#an-disp-btn').click();
    await popover.locator(`[data-score-mode="${mode}"]`).click();
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe(mode);
    await expect(roll).toHaveAttribute('aria-busy', 'false');
  };
  await switchMode('cont');
  // A new zoom drops the Page view cached by that switch, so the background has to prepare it.
  await page.evaluate(() => window.__etude.scoreZoom(1.25));
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedZoom === window.__etude.SCORE.zoom && window.__etude.scoreCachedLayouts.size)).toBe(0);
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  // The window becomes short (landscape, under 560 px) while the hidden Page view is half drawn: Page then needs a
  // smaller top margin than the plan it was started with.
  await page.evaluate(() => {
    const e = window.__etude, fixPedals = e.scoreFixPedals;
    window.realInnerHeight = Object.getOwnPropertyDescriptor(window, 'innerHeight');
    e.scoreFixPedals = (root, report) => {
      if (root.id !== 'an-roll' && root.dataset.layout === 'page' && !window.shrunk) {
        window.shrunk = true;
        Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => 500 });
      }
      return fixPedals(root, report);
    };
    e.scorePrewarmEnabled = true;
  });
  await page.waitForFunction(() => window.shrunk === true);
  await page.setViewportSize({ width: 1000, height: 500 });
  await page.evaluate(() => Object.defineProperty(window, 'innerHeight', window.realInnerHeight));
  await expect.poll(() => page.evaluate(() => window.__etude.scoreCachedLayouts.has('page')), { timeout: 30_000 }).toBe(true);
  await expect(page.locator('#an-stage > .an-score')).toHaveCount(1);
  await switchMode('page');
  expect(await page.evaluate(() => {
    const score = window.__etude.SCORE;
    return { shortWindow: score.renderedSig.split('|')[5], height: score.renderedViewport.height };
  })).toEqual({ shortWindow: '1', height: 500 });
});

test('a prepared Page view is prepared again when the window becomes short', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.setViewportSize({ width: 1000, height: 900 });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  const roll = page.locator('#an-roll');
  const popover = page.locator('#an-disp-pop');
  await page.locator('#an-disp-btn').click();
  await popover.locator('[data-score-mode="cont"]').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe('cont');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  const pageView = () => page.evaluate(() => {
    const entry = window.__etude.scoreCachedLayouts.get('page');
    return entry ? entry.viewport.height : null;
  });
  await expect.poll(pageView, { timeout: 30_000 }).toBe(900);
  await page.setViewportSize({ width: 1000, height: 500 });
  await expect.poll(pageView, { timeout: 30_000 }).toBe(500);
  await page.evaluate(() => { window.preparedPage = window.__etude.scoreCachedLayouts.get('page').engine; });
  if (!await popover.isVisible()) await page.locator('#an-disp-btn').click();
  await popover.locator('[data-score-mode="page"]').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe('page');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  expect(await page.evaluate(() => {
    const score = window.__etude.SCORE;
    return { prepared: score.engine === window.preparedPage, shortWindow: score.renderedSig.split('|')[5] };
  })).toEqual({ prepared: true, shortWindow: '1' });
});

test('a visible engraving shows a delayed progress bar on the stage', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  const bar = () => page.evaluate(() => {
    const style = getComputedStyle(document.querySelector('#an-stage'), '::after');
    return { content: style.content, animation: style.animationName, delay: style.animationDelay };
  });
  expect((await bar()).content).toBe('none');
  // Hold the engraving open: the bar follows the panel's busy state.
  await page.evaluate(() => document.querySelector('#an-roll').setAttribute('aria-busy', 'true'));
  expect(await bar()).toEqual({ content: '""', animation: 'an-busy-sweep', delay: '0.3s' });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect((await bar()).animation).toBe('an-busy-still');
  await page.evaluate(() => document.querySelector('#an-roll').setAttribute('aria-busy', 'false'));
  expect((await bar()).content).toBe('none');
});

test('score lookahead stops at the first chord that would exceed the voice budget', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  const result = await page.evaluate(async () => {
    const e = window.__etude;
    e.pracSet('expressive', false);
    await e.scorePlay(false, 0);
    const r = e.SCORE.run;
    clearInterval(r.timer);
    cancelAnimationFrame(e.SCORE.followRaf);
    const original = {
      context: e.actx, bankContext: e.pianoBank.ctx, preview: e.previewNote, notes: e.AN.notes,
      voices: [...e.previewVoices],
    };
    const seen = [];
    try {
      const clock = { state: 'running', currentTime: 10.5 };
      e.pianoBank.cancelWarmIdle();
      e.actx = clock;
      e.pianoBank.ctx = clock;
      e.previewVoices.splice(0, e.previewVoices.length, ...Array.from({ length: 44 }, () => ({ previewEnd: 20, voiceKind: 'sampled' })));
      e.previewNote = (midi) => { seen.push(midi); };
      e.AN.notes = Array(750).fill(original.notes[0]);
      Object.assign(e.PRAC, { active: false, acc: true, hear: true, wait: false, metroOnly: false });
      Object.assign(r.segs[0], { a0: 10, t0: 0, t1: 8, f: 1 });
      r.route = [];
      r.ni = 0;
      r.notes = [[60, .9], [62, 1.2], [64, 1.2], [65, 1.25]].map(([midi, start]) => {
        const n = { ...original.notes[0], midi, roll: 0, graces: [] };
        return { n, i: 0, start, finish: start + .1 };
      });
      e.pracReserveLayoutAudio();
      const reserve = { seen: [...seen], next: r.ni };
      clock.currentTime = 11.1;
      e.pracTick();
      return { reserve, seen, next: r.ni };
    } finally {
      e.AN.notes = original.notes;
      e.actx = original.context;
      e.pianoBank.ctx = original.bankContext;
      e.previewVoices.splice(0, e.previewVoices.length, ...original.voices);
      e.previewNote = original.preview;
      e.scoreStop();
    }
  });
  expect(result).toEqual({ reserve: { seen: [60], next: 1 }, seen: [60, 62, 64, 65], next: 4 });
});

test('progressive fitting yields between layout passes and stops when superseded', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const result = await page.evaluate(async () => {
    const calls = [];
    let active = true;
    const engine = {
      updateRules() { calls.push('rules'); },
      layoutOnly() { calls.push('layout'); },
      hasExtraBreaks() { return true; },
      async renderProgressively(_current, yieldWork) { calls.push('render'); await yieldWork(); return true; },
    };
    const done = await window.__etude.scoreFitRenderProgressively(engine, true, 'test', () => active, { fit: null }, async () => {
      calls.push('yield');
      if (calls.includes('layout')) active = false;
    });
    return { done, calls };
  });
  expect(result).toEqual({ done: false, calls: ['yield', 'rules', 'layout', 'yield'] });
});

test('a first switch lets the browser paint between loading the new view and drawing it', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await expect(roll).toHaveAttribute('data-layout', 'page');
  await page.evaluate(() => {
    const events = window.switchEvents = [];
    const parse = DOMParser.prototype.parseFromString;
    DOMParser.prototype.parseFromString = function (...args) { events.push('parse'); return parse.apply(this, args); };
    new MutationObserver(records => {
      if (records.some(record => [...record.addedNodes].some(node => node.classList?.contains('an-sheet')))) events.push('replace');
    }).observe(document.querySelector('#an-roll'), { childList: true });
    const frame = () => { events.push('frame'); if (!events.includes('replace')) requestAnimationFrame(frame); };
    requestAnimationFrame(frame);
  });
  await page.locator('#an-disp-btn').click();
  await page.locator('#an-disp-pop [data-score-mode="cont"]').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe('cont');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  const events = await page.evaluate(() => window.switchEvents);
  const replaced = events.indexOf('replace'), loaded = events.lastIndexOf('parse', replaced);
  expect(loaded).toBeGreaterThanOrEqual(0);
  expect(events.slice(loaded, replaced)).toContain('frame');
});

test('background preparation starts with the view the user is likely to open next', async ({ app, page }) => {
  // Room for one prepared view, as on a phone that reports less than 4 GB.
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'deviceMemory', { configurable: true, get: () => 2 }));
  await app.open({ hash: 'analysis' });
  await page.setViewportSize({ width: 640, height: 900 });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await expect(roll).toHaveAttribute('data-layout', 'fit');
  const cached = () => page.evaluate(() => [...window.__etude.scoreCachedLayouts.keys()]);
  // Nothing chosen yet: from Fit width, Continuous.
  await expect.poll(cached, { timeout: 30_000 }).toEqual(['cont']);
  // After the user went to Page and back, Page.
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; });
  for (const mode of ['page', 'fit']) {
    const popover = page.locator('#an-disp-pop');
    if (!await popover.isVisible()) await page.locator('#an-disp-btn').click();
    await popover.locator(`[data-score-mode="${mode}"]`).click();
    await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe(mode);
    await expect(roll).toHaveAttribute('aria-busy', 'false');
  }
  await page.evaluate(() => { window.__etude.scoreClearCachedLayouts(); window.__etude.scorePrewarmEnabled = true; });
  await expect.poll(cached, { timeout: 30_000 }).toEqual(['page']);
});

test('leaving the view a score opened in does not make it the next one prepared', async ({ app, page }) => {
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'deviceMemory', { configurable: true, get: () => 2 }));
  await app.open({ hash: 'analysis' });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await expect(roll).toHaveAttribute('data-layout', 'page');
  await page.locator('#an-disp-btn').click();
  await page.locator('#an-disp-pop [data-score-mode="fit"]').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe('fit');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await page.evaluate(() => { window.__etude.scoreClearCachedLayouts(); window.__etude.scorePrewarmEnabled = true; });
  await expect.poll(() => page.evaluate(() => [...window.__etude.scoreCachedLayouts.keys()]), { timeout: 30_000 }).toEqual(['cont']);
});

test('a playing score keeps the recordings of its next notes and lets them go on stop', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; window.__etude.pcOpen('mary'); });
  await expect(page.locator('#an-roll')).toHaveAttribute('aria-busy', 'false');
  await page.evaluate(() => window.__etude.scorePlay(false, 0));
  const held = () => page.evaluate(() => {
    const e = window.__etude, keys = e.pianoBank.keys;
    const nearest = midi => keys.reduce((best, key) => Math.abs(key - midi) < Math.abs(best - midi) ? key : best, keys[0]);
    const first = e.SCORE.run?.notes[0]?.n.midi;
    const kept = [...e.pianoBank.heldKeys()];
    return { first: first != null && kept.includes(nearest(first)), decoded: kept.length > 0 && kept.every(key => e.pianoBank.buffers.has(key)) };
  });
  await expect.poll(held).toEqual({ first: true, decoded: true });
  await page.evaluate(() => window.__etude.scoreStop());
  expect(await page.evaluate(() => window.__etude.pianoBank.heldKeys().size)).toBe(0);
});

test('starting mid-piece skips earlier recordings and finishing naturally releases held keys', async ({ app, page }) => {
  const xml = `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>Two Bars</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><time><beats>2</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction placement="above"><sound tempo="240"/></direction><note><pitch><step>C</step><octave>2</octave></pitch><duration>2</duration><type>half</type></note></measure><measure number="2"><note><pitch><step>C</step><octave>6</octave></pitch><duration>2</duration><type>half</type></note></measure></part></score-partwise>`;
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; });
  await page.locator('#an-file').setInputFiles({ name: 'two-bars.xml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo && window.__etude.AN.notes.length === 2);
  await expect(page.locator('#an-roll')).toHaveAttribute('aria-busy', 'false');
  const started = await page.evaluate(async () => {
    const e = window.__etude, keys = e.pianoBank.keys;
    const nearest = midi => keys.reduce((best, key) => Math.abs(key - midi) < Math.abs(best - midi) ? key : best, keys[0]);
    const notes = e.fallData().slice().sort((a, b) => a.start - b.start);
    const firstMidi = notes[0].n.midi, second = notes[notes.length - 1];
    await e.scorePlay(false, second.start);
    const kept = [...e.pianoBank.heldKeys()];
    return {
      playing: e.SCORE.playing,
      holdsEarly: kept.includes(nearest(firstMidi)),
      holdsUpcoming: kept.includes(nearest(second.n.midi)),
    };
  });
  expect(started).toEqual({ playing: true, holdsEarly: false, holdsUpcoming: true });
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing), { timeout: 10_000 }).toBe(false);
  expect(await page.evaluate(() => window.__etude.pianoBank.heldKeys().size)).toBe(0);
});

test('Continuous drawn a few measures at a time matches a drawing of the whole system', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; });
  await page.locator('#an-file').setInputFiles({ name: 'fur-elise-beethoven.mxl', mimeType: 'application/vnd.recordare.musicxml', buffer: readFileSync(new URL('../fixtures/fur-elise-beethoven.mxl', import.meta.url)) });
  const roll = page.locator('#an-roll');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  await page.locator('#an-disp-btn').click();
  await page.locator('#an-disp-pop [data-score-mode="cont"]').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.renderedLayout)).toBe('cont');
  await expect(roll).toHaveAttribute('aria-busy', 'false');
  const result = await page.evaluate(async () => {
    const e = window.__etude, engine = e.SCORE.engine, box = document.querySelector('#an-roll');
    // Every element with its attributes and own text, after the pedal marks are placed. Windows change the order elements
    // are added in, and each window wraps a staff's part in its own osmd-staffline group; neither is read by the app.
    const drawing = () => {
      e.scoreFixPedals(box);
      return [...box.querySelectorAll('.an-sheet svg *')].filter(element => !element.matches('g.osmd-staffline')).map(element => [element.localName,
        ...[...element.attributes].filter(attribute => attribute.name !== 'id').map(attribute => `${attribute.name}=${attribute.value}`).sort(),
        [...element.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('')].join(' ')).sort();
    };
    let batches = 0;
    engine.render();
    const whole = drawing();
    const done = await engine.renderProgressively(() => true, async () => { batches++; });
    const windowed = drawing();
    // Pair the elements of the two drawings: names, attributes and text must match exactly, and every number in them
    // within 0.05 SVG units, since a window can round a coordinate differently (0.01 on Linux for a dotted line).
    const NUMBER = /-?\d+(?:\.\d+)?(?:e[-+]?\d+)?/gi, TOLERANCE = .05;
    const parse = entry => ({ entry, shape: entry.replace(NUMBER, '#'), numbers: (entry.match(NUMBER) ?? []).map(Number) });
    const pool = new Map();
    for (const item of windowed.map(parse)) {
      if (!pool.has(item.shape)) pool.set(item.shape, []);
      pool.get(item.shape).push(item);
    }
    for (const items of pool.values()) items.sort((a, b) => (a.numbers[0] ?? 0) - (b.numbers[0] ?? 0));
    const close = (a, b) => a.numbers.every((value, index) => Math.abs(value - b.numbers[index]) <= TOLERANCE);
    const onlyWhole = [];
    for (const item of whole.map(parse)) {
      const items = pool.get(item.shape) ?? [], first = item.numbers[0] ?? 0;
      const at = items.findIndex(other => (other.numbers[0] ?? 0) >= first - TOLERANCE && close(item, other));
      if (at < 0) onlyWhole.push(item.entry);
      else items.splice(at, 1);
    }
    const onlyWindowed = [...pool.values()].flat().map(item => item.entry);
    return { done, batches: batches > 1, pedals: box.querySelectorAll('.vf-sc-pedal path').length > 0, count: windowed.length === whole.length,
      onlyWhole: onlyWhole.slice(0, 12), onlyWindowed: onlyWindowed.slice(0, 12) };
  });
  expect(result).toEqual({ done: true, batches: true, pedals: true, count: true, onlyWhole: [], onlyWindowed: [] });
});

test('Progress renders reading stats via the shared reading-stats-view module', async ({ app, page }) => {
  await app.open({ hash: 'progress' });
  await expect(page.locator('#view-progress')).toHaveClass(/active/);
  await expect(page.locator('#progStats')).not.toBeEmpty();
  await expect(page.locator('#rdx-stats')).not.toBeEmpty();
  const requested = await page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
  expect(requested.some(url => /reading-stats-view/.test(url))).toBe(true);
  expect(requested.some(url => /progress-view/.test(url))).toBe(true);
});

test('Practice defers practice-hints-view until the hints disclosure panel is opened', async ({ app, page }) => {
  await app.open({ hash: 'practice' });
  await expect(page.locator('#view-practice')).toHaveClass(/active/);
  await page.locator('#pr-topics [role=radio][data-v="chord"]').click();
  const requested = () => page.evaluate(() => performance.getEntriesByType('resource').map(entry => entry.name));
  expect((await requested()).some(url => /practice-hints-view/.test(url))).toBe(false);
  await page.locator('#pr-songs > summary').click();
  await expect(page.locator('#practiceHintsList .pr-hint-card').first()).toBeVisible();
  expect((await requested()).some(url => /practice-hints-view/.test(url))).toBe(true);
});

test('Today does not download piano MP3 samples on boot without audio interaction', async ({ app, page }) => {
  await app.open({ hash: 'today' });
  await expect(page.locator('#view-today')).toHaveClass(/active/);
  const state = await page.evaluate(async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const mp3Fetches = performance.getEntriesByType('resource')
      .filter(entry => entry.initiatorType === 'fetch' && /\.mp3(?:$|\?)/.test(entry.name))
      .map(entry => entry.name);
    return {
      status: window.__etude.pianoBank.status,
      decoded: window.__etude.pianoBank.buffers.size,
      mp3Fetches,
    };
  });
  expect(state).toEqual({ status: 'idle', decoded: 0, mp3Fetches: [] });
});

test('leaving Pieces stops score background prewarm instead of rescheduling', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  await expect(page.locator('#an-roll')).toHaveAttribute('aria-busy', 'false');
  await page.evaluate(() => {
    window.__prewarmTimers = 0;
    const orig = window.setTimeout.bind(window);
    window.__origSetTimeout = orig;
    window.setTimeout = (fn, delay, ...args) => {
      if (typeof delay === 'number' && delay >= 1000) window.__prewarmTimers++;
      return orig(fn, delay, ...args);
    };
    window.__etude.show('today');
  });
  try {
    await expect(page.locator('#view-today')).toHaveClass(/active/);
    await page.setViewportSize({ width: 1100, height: 800 });
    const state = await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return {
        ready: window.__etude.scorePrewarmReady(),
        timers: window.__prewarmTimers,
      };
    });
    expect(state).toEqual({ ready: false, timers: 0 });
  } finally {
    await page.evaluate(() => {
      if (window.__origSetTimeout) window.setTimeout = window.__origSetTimeout;
    });
  }
});

test('Explore reuses the static staff SVG scaffold across rapid MIDI bursts', async ({ app, page }) => {
  await app.open({ hash: 'explore' });
  await expect(page.locator('#view-explore')).toHaveClass(/active/);
  await expect(page.locator('#ex-staff svg.ss-svg')).toBeVisible();
  const result = await page.evaluate(async () => {
    const svgBefore = document.querySelector('#ex-staff svg.ss-svg');
    const trebleBefore = svgBefore?.querySelector('g.ex-dyn[data-clef="treble"]');
    for (const midi of [60, 64, 67, 72]) {
      window.__etude.handleNoteOn(midi, 100, 'midi');
    }
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const svgAfter = document.querySelector('#ex-staff svg.ss-svg');
    const trebleAfter = svgAfter?.querySelector('g.ex-dyn[data-clef="treble"]');
    const noteCount = trebleAfter?.children.length ?? 0;
    for (const midi of [60, 64, 67, 72]) {
      window.__etude.handleNoteOff(midi, 'midi');
    }
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return {
      sameSvg: svgBefore !== null && svgBefore === svgAfter,
      sameLayer: trebleBefore !== null && trebleBefore === trebleAfter,
      hadNotes: noteCount > 0,
      cleared: (trebleAfter?.children.length ?? -1) === 0,
    };
  });
  expect(result).toEqual({ sameSvg: true, sameLayer: true, hadNotes: true, cleared: true });
});

test('up-to-date saves skip redundant boot writes and etude-theme paints dark mode early', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('etude-theme', 'dark');
    localStorage.setItem('ptt-v3', JSON.stringify({
      v: 3,
      schema: 1,
      audioEngine: 'recorded-piano-v2',
      lang: 'en',
      theme: 'dark',
      notation: 'letter',
      labelMode: 'c',
      data: { srs: {}, history: {}, sheet: {}, settings: {} },
    }));
    const writes = [];
    const orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (this === localStorage) writes.push({ key: String(key), stack: new Error().stack });
      return orig.call(this, key, value);
    };
    window.__bootWrites = writes;
  });
  await page.goto('etude.html#today');
  await page.waitForFunction(() => typeof window.__etude?.show === 'function');
  const state = await page.evaluate(() => ({
    themeAttr: document.documentElement.getAttribute('data-theme'),
    pttWrites: window.__bootWrites.filter(w => w.key === 'ptt-v3'),
  }));
  expect(state.themeAttr).toBe('dark');
  expect(state.pttWrites).toEqual([]);
});

test('a failed score-tools import from Pieces catalog shows an error with retry and no uncaught exception', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  let attempts = 0;
  await page.route(/score-(?:tools|import|svg-post|midi)(?:-.*\.js|\.ts)(?:\?.*)?$/, async route => {
    attempts++;
    if (attempts === 1) await route.abort('failed');
    else await route.continue();
  });
  await page.locator('#pc-list .pc-item[data-piece="mary"]').click();
  await expect(page.locator('#an-import-banner')).toBeVisible();
  await expect(page.locator('#an-catalog-status')).not.toBeEmpty();
  const retry = page.locator('#an-import-banner [data-an-catalog-retry]');
  await expect(retry).toBeVisible();
  await retry.click();
  await expect(page.locator('#an-panel')).toBeVisible();
  await expect(page.locator('#an-roll')).toHaveAttribute('aria-busy', 'false');
  expect(attempts).toBeGreaterThanOrEqual(2);
});

test('clicking Help on Today unlocks audio without downloading piano MP3 samples', async ({ app, page }) => {
  await app.open({ hash: 'today' });
  await page.locator('#helpBtn').click();
  await expect(page.locator('#helpBox')).toHaveClass(/on/);
  await page.keyboard.press('Escape');
  const state = await page.evaluate(async () => {
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const mp3Fetches = performance.getEntriesByType('resource')
      .filter(entry => entry.initiatorType === 'fetch' && /\.mp3(?:$|\?)/.test(entry.name))
      .map(entry => entry.name);
    return {
      status: window.__etude.pianoBank.status,
      decoded: window.__etude.pianoBank.buffers.size,
      mp3Fetches,
    };
  });
  expect(state).toEqual({ status: 'idle', decoded: 0, mp3Fetches: [] });
});

test('Read Listen keeps scheduling Web Audio notes on time even when requestAnimationFrame is suspended', async ({ app, page }) => {
  await app.open({ hash: 'read' });
  await page.locator('#rdt-pieces').click();
  await page.locator('#rd-mode button[data-v="learn"]').click();
  await page.locator('#rd-gen').click();
  await expect(page.locator('#rd-listen')).toBeVisible();
  const result = await page.evaluate(async () => {
    const e = window.__etude;
    const scheduled = [];
    const origPreview = e.previewNote;
    e.previewNote = (midi, when, dur, vel, opts) => {
      const ctxTime = e.actx ? e.actx.currentTime : 0;
      scheduled.push({ midi, when, ctxTime, lateMs: Math.max(0, (ctxTime - when) * 1000) });
      return origPreview(midi, when, dur, vel, opts);
    };
    const origRaf = window.requestAnimationFrame.bind(window);
    let suspended = true;
    const queued = [];
    window.requestAnimationFrame = cb => {
      if (suspended) {
        queued.push(cb);
        return queued.length;
      }
      return origRaf(cb);
    };
    try {
      document.getElementById('rd-listen').click();
      const initialCount = scheduled.length;
      await new Promise(resolve => setTimeout(resolve, 1100));
      const countWhileRafPaused = scheduled.length;
      const maxLateMs = scheduled.reduce((max, item) => Math.max(max, item.lateMs), 0);
      return { initialCount, countWhileRafPaused, scheduledAfterStart: countWhileRafPaused - initialCount, maxLateMs };
    } finally {
      suspended = false;
      window.requestAnimationFrame = origRaf;
      e.previewNote = origPreview;
      e.panic();
    }
  });
  expect(result.countWhileRafPaused).toBeGreaterThanOrEqual(2);
  expect(result.scheduledAfterStart).toBeGreaterThanOrEqual(1);
  expect(result.maxLateMs).toBeLessThan(15);
});

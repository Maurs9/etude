import { test, expect, todayN } from '../helpers/fixtures.mjs';

// Pieces (view `analysis`): the built-in pieces and My Library play in one player, and whole-piece runs save progress.

// Engraved bars per piece; an upbeat is bar 0 and counts as one.
const BARS = { w5rh: 4, w5lh: 4, clair: 4, mary: 8, twinkle: 4, hotcross: 8, lightly: 16, rhody: 8, frere: 8, ode: 8, saints: 8, jingle: 8, susanna: 9, auralee: 8, brahms: 9,
  london: 8, minuet: 8, elise: 7, greensleeves: 9, grace: 8, canon: 13, gymno: 8, prelude: 8,
  gnossienne: 8, swanlake: 8, melody68: 8, chopin7: 9, sonata545: 8, turkish: 9, chopin4: 9, invention1: 4 };
const UPBEAT = ['saints', 'susanna', 'brahms', 'elise', 'greensleeves', 'grace', 'chopin7', 'turkish', 'chopin4'];
const THREE_FOUR = ['brahms', 'minuet', 'elise', 'greensleeves', 'grace', 'gymno', 'chopin7'];
// Key signature (fifths) of each piece as engraved.
const FIFTHS = { auralee: 1, brahms: -1, minuet: 1, canon: 2, gymno: 2, gnossienne: -4, swanlake: 2, chopin7: 3, chopin4: 1 };

async function openPiece(page, id) {
  await page.evaluate(pieceId => window.__etude.pcOpen(pieceId), id);
  await page.waitForFunction(pieceId => !window.__etude.AN.loading && window.__etude.AN.source?.id === pieceId && !!window.__etude.SCORE.geo, id);
}
// Starts a practice run of the whole piece (or of the selection), as the Play button does.
async function startRun(page, { wait = false, selection = false, from = 0 } = {}) {
  await page.evaluate(async ({ w, sel, at }) => {
    const api = window.__etude;
    api.pracSet('wait', w);
    await api.scorePlay(sel, at);
  }, { w: wait, sel: selection, at: from });
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run)).toBe(true);
}
// Ends the running pass with the given judgements (`all`: every note of my part played, as Wait for me requires).
async function endRun(page, { perfect = 0, miss = 0, all = false } = {}) {
  await page.evaluate(({ hit, missed, every }) => {
    const api = window.__etude, R = api.SCORE.run;
    api.PRAC.active = true;
    if (every)
      R.mine.forEach(d => R.judged.set(d.i, 'perfect'));
    Object.assign(api.PRAC.stats, { perfect: every ? R.mine.length : hit, good: 0, miss: missed, wrong: 0 });
    api.pracFinish(R);
  }, { hit: perfect, missed: miss, every: all });
}
const progress = (page, id) => page.evaluate(pieceId => {
  const d = window.__etude.data;
  return { sheet: d.sheet[pieceId] ?? null, piece: d.toolDay?.piece ?? null, todayDay: d.todayDay, streak: d.streak };
}, id);

// The data of every built-in piece: ids, levels, pitches within the 88 keys, both hands the same length, whole bars after an upbeat.
test('every built-in piece is well formed', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const pieces = await page.evaluate(() => window.__etude.PIECES.map(p => ({ id: p.id, level: p.level, ts: p.ts, pickup: p.pickup || 0, rh: p.rh, lh: p.lh, title: p.t.en, ro: p.t.ro })));
  expect(pieces.length).toBe(Object.keys(BARS).length);
  expect(new Set(pieces.map(p => p.id)).size).toBe(pieces.length);
  const midi = name => {
    const m = /^([A-G])([#b]?)(\d)$/.exec(name);
    return m ? 12 * (+m[3] + 1) + [0, 2, 4, 5, 7, 9, 11]['CDEFGAB'.indexOf(m[1])] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : NaN;
  };
  for (const p of pieces) {
    expect([1, 2, 3], p.id).toContain(p.level);
    expect(p.title && p.ro, p.id).toBeTruthy();
    const beats = hand => hand.reduce((sum, [, d]) => sum + d, 0), bar = p.ts[1] === 8 ? p.ts[0] / 2 : p.ts[0];
    expect(beats(p.rh), p.id).toBe(beats(p.lh));
    expect(Number.isInteger((beats(p.rh) - p.pickup) / bar), p.id).toBe(true);
    for (const [pitch] of [...p.rh, ...p.lh]) {
      if (pitch === 'R') continue;
      for (const name of [].concat(pitch)) {
        const m = midi(name);
        expect(m >= 21 && m <= 108, `${p.id}: ${name}`).toBe(true);
      }
    }
  }
});

test('all built-in pieces open in Pieces with their bars, upbeats, meter, key and both hands', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await expect(page.locator('#pc-list .pc-item')).toHaveCount(Object.keys(BARS).length);
  await expect(page.locator('#pc-sum')).toHaveText(`Built-in pieces (${Object.keys(BARS).length})`);
  await expect(page.locator('#pc-list .pc-level-h')).toHaveText(['Level 1', 'Level 2', 'Level 3']);
  await expect(page.locator('#an-side')).toBeHidden(); // the harmony panel starts closed
  for (const [id, bars] of Object.entries(BARS)) {
    if (await page.locator('#an-back').isVisible())
      await page.locator('#an-back').click();
    if (await page.locator('#an-tab-builtin').getAttribute('aria-selected') !== 'true')
      await page.locator('#an-tab-builtin').click();
    if (!await page.locator('#pc-pick').evaluate(d => d.open))
      await page.locator('#pc-sum').click();
    await page.locator(`#pc-list .pc-item[data-piece="${id}"]`).click();
    await page.waitForFunction(pieceId => !window.__etude.AN.loading && window.__etude.AN.source?.id === pieceId && !!window.__etude.SCORE.geo, id);
    const shape = await page.evaluate(() => {
      const api = window.__etude, doc = new DOMParser().parseFromString(api.SCORE.xml, 'application/xml');
      const hands = new Set(api.AN.notes.map(n => api.anHandOf(n)));
      const last = api.SCORE.measures[api.SCORE.measures.length - 1];
      return {
        bars: api.SCORE.measures.length,
        first: api.SCORE.measures[0].number,
        implicit: doc.querySelector('measure')?.getAttribute('implicit') ?? null,
        time: doc.querySelector('time beats').textContent + '/' + doc.querySelector('time beat-type').textContent,
        fifths: +doc.querySelector('key fifths').textContent,
        staves: document.querySelectorAll('#an-roll .vf-stave').length,
        hands: [...hands].sort(),
        lastBarLh: api.AN.notes.some(n => api.anHandOf(n) === 'lh' && n.start >= last.start - 1e-6),
        current: document.querySelector('#pc-list .pc-item[aria-current="true"]')?.dataset.piece,
      };
    });
    expect(shape, id).toMatchObject({ bars, hands: ['lh', 'rh'], lastBarLh: true, current: id, fifths: FIFTHS[id] ?? 0 });
    // Both staves are engraved for every bar: a treble and a bass staff per bar.
    expect(shape.staves, id).toBe(bars * 2);
    const upbeat = UPBEAT.includes(id);
    expect(shape.first, id).toBe(upbeat ? '0' : '1');
    expect(shape.implicit, id).toBe(upbeat ? 'yes' : null);
    expect(shape.time, id).toBe(THREE_FOUR.includes(id) ? '3/4' : '4/4');
  }
  expect(app.errors.map(e => e.message)).toEqual([]);
});

test('Learn links and the Read & Play tab lead to the piece in Pieces', async ({ app, page }) => {
  await app.open({ hash: 'read' });
  await page.locator('#rdt-pieces').click();
  await page.locator('#rd-to-pieces').click();
  await expect(page).toHaveURL(/#analysis$/);
  await page.evaluate(() => { window.__etude.show('learn'); window.__etude.learnGoId('cad'); });
  // The cadences lesson's "See it in Pieces: Minuet in G" button (data-an).
  const link = page.locator('#learnBody [data-an="minuet"]').first();
  await expect(link).toContainText('See it in Pieces');
  await link.click();
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.id === 'minuet' && !!window.__etude.SCORE.geo);
  await expect(page.locator('#view-analysis')).toHaveClass(/active/);
  await expect(page.locator('#an-name')).toHaveText('Minuet in G (Petzold)');
});

test('a whole timed run keeps the best accuracy, counts the day and sets the Today piece flag', async ({ app, page }) => {
  // Progress saved by the old Read & Play player uses the same fields and shows straight away.
  await app.open({ hash: 'analysis', saved: { v: 3, lang: 'en', data: { sheet: { minuet: { best: 70, learned: true } } } } });
  const minuet = page.locator('#pc-list .pc-item[data-piece="minuet"]');
  await expect(minuet.locator('.pc-best')).toHaveText('Best: 70%');
  await expect(minuet.locator('.pc-ok')).toContainText('learned');

  await openPiece(page, 'w5rh');
  await startRun(page);
  await endRun(page, { perfect: 9, miss: 1 });
  await expect(page.locator('#pr-sum')).toBeVisible();
  await expect(page.locator('#pr-sum-best')).toHaveText('New best: 90%');
  await expect(page.locator('#pr-sum-why')).toBeHidden();
  expect(await progress(page, 'w5rh')).toEqual({ sheet: { best: 90 }, piece: todayN(), todayDay: todayN(), streak: 1 });
  await expect(page.locator('#pc-list .pc-item[data-piece="w5rh"] .pc-best')).toHaveText('Best: 90%');

  await page.locator('#pr-close').click();
  await startRun(page);
  await endRun(page, { perfect: 3, miss: 1 });
  await expect(page.locator('#pr-sum-best')).toHaveText('Best: 90%');
  expect((await progress(page, 'w5rh')).sheet).toEqual({ best: 90 });

  await page.reload();
  await page.waitForFunction(() => typeof window.__etude?.show === 'function');
  expect((await progress(page, 'w5rh')).sheet).toEqual({ best: 90 });
});

// The summary is taller than the score stage on small screens: its buttons have to show above the keys without scrolling.
for (const [width, height] of [[360, 740], [740, 360]]) {
  test(`the run summary shows its buttons at ${width}x${height}`, async ({ app, page }) => {
    await page.setViewportSize({ width, height });
    await app.open({ hash: 'analysis' });
    await openPiece(page, 'w5rh');
    await startRun(page);
    await endRun(page, { perfect: 3, miss: 1 });
    await expect(page.locator('#pr-sum')).toBeVisible();
    const hidden = () => page.evaluate(() => {
      const covered = node => {
        const r = node.getBoundingClientRect(), top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return !top || !node.contains(top);
      };
      return [...document.querySelectorAll('#pr-sum-h, #pr-sum .pr-sum-act button')]
        .filter(node => node.getClientRects().length && covered(node)).map(node => node.id);
    });
    expect(await hidden()).toEqual([]);
    // The rest of a summary taller than the screen scrolls under the buttons.
    await page.locator('#pr-sum').evaluate(box => { box.scrollTop = box.scrollHeight; });
    expect((await hidden()).filter(id => id !== 'pr-sum-h')).toEqual([]);
    await page.locator('#pr-close').click();
    await expect(page.locator('#pr-sum')).toBeHidden();
  });
}

test('a complete Wait for me pass marks the piece learned; an unfinished one does not', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'twinkle');
  await startRun(page, { wait: true });
  await page.evaluate(() => { const R = window.__etude.SCORE.run; R.judged.set(R.mine[0].i, 'perfect'); });
  await endRun(page, { perfect: 1 });
  expect((await progress(page, 'twinkle')).sheet).toBeNull();
  await expect(page.locator('#pr-sum-best')).toBeHidden();
  await expect(page.locator('#pr-sum-why')).toHaveText('Not saved: some notes were not played.');

  await page.locator('#pr-close').click();
  await startRun(page, { wait: true });
  await endRun(page, { all: true });
  expect(await progress(page, 'twinkle')).toEqual({ sheet: { learned: true }, piece: todayN(), todayDay: todayN(), streak: 1 });
  await expect(page.locator('#pr-sum-best')).toHaveText('✓ Learned');
  await expect(page.locator('#pc-list .pc-item[data-piece="twinkle"] .pc-ok')).toBeAttached();
});

test('a selection, an A–B loop or a run from the middle of the piece saves nothing, and the card says why', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'ode');
  const why = page.locator('#pr-sum-why');
  await page.evaluate(() => { const api = window.__etude; api.AN.selected = new Set([0, 1, 2, 3]); api.anSelectionChanged(); });
  await startRun(page, { selection: true });
  await endRun(page, { perfect: 4 });
  await expect(why).toHaveText('Not saved: a selection is not the whole piece.');

  await page.evaluate(() => window.__etude.anClearSelection());
  await page.evaluate(async () => {
    const api = window.__etude;
    api.PRAC.A = 0;
    api.PRAC.B = api.scoreSeconds(8);
    await api.scoreLoopStart();
  });
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run?.loop)).toBe(true);
  await endRun(page, { perfect: 8 });
  await expect(why).toHaveText('Not saved: loops and A–B ranges are not a whole run.');

  const middle = await page.evaluate(() => window.__etude.scoreSeconds(8));
  await startRun(page, { from: middle });
  await endRun(page, { perfect: 8 });
  await expect(why).toHaveText('Not saved: the run did not go from the first note to the last.');

  // One hand of a two-hand piece is practice, not the whole piece.
  await page.evaluate(() => window.__etude.pracSet('hands', 'rh'));
  await startRun(page, { wait: true });
  await endRun(page, { all: true });
  await expect(why).toHaveText('Not saved: play both hands for the run to count.');
  await expect(page.locator('#pr-sum-best')).toBeHidden();
  await startRun(page);
  await endRun(page, { perfect: 8 });
  await expect(why).toHaveText('Not saved: play both hands for the run to count.');
  expect(await progress(page, 'ode')).toMatchObject({ sheet: null, piece: null });
  expect(await page.evaluate(() => window.__etude.data.todayDay)).not.toBe(todayN());
});

test('an upbeat is engraved as bar 0 and its click is not the accented downbeat', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'grace');
  const beats = await page.evaluate(() => {
    const api = window.__etude, b1 = api.scoreSeconds(api.SCORE.measures[1].start);
    return api.pracBeats().slice(0, 3).map(b => ({ acc: b.acc, bar1: Math.abs(b.t - b1) < 1e-6 }));
  });
  expect(beats).toEqual([{ acc: false, bar1: false }, { acc: true, bar1: true }, { acc: false, bar1: false }]);
});

test('Accept any octave lets Wait for me and timed runs take a key an octave away', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'w5rh');
  const verdicts = await page.evaluate(() => {
    const api = window.__etude, B = { need: new Set([60]), got: new Set() };
    api.data.settings.anyOctave = false;
    const off = [api.pracNeedKey(B, 48), api.pracSame(60, 48)];
    api.data.settings.anyOctave = true;
    return { off, on: [api.pracNeedKey(B, 48), api.pracSame(60, 72), api.pracSame(60, 62)] };
  });
  expect(verdicts).toEqual({ off: [null, false], on: [60, true, false] });

  // A real key press in Wait for me: C3 releases the barrier at C4.
  await page.evaluate(() => { const api = window.__etude; api.pracSet('hands', 'rh'); });
  await startRun(page, { wait: true });
  await expect.poll(() => page.evaluate(() => {
    const api = window.__etude, R = api.SCORE.run;
    return !!api.PRAC.bar && api.actx.currentTime >= R.segs[0].a0;
  })).toBe(true);
  const need = await page.evaluate(() => [...window.__etude.PRAC.bar.need][0]);
  await page.evaluate(m => { window.__etude.handleNoteOn(m - 12, 100); window.__etude.handleNoteOff(m - 12); }, need);
  await expect.poll(() => page.evaluate(() => window.__etude.PRAC.stats.perfect + window.__etude.PRAC.stats.good)).toBe(1);
  await page.evaluate(() => window.__etude.scoreStop());
});

test('Metronome only plays accented beats without score notes and keeps the transport moving', async ({ app, page }) => {
  await page.addInitScript(() => {
    const start = OscillatorNode.prototype.start;
    window.__metronomeClicks = [];
    OscillatorNode.prototype.start = function (when) {
      if (this.frequency.value === 2100 || this.frequency.value === 1350)
        window.__metronomeClicks.push(this.frequency.value);
      return start.call(this, when);
    };
  });
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'w5rh');
  await page.evaluate(() => {
    window.__scoreNotes = 0;
    window.__etude.previewNote = () => { window.__scoreNotes++; };
  });
  await page.locator('#pr-opt').click();
  // Metronome and tempo live only in Study tools; the Practice panel keeps the session settings.
  await expect(page.locator('#an-pt').getByRole('checkbox', { name: 'Metronome', exact: true })).toHaveCount(0);
  await expect(page.locator('#an-pt select')).toHaveCount(0);
  await page.locator('#pt-wait').check();
  await page.locator('#an-tools-btn').click();
  await page.locator('#an-tools-pop').getByRole('checkbox', { name: 'Metronome only' }).check();
  await expect(page.locator('#an-metro')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#an-metro')).toBeDisabled();
  await page.locator('#an-tools-btn').click();
  await expect(page.locator('#an-tools-pop')).toBeHidden();
  await expect(page.locator('#pt-wait')).not.toBeChecked();
  await expect(page.locator('#pt-wait')).toBeDisabled();
  await page.locator('#pt-start').click();

  await expect.poll(() => page.evaluate(() => window.__metronomeClicks.slice(0, 2))).toEqual([2100, 1350]);
  await expect.poll(() => page.evaluate(() => window.__etude.fallTime())).toBeGreaterThan(0.3);
  expect(await page.evaluate(() => window.__scoreNotes)).toBe(0);

  await page.evaluate(() => window.__etude.scoreStop());
  if (await page.locator('#an-pt').isHidden())
    await page.locator('#pr-opt').click();
  await page.locator('#pr-seta').click();
  await page.locator('#pr-setb').click();
  await page.evaluate(() => { window.__metronomeClicks.length = 0; });
  await page.locator('#pt-start').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.loop?.pass ?? 0)).toBeGreaterThan(1);
  expect(await page.evaluate(() => ({
    downbeats: window.__metronomeClicks.filter(frequency => frequency === 2100).length,
    scoreNotes: window.__scoreNotes,
  }))).toEqual({ downbeats: 2, scoreNotes: 0 });
  await page.evaluate(() => window.__etude.scoreStop());
  await page.locator('#an-tools-btn').click();
  await page.locator('#an-tools-pop').getByRole('checkbox', { name: 'Metronome only' }).uncheck();
  await expect(page.locator('#an-metro')).toHaveAttribute('aria-pressed', 'false');
  await page.locator('#an-tools-btn').click();
  if (await page.locator('#an-pt').isHidden())
    await page.locator('#pr-opt').click();
  await expect(page.locator('#pt-wait')).toBeChecked();
});

test('a whole run paused and resumed still saves a best, but only when every note of the piece was judged', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'w5rh');
  // Pause after the first beats, then carry on from the same spot with Play (Space).
  const pauseAndResume = async () => {
    await startRun(page);
    await expect.poll(() => page.evaluate(() => window.__etude.fallTime()), { timeout: 15_000 }).toBeGreaterThan(1);
    await page.evaluate(() => window.__etude.scorePause());
    expect(await page.evaluate(() => !!window.__etude.SCORE.resume?.run)).toBe(true);
    await page.evaluate(() => window.__etude.scoreToggle());
    await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run)).toBe(true);
    return page.evaluate(() => { const R = window.__etude.SCORE.run; return { from: R.from, origin: R.origin, mine: R.mine.length, all: window.__etude.AN.notes.length }; });
  };
  const run = await pauseAndResume();
  expect(run.from).toBeGreaterThan(1);
  expect(run.origin).toBe(0);
  expect(run.mine).toBe(run.all); // my whole part, not only what was left after the pause
  // Turning the accompaniment off mid-run restarts the sound, not the run.
  await page.evaluate(() => window.__etude.pracSet('acc', false));
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.run?.origin)).toBe(0);
  await page.evaluate(() => window.__etude.pracSet('acc', true));
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.run?.origin)).toBe(0);
  // Nothing was judged before the pause: the run does not count, and the card says why.
  await endRun(page, { perfect: 5 });
  await expect(page.locator('#pr-sum-best')).toBeHidden();
  await expect(page.locator('#pr-sum-why')).toHaveText('Not saved: some notes were not played.');
  expect((await progress(page, 'w5rh')).sheet).toBeNull();

  await page.locator('#pr-close').click();
  await pauseAndResume();
  await endRun(page, { all: true });
  await expect(page.locator('#pr-sum-best')).toHaveText('New best: 100%');
  await expect(page.locator('#pr-sum-why')).toBeHidden();
  expect(await progress(page, 'w5rh')).toEqual({ sheet: { best: 100 }, piece: todayN(), todayDay: todayN(), streak: 1 });
});

test('a paused run moved to another bar before Play starts a new run, which does not count', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'w5rh');
  await startRun(page);
  await expect.poll(() => page.evaluate(() => window.__etude.fallTime()), { timeout: 15_000 }).toBeGreaterThan(1);
  await page.evaluate(() => { const api = window.__etude; api.scorePause(); api.FALL.position = api.scoreSeconds(8); api.scoreToggle(); });
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.run)).toBe(true);
  expect(await page.evaluate(() => window.__etude.SCORE.run.origin)).toBeUndefined();
  await endRun(page, { all: true });
  await expect(page.locator('#pr-sum-why')).toHaveText('Not saved: the run did not go from the first note to the last.');
  expect((await progress(page, 'w5rh')).sheet).toBeNull();
});

test('Note names writes each note’s name beside it in the note-name setting, and the choice is remembered', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'brahms');
  const names = page.locator('#an-roll .sc-nn'), btn = page.locator('#sc-names');
  const texts = () => names.evaluateAll(list => [...new Set(list.map(n => n.textContent))].sort());
  const heads = () => page.evaluate(() => [...window.__etude.SCORE.heads.values()].reduce((n, list) => n + list.length, 0));
  await expect(names).toHaveCount(0);
  await page.locator('#an-disp-btn').click();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#an-disp-btn').click();
  await expect(names).toHaveCount(await heads());
  expect(await texts()).toEqual(['A', 'B♭', 'C', 'D', 'E', 'F', 'G']);
  // Each name sits just right of its notehead, level with it.
  const placed = await page.evaluate(() => [...document.querySelectorAll('#an-roll .sc-nn')].every(n => {
    const head = window.__etude.SCORE.heads.get(+n.dataset.nn).map(h => h.getBoundingClientRect()), r = n.getBoundingClientRect(), mid = (r.top + r.bottom) / 2;
    return head.some(h => r.left >= h.right - 1 && r.left - h.right < h.height && mid > h.top && mid < h.bottom);
  }));
  expect(placed).toBe(true);
  expect(JSON.parse(await page.evaluate(() => localStorage.getItem('etude-practice-v3'))).names).toBe(true);

  await page.reload();
  await page.waitForFunction(() => typeof window.__etude?.show === 'function');
  await openPiece(page, 'brahms');
  await page.locator('#an-disp-btn').click();
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#an-disp-btn').click();
  await expect(names).toHaveCount(await heads());

  await page.evaluate(() => { window.__etude.notation = 'solfege'; window.__etude.applyNotation(); });
  await expect.poll(texts).toEqual(['Do', 'Fa', 'La', 'Mi', 'Re', 'Si♭', 'Sol']);
  await page.evaluate(() => { window.__etude.notation = 'german'; window.__etude.applyNotation(); });
  await expect.poll(texts).toEqual(['A', 'B', 'C', 'D', 'E', 'F', 'G']);

  await page.locator('#an-disp-btn').click();
  await btn.click();
  await page.locator('#an-disp-btn').click();
  await expect(names).toHaveCount(0);
  expect(JSON.parse(await page.evaluate(() => localStorage.getItem('etude-practice-v3'))).names).toBe(false);
});

test('falling note blocks follow the app notation and keep display overrides', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const xml = '<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><key><fifths>1</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction><sound tempo="120"/></direction>'
    + [['C', 0], ['D', 0], ['F', 1], ['B', 0]].map(([step, alter]) => `<note><pitch><step>${step}</step><alter>${alter}</alter><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>`).join('')
    + '</measure></part></score-partwise>';
  await page.locator('#an-file').setInputFiles({ name: 'notation.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.locator('#an-disp-btn').click();
  await page.locator('[data-score-mode="fall"]').click();
  await page.locator('#an-disp-btn').click();
  const canvas = page.locator('#fall-canvas');
  await expect(canvas).toBeVisible();
  const blockLabels = () => canvas.evaluate(el => {
    const api = window.__etude;
    const { hitY } = api.FALL.geo;
    const ctx = el.getContext('2d');
    const labels = [];
    const fillText = ctx.fillText;
    ctx.fillText = function (label, x, y, maxWidth) {
      if (y < hitY && maxWidth !== undefined) labels.push(label);
      fillText.call(this, label, x, y, maxWidth);
    };
    try {
      api.fallDraw();
      return labels;
    } finally {
      delete ctx.fillText;
    }
  });
  await expect.poll(blockLabels).toEqual(['C', 'D', 'F♯', 'B']);
  const setNotation = async value => {
    await page.locator('#settingsBtn').click();
    await page.locator(`#set-notation [data-v="${value}"]`).click();
    await page.locator('#drawerClose').click();
  };
  await setNotation('solfege');
  await expect.poll(blockLabels).toEqual(['Do', 'Re', 'Fa♯', 'Si']);
  await setNotation('german');
  await expect.poll(blockLabels).toEqual(['C', 'D', 'F♯', 'H']);

  await page.locator('#an-disp-btn').click();
  const labels = page.locator('#fall-labels');
  await expect(labels.locator('option:checked')).toHaveText('App notation');
  await labels.selectOption('solfege');
  await expect.poll(blockLabels).toEqual(['Do', 'Re', 'Fa♯', 'Si']);
  await labels.selectOption('none');
  await expect.poll(blockLabels).toEqual([]);
});

test('Note names spell a MusicXML note as the file writes it, not as the key would', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  // C major, with a G flat (the key alone would call it F sharp).
  const xml = '<?xml version="1.0"?><score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'
    + [['C', 0], ['G', -1], ['E', 0], ['C', 0]].map(([step, alter]) => `<note><pitch><step>${step}</step>${alter ? `<alter>${alter}</alter>` : ''}<octave>4</octave></pitch><duration>1</duration><type>quarter</type>${alter ? '<accidental>flat</accidental>' : ''}</note>`).join('')
    + '</measure></part></score-partwise>';
  await page.locator('#an-file').setInputFiles({ name: 'flat.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.kind === 'xml' && !!window.__etude.SCORE.geo);
  await page.locator('#an-disp-btn').click();
  await page.locator('#sc-names').click();
  await page.locator('#an-disp-btn').click();
  await expect(page.locator('#an-roll .sc-nn')).toHaveText(['C', 'G♭', 'E', 'C']);
});

test('Full window fills the window with the player; Esc and leaving Pieces end it', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'canon');
  const btn = page.locator('#sc-stage'), stage = () => page.evaluate(() => document.body.dataset.stage ?? null);
  // Expanding stays in the compact toolbar; the laptop layout still keeps its controls in one row.
  for (const width of [1280, 1440]) {
    await page.setViewportSize({ width, height: 720 });
    await expect.poll(() => page.locator('#an-toolbar').evaluate(el => el.getBoundingClientRect().height), { message: `toolbar at ${width}px` }).toBeLessThan(60);
  }
  const before = await page.locator('#an-roll').evaluate(el => el.getBoundingClientRect().height);
  await btn.click();
  expect(await stage()).toBe('pieces');
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  for (const id of ['#pc-pick', '#score-library-root', '#an-src', '#nav'])
    await expect(page.locator(id)).toBeHidden();
  await expect.poll(() => page.evaluate(() => {
    const p = document.querySelector('#an-panel').getBoundingClientRect(), dock = document.querySelector('#dock'), d = dock.getBoundingClientRect();
    const floor = d.height && getComputedStyle(dock).display !== 'none' ? d.top : innerHeight;
    return Math.abs(p.top) < 4 && p.left === 0 && Math.round(p.width) === innerWidth && Math.abs(p.bottom - floor) < 6 && document.documentElement.scrollWidth <= innerWidth;
  })).toBe(true);
  expect(await page.locator('#an-roll').evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThan(before);

  await page.keyboard.press('Escape');
  expect(await stage()).toBeNull();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('#an-back')).toBeVisible();
  await page.locator('#an-back').click();
  await expect(page.locator('#pc-pick')).toBeVisible();

  await openPiece(page, 'canon');
  await btn.click();
  expect(await stage()).toBe('pieces');
  await page.evaluate(() => window.__etude.show('today'));
  expect(await stage()).toBeNull();
  await expect(page.locator('#nav')).toBeVisible();
});

test('on a phone the full window keeps its way out on screen', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'canon');
  const btn = page.locator('#sc-stage');
  await btn.click();
  expect(await page.evaluate(() => document.body.dataset.stage)).toBe('pieces');
  await expect(btn).toBeInViewport();
  await expect(btn).toHaveAttribute('aria-label', 'Leave full window (Esc)');
  await expect(page.locator('#bottomNav')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await btn.click();
  expect(await page.evaluate(() => document.body.dataset.stage ?? null)).toBeNull();
});

test('on a phone the Analysis button stays in player and never overlaps catalog pieces', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis' });
  const fab = page.locator('#an-fab'), pick = page.locator('#pc-pick');
  await expect(fab).toBeHidden();
  await openPiece(page, 'twinkle');
  await page.locator('#an-stage').scrollIntoViewIfNeeded();
  await expect(fab).toBeVisible();
  await page.locator('#an-back').click();
  await expect(fab).toBeHidden();
  if (!await pick.evaluate(d => d.open))
    await page.locator('#pc-sum').click();
  await pick.evaluate(d => d.scrollIntoView({ block: 'start' }));
  // Every piece on screen can be tapped: what sits at its right end is the piece's own button.
  const covered = await page.evaluate(() => {
    const top = document.querySelector('header').getBoundingClientRect().bottom;
    const floor = Math.min(...['dock', 'bottomNav'].map(id => { const el = document.getElementById(id), r = el.getBoundingClientRect(); return r.height && getComputedStyle(el).display !== 'none' ? r.top : innerHeight; }));
    return [...document.querySelectorAll('#pc-list .pc-item')].filter(b => {
      const r = b.getBoundingClientRect();
      if (r.top < top || r.bottom > floor)
        return false;
      const el = document.elementFromPoint(r.right - 12, r.top + r.height / 2);
      return !el || !b.contains(el);
    }).map(b => b.dataset.piece);
  });
  expect(covered).toEqual([]);
  await openPiece(page, 'twinkle');
  await expect(fab).toBeVisible();
});

// The status line under the score is longer than a phone in several languages: it wraps instead of widening the page.
for (const [width, lang] of [[320, 'en'], [360, 'it'], [360, 'ro'], [390, 'pt-BR']]) {
  test(`the status bar under a piece stays inside the page (${lang}, ${width}px)`, async ({ app, page }) => {
    await page.setViewportSize({ width, height: 740 });
    await app.open({ hash: 'analysis', lang });
    await openPiece(page, 'twinkle');
    await expect(page.locator('#st-key')).not.toBeEmpty();
    await expect.poll(() => page.evaluate(async () => {
      await document.fonts.ready;
      const right = document.getElementById('an-status').getBoundingClientRect().right;
      return {
        past: [...document.querySelectorAll('#st-pos > span')].filter(n => n.getClientRects().length && n.getBoundingClientRect().right > right).map(n => n.id),
        sideways: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    })).toEqual({ past: [], sideways: 0 });
  });
}

// The button floats over the score, never over the timeline under it, whose right end is where the piece ends.
for (const [width, height] of [[360, 740], [800, 1180], [740, 360]]) {
  test(`the Analysis button leaves the timeline free at ${width}x${height}`, async ({ app, page }) => {
    await page.setViewportSize({ width, height });
    await app.open({ hash: 'analysis' });
    await openPiece(page, 'twinkle');
    await expect.poll(() => page.evaluate(() => {
      // The player in place: its status bar resting on the dock.
      const rect = id => document.getElementById(id).getBoundingClientRect();
      window.scrollBy(0, rect('an-status').bottom - document.querySelector('.dock').getBoundingClientRect().top);
      const fab = rect('an-fab'), line = rect('an-tl');
      return { shown: fab.height > 0 && line.height > 0, over: Math.max(0, Math.round(Math.min(fab.bottom, line.bottom) - Math.max(fab.top, line.top))) };
    })).toEqual({ shown: true, over: 0 });
  });
}

test.describe('score controls on touch screens', () => {
  test.use({ isMobile: true, hasTouch: true });

  test('the status bar fits the screen at 320px with a loaded score', async ({ app, page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await app.open({ hash: 'analysis' });
    await openPiece(page, 'brahms');
    await expect(page.locator('#st-meter')).toHaveText('3/4');
    await expect.poll(() => page.evaluate(() => {
      const status = document.getElementById('an-status').getBoundingClientRect();
      const position = document.getElementById('st-pos').getBoundingClientRect();
      return {
        pageFits: document.documentElement.scrollWidth <= Math.ceil(window.visualViewport.width),
        statusFits: position.right <= status.right,
      };
    })).toEqual({ pageFits: true, statusFits: true });
  });

  for (const [width, height] of [[568, 320], [667, 375]]) {
    test(`landscape score menus stay tappable at ${width}x${height}`, async ({ app, page }) => {
      await page.setViewportSize({ width, height });
      await app.open({ hash: 'analysis' });
      await openPiece(page, 'brahms');

      const display = page.locator('#an-disp-btn');
      await display.tap();
      const zoom = page.locator('#sc-zoom-reset');
      const previousZoom = await zoom.textContent();
      await page.locator('#sc-zoom-in').tap();
      await expect(zoom).not.toHaveText(previousZoom);
      const keyboard = page.locator('#an-kb');
      await keyboard.tap();
      await expect(keyboard).toHaveAttribute('aria-expanded', 'true');

      await display.tap();
      await page.locator('#an-tools-btn').tap();
      const metronome = page.locator('#pr-metro-only');
      await metronome.tap();
      await expect(metronome).toBeChecked();
      const tempo = page.locator('#score-speed');
      await tempo.scrollIntoViewIfNeeded();
      await expect.poll(() => tempo.evaluate(node => {
        const { x, y, width, height } = node.getBoundingClientRect();
        return node.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      })).toBe(true);
    });
  }
});

const xmlScore = (title) => `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>${title}</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${Array.from({ length: 2 }, (_, bar) => `<measure number="${bar + 1}">${bar ? '' : '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}${Array.from({ length: 4 }, () => '<note><pitch><step>E</step><octave>4</octave></pitch><duration>1</duration><type>quarter</type></note>').join('')}</measure>`).join('')}</part></score-partwise>`;
const libraryRow = (page, title) => page.locator('#library-items > li').filter({ has: page.locator('h2', { hasText: title }) });
async function openLibrary(page) {
  if (await page.locator('#an-back').isVisible()) {
    await page.locator('#an-back').click();
    await expect(page.locator('#an-catalog')).toBeVisible();
  }
  const libTab = page.locator('#an-tab-library');
  if (await libTab.count() && await libTab.getAttribute('aria-selected') !== 'true')
    await libTab.click();
  const details = page.locator('#score-library');
  if (!await details.evaluate(node => node.open))
    await details.locator('summary').click();
}

test('a library file keeps its best and last-played day and shows them in My Library', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'progress.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xmlScore('Progress Etude')) });
  await expect(page.locator('#an-msg:visible')).toContainText('Saved to My Library');

  await startRun(page);
  await endRun(page, { perfect: 6, miss: 2 });
  await expect(page.locator('#pr-sum-best')).toHaveText('New best: 75%');
  expect((await progress(page, 'none')).piece).toBe(todayN());
  await page.locator('#pr-close').click();

  await openLibrary(page);
  await expect(libraryRow(page, 'Progress Etude')).toHaveCount(1);
  const shown = libraryRow(page, 'Progress Etude').locator('.score-library-progress');
  await expect(shown).toContainText('Best: 75%');
  await expect(shown).toContainText('Last played:');

  await libraryRow(page, 'Progress Etude').locator('[data-library-action=open]').click();
  await expect(page.locator('#an-msg:visible')).toContainText('Saved to My Library');
  await startRun(page);
  await endRun(page, { perfect: 1, miss: 1 });
  await expect(page.locator('#pr-sum-best')).toHaveText('Best: 75%');
  await page.reload();
  await page.waitForFunction(() => typeof window.__etude?.show === 'function');
  await openLibrary(page);
  await expect(libraryRow(page, 'Progress Etude').locator('.score-library-progress')).toContainText('Best: 75%');
});

test('library records saved before practice progress existed still load, open and take a best', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const text = xmlScore('Old Record');
  await page.evaluate(async source => {
    const bytes = new TextEncoder().encode(source), hash = await crypto.subtle.digest('SHA-256', bytes);
    const id = Array.from(new Uint8Array(hash), b => b.toString(16).padStart(2, '0')).join('');
    const file = new File([bytes], 'old.musicxml');
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open('etude-score-library-v1', 1);
      req.onupgradeneeded = () => { for (const name of ['metadata', 'blobs']) if (!req.result.objectStoreNames.contains(name)) req.result.createObjectStore(name); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    await new Promise((resolve, reject) => {
      const tx = db.transaction(['metadata', 'blobs'], 'readwrite');
      // The record shape before best/lastPlayedDay were added.
      tx.objectStore('metadata').put({ title: 'Old Record', composer: '', id, name: 'old.musicxml', size: file.size, addedAt: 1700000000000, lastOpenedAt: null, favorite: false, resume: null }, id);
      tx.objectStore('blobs').put(file, id);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  }, text);
  await page.reload();
  await page.waitForFunction(() => typeof window.__etude?.show === 'function');
  await openLibrary(page);
  const row = libraryRow(page, 'Old Record');
  await expect(row).toHaveCount(1);
  await expect(row.locator('.score-library-progress')).toBeHidden();
  await row.locator('[data-library-action=open]').click();
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.kind === 'xml' && !!window.__etude.SCORE.geo);
  await startRun(page);
  await endRun(page, { perfect: 8 });
  await page.locator('#pr-close').click();
  await openLibrary(page);
  await expect(row.locator('.score-library-progress')).toContainText('Best: 100%');
});

test('the Read & Play tab holds only sight-reading and still runs a generated melody step by step and assessed', async ({ app, page }) => {
  await app.open({ hash: 'read', dock: true });
  await page.locator('#rdt-pieces').click();
  await expect(page.locator('#rd-piece')).toHaveCount(0);
  await expect(page.locator('#rd-empty')).toBeVisible();
  await expect(page.locator('#rd-go')).toBeDisabled();

  await page.locator('#rd-mode button[data-v="learn"]').click();
  await page.locator('#rd-gen').click();
  await expect(page.locator('#rd-empty')).toBeHidden();
  await expect(page.locator('#rd-gen-title')).toContainText('Sight-reading');
  await expect.poll(() => page.locator('#rd-staff .ss-n').count()).toBeGreaterThan(0);
  await page.locator('#rd-go').click();
  await page.evaluate(() => {
    const api = window.__etude;
    while (api.SR.active) {
      const step = api.SR.steps[api.SR.stepIdx];
      for (const note of step.notes) { api.handleNoteOn(note.midi, 100); api.handleNoteOff(note.midi); }
    }
  });
  await expect(page.locator('#rd-verdict')).toContainText(await page.evaluate(() => window.__etude.t('rd_perfect')));

  await page.locator('#rd-mode button[data-v="assess"]').click();
  await page.locator('#rd-go').click();
  await expect.poll(() => page.evaluate(() => window.__etude.SR.active)).toBe(true);
  await page.evaluate(() => window.__etude.srAssessFinish());
  await expect(page.locator('#rd-verdict')).toContainText(await page.evaluate(() => window.__etude.t('rd_score', '').replace('%', '').trim()));
  expect(await page.evaluate(() => Object.keys(window.__etude.data.sheet))).toEqual([]);
});

test('Pieces routes between catalog and dedicated player while preserving library search, scroll, focus and history', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openLibrary(page);
  await page.locator('#library-files').setInputFiles([
    { name: 'study-one.xml', mimeType: 'application/xml', buffer: Buffer.from(xmlScore('Alpha Study')) },
    { name: 'study-two.xml', mimeType: 'application/xml', buffer: Buffer.from(xmlScore('Zeta Sonata')) },
  ]);
  await expect(page.locator('#library-items > li')).toHaveCount(2);
  await page.locator('#library-search').fill('Zeta');
  await expect(page.locator('#library-items > li')).toHaveCount(1);

  const openBtn = libraryRow(page, 'Zeta Sonata').locator('[data-library-action=open]');
  await openBtn.focus();
  await openBtn.click();
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await expect(page.locator('#an-panel')).toBeVisible();
  await expect(page.locator('#an-catalog')).toBeHidden();
  await expect(page).toHaveURL(/#analysis\/lib\//);

  await page.goBack();
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(page.locator('#an-panel')).toBeHidden();
  await expect(page).toHaveURL(/#analysis$/);
  await expect(page.locator('#library-search')).toHaveValue('Zeta');
  await expect(page.locator('#library-items > li')).toHaveCount(1);
  await expect(libraryRow(page, 'Zeta Sonata').locator('[data-library-action=open]')).toBeFocused();

  await page.locator('#an-tab-builtin').click();
  await page.locator('#pc-list .pc-item[data-piece="canon"]').click();
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.id === 'canon');
  await expect(page).toHaveURL(/#analysis\/builtin\/canon$/);
  await page.locator('#an-back').click();
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(page).toHaveURL(/#analysis$/);
});

test('Pieces deep-links directly into the player and handles missing library ids gracefully', async ({ app, page }) => {
  await app.open({ hash: 'today' });
  await page.goto(page.url().replace(/#.*$/, '#analysis/builtin/canon'));
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.id === 'canon' && !!window.__etude.SCORE.geo);
  await expect(page.locator('#an-panel')).toBeVisible();
  await expect(page.locator('#an-catalog')).toBeHidden();
  await expect(page.locator('#an-back')).toBeVisible();
  await page.locator('#an-back').click();
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(page).toHaveURL(/#analysis$/);
  await page.goBack();
  await expect(page.locator('#an-panel')).toBeVisible();

  await app.open({ hash: 'analysis/lib/does-not-exist' });
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(page.locator('#an-catalog-status')).toBeVisible();
  await expect(page).toHaveURL(/#analysis$/);
});

// The link's answer (not found) can arrive before a score that started opening earlier has been drawn.
test('a link to a missing library score stops a score that is still opening, so the message stays', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.waitForFunction(() => typeof window.__etude.pcOpen === 'function');
  await page.evaluate(() => {
    void window.__etude.pcOpen('canon');
    location.hash = '#analysis/lib/does-not-exist';
  });
  await expect(page.locator('#an-catalog-status')).toBeVisible();
  await page.waitForFunction(() => !window.__etude.AN.loading);
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(page.locator('#an-catalog-status')).toBeVisible();
  await expect(page.locator('#an-panel')).toBeHidden();
  await expect(page).toHaveURL(/#analysis$/);
});

test('browser Back keeps the catalog open when a library deep link is still loading', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const id = await page.evaluate(async (xml) => {
    const { item } = await window.__etude.scoreLibraryStore.librarySave(new File([xml], 'delayed.xml'), { title: 'Delayed', composer: '' });
    const get = IDBObjectStore.prototype.get;
    IDBObjectStore.prototype.get = function (key) {
      if (this.name === 'blobs' && key === item.id) {
        IDBObjectStore.prototype.get = get;
        const tx = this.transaction, complete = tx.oncomplete;
        tx.oncomplete = (event) => {
          window.releaseLibraryRead = () => complete.call(tx, event);
        };
      }
      return get.call(this, key);
    };
    return item.id;
  }, xmlScore('Delayed'));
  await page.evaluate(id => { location.hash = '#analysis/lib/' + id; }, id);
  await page.waitForFunction(() => typeof window.releaseLibraryRead === 'function');

  await page.goBack();
  await expect(page).toHaveURL(/#analysis$/);
  await page.evaluate(() => window.releaseLibraryRead());
  expect(await page.evaluate(() => window.__etude.AN.loading)).toBe(false);
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(page.locator('#an-panel')).toBeHidden();
  await page.goForward();
  await expect(page.locator('#an-panel')).toBeVisible();
});

test('on a phone opening a built-in piece puts the score directly in the viewport without scrolling past the catalog', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis' });
  await page.locator('#pc-list .pc-item[data-piece="twinkle"]').click();
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.id === 'twinkle' && !!window.__etude.SCORE.geo);
  await expect(page.locator('#an-catalog')).toBeHidden();
  const box = await page.locator('#an-roll .vf-stave').first().boundingBox();
  expect(box).not.toBeNull();
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(844);
});

test('Continue card resumes the most recently opened piece at its saved measure and speed', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis' });
  await expect(page.locator('#an-continue')).toBeHidden();

  await openPiece(page, 'clair');
  await page.evaluate(() => {
    const E = window.__etude;
    E.scoreSeekTo(E.scoreSeconds(E.SCORE.measures[2].start));
  });
  await page.locator('#an-tools-btn').click();
  await page.locator('#score-speed').selectOption('70');
  await page.locator('#an-tools-btn').click();
  await page.locator('#score-play').click();
  await page.waitForFunction(() => window.__etude.SCORE.playing);
  await expect(page.locator('#st-bar')).toHaveText('Bar 3');
  await page.locator('#an-back').click();

  await expect(page.locator('#an-continue')).toBeVisible();
  await expect(page.locator('#an-continue-title')).toContainText(/clair/i);
  await expect(page.locator('#an-continue-meta')).toContainText('3');
  await expect(page.locator('#an-continue-meta')).toContainText('70%');

  await page.locator('#an-continue-btn').click();
  await expect(page.locator('#an-panel')).toBeVisible();
  await expect(page).toHaveURL(/#analysis\/builtin\/clair$/);
  await expect(page.locator('#st-bar')).toHaveText('Bar 3');
  await page.locator('#an-tools-btn').click();
  await expect(page.locator('#score-speed')).toHaveValue('70');
});

test('returning from Today keeps the built-in piece at the current bar', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'clair');
  await page.evaluate(() => {
    const E = window.__etude;
    E.scoreSeekTo(E.scoreSeconds(E.SCORE.measures[2].start));
  });
  await page.locator('#nav [data-view="today"]').click();
  await page.locator('#nav [data-view="analysis"]').click();
  await expect(page.locator('#st-bar')).toHaveText('Bar 3');
});

test('desktop toolbar stays on one row, Tempo adjusts in 5% steps with click reset, and Practice status line updates', async ({ app, page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'brahms');

  const rowCheck = await page.evaluate(() => {
    const tb = document.getElementById('an-toolbar').getBoundingClientRect();
    const play = document.getElementById('score-play').getBoundingClientRect();
    const stage = document.getElementById('sc-stage').getBoundingClientRect();
    return { tbH: tb.height, playTop: Math.round(play.top), stageTop: Math.round(stage.top), stageRight: stage.right, tbRight: tb.right };
  });
  expect(rowCheck.tbH).toBeLessThan(60);
  expect(Math.abs(rowCheck.stageTop - rowCheck.playTop)).toBeLessThanOrEqual(4);
  expect(rowCheck.stageRight).toBeLessThanOrEqual(rowCheck.tbRight + 1);

  const tempoReset = page.locator('#sc-speed-reset');
  await expect(tempoReset).toContainText('· 100%');
  await expect(tempoReset).toBeDisabled();
  await page.locator('#sc-speed-down').click();
  // A built-in piece prints its tempo in quarter notes, so the readout counts quarters.
  await expect(tempoReset).toHaveText(/^♩ \d+ · 95%$/);
  await expect(tempoReset).toBeEnabled();
  await tempoReset.click();
  await expect(tempoReset).toContainText('· 100%');

  await expect(page.locator('#an-prac-line')).toBeHidden();
  await page.locator('#an-study-mode button[data-study="practice"]').click();
  await expect(page.locator('#an-prac-line')).toBeVisible();
  await page.locator('#pr-hands button[data-h="rh"]').click();
  await expect(page.locator('#an-prac-line')).toContainText(/right hand/i);
  await page.locator('#an-study-mode button[data-study="listen"]').click();
  await expect(page.locator('#an-prac-line')).toBeHidden();
});

// At 100% there is nothing to reset, so the readout is disabled, but it is still where the tempo is read.
for (const width of [320, 360]) {
  test(`the tempo at 100% is shown at full strength between − and + at ${width}px`, async ({ app, page }) => {
    await page.setViewportSize({ width, height: 740 });
    await app.open({ hash: 'analysis' });
    await openPiece(page, 'twinkle');
    const readout = page.locator('#sc-speed-reset');
    await expect(readout).toContainText('· 100%');
    await expect(readout).toBeDisabled();
    await expect(readout).toHaveCSS('opacity', '1');
    const spill = await readout.evaluate(node => {
      const range = document.createRange();
      range.selectNodeContents(node);
      const box = node.getBoundingClientRect(), lines = [...range.getClientRects()];
      return Math.max(0, ...lines.map(line => Math.max(box.left - line.left, line.right - box.right)));
    });
    expect(spill).toBeLessThan(0.5);
  });
}

test('tempo readout counts in the unit the score prints, else in the meter beat', async ({ app, page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await app.open({ hash: 'analysis' });
  const bar = (direction) => `<measure>${direction}<note><pitch><step>C</step><octave>4</octave></pitch><duration>6</duration><type>half</type><dot/></note></measure>`;
  const mark = (unit, perMinute, dot = '') => `<direction placement="above"><direction-type><metronome><beat-unit>${unit}</beat-unit>${dot}<per-minute>${perMinute}</per-minute></metronome></direction-type></direction>`;
  const xml = (bars) => '<?xml version="1.0"?><score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">'
    + bars.map((b, i) => bar(b).replace('<measure>', `<measure number="${i + 1}">${i ? '' : '<attributes><divisions>2</divisions><time><beats>6</beats><beat-type>8</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes>'}`)).join('')
    + '</part></score-partwise>';
  const load = async (name, bars) => {
    await page.locator('#an-file').setInputFiles({ name, mimeType: 'application/xml', buffer: Buffer.from(xml(bars)) });
    await page.waitForFunction((title) => !window.__etude.AN.loading && !!window.__etude.SCORE.geo && window.__etude.AN.source?.label === title, name);
  };
  const seekBar = (index) => page.evaluate((i) => {
    const E = window.__etude;
    E.scoreSeekTo(E.scoreSeconds(E.SCORE.measures[i].start));
  }, index);
  const tempoReset = page.locator('#sc-speed-reset');

  // ♪ = 194 in 6/8 is 97 quarter notes a minute: the readout keeps the printed ♪ 194.
  await load('campanella.musicxml', [mark('eighth', 194), mark('quarter', 60, '<beat-unit-dot/>'), '']);
  await expect(tempoReset).toHaveText('♪ 194 · 100%');
  await expect(page.locator('#st-tempo')).toHaveText('♪ = 194');
  await page.locator('#sc-speed-down').click();
  await expect(tempoReset).toHaveText('♪ 184 · 95%');
  await tempoReset.click();
  await seekBar(1);
  await expect(tempoReset).toHaveText('♩. 60 · 100%');
  await expect(page.locator('#st-tempo')).toHaveText('♩. = 60');

  // No printed mark: a 6/8 tempo of 90 quarter notes counts in its dotted-quarter beat.
  await load('unmarked.musicxml', ['<direction><sound tempo="90"/></direction>', '', '']);
  await expect(tempoReset).toHaveText('♩. 60 · 100%');
  expect(errors).toEqual([]);
});

test('narrow mobile viewports upgrade legacy Page defaults and remember an explicit Page choice', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis', saved: { v: 3, lang: 'en', data: {}, scoreView: 'page' } });
  await openPiece(page, 'brahms');

  await expect(page.locator('#an-roll')).toHaveAttribute('data-layout', 'fit');
  const fitMetrics = await page.evaluate(() => ({
    zoom: window.__etude.SCORE.engine.getZoom(),
    sheetW: document.querySelector('#an-roll .an-sheet')?.getBoundingClientRect().width ?? 0,
    rollW: document.getElementById('an-roll').clientWidth,
  }));
  expect(fitMetrics.sheetW).toBeGreaterThan(320);
  expect(fitMetrics.sheetW).toBeLessThanOrEqual(fitMetrics.rollW);

  await page.locator('#an-disp-btn').click();
  await page.locator('#an-mode button[data-score-mode="page"]').click();
  await expect(page.locator('#an-roll')).toHaveAttribute('data-layout', 'page');
  const pageZoom = await page.evaluate(() => window.__etude.SCORE.engine.getZoom());
  expect(fitMetrics.zoom).toBeGreaterThan(pageZoom * 1.3);

  await page.reload();
  await page.waitForFunction(() => !!window.__etude?.SCORE.geo && !window.__etude.AN.loading);
  await expect(page.locator('#an-roll')).toHaveAttribute('data-layout', 'page');
  await page.locator('#an-disp-btn').click();
  await page.locator('#an-mode button[data-score-mode="fit"]').click();
  await expect(page.locator('#an-roll')).toHaveAttribute('data-layout', 'fit');
  await page.locator('#an-disp-btn').click();
  await page.evaluate(() => {
    const firstHead = document.querySelector('#an-roll .vf-notehead[data-i]');
    if (firstHead) firstHead.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  });
  await expect(page.locator('#st-bar')).not.toBeEmpty();
});

test('a legacy library checkpoint keeps its cursor and uses the mobile Fit width default', async ({ app, page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await app.open({ hash: 'analysis' });
  const id = await page.evaluate(async (xml) => {
    const library = window.__etude.scoreLibraryStore;
    const { item } = await library.librarySave(new File([xml], 'legacy.xml'), { title: 'Legacy', composer: '' });
    await library.libraryUpdate(item.id, { resume: {
      position: 1, measure: '1', speed: 100, hands: 'both', wait: false, metronome: false, view: 'page', look: 'paper', zoom: 1,
    } });
    return item.id;
  }, xmlScore('Legacy'));
  await page.evaluate(id => { location.hash = '#analysis/lib/' + id; }, id);
  await expect.poll(() => page.evaluate(() => window.__etude.FALL.position)).toBe(1);
  await expect(page.locator('#an-roll')).toHaveAttribute('data-layout', 'fit');
});

test('a piece opened from the keyboard gives its title the focus, and Space still plays; Back returns to the piece', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const piece = page.locator('#pc-list .pc-item[data-piece="w5rh"]');
  await piece.focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.id === 'w5rh' && !!window.__etude.SCORE.geo);
  // The title is a heading and a programmatic focus target only: not a control, not a new Tab stop.
  const name = page.locator('#an-name');
  await expect(name).toHaveAttribute('role', 'heading');
  await expect(name).toHaveAttribute('aria-level', '1'); // the screen's main heading: the Pieces h1 is hidden with the list
  await expect(name).toHaveAttribute('tabindex', '-1');
  await expect(name).toBeFocused();
  // The notation symbols are exposed as named images and stay keyboard-reachable.
  const syms = await page.locator('#an-roll [data-sym]').evaluateAll(els => els.map(el => [el.getAttribute('role'), el.getAttribute('tabindex'), !!el.getAttribute('aria-label')]));
  expect(syms.length).toBeGreaterThan(0);
  expect(syms.every(([role, tab, named]) => role === 'img' && tab === '0' && named)).toBe(true);
  await page.keyboard.press(' ');
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing)).toBe(true);
  await page.keyboard.press(' ');
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing)).toBe(false);
  await page.locator('#an-back').click();
  await expect(page.locator('#an-catalog')).toBeVisible();
  await expect(piece).toBeFocused();
  // Opening a second piece must not focus #an-name while it still holds the first piece's title.
  const firstTitle = await name.textContent();
  await page.evaluate(() => {
    const focusedTitles = [];
    document.getElementById('an-name').addEventListener('focus', (e) => focusedTitles.push(e.currentTarget.textContent));
    window.__anFocusedTitles = focusedTitles;
  });
  const second = page.locator('#pc-list .pc-item[data-piece="twinkle"]');
  await second.focus();
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => !window.__etude.AN.loading && window.__etude.AN.source?.id === 'twinkle' && !!window.__etude.SCORE.geo);
  await expect(name).toBeFocused();
  const secondTitle = await name.textContent();
  expect(secondTitle).not.toBe(firstTitle);
  expect(await page.evaluate(() => window.__anFocusedTitles)).toEqual([secondTitle]);
});

// The status bar's gesture hint keeps to its one row: where the whole hint does not fit (a tablet, a long language) it
// ends after a whole part, never inside a word, and the bar keeps its height; on a laptop it reads in full as before.
test('the status bar hint ends after a whole part when it does not fit, and reads in full at 1280px', async ({ app, page }) => {
  await page.setViewportSize({ width: 1280, height: 1024 });
  await app.open({ hash: 'analysis' });
  await openPiece(page, 'twinkle');
  const hint = () => page.evaluate(() => {
    const box = document.getElementById('st-hint'), parts = [...box.children], frame = box.getBoundingClientRect();
    const range = document.createRange();
    let cut = false, shown = 0;
    for (const part of parts) {
      range.selectNodeContents(part);
      for (const r of range.getClientRects()) {
        if (r.top >= frame.bottom - 1) continue;              // on the hidden second line
        if (r.left < frame.left - 0.5 || r.right > frame.right + 0.5) cut = true;
      }
      if (part.getBoundingClientRect().top < frame.bottom - 1) shown++;
    }
    const right = document.querySelector('.st-right');
    return { text: box.textContent, cut, shown, parts: parts.length, clipped: right.scrollWidth > right.clientWidth + 0.5,
      bar: Math.round(document.getElementById('an-status').getBoundingClientRect().height) };
  });
  for (const lang of ['en', 'de']) {
    await page.evaluate(value => window.__etude.setLang(value), lang);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    for (const width of [768, 900, 1024]) {
      await page.setViewportSize({ width, height: 1024 });
      const narrow = await hint();
      expect(narrow, `${lang} at ${width}px`).toMatchObject({ cut: false, clipped: false, bar: 33 });
      expect(narrow.shown, `${lang} at ${width}px`).toBeGreaterThanOrEqual(1);
    }
  }
  await page.evaluate(() => window.__etude.setLang('en'));
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.setViewportSize({ width: 1280, height: 1024 });
  const full = await hint();
  expect(full).toMatchObject({ cut: false, clipped: false, bar: 33, shown: 3, parts: 3 });
  expect(full.text).toBe('Tap a note · Select: circle with one finger · Two fingers: move and zoom');
});

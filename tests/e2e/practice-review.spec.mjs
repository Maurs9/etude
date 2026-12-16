import { test, expect, todayN } from '../helpers/fixtures.mjs';

// The Today review session (interval, chord, scale and progression trainer): what it asks again, offers and lights.
const saved = { v: 3, lang: 'en', data: { placed: true } };

test.describe('review session: a missed item is asked again', () => {
  const counts = page => page.evaluate(() => {
    const d = window.__etude.data, s = JSON.parse(localStorage.getItem('ptt-v3')).data;
    const pick = x => ({ totalReviews: x.totalReviews, totalCorrect: x.totalCorrect, todayCount: x.todayCount, earToday: x.earToday || 0 });
    return { mem: pick(d), stored: pick(s) };
  });

  test('comes back a few questions later in the same session, and is reviewed only once', async ({ app, page }) => {
    await app.open({ saved, dock: true });
    const T = todayN();
    const start = await page.evaluate(() => {
      const e = window.__etude;
      e.startSession(null);
      return { id: e.SES.q.it.id, length: e.SES.queue.length };
    });
    expect(start.length).toBeGreaterThanOrEqual(4);

    await page.locator('#q-reveal').click(); // the first question is missed
    await expect(page.locator('#q-next')).toBeVisible();
    const afterMiss = await page.evaluate(id => {
      const e = window.__etude;
      return { length: e.SES.queue.length, retryAt: e.SES.queue.findIndex(q => q && q.retry), retryId: e.SES.queue.find(q => q && q.retry)?.it.id, card: e.data.srs[id] };
    }, start.id);
    expect(afterMiss).toMatchObject({ length: start.length + 1, retryAt: 3, retryId: start.id });
    expect(afterMiss.card).toMatchObject({ box: 1, reps: 1, lapses: 1, last: T });
    const reviewed = await counts(page);
    expect(reviewed.mem).toEqual({ totalReviews: 1, totalCorrect: 0, todayCount: 1, earToday: 0 });

    // Two questions in between, answered right, then the missed item again.
    for (let i = 0; i < 2; i++) {
      await page.locator('#q-next').click();
      expect(await page.evaluate(() => window.__etude.SES.q.retry === true)).toBe(false);
      await page.evaluate(() => window.__etude.resolve(window.__etude.SES.q, true));
    }
    await page.locator('#q-next').click();
    expect(await page.evaluate(() => ({ id: window.__etude.SES.q.it.id, retry: window.__etude.SES.q.retry }))).toEqual({ id: start.id, retry: true });
    await expect(page.locator('#ses-count')).toHaveText(`4/${start.length + 1}`);

    // Missed a second time: shown as a miss, but no second review, no credit and no third asking.
    await page.locator('#q-reveal').click();
    await expect(page.locator('#q-verdict')).toHaveClass(/\bbad\b/);
    expect(await page.evaluate(id => ({
      length: window.__etude.SES.queue.length,
      retries: window.__etude.SES.queue.filter(q => q && q.retry).length,
      card: window.__etude.data.srs[id],
      total: window.__etude.SES.total,
      correct: window.__etude.SES.correct,
    }), start.id)).toEqual({ length: start.length + 1, retries: 1, card: afterMiss.card, total: 3, correct: 2 });
    expect(await counts(page)).toEqual({
      mem: { totalReviews: 3, totalCorrect: 2, todayCount: 3, earToday: reviewed.mem.earToday },
      stored: { totalReviews: 3, totalCorrect: 2, todayCount: 3, earToday: reviewed.mem.earToday },
    });

    // The rest of the session, then the summary: accuracy and the review count cover the planned questions only.
    while (await page.evaluate(() => window.__etude.SES.active)) {
      await page.locator('#q-next').click();
      if (await page.evaluate(() => window.__etude.SES.active))
        await page.evaluate(() => window.__etude.resolve(window.__etude.SES.q, true));
    }
    await expect(page.locator('#summary')).toBeVisible();
    await expect(page.locator('#sum-rev')).toHaveText(String(start.length));
    await expect(page.locator('#sum-acc')).toHaveText(`${Math.round(100 * (start.length - 1) / start.length)}%`);
    expect((await counts(page)).stored).toMatchObject({ totalReviews: start.length, totalCorrect: start.length - 1, todayCount: start.length });
    expect(await page.evaluate(id => JSON.parse(localStorage.getItem('ptt-v3')).data.srs[id], start.id)).toEqual(afterMiss.card);
  });

  test('a right answer on the retry is not reviewed either, and targeted drills never ask again', async ({ app, page }) => {
    await app.open({ saved, dock: true });
    const result = await page.evaluate(() => {
      const e = window.__etude;
      e.startSession(null);
      const id = e.SES.q.it.id;
      e.resolve(e.SES.q, false);
      const card = JSON.stringify(e.data.srs[id]);
      const reviews = e.data.totalReviews;
      const retry = e.SES.queue.find(q => q && q.retry);
      e.SES.idx = e.SES.queue.indexOf(retry);
      e.nextQuestion();
      e.resolve(e.SES.q, true);
      const out = { sameCard: JSON.stringify(e.data.srs[id]) === card, reviews: e.data.totalReviews - reviews, total: e.SES.total, correct: e.SES.correct };
      e.endSession(false);
      e.show('practice');
      e.startSession({ cat: 'interval', mode: 'ear', key: '0' });
      const before = e.SES.queue.length;
      e.resolve(e.SES.q, false);
      out.targetedGrew = e.SES.queue.length !== before || e.SES.queue.some(q => q && q.retry);
      e.endSession(false);
      return out;
    });
    expect(result).toEqual({ sameCard: true, reviews: 0, total: 1, correct: 0, targetedGrew: false });
  });
});

test.describe('scale ear choices', () => {
  test('any scale can be a wrong option, so no scale appears only when it is the answer', async ({ app, page }) => {
    await app.open({ saved });
    const result = await page.evaluate(() => {
      const e = window.__etude;
      const names = e.ITEMS.filter(x => x.cat === 'scale').map(x => x.name);
      const draw = (answer, n) => {
        const seen = new Set();
        let shape = true;
        for (let i = 0; i < n; i++) {
          const opts = e.scaleEarOptions(answer);
          shape &&= opts.length === 7 && new Set(opts).size === 7 && opts.includes(answer) && opts.every(o => names.includes(o));
          opts.filter(o => o !== answer).forEach(o => seen.add(o));
        }
        return { shape, seen: [...seen].sort() };
      };
      const review = draw('Major (Ionian)', 400);
      e.show('practice');
      e.startSession({ cat: 'scale', mode: 'ear', key: '0', scaleTier: 'modes' });
      const modes = draw('Dorian', 300);
      e.endSession(false);
      return { names: names.sort(), review, modes };
    });
    expect(result.review.shape).toBe(true);
    // Scales the old fixed list left out show up as distractors too.
    for (const name of ['Melodic minor', 'Locrian', 'Harmonic major', 'Phrygian dominant', 'Hungarian minor', 'Chromatic'])
      expect(result.review.seen).toContain(name);
    expect(result.review.seen).toEqual(result.names.filter(n => n !== 'Major (Ionian)'));
    // A tier still limits the options to its own scales.
    expect(result.modes.shape).toBe(true);
    expect(result.modes.seen).toContain('Melodic minor');
    expect(result.modes.seen).toContain('Locrian');
    expect(result.modes.seen).not.toContain('Chromatic');
    expect(result.modes.seen).not.toContain('Whole tone');
  });
});

test.describe('progression play questions', () => {
  const ID = 'pr:I–IV–V';
  // Puts one I–IV–V question in C on screen, in a targeted play drill, with the item at `box`.
  const ask = (page, box) => page.evaluate(({ id, box }) => {
    const e = window.__etude;
    if (box) e.data.srs[id] = { box, ease: 2.3, due: 0, reps: box, lapses: 0, last: 0 };
    else delete e.data.srs[id];
    if (!e.SES.active) {
      e.show('practice');
      e.startSession({ cat: 'prog', mode: 'play', key: '0' });
    }
    const q = e.makeQuestion(e.ITEM_BY_ID[id]);
    q.key = 0;
    e.SES.q = q;
    e.SES.answered = false;
    e.presentQuestion(q);
  }, { id: ID, box });
  // Pitch classes of the keys lit as targets.
  const lit = page => page.evaluate(() => [...new Set([...document.querySelectorAll('#keys [data-s="target"]')].map(k => Number(k.dataset.midi) % 12))].sort((a, b) => a - b));
  const press = (page, midis) => page.evaluate(ms => {
    ms.forEach(m => window.__etude.midiIn(0x90, m, 100, 'midi'));
  }, midis);
  const release = (page, midis) => page.evaluate(ms => {
    ms.forEach(m => window.__etude.midiIn(0x80, m, 0, 'midi'));
  }, midis);

  test('lights the chord keys on a first exposure only', async ({ app, page }) => {
    await app.open({ hash: 'practice', dock: true });
    await ask(page, 0);
    await expect.poll(() => lit(page)).toEqual([0, 4, 7]); // C major
    await ask(page, 1);
    await expect(page.locator('#q-verdict')).toContainText('C');
    expect(await lit(page)).toEqual([]);
    await ask(page, 3);
    expect(await lit(page)).toEqual([]);
  });

  test('a known item lights nothing while it is played, and shows the chord after Reveal', async ({ app, page }) => {
    await app.open({ hash: 'practice', dock: true });
    await ask(page, 2);
    await press(page, [60, 64, 67]);
    await expect.poll(() => page.evaluate(() => window.__etude.SES.q.idx)).toBe(1);
    await release(page, [60, 64, 67]);
    // No target for the next chord either: the refresh the right chord schedules lights nothing.
    await page.evaluate(() => window.__etude.showProgTarget(window.__etude.SES.q));
    expect(await lit(page)).toEqual([]);
    await page.locator('#q-reveal').click();
    await expect.poll(() => lit(page)).toEqual([0, 5, 9]); // F major, the chord still to play
  });

  test('a missed chord lights its keys', async ({ app, page }) => {
    await app.open({ hash: 'practice', dock: true });
    await ask(page, 2);
    expect(await lit(page)).toEqual([]);
    await press(page, [62, 65, 69]); // D minor instead of C major
    await expect(page.locator('#q-verdict')).toHaveClass(/\bbad\b/);
    await release(page, [62, 65, 69]);
    await expect.poll(() => lit(page)).toEqual([0, 4, 7]);
  });
});

test.describe('wrong-answer explanations', () => {
  // Answers one chord or scale question by ear with `given` and returns the comparison line.
  const compare = (page, id, given) => page.evaluate(({ id, given }) => {
    const e = window.__etude;
    if (!e.SES.active) {
      e.data.settings.earKeys = false;
      e.show('practice');
      e.startSession({ cat: id.startsWith('ch:') ? 'chord' : 'scale', mode: 'ear', key: '0' });
    }
    const q = e.makeQuestion(e.ITEM_BY_ID[id]);
    q.key = 0;
    e.SES.q = q;
    e.SES.answered = false;
    e.presentQuestion(q);
    const btn = document.createElement('button');
    e.answerEar(q, given, btn);
    return document.querySelector('#q-elab .elab-diff')?.textContent ?? '';
  }, { id, given });

  test('name each chord tone as a degree of its own chord', async ({ app, page }) => {
    await app.open({ hash: 'practice', dock: true });
    expect(await compare(page, 'ch:dim', 'm')).toMatch(/has \[♭5\] vs \[5\]/);
    expect(await compare(page, 'ch:aug', 'maj')).toMatch(/has \[♯5\] vs \[5\]/);
    expect(await compare(page, 'ch:dim7', 'm7♭5')).toMatch(/has \[𝄫7\] vs \[♭7\]/);
    expect(await compare(page, 'ch:add9', 'maj')).toMatch(/has \[9\] vs \[—\]/);
  });

  test('name each scale tone as a degree of its own scale', async ({ app, page }) => {
    await app.open({ hash: 'practice', dock: true });
    expect(await compare(page, 'sc:Locrian', 'Phrygian')).toMatch(/has \[♭5\] vs \[5\]/);
    expect(await compare(page, 'sc:Whole tone', 'Major (Ionian)')).toMatch(/has \[♯4, ♯5, ♯6\] vs \[4, 5, 6, 7\]/);
  });
});

test.describe('review ear choices: only what the learner has met', () => {
  // P5, P4 and M3 have been met (box 2, due today); every other interval is still new.
  const known = (T) => {
    const card = { box: 2, ease: 2.3, due: T, reps: 2, lapses: 0, last: T - 3 };
    return { v: 3, lang: 'en', data: { placed: true, srs: { 'iv:7': card, 'iv:5': { ...card }, 'iv:4': { ...card } } } };
  };
  const chips = page => page.locator('#q-answers button[data-k]');

  test('a review interval question offers fewer than 12 answers, the right one among them', async ({ app, page }) => {
    await app.open({ saved: known(todayN()) });
    const q = await page.evaluate(() => {
      const e = window.__etude;
      e.startSession(null);
      const i = e.SES.queue.findIndex(x => x && x.it.cat === 'interval' && x.mode === 'ear');
      e.SES.idx = i;
      e.nextQuestion();
      return { i, semi: e.SES.q.it.semi };
    });
    expect(q.i).toBeGreaterThanOrEqual(0);
    await expect(chips(page).first()).toBeVisible();
    const keys = await chips(page).evaluateAll(bs => bs.map(b => Number(b.dataset.k)));
    expect(keys.length).toBeLessThan(12);
    expect(keys.length).toBeGreaterThanOrEqual(4);
    expect(keys.filter(k => k === q.semi)).toHaveLength(1);
    for (const k of [7, 5, 4]) expect(keys).toContain(k);
    expect(keys).toEqual([...keys].sort((a, b) => a - b));
    // The right chip is accepted.
    await page.locator(`#q-answers button[data-k="${q.semi}"]`).click();
    await expect(page.locator('#q-verdict')).toHaveClass(/\bgood\b/);
  });

  test('a targeted Practice interval drill still offers all 12', async ({ app, page }) => {
    await app.open({ saved: known(todayN()), hash: 'practice' });
    await page.evaluate(() => {
      const e = window.__etude;
      e.startSession({ cat: 'interval', mode: 'ear', key: '0' });
    });
    await expect(chips(page)).toHaveCount(12);
  });
});

test.describe('review presentation of known items', () => {
  const card = (T, box) => ({ box, ease: 2.3, due: T, reps: box, lapses: 0, last: T - 5 });
  const seeded = (T, srs) => ({ v: 3, lang: 'en', data: { placed: true, srs } });

  test('a well-known interval varies its direction and style, and a retry is plain both ways ascending', async ({ app, page }) => {
    const T = todayN();
    await app.open({ saved: seeded(T, { 'iv:7': card(T, 6) }) });
    const r = await page.evaluate(() => {
      const e = window.__etude, it = e.ITEM_BY_ID['iv:7'];
      e.startSession(null);
      const shown = new Set();
      for (let i = 0; i < 200; i++) { const q = e.makeQuestion(it); shown.add(q.ivStyle + ':' + (q.dir ?? 'asc')); }
      const retry = e.makeQuestion(it, true);
      e.endSession(false);
      return { shown: [...shown].sort(), retry: { style: retry.ivStyle, dir: retry.dir ?? 'asc' } };
    });
    // On-the-keys answering is not in use, but the key presentation arrives with the "In a key" style.
    expect(r.shown).toEqual(expect.arrayContaining(['both:asc', 'both:desc', 'harmonic:asc']));
    expect(r.shown).not.toContain('harmonic:desc');
    expect(r.retry).toEqual({ style: 'both', dir: 'asc' });
  });

  test('a chord in box 4+ is played blocked in a review, arpeggiated below box 4 and in Practice', async ({ app, page }) => {
    const T = todayN();
    await app.open({ saved: seeded(T, { 'ch:maj': card(T, 4), 'ch:m': card(T, 3) }) });
    // Plays the question on `id` and returns the distinct start times of its notes.
    const starts = (id, targeted) => page.evaluate(async ({ id, targeted }) => {
      const e = window.__etude;
      if (e.SES.active) e.endSession(false);
      e.data.settings.earKeys = false;
      if (targeted) e.show('practice');
      e.startSession(targeted ? { cat: 'chord', mode: 'ear', key: '0', chordTier: 'triads' } : null);
      const q = e.makeQuestion(e.ITEM_BY_ID[id]);
      q.mode = 'ear';
      e.SES.q = q;
      e.SES.answered = false;
      const seen = [], real = e.previewNote;
      e.previewNote = (m, when, ...rest) => { seen.push(when); return real(m, when, ...rest); };
      try {
        e.playQuestionSound(q);
      } finally { e.previewNote = real; }
      e.endSession(false);
      return [...new Set(seen.map(w => w.toFixed(3)))].length;
    }, { id, targeted });
    expect(await starts('ch:maj', false)).toBe(1);
    expect(await starts('ch:m', false)).toBeGreaterThan(1);
    expect(await starts('ch:maj', true)).toBeGreaterThan(1);
  });
});

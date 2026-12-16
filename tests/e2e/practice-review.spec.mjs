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

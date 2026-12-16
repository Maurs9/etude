import { describe, expect, it, vi } from 'vitest';
import {
  srsBox, srsDueItems, srsEntryOf, srsIntervalDays, srsIsDue, srsIsNew, srsMasteredCount, srsNewItems,
  srsNewQuotaLeft, srsReview, srsSeedPlacement,
} from '../../src/core/srs.ts';
import { SRS_INTERVALS, SYNC_ADD, SYNC_MAX } from '../../src/core/sync-merge.ts';
import { restoreSrs, restoreSrsEntry } from '../../src/core/srs-entry.ts';

const TODAY = 20000;

describe('core spaced repetition', () => {
  it('creates a fresh unseen entry on first lookup and keeps it in the map', () => {
    const srs = {};
    const e = srsEntryOf(srs, 'iv:7');
    expect(e).toEqual({ box: 0, ease: 2.3, due: 0, reps: 0, lapses: 0, last: 0 });
    expect(srs['iv:7']).toBe(e);
    expect(srsIsNew(srs, 'iv:7')).toBe(true);
    expect(srsBox(srs, 'missing')).toBe(0);
  });

  it('moves a correct answer up a box and eases it; a wrong one back to box 1', () => {
    const srs = {};
    expect(srsReview(srs, 'a', true, TODAY)).toBe(true);
    expect(srs.a).toMatchObject({ box: 1, reps: 1, lapses: 0, last: TODAY });
    expect(srs.a.ease).toBeCloseTo(2.35);
    expect(srs.a.due).toBe(TODAY + Math.round(1 * (2.35 / 2.3)));
    expect(srsReview(srs, 'a', true, TODAY + 1)).toBe(false);
    expect(srs.a.box).toBe(2);
    srsReview(srs, 'a', false, TODAY + 2);
    expect(srs.a).toMatchObject({ box: 1, reps: 3, lapses: 1, last: TODAY + 2 });
    expect(srs.a.ease).toBeCloseTo(2.2);
  });

  it('does not promote an item answered correctly before it is due (same-day grind)', () => {
    const srs = {};
    srsReview(srs, 'a', true, TODAY);
    const afterFirst = { ...srs.a };
    for (let i = 0; i < 7; i++) expect(srsReview(srs, 'a', true, TODAY)).toBe(false);
    expect(srs.a).toEqual({ ...afterFirst, reps: 8, last: TODAY });
    expect(srsBox(srs, 'a')).toBe(1);
    expect(srsMasteredCount([{ id: 'a' }], srs)).toBe(0);
    // An early correct answer a day before the due day still counts the rep and the day, nothing else.
    const card = { box: 4, ease: 2.4, due: TODAY + 5, reps: 6, lapses: 1, last: TODAY - 4 };
    srs.b = { ...card };
    srsReview(srs, 'b', true, TODAY + 4);
    expect(srs.b).toEqual({ ...card, reps: 7, last: TODAY + 4 });
  });

  it('still promotes an on-time correct answer, on and after its due day', () => {
    const srs = {
      due: { box: 2, ease: 2.3, due: TODAY, reps: 2, lapses: 0, last: TODAY - 2 },
      late: { box: 2, ease: 2.3, due: TODAY - 3, reps: 2, lapses: 0, last: TODAY - 5 },
    };
    srsReview(srs, 'due', true, TODAY);
    srsReview(srs, 'late', true, TODAY);
    for (const id of ['due', 'late']) {
      expect(srs[id]).toMatchObject({ box: 3, reps: 3, last: TODAY, due: TODAY + Math.round(SRS_INTERVALS[3] * (2.35 / 2.3)) });
      expect(srs[id].ease).toBeCloseTo(2.35);
    }
  });

  it('still lapses an early wrong answer', () => {
    const srs = { a: { box: 5, ease: 2.5, due: TODAY + 10, reps: 6, lapses: 0, last: TODAY - 1 } };
    srsReview(srs, 'a', false, TODAY);
    expect(srs.a).toMatchObject({ box: 1, reps: 7, lapses: 1, last: TODAY, due: TODAY + Math.round(SRS_INTERVALS[1] * (2.3 / 2.3)) });
    expect(srs.a.ease).toBeCloseTo(2.3);
  });

  it('caps the box at 7 and the ease between 1.6 and 2.9, never scheduling into the past', () => {
    const srs = { a: { box: 7, ease: 2.9, due: 0, reps: 10, lapses: 0, last: 0 }, b: { box: 3, ease: 1.6, due: 0, reps: 4, lapses: 9, last: 0 } };
    srsReview(srs, 'a', true, TODAY);
    expect(srs.a.box).toBe(7);
    expect(srs.a.ease).toBe(2.9);
    expect(srs.a.due).toBe(TODAY + Math.round(srsIntervalDays(7) * (2.9 / 2.3)));
    srsReview(srs, 'b', false, TODAY);
    expect(srs.b.ease).toBe(1.6);
    expect(srs.b.due).toBeGreaterThanOrEqual(TODAY);
    expect(srsIntervalDays(8)).toBe(120);
    expect(srsIntervalDays(4)).toBe(SRS_INTERVALS[4]);
  });

  it('seeds known placement items in box 4 and leaves unknown ones unseen', () => {
    const srs = {};
    srsSeedPlacement(srs, 'ch:maj', true, TODAY);
    srsSeedPlacement(srs, 'ch:m', false, TODAY);
    expect(srs['ch:maj']).toEqual({ box: 4, ease: 2.4, reps: 1, lapses: 0, due: TODAY + Math.round(SRS_INTERVALS[4] * (2.4 / 2.3)), last: TODAY });
    expect(srs['ch:m']).toBeUndefined();
  });

  it('answers due, new, quota and mastery queries from the map it is given', () => {
    const items = [{ id: 'a', intro: 2 }, { id: 'b', intro: 0 }, { id: 'c', intro: 1 }, { id: 'd', intro: 3 }];
    const srs = {
      a: { box: 4, ease: 2.3, due: TODAY - 2, reps: 3, lapses: 0, last: 0 },
      b: { box: 1, ease: 2.3, due: TODAY, reps: 1, lapses: 0, last: 0 },
      c: { box: 5, ease: 2.3, due: TODAY + 5, reps: 6, lapses: 0, last: 0 },
    };
    expect(srsIsDue(srs, 'a', TODAY)).toBe(true);
    expect(srsIsDue(srs, 'c', TODAY)).toBe(false);
    expect(srsIsDue(srs, 'd', TODAY)).toBe(false);
    expect(srsDueItems(items, srs, TODAY).map((x) => x.id)).toEqual(['a', 'b']);
    expect(srsNewItems(items, srs).map((x) => x.id)).toEqual(['d']);
    expect(srsMasteredCount(items, srs)).toBe(2);
    expect(srsNewQuotaLeft({ todayDay: TODAY, newToday: 3 }, 5, TODAY)).toBe(2);
    expect(srsNewQuotaLeft({ todayDay: TODAY - 1, newToday: 3 }, 5, TODAY)).toBe(5);
    expect(srsNewQuotaLeft({ todayDay: TODAY, newToday: 9 }, 5, TODAY)).toBe(0);
  });

  it('keeps every stored SRS entry field out of the additive and max sync rules (entries merge as a pair)', () => {
    const fields = Object.keys(restoreSrsEntry(null)).sort();
    expect(fields).toEqual(['box', 'due', 'ease', 'lapses', 'last', 'reps']);
    for (const field of fields) {
      for (const id of ['iv:7', 'ch:maj7', 'sc:Major (Ionian)', 'pr:I–IV–V']) {
        const path = `srs.${id}.${field}`;
        expect(SYNC_ADD.test(path), path).toBe(false);
        expect(SYNC_MAX.test(path), path).toBe(false);
      }
    }
  });

  it('loads core SRS and sync-merge modules without pulling in storage or the sight-reading ledger', async () => {
    expect(restoreSrs({ 'iv:1': { box: 9, ease: 9, reps: -2 } })).toEqual({
      'iv:1': { box: 7, ease: 2.9, due: 0, reps: 0, lapses: 0, last: 0 },
    });
    vi.resetModules();
    vi.doMock('../../src/domain/storage.ts', () => {
      throw new Error('core modules must not load storage.ts');
    });
    vi.doMock('../../src/sight-reading/ledger.ts', () => {
      throw new Error('core modules must not load sight-reading/ledger.ts');
    });
    try {
      const freshSrs = await import('../../src/core/srs.ts');
      const freshMerge = await import('../../src/core/sync-merge.ts');
      const map = {};
      expect(freshSrs.srsReview(map, 'iv:1', true, TODAY)).toBe(true);
      expect(freshMerge.syncCloneData({ totalReviews: 1 })).toEqual({ totalReviews: 1 });
    } finally {
      vi.doUnmock('../../src/domain/storage.ts');
      vi.doUnmock('../../src/sight-reading/ledger.ts');
      vi.resetModules();
    }
  });
});

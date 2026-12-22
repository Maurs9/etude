import { describe, expect, it } from 'vitest';
import { INTERVAL_CONFUSIONS, earDegreeInMinor, intervalEarOptions, knownEarOptions, reviewIntervalPresentation } from '../../src/core/ear-options.ts';

const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

describe('interval ear options for a review question', () => {
  it('offers a learner who knows P4 and P5 four answers around P5, never all twelve', () => {
    const opts = intervalEarOptions(7, [5, 7]);
    expect(opts).toHaveLength(4);
    expect(opts).toEqual([5, 6, 7, 8]); // P4 and P5, then the two nearest: the tritone and the minor 6th
    expect(opts).toContain(6);
  });

  it('offers all twelve to a learner who knows all twelve', () => {
    expect(intervalEarOptions(3, ALL)).toEqual(ALL);
  });

  it('always includes the answer exactly once, sorted, from 1 to 12', () => {
    for (const answer of ALL) {
      for (const known of [[], [answer], [7, 5], [1, 12], ALL]) {
        const opts = intervalEarOptions(answer, known);
        expect(opts.filter((s) => s === answer)).toHaveLength(1);
        expect(new Set(opts).size).toBe(opts.length);
        expect(opts).toEqual([...opts].sort((a, b) => a - b));
        expect(opts.every((s) => ALL.includes(s))).toBe(true);
        expect(opts.length).toBeGreaterThanOrEqual(4);
        for (const k of known) expect(opts).toContain(k);
      }
    }
  });

  it('adds the classic confusions of the answer', () => {
    expect(INTERVAL_CONFUSIONS[6]).toEqual([5, 7]);
    expect(intervalEarOptions(6, [6], 3)).toEqual([5, 6, 7]);
    expect(intervalEarOptions(12, [12], 2)).toEqual([7, 12]);
    expect(intervalEarOptions(1, [1, 10], 2)).toEqual([1, 2, 10]);
    expect(intervalEarOptions(9, [9, 3], 4)).toEqual([3, 8, 9, 10]);
  });

  it('tops up with the nearest intervals, the smaller first on a tie, at the edges too', () => {
    expect(intervalEarOptions(12, [12])).toEqual([7, 10, 11, 12]);
    expect(intervalEarOptions(1, [])).toEqual([1, 2, 3, 4]);
    expect(intervalEarOptions(4, [4], 6)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('ignores known values that are not intervals of the trainer', () => {
    expect(intervalEarOptions(5, [0, 13, -1, 5])).toEqual([4, 5, 6, 7]);
  });
});

describe('known ear options for chords, scales and progressions', () => {
  const pool = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'];

  it('keeps the answer first and prefers known items to the pool', () => {
    expect(knownEarOptions('x', ['k1', 'k2'], pool, 4, 8)).toEqual(['x', 'k1', 'k2', 'a']);
  });

  it('tops up from the pool in the order given to the minimum', () => {
    expect(knownEarOptions('x', [], pool, 4, 8)).toEqual(['x', 'a', 'b', 'c']);
    expect(knownEarOptions('a', [], pool, 4, 8)).toEqual(['a', 'b', 'c', 'd']); // the answer in the pool is not repeated
  });

  it('caps at the maximum, keeping the answer', () => {
    const known = ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8', 'k9'];
    const opts = knownEarOptions('x', known, pool, 4, 7);
    expect(opts).toHaveLength(7);
    expect(opts[0]).toBe('x');
    expect(opts.slice(1)).toEqual(known.slice(0, 6));
  });

  it('offers every known item when they fit, and no pool items beyond the minimum', () => {
    expect(knownEarOptions('x', ['k1', 'k2', 'k3', 'k4', 'k5'], pool, 4, 8)).toEqual(['x', 'k1', 'k2', 'k3', 'k4', 'k5']);
  });

  it('contains the answer exactly once even when it is listed as known or in the pool', () => {
    const opts = knownEarOptions('b', ['b', 'c', 'c'], pool, 4, 10);
    expect(opts.filter((o) => o === 'b')).toHaveLength(1);
    expect(new Set(opts).size).toBe(opts.length);
    expect(opts).toEqual(['b', 'c', 'a', 'd']);
  });

  it('respects a minimum larger than what exists, and a maximum smaller than the minimum', () => {
    expect(knownEarOptions('x', [], ['a'], 4, 8)).toEqual(['x', 'a']);
    expect(knownEarOptions('x', ['k1'], pool, 6, 3)).toEqual(['x', 'k1', 'a']);
  });

  it('works on objects by identity (chord items)', () => {
    const maj = { short: 'maj' }, m = { short: 'm' }, dim = { short: 'dim' }, aug = { short: 'aug' }, sus4 = { short: 'sus4' };
    const opts = knownEarOptions(maj, [m], [m, dim, aug, sus4], 4, 8);
    expect(opts).toEqual([maj, m, dim, aug]);
  });
});

describe('review interval presentation by box', () => {
  // A random source that returns the given values in turn.
  const seq = (...values) => { let i = 0; return () => values[i++ % values.length]; };
  // Every presentation a box can give, over a fine grid of random values.
  const reach = (box, allowKey = true) => {
    const seen = new Set();
    for (let a = 0; a < 1; a += 0.05)
      for (const b of [0, 0.49, 0.5, 0.99]) {
        const p = reviewIntervalPresentation(box, seq(a, b), allowKey);
        seen.add(p.style + ':' + p.dir);
      }
    return [...seen].sort();
  };

  it('box 2 and below: both ways, ascending, whatever the random source', () => {
    for (const box of [0, 1, 2]) {
      expect(reach(box)).toEqual(['both:asc']);
      expect(reviewIntervalPresentation(box, () => 0.99)).toEqual({ style: 'both', dir: 'asc' });
    }
  });

  it('box 3–4: both ways or in a key, in either direction', () => {
    for (const box of [3, 4])
      expect(reach(box)).toEqual(['both:asc', 'both:desc', 'key:asc', 'key:desc']);
    expect(reviewIntervalPresentation(3, seq(0, 0))).toEqual({ style: 'both', dir: 'asc' });
    expect(reviewIntervalPresentation(4, seq(0.75, 0.9))).toEqual({ style: 'key', dir: 'desc' });
  });

  it('box 5+: also harmonic, which is always ascending', () => {
    for (const box of [5, 6, 9])
      expect(reach(box)).toEqual(['both:asc', 'both:desc', 'harmonic:asc', 'key:asc', 'key:desc']);
    expect(reviewIntervalPresentation(5, seq(0.5, 0.9))).toEqual({ style: 'harmonic', dir: 'asc' });
    expect(reviewIntervalPresentation(7, seq(0.99, 0.1))).toEqual({ style: 'key', dir: 'asc' });
  });

  it('never picks a key when it is not allowed (answering on the keys)', () => {
    expect(reach(3, false)).toEqual(['both:asc', 'both:desc']);
    expect(reach(5, false)).toEqual(['both:asc', 'both:desc', 'harmonic:asc']);
  });

  it('stays in range for a random value at the top of the interval', () => {
    expect(['both', 'harmonic', 'key']).toContain(reviewIntervalPresentation(5, () => 0.9999999).style);
  });
});

describe('the key a degree question is heard in', () => {
  it('sets degrees of one mode in that mode and lets the shared ones take either', () => {
    for (const semi of [3, 8, 10]) expect(earDegreeInMinor(semi, () => 0.99), String(semi)).toBe(true);
    for (const semi of [4, 9, 11]) expect(earDegreeInMinor(semi, () => 0), String(semi)).toBe(false);
    for (const semi of [1, 2, 5, 6, 7, 12]) expect([earDegreeInMinor(semi, () => 0), earDegreeInMinor(semi, () => 0.9)], String(semi)).toEqual([true, false]);
  });
});

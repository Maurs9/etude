import { describe, expect, it } from 'vitest';
import {
  SRT_DRILL_CHECK_N, srtDrillRecordWithRun, srtDrillRunResult, srtDrillStars, srtDrillWindowResult,
} from '../../src/sight-reading/drill-check.ts';

const TARGET = 2000;

/** A deterministic generator (mulberry32), so the simulated runs are the same on every run of the test. */
function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The answers of a learner who is right with probability p, always within the target time. */
function answers(p, count, next) {
  return Array.from({ length: count }, () => ({ ok: next() < p, ms: 1200 }));
}

const tally = (list) => ({ n: list.length, ok: list.filter((answer) => answer.ok).length, ms: list.reduce((sum, answer) => sum + answer.ms, 0) });

/** What the old check gave: the best stars of every sliding window of 20 answers. */
function bestWindowStars(list) {
  let best = 0;
  for (let end = SRT_DRILL_CHECK_N; end <= list.length; end += 1) {
    best = Math.max(best, srtDrillWindowResult(list.slice(end - SRT_DRILL_CHECK_N, end), TARGET).stars);
  }
  return best;
}

describe('drill star check', () => {
  it('keeps the thresholds: accuracy first, then the mean time against the target', () => {
    expect(srtDrillStars(95, TARGET, TARGET)).toBe(3);
    expect(srtDrillStars(95, TARGET + 1, TARGET)).toBe(2);
    expect(srtDrillStars(94, 100, TARGET)).toBe(2);
    expect(srtDrillStars(90, TARGET * 1.6, TARGET)).toBe(2);
    expect(srtDrillStars(90, TARGET * 1.6 + 1, TARGET)).toBe(1);
    expect(srtDrillStars(80, 99999, TARGET)).toBe(1);
    expect(srtDrillStars(79, 100, TARGET)).toBe(0);
  });

  it('gives nothing before 20 answers, then judges the whole run', () => {
    expect(srtDrillRunResult({ n: 19, ok: 19, ms: 19 * 1000 }, TARGET)).toBeNull();
    expect(srtDrillRunResult({ n: 20, ok: 19, ms: 20 * 1000 }, TARGET)).toEqual({ acc: 95, avg: 1000, stars: 3 });
    // 20 wrong answers then 20 right ones: the last 20 are perfect, the run is half right.
    const run = [...Array(20).fill({ ok: false, ms: 1000 }), ...Array(20).fill({ ok: true, ms: 1000 })];
    expect(srtDrillWindowResult(run.slice(-20), TARGET).stars).toBe(3);
    expect(srtDrillRunResult(tally(run), TARGET)).toEqual({ acc: 50, avg: 1000, stars: 0 });
    // A custom level without a target gives no stars.
    expect(srtDrillRunResult({ n: 20, ok: 20, ms: 20000 }, null)).toMatchObject({ acc: 100, stars: 0 });
  });

  it('does not give 3 stars for 85 % over 100 answers, and does for 97 %', () => {
    expect(srtDrillRunResult({ n: 100, ok: 85, ms: 100 * 1200 }, TARGET)?.stars).toBeLessThan(3);
    expect(srtDrillRunResult({ n: 100, ok: 97, ms: 100 * 1200 }, TARGET)?.stars).toBe(3);
    // Simulated learners: the best window of a run inflated their stars; the whole run does not.
    const next = random(20261216);
    let oldThree = 0, newThree = 0, strongThree = 0;
    const runs = 200;
    for (let index = 0; index < runs; index += 1) {
      const run = answers(0.85, 100, next);
      if (bestWindowStars(run) === 3) oldThree += 1;
      if (srtDrillRunResult(tally(run), TARGET)?.stars === 3) newThree += 1;
      if (srtDrillRunResult(tally(answers(0.99, 100, next)), TARGET)?.stars === 3) strongThree += 1;
    }
    expect(oldThree / runs).toBeGreaterThan(0.5);
    expect(newThree / runs).toBeLessThan(0.02);
    expect(strongThree / runs).toBeGreaterThan(0.95);
  });

  it('keeps the better of the record before the run and the run so far, field by field', () => {
    const none = { s: 0, acc: 0, t: 0 };
    expect(srtDrillRecordWithRun(none, { acc: 90, avg: 1500.4, stars: 2 })).toEqual({ s: 2, acc: 90, t: 1500 });
    // A run that falls back leaves the record as it was before the run.
    expect(srtDrillRecordWithRun({ s: 2, acc: 90, t: 1500 }, { acc: 70, avg: 900, stars: 0 })).toEqual({ s: 2, acc: 90, t: 1500 });
    // A faster mean time counts only with 80 % or more.
    expect(srtDrillRecordWithRun({ s: 1, acc: 85, t: 1500 }, { acc: 80, avg: 900, stars: 1 })).toEqual({ s: 1, acc: 85, t: 900 });
    expect(srtDrillRecordWithRun({ s: 3, acc: 100, t: 800 }, { acc: 96, avg: 900, stars: 3 })).toEqual({ s: 3, acc: 100, t: 800 });
  });
});

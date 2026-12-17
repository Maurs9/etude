// Practice's star check for the reading drills: pure decisions, no state of its own.

/** The answers a run needs before the check gives stars; also the length of the live window shown during a run. */
export const SRT_DRILL_CHECK_N = 20;

export type DrillCheckAnswer = { readonly ok: boolean; readonly ms: number };
/** A whole run so far: how many first answers it had, how many were right, and their total time. */
export type DrillCheckRun = { readonly n: number; readonly ok: number; readonly ms: number };
export type DrillCheckResult = { readonly acc: number; readonly avg: number; readonly stars: 0 | 1 | 2 | 3 };
/** What a level has saved: its stars, best accuracy and best mean answer time (0 when none). */
export type DrillCheckRecord = { readonly s: number; readonly acc: number; readonly t: number };

/** The thresholds: accuracy first, then the mean answer time against the level's target. */
export function srtDrillStars(acc: number, avg: number, targetMs: number): 0 | 1 | 2 | 3 {
  return acc >= 95 && avg <= targetMs ? 3 : acc >= 90 && avg <= targetMs * 1.6 ? 2 : acc >= 80 ? 1 : 0;
}

function result(n: number, ok: number, ms: number, targetMs: number | null): DrillCheckResult {
  const acc = n ? Math.round(100 * ok / n) : 0, avg = n ? ms / n : 0;
  return { acc, avg, stars: targetMs === null ? 0 : srtDrillStars(acc, avg, targetMs) };
}

/** The live figure of a set of answers (the last SRT_DRILL_CHECK_N of a run, shown while it goes on). */
export function srtDrillWindowResult(answers: readonly DrillCheckAnswer[], targetMs: number | null): DrillCheckResult {
  return result(answers.length, answers.filter((answer) => answer.ok).length, answers.reduce((sum, answer) => sum + answer.ms, 0), targetMs);
}

/**
 * The stars, accuracy and mean time a run earns: from the whole run, once it has SRT_DRILL_CHECK_N answers (null
 * before). Not the best window of the run: over a long run, some window of 20 answers is nearly always far better than
 * the reader's real accuracy.
 */
export function srtDrillRunResult(run: DrillCheckRun, targetMs: number | null): DrillCheckResult | null {
  return run.n < SRT_DRILL_CHECK_N ? null : result(run.n, run.ok, run.ms, targetMs);
}

/**
 * The level's record with a run counted: each field the better of the record before the run and the run so far, so
 * that it follows the whole run as it goes on. A mean time counts only with 80 % accuracy or more.
 */
export function srtDrillRecordWithRun(before: DrillCheckRecord, run: DrillCheckResult): DrillCheckRecord {
  return {
    s: Math.max(before.s, run.stars),
    acc: Math.max(before.acc, run.acc),
    t: run.avg && run.acc >= 80 && (!before.t || run.avg < before.t) ? Math.round(run.avg) : before.t,
  };
}

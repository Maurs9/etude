// What the Read page remembers about the book, the key runs and the daily set. Everything here is a pure function of
// a state object: the app keeps the state under `data.reading.book` and saves it with the rest of its data.
import { SRT_FOCUS_PIECES, SRT_SECURE_SCORE, isKey, isLevel, srtBookId, srtBookStateDefault, srtBookTally, srtNormalizeBookState, srtPiecesRead, type DailyState, type PieceStat, type ReadingBookState } from './book-stats.js';
import { srtDailyPlan } from './book.js';
import { srtKeyPool, type ReadingKeyId } from './levels.js';

export { SRT_SECURE_SCORE, srtBookId, srtBookStateDefault, srtBookTally, srtNormalizeBookState, srtPiecesRead, type DailyState, type PieceStat, type ReadingBookState };

export type ReadingResult = {
  readonly id: string;
  readonly level: number;
  readonly key: ReadingKeyId;
  /** 0 to 100. */
  readonly score: number;
  readonly stars: 0 | 1 | 2 | 3;
  readonly firstSight: boolean;
  /** YYYY-MM-DD of the day the piece was played. */
  readonly date: string;
};

const KEY_SCORES = 8;
/** The first-sight scores kept per level: the window of both the level average shown and the readiness check. */
export const SRT_LEVEL_SCORES = 16;
const LEVEL_SCORES = SRT_LEVEL_SCORES;
/** A fast track to the next level: this many first-sight pieces averaging SRT_FAST_TRACK_SCORE or more. */
const FAST_TRACK_PIECES = 5;
const FAST_TRACK_SCORE = 95;
/** A step back: the last this many first-sight pieces averaging under STEP_DOWN_SCORE. */
const STEP_DOWN_PIECES = 8;
const STEP_DOWN_SCORE = 60;
const MIN_KEY_SCORES = 4;
const MAX_DAYS = 400;

/** Experimental exercises are keyed by their music. Their results never attach to numbered books. */
export const srtScoredId = (fingerprint: string): string => `x1.${fingerprint}`;
export const srtFocusId = (level: number, key: string, number: number): string => `f${level}.${key}.${number}`;
export const srtDailyId = (date: string, slot: number): string => `d${date}.${slot}`;
/** The id of a long piece of a day (book.ts srtLongPiece). Its result is stored under this id like any other piece. */
export const srtLongId = (date: string, index: number): string => `l${date}.${index}`;

const mean = (scores: readonly number[]): number => scores.reduce((sum, score) => sum + score, 0) / scores.length;

/** The state after a piece was played. */
export function srtRecordResult(state: ReadingBookState, result: ReadingResult): ReadingBookState {
  const score = Math.max(0, Math.min(100, Math.round(result.score)));
  const experimental = result.id.startsWith('x1.');
  const before = state.pieces[result.id];
  const stat: PieceStat = {
    best: Math.max(before?.best ?? 0, score),
    stars: Math.max(before?.stars ?? 0, result.stars) as 0 | 1 | 2 | 3,
    tries: (before?.tries ?? 0) + 1,
    first: before?.first ?? (result.firstSight ? score : null),
  };
  const recent = { ...state.recent };
  // Long pieces and experimental exercises do not contribute to recommendations for the existing curriculum.
  if (result.firstSight && (before?.first ?? null) === null && !result.id.startsWith('l') && !experimental) {
    const add = (name: string, keep: number): void => { recent[name] = [...(recent[name] ?? []), score].slice(-keep); };
    add(`${result.level}|${result.key}`, KEY_SCORES);
    // A piece played with a pinned key says nothing about reading in mixed keys: a piece of a key run, or a piece
    // of a daily set that was drawn with a pinned key.
    const pinnedDaily = state.daily !== null && state.daily.focusKey !== null && result.id.startsWith(`d${state.daily.date}.`);
    if (!result.id.startsWith('f') && !pinnedDaily) add(`${result.level}`, LEVEL_SCORES);
  }
  let daily = state.daily;
  if (daily && result.id.startsWith(`d${daily.date}.`)) {
    const slot = Number(result.id.slice(daily.date.length + 2));
    if (Number.isInteger(slot) && slot >= 0 && slot < daily.done.length) {
      daily = { ...daily, done: daily.done.map((value, index) => (index === slot ? Math.max(value ?? 0, score) : value)) };
    }
  }
  const days = experimental || state.days.includes(result.date) ? state.days : [...state.days, result.date].sort().slice(-MAX_DAYS);
  return { ...state, pieces: { ...state.pieces, [result.id]: stat }, recent, daily, days };
}

/** secure: the last scores in the key average 85 or more. started: the key was played. new: it was not. */
export function srtKeyStatus(state: ReadingBookState, level: number, key: string): 'secure' | 'started' | 'new' {
  const scores = state.recent[`${level}|${key}`] ?? [];
  if (scores.length === 0) return 'new';
  return scores.length >= MIN_KEY_SCORES && mean(scores) >= SRT_SECURE_SCORE ? 'secure' : 'started';
}

/** The mean first-sight score of each key played at a level: what the daily set uses to find the weakest key. */
export function srtKeyScores(state: ReadingBookState, level: number): Partial<Record<ReadingKeyId, number>> {
  const out: Partial<Record<ReadingKeyId, number>> = {};
  for (const key of srtKeyPool(level)) {
    const scores = state.recent[`${level}|${key.id}`];
    if (scores && scores.length > 0) out[key.id] = Math.round(mean(scores));
  }
  return out;
}

/**
 * The mean of the last first-sight scores at a level in mixed keys, or null when there are none. By default over the
 * same window as srtLevelReady, so the figure shown beside a suggestion is the one that produced it.
 */
export function srtLevelAverage(state: ReadingBookState, level: number, count = LEVEL_SCORES): number | null {
  const scores = (state.recent[`${level}`] ?? []).slice(-count);
  // Rounded down, so it never shows the 85 (or 95) that srtLevelReady compares unrounded before the level is reached.
  return scores.length === 0 ? null : Math.floor(mean(scores));
}

/**
 * True when the reader is ready for the next level, from the last 16 first-sight pieces in mixed keys: all 16 played
 * with 85 or more on average, or at least 5 played with 95 or more on average.
 */
export function srtLevelReady(state: ReadingBookState, level: number): boolean {
  const scores = (state.recent[`${level}`] ?? []).slice(-LEVEL_SCORES);
  if (level >= 8 || scores.length === 0) return false;
  const average = mean(scores);
  return (scores.length >= LEVEL_SCORES && average >= SRT_SECURE_SCORE) ||
    (scores.length >= FAST_TRACK_PIECES && average >= FAST_TRACK_SCORE);
}

/** True when the previous level would suit the reader better: above level 1, the last 8 first-sight pieces in mixed keys average under 60. */
export function srtLevelTooHard(state: ReadingBookState, level: number): boolean {
  const scores = (state.recent[`${level}`] ?? []).slice(-STEP_DOWN_PIECES);
  return level > 1 && scores.length >= STEP_DOWN_PIECES && mean(scores) < STEP_DOWN_SCORE;
}

/** The level change to suggest at a level: up to the next, down to the previous, or none. */
export function srtLevelSuggestion(state: ReadingBookState, level: number): 'up' | 'down' | null {
  if (srtLevelReady(state, level)) return 'up';
  return srtLevelTooHard(state, level) ? 'down' : null;
}

/** How many pieces of a list were played, and the first one that was not (null when all were). */
function tally(state: ReadingBookState, count: number, id: (number: number) => string): { readonly done: number; readonly next: number | null } {
  let done = 0;
  let next: number | null = null;
  for (let number = 1; number <= count; number += 1) {
    if (state.pieces[id(number)]) done += 1;
    else if (next === null) next = number;
  }
  return { done, next };
}

export function srtFocusTally(state: ReadingBookState, level: number, key: string): { readonly done: number; readonly next: number | null } {
  return tally(state, SRT_FOCUS_PIECES, (number) => srtFocusId(level, key, number));
}

function dayBefore(date: string): string {
  const day = new Date(`${date}T12:00:00Z`);
  day.setUTCDate(day.getUTCDate() - 1);
  return day.toISOString().slice(0, 10);
}

/** The run of days in a row with a piece read, ending today or yesterday. */
export function srtStreak(state: ReadingBookState, today: string): number {
  const days = new Set(state.days);
  let day = days.has(today) ? today : dayBefore(today);
  let run = 0;
  while (days.has(day)) {
    run += 1;
    day = dayBefore(day);
  }
  return run;
}

/**
 * The state with the daily set of a date. Once a piece of the set has been played, the set stays as it is for the
 * rest of the day, whatever level or key is chosen afterwards: its results are kept under its own ids.
 * Before that, a change of level or of the pinned key draws the set again.
 * `seen` holds the fingerprints of the pieces the reader has seen: a new set avoids them.
 */
export function srtEnsureDaily(state: ReadingBookState, date: string, seen?: ReadonlySet<string>): ReadingBookState {
  const daily = state.daily;
  const started = daily !== null && daily.done.some((score) => score !== null);
  if (daily && daily.date === date && (started || (daily.level === state.level && daily.focusKey === state.focusKey))) return state;
  const slots = srtDailyPlan(date, state.level, {
    ...(state.focusKey ? { focusKey: state.focusKey } : {
      scores: srtKeyScores(state, state.level),
      // The same test the book shows: at least 4 scores and an unrounded mean of 85.
      secure: new Set(srtKeyPool(state.level).map((key) => key.id).filter((key) => srtKeyStatus(state, state.level, key) === 'secure')),
    }),
    ...(seen ? { seen } : {}),
  });
  return { ...state, daily: { date, level: state.level, focusKey: state.focusKey, slots, done: slots.map(() => null) } };
}

/** The state with another level or another pinned key (null for mixed keys). */
export function srtChooseLevel(state: ReadingBookState, level: number, focusKey: string | null = state.focusKey): ReadingBookState {
  if (!isLevel(level)) throw new RangeError(`Unknown reading level: ${level}`);
  if (focusKey !== null && !isKey(focusKey)) throw new RangeError(`Unknown reading key: ${focusKey}`);
  return { ...state, level, focusKey };
}

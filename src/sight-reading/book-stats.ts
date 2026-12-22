// Lightweight sight-reading book constants, state normalization, and tally helpers.
// Kept separate from book.ts / book-prints.ts so Progress and reports never load the piece generators.
import type { ReadingKeyId } from './levels.js';
import { isRecord } from '../core/safe-json.js';

export const SRT_BOOK_UNITS = 12;
export const SRT_UNIT_PIECES = 8;
export const SRT_BOOK_PIECES = SRT_BOOK_UNITS * SRT_UNIT_PIECES;
export const SRT_FOCUS_PIECES = 20;
export const SRT_DAILY_PIECES = 5;
/** The score a key or a level must reach, on average, to count as secure. */
export const SRT_SECURE_SCORE = 85;

export type DailyRole = 'easier' | 'level' | 'stretch';
export type DailySlot = {
  readonly slot: number;
  readonly role: DailyRole;
  readonly level: number;
  readonly key: ReadingKeyId;
  /** The counter that, with the date, the level, the slot and the key, gives the piece. */
  readonly salt: number;
};

export type PieceStat = {
  /** Best score, 0 to 100. */
  readonly best: number;
  readonly stars: 0 | 1 | 2 | 3;
  readonly tries: number;
  /** The score of the first-sight attempt, or null when the piece was never played at first sight. */
  readonly first: number | null;
};

export type DailyState = {
  readonly date: string;
  readonly level: number;
  readonly focusKey: ReadingKeyId | null;
  readonly slots: readonly DailySlot[];
  /** The score of each slot, or null while it is not played. */
  readonly done: readonly (number | null)[];
};

export type ReadingBookState = {
  /** 2 since the level pieces grew to 8 to 16 bars: results stored under version 1 belong to other pieces. */
  readonly v: 2;
  /** The level the reader works at. */
  readonly level: number;
  /** A pinned key, or null for mixed keys. */
  readonly focusKey: ReadingKeyId | null;
  readonly pieces: Readonly<Record<string, PieceStat>>;
  /**
   * First-sight scores, newest last. The name `3` holds the last 16 scores of level 3 in mixed keys,
   * the name `3|G` the last 8 scores of level 3 in G major.
   */
  readonly recent: Readonly<Record<string, readonly number[]>>;
  readonly daily: DailyState | null;
  /** The days on which a piece was read, as YYYY-MM-DD, oldest first. At most 400 are kept. */
  readonly days: readonly string[];
  /** By level, the first-sight attempts stopped before the end: they have no score, so the averages leave them out. */
  readonly stopped?: Readonly<Record<string, number>>;
};

const KEY_SCORES = 8;
const LEVEL_SCORES = 16;
const MAX_DAYS = 400;
const READING_KEY_IDS: readonly ReadingKeyId[] = [
  'C', 'G', 'F', 'D', 'Bb', 'A', 'Eb', 'E', 'Ab', 'B', 'Db', 'F#',
  'Am', 'Em', 'Dm', 'Bm', 'Gm', 'F#m', 'Cm', 'C#m', 'Fm', 'G#m', 'Bbm', 'Ebm',
];

export const srtBookId = (level: number, number: number): string => `b${level}.${number}`;

const isDate = (value: unknown): value is string => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
export const isLevel = (value: unknown): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 8;
export const isKey = (value: unknown): value is ReadingKeyId => typeof value === 'string' && (READING_KEY_IDS as readonly string[]).includes(value);
const isScore = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
const asList = (value: unknown): readonly unknown[] => (Array.isArray(value) ? (value as readonly unknown[]) : []);

function readStars(value: unknown): 0 | 1 | 2 | 3 {
  return value === 1 || value === 2 || value === 3 ? value : 0;
}

function readDaily(value: unknown): DailyState | null {
  if (!isRecord(value) || !isDate(value.date) || !isLevel(value.level)) return null;
  const slots = asList(value.slots).flatMap((item, index): DailySlot[] => {
    if (!isRecord(item) || !isLevel(item.level) || !isKey(item.key)) return [];
    const role: DailyRole = item.role === 'easier' || item.role === 'stretch' ? item.role : 'level';
    const salt = typeof item.salt === 'number' && Number.isInteger(item.salt) && item.salt >= 0 ? item.salt : 0;
    return [{ slot: index, role, level: item.level, key: item.key, salt }];
  });
  if (slots.length !== SRT_DAILY_PIECES) return null;
  const done = asList(value.done);
  return {
    date: value.date, level: value.level, focusKey: isKey(value.focusKey) ? value.focusKey : null, slots,
    done: slots.map((_, index) => (isScore(done[index]) ? done[index] : null)),
  };
}

export function srtBookStateDefault(): ReadingBookState {
  return { v: 2, level: 1, focusKey: null, pieces: {}, recent: {}, daily: null, days: [] };
}

/** A state read back from storage, with everything that is missing or malformed replaced by its default. */
export function srtNormalizeBookState(raw: unknown): ReadingBookState {
  if (!isRecord(raw)) return srtBookStateDefault();
  if (raw.v !== 2) raw = { level: raw.level, focusKey: raw.focusKey, days: raw.days };
  if (!isRecord(raw)) return srtBookStateDefault();
  const pieces: Record<string, PieceStat> = {};
  if (isRecord(raw.pieces)) {
    for (const [id, value] of Object.entries(raw.pieces)) {
      if (!isRecord(value) || !isScore(value.best)) continue;
      const tries = typeof value.tries === 'number' && Number.isInteger(value.tries) && value.tries > 0 ? value.tries : 1;
      pieces[id] = { best: value.best, stars: readStars(value.stars), tries, first: isScore(value.first) ? value.first : null };
    }
  }
  const recent: Record<string, readonly number[]> = {};
  if (isRecord(raw.recent)) {
    for (const [name, value] of Object.entries(raw.recent)) {
      const scores = asList(value).filter(isScore);
      if (scores.length > 0) recent[name] = scores.slice(-(name.includes('|') ? KEY_SCORES : LEVEL_SCORES));
    }
  }
  const stopped: Record<string, number> = {};
  if (isRecord(raw.stopped)) {
    for (const [level, count] of Object.entries(raw.stopped)) {
      if (isLevel(Number(level)) && typeof count === 'number' && Number.isInteger(count) && count > 0) stopped[level] = count;
    }
  }
  return {
    v: 2,
    level: isLevel(raw.level) ? raw.level : 1,
    focusKey: isKey(raw.focusKey) ? raw.focusKey : null,
    pieces,
    recent,
    daily: readDaily(raw.daily),
    days: [...new Set(asList(raw.days).filter(isDate))].sort().slice(-MAX_DAYS),
    ...(Object.keys(stopped).length ? { stopped } : {}),
  };
}

export function srtBookTally(state: ReadingBookState, level: number): { readonly done: number; readonly next: number | null } {
  let done = 0;
  let next: number | null = null;
  for (let number = 1; number <= SRT_BOOK_PIECES; number += 1) {
    if (state.pieces[srtBookId(level, number)]) done += 1;
    else if (next === null) next = number;
  }
  return { done, next };
}

/** The number of pieces read, counting each piece once. */
export function srtPiecesRead(state: ReadingBookState): number {
  return Object.keys(state.pieces).length;
}

/** First-sight pieces needed before their average says anything about a level. */
const DEMONSTRATED_PIECES = 5;

/**
 * The highest level whose recent first-sight pieces in mixed keys (5 or more) average SRT_SECURE_SCORE or better, or 0.
 * `state.level` is only the level the reader picked, so it is not evidence of progress.
 */
export function srtDemonstratedLevel(state: ReadingBookState): number {
  for (let level = 8; level >= 1; level -= 1) {
    const scores = state.recent[`${level}`] ?? [];
    if (scores.length >= DEMONSTRATED_PIECES && scores.reduce((sum, score) => sum + score, 0) / scores.length >= SRT_SECURE_SCORE) return level;
  }
  return 0;
}

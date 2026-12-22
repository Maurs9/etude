/*
 * The answers a review question by ear offers. A review session offers what the learner has met (items no longer new),
 * the right answer and the answers it is classically mistaken for, topped up to a small minimum so a guess is never easy.
 * A targeted Practice drill, a placement and a contrast drill keep their own fixed sets; the callers decide which applies.
 * Pure: no browser, storage or randomness of its own.
 */

/** Interval sizes (semitones) each interval is classically mistaken for by ear. */
export const INTERVAL_CONFUSIONS: Readonly<Record<number, readonly number[]>> = {
  1: [2], 2: [1], 3: [4], 4: [3], 5: [7], 6: [5, 7], 7: [5], 8: [9], 9: [8], 10: [11], 11: [10], 12: [7],
};
const INTERVAL_SEMIS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/**
 * Interval answers (semitones 1–12, ascending) for a review question on `answerSemi`: the answer, every known interval,
 * the answer's confusion partners, then the intervals nearest the answer (the smaller on a tie) until `min` are offered.
 */
export function intervalEarOptions(answerSemi: number, knownSemis: readonly number[], min = 4): number[] {
  const chosen = new Set<number>([answerSemi]);
  for (const s of knownSemis) if (INTERVAL_SEMIS.includes(s)) chosen.add(s);
  for (const s of INTERVAL_CONFUSIONS[answerSemi] ?? []) chosen.add(s);
  const nearest = INTERVAL_SEMIS.slice().sort((a, b) => Math.abs(a - answerSemi) - Math.abs(b - answerSemi) || a - b);
  for (const s of nearest) {
    if (chosen.size >= min) break;
    chosen.add(s);
  }
  return [...chosen].sort((a, b) => a - b);
}

/**
 * Answers for a chord, scale or progression review question: the answer first, then known items in the order given,
 * then items of `pool` in the order given until `min` are offered; never more than `max`. Each answer appears once.
 * The caller keeps its own display order (shuffling, or the order of its full list).
 */
export function knownEarOptions<T>(answer: T, known: readonly T[], pool: readonly T[], min: number, max: number): T[] {
  const out: T[] = [answer];
  for (const k of known) {
    if (out.length >= max) break;
    if (!out.includes(k)) out.push(k);
  }
  for (const p of pool) {
    if (out.length >= Math.min(min, max)) break;
    if (!out.includes(p)) out.push(p);
  }
  return out;
}

/** How an interval by ear is presented: as in IntervalStyle (views.ts), 'key' heard as a degree after a cadence. */
export type EarIntervalStyle = 'both' | 'melodic' | 'harmonic' | 'key';
export interface EarIntervalPresentation { style: EarIntervalStyle; dir: 'asc' | 'desc'; }

/**
 * The presentation of an interval question in a review session, by the item's box: box 2 (just recognised) as always,
 * both ways ascending; box 3–4 both ways or in a key, either direction; box 5+ also harmonic (which has no direction).
 * `allowKey` false leaves 'key' out (answering on the keys does not support it). `random` returns [0, 1).
 */
export function reviewIntervalPresentation(box: number, random: () => number, allowKey = true): EarIntervalPresentation {
  if (box < 3) return { style: 'both', dir: 'asc' };
  const styles: EarIntervalStyle[] = (box >= 5 ? ['both', 'harmonic', 'key'] as const : ['both', 'key'] as const)
    .filter((s) => allowKey || s !== 'key');
  const style = styles[Math.min(styles.length - 1, Math.floor(random() * styles.length))];
  if (style === 'harmonic') return { style, dir: 'asc' };
  return { style, dir: random() < 0.5 ? 'asc' : 'desc' };
}

/** Degrees (semitones above the tonic) that belong to only one mode: ♭3, ♭6, ♭7 to minor; 3, 6 and 7 to major. */
const MINOR_DEGREES = [3, 8, 10];
const MAJOR_DEGREES = [4, 9, 11];

/**
 * Whether a degree question is set in a minor key. A degree of one mode only is heard in that mode, where it has its
 * usual pull; the shared degrees (2, 4, 5, 8) and the chromatic ones (♭2, ♯4) take either, so the cadence alone does not
 * give the answer away.
 */
export function earDegreeInMinor(semi: number, random: () => number): boolean {
  if (MINOR_DEGREES.includes(semi)) return true;
  return !MAJOR_DEGREES.includes(semi) && random() < 0.5;
}

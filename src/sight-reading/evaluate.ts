import type { SightReadingExpected } from './model.js';
import { pitchKey as pitchKeyOf, samePitch as samePitchOf } from '../core/pitch-match.js';

export type SightReadingPerformed = {
  readonly id: string;
  readonly midi: number;
  readonly onMs: number;
  readonly offMs?: number | null;
};
export type SightReadingClassification = 'good' | 'near' | 'lateOrEarly' | 'missed';
export type SightReadingEvaluation = {
  readonly status: 'ok' | 'invalid';
  readonly scoringVersion: 1;
  readonly N: number;
  readonly TP: number;
  readonly FP: number;
  readonly FN: number;
  readonly G: number;
  readonly Q: number;
  readonly lateOrEarlyCount: number;
  readonly restViolations: number;
  readonly pitchPrecision: number | null;
  readonly pitchRecall: number | null;
  readonly pitchF1: number | null;
  readonly rhythmAcc: number | null;
  readonly score: number | null;
  readonly stars: number;
  readonly perfect: boolean;
  /** Chords played with their notes further apart than the chord window (left out when there are none); each costs rhythm credit. */
  readonly spreadChords?: number;
  readonly meanOffsetMs: number | null;
  readonly meanAbsoluteOffsetMs: number | null;
  readonly noteResults: readonly {
    readonly expectedId: string;
    readonly classification: SightReadingClassification;
    readonly matchedInputId: string | null;
    readonly errorMs: number | null;
  }[];
  readonly extraInputs: readonly SightReadingPerformed[];
};
export type SightReadingEvaluateConfig = {
  readonly windowMs?: number;
  readonly chordWindowMs?: number;
  readonly restWindows?: readonly { readonly startMs: number; readonly endMs: number }[];
  readonly anyOctave?: boolean;
  /** Length of a beat. A slow beat widens the timing limits a little; a fast one never narrows them. */
  readonly beatMs?: number;
};

/** The timing limits at a moderate or fast tempo: on time, then half credit. */
const GOOD_MS = 100;
const NEAR_MS = 180;
/** On time is up to 15 % of a slow beat, never past 135 ms. */
const GOOD_BEAT_SHARE = 0.15;
const GOOD_MAX_MS = 135;
/** The best rhythm score for playing that is steady but consistently late or early: just under the 85 that opens the next level. */
export const SRT_STEADY_MAX = 84;
/** The rhythm score left at the longest delay that is still recognised as one steady offset. */
const STEADY_MIN = 40;
/** The longest such delay. Past it, or past 60 % of a beat, notes a beat apart could be taken for one another. */
const STEADY_SHIFT_MAX_MS = 500;
const STEADY_SHIFT_BEAT_SHARE = 0.6;
/** Fewer expected notes than this say nothing about steadiness. */
const STEADY_MIN_NOTES = 4;

type Pair = { readonly expected: SightReadingExpected; readonly input: SightReadingPerformed; readonly error: number };
type Path = { readonly pairs: readonly Pair[]; readonly cost: number };

function associationWindow(
  note: SightReadingExpected,
  expected: readonly SightReadingExpected[],
  windowMs: number,
  anyOctave = false,
): number {
  const isSamePitch = (a: number, b: number) => samePitchOf(a, b, anyOctave);
  const samePitch = expected
    .filter((candidate) => isSamePitch(candidate.midi, note.midi))
    .sort((a, b) => a.onMs - b.onMs || a.id.localeCompare(b.id));
  const index = samePitch.findIndex((candidate) => candidate.id === note.id);
  const neighbors = [samePitch[index - 1], samePitch[index + 1]]
    .filter((candidate): candidate is SightReadingExpected => !!candidate)
    .filter((candidate) => Math.abs(candidate.onMs - note.onMs) > 0.001);
  return neighbors.length === 0
    ? windowMs
    : Math.min(windowMs, 0.45 * Math.min(...neighbors.map((neighbor) => Math.abs(neighbor.onMs - note.onMs))));
}

function buildAssociationWindows(
  expected: readonly SightReadingExpected[],
  windowMs: number,
  anyOctave = false,
): ReadonlyMap<string, number> {
  return new Map(expected.map((note) => [note.id, associationWindow(note, expected, windowMs, anyOctave)]));
}

function compareTie(a: Path, b: Path): number {
  const length = Math.min(a.pairs.length, b.pairs.length);
  for (let index = 0; index < length; index += 1) {
    const left = a.pairs[index];
    const right = b.pairs[index];
    if (left.expected.onMs !== right.expected.onMs) return left.expected.onMs - right.expected.onMs;
    if (left.input.onMs !== right.input.onMs) return left.input.onMs - right.input.onMs;
    const expectedId = left.expected.id.localeCompare(right.expected.id);
    if (expectedId !== 0) return expectedId;
    const inputId = left.input.id.localeCompare(right.input.id);
    if (inputId !== 0) return inputId;
  }
  return a.pairs.length - b.pairs.length;
}

function better(a: Path, b: Path | null): boolean {
  if (!b) return true;
  if (a.pairs.length !== b.pairs.length) return a.pairs.length > b.pairs.length;
  if (a.cost !== b.cost) return a.cost < b.cost;
  return compareTie(a, b) < 0;
}

function matchPitch(
  expected: readonly SightReadingExpected[],
  inputs: readonly SightReadingPerformed[],
  associationWindows: ReadonlyMap<string, number>,
  windowMs: number,
): Pair[] {
  const dp: Array<Array<Path | null>> = Array.from({ length: expected.length + 1 }, () => Array<Path | null>(inputs.length + 1).fill(null));
  for (let i = 0; i <= expected.length; i += 1) dp[i][0] = { pairs: [], cost: 0 };
  for (let j = 0; j <= inputs.length; j += 1) dp[0][j] = { pairs: [], cost: 0 };
  for (let i = 1; i <= expected.length; i += 1) {
    for (let j = 1; j <= inputs.length; j += 1) {
      const skipExpected = dp[i - 1][j];
      const skipInput = dp[i][j - 1];
      let best = skipExpected && skipInput && better(skipExpected, skipInput) ? skipExpected : skipInput;
      const error = inputs[j - 1].onMs - expected[i - 1].onMs;
      if (Math.abs(error) <= (associationWindows.get(expected[i - 1].id) ?? windowMs)) {
        const previous = dp[i - 1][j - 1] ?? { pairs: [], cost: 0 };
        const pair: Pair = { expected: expected[i - 1], input: inputs[j - 1], error };
        const candidate: Path = {
          pairs: [...previous.pairs, pair],
          cost: previous.cost + Math.abs(error),
        };
        if (better(candidate, best)) best = candidate;
      }
      dp[i][j] = best;
    }
  }
  return dp[expected.length][inputs.length]?.pairs.slice() ?? [];
}

function rematchChord(
  chordPairs: readonly Pair[],
  inputsByPitch: ReadonlyMap<number, readonly SightReadingPerformed[]>,
  claimedOnsets: ReadonlyMap<string, number>,
  associationWindows: ReadonlyMap<string, number>,
  options: { readonly windowMs: number; readonly chordWindowMs: number; readonly anyOctave: boolean },
): readonly Pair[] {
  const onMs = chordPairs[0].expected.onMs;
  const ownInputs = new Set(chordPairs.map((pair) => pair.input.id));
  const expectedByPitch = new Map<number, SightReadingExpected[]>();
  for (const { expected } of chordPairs) {
    const key = pitchKeyOf(expected.midi, options.anyOctave);
    expectedByPitch.set(key, [...(expectedByPitch.get(key) ?? []), expected]);
  }

  const groups: { notes: SightReadingExpected[]; inputs: SightReadingPerformed[] }[] = [];
  const starts = new Set<number>();
  for (const [pitch, notes] of expectedByPitch) {
    const windowMs = Math.max(...notes.map((note) => associationWindows.get(note.id) ?? options.windowMs));
    const inputs: SightReadingPerformed[] = [];
    // Keep replacements between neighboring matches so the pitch alignment stays ordered.
    for (const input of inputsByPitch.get(pitch) ?? []) {
      const error = input.onMs - onMs;
      if (error > windowMs) break;
      const ownerOnset = claimedOnsets.get(input.id);
      if (ownerOnset !== undefined && ownerOnset < onMs) {
        inputs.length = 0;
        continue;
      }
      if (ownerOnset !== undefined && ownerOnset > onMs) break;
      // The other hand's note at the same onset keeps its input.
      if (ownerOnset !== undefined && !ownInputs.has(input.id)) continue;
      if (error >= -windowMs) inputs.push(input);
    }
    if (inputs.length < notes.length) return [];
    groups.push({ notes, inputs });
    for (const input of inputs) starts.add(input.onMs);
  }

  // A valid chord fits a window starting at its earliest input. Within each window,
  // pitches can be matched independently without enumerating their combinations.
  let best: Path | null = null;
  for (const start of starts) {
    const pairs: Pair[] = [];
    for (const { notes, inputs } of groups) {
      const inWindow = inputs.filter((input) => input.onMs >= start && input.onMs - start <= options.chordWindowMs);
      const matches = matchPitch(notes, inWindow, associationWindows, options.windowMs);
      if (matches.length < notes.length) break;
      pairs.push(...matches);
    }
    if (pairs.length < chordPairs.length) continue;
    const candidate = { pairs, cost: pairs.reduce((cost, pair) => cost + Math.abs(pair.error), 0) };
    if (better(candidate, best)) best = candidate;
  }
  return best?.pairs ?? [];
}

function overlapsNeighborWindow(
  input: SightReadingPerformed,
  rest: { readonly startMs: number; readonly endMs: number },
  expected: readonly SightReadingExpected[],
  associationWindows: ReadonlyMap<string, number>,
): boolean {
  const sorted = [...expected].sort((a, b) => a.onMs - b.onMs || a.id.localeCompare(b.id));
  const previous = sorted.filter((note) => note.onMs <= rest.startMs);
  const next = sorted.filter((note) => note.onMs >= rest.endMs);
  const previousOnset = previous.at(-1)?.onMs;
  const nextOnset = next[0]?.onMs;
  return sorted
    .filter((note) => note.onMs === previousOnset || note.onMs === nextOnset)
    .some((note) => Math.abs(input.onMs - note.onMs) <= (associationWindows.get(note.id) ?? 0));
}

function emptyResult(): SightReadingEvaluation {
  return {
    status: 'invalid', scoringVersion: 1, N: 0, TP: 0, FP: 0, FN: 0, G: 0, Q: 0,
    lateOrEarlyCount: 0, restViolations: 0, pitchPrecision: null, pitchRecall: null,
    pitchF1: null, rhythmAcc: null, score: null, stars: 0, perfect: false,
    meanOffsetMs: null, meanAbsoluteOffsetMs: null, noteResults: [], extraInputs: [],
  };
}

function effectiveWindowMs(configuredWindowMs: number | undefined): number {
  const windowMs = configuredWindowMs ?? 250;
  if (!Number.isFinite(windowMs) || windowMs < 0) {
    throw new RangeError('windowMs must be a finite, non-negative number');
  }
  return Math.min(250, windowMs);
}

function effectiveChordWindowMs(configuredWindowMs: number | undefined): number {
  const windowMs = configuredWindowMs ?? 60;
  if (!Number.isFinite(windowMs) || windowMs < 0) {
    throw new RangeError('chordWindowMs must be a finite, non-negative number');
  }
  return Math.min(250, windowMs);
}

export function timingLimits(beatMs: number | undefined): { readonly good: number; readonly near: number } {
  if (beatMs === undefined || !Number.isFinite(beatMs)) return { good: GOOD_MS, near: NEAR_MS };
  const good = Math.min(GOOD_MAX_MS, Math.max(GOOD_MS, beatMs * GOOD_BEAT_SHARE));
  return { good, near: good * NEAR_MS / GOOD_MS };
}

/** The rhythm score a steady offset can still reach: the usual limit inside the matching window, then less with the delay. */
function steadyLimit(offsetMs: number, windowMs: number): number {
  const beyond = Math.abs(offsetMs) - windowMs;
  if (beyond <= 0) return SRT_STEADY_MAX;
  return Math.max(STEADY_MIN, SRT_STEADY_MAX - (SRT_STEADY_MAX - STEADY_MIN) * beyond / Math.max(1, STEADY_SHIFT_MAX_MS - windowMs));
}

function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b), middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

/**
 * The one offset most notes share when they fall outside the matching window (an uncalibrated wireless delay, say), or
 * null. Each played note votes for its distance to every expected note of its pitch; the fullest 80 ms span wins.
 */
function steadyShift(
  expected: readonly SightReadingExpected[],
  performed: readonly SightReadingPerformed[],
  maxShiftMs: number,
  anyOctave: boolean,
): number | null {
  const votes: { readonly error: number; readonly id: string }[] = [];
  for (const input of performed) for (const note of expected) {
    const error = input.onMs - note.onMs;
    if (Math.abs(error) <= maxShiftMs && samePitchOf(input.midi, note.midi, anyOctave)) votes.push({ error, id: note.id });
  }
  votes.sort((a, b) => a.error - b.error);
  let best: number[] = [], bestNotes = 0;
  for (let from = 0, to = 0; from < votes.length; from += 1) {
    while (to < votes.length && votes[to].error - votes[from].error <= 80) to += 1;
    const span = votes.slice(from, to), notes = new Set(span.map((vote) => vote.id)).size;
    const errors = span.map((vote) => vote.error);
    if (notes > bestNotes || (notes === bestNotes && Math.abs(median(errors)) < Math.abs(median(best)))) {
      best = errors;
      bestNotes = notes;
    }
  }
  return bestNotes >= SRT_TENDENCY_MIN_MATCHED * expected.length ? median(best) : null;
}

export function srtEvaluate(
  expected: readonly SightReadingExpected[],
  performed: readonly SightReadingPerformed[],
  config: SightReadingEvaluateConfig = {},
): SightReadingEvaluation {
  const plain = evaluateShifted(expected, performed, config, 0);
  const beatMs = config.beatMs;
  if (beatMs === undefined || !Number.isFinite(beatMs) || expected.length < STEADY_MIN_NOTES || plain.TP >= SRT_TENDENCY_MIN_MATCHED * expected.length)
    return plain;
  // Most notes went unmatched. When they are the right notes, all late (or early) by the same amount, say that instead.
  const shift = steadyShift(expected, performed, Math.min(STEADY_SHIFT_MAX_MS, beatMs * STEADY_SHIFT_BEAT_SHARE), !!config.anyOctave);
  if (shift === null) return plain;
  const shifted = evaluateShifted(expected, performed, config, shift);
  return shifted.TP >= SRT_TENDENCY_MIN_MATCHED * expected.length ? shifted : plain;
}

function evaluateShifted(
  expected: readonly SightReadingExpected[],
  played: readonly SightReadingPerformed[],
  config: SightReadingEvaluateConfig,
  shiftMs: number,
): SightReadingEvaluation {
  const performed = shiftMs === 0 ? played : played.map((input) => ({ ...input, onMs: input.onMs - shiftMs }));
  const baseWindow = effectiveWindowMs(config.windowMs);
  const chordWindow = effectiveChordWindowMs(config.chordWindowMs);
  if (expected.length === 0) return emptyResult();
  const anyOctave = !!config.anyOctave;
  const pitchKey = (midi: number) => pitchKeyOf(midi, anyOctave);
  const byMidi = new Map<number, SightReadingExpected[]>();
  const inputByMidi = new Map<number, SightReadingPerformed[]>();
  for (const note of expected) {
    const key = pitchKey(note.midi);
    byMidi.set(key, [...(byMidi.get(key) ?? []), note]);
  }
  for (const input of performed) {
    const key = pitchKey(input.midi);
    inputByMidi.set(key, [...(inputByMidi.get(key) ?? []), input]);
  }
  const associationWindows = buildAssociationWindows(expected, baseWindow, anyOctave);
  const independentPairs: Pair[] = [];
  for (const [midi, notes] of byMidi) {
    const sorted = [...notes].sort((a, b) => a.onMs - b.onMs);
    const inputs = (inputByMidi.get(midi) ?? []).sort((a, b) => a.onMs - b.onMs);
    independentPairs.push(...matchPitch(sorted, inputs, associationWindows, baseWindow));
  }
  // A chord must be struck together, but only within one hand: the two hands of the same beat are judged
  // independently by their own timing error.
  const pairsByChord = new Map<string, Pair[]>();
  for (const pair of independentPairs) {
    const chordKey = `${pair.expected.hand}:${pair.expected.onMs}`;
    pairsByChord.set(chordKey, [...(pairsByChord.get(chordKey) ?? []), pair]);
  }
  const claimedOnsets = new Map(independentPairs.map((pair) => [pair.input.id, pair.expected.onMs]));
  const matchedPairs = new Set(independentPairs);
  // Rhythm credit kept by the notes of a spread chord: all of it at the window, none at twice the window.
  const spreadCredit = new Map<string, number>();
  let spreadChords = 0;
  for (const chordPairs of pairsByChord.values()) {
    if (chordPairs.length < 2) continue;
    const inputTimes = chordPairs.map((pair) => pair.input.onMs);
    const spread = Math.max(...inputTimes) - Math.min(...inputTimes);
    if (spread <= chordWindow) continue;
    const recovered = rematchChord(chordPairs, inputByMidi, claimedOnsets, associationWindows, {
      windowMs: baseWindow,
      chordWindowMs: chordWindow,
      anyOctave,
    });
    if (recovered.length === 0) {
      spreadChords += 1;
      const credit = chordWindow > 0 ? Math.max(0, 1 - (spread - chordWindow) / chordWindow) : 0;
      for (const pair of chordPairs) spreadCredit.set(pair.expected.id, credit);
      continue;
    }
    for (const pair of chordPairs) {
      claimedOnsets.delete(pair.input.id);
      matchedPairs.delete(pair);
    }
    for (const pair of recovered) {
      claimedOnsets.set(pair.input.id, pair.expected.onMs);
      matchedPairs.add(pair);
    }
  }
  const pairs = [...matchedPairs];
  const matchedExpected = new Map(pairs.map((pair) => [pair.expected.id, pair]));
  const limits = timingLimits(config.beatMs);
  const classify = (error: number): Exclude<SightReadingClassification, 'missed'> => {
    const absolute = Math.abs(error);
    return absolute <= limits.good ? 'good' : absolute <= limits.near ? 'near' : 'lateOrEarly';
  };
  const noteResults = expected.map((note) => {
    const pair = matchedExpected.get(note.id);
    if (!pair) return { expectedId: note.id, classification: 'missed' as const, matchedInputId: null, errorMs: null };
    const errorMs = pair.error + shiftMs;
    return { expectedId: note.id, classification: classify(errorMs), matchedInputId: pair.input.id, errorMs };
  });
  const extras = performed.filter((input) => !claimedOnsets.has(input.id));
  const TP = pairs.length;
  const FN = expected.length - TP;
  const FP = extras.length;
  const G = noteResults.filter((note) => note.classification === 'good').length;
  const Q = noteResults.filter((note) => note.classification === 'near').length;
  const lateOrEarlyCount = noteResults.filter((note) => note.classification === 'lateOrEarly').length;
  const offsets = pairs.map((pair) => pair.error + shiftMs);
  const restViolations = extras.filter((input) =>
    (config.restWindows ?? []).some((rest) =>
      input.onMs > rest.startMs &&
      input.onMs < rest.endMs &&
      !overlapsNeighborWindow(input, rest, expected, associationWindows),
    ),
  ).length;
  const pitchPrecision = TP + FP === 0 ? 0 : TP / (TP + FP);
  const pitchRecall = TP / expected.length;
  const pitchF1 = 100 * (2 * TP) / (2 * TP + FP + FN);
  // The share of the rhythm kept when every onset is judged `shift` ms away from where it was written.
  const rhythmFor = (shift: number) => 100 * pairs.reduce((sum, pair) => {
    const classification = classify(pair.error + shiftMs - shift);
    const credit = classification === 'good' ? 1 : classification === 'near' ? 0.5 : 0;
    return sum + credit * (spreadCredit.get(pair.expected.id) ?? 1);
  }, 0) / expected.length;
  // Steady playing that sits behind or ahead of the beat keeps most of its rhythm score, but never the third star.
  const steady = expected.length >= STEADY_MIN_NOTES && TP >= SRT_TENDENCY_MIN_MATCHED * expected.length
    ? Math.min(steadyLimit(median(offsets), baseWindow), rhythmFor(median(offsets)))
    : 0;
  const rhythmAcc = Math.max(rhythmFor(0), steady);
  const score = Math.min(pitchF1, rhythmAcc);
  const stars = score >= 95 && FP === 0 && restViolations === 0 ? 3 : score >= 80 ? 2 : score >= 60 ? 1 : 0;
  return {
    status: 'ok', scoringVersion: 1, N: expected.length, TP, FP, FN, G, Q, lateOrEarlyCount,
    restViolations, pitchPrecision, pitchRecall, pitchF1, rhythmAcc, score, stars,
    perfect: G === expected.length && FN === 0 && FP === 0 && spreadChords === 0,
    ...(spreadChords > 0 ? { spreadChords } : {}),
    meanOffsetMs: offsets.length ? offsets.reduce((sum, value) => sum + value, 0) / offsets.length : null,
    meanAbsoluteOffsetMs: offsets.length ? offsets.reduce((sum, value) => sum + Math.abs(value), 0) / offsets.length : null,
    noteResults, extraInputs: shiftMs === 0 ? extras : extras.map((input) => ({ ...input, onMs: input.onMs + shiftMs })),
  };
}

/** The share of expected notes that must be matched before a steady offset is worth pointing out. */
export const SRT_TENDENCY_MIN_MATCHED = 0.8;
/** The mean offset, in ms, beyond which notes count as consistently late or early. */
export const SRT_TENDENCY_MS = 100;

export type SightReadingTimingTendency = { readonly direction: 'late' | 'early'; readonly ms: number };

/**
 * Whether an attempt was played consistently late or early: at least 80 % of the expected notes matched and a mean
 * offset beyond ±100 ms. `ms` is that offset, rounded to 10 ms. Null otherwise (also for no evaluation).
 */
export function srtTimingTendency(
  evaluation: Pick<SightReadingEvaluation, 'N' | 'TP' | 'meanOffsetMs'> | null | undefined,
): SightReadingTimingTendency | null {
  if (!evaluation || evaluation.N <= 0 || evaluation.meanOffsetMs === null) return null;
  if (evaluation.TP < SRT_TENDENCY_MIN_MATCHED * evaluation.N) return null;
  const offset = Math.abs(evaluation.meanOffsetMs);
  if (offset <= SRT_TENDENCY_MS) return null;
  return { direction: evaluation.meanOffsetMs > 0 ? 'late' : 'early', ms: Math.round(offset / 10) * 10 };
}

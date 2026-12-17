/**
 * The form of a piece as a student meets it: how many of its written bars are exact repeats of an earlier bar, and which
 * passages come back. Pure: it reads the notes and bars the analysis already has, and nothing is stored.
 *
 * A bar's content is its notes (pitch, onset in the bar, duration) and the hand or staff that plays each one. Only exact repeats
 * count: a transposed or varied bar is a different bar.
 */

export interface FormNote {
  midi: number;
  start: number;
  end: number;
  hand?: string | null;
  staff?: number;
}

export interface FormMeasure {
  number: string;
  start: number;
  end: number;
}

/** A run of written bars, by index into the measure list (inclusive) and by printed number. */
export interface FormSpan {
  start: number;
  end: number;
  from: string;
  to: string;
}

export interface FormPassage {
  /** How many bars the passage spans. */
  bars: number;
  first: FormSpan;
  /** Every later occurrence, in order. */
  repeats: FormSpan[];
}

export interface ScoreForm {
  writtenBars: number;
  distinctBars: number;
  /** Repeated passages of at least two bars, longest first (then earliest). */
  passages: FormPassage[];
}

const EPS = 1e-6;
const round = (x: number) => Math.round(x * 1000) / 1000;

/** One string per bar that is equal for two bars exactly when they hold the same notes, in the same hands, at the same times. */
export function formBarSignatures(notes: readonly FormNote[], measures: readonly FormMeasure[]): string[] {
  const buckets = measures.map(() => [] as string[]);
  const sorted = [...notes].sort((a, b) => a.start - b.start);
  let m = 0;
  for (const n of sorted) {
    while (m < measures.length - 1 && n.start >= measures[m].end - EPS) m++;
    const bar = measures[m];
    if (!bar || n.start < bar.start - EPS || n.start >= bar.end - EPS) continue;
    const who = n.hand ?? (n.staff != null ? 's' + n.staff : '');
    buckets[m].push([round(n.start - bar.start), round(n.end - n.start), n.midi, who].join(':'));
  }
  return buckets.map((b, i) => (b.length ? round(measures[i].end - measures[i].start) + '|' + b.sort().join(',') : ''));
}

/**
 * Count written and distinct bars, and find repeated passages: reading left to right, the longest run of at least two bars that
 * repeats an earlier run (which ends before it starts) is taken, the earliest such source preferred, and reading continues after
 * it. A run neither starts nor ends on an empty bar. Later occurrences of the same source are gathered into one passage.
 */
export function scoreForm(notes: readonly FormNote[], measures: readonly FormMeasure[]): ScoreForm {
  const sig = formBarSignatures(notes, measures);
  const n = sig.length;
  const span = (start: number, end: number): FormSpan => ({ start, end, from: measures[start].number, to: measures[end].number });
  const found = new Map<string, FormPassage>();
  for (let i = 1; i < n; ) {
    let bestLen = 0;
    let bestJ = -1;
    if (sig[i]) {
      for (let j = 0; j + 1 < i; j++) {
        if (sig[j] !== sig[i]) continue;
        let k = 0;
        while (i + k < n && j + k < i && sig[j + k] === sig[i + k]) k++;
        while (k > 0 && !sig[i + k - 1]) k--;
        if (k > bestLen) {
          bestLen = k;
          bestJ = j;
        }
      }
    }
    if (bestLen >= 2) {
      const id = bestJ + ':' + bestLen;
      const passage = found.get(id) ?? { bars: bestLen, first: span(bestJ, bestJ + bestLen - 1), repeats: [] };
      passage.repeats.push(span(i, i + bestLen - 1));
      found.set(id, passage);
      i += bestLen;
    } else {
      i++;
    }
  }
  const passages = [...found.values()].sort((a, b) => b.bars - a.bars || a.first.start - b.first.start);
  return { writtenBars: n, distinctBars: new Set(sig).size, passages };
}

/* ---------- Where to start practising ---------- */

/** One short tip per group of difficulty drivers. */
export type StartTip = 'shifts' | 'leaps' | 'hands' | 'slow';

export interface StartHereInput {
  /** One-based written measure positions of the hardest window (`DifficultyWindow.writtenMeasures`). */
  peakMeasures: readonly number[];
  /** Start beat of each written measure, by position − 1, on the same beat scale as `measures`. */
  measureStarts: readonly number[];
  /** Per difficulty axis: its stars and its strongest drivers, strongest first. */
  axes: readonly { stars: number; drivers: readonly string[] }[];
  /** The piece's overall stars, if rated. */
  stars: number | null;
}

export interface StartHere {
  /** Written bars to loop, by index into `measures` (inclusive), and their printed numbers. */
  bars: FormSpan;
  /** Practice speed in percent, one of the given steps. */
  speed: number;
  tip: StartTip;
  /** The driver the tip answers, when there is one. */
  driver: string | null;
}

const TIP_OF_DRIVER: Readonly<Record<string, StartTip>> = {
  position_shifts: 'shifts',
  large_leaps: 'leaps',
  polyrhythm: 'hands',
  hand_independence: 'hands',
  split_attention: 'hands',
};

function measureIndexAt(measures: readonly FormMeasure[], beat: number): number {
  let lo = 0;
  let hi = measures.length - 1;
  let idx = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (measures[mid].start <= beat + EPS) {
      idx = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return idx;
}

/**
 * "Start here": the hardest bars of a difficulty estimate as a loop, a practice speed and one tip. The bars are the peak window's
 * written bars; when that window runs across a repeat jump, the longest run of consecutive bars is kept. The speed is the
 * largest step at or under 60% (four stars and up), 70% (from two and a half) or 80%. The tip answers the strongest driver of
 * the highest-rated axis: position shifts, large leaps, hand coordination, or else slow practice. Null without a peak.
 */
export function startHere(input: StartHereInput, measures: readonly FormMeasure[], speeds: readonly number[]): StartHere | null {
  if (!measures.length || !speeds.length) return null;
  const indexes = [
    ...new Set(
      input.peakMeasures
        .map((p) => input.measureStarts[p - 1])
        .filter((b): b is number => typeof b === 'number' && Number.isFinite(b))
        .map((b) => measureIndexAt(measures, b)),
    ),
  ].sort((a, b) => a - b);
  if (!indexes.length) return null;
  let best = [indexes[0], indexes[0]];
  let run = [indexes[0], indexes[0]];
  for (const i of indexes.slice(1)) {
    run = i === run[1] + 1 ? [run[0], i] : [i, i];
    if (run[1] - run[0] > best[1] - best[0]) best = run;
  }
  const target = input.stars == null ? 70 : input.stars >= 4 ? 60 : input.stars >= 2.5 ? 70 : 80;
  const sorted = [...speeds].sort((a, b) => a - b);
  const speed = sorted.filter((s) => s <= target).pop() ?? sorted[0];
  let driver: string | null = null;
  let top = -Infinity;
  for (const axis of input.axes) {
    if (axis.drivers.length && axis.stars > top) {
      top = axis.stars;
      driver = axis.drivers[0];
    }
  }
  return {
    bars: { start: best[0], end: best[1], from: measures[best[0]].number, to: measures[best[1]].number },
    speed,
    tip: (driver && TIP_OF_DRIVER[driver]) || 'slow',
    driver,
  };
}

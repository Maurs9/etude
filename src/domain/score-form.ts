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

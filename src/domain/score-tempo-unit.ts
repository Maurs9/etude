// The note value the tempo readout counts in. Playback keeps quarter notes per minute;
// only the readout follows the score: the printed metronome mark, else the meter's beat.
import type { ScoreMeasure, ScoreTempoMark } from './score-types.js';

export interface ScoreTempoUnit { /** Length of the unit in quarter notes. */ quarters: number; symbol: string; }

const NOTE_QUARTERS: Readonly<Record<string, number>> = { whole: 4, half: 2, quarter: 1, eighth: .5, '16th': .25 };
const NOTE_SYMBOLS: Readonly<Record<string, string>> = { whole: '𝅝', half: '𝅗𝅥', quarter: '♩', eighth: '♪', '16th': '𝅘𝅥𝅯' };
export const SCORE_QUARTER_UNIT: ScoreTempoUnit = { quarters: 1, symbol: NOTE_SYMBOLS.quarter };

function noteUnit(type: string, dots: number): ScoreTempoUnit | null {
  const base = NOTE_QUARTERS[type];
  if (base === undefined || !Number.isInteger(dots) || dots < 0 || dots > 2) return null;
  return { quarters: base * (2 - 2 ** -dots), symbol: NOTE_SYMBOLS[type] + '.'.repeat(dots) };
}

/** The beat of a meter: compound meters (6/8, 9/8, 12/8, 6/16, …) count dotted notes; 3/8 and simple meters count the bottom number. */
export function scoreMeterTempoUnit(measure: Pick<ScoreMeasure, 'num' | 'den'>): ScoreTempoUnit {
  const type = ({ 1: 'whole', 2: 'half', 4: 'quarter', 8: 'eighth', 16: '16th' } as Record<number, string>)[measure.den];
  if (!type) return SCORE_QUARTER_UNIT;
  const compound = measure.num > 3 && measure.num % 3 === 0 && measure.den >= 8;
  const unit = compound ? noteUnit(({ 8: 'quarter', 16: 'eighth' } as Record<number, string>)[measure.den], 1) : noteUnit(type, 0);
  return unit ?? SCORE_QUARTER_UNIT;
}

/**
 * The readout unit at `beat`: the latest printed mark at or before it (the first mark before any),
 * a quarter for a mark in a unit the readout cannot show, the meter's beat for a score without printed marks.
 */
export function scoreTempoUnitAt(beat: number, marks: readonly ScoreTempoMark[], measures: readonly Pick<ScoreMeasure, 'start' | 'num' | 'den'>[]): ScoreTempoUnit {
  if (marks.length) {
    let mark = marks[0];
    for (const m of marks) {
      if (m.beat <= beat + 1e-6) mark = m;
      else break;
    }
    return noteUnit(mark.unit, mark.dots) ?? SCORE_QUARTER_UNIT;
  }
  let measure = measures[0];
  if (!measure) return SCORE_QUARTER_UNIT;
  for (const m of measures) {
    if (m.start <= beat + 1e-6) measure = m;
    else break;
  }
  return scoreMeterTempoUnit(measure);
}

/** Quarter notes per minute counted in `unit`, rounded for display. */
export function scoreTempoValue(quarterBpm: number, unit: ScoreTempoUnit): number {
  return Math.max(1, Math.round(quarterBpm / unit.quarters));
}

/** The toolbar readout, e.g. `♪ 194 · 100%`, from quarter notes per minute and the speed percentage. */
export function scoreTempoLabel(quarterBpm: number, pct: number, unit: ScoreTempoUnit): string {
  return `${unit.symbol} ${scoreTempoValue(quarterBpm * pct / 100, unit)} · ${pct}%`;
}

import { samePitch } from '../core/pitch-match.js';

/** A written note with the small notes around it; times in seconds of score time. */
export interface DecoratedNote {
  readonly midi: number;
  readonly start: number;
  readonly finish: number;
  readonly graces: readonly number[];
  readonly ornament: boolean;
}

/** Grace notes are played just before their note, or on the beat; an ornament may move anywhere inside its note. */
const GRACE_BEFORE = 0.45, GRACE_AFTER = 0.25, GRACE_LEAD = 0.06, ORNAMENT_EDGE = 0.22;

/** The pitches a note's grace notes and ornament may add to it. An ornament uses the steps either side of its note. */
export function decorationMidis(note: Pick<DecoratedNote, 'midi' | 'graces' | 'ornament'>): number[] {
  const list = [...note.graces];
  if (note.ornament) list.push(...[-2, -1, 0, 1, 2].map((offset) => note.midi + offset).filter((midi) => midi >= 21 && midi <= 108));
  return [...new Set(list)];
}

/**
 * How far a key is from a written grace note or ornament it can belong to, or null when there is none. Such a key is
 * neither asked for nor wrong. `notes` are sorted by start; `factor` is the practice speed.
 */
export function decorationDistance(
  notes: readonly DecoratedNote[], midi: number, time: number, factor: number, anyOctave: boolean,
): number | null {
  let best: number | null = null;
  for (const note of notes) {
    if (note.start > time + GRACE_BEFORE * factor) break;
    if (!note.graces.length && !note.ornament) continue;
    if (note.start >= time - GRACE_AFTER * factor && note.graces.some((grace) => samePitch(grace, midi, anyOctave))) {
      const distance = Math.abs(time - (note.start - GRACE_LEAD * factor));
      if (best === null || distance < best) best = distance;
    }
    if (note.ornament && time >= note.start - ORNAMENT_EDGE * factor && time <= note.finish + ORNAMENT_EDGE * factor &&
        decorationMidis({ midi: note.midi, graces: [], ornament: true }).some((step) => samePitch(step, midi, anyOctave)))
      best ??= Infinity; // it may also be a written note nearby, which comes first
  }
  return best;
}

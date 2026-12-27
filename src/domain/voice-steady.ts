// A sung note is not a flat line: vibrato swings it by up to a semitone, five or six times a second. These helpers judge
// the centre of that swing, so a steady vibrato counts as one note on its pitch.

/** Longer than one swing of a slow vibrato, in milliseconds. */
const SWING_MS = 200;
/** A change larger than this, in semitones, is another note rather than vibrato. */
const LEAP = 1.5;

export interface PitchCentre {
  /** Adds a reading and returns the centre of the last readings, in semitones (MIDI, with a fraction). */
  push(ms: number, midi: number): number;
  clear(): void;
}

export function pitchCentre(): PitchCentre {
  let recent: { ms: number; midi: number }[] = [];
  const mean = (): number => recent.reduce((sum, r) => sum + r.midi, 0) / recent.length;
  return {
    push(ms, midi) {
      if (recent.length && Math.abs(midi - mean()) > LEAP) recent = [];
      recent.push({ ms, midi });
      recent = recent.filter((r) => ms - r.ms <= SWING_MS);
      return mean();
    },
    clear() {
      recent = [];
    },
  };
}

/** How far a sung pitch is from the nearest octave of a note, in cents from -600 to 600. */
export function centsFrom(targetPc: number, midi: number): number {
  return ((((midi - targetPc) % 12) + 18) % 12 - 6) * 100;
}

/** The part of a note's readings whose centre is within `limit` cents of the note. `t` is in seconds. */
export function onPitchShare(readings: readonly { t: number; cents: number }[], limit: number): number {
  if (!readings.length) return 0;
  const half = SWING_MS / 2000;
  const good = readings.filter((r) => {
    const near = readings.filter((x) => Math.abs(x.t - r.t) <= half && Math.abs(x.cents - r.cents) <= LEAP * 200);
    return Math.abs(near.reduce((sum, x) => sum + x.cents, 0) / near.length) < limit;
  });
  return good.length / readings.length;
}

/** The part of a phrase note that has to be sung: the rest leaves room for a breath, a late start or a short note. */
const MIN_SUNG = 0.3;

/** Grades one note of a sung phrase. `cents` is null for a reading without a voice, so a blip on pitch is only near. */
export function phraseNoteVerdict(readings: readonly { t: number; cents: number | null }[], limit: number): 'good' | 'near' | 'bad' {
  const sung = readings.flatMap(({ t, cents }) => cents === null ? [] : [{ t, cents }]);
  const share = onPitchShare(sung, limit);
  if (share > 0.55 && sung.length >= readings.length * MIN_SUNG) return 'good';
  return share > 0.18 ? 'near' : 'bad';
}

/** Another note starts when the voice leaves the note by more than this, in semitones, for `STEP_S` seconds. */
const LEAVE = 0.7;
const STEP_S = 0.15;
const LEAP_S = 0.06;

export interface HummedNote {
  midi: number;
  start: number;
}

/** Splits a hummed line into notes. Vibrato and a slightly drifting pitch stay one note. */
export function noteSplitter(): {
  /** Adds a reading. Returns the note being held, and `ended` when this reading shows that another one began. */
  push(t: number, midi: number): { note: HummedNote | null; ended?: HummedNote & { end: number } };
  clear(): void;
} {
  type Reading = { t: number; midi: number };
  let note: HummedNote | null = null;
  let held: Reading[] = [];
  let away: Reading[] = [];
  const mean = (list: Reading[]): number => list.reduce((sum, r) => sum + r.midi, 0) / list.length;
  return {
    push(t, midi) {
      if (!note) {
        held.push({ t, midi });
        if (held.length >= 3) note = { midi: Math.round(mean(held)), start: held[0].t };
        return { note };
      }
      const recent = held.filter((r) => t - r.t <= SWING_MS / 500);
      const centre = mean(recent.length ? recent : held), off = midi - centre;
      if (Math.abs(off) > LEAVE) {
        if (away.length && Math.sign(off) !== Math.sign(away[0].midi - centre)) {
          held.push(...away);
          away = [];
        }
        away.push({ t, midi });
        const next = Math.round(mean(away)), change = Math.abs(next - note.midi);
        if (change && t - away[0].t >= (change > LEAP ? LEAP_S : STEP_S)) {
          const ended = { ...note, end: away[0].t };
          note = { midi: next, start: away[0].t };
          held = away;
          away = [];
          return { note, ended };
        }
      } else {
        held.push(...away, { t, midi });
        away = [];
        note = { ...note, midi: Math.round(mean(held)) };
      }
      return { note };
    },
    clear() {
      note = null;
      held = [];
      away = [];
    },
  };
}

/** Puts a hummed line on a grid of `step` beats: every note keeps its own place, and none runs into the next. */
export function quantizeLine(notes: readonly { start: number; length: number }[], step: number): { start: number; length: number }[] {
  const out: { start: number; length: number }[] = [];
  for (const n of notes) {
    const prev = out.at(-1);
    const start = Math.max(Math.round(n.start / step) * step, prev ? prev.start + step : 0);
    if (prev) prev.length = Math.min(prev.length, start - prev.start);
    out.push({ start, length: Math.max(step, Math.round(n.length / step) * step) });
  }
  return out;
}

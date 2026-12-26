/*
 * Triplets in a MIDI file. MIDI keeps times, not rhythms, and a grid of halves, quarters or eighths of a beat cannot hold
 * a third of one. Each staff is read a beat at a time: a beat whose notes sit on thirds (or sixths) and not on the grid
 * is a triplet beat, and its notes are placed there.
 */
export interface TimedStaffNote { readonly start: number; readonly end: number; readonly staff: number }
/** Beat number to its number of parts, 3 or 6. */
export type TripletBeats = ReadonlyMap<number, 3 | 6>;

/** A note this close before a beat belongs to that beat. */
const EARLY = 1 / 12;
/** How far, on average, the notes of a triplet beat may sit from their places. */
const LOOSE = 0.04;
/** Beats around a clear triplet beat in which one with a single off-beat note is read the same way. */
const REACH = 2;

const beatOf = (time: number) => Math.floor(time + EARLY);

/** The triplet beats among `onsets` of one staff. `allowed` rules out beats whose meter already divides in three. */
export function tripletBeats(onsets: readonly number[], grid: number, allowed: (beat: number) => boolean): TripletBeats {
  const beats = new Map<number, number[]>();
  for (const onset of onsets) {
    const beat = beatOf(onset), list = beats.get(beat);
    if (list) list.push(onset - beat);
    else beats.set(beat, [onset - beat]);
  }
  const fine = Math.max(4, grid);
  const error = (list: readonly number[], parts: number) =>
    list.reduce((sum, at) => sum + Math.abs(at - Math.round(at * parts) / parts), 0) / list.length;
  const places = (list: readonly number[], parts: number) => new Set(list.map((at) => Math.round(at * parts)).filter((at) => at > 0 && at < parts));
  const clear = new Map<number, 3 | 6>(), single = new Map<number, number>();
  for (const [beat, list] of beats) {
    if (!allowed(beat)) continue;
    const inside = list.filter((at) => at > EARLY);
    if (!inside.length) continue;
    const fits = (parts: number) => error(inside, parts) <= LOOSE && error(inside, parts) <= 0.35 * error(inside, fine);
    if (fits(3)) {
      const thirds = places(inside, 3);
      if (thirds.size === 2) clear.set(beat, 3);
      else if (thirds.size === 1) single.set(beat, [...thirds][0]);
    } else if (fits(6) && places(inside, 6).size >= 4) clear.set(beat, 6);
  }
  // Three notes over two beats: the second falls at two thirds of the first beat, the third at one third of the next.
  for (const [beat, place] of single)
    if (place === 2 && single.get(beat + 1) === 1) { clear.set(beat, 3); clear.set(beat + 1, 3); }
  const all = new Map(clear);
  // One off-beat note alone could be swung eighths; beside a clear triplet it is one too.
  for (const beat of single.keys())
    for (let near = beat - REACH; near <= beat + REACH; near += 1) if (clear.has(near)) all.set(beat, 3);
  return all;
}

/** A note's written place in beats: on thirds or sixths in a triplet beat, on the grid elsewhere. Never empty. */
export function placeNote(note: Pick<TimedStaffNote, 'start' | 'end'>, grid: number, triplets: TripletBeats): { start: number; end: number } {
  const place = (time: number, beat: number) => {
    const parts = triplets.get(beat);
    return parts ? beat + Math.round((time - beat) * parts) / parts : Math.round(time * grid) / grid;
  };
  const start = place(note.start, beatOf(note.start));
  const end = place(note.end, Math.floor(note.end));
  const step = 1 / (triplets.get(Math.floor(start + 1e-6)) ?? grid);
  return { start, end: end > start + 1e-6 ? end : start + step };
}

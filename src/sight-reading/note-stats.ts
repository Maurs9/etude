/* How well each written note is read, for the Reading statistics and the drills' weak-spot picks (`reading.nt`).
   Drills record every answer with its time; pieces record once per note and run whether it was read right. */

/** n answers, ok of them right; ms the summed time; e the recent error rate; t the recent time. */
export interface NoteStat { n: number; ok: number; ms: number; e: number; t: number }
export type NoteStats = Record<string, NoteStat>;
export interface PieceNoteReading { readonly key: string; readonly read: boolean }

const LETTERS = 'CDEFGAB';
/** A run in which fewer notes than this were hit was given up, not misread. */
const MIN_READ_SHARE = 0.5;

/** The drills' key of a note on a grand staff ("t:F#4"), or null for a double sharp or flat, which no drill asks. */
export function pieceNoteKey(note: { readonly hand: string; readonly li: number; readonly oct: number; readonly acc: number }): string | null {
  const letter = LETTERS[note.li];
  if (!letter || Math.abs(note.acc) > 1) return null;
  return `${note.hand === 'lh' ? 'b' : 't'}:${letter}${note.acc > 0 ? '#' : note.acc < 0 ? 'b' : ''}${note.oct}`;
}

export function recordNoteAnswer(stats: NoteStats, key: string, ok: boolean, ms: number): void {
  const row = stats[key] ?? (stats[key] = { n: 0, ok: 0, ms: 0, e: 0, t: 0 });
  // Readings from pieces carry no time, so the first timed answer stands for them too.
  if (row.n && !row.ms) row.ms = ms * row.n;
  row.e = row.n ? row.e * 0.7 + (ok ? 0 : 0.3) : (ok ? 0.1 : 1);
  row.t = row.t ? Math.round(row.t * 0.7 + ms * 0.3) : ms;
  row.n += 1;
  if (ok) row.ok += 1;
  row.ms += ms;
}

/**
 * Adds one run of a piece: each different note counts once, as read only when it was read right every time.
 * Times are left as they were, because playing in tempo says nothing about how long a note takes to recognise.
 */
export function recordPieceReadings(stats: NoteStats, readings: readonly PieceNoteReading[]): void {
  if (!readings.length || readings.filter((reading) => reading.read).length < readings.length * MIN_READ_SHARE) return;
  const byKey = new Map<string, boolean>();
  for (const { key, read } of readings) byKey.set(key, (byKey.get(key) ?? true) && read);
  for (const [key, read] of byKey) {
    const row = stats[key] ?? (stats[key] = { n: 0, ok: 0, ms: 0, e: 0, t: 0 });
    row.ms += row.n ? row.ms / row.n : 0;
    row.e = row.n ? row.e * 0.7 + (read ? 0 : 0.3) : (read ? 0.1 : 1);
    row.n += 1;
    if (read) row.ok += 1;
  }
}

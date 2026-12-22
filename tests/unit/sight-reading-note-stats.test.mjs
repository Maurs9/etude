import { describe, expect, it } from 'vitest';
import { pieceNoteKey, recordNoteAnswer, recordPieceReadings } from '../../src/sight-reading/note-stats.ts';

const note = (hand, li, oct, acc = 0) => ({ hand, li, oct, acc });

describe('note statistics', () => {
  it('names a piece note as the drills do, and skips double accidentals', () => {
    expect(pieceNoteKey(note('rh', 3, 4, 1))).toBe('t:F#4');
    expect(pieceNoteKey(note('lh', 6, 2, -1))).toBe('b:Bb2');
    expect(pieceNoteKey(note('rh', 0, 5))).toBe('t:C5');
    expect(pieceNoteKey(note('rh', 3, 4, 2))).toBeNull();
  });

  it('counts each different note once a run, as read only when it was right every time', () => {
    const stats = { 't:C4': { n: 4, ok: 4, ms: 8000, e: 0, t: 2000 } };
    recordPieceReadings(stats, [
      { key: 't:C4', read: true }, { key: 't:C4', read: false }, { key: 't:D4', read: true }, { key: 't:D4', read: true },
    ]);
    expect(stats['t:C4']).toMatchObject({ n: 5, ok: 4, ms: 10000, e: 0.3, t: 2000 }); // the mean time stays 2 s
    expect(stats['t:D4']).toEqual({ n: 1, ok: 1, ms: 0, e: 0.1, t: 0 });
  });

  it('ignores an empty run and one that was mostly not played', () => {
    const stats = {};
    recordPieceReadings(stats, []);
    recordPieceReadings(stats, [{ key: 't:C4', read: true }, { key: 't:D4', read: false }, { key: 't:E4', read: false }]);
    expect(stats).toEqual({});
  });

  it('takes the first timed answer as the time of notes known only from pieces', () => {
    const stats = {};
    recordPieceReadings(stats, [{ key: 't:C4', read: true }]);
    recordNoteAnswer(stats, 't:C4', true, 1500);
    expect(stats['t:C4']).toMatchObject({ n: 2, ok: 2, ms: 3000, t: 1500 });
    recordNoteAnswer(stats, 't:C4', false, 2500);
    expect(stats['t:C4']).toMatchObject({ n: 3, ok: 2, ms: 5500, t: 1800 });
  });
});

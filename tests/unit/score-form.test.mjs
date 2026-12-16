import { describe, expect, it } from 'vitest';
import { formBarSignatures, scoreForm } from '../../src/domain/score-form.ts';

// Bars of 4 beats; each letter is a bar's content, '-' an empty bar. firstNumber names the first bar (0 for a pickup).
const BAR_CONTENT = {
  A: [[60, 0, 1], [64, 1, 2], [67, 2, 4]],
  B: [[62, 0, 2], [65, 2, 4]],
  C: [[64, 0, 4]],
  D: [[59, 0, 1], [62, 1, 2], [67, 2, 3], [65, 3, 4]],
  E: [[72, 0, 1], [71, 1, 2], [69, 2, 4]],
};
function piece(letters, { firstNumber = 1, hand = 'rh' } = {}) {
  const measures = [], notes = [];
  [...letters].forEach((ch, i) => {
    const start = i * 4;
    measures.push({ number: String(firstNumber + i), start, end: start + 4 });
    for (const [midi, a, b] of BAR_CONTENT[ch] ?? []) notes.push({ midi, start: start + a, end: start + b, hand });
  });
  return { notes, measures };
}
const summary = (f) => f.passages.map((p) => `${p.first.from}-${p.first.to}>${p.repeats.map((r) => r.from + '-' + r.to).join(',')}`);

describe('scoreForm', () => {
  it('finds nothing in a piece without repeats', () => {
    const { notes, measures } = piece('ABCDE');
    expect(scoreForm(notes, measures)).toEqual({ writtenBars: 5, distinctBars: 5, passages: [] });
  });

  it('counts a single repeated bar as one distinct bar but not as a passage', () => {
    const { notes, measures } = piece('ABAC');
    const f = scoreForm(notes, measures);
    expect(f.writtenBars).toBe(4);
    expect(f.distinctBars).toBe(3);
    expect(f.passages).toEqual([]);
  });

  it('reports a repeated phrase with the printed numbers and indexes of both occurrences', () => {
    const { notes, measures } = piece('ABCDABCE');
    const f = scoreForm(notes, measures);
    expect(f.distinctBars).toBe(5);
    expect(f.passages).toEqual([{ bars: 3, first: { start: 0, end: 2, from: '1', to: '3' }, repeats: [{ start: 4, end: 6, from: '5', to: '7' }] }]);
  });

  it('gathers every later occurrence of the same source and keeps runs from overlapping their source', () => {
    expect(summary(scoreForm(...Object.values(piece('ABABAB'))))).toEqual(['1-2>3-4,5-6']);
    expect(summary(scoreForm(...Object.values(piece('AAAA'))))).toEqual(['1-2>3-4']);
  });

  it('lists the longest passages first', () => {
    const f = scoreForm(...Object.values(piece('ABCDEABCDECDC')));
    expect(summary(f)).toEqual(['1-5>6-10', '3-4>11-12']);
    expect(f.passages.map((p) => p.bars)).toEqual([5, 2]);
  });

  it('names bars by their printed numbers when the piece starts with a pickup bar 0', () => {
    const f = scoreForm(...Object.values(piece('CABAB', { firstNumber: 0 })));
    expect(summary(f)).toEqual(['1-2>3-4']);
    expect(f.passages[0].first).toEqual({ start: 1, end: 2, from: '1', to: '2' });
  });

  it('reads a piece that is one bar repeated as one distinct bar', () => {
    const f = scoreForm(...Object.values(piece('AAAAAAAA')));
    expect(f.writtenBars).toBe(8);
    expect(f.distinctBars).toBe(1);
    // Bars 3–4 repeat 1–2, then bars 5–8 repeat 1–4; the longer passage is listed first.
    expect(summary(f)).toEqual(['1-4>5-8', '1-2>3-4']);
  });

  it('only counts exact repeats: another hand, a transposition or another rhythm is a different bar', () => {
    const { notes, measures } = piece('AB');
    const lh = piece('AB', { hand: 'lh' }).notes.map((n) => ({ ...n, start: n.start + 8, end: n.end + 8 }));
    const up = notes.map((n) => ({ ...n, midi: n.midi + 2, start: n.start + 16, end: n.end + 16 }));
    const slow = notes.map((n) => ({ ...n, start: n.start + 24, end: n.end + 24 + (n.midi === 60 ? 0.5 : 0) }));
    const all = [...notes, ...lh, ...up, ...slow];
    const bars = Array.from({ length: 8 }, (_, i) => ({ number: String(i + 1), start: i * 4, end: i * 4 + 4 }));
    const f = scoreForm(all, bars);
    expect(f.distinctBars).toBe(7);
    expect(f.passages).toEqual([]);
  });

  it('keeps empty bars out of the ends of a passage and tells bars of different lengths apart', () => {
    expect(summary(scoreForm(...Object.values(piece('AB-AB-'))))).toEqual(['1-2>4-5']);
    expect(summary(scoreForm(...Object.values(piece('--AB--'))))).toEqual([]);
    const sig = formBarSignatures([], [{ number: '1', start: 0, end: 4 }, { number: '2', start: 4, end: 7 }]);
    expect(sig).toEqual(['', '']);
    const short = formBarSignatures(
      [{ midi: 60, start: 0, end: 1, hand: 'rh' }, { midi: 60, start: 4, end: 5, hand: 'rh' }],
      [{ number: '1', start: 0, end: 4 }, { number: '2', start: 4, end: 7 }],
    );
    expect(short[0]).not.toBe(short[1]);
  });

  it('falls back to the staff when a note has no hand, and ignores notes outside the bars', () => {
    const measures = [{ number: '1', start: 0, end: 4 }, { number: '2', start: 4, end: 8 }];
    const sig = formBarSignatures(
      [{ midi: 60, start: 0, end: 1, staff: 1 }, { midi: 60, start: 4, end: 5, staff: 2 }, { midi: 61, start: 9, end: 10, staff: 1 }],
      measures,
    );
    expect(sig[0]).toContain(':s1');
    expect(sig[1]).toContain(':s2');
    expect(sig[1]).not.toContain('61');
  });
});

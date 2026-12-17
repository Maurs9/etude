import { describe, expect, it } from 'vitest';
import { createShellHelpers } from '../../src/app/shell-helpers.ts';
import {
  AN_CHORDS,
  analyzeScoreSelection,
  anCadences,
  anHarmony,
  anInv,
  anRoman,
  anSpellChordNote,
  anSpellChordRoot,
  anStrongBeat,
  lassoAppendPoint,
  lassoPolygonArea,
  pointInLasso,
} from '../../src/domain/score-harmony.ts';

const C_MAJOR = { root: 0, minor: false };
const M1 = { number: '1', start: 0, end: 4, num: 4, den: 4 };
const M2 = { number: '2', start: 4, end: 8, num: 4, den: 4 };

const note = (midi, start, end, extra = {}) => ({
  midi,
  start,
  end,
  soundEnd: extra.soundEnd ?? end,
  hand: extra.hand ?? (midi < 60 ? 'lh' : 'rh'),
  staff: extra.staff ?? (midi < 60 ? 2 : 1),
  voice: extra.voice ?? 1,
  part: 0,
  track: 0,
  vel: extra.vel ?? 80,
});

// John Lennon's "Imagine" bar 1 LH broken chord pattern:
// beats 1, 2, 3: (E3+G3) eighth, C3 eighth; beat 4: (E3+B3) eighth, C3 eighth (under damper pedal)
function imagineBar1({ withPedal = true, withMelody = true } = {}) {
  const pedEnd = withPedal ? 4 : undefined;
  const notes = [
    note(52, 0.0, 0.5, { soundEnd: withPedal ? pedEnd : 0.5 }), // E3
    note(55, 0.0, 0.5, { soundEnd: withPedal ? pedEnd : 0.5 }), // G3
    note(48, 0.5, 1.0, { soundEnd: withPedal ? pedEnd : 1.0 }), // C3
    note(52, 1.0, 1.5, { soundEnd: withPedal ? pedEnd : 1.5 }), // E3
    note(55, 1.0, 1.5, { soundEnd: withPedal ? pedEnd : 1.5 }), // G3
    note(48, 1.5, 2.0, { soundEnd: withPedal ? pedEnd : 2.0 }), // C3
    note(52, 2.0, 2.5, { soundEnd: withPedal ? pedEnd : 2.5 }), // E3
    note(55, 2.0, 2.5, { soundEnd: withPedal ? pedEnd : 2.5 }), // G3
    note(48, 2.5, 3.0, { soundEnd: withPedal ? pedEnd : 3.0 }), // C3
    note(52, 3.0, 3.5, { soundEnd: withPedal ? pedEnd : 3.5 }), // E3
    note(59, 3.0, 3.5, { soundEnd: withPedal ? pedEnd : 3.5 }), // B3 (walk-up ornament)
    note(48, 3.5, 4.0, { soundEnd: withPedal ? pedEnd : 4.0 }), // C3
  ];
  if (withMelody) {
    notes.push(note(72, 0, 2, { hand: 'rh', staff: 1 })); // C5
  }
  return notes;
}

describe('score-harmony broken chords, pedal weighting, and bass selection', () => {
  it('reads Imagine-style broken chord accompaniment as root-position C major (not Cmaj7/E)', () => {
    for (const withPedal of [false, true]) {
      const notes = imagineBar1({ withPedal, withMelody: true });
      const segs = anHarmony(notes, false, {
        measures: [M1],
        keyMap: [{ ...C_MAJOR, beat: 0 }],
      });
      expect(segs).toHaveLength(1);
      expect(segs[0].ch.root).toBe(0); // C
      expect(segs[0].ch.c.s).toBe(''); // C triad, not maj7
      expect(segs[0].bass).toBe(0); // C bass, not E
    }
  });

  it('keeps genuine first-inversion C/E when E3 is the actual sustained bass', () => {
    const notes = [
      note(52, 0, 4, { hand: 'lh', staff: 2 }), // E3 held whole bar
      note(60, 0, 4, { hand: 'rh', staff: 1 }), // C4
      note(64, 0, 4, { hand: 'rh', staff: 1 }), // E4
      note(67, 0, 4, { hand: 'rh', staff: 1 }), // G4
    ];
    const segs = anHarmony(notes, false, {
      measures: [M1],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
    });
    expect(segs).toHaveLength(1);
    expect(segs[0].ch.root).toBe(0);
    expect(segs[0].ch.c.s).toBe('');
    expect(segs[0].bass).toBe(4); // E bass (C/E)
  });

  it('keeps genuine Cmaj7 when B4 has strong duration', () => {
    const notes = [
      note(48, 0, 4, { hand: 'lh', staff: 2 }), // C3
      note(55, 0, 4, { hand: 'lh', staff: 2 }), // G3
      note(64, 0, 4, { hand: 'rh', staff: 1 }), // E4
      note(71, 0, 4, { hand: 'rh', staff: 1 }), // B4
    ];
    const segs = anHarmony(notes, false, {
      measures: [M1],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
    });
    expect(segs).toHaveLength(1);
    expect(segs[0].ch.root).toBe(0);
    expect(segs[0].ch.c.s).toBe('maj7');
  });

  it('uses MusicXML <harmony> symbols as a soft tie-breaker without overriding clear contrary notes', () => {
    // Ambiguous C4 + E4 + G4 + A4 (C6 vs Am7/C): <harmony> hint breaks the tie cleanly
    const ambiguous = [note(60, 0, 4), note(64, 0, 4), note(67, 0, 4), note(69, 0, 4)];
    const withC = anHarmony(ambiguous, false, {
      measures: [M1],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
      harmonies: [{ beat: 0, root: 0, kind: 'major', bass: null, text: 'C' }],
    });
    const withAm = anHarmony(ambiguous, false, {
      measures: [M1],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
      harmonies: [{ beat: 0, root: 9, kind: 'minor', bass: null, text: 'Am' }],
    });
    expect(withC[0].ch.root).toBe(0);
    expect(withAm[0].ch.root).toBe(9);
    expect(withAm[0].ch.c.s).toBe('m7');

    // Clear F major chord with wrong C major symbol still stays F major
    const clearF = [note(53, 0, 4), note(60, 0, 4), note(65, 0, 4), note(69, 0, 4)];
    const againstWrongHint = anHarmony(clearF, false, {
      measures: [M1],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
      harmonies: [{ beat: 0, root: 0, kind: 'major', bass: null, text: 'C' }],
    });
    expect(againstWrongHint[0].ch.root).toBe(5);
  });

  it('detects authentic cadence across G7 -> C bars', () => {
    const g7ThenC = [
      note(43, 0, 4), note(59, 0, 4), note(62, 0, 4), note(65, 0, 4), // G7 in bar 1
      note(48, 4, 8), note(60, 4, 8), note(64, 4, 8), note(67, 4, 8), // C in bar 2
    ];
    const segs = anHarmony(g7ThenC, false, {
      measures: [M1, M2],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
    });
    anCadences(segs, [{ ...C_MAJOR, beat: 0 }]);
    expect(segs).toHaveLength(2);
    expect(segs[1].cad).toBe('auth');
  });

  it('ignores null bass in anInv, labels minor secondary dominants, requires root-position tonic for authentic cadence, and detects 4-bar half cadences', () => {
    const maj = AN_CHORDS.find((c) => c.s === '');
    const dom7 = AN_CHORDS.find((c) => c.s === '7');
    expect(anInv({ ch: { c: maj, root: 5 }, bass: null })).toBe(0);

    const aMinor = { root: 9, minor: true };
    expect(anRoman(aMinor, { ch: { c: dom7, root: 7 }, bass: 55 })).toBe('V⁷/III');
    expect(anRoman(aMinor, { ch: { c: dom7, root: 0 }, bass: 48 })).toBe('V⁷/VI');
    expect(anRoman(aMinor, { ch: { c: dom7, root: 2 }, bass: 50 })).toBe('V⁷/VII');
    expect(anRoman(aMinor, { ch: { c: dom7, root: 9 }, bass: 45 })).toBe('V⁷/iv');

    const g7ThenC6 = [
      note(43, 0, 4), note(59, 0, 4), note(62, 0, 4), note(65, 0, 4),
      note(52, 4, 8), note(60, 4, 8), note(64, 4, 8), note(67, 4, 8),
    ];
    const invSegs = anHarmony(g7ThenC6, false, { measures: [M1, M2], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    anCadences(invSegs, [{ ...C_MAJOR, beat: 0 }]);
    expect(invSegs[1].cad).not.toBe('auth');

    const m3 = { number: '3', start: 8, end: 12, num: 4, den: 4 };
    const m4 = { number: '4', start: 12, end: 16, num: 4, den: 4 };
    const m5 = { number: '5', start: 16, end: 20, num: 4, den: 4 };
    const phrase = [
      note(48, 0, 4), note(60, 0, 4), note(64, 0, 4), note(67, 0, 4),
      note(41, 4, 8), note(60, 4, 8), note(65, 4, 8), note(69, 4, 8),
      note(48, 8, 12), note(60, 8, 12), note(64, 8, 12), note(67, 8, 12),
      note(43, 12, 16), note(59, 12, 16), note(62, 12, 16), note(67, 12, 16),
      note(48, 16, 20), note(60, 16, 20), note(64, 16, 20), note(67, 16, 20),
    ];
    const phraseSegs = anHarmony(phrase, false, {
      measures: [M1, M2, m3, m4, m5],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
    });
    anCadences(phraseSegs, [{ ...C_MAJOR, beat: 0 }]);
    expect(phraseSegs[3].cad).toBe('half');
  });
});

describe('analyzeScoreSelection for isolated notes, intervals, and partial chords', () => {
  const barNotes = imagineBar1({ withPedal: false, withMelody: true });
  const ctx = {
    measures: [M1],
    keyMap: [{ ...C_MAJOR, beat: 0 }],
    noteIndex: new Map(barNotes.map((n, i) => [n, i])),
  };
  const barSegs = anHarmony(barNotes, false, ctx);

  it('analyzes a single isolated note C3 with its scale degree, role, and clickable neighbors', () => {
    const c3 = barNotes[2]; // beat 0.5–1.0 in Imagine bar 1
    const sel = analyzeScoreSelection([c3], barNotes, barSegs, ctx);
    expect(sel?.kind).toBe('note');
    if (sel?.kind !== 'note') return;
    expect(sel.degreeLabel).toBe('1');
    expect(sel.diatonic).toBe(true);
    expect(sel.chordRole).toBe('root');
    // Same-beat broken chord partners should include E3 (52) and G3 (55), indexed in barNotes
    const beatMidis = sel.neighbors.sameBeat.map((nb) => nb.note.midi);
    expect(beatMidis).toContain(52);
    expect(beatMidis).toContain(55);
    expect(sel.neighbors.sameBeat.every((nb) => typeof nb.index === 'number')).toBe(true);
    // Simultaneous notes include melody C5 (72)
    expect(sel.neighbors.simultaneous.some((nb) => nb.note.midi === 72)).toBe(true);
    // Melodic previous in LH is E3/G3 before beat 0.5, next is E3/G3 at beat 1.0
    expect(sel.neighbors.prevMelodic).not.toBeNull();
    expect(sel.neighbors.nextMelodic).not.toBeNull();
    // Neighboring chord formed around C3 is C major
    expect(sel.neighbors.contextChord?.rootPc).toBe(0);
    expect(sel.neighbors.contextChord?.symbol).toBe('');
  });

  it('analyzes a two-note selection as an interval without claiming the full bar chord', () => {
    const e3 = barNotes[0];
    const g3 = barNotes[1];
    const sel = analyzeScoreSelection([e3, g3], barNotes, barSegs, ctx);
    expect(sel?.kind).toBe('interval');
    if (sel?.kind !== 'interval') return;
    expect(sel.semitones).toBe(3);
    expect(sel.simultaneous).toBe(true);
    expect(sel.degrees).toEqual(['3', '5']);
    expect(sel.neighbors.contextChord?.rootPc).toBe(0);
  });

  it('analyzes only the selected subset [E3, G3, C3] and excludes unselected B3', () => {
    const subset = [barNotes[0], barNotes[1], barNotes[2]];
    const sel = analyzeScoreSelection(subset, barNotes, barSegs, ctx);
    expect(sel?.kind).toBe('chord');
    if (sel?.kind !== 'chord') return;
    expect(sel.pitches).toEqual([48, 52, 55]);
    const labelTemplate = sel.segs[0]?.ch.c ?? sel.directChord?.template;
    expect(labelTemplate?.s).toBe(AN_CHORDS[0].s); // major triad, not maj7
  });

  it('assigns quality-aware roles for sus4, sus2, and power chords instead of labeling them chord 3rd', () => {
    const sus4Notes = [note(48, 0, 4), note(53, 0, 4), note(55, 0, 4)]; // C3, F3, G3
    const sus4Segs = anHarmony(sus4Notes, false, { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    expect(sus4Segs[0].ch.c.s).toBe('sus4');
    const fRole = analyzeScoreSelection([sus4Notes[1]], sus4Notes, sus4Segs, { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    expect(fRole?.kind === 'note' && fRole.chordRole).toBe('4th');

    const sus2Notes = [note(48, 0, 4), note(50, 0, 4), note(55, 0, 4)]; // C3, D3, G3
    const sus2Segs = anHarmony(sus2Notes, false, { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    expect(sus2Segs[0].ch.c.s).toBe('sus2');
    const dRole = analyzeScoreSelection([sus2Notes[1]], sus2Notes, sus2Segs, { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    expect(dRole?.kind === 'note' && dRole.chordRole).toBe('2nd');

    const powNotes = [note(48, 0, 4), note(55, 0, 4)]; // C3, G3 -> C5
    const powSegs = anHarmony(powNotes, false, { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    expect(powSegs[0].ch.c.s).toBe('5');
    const gRole = analyzeScoreSelection([powNotes[1]], powNotes, powSegs, { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] });
    expect(gRole?.kind === 'note' && gRole.chordRole).toBe('5th');
  });

  it('does not pull intervening non-overlapping notes into simultaneous neighbors or context chord', () => {
    const separated = [
      note(60, 0, 1), // C4 beat 1
      note(64, 1, 2), // E4 beat 2 (between C and G, does not overlap either)
      note(67, 2, 3), // G4 beat 3
    ];
    const sel = analyzeScoreSelection([separated[0], separated[2]], separated, [], {
      measures: [M1],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
    });
    expect(sel?.kind).toBe('interval');
    if (sel?.kind !== 'interval') return;
    expect(sel.neighbors.simultaneous).toEqual([]);
    expect(sel.neighbors.contextChord).toBeNull();
  });
});

describe('lasso free-shape geometry helpers', () => {
  it('filters duplicate near-zero pointer jitter via lassoAppendPoint', () => {
    const pts = [{ x: 100, y: 100 }];
    expect(lassoAppendPoint(pts, { x: 101, y: 101 }, 4)).toBe(false);
    expect(lassoAppendPoint(pts, { x: 110, y: 100 }, 4)).toBe(true);
    expect(pts).toHaveLength(2);
  });

  it('selects inside a concave diagonal lasso while rejecting bounding-box corners', () => {
    // L-shaped concave polygon inside bounding box (0..100, 0..100)
    const poly = [
      { x: 0, y: 0 },
      { x: 40, y: 0 },
      { x: 40, y: 60 },
      { x: 100, y: 60 },
      { x: 100, y: 100 },
      { x: 0, y: 100 },
    ];
    expect(lassoPolygonArea(poly)).toBeGreaterThan(16);
    expect(pointInLasso(20, 20, poly)).toBe(true);
    expect(pointInLasso(80, 80, poly)).toBe(true);
    // Inside bounding box, outside concave notch!
    expect(pointInLasso(80, 20, poly)).toBe(false);
  });

  it('supports thin 1D swipe fallback for brushing across notes without enclosing a large polygon', () => {
    const line = [
      { x: 10, y: 50 },
      { x: 110, y: 50 },
    ];
    expect(pointInLasso(60, 53, line)).toBe(true);
    expect(pointInLasso(60, 80, line)).toBe(false);
  });
});

describe('Wave 3A appoggiatura and cadential 6/4 detection', () => {
  it('classifies leap-approached and step-resolved non-chord tones as appoggiatura', () => {
    const segs = anHarmony(
      [
        note(48, 0, 4), note(52, 0, 4), note(55, 0, 4),
        note(60, 0, 1, { hand: 'rh', staff: 1 }), // C4 (chord tone)
        note(69, 1, 2, { hand: 'rh', staff: 1 }), // A4 (leaps up +9 st, steps down -2 st to G4)
        note(67, 2, 4, { hand: 'rh', staff: 1 }), // G4 (chord tone)
      ],
      false,
      { measures: [M1], keyMap: [{ ...C_MAJOR, beat: 0 }] },
    );
    expect(segs).toHaveLength(1);
    expect(segs[0].nct?.some((x) => x.note.midi === 69 && x.type === 'appoggiatura')).toBe(true);
  });

  it('detects cadential 6/4 before dominant V even after subdominant IV', () => {
    const m3 = { number: '3', start: 8, end: 12, num: 4, den: 4 };
    const m4 = { number: '4', start: 12, end: 16, num: 4, den: 4 };
    const prog = [
      note(41, 0, 4), note(60, 0, 4), note(65, 0, 4), note(69, 0, 4),   // IV (F)
      note(43, 4, 8), note(60, 4, 8), note(64, 4, 8), note(67, 4, 8),   // I6/4 (C/G)
      note(43, 8, 12), note(59, 8, 12), note(62, 8, 12), note(65, 8, 12), // V7 (G7)
      note(48, 12, 16), note(60, 12, 16), note(64, 12, 16), note(67, 12, 16), // I (C)
    ];
    const segs = anHarmony(prog, false, {
      measures: [M1, M2, m3, m4],
      keyMap: [{ ...C_MAJOR, beat: 0 }],
    });
    anCadences(segs, [{ ...C_MAJOR, beat: 0 }]);
    expect(segs).toHaveLength(4);
    expect(segs[1].cad).toBe('cad64');
    expect(segs[3].cad).toBe('auth');
  });
});

const A_MINOR = { root: 9, minor: true, fifths: 0 };
const KEY_C = [{ ...C_MAJOR, fifths: 0, beat: 0 }];
const KEY_AM = [{ ...A_MINOR, beat: 0 }];
const bars = (n, num = 4, den = 4) =>
  Array.from({ length: n }, (_, i) => ({ number: String(i + 1), start: i * num * 4 / den, end: (i + 1) * num * 4 / den, num, den }));
const block = (midis, start, end) => midis.map((m) => note(m, start, end));
const tpl = (s) => AN_CHORDS.find((c) => c.s === s);

describe('minor-key Roman numerals: diatonic III and VII are not secondary dominants', () => {
  it('reads Am–C–G–Am as i, III, VII, i', () => {
    const prog = [
      ...block([45, 57, 60, 64], 0, 4), // Am
      ...block([48, 55, 60, 64], 4, 8), // C
      ...block([43, 55, 59, 62], 8, 12), // G
      ...block([45, 57, 60, 64], 12, 16), // Am
    ];
    const segs = anHarmony(prog, false, { measures: bars(4), keyMap: KEY_AM });
    expect(segs.map((s) => anRoman(A_MINOR, s))).toEqual(['i', 'III', 'VII', 'i']);
  });

  it('keeps the triads that are not diatonic, and dominant sevenths, as secondary dominants', () => {
    const maj = tpl('');
    const dom7 = tpl('7');
    // B major in A minor (B–D♯–F♯) is V/V; A7 (A–C♯–E–G) is V⁷/iv; D major (raised third F♯) is V/VII.
    expect(anRoman(A_MINOR, { ch: { c: maj, root: 11 }, bass: 11 })).toBe('V/V');
    expect(anRoman(A_MINOR, { ch: { c: dom7, root: 9 }, bass: 9 })).toBe('V⁷/iv');
    expect(anRoman(A_MINOR, { ch: { c: maj, root: 2 }, bass: 2 })).toBe('V/VII');
    // The plain major triads on III, VI and VII are diatonic; a major tonic triad is still a Picardy I.
    expect(anRoman(A_MINOR, { ch: { c: maj, root: 0 }, bass: 0 })).toBe('III');
    expect(anRoman(A_MINOR, { ch: { c: maj, root: 5 }, bass: 5 })).toBe('VI');
    expect(anRoman(A_MINOR, { ch: { c: maj, root: 7 }, bass: 7 })).toBe('VII');
    expect(anRoman(A_MINOR, { ch: { c: maj, root: 9 }, bass: 9 })).toBe('I');
    // Major keys are unchanged: D major in C is V/V.
    expect(anRoman(C_MAJOR, { ch: { c: maj, root: 2 }, bass: 2 })).toBe('V/V');
  });

  it('reads a genuine V/V → V → i in minor', () => {
    const prog = [
      ...block([47, 59, 63, 66], 0, 4), // B major
      ...block([40, 56, 59, 64], 4, 8), // E major
      ...block([45, 57, 60, 64], 8, 12), // Am
    ];
    const segs = anHarmony(prog, false, { measures: bars(3), keyMap: KEY_AM });
    anCadences(segs, KEY_AM);
    expect(segs.map((s) => anRoman(A_MINOR, s))).toEqual(['V/V', 'V', 'i']);
    expect(segs[2].cad).toBe('auth');
  });
});

describe('final cadences: a tonic on the mid-bar strong beat, and a bare tonic', () => {
  it('finds the strong beats of a bar, counting a pickup bar from its end', () => {
    const m44 = { number: '1', start: 0, end: 4, num: 4, den: 4 };
    expect(anStrongBeat(0, m44)).toBe('down');
    expect(anStrongBeat(2, m44)).toBe('mid');
    expect(anStrongBeat(1, m44)).toBe(null);
    expect(anStrongBeat(3, m44)).toBe(null);
    const m34 = { number: '1', start: 0, end: 3, num: 3, den: 4 };
    expect(anStrongBeat(1.5, m34)).toBe(null);
    expect(anStrongBeat(0, m34)).toBe('down');
    const m68 = { number: '1', start: 0, end: 3, num: 6, den: 8 };
    expect(anStrongBeat(1.5, m68)).toBe('mid');
    // A one-beat pickup in 4/4 (beats 4 → 5) has no mid-bar beat inside it.
    const pickup = { number: '0', start: 0, end: 1, num: 4, den: 4 };
    expect(anStrongBeat(0.5, pickup)).toBe(null);
  });

  it('reports I | V–I with the tonic on beat 3 of the last bar as an authentic cadence', () => {
    const prog = [
      ...block([48, 60, 64, 67], 0, 4), // C
      ...block([43, 59, 62, 67], 4, 6), // G (beats 1–2)
      ...block([48, 60, 64, 67], 6, 8), // C (beats 3–4)
    ];
    const segs = anHarmony(prog, false, { measures: bars(2), keyMap: KEY_C });
    anCadences(segs, KEY_C);
    expect(segs.map((s) => anRoman(C_MAJOR, s))).toEqual(['I', 'V', 'I']);
    expect(segs[2].cad).toBe('auth');
  });

  it('does not report V–I landing on a weak beat in mid-phrase', () => {
    const prog = [
      ...block([48, 60, 64, 67], 0, 1), // C beat 1
      ...block([43, 59, 62, 67], 1, 3), // G beats 2–3
      ...block([48, 60, 64, 67], 3, 4), // C beat 4 (weak)
      ...block([41, 60, 65, 69], 4, 8), // F
      ...block([43, 59, 62, 67], 8, 12), // G
      ...block([48, 60, 64, 67], 12, 16), // C
    ];
    const segs = anHarmony(prog, false, { measures: bars(4), keyMap: KEY_C });
    anCadences(segs, KEY_C);
    expect(segs.map((s) => anRoman(C_MAJOR, s))).toEqual(['I', 'V', 'I', 'IV', 'V', 'I']);
    expect(segs[2].cad).toBeUndefined();
    expect(segs[5].cad).toBe('auth');
  });

  it('does not report a mid-bar V–I inside a phrase when the tonic does not hold to the bar end', () => {
    const prog = [
      ...block([43, 59, 62, 67], 0, 2), // G
      ...block([48, 60, 64, 67], 2, 3), // C on beat 3, only one beat
      ...block([41, 60, 65, 69], 3, 4), // F on beat 4
      ...block([41, 60, 65, 69], 4, 8),
      ...block([48, 60, 64, 67], 8, 12),
    ];
    const segs = anHarmony(prog, false, { measures: bars(3), keyMap: KEY_C });
    anCadences(segs, KEY_C);
    const tonic = segs.find((s) => s.start === 2);
    expect(tonic && anRoman(C_MAJOR, tonic)).toBe('I');
    expect(tonic?.cad).toBeUndefined();
  });

  it('closes V | bare tonic octave with an authentic cadence on the dominant, without a chord for the octave', () => {
    const prog = [
      ...block([48, 60, 64, 67], 0, 4), // C
      ...block([43, 59, 62, 65], 4, 8), // G7
      note(48, 8, 12), note(60, 8, 12), // C octave, no third
    ];
    const measures = bars(3);
    const segs = anHarmony(prog, false, { measures, keyMap: KEY_C });
    expect(segs).toHaveLength(2);
    anCadences(segs, KEY_C);
    // Without the notes nothing closes, as before.
    expect(segs[1].cad).toBeUndefined();
    anCadences(segs, KEY_C, { notes: prog, measures });
    expect(segs[1].cad).toBe('auth');
    expect(segs[1].cadBare).toBe(true);
    expect(segs).toHaveLength(2);
  });

  it('accepts a beginner dominant read with ^5 in the bass (Mary: G–D–E over G) before a bare tonic', () => {
    const prog = [
      ...block([48, 60, 64, 67], 0, 4), // C
      note(43, 4, 8), note(62, 4, 5), note(62, 5, 6), note(64, 6, 7), note(62, 7, 8), // G bass, D D E D
      note(48, 8, 12), note(60, 8, 12), // C octave
    ];
    const measures = bars(3);
    const segs = anHarmony(prog, false, { measures, keyMap: KEY_C });
    anCadences(segs, KEY_C, { notes: prog, measures });
    const last = segs[segs.length - 1];
    expect(last.measure.number).toBe('2');
    expect(last.cad).toBe('auth');
    expect(last.cadBare).toBe(true);
  });

  it('does not treat a bare tonic on a weak beat, or a non-tonic note, as the arrival', () => {
    const base = [...block([48, 60, 64, 67], 0, 4), ...block([43, 59, 62, 65], 4, 8)];
    const measures = bars(3);
    const weak = [...base, note(48, 9, 12), note(60, 9, 12)];
    const segsWeak = anHarmony(weak, false, { measures, keyMap: KEY_C });
    anCadences(segsWeak, KEY_C, { notes: weak, measures });
    expect(segsWeak[1].cadBare).toBeUndefined();
    const other = [...base, note(48, 8, 12), note(62, 8, 12)];
    const segsOther = anHarmony(other, false, { measures, keyMap: KEY_C });
    anCadences(segsOther, KEY_C, { notes: other, measures });
    expect(segsOther.some((s) => s.cadBare)).toBe(false);
  });
});

describe('anSpellChordNote: chord tones spelled from the chord root', () => {
  const name = (s) => ['C', 'D', 'E', 'F', 'G', 'A', 'B'][s.li] + (s.acc > 0 ? '#'.repeat(s.acc) : 'b'.repeat(-s.acc));
  const C_SHARP_MINOR = { root: 1, minor: true, fifths: 4 };

  it('spells the bass of D♯7 in first inversion as F𝄪 in C♯ minor', () => {
    const ch = { root: 3, c: tpl('7') };
    expect(name(anSpellChordNote(C_SHARP_MINOR, ch, 60 + 3))).toBe('D#');
    expect(name(anSpellChordNote(C_SHARP_MINOR, ch, 55))).toBe('F##');
    expect(name(anSpellChordNote(C_SHARP_MINOR, ch, 58))).toBe('A#');
    expect(name(anSpellChordNote(C_SHARP_MINOR, ch, 61))).toBe('C#');
    expect(anSpellChordNote(C_SHARP_MINOR, ch, 55).oct).toBe(3);
  });

  it('spells C7/B♭ and A♭/C in C major, and leaves a non-chord tone to the key', () => {
    expect(name(anSpellChordNote({ root: 0, minor: false, fifths: 0 }, { root: 0, c: tpl('7') }, 46))).toBe('Bb');
    expect(name(anSpellChordNote({ root: 0, minor: false, fifths: 0 }, { root: 8, c: tpl('') }, 48))).toBe('C');
    expect(name(anSpellChordNote({ root: 0, minor: false, fifths: 0 }, { root: 8, c: tpl('') }, 51))).toBe('Eb');
    expect(name(anSpellChordNote({ root: 0, minor: false, fifths: 0 }, { root: 8, c: tpl('') }, 50))).toBe('D');
    expect(name(anSpellChordRoot({ root: 0, minor: false, fifths: 0 }, { root: 8, c: tpl('') }))).toBe('Ab');
    // A root that belongs to the key keeps its spelling even when the chord then needs a double sharp.
    expect(name(anSpellChordRoot(C_SHARP_MINOR, { root: 3, c: tpl('7') }))).toBe('D#');
    // The diminished seventh of G♯°7 in A minor is F, not E♯.
    expect(name(anSpellChordNote(A_MINOR, { root: 8, c: tpl('°7') }, 65))).toBe('F');
  });

  it('renders through the existing name formatter in letter, German and solfège notation', () => {
    const { spelledName } = createShellHelpers({ lang: 'en', LOCALE_TAGS: {}, coaching: { register() {}, refresh() {} } });
    const bb = anSpellChordNote({ root: 0, minor: false, fifths: 0 }, { root: 0, c: tpl('7') }, 46);
    const fx = anSpellChordNote(C_SHARP_MINOR, { root: 3, c: tpl('7') }, 55);
    expect(spelledName('letter', bb.li, bb.acc)).toBe('B♭');
    expect(spelledName('german', bb.li, bb.acc)).toBe('B');
    expect(spelledName('letter', fx.li, fx.acc)).toBe('F𝄪');
    expect(spelledName('german', fx.li, fx.acc)).toBe('F𝄪');
    expect(spelledName('solfege', fx.li, fx.acc)).toBe(spelledName('solfege', 3, 0) + '𝄪');
  });
});

describe('two chords inside one bar are read as two chords', () => {
  const read = (notes) => {
    const segs = anHarmony(notes, false, { measures: bars(1), keyMap: KEY_C });
    return segs.map((s) => [s.start, s.ch.root, s.ch.c.s]);
  };

  it('reads IV then I in one bar (F–A, then C–G) as two chords, not Fadd9', () => {
    const segs = read([note(53, 0, 2), note(69, 0, 1), note(69, 1, 2), note(48, 2, 4), note(67, 2, 4)]);
    expect(segs).toEqual([[0, 5, ''], [2, 0, '5']]);
  });

  it('reads I then V in one bar (C–E, then G–D) as two chords, not Cadd9', () => {
    const segs = read([note(48, 0, 2), note(64, 0, 2), note(43, 2, 4), note(62, 2, 4)]);
    expect(segs).toEqual([[0, 0, ''], [2, 7, '5']]);
  });

  it('still reads an add9 chord held for the whole bar as add9', () => {
    expect(read([note(48, 0, 4), note(64, 0, 4), note(67, 0, 4), note(74, 0, 4)])).toEqual([[0, 0, 'add9']]);
  });

  it('still reads an Alberti-bass bar as one chord', () => {
    const alberti = [48, 55, 52, 55, 48, 55, 52, 55].map((m, i) => note(m, i * 0.5, i * 0.5 + 0.5));
    expect(read([...alberti, note(72, 0, 4)])).toEqual([[0, 0, '']]);
  });

  it('keeps one chord when the after-beat chord leaps up from the bass (a waltz oom-pah)', () => {
    const m34 = [{ number: '1', start: 0, end: 3, num: 3, den: 4 }];
    const segs = anHarmony([note(43, 0, 1), note(71, 0, 1), note(59, 1, 3), note(62, 1, 3), note(66, 1, 3)], false, { measures: m34, keyMap: [{ root: 2, minor: false, fifths: 2, beat: 0 }] });
    expect(segs.map((s) => [s.ch.root, s.ch.c.s])).toEqual([[7, 'maj7']]);
  });
});

describe('a dominant with an appoggiatura, and fifth-less minor thirds', () => {
  const G_MAJOR = { root: 7, minor: false, fifths: 1 };
  const KEY_G = [{ ...G_MAJOR, beat: 0 }];

  it('reads V with a 6–5 appoggiatura (E over G, resolving to D over B) as V, and the following I closes an authentic cadence', () => {
    const prog = [
      note(43, 0, 2), note(64, 0, 2), note(47, 2, 4), note(62, 2, 4), // G2+E4, then B2+D4 (Saints bar 7)
      ...block([48, 60, 64, 67], 4, 8), // C
    ];
    const segs = anHarmony(prog, false, { measures: bars(2), keyMap: KEY_C });
    anCadences(segs, KEY_C);
    expect(segs.map((s) => anRoman(C_MAJOR, s))).toEqual(['V', 'I']);
    expect(segs[1].cad).toBe('auth');
  });

  it('reads G–D with an E neighbour over a G bass as V, not Em7/G', () => {
    const prog = [note(43, 0, 4), note(62, 0, 1), note(62, 1, 2), note(64, 2, 3), note(62, 3, 4)]; // Mary bar 7
    const segs = anHarmony(prog, false, { measures: bars(1), keyMap: KEY_C });
    expect(segs.map((s) => [s.ch.root, s.ch.c.s])).toEqual([[7, '5']]);
  });

  it('does not read a lone third B–D in G major as Bm: it is the tonic without its root, left without a chord name', () => {
    const segs = anHarmony([note(59, 0, 4), note(62, 0, 4)], false, { measures: bars(1), keyMap: KEY_G });
    expect(segs.some((s) => s.ch.root === 11 && s.ch.c.q === 'm')).toBe(false);
    expect(segs).toEqual([]);
  });

  it('does not read a fifth-less minor third that is not diatonic (F♯–A in G major) as F♯m', () => {
    const segs = anHarmony([note(54, 0, 4), note(69, 0, 4)], false, { measures: bars(1), keyMap: KEY_G });
    expect(segs.some((s) => s.ch.root === 6 && s.ch.c.q === 'm')).toBe(false);
  });

  it('still reads complete root-position iii and vi chords, and a fifth-less vi, as iii and vi', () => {
    const prog = [...block([52, 59, 64, 67], 0, 4), ...block([45, 57, 60, 64], 4, 8)]; // Em, Am
    const segs = anHarmony(prog, false, { measures: bars(2), keyMap: KEY_C });
    expect(segs.map((s) => anRoman(C_MAJOR, s))).toEqual(['iii', 'vi']);
    const third = anHarmony([note(45, 0, 4), note(60, 0, 4)], false, { measures: bars(1), keyMap: KEY_C }); // A–C
    expect(third.map((s) => anRoman(C_MAJOR, s))).toEqual(['vi']);
  });
});

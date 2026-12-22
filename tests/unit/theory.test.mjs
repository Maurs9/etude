import { describe, expect, it } from 'vitest';
import { limitAccidental, spellDiatonicDegree, anDiatonic, anIntervalName, anKeyRank, analysisFunction, CHORD_TEMPLATES, circleKeyPitchClass, chordDegreeMap, chordInversion, chordPitches, chordToneLabels, formatChordFormula, formatScaleFormula, identifyChord, intervalOctave, keyFifths, keyFromFifths, midiToFrequency, normalizeSemitones, pitchClass, practiceTonicMidi, PROGRESSION_TEMPLATES, readingSpelling, romanFor, samePitchSet, scalePitches, scaleToneLabels, SCALE_DEFINITIONS, scorePitchXml, spellMidi, transposePitchClass } from '../../src/domain/theory.ts';
import * as theory from '../../src/domain/theory.ts';

describe('pure theory helpers', () => {
  it('preserves the selected tonic in both practice registers', () => {
    for (let key = 0; key < 12; key++) {
      expect(practiceTonicMidi(key)).toBe(60 + key);
      expect(practiceTonicMidi(key, 'near-middle-c')).toBe((key < 6 ? 60 : 48) + key);
    }
    expect(practiceTonicMidi(-1, 'near-middle-c')).toBe(59);
  });

  it('normalizes and transposes pitch classes across octaves', () => {
    expect(normalizeSemitones(-1)).toBe(11);
    expect(transposePitchClass(11, 2)).toBe(1);
    expect(intervalOctave(25)).toEqual({ octave: 2, class: 1 });
  });

  it('builds scales and deduplicated chord pitch sets', () => {
    expect(scalePitches(0, [0, 4, 7])).toEqual([0, 4, 7]);
    expect(chordPitches(11, [0, 4, 7, 12])).toEqual([3, 6, 11]);
    expect(samePitchSet([0, 12, 7], [7, 0])).toBe(true);
    expect(samePitchSet([0, 4], [0, 5])).toBe(false);
  });

  it('identifies chords without browser state', () => {
    const chords = [
      { idx: 0, symbol: 'maj', pcset: [0, 4, 7] },
      { idx: 1, symbol: 'm', pcset: [0, 3, 7] },
    ];
    const result = identifyChord([64, 67, 72], chords);
    expect(result?.chord.symbol).toBe('maj');
    expect(result?.rootPc).toBe(0);
    expect(chordInversion(0, chords[0], 64)).toBe(1);
  });

  it('keeps pitch and formula formatting browser-independent', () => {
    expect(midiToFrequency(69)).toBe(440);
    expect(pitchClass(-1)).toBe(11);
    expect(formatChordFormula([0, 4, 7, 14])).toBe('1 3 5 9');
    expect(formatScaleFormula([0, 2, 4, 7])).toBe('1 2 3 5');
  });

  it('owns key spelling, analysis helpers, and chord labels', () => {
    expect(keyFifths(7, false)).toBe(1);
    expect(keyFromFifths(1, false)).toMatchObject({ root: 7, minor: false });
    expect(spellMidi(61, -1, false)).toMatchObject({ li: 1, acc: -1 });
    expect(anIntervalName(14)).toBe('Major 2nd (+1 oct)');
    expect(chordDegreeMap([60, 64, 67], 0, [0, 4, 7]).get(64)).toBe('3');
    expect(romanFor(0, { rootPc: 7, chord: { symbol: '7', pcset: [0, 4, 7, 10] } })).toBe('V⁷');
  });

  it('spells altered degrees in context and identifies extensions in chord-tone order', () => {
    expect(spellMidi(66, -2, true)).toEqual({ li: 3, acc: 1, oct: 4 });
    const chord = symbol => CHORD_TEMPLATES.find(template => template.symbol === symbol);
    expect(chordInversion(0, chord('9'), 64)).toBe(1);
    const roman = (rootPc, symbol = 'maj') => romanFor(0, { rootPc, chord: chord(symbol) });
    expect([1, 3, 6, 8, 10].map(root => roman(root))).toEqual(['♭II', '♭III', '♯IV', '♭VI', '♭VII']);
    expect(roman(2, 'm7♭5')).toBe('iiø⁷');
    expect(roman(11, 'dim7')).toBe('vii°⁷');
  });

  it('reads chromatic chords in a minor key against natural minor, with the raised 6th as ♯vi', () => {
    const chord = symbol => CHORD_TEMPLATES.find(template => template.symbol === symbol);
    const aeolian = SCALE_DEFINITIONS['Aeolian (Natural minor)'];
    const harmonic = SCALE_DEFINITIONS['Harmonic minor'];
    const roman = (scale, rootPc, symbol) => romanFor(0, { rootPc, chord: chord(symbol) }, scale);
    const row = (scale, rootPc) => ['maj', 'm', 'dim'].map(symbol => roman(scale, rootPc, symbol));
    // Major keys keep their conventional borrowed degrees.
    expect([1, 3, 6, 8, 10].map(root => row(undefined, root))).toEqual([
      ['♭II', '♭ii', '♭ii°'], ['♭III', '♭iii', '♭iii°'], ['♯IV', '♯iv', '♯iv°'], ['♭VI', '♭vi', '♭vi°'], ['♭VII', '♭vii', '♭vii°'],
    ]);
    // Natural minor: the chromatic roots; 9 semitones above the tonic is the raised 6th, not a flat 7th.
    expect(aeolian).toEqual([0, 2, 3, 5, 7, 8, 10]);
    expect([1, 4, 6, 9, 11].map(root => row(aeolian, root))).toEqual([
      ['♭II', '♭ii', '♭ii°'], ['♯III', '♯iii', '♯iii°'], ['♯IV', '♯iv', '♯iv°'], ['♯VI', '♯vi', '♯vi°'], ['♯VII', '♯vii', '♯vii°'],
    ]);
    expect([0, 2, 3, 5, 7, 8, 10].map(root => roman(aeolian, root, 'maj'))).toEqual(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']);
    // Harmonic minor (used on the raised leading tone): vii° stays, ♭VII and ♯vi too.
    expect(harmonic).toEqual([0, 2, 3, 5, 7, 8, 11]);
    expect(roman(harmonic, 11, 'dim')).toBe('vii°');
    expect(roman(harmonic, 11, 'dim7')).toBe('vii°⁷');
    expect(row(harmonic, 10)).toEqual(['♭VII', '♭vii', '♭vii°']);
    expect(row(harmonic, 9)).toEqual(['♯VI', '♯vi', '♯vi°']);
    // In A minor, F♯ A C is ♯vi°.
    expect(romanFor(9, { rootPc: 6, chord: chord('dim') }, aeolian)).toBe('♯vi°');
    // Every key root (all 12 pitch classes) produces the same numerals in both major and minor.
    for (let keyRoot = 0; keyRoot < 12; keyRoot++) {
      const at = (scale, semi, symbol) => romanFor(keyRoot, { rootPc: (keyRoot + semi) % 12, chord: chord(symbol) }, scale);
      expect([1, 3, 6, 8, 10].map(semi => at(undefined, semi, 'maj'))).toEqual(['♭II', '♭III', '♯IV', '♭VI', '♭VII']);
      expect([1, 4, 6, 9, 11].map(semi => at(aeolian, semi, 'dim'))).toEqual(['♭ii°', '♯iii°', '♯iv°', '♯vi°', '♯vii°']);
      expect([at(harmonic, 9, 'dim'), at(harmonic, 10, 'maj'), at(harmonic, 11, 'dim')]).toEqual(['♯vi°', '♭VII', 'vii°']);
    }
  });

  it('ranks keys and provides diatonic harmony without browser dependencies', () => {
    const notes = [0, 4, 7].map((midi, index) => ({ midi: 60 + midi, start: index, end: index + 1 }));
    expect(anKeyRank(notes)[0]).toHaveProperty('root');
    expect(anDiatonic({ root: 0, minor: false, fifths: 0 })).toHaveLength(8);
  });

  it('keeps extracted exercise definitions and score helpers in the theory domain', () => {
    expect(SCALE_DEFINITIONS['Major (Ionian)']).toEqual([0, 2, 4, 5, 7, 9, 11]);
    expect(CHORD_TEMPLATES.find(chord => chord.symbol === 'maj')?.pcset).toEqual([0, 4, 7]);
    expect(PROGRESSION_TEMPLATES[0].name).toBe('I–IV–V');
    expect(circleKeyPitchClass(-1)).toBe(5);
    expect(readingSpelling(61, -1)).toMatchObject({ li: 1, acc: -1 });
    expect(analysisFunction({ root: 0, minor: false }, 7, 'V')).toBe('D');
    expect(scorePitchXml(61, -1, false)).toContain('<step>D</step><alter>-1</alter>');
    expect(spellMidi(79, 5, true)).toMatchObject({ li: 3, acc: 2 });
    expect(readingSpelling(65, 6)).toMatchObject({ li: 2, acc: 1, oct: 4 });
    expect(readingSpelling(71, -6)).toMatchObject({ li: 0, acc: -1, oct: 5 });
    expect(formatScaleFormula(SCALE_DEFINITIONS.Locrian)).toBe('1 ♭2 ♭3 4 ♭5 ♭6 ♭7');
    expect(formatScaleFormula(SCALE_DEFINITIONS.Blues)).toBe('1 ♭3 4 ♭5 5 ♭7');
    expect(formatScaleFormula(SCALE_DEFINITIONS['Whole tone'])).toBe('1 2 3 ♯4 ♯5 ♯6');
    expect(formatChordFormula([0, 3, 6, 9])).toBe('1 ♭3 ♭5 𝄫7');
    expect(anIntervalName(0)).toBe('Unison');
    expect(anIntervalName(-5)).toBe(anIntervalName(5));
  });

  it('labels chord and scale tones as degrees of their own chord or scale (wrong-answer explanations)', () => {
    const chord = symbol => CHORD_TEMPLATES.find(c => c.symbol === symbol).intervals;
    // The tones that tell a chord apart, named through the chord's intervals rather than the major scale.
    expect(chordToneLabels(chord('dim'), [6])).toEqual(['♭5']);
    expect(chordToneLabels(chord('aug'), [8])).toEqual(['♯5']);
    expect(chordToneLabels(chord('dim7'), [9])).toEqual(['𝄫7']);
    expect(chordToneLabels(chord('add9'), [2])).toEqual(['9']);
    expect(chordToneLabels(chord('m7♭5'), [3, 6, 10])).toEqual(['♭3', '♭5', '♭7']);
    expect(chordToneLabels(chord('6'), [9])).toEqual(['6']);
    expect(chordToneLabels(chord('maj'), [])).toEqual([]);
    // A pitch class that is not a chord tone keeps its plain scale degree.
    expect(chordToneLabels(chord('maj'), [6, 13])).toEqual(['♯4', '♭2']);
    // Scales: the seven-note spelling and the whole-tone spelling, as the formula shows them.
    expect(scaleToneLabels(SCALE_DEFINITIONS.Locrian, [1, 6])).toEqual(['♭2', '♭5']);
    expect(scaleToneLabels(SCALE_DEFINITIONS['Whole tone'], [6, 8, 10])).toEqual(['♯4', '♯5', '♯6']);
    expect(scaleToneLabels(SCALE_DEFINITIONS.Lydian, [6])).toEqual(['♯4']);
    expect(scaleToneLabels(SCALE_DEFINITIONS['Harmonic minor'], [8, 11])).toEqual(['♭6', '7']);
    expect(scaleToneLabels(SCALE_DEFINITIONS['Minor pentatonic'], [3, 10])).toEqual(['♭3', '♭7']);
    expect(scaleToneLabels(SCALE_DEFINITIONS['Major (Ionian)'], [6])).toEqual(['♯4']);
  });

  it('identifies Neapolitan and major-key modal mixture functions without shifting minor diatonics', () => {
    expect(analysisFunction({ root: 0, minor: false }, 1, '♭II⁶')).toBe('neap');
    expect(analysisFunction({ root: 0, minor: false }, 10, '♭VII')).toBe('mix');
    expect(analysisFunction({ root: 0, minor: false }, 8, '♭VI')).toBe('mix');
    expect(analysisFunction({ root: 0, minor: false }, 5, 'iv')).toBe('mix');
    expect(analysisFunction({ root: 0, minor: false }, 2, 'ii°')).toBe('mix');
    expect(analysisFunction({ root: 0, minor: false }, 4, '♭III')).toBe('mix');
    expect(analysisFunction({ root: 0, minor: false }, 7, 'V/IV')).toBe('sec');
    expect(analysisFunction({ root: 0, minor: true }, 2, 'ii°')).toBe('S');
    expect(analysisFunction({ root: 0, minor: true }, 8, 'VI')).toBe('T');
  });
});

describe('chord degree labels', () => {
  it('labels the 11 chord extensions 9 and 11, and sus chords 2 and 4', () => {
    const labels = (pcs) => [...chordDegreeMap(pcs.map((p) => 60 + p), 0, pcs.map((p) => p % 12)).values()];
    expect(labels([0, 7, 10, 14, 17])).toEqual(['R', '5', '7', '9', '11']);
    expect(labels([0, 2, 7])).toEqual(['R', '2', '5']);
    expect(labels([0, 5, 7])).toEqual(['R', '4', '5']);
    expect(labels([0, 4, 7, 10, 14])).toEqual(['R', '3', '5', '7', '9']);
  });
});

describe('accidental limit', () => {
  it('respells a triple sharp or flat on the next letter and keeps doubles', () => {
    // An augmented triad on B♯3 (MIDI 60): its 5th is F♯♯♯4, which is G♯4 (MIDI 68).
    const bSharp = { li: 6, oct: 3, acc: 1 };
    const fifth = spellDiatonicDegree(bSharp, 68, 5);
    expect(fifth.acc).toBe(3);
    expect(limitAccidental(fifth, 68)).toEqual({ li: 4, oct: 4, acc: 1 });
    expect(limitAccidental({ li: 1, oct: 4, acc: -3 }, 59)).toEqual({ li: 0, oct: 4, acc: -1 });
    expect(limitAccidental({ li: 3, oct: 4, acc: 2 }, 67)).toEqual({ li: 3, oct: 4, acc: 2 });
  });
});

describe('spelling in a key', () => {
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], SIGNS = { '-2': '𝄫', '-1': '♭', 0: '', 1: '♯', 2: '𝄪' };
  const name = ({ li, acc }) => LETTERS[li] + SIGNS[acc];
  const roots = (key, progression) => theory.spellProgressionRoots(key, PROGRESSION_TEMPLATES.find((p) => p.name === progression).chords).map(name);

  it('writes each chord root on the letter of its Roman numeral', () => {
    expect(roots(4, 'Pachelbel’s Canon')).toEqual(['E', 'B', 'C♯', 'G♯', 'A', 'E', 'A', 'B']);
    expect(roots(6, 'Pachelbel’s Canon').slice(0, 4)).toEqual(['F♯', 'C♯', 'D♯', 'A♯']);
    expect(roots(1, 'I–IV–V')).toEqual(['D♭', 'G♭', 'A♭']);
    expect(roots(1, 'i–♭VI–♭VII (epic)')).toEqual(['C♯', 'A', 'B']);
    expect(roots(0, '12-bar blues')).toEqual(['C', 'F', 'G', 'C']);
  });

  it('keeps every root at its pitch and within one accidental of the staff, in all keys', () => {
    for (const { chords } of PROGRESSION_TEMPLATES) for (let key = 0; key < 12; key += 1) {
      theory.spellProgressionRoots(key, chords).forEach(({ li, acc }, i) => {
        expect(((([0, 2, 4, 5, 7, 9, 11][li] + acc) % 12) + 12) % 12).toBe((key + chords[i][0]) % 12);
        expect(Math.abs(acc)).toBeLessThanOrEqual(1);
      });
    }
  });

  it('gives seven-note scales one letter per degree and leaves other complete scales alone', () => {
    const scale = (tonic, offsets) => theory.spellScaleSteps(tonic, [...offsets, 12])?.map(name).join(' ');
    expect(scale({ li: 3, acc: 1, oct: 4 }, SCALE_DEFINITIONS['Major (Ionian)'])).toBe('F♯ G♯ A♯ B C♯ D♯ E♯ F♯');
    expect(scale({ li: 4, acc: 1, oct: 4 }, SCALE_DEFINITIONS['Harmonic minor'])).toBe('G♯ A♯ B C♯ D♯ E F𝄪 G♯');
    expect(scale({ li: 0, acc: 0, oct: 4 }, SCALE_DEFINITIONS['Major pentatonic'])).toBeUndefined();
    expect(theory.spellScaleSteps({ li: 3, acc: 0, oct: 4 }, [0, 2, 4, 5]).map(name)).toEqual(['F', 'G', 'A', 'B♭']);
    expect(theory.spellScaleSteps({ li: 0, acc: 0, oct: 4 }, [0, 3])).toBeNull();
  });

  it('turns typed accidentals into music signs in every note system', () => {
    expect(['C#', 'Bb', 'B', 'Sib', 'Solb', 'Do#', 'H'].map(theory.withAccidentalSigns)).toEqual(['C♯', 'B♭', 'B', 'Si♭', 'Sol♭', 'Do♯', 'H']);
  });
});

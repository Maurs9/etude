import {
  CHORD_TEMPLATES, PROGRESSION_TEMPLATES, SCALE_DEFINITIONS, TWELVE_BAR_BLUES_ROOTS,
  formatChordFormula, formatScaleFormula, keyFifths, pitchClass, practiceTonicMidi, spellDiatonicDegree, spellMidi, transposePitchClass, type SpelledMidi,
} from './theory.js';
import { ARPEGGIO_TONICS, SCALE_FINGERINGS, techniqueKeyAllowed, techniqueSteps, type TechniqueHand, type TechniqueKind } from './technique.js';

export interface PracticeHintNote {
  readonly midi: number;
  readonly finger?: number;
}

export interface PracticeHintStep {
  readonly notes: readonly PracticeHintNote[];
  readonly seconds: number;
  readonly gap?: number;
  readonly diagramKey?: string;
}

export interface PracticeHintDiagram {
  readonly followWithoutDock?: boolean;
  readonly paint: (key?: string, sounding?: readonly PracticeHintNote[]) => void;
}

export interface ChordHintTone extends SpelledMidi {
  readonly midi: number;
  readonly degree: number;
  readonly label: string;
}

export interface ChordHint {
  readonly symbol: string;
}

export interface ScaleHint {
  readonly name: string;
  readonly cue: string;
  readonly formula?: string;
}

export interface ProgressionHint {
  readonly name: string;
  readonly cue: string;
  /** Octave-aware roots measured from the selected tonic. */
  readonly bass: readonly number[];
  readonly minor?: boolean;
  readonly referenceTonic?: boolean;
  readonly resolution?: readonly [readonly [number, number], readonly [number, number]];
}

export interface TechniqueHint {
  readonly id: string;
  readonly kind: TechniqueKind;
  readonly tonics: readonly number[];
  readonly defaultTonic: number;
  readonly namedTonics?: readonly number[];
}

export type ChordHintFamily = 'major' | 'minor' | 'dominant' | 'suspended';
export type ChordHintTier = 'triads' | 'sevenths' | 'all';
export type ScaleHintFamily = 'core' | 'modes' | 'pentatonic' | 'exotic';
export type ProgressionHintFamily = 'popular' | 'cadences' | 'jazz';
export type MelodyHintDifficulty = 'easy' | 'medium' | 'advanced';

export const CHORD_HINT_TIER_TRIADS: ReadonlySet<string> = new Set(['maj', 'm', 'dim', 'aug']);
export const CHORD_HINT_TIER_SEVENTHS: ReadonlySet<string> = new Set([
  'maj', 'm', 'dim', 'aug', 'sus2', 'sus4', '6', 'm6', 'maj7', '7', 'm7', 'mMaj7', 'm7♭5', 'dim7',
]);

export function chordHintInTier(symbol: string, tier: ChordHintTier): boolean {
  if (tier === 'triads') return CHORD_HINT_TIER_TRIADS.has(symbol);
  if (tier === 'sevenths') return CHORD_HINT_TIER_SEVENTHS.has(symbol);
  return true;
}

export const CHORD_HINT_FAMILIES: readonly { readonly id: ChordHintFamily; readonly symbols: readonly string[] }[] = [
  { id: 'major', symbols: ['maj', '6', 'maj7', 'add9', 'maj9', 'maj7♯11'] },
  { id: 'minor', symbols: ['m', 'm6', 'm7', 'mMaj7', 'm9'] },
  { id: 'dominant', symbols: ['7', '9', '11', '13', '7♯5', '7♭5', '7♭9', '7♯9'] },
  { id: 'suspended', symbols: ['sus2', 'sus4', 'dim', 'm7♭5', 'dim7', 'aug'] },
];

export const SCALE_HINT_FAMILIES: readonly { readonly id: ScaleHintFamily; readonly names: readonly string[] }[] = [
  { id: 'core', names: ['Major (Ionian)', 'Aeolian (Natural minor)', 'Harmonic minor', 'Melodic minor'] },
  { id: 'modes', names: ['Dorian', 'Phrygian', 'Lydian', 'Mixolydian', 'Locrian'] },
  { id: 'pentatonic', names: ['Major pentatonic', 'Minor pentatonic', 'Blues'] },
  { id: 'exotic', names: ['Harmonic major', 'Phrygian dominant', 'Hungarian minor', 'Whole tone', 'Diminished (W-H)', 'Diminished (H-W)', 'Chromatic'] },
];

export interface ArpeggioHint {
  readonly id: 'arpMajor' | 'arpMinor';
  readonly formula: string;
  readonly offsets: readonly number[];
}

export const ARPEGGIO_HINTS: readonly ArpeggioHint[] = [
  { id: 'arpMajor', formula: '1 3 5 8', offsets: [0, 4, 7, 12] },
  { id: 'arpMinor', formula: '1 ♭3 5 8', offsets: [0, 3, 7, 12] },
];

const ARPEGGIO_FINGERINGS: Readonly<Record<'arpMajor' | 'arpMinor', Readonly<Record<TechniqueHand, readonly string[]>>>> = {
  arpMajor: {
    rh: ['1235', '2124', '1235', '2124', '1235', '1235', '1235', '1235', '2124', '1235', '2124', '1235'],
    lh: ['5421', '2142', '5321', '2142', '5321', '5421', '5321', '5421', '2142', '5321', '3213', '5321'],
  },
  arpMinor: {
    rh: ['1235', '2124', '1235', '1235', '1235', '1235', '2124', '1235', '2124', '1235', '2312', '1235'],
    lh: ['5321', '2142', '5421', '5321', '5421', '5321', '2142', '5321', '2142', '5421', '3213', '5421'],
  },
};

export function arpeggioHintTones(kind: 'arpMajor' | 'arpMinor', tonic: number) {
  const hint = ARPEGGIO_HINTS.find(item => item.id === kind) ?? ARPEGGIO_HINTS[0];
  const tonicPc = pitchClass(tonic);
  const root = practiceTonicMidi(tonicPc, 'near-middle-c');
  const fifths = keyFifths(tonicPc, kind === 'arpMinor');
  const tonicSpell = spellMidi(root, fifths, kind === 'arpMinor');
  const degrees = [1, 3, 5, 8];
  const rh = [...ARPEGGIO_FINGERINGS[kind].rh[tonicPc]].map(Number);
  const lh = [...ARPEGGIO_FINGERINGS[kind].lh[tonicPc]].map(Number);
  return hint.offsets.map((offset, index) => {
    const midi = root + offset;
    const written = spellDiatonicDegree(tonicSpell, midi, degrees[index]);
    return { ...written, midi, tonic: index === 0 || index === 3, fingerRh: rh[index], fingerLh: lh[index] };
  });
}

export function arpeggioHintSteps(kind: 'arpMajor' | 'arpMinor', tonic: number): PracticeHintStep[] {
  const up = arpeggioHintTones(kind, tonic);
  const full = [...up, ...up.slice(0, -1).reverse()];
  return full.map((tone, i) => ({ ...block([tone.midi], 0.22, i + 1 === full.length ? 0.22 : 0.04), diagramKey: kind }));
}

export const PROGRESSION_HINT_FAMILIES: readonly { readonly id: ProgressionHintFamily; readonly names: readonly string[] }[] = [
  { id: 'popular', names: ['I–V–vi–IV (pop)', 'I–vi–IV–V (50s)', 'vi–IV–I–V', 'I–♭VII–IV (rock)', 'i–♭VI–♭VII (epic)'] },
  { id: 'cadences', names: ['I–IV–V', 'Pachelbel’s Canon', 'ii–V–I (jazz)'] },
  { id: 'jazz', names: ['ii–V–I (jazz)', 'minor ii–V–i', '12-bar blues'] },
];

const CHORD_COMPARE_DEFAULTS: Readonly<Record<string, string>> = {
  maj: 'm',
  m: 'maj',
  maj7: '7',
  '7': 'maj7',
  m7: '7',
  mMaj7: 'm7',
  '6': 'maj7',
  m6: 'm7',
  sus2: 'sus4',
  sus4: 'sus2',
  dim: 'm',
  dim7: 'm7♭5',
  'm7♭5': 'dim7',
  aug: 'maj',
  add9: 'maj9',
  maj9: '9',
  '9': '7',
  m9: 'm7',
};

const SCALE_COMPARE_DEFAULTS: Readonly<Record<string, string>> = {
  'Major (Ionian)': 'Aeolian (Natural minor)',
  'Aeolian (Natural minor)': 'Major (Ionian)',
  Dorian: 'Aeolian (Natural minor)',
  'Harmonic minor': 'Aeolian (Natural minor)',
  'Melodic minor': 'Harmonic minor',
  Lydian: 'Major (Ionian)',
  Mixolydian: 'Major (Ionian)',
  Phrygian: 'Aeolian (Natural minor)',
  Locrian: 'Phrygian',
  'Major pentatonic': 'Minor pentatonic',
  'Minor pentatonic': 'Blues',
  Blues: 'Minor pentatonic',
  'Diminished (W-H)': 'Diminished (H-W)',
  'Diminished (H-W)': 'Diminished (W-H)',
};

export function defaultCompareChord(symbol: string): string {
  return CHORD_COMPARE_DEFAULTS[symbol] ?? (symbol === 'maj' ? 'm' : 'maj');
}

export function defaultCompareScale(name: string): string {
  return SCALE_COMPARE_DEFAULTS[name] ?? (name === 'Major (Ionian)' ? 'Aeolian (Natural minor)' : 'Major (Ionian)');
}

export interface PitchClassSpelling {
  readonly midi: number;
  readonly li: number;
  readonly acc: number;
}

export function hintPitchClassDiff(
  a: readonly PitchClassSpelling[],
  b: readonly PitchClassSpelling[],
): { readonly onlyA: readonly PitchClassSpelling[]; readonly onlyB: readonly PitchClassSpelling[] } {
  const uniqueByPc = (tones: readonly PitchClassSpelling[]) => {
    const map = new Map<number, PitchClassSpelling>();
    for (const tone of tones) {
      const pc = pitchClass(tone.midi);
      if (!map.has(pc)) map.set(pc, tone);
    }
    return map;
  };
  const mapA = uniqueByPc(a);
  const mapB = uniqueByPc(b);
  const onlyA: PitchClassSpelling[] = [];
  const onlyB: PitchClassSpelling[] = [];
  for (const [pc, tone] of mapA) if (!mapB.has(pc)) onlyA.push(tone);
  for (const [pc, tone] of mapB) if (!mapA.has(pc)) onlyB.push(tone);
  return { onlyA, onlyB };
}

export const CHORD_HINTS: readonly ChordHint[] = [
  { symbol: 'maj' },
  { symbol: 'm' },
  { symbol: 'dim' },
  { symbol: 'aug' },
  { symbol: 'sus2' },
  { symbol: 'sus4' },
  { symbol: '6' },
  { symbol: 'm6' },
  { symbol: 'maj7' },
  { symbol: '7' },
  { symbol: 'm7' },
  { symbol: 'mMaj7' },
  { symbol: 'm7♭5' },
  { symbol: 'dim7' },
  { symbol: '7♯5' },
  { symbol: '7♭5' },
  { symbol: 'add9' },
  { symbol: 'maj9' },
  { symbol: '9' },
  { symbol: 'm9' },
  { symbol: '7♭9' },
  { symbol: '7♯9' },
  { symbol: 'maj7♯11' },
  { symbol: '11' },
  { symbol: '13' },
];

export const SCALE_HINTS: readonly ScaleHint[] = [
  { name: 'Major (Ionian)', cue: 'major' },
  { name: 'Dorian', cue: 'dorian' },
  { name: 'Phrygian', cue: 'phrygian' },
  { name: 'Lydian', cue: 'lydian' },
  { name: 'Mixolydian', cue: 'mixolydian' },
  { name: 'Aeolian (Natural minor)', cue: 'aeolian' },
  { name: 'Locrian', cue: 'locrian', formula: '1 ♭2 ♭3 4 ♭5 ♭6 ♭7' },
  { name: 'Harmonic minor', cue: 'harmonic_minor' },
  { name: 'Melodic minor', cue: 'melodic_minor' },
  { name: 'Harmonic major', cue: 'harmonic_major' },
  { name: 'Phrygian dominant', cue: 'phrygian_dominant' },
  { name: 'Hungarian minor', cue: 'hungarian' },
  { name: 'Major pentatonic', cue: 'major_pentatonic' },
  { name: 'Minor pentatonic', cue: 'minor_pentatonic' },
  { name: 'Blues', cue: 'blues', formula: '1 ♭3 4 ♭5 5 ♭7' },
  { name: 'Whole tone', cue: 'whole_tone', formula: '2–2–2–2–2–2' },
  { name: 'Diminished (W-H)', cue: 'diminished_wh', formula: '2–1–2–1–2–1–2–1' },
  { name: 'Diminished (H-W)', cue: 'diminished_hw', formula: '1–2–1–2–1–2–1–2' },
  { name: 'Chromatic', cue: 'chromatic', formula: '1 × 12' },
];

export const PROGRESSION_HINTS: readonly ProgressionHint[] = [
  { name: 'I–IV–V', cue: 'three', bass: [0, 5, 7] },
  { name: 'ii–V–I (jazz)', cue: 'jazz', bass: [2, -5, -12], resolution: [[59, 65], [60, 64]] },
  { name: 'minor ii–V–i', cue: 'minor_jazz', bass: [2, -5, -12], minor: true, resolution: [[59, 65], [60, 63]] },
  { name: 'I–V–vi–IV (pop)', cue: 'pop', bass: [0, -5, -3, -7], referenceTonic: true },
  { name: 'I–vi–IV–V (50s)', cue: 'fifties', bass: [0, -3, -7, -5] },
  { name: 'vi–IV–I–V', cue: 'minor_start', bass: [-3, -7, 0, -5], referenceTonic: true },
  { name: 'I–♭VII–IV (rock)', cue: 'rock', bass: [0, -2, -7] },
  { name: 'i–♭VI–♭VII (epic)', cue: 'epic', bass: [0, -4, -2], minor: true },
  { name: '12-bar blues', cue: 'blues', bass: TWELVE_BAR_BLUES_ROOTS },
  { name: 'Pachelbel’s Canon', cue: 'canon', bass: [0, -5, -3, -8, -7, -12, -7, -5] },
];

export const MELODY_HINTS = [
  { id: 'rising', difficulty: 'easy' as MelodyHintDifficulty, degrees: [1, 2, 3, 5], phrase: [[0, 1], [2, 1], [4, 1], [7, 1]] },
  { id: 'repeated', difficulty: 'easy' as MelodyHintDifficulty, degrees: [1, 1, 3, 2, 1], phrase: [[0, 0.5], [0, 0.5], [4, 1], [2, 1], [0, 1]] },
  { id: 'arpeggio', difficulty: 'medium' as MelodyHintDifficulty, degrees: [1, 3, 5, 4, 3, 1], phrase: [[0, 0.5], [4, 0.5], [7, 1], [5, 0.5], [4, 0.5], [0, 1]] },
  { id: 'falling', difficulty: 'medium' as MelodyHintDifficulty, degrees: [5, 4, 3, 2, 1], phrase: [[7, 0.5], [5, 0.5], [4, 1], [2, 1], [0, 1]] },
  { id: 'sixth', difficulty: 'advanced' as MelodyHintDifficulty, degrees: [1, 3, 6, 5, 4, 3], phrase: [[0, 0.5], [4, 0.5], [9, 1], [7, 0.5], [5, 0.5], [4, 1]] },
  { id: 'syncopated', difficulty: 'advanced' as MelodyHintDifficulty, degrees: [1, 5, 4, 6, 5, 3, 1], phrase: [[0, 0.5], [7, 1], [5, 0.5], [9, 0.5], [7, 0.5], [4, 0.5], [0, 0.5]] },
] as const;

export function melodyHintExample(hint: (typeof MELODY_HINTS)[number], tonic: number) {
  const root = practiceTonicMidi(tonic, 'near-middle-c'), fifths = keyFifths(tonic, false);
  const notes = hint.phrase.map(([offset, beats], index) => {
    const midi = root + offset;
    return { ...spellMidi(midi, fifths), midi, beats, degree: hint.degrees[index] ?? 1 };
  });
  const steps = notes.map(({ midi, beats }, index): PracticeHintStep =>
    ({ ...block([midi], 0.39 * beats, 0.04 * beats), diagramKey: String(index) }));
  return { notes, steps, fifths };
}

const allTonics = Array.from({ length: 12 }, (_, i) => i);
export const TECHNIQUE_HINTS: readonly TechniqueHint[] = [
  { id: 'major_common', kind: 'major', tonics: [0, 2, 4, 7, 9], defaultTonic: 0 },
  { id: 'major_f_b', kind: 'major', tonics: [5, 11], defaultTonic: 5, namedTonics: [5, 11] },
  { id: 'major_black', kind: 'major', tonics: [1, 3, 6, 8, 10], defaultTonic: 1 },
  { id: 'harmonic', kind: 'minor', tonics: allTonics, defaultTonic: 9 },
  { id: 'arp_major', kind: 'arpMajor', tonics: ARPEGGIO_TONICS.arpMajor, defaultTonic: 0, namedTonics: [0, 2] },
  { id: 'arp_minor', kind: 'arpMinor', tonics: ARPEGGIO_TONICS.arpMinor, defaultTonic: 9, namedTonics: [9, 0] },
];

function chordTemplate(symbol: string) {
  const chord = CHORD_TEMPLATES.find(template => template.symbol === symbol);
  if (!chord) throw new Error(`Unknown practice hint chord ${symbol}`);
  return chord;
}

function block(midis: readonly number[], seconds: number, gap = 0.07): PracticeHintStep {
  return { notes: midis.map(midi => ({ midi })), seconds, gap };
}

function spellHintChord(symbol: string, root: number, spelling: SpelledMidi): ChordHintTone[] {
  const intervals = chordTemplate(symbol).intervals;
  const formula = formatChordFormula(intervals);
  const labels = (symbol === 'dim7' ? formula.replace(/6$/, '𝄫7') : formula).split(' ');
  return intervals.map((interval, index) => {
    const label = labels[index], degree = Number(label.replace(/^\D+/u, '')), midi = root + interval;
    return { ...spellDiatonicDegree(spelling, midi, degree), label, degree, midi };
  });
}

export function chordHintInversionCount(symbol: string): number {
  return Math.min(chordTemplate(symbol).intervals.length, 4);
}

export function chordHintTones(symbol: string, tonic: number, inversion = 0): ChordHintTone[] {
  const root = practiceTonicMidi(tonic, 'near-middle-c');
  // Minor-family chords spell their root as a minor-key tonic (C♯m, not D♭m with F♭).
  const minor = /^m(?!aj)|^dim/.test(symbol);
  const tones = spellHintChord(symbol, root, spellMidi(root, keyFifths(tonic, minor), minor));
  const inv = Math.max(0, Math.min(inversion, chordHintInversionCount(symbol) - 1));
  if (!inv) return tones;
  const bassMidi = tones[inv].midi;
  const shifted = tones.map((tone, index) => {
    if (index >= inv) return tone;
    let { midi, oct } = tone;
    while (midi <= bassMidi) {
      midi += 12;
      oct += 1;
    }
    return { ...tone, midi, oct };
  });
  return shifted.sort((a, b) => a.midi - b.midi);
}

export function chordHintFormula(symbol: string): string {
  return chordHintTones(symbol, 0).map(note => note.label).join(' ');
}

export function chordSingleSteps(symbol: string, tonic: number, inversion = 0): PracticeHintStep[] {
  const notes = chordHintTones(symbol, tonic, inversion);
  const diagramKey = `${symbol}:${inversion}`;
  return [...notes.map(note => ({ notes: [note], seconds: 0.16, gap: 0.04, diagramKey })),
    { notes, seconds: 0.65, gap: 0.22, diagramKey }];
}

export function scaleHintFormula(hint: ScaleHint): string {
  return hint.formula ?? formatScaleFormula(SCALE_DEFINITIONS[hint.name]);
}

const WHITE_KEY_PCS = new Set([0, 2, 4, 5, 7, 9, 11]);
const isBlackMidi = (midi: number) => !WHITE_KEY_PCS.has(pitchClass(midi));

const STANDARD_SCALE_FINGERINGS: Readonly<Partial<Record<string, keyof typeof SCALE_FINGERINGS>>> = {
  'Major (Ionian)': 'maj',
  'Aeolian (Natural minor)': 'natural',
  'Harmonic minor': 'harmonic',
  'Melodic minor': 'melodic',
};

function solveScaleFingering(midis: readonly number[], hand: TechniqueHand): number[] {
  const n = midis.length;
  const black = midis.map(isBlackMidi);
  const allBlack = black.every(Boolean);
  const dp: number[][] = Array.from({ length: n }, () => Array(6).fill(Infinity));
  const prev: number[][] = Array.from({ length: n }, () => Array(6).fill(0));

  const noteCost = (i: number, f: number): number => {
    let cost = 0;
    if (f === 1 && black[i] && !allBlack) cost += 100;
    if (f === 5 && black[i]) cost += 80;
    if (f === 5 && (hand === 'rh' ? i < n - 1 : i > 0)) cost += 120;
    if (i === 0) {
      if (hand === 'rh') cost += black[0] ? (f === 2 ? 0 : f === 3 ? 3 : 10) : (f === 1 ? 0 : 8);
      else cost += black[0] ? (f === 3 ? 0 : f === 2 ? 2 : f === 4 ? 4 : 12) : (f === 5 ? 0 : f === 4 ? 4 : 8);
    }
    if (i === n - 1) {
      if (hand === 'rh') cost += black[n - 1] ? (f === 2 ? 0 : f === 3 ? 2 : f === 4 ? 4 : 10) : (f === 5 ? 0 : f === 4 ? 3 : f === 3 ? 5 : 7);
      else cost += black[n - 1] ? (f === 3 ? 0 : f === 2 ? 2 : f === 4 ? 4 : 10) : (f === 1 ? 0 : f === 2 ? 4 : 7);
    }
    return cost;
  };

  for (let f = 1; f <= 5; f++) dp[0][f] = noteCost(0, f);

  for (let i = 1; i < n; i++) {
    const semi = midis[i] - midis[i - 1];
    for (let fNext = 1; fNext <= 5; fNext++) {
      const base = noteCost(i, fNext);
      for (let fPrev = 1; fPrev <= 5; fPrev++) {
        if (!Number.isFinite(dp[i - 1][fPrev])) continue;
        let step = Infinity;
        if (hand === 'rh') {
          if (fNext > fPrev) {
            const df = fNext - fPrev;
            step = df === 1 ? (semi <= 3 ? 0 : 2) : df === 2 ? (semi >= 3 ? 3 : 7) : (semi >= 4 ? 6 : 15);
          } else if (fNext === 1 && fPrev >= 2 && fPrev <= 4) {
            step = (fPrev === 3 ? 4 : fPrev === 4 ? 5 : 9) + (black[i - 1] && !black[i] ? -2 : 0) + (!black[i - 1] && black[i] ? 8 : 0);
          }
        } else {
          if (fNext < fPrev) {
            const df = fPrev - fNext;
            step = df === 1 ? (semi <= 3 ? 0 : 2) : df === 2 ? (semi >= 3 ? 3 : 7) : (semi >= 4 ? 6 : 15);
          } else if (fPrev === 1 && fNext >= 2 && fNext <= 4) {
            step = (fNext === 3 ? 4 : fNext === 4 ? 5 : 9) + (!black[i - 1] && black[i] ? -2 : 0) + (black[i - 1] && !black[i] ? 8 : 0);
          }
        }
        const total = dp[i - 1][fPrev] + step + base;
        if (total < dp[i][fNext]) {
          dp[i][fNext] = total;
          prev[i][fNext] = fPrev;
        }
      }
    }
  }

  let best = 1;
  for (let f = 2; f <= 5; f++) if (dp[n - 1][f] < dp[n - 1][best]) best = f;
  const result = new Array<number>(n);
  for (let i = n - 1, f = best; i >= 0; i--) {
    result[i] = f;
    f = prev[i][f];
  }
  return result;
}

export function scaleHintFingering(name: string, tonic: number, hand: TechniqueHand): number[] {
  const tonicPc = pitchClass(tonic);
  const tableKey = STANDARD_SCALE_FINGERINGS[name];
  if (tableKey) return [...SCALE_FINGERINGS[tableKey][hand][tonicPc]].map(Number);
  const offsets = SCALE_DEFINITIONS[name];
  const root = practiceTonicMidi(tonic, 'near-middle-c');
  const midis = [...offsets, 12].map(offset => root + offset);
  if (name === 'Chromatic') {
    return midis.map((midi, index) => {
      if (isBlackMidi(midi)) return 3;
      if (hand === 'rh') return index > 0 && !isBlackMidi(midis[index - 1]) ? 2 : 1;
      return index < midis.length - 1 && !isBlackMidi(midis[index + 1]) ? 2 : 1;
    });
  }
  return solveScaleFingering(midis, hand);
}

const scaleLetterDegrees: Readonly<Partial<Record<string, readonly number[]>>> = {
  'Major pentatonic': [1, 2, 3, 5, 6],
  'Minor pentatonic': [1, 3, 4, 5, 7],
  Blues: [1, 3, 4, 5, 5, 7],
  'Whole tone': [1, 2, 3, 4, 5, 6],
};

const WHOLE_TONE_DEGREE_CANDIDATES: readonly (readonly number[])[] = [
  [1, 2, 3, 4, 5, 6],
  [1, 2, 3, 5, 6, 7],
  [1, 2, 3, 4, 5, 7],
  [1, 2, 3, 4, 6, 7],
  [1, 2, 4, 5, 6, 7],
  [1, 3, 4, 5, 6, 7],
];

const BLACK_KEY_TONIC_LETTERS: Partial<Record<number, readonly [number, number]>> = {
  1: [0, 1],
  3: [1, 2],
  6: [3, 4],
  8: [4, 5],
  10: [5, 6],
};

function tonicSpellingsForScale(root: number, defaultFifths: number): SpelledMidi[] {
  const pair = BLACK_KEY_TONIC_LETTERS[pitchClass(root)];
  if (!pair) return [spellMidi(root, defaultFifths)];
  const octave = Math.floor(root / 12) - 1;
  const sharp: SpelledMidi = { li: pair[0], oct: octave, acc: 1 };
  const flat: SpelledMidi = { li: pair[1], oct: octave, acc: -1 };
  return defaultFifths < 0 ? [flat, sharp] : [sharp, flat];
}

export function scaleHintTones(name: string, tonic: number, hand?: TechniqueHand) {
  const offsets = SCALE_DEFINITIONS[name];
  const root = practiceTonicMidi(tonic, 'near-middle-c');
  const fifths = keyFifths(tonic, false);
  const fingers = hand ? scaleHintFingering(name, tonic, hand) : null;
  const candidates = name === 'Whole tone'
    ? WHOLE_TONE_DEGREE_CANDIDATES
    : [offsets.length === 7 ? [1, 2, 3, 4, 5, 6, 7] : scaleLetterDegrees[name]];

  let bestNotes: SpelledMidi[] | null = null;
  let bestScore: readonly [number, number, number] | null = null;
  for (const tonicSpell of tonicSpellingsForScale(root, fifths)) {
    for (const pattern of candidates) {
      const notes = [...offsets, 12].map((offset, index) => {
        const midi = root + offset;
        const degree = offset === 12 ? 8 : pattern?.[index];
        return degree === undefined ? spellMidi(midi, fifths) : spellDiatonicDegree(tonicSpell, midi, degree);
      });
      const maxAcc = Math.max(...notes.map(note => Math.abs(note.acc)));
      const sumAcc = notes.reduce((acc, note) => acc + Math.abs(note.acc), 0);
      const hasSharp = notes.some(note => note.acc > 0);
      const hasFlat = notes.some(note => note.acc < 0);
      const mixed = hasSharp && hasFlat ? 1 : 0;
      const score: readonly [number, number, number] = [maxAcc, mixed, sumAcc];
      if (
        !bestScore ||
        score[0] < bestScore[0] ||
        (score[0] === bestScore[0] && (score[1] < bestScore[1] || (score[1] === bestScore[1] && score[2] < bestScore[2])))
      ) {
        bestScore = score;
        bestNotes = notes;
      }
    }
  }

  return [...offsets, 12].map((offset, index) => {
    const midi = root + offset;
    const written = bestNotes![index];
    return { ...written, midi, tonic: offset === 0 || offset === 12, ...(fingers ? { finger: fingers[index] } : {}) };
  });
}

function playScaleTones(tones: readonly PracticeHintNote[], seconds: number, diagramKey: string): PracticeHintStep[] {
  return tones.map((tone, i) => ({ ...block([tone.midi], seconds, i + 1 === tones.length ? 0.22 : 0.035), diagramKey }));
}

export function scaleSingleSteps(name: string, tonic: number, hand: TechniqueHand = 'rh'): PracticeHintStep[] {
  const shift = hand === 'lh' ? -12 : 0;
  return playScaleTones(scaleHintTones(name, tonic).map(tone => ({ ...tone, midi: tone.midi + shift })), 0.2, name);
}

export function progressionHintChords(hint: ProgressionHint, tonic: number) {
  const chords = PROGRESSION_TEMPLATES.find(template => template.name === hint.name)?.chords;
  if (!chords) throw new Error(`Unknown practice hint progression ${hint.name}`);
  const pattern = hint.name === '12-bar blues'
    ? TWELVE_BAR_BLUES_ROOTS.map(offset => [offset, '7', offset === 0 ? 'I⁷' : offset === 5 ? 'IV⁷' : 'V⁷'] as const)
    : chords;
  return pattern.map(([offset, symbol, roman]) => ({ root: transposePitchClass(tonic, offset), symbol, roman }));
}

export interface ProgressionHintVoicing {
  readonly roman: string;
  readonly symbol: string;
  readonly bass: SpelledMidi & PracticeHintNote;
  readonly upper: readonly ChordHintTone[];
}

export function progressionHintVoicings(hint: ProgressionHint, tonic: number): ProgressionHintVoicing[] {
  const minor = Boolean(hint.minor), fifths = keyFifths(tonic, minor);
  return progressionHintChords(hint, tonic).map(({ root, symbol, roman }, i) => {
    const midi = 48 + tonic + hint.bass[i];
    const bass = { ...spellMidi(midi, fifths, minor), midi };
    const upperRoot = Math.max(midi + 12, 60 + root - (root > 7 ? 12 : 0));
    const spelling = { ...bass, oct: bass.oct + (upperRoot - midi) / 12 };
    return { roman, symbol, bass, upper: spellHintChord(symbol, upperRoot, spelling) };
  });
}

export function progressionHintResolution(hint: ProgressionHint, tonic: number) {
  if (!hint.resolution) return [];
  const minor = Boolean(hint.minor);
  const root = spellMidi(60 + tonic, keyFifths(tonic, minor), minor);
  // The leading tone sits below the tonic. The fourth resolves to the third above it.
  const degrees = [[0, 4], [1, 3]];
  return hint.resolution.map((pair, step) => pair.map((note, voice) => {
    const midi = note + tonic;
    return { ...spellDiatonicDegree(root, midi, degrees[step][voice]), midi };
  }));
}

export function progressionHintSteps(hint: ProgressionHint, tonic: number, part: 'overview' | 'full' | 'bass' | 'resolution' | number = 'overview'): PracticeHintStep[] {
  if (part === 'resolution') {
    return progressionHintResolution(hint, tonic).map((notes, i) => ({ notes, seconds: 0.65, gap: 0.08, diagramKey: `resolution:${i}` }));
  }
  const voicings = progressionHintVoicings(hint, tonic);
  if (part === 'bass') {
    return voicings.map(({ bass }, i) => ({ notes: [bass], seconds: 0.42, gap: 0.06, diagramKey: String(i) }));
  }
  const chord = (i: number, seconds: number, gap = 0.07): PracticeHintStep => {
    const { bass, upper } = voicings[i];
    return { notes: [bass, ...upper], seconds, gap, diagramKey: String(i) };
  };
  if (typeof part === 'number') return [chord(part, 0.8, 0)];
  if (hint.name === '12-bar blues') {
    return voicings.flatMap(({ bass }, i) => {
      const pulse = { notes: [bass], seconds: 0.47, gap: 0.03, diagramKey: String(i) };
      return [chord(i, 0.47, 0.03), pulse, chord(i, 0.47, 0.03), pulse];
    });
  }
  const reference = hint.referenceTonic ? [block([0, 4, 7].map(offset => 60 + tonic + offset), 0.48, 0.22)] : [];
  if (part === 'full') return [...reference, ...voicings.map((_, i) => chord(i, 0.65, 0.08))];
  const bass = voicings.map(({ bass }, i) => ({ ...block([bass.midi], 0.32), diagramKey: String(i) }));
  const resolution = progressionHintResolution(hint, tonic).map(notes => ({ notes, seconds: 0.56, gap: 0.07 }));
  return [...reference, ...bass, ...voicings.map((_, i) => chord(i, 0.57)), ...resolution];
}

export function techniqueHintTonic(hint: TechniqueHint, tonic: number | null): number {
  return tonic !== null && hint.tonics.includes(tonic) && techniqueKeyAllowed(hint.kind, tonic) ? tonic : hint.defaultTonic;
}

export function techniqueHintSteps(hint: TechniqueHint, tonic: number, hand: TechniqueHand) {
  const steps = techniqueSteps({ kind: hint.kind, tonicPc: tonic, octaves: 1, hands: hand });
  const arpeggio = hint.kind === 'arpMinor' || hint.kind === 'arpMajor';
  const ascending = steps.slice(0, arpeggio ? 4 : 8).flatMap(step => step.notes);
  // For the left hand the last thumb may end the scale. Highlight a crossing inside the run instead.
  const crossing = ascending.findIndex((note, i) => i > 0 &&
    (hand === 'rh' ? i < ascending.length - 1 && note.finger === 1 : ascending[i - 1].finger === 1));
  const focusAt = hint.kind === 'minor' ? 5 : arpeggio ? 0 : Math.max(0, crossing - 1);
  const fragment = ascending.slice(focusAt, focusAt + 2);
  const run = steps.flatMap(step => step.notes);
  const preview = (notes: readonly PracticeHintNote[], start: number, seconds: number, lastGap: number) =>
    notes.map((note, i): PracticeHintStep =>
      ({ notes: [note], seconds, gap: i === notes.length - 1 ? lastGap : 0.04, diagramKey: String(start + i) }));
  const fragmentSteps = preview(fragment, focusAt, 0.36, 0.3);
  return {
    ascending, fragment, run,
    steps: [...preview(fragment, focusAt, 0.33, 0.2), ...preview(fragment, focusAt, 0.33, 0.23), ...preview(run, 0, 0.21, 0)],
    fragmentSteps: [...fragmentSteps, ...fragmentSteps],
    runSteps: preview(run, 0, 0.22, 0),
  };
}

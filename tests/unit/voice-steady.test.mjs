import { describe, expect, it } from 'vitest';
import { centsFrom, noteSplitter, onPitchShare, phraseNoteVerdict, pitchCentre, quantizeLine } from '../../src/domain/voice-steady.ts';
import { detectVoicePitch } from '../../src/domain/voice-pitch.ts';

const FRAME = 0.034;
/** Readings of a held note with vibrato of `depth` semitones. */
const vibrato = (midi, depth, seconds, from = 0, rate = 5.5) => Array.from({ length: Math.floor(seconds / FRAME) }, (_, i) =>
  ({ t: from + i * FRAME, midi: midi + depth * Math.sin(2 * Math.PI * rate * i * FRAME) }));

/** The notes a hummed line gives, as [midi, start, end]. */
function hum(readings) {
  const split = noteSplitter(), out = [];
  let last = null;
  for (const r of readings) {
    const { note, ended } = split.push(r.t, r.midi);
    if (ended) out.push([ended.midi, ended.start, ended.end]);
    last = note;
  }
  if (last) out.push([last.midi, last.start, readings.at(-1).t]);
  return out;
}

describe('sung pitch', () => {
  it('finds the note under a wide vibrato, and still tells a flat voice from a true one', () => {
    for (const [offset, good] of [[0, true], [-0.6, false]]) {
      const centre = pitchCentre();
      const cents = vibrato(69 + offset, 0.8, 1.5).map((r) => centsFrom(9, centre.push(r.t * 1000, r.midi)));
      expect(cents.slice(7).every((c) => Math.abs(c) < 42)).toBe(good);
    }
  });
  it('measures from the nearest octave', () => {
    expect(centsFrom(0, 59.9)).toBeCloseTo(-10);
    expect(centsFrom(11, 60)).toBeCloseTo(100);
    expect(centsFrom(9, 57.3)).toBeCloseTo(30);
  });
  it('grades a phrase note by the centre of its vibrato', () => {
    const cents = (offset) => vibrato(0, 0.9, 1).map((r) => ({ t: r.t, cents: r.midi * 100 + offset }));
    expect(onPitchShare(cents(0), 42)).toBeGreaterThan(0.75);
    expect(onPitchShare(cents(100), 42)).toBeLessThan(0.18);
    expect(onPitchShare([], 42)).toBe(0);
  });
  it('counts the silence inside a phrase note, so a short blip on pitch is not a sung note', () => {
    const note = (sung, cents = 0) => Array.from({ length: 60 }, (_, i) => ({ t: i * FRAME, cents: i < sung ? cents : null }));
    expect(phraseNoteVerdict(note(60), 42)).toBe('good');
    expect(phraseNoteVerdict(note(30), 42)).toBe('good');      // a breath, or a late start
    expect(phraseNoteVerdict(note(3), 42)).toBe('near');
    expect(phraseNoteVerdict(note(60, 100), 42)).toBe('bad');
    expect(phraseNoteVerdict(note(0), 42)).toBe('bad');
    expect(phraseNoteVerdict([], 42)).toBe('bad');
  });
  it('reads the newest sound in the microphone buffer', () => {
    const buf = Float32Array.from({ length: 4096 }, (_, i) => 0.4 * Math.sin(2 * Math.PI * (i < 2600 ? 220 : 330) * i / 48000));
    expect(detectVoicePitch(buf, 48000)).toBeCloseTo(330, -1);
  });
});

describe('hum to notes', () => {
  it('keeps a note with vibrato, or one sung between two keys, whole', () => {
    expect(hum(vibrato(64, 0.9, 2)).map((n) => n[0])).toEqual([64]);
    expect(hum(vibrato(64.45, 0.2, 2))).toHaveLength(1);
  });
  it('splits steps and quick leaps where they were sung', () => {
    const step = hum([...vibrato(60, 0.3, 0.6), ...vibrato(61, 0.3, 0.6, 0.6)]);
    expect(step.map((n) => n[0])).toEqual([60, 61]);
    expect(step[1][1]).toBeCloseTo(0.6, 1);
    expect(hum([...vibrato(60, 0, 0.13), ...vibrato(64, 0, 0.13, 0.13), ...vibrato(67, 0, 0.13, 0.26)]).map((n) => n[0])).toEqual([60, 64, 67]);
  });
  it('still splits a pitch change after a frame stall longer than the vibrato window', () => {
    const notes = hum([...vibrato(60, 0, 0.2, 0), ...vibrato(64, 0, 0.2, 0.8)]);
    expect(notes.map((n) => n[0])).toEqual([60, 64]);
    expect(notes[1][1]).toBeCloseTo(0.8, 2);
  });
  it('gives every note its own place on the grid', () => {
    const line = quantizeLine([{ start: 0, length: 0.3 }, { start: 0.2, length: 0.3 }, { start: 0.6, length: 1.4 }, { start: 1.6, length: 0.5 }], 0.5);
    expect(line.map((n) => n.start)).toEqual([0, 0.5, 1, 1.5]);
    for (let i = 1; i < line.length; i++) expect(line[i - 1].start + line[i - 1].length).toBeLessThanOrEqual(line[i].start);
  });
});

import { describe, expect, it } from 'vitest';
import { scoreMidiToXml } from '../../src/domain/score-midi.ts';
import { placeNote, tripletBeats } from '../../src/domain/score-triplets.ts';

const note = (midi, start, end, hand = 'rh') => ({ midi, start, end, vel: 64, channel: 0, track: 0, hand });
const engrave = (notes, meta = [], opt = {}) => scoreMidiToXml({ notes, meta }, 'T', { grid: 4, keys: [], ...opt }, 'Piano');
const written = (xml) => [...xml.matchAll(/<note[ >].*?<\/note>/g)].map(([n]) =>
  n.match(/<type>(.*?)</)[1] + (n.includes('<dot/>') ? '.' : '') + (n.includes('<rest/>') ? ' rest' : '') +
  (n.includes('<time-modification>') ? '/' + n.match(/<actual-notes>(\d)/)[1] : ''));
/** Every measure's voices must fill it exactly. */
const fills = ({ xml, measures }) => [...xml.matchAll(/<measure .*?<\/measure>/g)].every(([m], i) => {
  const div = Number(xml.match(/<divisions>(\d+)/)[1]), voices = new Map();
  for (const [n] of m.matchAll(/<note[ >].*?<\/note>/g)) {
    if (n.includes('<chord/>')) continue;
    const v = n.match(/<voice>(\d+)/)[1];
    voices.set(v, (voices.get(v) ?? 0) + Number(n.match(/<duration>(\d+)/)[1]));
  }
  return [...voices.values()].every((d) => d === (measures[i].end - measures[i].start) * div);
});

describe('triplets in MIDI files', () => {
  it('writes eighth-note triplets with their brackets', () => {
    const notes = Array.from({ length: 12 }, (_, i) => note(60 + i % 5, i / 3, i / 3 + 0.3));
    const result = engrave(notes);
    expect(written(result.xml)).toEqual(Array(12).fill('eighth/3'));
    expect(result.xml.match(/<tuplet type="start"\/>/g)).toHaveLength(4);
    expect(result.xml.match(/<tuplet type="stop"\/>/g)).toHaveLength(4);
    expect(result.placed[1].start).toBeCloseTo(1 / 3);
    expect(fills(result)).toBe(true);
  });

  it('keeps them through the small timing errors of a performance, beside a straight left hand', () => {
    const wobble = [0.01, -0.015, 0.02, -0.01, 0.015, -0.02];
    const notes = Array.from({ length: 6 }, (_, i) => note(72 + i, Math.max(0, i / 3 + wobble[i]), i / 3 + 0.32));
    for (const at of [0, 0.5, 1, 1.5]) notes.push(note(48, at, at + 0.5, 'lh'));
    const result = engrave(notes);
    expect(written(result.xml).filter((n) => n === 'eighth/3')).toHaveLength(6);
    expect(written(result.xml).filter((n) => n === 'eighth')).toHaveLength(4);
    expect(fills(result)).toBe(true);
  });

  it('writes three notes over two beats, sextuplets and a held note leaving a triplet', () => {
    const three = engrave([0, 2 / 3, 4 / 3].map((at) => note(60, at, at + 2 / 3)));
    expect(written(three.xml).slice(0, 4)).toEqual(['quarter/3', 'eighth/3', 'eighth/3', 'quarter/3']);
    expect(fills(three)).toBe(true);
    const six = engrave(Array.from({ length: 6 }, (_, i) => note(60 + i, i / 6, (i + 1) / 6)));
    expect(written(six.xml).slice(0, 6)).toEqual(Array(6).fill('16th/6'));
    expect(fills(six)).toBe(true);
    const held = engrave([note(60, 0, 1 / 3), note(62, 1 / 3, 2 / 3), note(64, 2 / 3, 3)]);
    expect(written(held.xml)).toEqual(['eighth/3', 'eighth/3', 'eighth/3', 'half', 'quarter rest']);
    expect(fills(held)).toBe(true);
  });

  it('leaves straight, dotted, swung and compound rhythms alone', () => {
    const all = () => true;
    expect(tripletBeats([0, 0.25, 0.5, 0.75], 4, all).size).toBe(0);
    expect(tripletBeats([0, 0.75, 1, 1.5], 4, all).size).toBe(0);
    expect(tripletBeats([0, 2 / 3, 1, 5 / 3, 2, 8 / 3], 4, all).size).toBe(0);
    expect(tripletBeats([0, 0.375, 0.5, 0.875], 8, all).size).toBe(0);
    const compound = engrave([0, 0.5, 1, 1.5, 2, 2.5].map((at) => note(60, at, at + 0.5)), [{ type: 'time', beat: 0, num: 6, den: 8 }]);
    expect(compound.xml).not.toContain('time-modification');
    expect(placeNote({ start: 0.26, end: 0.27 }, 4, new Map())).toEqual({ start: 0.25, end: 0.5 });
  });
});

describe('barlines and tempo marks from MIDI files', () => {
  const quarters = Array.from({ length: 12 }, (_, i) => note(60 + i % 5, i, i + 1));
  const bars = (r) => r.measures.map((m) => [m.start, m.end]);

  it('does not cut a bar at a key signature or a repeated time signature', () => {
    const time = (beat, num = 4) => ({ type: 'time', beat, num, den: 4 });
    const plain = [[0, 4], [4, 8], [8, 12]];
    expect(bars(engrave(quarters, [], { keys: [{ beat: 0, fifths: 0, minor: false }, { beat: 2, fifths: 0, minor: false }] }))).toEqual(plain);
    const changed = engrave(quarters, [], { keys: [{ beat: 0, fifths: 0, minor: false }, { beat: 2, fifths: 2, minor: false }] });
    expect(bars(changed)).toEqual(plain);
    expect(changed.xml.split('<measure ')[2]).toContain('<fifths>2</fifths>');
    expect(bars(engrave(quarters, [time(0), time(2)]))).toEqual(plain);
    expect(bars(engrave(quarters, [time(0), time(4, 3)]))).toEqual([[0, 4], [4, 7], [7, 10], [10, 13]]);
  });

  it('prints few marks for a recorded rubato and keeps every tempo for playback', () => {
    const meta = Array.from({ length: 24 }, (_, i) => ({ type: 'tempo', beat: i / 2, bpm: i < 12 ? 100 - i % 3 : 60 + i % 3 }));
    const result = engrave(quarters, meta);
    expect(result.tempos).toHaveLength(24);
    expect(result.xml.match(/<sound tempo=/g)).toHaveLength(24);
    expect(result.xml.match(/<metronome>/g)).toHaveLength(2);
    expect(engrave(quarters, [{ type: 'tempo', beat: 0, bpm: 100 }, { type: 'tempo', beat: 4, bpm: 104 }]).xml.match(/<metronome>/g)).toHaveLength(2);
  });
});

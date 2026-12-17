import { describe, expect, it } from 'vitest';
import { anParse, scoreXmlNotes } from '../../src/domain/score-import.ts';

// A minimal element tree with the subset of the DOM API scoreXmlNotes reads.
class XmlNode {
  constructor(localName, attrs = {}, text = '', children = []) {
    this.localName = localName;
    this.attrs = attrs;
    this.textContent = text;
    this.children = children;
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] ?? null; }
  querySelectorAll(sel) {
    const out = [];
    for (const branch of sel.split(',').map((s) => s.trim())) {
      const parts = branch.split('>').map((s) => s.trim());
      const walk = (node, depth, strict) => {
        for (const child of node.children) {
          if (parts[depth] === '*' || child.localName === parts[depth]) {
            if (depth === parts.length - 1) out.push(child);
            else walk(child, depth + 1, true);
          } else if (!strict) {
            walk(child, depth, false);
          }
        }
      };
      walk(this, 0, false);
    }
    return out;
  }
}
const el = (name, attrs = {}, text = '', children = []) => new XmlNode(name, attrs, text, children);
const note = (step, octave, extra = [], alter) => el('note', {}, '', [
  ...extra,
  el('pitch', {}, '', [
    el('step', {}, step),
    ...(alter === undefined ? [] : [el('alter', {}, String(alter))]),
    ...(octave === undefined ? [] : [el('octave', {}, String(octave))]),
  ]),
  el('duration', {}, '1'),
  el('voice', {}, '1'),
]);

describe('MusicXML cue notes', () => {
  it('keeps the time a cue note takes but does not play it', () => {
    const doc = el('root', {}, '', [el('score-partwise', {}, '', [el('part', {}, '', [
      el('measure', { number: '1' }, '', [
        el('attributes', {}, '', [el('divisions', {}, '1'), el('time', {}, '', [el('beats', {}, '4'), el('beat-type', {}, '4')])]),
        note('C', 4),
        note('D', 4, [el('cue')]),
        note('E', 4),
      ]),
    ])])]);
    const parsed = scoreXmlNotes(doc);
    expect(parsed.notes.map((n) => [n.midi, n.start])).toEqual([[60, 0], [64, 2]]);
  });
});

describe('MusicXML playable pitches', () => {
  const score = (...notes) => el('root', {}, '', [el('score-partwise', {}, '', [el('part', {}, '', [
    el('measure', { number: '1' }, '', notes),
  ])])]);

  it('keeps ordinary accidentals', () => {
    expect(scoreXmlNotes(score(note('C', 4, [], 1))).notes.map(n => n.midi)).toEqual([61]);
  });

  it.each([
    ['a fractional main note', note('C', 4, [], 0.5)],
    ['a fractional grace note', note('D', 4, [el('grace')], -0.5)],
    ['a note below MIDI range', note('C', -1, [], -1)],
    ['a note above MIDI range', note('G', 9, [], 1)],
    ['an unknown step', note('H', 4)],
    ['a malformed octave', note('C', 'oops')],
    ['a missing octave', note('C')],
    ['an empty octave', note('C', '')],
    ['a fractional octave', note('C', 4.5)],
    ['an overflowing octave', note('C', '9'.repeat(320))],
    ['a malformed accidental', note('C', 4, [], 'oops')],
    ['an empty accidental', note('C', 4, [], '')],
  ])('rejects %s even if the score also has playable notes', (_description, unsupported) => {
    expect(() => scoreXmlNotes(score(unsupported, note('E', 4)))).toThrow(expect.objectContaining({ code: 'pitch' }));
  });
});

describe('MusicXML written fingering', () => {
  const fingered = (...marks) => el('note', {}, '', [
    el('pitch', {}, '', [el('step', {}, 'C'), el('octave', {}, '4')]),
    el('duration', {}, '1'),
    el('voice', {}, '1'),
    el('notations', {}, '', [el('technical', {}, '', marks.map(([text, attrs = {}]) => el('fingering', attrs, text)))]),
  ]);
  const fingerOf = (...marks) => scoreXmlNotes(el('root', {}, '', [el('score-partwise', {}, '', [el('part', {}, '', [
    el('measure', { number: '1' }, '', [fingered(...marks)]),
  ])])])).notes[0].finger;

  it.each([
    ['a single finger', [['3']], 3],
    ['a padded finger', [[' 2 ']], 2],
    ['a substitution written in one mark', [['1-2']], 1],
    ['alternatives written in one mark', [['4,5']], 4],
    ['a slash or dash between fingers', [['4/5']], 4],
    ['an en dash between fingers', [['3\u20131']], 3],
    ['the main mark before a substitution mark', [['3'], ['1', { substitution: 'yes' }]], 3],
    ['the main mark after an alternate mark', [['5', { alternate: 'yes' }], ['4']], 4],
  ])('reads %s', (_description, marks, expected) => {
    expect(fingerOf(...marks)).toBe(expected);
  });

  it.each([
    ['an empty mark', [['']]],
    ['a finger outside 1-5', [['6']]],
    ['a thumb letter', [['p']]],
    ['a number that is not a finger list', [['12']]],
  ])('ignores %s', (_description, marks) => {
    expect(fingerOf(...marks)).toBeUndefined();
  });
});

function chunk(id, bytes) {
  const out = [...id].map((c) => c.charCodeAt(0));
  const n = bytes.length;
  out.push((n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255, ...bytes);
  return out;
}
const header = (tracks) => chunk('MThd', [0, 1, 0, tracks, 1, 224]);
const noteTrack = (midi) => chunk('MTrk', [0, 0x90, midi, 80, 0x83, 0x60, 0x80, midi, 0, 0, 0xff, 0x2f, 0]);

describe('MIDI chunk parsing', () => {
  it('skips an unknown chunk between tracks, as the SMF spec asks', () => {
    const bytes = [...header(2), ...noteTrack(60), ...chunk('XFIH', [1, 2, 3, 4, 5]), ...noteTrack(64)];
    const parsed = anParse(new Uint8Array(bytes).buffer);
    expect(parsed.notes.map((n) => n.midi).sort()).toEqual([60, 64]);
  });

  it('still rejects a track header that is not a chunk id', () => {
    const bytes = [...header(1), 0, 1, 2, 3, 0, 0, 0, 0];
    expect(() => anParse(new Uint8Array(bytes).buffer)).toThrow();
  });
});

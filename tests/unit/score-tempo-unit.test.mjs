import { describe, expect, it } from 'vitest';
import { scoreMeterTempoUnit, scoreTempoLabel, scoreTempoUnitAt, scoreTempoValue } from '../../src/domain/score-tempo-unit.ts';
import { scoreXmlNotes } from '../../src/domain/score-import.ts';

const measure = (start, num, den) => ({ start, num, den });

describe('score tempo readout unit', () => {
  it('counts in the printed mark: ♪ = 194 reads ♪ 194, not 97 quarter-note BPM', () => {
    const unit = scoreTempoUnitAt(0, [{ beat: 0, unit: 'eighth', dots: 0 }], [measure(0, 6, 8)]);
    expect(unit.symbol).toBe('♪');
    expect(scoreTempoLabel(97, 100, unit)).toBe('♪ 194 · 100%');
    expect(scoreTempoLabel(97, 50, unit)).toBe('♪ 97 · 50%');
  });

  it('follows dotted units and switches unit at a later mark', () => {
    const marks = [{ beat: 0, unit: 'quarter', dots: 0 }, { beat: 12, unit: 'quarter', dots: 1 }];
    expect(scoreTempoUnitAt(11.9, marks, []).symbol).toBe('♩');
    const dotted = scoreTempoUnitAt(12, marks, []);
    expect(dotted).toEqual({ quarters: 1.5, symbol: '♩.' });
    expect(scoreTempoValue(90, dotted)).toBe(60);
  });

  it('uses the first printed mark before it appears', () => {
    expect(scoreTempoUnitAt(0, [{ beat: 8, unit: 'half', dots: 0 }], [measure(0, 4, 4)]).quarters).toBe(2);
  });

  it('falls back to a quarter for a printed unit it cannot show', () => {
    expect(scoreTempoUnitAt(0, [{ beat: 0, unit: '32nd', dots: 0 }], [measure(0, 6, 8)]).symbol).toBe('♩');
    expect(scoreTempoUnitAt(0, [{ beat: 0, unit: 'quarter', dots: 3 }], []).symbol).toBe('♩');
  });

  it('counts the meter beat when the score prints no metronome mark', () => {
    expect(scoreMeterTempoUnit({ num: 4, den: 4 }).symbol).toBe('♩');
    expect(scoreMeterTempoUnit({ num: 3, den: 4 }).symbol).toBe('♩');
    expect(scoreMeterTempoUnit({ num: 2, den: 2 }).quarters).toBe(2);
    expect(scoreMeterTempoUnit({ num: 6, den: 8 })).toEqual({ quarters: 1.5, symbol: '♩.' });
    expect(scoreMeterTempoUnit({ num: 9, den: 8 }).symbol).toBe('♩.');
    expect(scoreMeterTempoUnit({ num: 12, den: 8 }).symbol).toBe('♩.');
    expect(scoreMeterTempoUnit({ num: 3, den: 8 }).symbol).toBe('♪');
    expect(scoreMeterTempoUnit({ num: 5, den: 8 }).symbol).toBe('♪');
    expect(scoreMeterTempoUnit({ num: 6, den: 16 }).quarters).toBe(.75);
    expect(scoreMeterTempoUnit({ num: 7, den: 32 }).symbol).toBe('♩');
  });

  it('follows meter changes without printed marks, and reads a quarter with no measures at all', () => {
    const measures = [measure(0, 4, 4), measure(4, 6, 8)];
    expect(scoreTempoUnitAt(3, [], measures).symbol).toBe('♩');
    expect(scoreTempoUnitAt(4, [], measures).symbol).toBe('♩.');
    expect(scoreTempoUnitAt(0, [], []).symbol).toBe('♩');
  });
});

// A minimal element tree with the subset of the DOM API scoreXmlNotes reads.
class XmlNode {
  constructor(localName, attrs = {}, text = '', children = []) {
    Object.assign(this, { localName, attrs, textContent: text, children });
  }
  getAttribute(name) { return this.attrs[name] ?? null; }
  hasAttribute(name) { return Object.prototype.hasOwnProperty.call(this.attrs, name); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] ?? null; }
  querySelectorAll(sel) {
    const out = [];
    for (const branch of sel.split(',').map((s) => s.trim())) {
      const parts = branch.split('>').map((s) => s.trim().replace(/^:scope\s*/, '')).filter(Boolean);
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
const metronome = (unit, perMinute, { dots = 0, attrs = {} } = {}) => el('direction', {}, '', [el('direction-type', {}, '', [
  el('metronome', attrs, '', [el('beat-unit', {}, unit), ...Array.from({ length: dots }, () => el('beat-unit-dot')), el('per-minute', {}, String(perMinute))]),
])]);
const note = () => el('note', {}, '', [el('pitch', {}, '', [el('step', {}, 'C'), el('octave', {}, '4')]), el('duration', {}, '6'), el('voice', {}, '1')]);
const score = (...bars) => el('root', {}, '', [el('score-partwise', {}, '', [el('part', {}, '', bars.map((children, i) => el('measure', { number: String(i + 1) }, '', [
  ...(i ? [] : [el('attributes', {}, '', [el('divisions', {}, '2'), el('time', {}, '', [el('beats', {}, '6'), el('beat-type', {}, '8')])])]),
  ...children,
])))])]);

describe('MusicXML printed tempo units', () => {
  it('records the unit and dots of each printed metronome mark', () => {
    const parsed = scoreXmlNotes(score([metronome('eighth', 194), note()], [metronome('quarter', 60, { dots: 1 }), note()]));
    expect(parsed.tempoMarks).toEqual([{ beat: 0, unit: 'eighth', dots: 0 }, { beat: 3, unit: 'quarter', dots: 1 }]);
    expect(parsed.tempos.map((e) => e.bpm)).toEqual([97, 90]);
  });

  it('skips hidden marks and marks without a tempo', () => {
    const hidden = metronome('eighth', 194, { attrs: { 'print-object': 'no' } });
    const parsed = scoreXmlNotes(score([hidden, note()], [metronome('quarter', 0), note()]));
    expect(parsed.tempoMarks).toEqual([]);
    expect(parsed.tempos.map((e) => e.bpm)).toEqual([97]);
  });
});

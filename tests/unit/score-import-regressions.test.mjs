import { describe, expect, it } from 'vitest';
import { scoreXmlNotes } from '../../src/domain/score-import.ts';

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
const note = (step, octave, extra = []) => el('note', {}, '', [
  ...extra,
  el('pitch', {}, '', [el('step', {}, step), el('octave', {}, String(octave))]),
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

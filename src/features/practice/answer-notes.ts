/* The right answer after a miss: its keys, and whether they have now been played. Browser-free. */
import { normalizeSemitones, pitchClass } from '../../domain/theory.js';

/** What counts as playing the answer: two notes a set distance apart, notes held together, or notes one after another. */
export type AnswerShape = 'interval' | 'chord' | 'line';

export interface AnswerKeys { readonly shape: AnswerShape; readonly midis: readonly number[]; }

/** Follows the keys after a miss. Any octave counts, and a chord counts in any inversion. */
export class AnswerCheck {
  private last: number | null = null;
  private index = 0;
  private shift = 0;

  constructor(private readonly answer: AnswerKeys) {}

  /** A key went down, with `held` the keys down now. True once the answer has been played. */
  press(midi: number, held: readonly number[]): boolean {
    const { shape, midis } = this.answer;
    if (!midis.length) return false;
    if (shape === 'chord') return sameSet([...held, midi], midis);
    if (shape === 'interval') {
      const others = held.filter((key) => key !== midi);
      const previous = others.length === 1 ? others[0] : others.length ? null : this.last; // held together, or one after the other
      this.last = midi;
      if (previous === null) return false;
      const low = Math.min(...midis), high = Math.max(...midis);
      return Math.abs(midi - previous) === high - low && pitchClass(Math.min(midi, previous)) === pitchClass(low);
    }
    if (this.index > 0 && midi !== midis[this.index] + this.shift) this.index = 0; // a slip starts the line over
    if (this.index === 0) {
      if (pitchClass(midi) !== pitchClass(midis[0])) return false;
      this.shift = midi - midis[0];
    }
    this.index += 1;
    if (this.index < midis.length) return false;
    this.index = 0;
    return true;
  }
}

function sameSet(played: readonly number[], wanted: readonly number[]): boolean {
  const a = new Set(played.map(pitchClass)), b = new Set(wanted.map(pitchClass));
  return a.size === b.size && [...a].every((value) => b.has(value));
}

const WHITE = 20, HEIGHT = 74, BLACK = 12, BLACK_HEIGHT = 46;
const isBlack = (midi: number) => [1, 3, 6, 8, 10].includes(normalizeSemitones(midi));

/** A small keyboard of whole octaves with the answer's keys lit. A picture only: the note names stand beside it as text. */
export function answerKeyboardSvg(midis: readonly number[]): string {
  if (!midis.length) return '';
  const low = Math.floor(Math.min(...midis) / 12) * 12;
  const high = Math.max(low + 12, Math.ceil(Math.max(...midis) / 12) * 12);
  const lit = new Set(midis);
  let whites = '', blacks = '', x = 0;
  for (let midi = low; midi <= high; midi += 1) {
    const on = lit.has(midi) ? ' on' : '';
    if (isBlack(midi)) blacks += `<rect class="ak-b${on}" data-m="${midi}" x="${x - BLACK / 2}" y="0" width="${BLACK}" height="${BLACK_HEIGHT}" rx="1.5"/>`;
    else {
      whites += `<rect class="ak-w${on}" data-m="${midi}" x="${x}" y="0" width="${WHITE}" height="${HEIGHT}" rx="2"/>`;
      x += WHITE;
    }
  }
  return `<svg class="ans-kb" viewBox="-1 -1 ${x + 2} ${HEIGHT + 2}" style="--ak-w:${x + 2}" aria-hidden="true" focusable="false">${whites}${blacks}</svg>`;
}

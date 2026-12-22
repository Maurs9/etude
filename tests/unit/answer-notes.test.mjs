import { describe, expect, it } from 'vitest';
import { AnswerCheck, answerKeyboardSvg } from '../../src/features/practice/answer-notes.ts';
import { spellChordTones, spellTonic } from '../../src/domain/theory.ts';
import { restoreSettings } from '../../src/domain/storage.ts';

const LETTERS = 'CDEFGAB';
const names = (key, minor, intervals) => spellChordTones(spellTonic(key, minor), intervals).map(({ li, acc }) => LETTERS[li] + (acc < 0 ? '♭'.repeat(-acc) : '♯'.repeat(acc)));

describe('spellChordTones', () => {
  it('keeps the letter of each chord degree', () => {
    expect(names(2, true, [0, 3, 6])).toEqual(['D', 'F', 'A♭']);
    expect(names(4, false, [0, 4, 7])).toEqual(['E', 'G♯', 'B']);
    expect(names(0, false, [0, 4, 8])).toEqual(['C', 'E', 'G♯']);
    expect(names(0, true, [0, 3, 6, 9])).toEqual(['C', 'E♭', 'G♭', 'B♭♭']);
    expect(names(7, false, [0, 4, 7, 10])).toEqual(['G', 'B', 'D', 'F']);
    expect(names(0, false, [0, 4, 7, 14])).toEqual(['C', 'E', 'G', 'D']);
  });
});

describe('AnswerCheck', () => {
  it('takes a chord in any octave and inversion, held together, with nothing extra', () => {
    const check = new AnswerCheck({ shape: 'chord', midis: [62, 65, 68] });
    expect(check.press(53, [])).toBe(false);
    expect(check.press(56, [53, 56])).toBe(false);
    expect(check.press(62, [53, 56, 60, 62])).toBe(false);
    expect(check.press(62, [53, 56, 62])).toBe(true);
  });

  it('takes an interval together or one note after the other, from the right note', () => {
    const answer = { shape: 'interval', midis: [60, 67] };
    const apart = new AnswerCheck(answer);
    expect(apart.press(48, [48])).toBe(false);
    expect(apart.press(55, [55])).toBe(true);
    const together = new AnswerCheck(answer);
    expect(together.press(67, [60, 67])).toBe(true);
    const wrongRoot = new AnswerCheck(answer);
    wrongRoot.press(62, [62]);
    expect(wrongRoot.press(69, [69])).toBe(false);
  });

  it('follows a line and starts it over after a slip', () => {
    const check = new AnswerCheck({ shape: 'line', midis: [60, 62, 64] });
    const play = (...midis) => midis.map((midi) => check.press(midi, [midi]));
    expect(play(72, 74, 75)).toEqual([false, false, false]);
    expect(play(74, 76)).toEqual([false, false]);
    expect(play(72, 74, 76)).toEqual([false, false, true]);
  });
});

it('draws whole octaves around the answer and lights only its keys', () => {
  const svg = answerKeyboardSvg([62, 65, 68]);
  expect([...svg.matchAll(/ on" data-m="(\d+)"/g)].map((m) => Number(m[1])).sort()).toEqual([62, 65, 68]);
  expect(svg.match(/data-m=/g)).toHaveLength(13);
  expect(answerKeyboardSvg([])).toBe('');
});

it('keeps the automatic-next choice only when one was made', () => {
  expect(restoreSettings({ autoNext: false }).autoNext).toBe(false);
  expect(restoreSettings({ autoNext: true }).autoNext).toBe(true);
  expect(restoreSettings({ autoNext: 'yes' })).not.toHaveProperty('autoNext');
});

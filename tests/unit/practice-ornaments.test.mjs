import { expect, it } from 'vitest';
import { decorationDistance, decorationMidis } from '../../src/domain/practice-ornaments.ts';

const notes = [
  { midi: 64, start: 1, finish: 2, graces: [62], ornament: false },
  { midi: 72, start: 3, finish: 5, graces: [], ornament: true },
];

it('knows a written grace note just before or on its note, and nowhere else', () => {
  expect(decorationDistance(notes, 62, 0.9, 1, false)).toBeCloseTo(0.04);
  expect(decorationDistance(notes, 62, 1.1, 1, false)).not.toBeNull();
  expect(decorationDistance(notes, 62, 0.3, 1, false)).toBeNull();
  expect(decorationDistance(notes, 62, 1.6, 1, false)).toBeNull();
  expect(decorationDistance(notes, 63, 0.9, 1, false)).toBeNull();
  expect(decorationDistance(notes, 50, 0.9, 1, false)).toBeNull();
  expect(decorationDistance(notes, 50, 0.9, 1, true)).not.toBeNull();
});

it('accepts the steps of a trill for as long as its note lasts', () => {
  for (const midi of [70, 71, 72, 73, 74]) expect(decorationDistance(notes, midi, 4.5, 1, false)).toBe(Infinity);
  expect(decorationDistance(notes, 75, 4.5, 1, false)).toBeNull();
  expect(decorationDistance(notes, 74, 5.5, 1, false)).toBeNull();
  expect(decorationMidis({ midi: 108, graces: [107], ornament: true })).toEqual([107, 106, 108]);
});

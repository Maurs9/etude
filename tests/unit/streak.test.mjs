import { expect, it } from 'vitest';
import { streakAfter } from '../../src/core/streak.ts';

it('counts consecutive days and starts over after a missed one', () => {
  expect(streakAfter(4, 99, 100)).toEqual({ streak: 5, lastActive: 100 });
  expect(streakAfter(4, 98, 100)).toEqual({ streak: 1, lastActive: 100 });
  expect(streakAfter(0, 0, 100)).toEqual({ streak: 1, lastActive: 100 });
});

it('keeps the streak when the date goes back, and goes on from there', () => {
  expect(streakAfter(40, 101, 100)).toEqual({ streak: 40, lastActive: 101 });
  expect(streakAfter(40, 101, 101)).toEqual({ streak: 40, lastActive: 101 });
  expect(streakAfter(40, 101, 102)).toEqual({ streak: 41, lastActive: 102 });
  expect(streakAfter(40, 900, 100)).toEqual({ streak: 40, lastActive: 100 });
});

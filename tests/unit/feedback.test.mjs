import { describe, expect, it } from 'vitest';
import {
  CONTRAST_LENGTH,
  ConfusionLog,
  forgetConfusion,
  rememberConfusion,
  rememberedConfusion,
  contrastOrder,
  differentialIntervalCue,
  differentialToneCue,
  feedbackBroken,
  feedbackChords,
  feedbackLine,
  feedbackSchedule,
} from '../../src/domain/feedback.ts';
import { sessionPlace } from '../../src/features/practice/session-model.ts';

describe('hear both', () => {
  it('plays the given sound, pauses, then plays the expected one', () => {
    const notes = feedbackSchedule(feedbackBroken([60, 63]), feedbackBroken([60, 64]), 0.7);
    expect(notes.map((note) => [note.midi, note.at])).toEqual([
      [60, 0], [63, 0.45], [60, 0.9], [63, 0.9],
      [60, 2.5], [64, 2.95], [60, 3.4], [64, 3.4],
    ]);
    expect(notes.every((note) => note.dur === 0.9)).toBe(true);
  });

  it('schedules single notes, scales and progressions', () => {
    expect(feedbackSchedule(feedbackLine([63]), feedbackLine([64]), 0.5).map((note) => [note.midi, note.at])).toEqual([[63, 0], [64, 0.8]]);
    const prog = feedbackSchedule(feedbackChords([[60, 64, 67], [65, 69, 72]]), feedbackChords([[60, 64, 67]]));
    expect(prog.filter((note) => note.at === 0)).toHaveLength(3);
    expect(prog.filter((note) => note.at === 0.9)).toHaveLength(3);
    expect(prog.at(-1).at).toBeCloseTo(0.9 + 0.8 + 0.7);
  });
});

describe('confusion log', () => {
  it('counts a pair in both directions and reports it once it repeats', () => {
    const log = new ConfusionLog();
    log.record('iv:4', 'iv:3');
    expect(log.top()).toBeNull();
    log.record('iv:3', 'iv:4');
    expect(log.top()).toEqual({ expected: 'iv:4', given: 'iv:3', count: 2 });
    log.record('ch:m', 'ch:dim');
    log.record('ch:m', 'ch:dim');
    log.record('ch:m', 'ch:dim');
    expect(log.top()).toMatchObject({ expected: 'ch:m', given: 'ch:dim', count: 3 });
  });

  it('ignores empty and identical answers and starts over when cleared', () => {
    const log = new ConfusionLog();
    log.record('iv:4', 'iv:4');
    log.record('iv:4', '');
    log.record('iv:4', 'iv:3');
    log.record('iv:4', 'iv:3');
    expect(log.top()).not.toBeNull();
    log.clear();
    expect(log.top(1)).toBeNull();
  });
});

describe('saved confusions', () => {
  it('offers a pair only after it repeats, and not when it is old or cleared', () => {
    const memory = {};
    rememberConfusion(memory, 'iv:4', 'iv:3', 100);
    rememberConfusion(memory, 'iv:3', 'iv:4', 102);
    expect(rememberedConfusion(memory, 102)).toBeNull();
    rememberConfusion(memory, 'iv:4', 'iv:3', 105);
    expect(memory).toEqual({ 'iv:3|iv:4': { n: 3, day: 105 } });
    expect(rememberedConfusion(memory, 105)).toEqual({ expected: 'iv:3', given: 'iv:4', count: 3 });
    expect(rememberedConfusion(memory, 105 + 61)).toBeNull();
    forgetConfusion(memory, 'iv:4', 'iv:3');
    expect(memory).toEqual({});
  });

  it('keeps a bounded number of pairs and drops the stale ones', () => {
    const memory = { 'a|b': { n: 5, day: 10 } };
    for (let index = 0; index < 40; index += 1) rememberConfusion(memory, 'x', `y${index}`, 100 + index);
    expect(memory['a|b']).toBeUndefined();
    expect(Object.keys(memory)).toHaveLength(24);
    expect(memory['x|y39']).toEqual({ n: 1, day: 139 });
  });

  it('reads malformed rows as nothing', () => {
    expect(rememberedConfusion({ broken: { n: 9, day: 100 }, 'a|b': {} }, 100)).toBeNull();
  });
});

describe('session place', () => {
  it('counts repeats apart from the planned questions, so the total never moves', () => {
    const queue = [{}, {}, { retry: true }, {}, { retry: true }];
    expect(sessionPlace(queue, 0)).toEqual({ planned: 3, done: 0, position: 1, repeat: false, repeatsLeft: 2 });
    expect(sessionPlace(queue, 2)).toEqual({ planned: 3, done: 2, position: 2, repeat: true, repeatsLeft: 1 });
    expect(sessionPlace(queue, 3)).toEqual({ planned: 3, done: 2, position: 3, repeat: false, repeatsLeft: 1 });
    expect(sessionPlace(queue, 4)).toEqual({ planned: 3, done: 3, position: 3, repeat: true, repeatsLeft: 0 });
  });
});

describe('contrast drill order', () => {
  it('asks each item equally often, never three of one in a row', () => {
    for (let seed = 1; seed < 200; seed += 1) {
      let value = seed;
      const random = () => ((value = (value * 16807) % 2147483647) / 2147483647);
      const order = contrastOrder('a', 'b', CONTRAST_LENGTH, random);
      expect(order).toHaveLength(6);
      expect(order.filter((item) => item === 'a')).toHaveLength(3);
      expect(order.some((item, index) => index >= 2 && item === order[index - 1] && item === order[index - 2])).toBe(false);
    }
  });
});

describe('differential practice feedback cues', () => {
  it('computes signed semitone differences for confused intervals', () => {
    expect(differentialIntervalCue(4, 3)).toEqual({ kind: 'interval', diffSemis: 1 });
    expect(differentialIntervalCue(3, 5)).toEqual({ kind: 'interval', diffSemis: -2 });
    expect(differentialIntervalCue(7, 7)).toBeNull();
  });

  it('computes unique pitch-class offsets for confused chords and scales', () => {
    expect(differentialToneCue([0, 4, 7], [0, 3, 7])).toEqual({
      kind: 'tones',
      onlyExpected: [4],
      onlyGiven: [3],
    });
    expect(differentialToneCue([0, 4, 7, 11, 14], [0, 4, 7, 11])).toEqual({
      kind: 'tones',
      onlyExpected: [2],
      onlyGiven: [],
    });
    expect(differentialToneCue([0, 4, 7], [0, 4, 7])).toBeNull();
  });
});

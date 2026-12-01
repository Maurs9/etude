import { describe, it, expect } from 'vitest';
import { attackDelays, denseScoreXml, median, parseArgs } from '../../scripts/perf-score-mode.mjs';

describe('score display mode benchmark helpers', () => {
  it('parses options and rejects values the harness cannot run', () => {
    expect(parseArgs([])).toEqual({ samples: 3, cpu: 1, scores: ['mary', 'elise', 'dense'], cases: ['playing', 'idle'], memory: [2, 8], idleMs: 12000 });
    expect(parseArgs(['--scores', 'elise', '--cases', 'idle', '--memory', '2', '--cpu', '4', '--samples', '1', '--label', 'after-1']))
      .toMatchObject({ scores: ['elise'], cases: ['idle'], memory: [2], cpu: 4, samples: 1, label: 'after-1' });
    for (const args of [['--samples', '0'], ['--cpu', '0.5'], ['--scores', 'moonlight'], ['--cases', 'cold'], ['--memory', '0'], ['--label', '../x'], ['--samples'], ['--wat']])
      expect(() => parseArgs(args)).toThrow();
  });

  it('compares the same attack of each pitch with the playback without a switch', () => {
    const control = [{ midi: 60, when: 1 }, { midi: 64, when: 1 }, { midi: 60, when: 2 }, { midi: 67, when: 5 }];
    const trial = [{ midi: 64, when: 1.05 }, { midi: 60, when: 1 }, { midi: 60, when: 2.008 }, { midi: 67, when: 6 }];
    const result = attackDelays(control, trial, 4);
    expect(result.compared).toBe(3);
    expect(result.late).toBe(1);
    expect(result.maxMs).toBeCloseTo(50);
    expect(result).toMatchObject({ missing: 0, extra: 0 });
    expect(attackDelays([], []).maxMs).toBe(0);
  });

  it('counts attacks the trial dropped or added instead of treating them as on time', () => {
    const control = [{ midi: 60, when: 1 }, { midi: 60, when: 2 }, { midi: 60, when: 3 }, { midi: 62, when: 1.5 }, { midi: 65, when: 9 }];
    const trial = [{ midi: 60, when: 1 }, { midi: 60, when: 2 }, { midi: 62, when: 1.5 }, { midi: 62, when: 2.5 }, { midi: 64, when: 2 }, { midi: 64, when: 8 }];
    expect(attackDelays(control, trial, 4)).toEqual({ compared: 3, late: 0, missing: 1, extra: 2, maxMs: 0 });
  });

  it('builds a dense study above the progressive drawing threshold', () => {
    const xml = denseScoreXml();
    expect(xml.match(/<note>/g)).toHaveLength(1600);
    expect(xml.match(/<measure /g)).toHaveLength(200);
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 2, 3])).toBe(2.5);
    expect(median([])).toBeNull();
  });
});

import { describe, expect, it } from 'vitest';
import { PedalObstacleIndex, pedalRowOffsets } from '../../src/domain/score-svg-post.ts';

// Deterministic generator, so a failure reproduces.
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

// Noteheads, stems, 2 px tie segments, a few long texts, and repeated edges (equal candidates must keep scan order).
function boxes(next, count) {
  return Array.from({ length: count }, (_, index) => {
    const left = Math.round(next() * 4000 * 4) / 4, top = Math.round(next() * 300 * 4) / 4;
    const kind = next(), width = kind < .05 ? 80 + next() * 600 : kind < .5 ? 2 : 6 + next() * 10;
    const height = kind < .3 ? 1 + next() * 40 : 4 + next() * 8;
    return index % 7 === 3
      ? { left: 100, right: 110, top: 50, bottom: 60 }
      : { left, right: left + width, top, bottom: top + height };
  });
}

// The scans the pedal placement used before the index.
function scanNear(all, left, right) { return all.filter(o => o.right >= left && o.left <= right); }
function scanRows(all, mark, pad, preferred, minY, maxY) {
  return [...new Set([preferred, 0, minY, maxY, ...all.flatMap(o => [o.bottom + pad - mark.top, o.top - pad - mark.bottom])])]
    .filter(y => y >= minY && y <= maxY).sort((a, b) => Math.abs(a - preferred) - Math.abs(b - preferred));
}

describe('pedal obstacle index', () => {
  it('selects the same obstacles and candidate rows, in the same order, as a full scan', () => {
    for (const seed of [1, 2, 3, 42, 2026]) {
      const next = random(seed), obstacles = boxes(next, 1500), index = new PedalObstacleIndex(obstacles);
      const placed = boxes(next, 12);
      for (let query = 0; query < 200; query++) {
        const left = next() * 4200 - 100, right = left + next() * 300;
        expect(index.near(left, right).map(at => obstacles[at])).toEqual(scanNear(obstacles, left, right));
        const top = Math.round(next() * 300), mark = { top, bottom: top + 8 + next() * 4 };
        const pad = query % 2 ? 2.5 : 1, preferred = query % 5 ? next() * 80 - 20 : 0;
        const minY = -next() * 100, maxY = next() * 120;
        const used = placed.slice(0, query % placed.length);
        expect(pedalRowOffsets(index, obstacles, used, mark, pad, preferred, minY, maxY))
          .toEqual(scanRows(obstacles.concat(used), mark, pad, preferred, minY, maxY));
      }
    }
  });

  it('handles no obstacles and rows that leave no room', () => {
    const index = new PedalObstacleIndex([]);
    expect(index.near(0, 10)).toEqual([]);
    expect(pedalRowOffsets(index, [], [], { top: 0, bottom: 10 }, 1, 5, 0, 10)).toEqual([5, 0, 10]);
    expect(pedalRowOffsets(index, [], [], { top: 0, bottom: 10 }, 1, 5, 6, 6)).toEqual([6]);
  });
});

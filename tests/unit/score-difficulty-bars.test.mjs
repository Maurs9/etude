import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { difficultyBarNumbers } from '../../src/domain/score-difficulty.ts';
import { estimateImportedScore } from '../../src/domain/score-difficulty-import.ts';

// The decisive bars of a difficulty estimate are counted by position; the dialog shows the printed numbers.
const ART = { staccato: false, staccatissimo: false, accent: false, strongAccent: false, tenuto: false };
const xmlNote = (midi, start, end, hand) => ({
  midi, start, end, vel: 80, hand, part: 0, staff: hand === 'rh' ? 1 : 2, voice: hand === 'rh' ? 1 : 2,
  type: 'quarter', art: ART, arpeggiate: false,
});

/** Four 4/4 bars after an optional one-beat pickup; the third full bar is a run of sixteenths in both hands. */
function source(numbers, pickup) {
  const measures = [];
  let at = 0;
  if (pickup) {
    measures.push({ number: numbers[0], start: 0, end: 1, num: 4, den: 4 });
    at = 1;
  }
  for (let i = measures.length; i < numbers.length; i++, at += 4) {
    measures.push({ number: numbers[i], start: at, end: at + 4, num: 4, den: 4 });
  }
  const notes = [];
  measures.forEach((m, i) => {
    const hard = i === measures.length - 2;
    const step = hard ? 0.25 : 1;
    for (let b = m.start, k = 0; b < m.end - 1e-9; b += step, k++) {
      notes.push(xmlNote(hard ? 60 + ((k * 7) % 19) : 64, b, b + step, 'rh'));
      notes.push(xmlNote(hard ? 36 + ((k * 5) % 17) : 48, b, b + step, 'lh'));
    }
  });
  return {
    kind: 'xml', title: 'Bars', label: 'bars.musicxml', xml: '<score-partwise/>', layout: null, notes, measures,
    keys: [{ beat: 0, fifths: 0, mode: 'major' }], tempos: [{ beat: 0, bpm: 120 }], links: [], tempoWords: new Set(),
  };
}

describe('difficulty bars by printed number', () => {
  let prev;
  beforeEach(() => {
    prev = globalThis.DOMParser;
    globalThis.DOMParser = class { parseFromString() { return { querySelectorAll: () => [] }; } };
  });
  afterEach(() => {
    if (prev === undefined) delete globalThis.DOMParser;
    else globalThis.DOMParser = prev;
  });

  it('maps positions to printed numbers once each, and falls back to the position', () => {
    expect(difficultyBarNumbers({ measureNumbers: ['0', '1', '2', '3'] }, [3, 4, 3])).toEqual(['2', '3']);
    expect(difficultyBarNumbers({ measureNumbers: null }, [3, 4])).toEqual(['3', '4']);
    expect(difficultyBarNumbers({ measureNumbers: ['1', ''] }, [2, 5])).toEqual(['2', '5']);
  });

  it('reports a score with a pickup bar numbered 0 by its printed numbers', () => {
    const est = estimateImportedScore(source(['0', '1', '2', '3', '4'], true));
    expect(est.measureNumbers).toEqual(['0', '1', '2', '3', '4']);
    const printed = difficultyBarNumbers(est, est.peak.writtenMeasures);
    expect(printed).toEqual(est.peak.writtenMeasures.map((p) => String(p - 1)));
    expect(printed).toContain('3');
    for (const axis of Object.values(est.axisDifficulty)) {
      expect(difficultyBarNumbers(est, axis.measures)).toEqual([...new Set(axis.measures)].map((p) => String(p - 1)));
    }
  });

  it('reports an excerpt printed from bar 137 by its printed numbers', () => {
    const est = estimateImportedScore(source(['137', '138', '139', '140'], false));
    const printed = difficultyBarNumbers(est, est.peak.writtenMeasures);
    expect(printed).toEqual(est.peak.writtenMeasures.map((p) => String(p + 136)));
    expect(printed).toContain('139');
    expect(printed.every((n) => Number(n) >= 137 && Number(n) <= 140)).toBe(true);
  });

  it('keeps positions for MIDI, which has no printed numbers', () => {
    const parsed = {
      ppq: 480, format: 0, tracks: 1, names: [], meta: [{ type: 'tempo', beat: 0, bpm: 120 }],
      notes: [0, 1, 2, 3, 4, 5, 6, 7].map((b) => ({ midi: 60 + b, start: b, end: b + 1, vel: 90, channel: 0, track: 0 })),
    };
    const est = estimateImportedScore({ kind: 'midi', title: 'M', label: 'm.mid', parsed });
    expect(est.measureNumbers).toBeNull();
    expect(difficultyBarNumbers(est, est.peak.writtenMeasures)).toEqual(est.peak.writtenMeasures.map(String));
  });
});

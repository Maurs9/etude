import { describe, expect, it } from 'vitest';
import {
  ARPEGGIO_FINGERINGS, SCALE_FINGERINGS, techniqueGrade, techniqueNoteOn, techniqueSpecKey,
  techniqueSpellDegree, techniqueStart, techniqueSteps,
} from '../../src/domain/technique.ts';

const fingers = (steps, hand) => steps.map((step) => step.notes.find((note) => note.hand === hand).finger).join('');
const midis = (steps, hand) => steps.map((step) => step.notes.find((note) => note.hand === hand).midi);
const LETTERS = 'CDEFGAB';
const spelled = (kind, tonicPc, degree) => {
  const { letter, acc } = techniqueSpellDegree(kind, tonicPc, degree);
  return LETTERS[letter] + (acc === 2 ? '##' : acc === 1 ? '#' : acc === -1 ? 'b' : acc === -2 ? 'bb' : '');
};

// Plays every step at `gap` ms intervals (hands together: both notes at once), with optional per-step jitter.
function play(run, gap, jitter = () => 0) {
  run.steps.forEach((step, index) => step.notes.forEach((note) => techniqueNoteOn(run, note.midi, index * gap + jitter(index))));
  return run;
}

describe('technique exercises', () => {
  it('builds a one-octave C major scale up and down with the circle-of-fifths fingering', () => {
    const steps = techniqueSteps({ kind: 'major', tonicPc: 0, octaves: 1, hands: 'rh' });
    expect(midis(steps, 'rh')).toEqual([60, 62, 64, 65, 67, 69, 71, 72, 71, 69, 67, 65, 64, 62, 60]);
    expect(fingers(steps, 'rh')).toBe('123123454321321');
    expect(SCALE_FINGERINGS.maj.rh[0]).toBe('12312345');
  });

  it('extends fingerings to two octaves the way method books do', () => {
    const c = techniqueSteps({ kind: 'major', tonicPc: 0, octaves: 2, hands: 'both' });
    expect(c).toHaveLength(29);
    expect(fingers(c.slice(0, 15), 'rh')).toBe('123123412312345');
    expect(fingers(c.slice(0, 15), 'lh')).toBe('543213214321321');
    expect(midis(c, 'lh').slice(0, 15)).toEqual(midis(c, 'rh').slice(0, 15).map((midi) => midi - 12));
    const dFlat = techniqueSteps({ kind: 'major', tonicPc: 1, octaves: 2, hands: 'both' }).slice(0, 15);
    expect(fingers(dFlat, 'rh')).toBe('231234123123412');
    expect(fingers(dFlat, 'lh')).toBe('321432132143213');
    const f = techniqueSteps({ kind: 'major', tonicPc: 5, octaves: 2, hands: 'rh' }).slice(0, 15);
    expect(fingers(f, 'rh')).toBe('123412312341234');
  });

  it('uses playable right-hand transitions at the middle tonic', () => {
    const ascending = (kind, tonicPc) => fingers(techniqueSteps({ kind, tonicPc, octaves: 2, hands: 'rh' }).slice(0, 15), 'rh');
    expect(ascending('minor', 6)).toBe('231231234123123');
    expect(ascending('minor', 8)).toBe('231231234123123');
    expect(ascending('major', 10)).toBe('212312341231234');
    expect(ascending('minor', 10)).toBe('212312341231234');
  });

  it('uses the harmonic minor fingering and notes for minor scales', () => {
    const a = techniqueSteps({ kind: 'minor', tonicPc: 9, octaves: 1, hands: 'lh' }).slice(0, 8);
    expect(midis(a, 'lh')).toEqual([57, 59, 60, 62, 64, 65, 68, 69]);
    expect(fingers(a, 'lh')).toBe(SCALE_FINGERINGS.harmonic.lh[9]);
  });

  it('builds white-key arpeggios with 1 2 3 5 and 5 4 2 1', () => {
    const one = techniqueSteps({ kind: 'arpMinor', tonicPc: 9, octaves: 1, hands: 'both' });
    expect(midis(one, 'rh')).toEqual([69, 72, 76, 81, 76, 72, 69]);
    expect(fingers(one, 'rh')).toBe('1235321');
    expect(fingers(one, 'lh')).toBe('5421245');
    const two = techniqueSteps({ kind: 'arpMajor', tonicPc: 7, octaves: 2, hands: 'rh' });
    expect(midis(two, 'rh').slice(0, 7)).toEqual([67, 71, 74, 79, 83, 86, 91]);
    expect(fingers(two, 'rh')).toBe('1231235321321');
    const dMaj = techniqueSteps({ kind: 'arpMajor', tonicPc: 2, octaves: 1, hands: 'both' });
    expect(fingers(dMaj, 'lh')).toBe('5321235');
    expect(fingers(dMaj, 'rh')).toBe('1235321');
    const cMin = techniqueSteps({ kind: 'arpMinor', tonicPc: 0, octaves: 2, hands: 'lh' });
    expect(fingers(cMin, 'lh')).toBe('5321321231235');
    const bMin = techniqueSteps({ kind: 'arpMinor', tonicPc: 11, octaves: 1, hands: 'lh' });
    expect(fingers(bMin, 'lh')).toBe('5421245');
  });

  it('builds arpeggios on black-key tonics, with the thumb on a white key', () => {
    const db = techniqueSteps({ kind: 'arpMajor', tonicPc: 1, octaves: 2, hands: 'both' });
    expect(midis(db, 'rh').slice(0, 7)).toEqual([61, 65, 68, 73, 77, 80, 85]);
    expect(fingers(db, 'rh').slice(0, 7)).toBe('2124124');
    expect(fingers(db, 'lh').slice(0, 7)).toBe('2142142');
    const bbMinor = techniqueSteps({ kind: 'arpMinor', tonicPc: 10, octaves: 2, hands: 'both' });
    expect(fingers(bbMinor, 'rh').slice(0, 7)).toBe('2312312');
    expect(fingers(bbMinor, 'lh').slice(0, 7)).toBe('3213213');
    const white = [0, 2, 4, 5, 7, 9, 11];
    for (const kind of ['arpMajor', 'arpMinor']) for (const hand of ['rh', 'lh']) for (let tonicPc = 0; tonicPc < 12; tonicPc += 1) {
      const chord = kind === 'arpMajor' ? [0, 4, 7, 12] : [0, 3, 7, 12], pcs = chord.map((offset) => (tonicPc + offset) % 12);
      const thumb = [...ARPEGGIO_FINGERINGS[kind][hand][tonicPc]].indexOf('1');
      expect(white.includes(pcs[thumb]) || !pcs.some((pc) => white.includes(pc)), `${kind} ${hand} ${tonicPc}`).toBe(true);
    }
  });

  it('builds inversions from the third and the fifth, without fingers where they start on a black key', () => {
    const first = techniqueSteps({ kind: 'arpMajor', tonicPc: 0, octaves: 2, hands: 'both', inversion: 1 });
    expect(midis(first, 'rh').slice(0, 7)).toEqual([64, 67, 72, 76, 79, 84, 88]);
    expect(fingers(first, 'rh').slice(0, 7)).toBe('1241245');
    expect(fingers(first, 'lh').slice(0, 7)).toBe('5421421');
    expect(first.slice(0, 3).map((step) => spelled('arpMajor', 0, step.notes[0].degree))).toEqual(['E', 'G', 'C']);
    const second = techniqueSteps({ kind: 'arpMajor', tonicPc: 0, octaves: 1, hands: 'lh', inversion: 2 });
    expect(midis(second, 'lh').slice(0, 4)).toEqual([55, 60, 64, 67]);
    expect(fingers(second, 'lh').slice(0, 4)).toBe('5321');
    const black = techniqueSteps({ kind: 'arpMajor', tonicPc: 2, octaves: 1, hands: 'rh', inversion: 1 });
    expect(midis(black, 'rh').slice(0, 4)).toEqual([66, 69, 74, 78]);
    expect(fingers(black, 'rh')).toBe('0000000');
  });

  it('spells degrees on consecutive letters', () => {
    expect([0, 1, 2, 3, 4, 5, 6].map((degree) => spelled('minor', 8, degree))).toEqual(['G#', 'A#', 'B', 'C#', 'D#', 'E', 'F##']);
    expect([0, 1, 2, 3, 4, 5, 6].map((degree) => spelled('major', 6, degree))).toEqual(['F#', 'G#', 'A#', 'B', 'C#', 'D#', 'E#']);
    expect([0, 1, 2].map((degree) => spelled('arpMajor', 5, degree))).toEqual(['F', 'A', 'C']);
    expect(spelled('major', 10, 3)).toBe('Eb');
  });

  it('names exercises stably', () => {
    expect(techniqueSpecKey({ kind: 'major', tonicPc: 2, octaves: 2, hands: 'both' })).toBe('major:2:2:both');
    expect(techniqueSpecKey({ kind: 'arpMajor', tonicPc: 2, octaves: 1, hands: 'rh', inversion: 2 })).toBe('arpMajor:2:1:rh:2');
  });
});

describe('technique grading', () => {
  const spec = { kind: 'major', tonicPc: 0, octaves: 1, hands: 'rh' };

  it('grades an even, correct run as clean and steady', () => {
    const grade = techniqueGrade(play(techniqueStart(techniqueSteps(spec)), 250));
    expect(grade).toMatchObject({ notes: 15, wrong: 0, accuracy: 100, meanIoiMs: 250, spreadMs: 0, evenness: 'steady', clean: true, handSyncMs: null });
  });

  it('is not changed by a constant input latency', () => {
    const exact = techniqueGrade(play(techniqueStart(techniqueSteps(spec)), 250, (index) => [0, 12, -9, 20, 4][index % 5]));
    const late = techniqueGrade(play(techniqueStart(techniqueSteps(spec)), 250, (index) => 85 + [0, 12, -9, 20, 4][index % 5]));
    expect(late).toEqual(exact);
    expect(exact.spreadMs).toBeGreaterThan(0);
  });

  it('finds the uneven spot, such as a late thumb passing under', () => {
    // The thumb on F (step 3) arrives 150 ms late.
    const grade = techniqueGrade(play(techniqueStart(techniqueSteps(spec)), 250, (index) => (index === 3 ? 150 : 0)));
    expect(grade.worstStep).toBe(3);
    expect(grade.evenness).toBe('uneven');
    expect(grade.clean).toBe(false);
  });

  it('counts wrong notes and waits for the right one', () => {
    const run = techniqueStart(techniqueSteps(spec));
    expect(techniqueNoteOn(run, 60, 0)).toBe('step');
    expect(techniqueNoteOn(run, 63, 200)).toBe('wrong');
    expect(run.index).toBe(1);
    expect(techniqueNoteOn(run, 62, 250)).toBe('step');
    run.steps.slice(2).forEach((step, index) => techniqueNoteOn(run, step.notes[0].midi, (index + 2) * 250));
    const grade = techniqueGrade(run);
    expect(grade).toMatchObject({ wrong: 1, accuracy: 94, clean: false });
    expect(techniqueNoteOn(run, 60, 99999)).toBe('ignored');
  });

  it('pairs the hands and reports how far apart they play', () => {
    const run = techniqueStart(techniqueSteps({ ...spec, hands: 'both' }));
    expect(techniqueNoteOn(run, 60, 0)).toBe('partial');
    expect(techniqueNoteOn(run, 48, 30)).toBe('step');
    run.steps.slice(1).forEach((step, index) => {
      techniqueNoteOn(run, step.notes[0].midi, (index + 1) * 250);
      techniqueNoteOn(run, step.notes[1].midi, (index + 1) * 250 + 10);
    });
    const grade = techniqueGrade(run);
    expect(grade.notes).toBe(30);
    expect(grade.handSyncMs).toBe(Math.round((30 + 14 * 10) / 15));
    expect(grade.clean).toBe(true);
  });

  it('takes a key of the right name in any octave only with Accept any octave', () => {
    const strict = techniqueStart(techniqueSteps(spec));
    expect(techniqueNoteOn(strict, 72, 0)).toBe('wrong');
    const loose = techniqueStart(techniqueSteps(spec));
    expect(techniqueNoteOn(loose, 72, 0, true)).toBe('step');
    expect(techniqueNoteOn(loose, 61, 250, true)).toBe('wrong');
    loose.steps.slice(1).forEach((step, index) => techniqueNoteOn(loose, step.notes[0].midi + 12, (index + 1) * 250, true));
    const grade = techniqueGrade(loose);
    expect(grade.notes).toBe(15);
    expect(grade.wrong).toBe(1);
  });

  it('pairs an octave-shifted key with the nearer hand when both hands want the same note', () => {
    const run = techniqueStart(techniqueSteps({ ...spec, hands: 'both' }));
    expect([...run.pending].sort()).toEqual([48, 60]);
    expect(techniqueNoteOn(run, 36, 0, true)).toBe('partial');
    expect([...run.pending]).toEqual([60]); // the left hand's C3 took the C2
    expect(techniqueNoteOn(run, 72, 10, true)).toBe('step');
  });

  it('never times a step before the one it follows', () => {
    const run = techniqueStart(techniqueSteps(spec));
    techniqueNoteOn(run, 60, 1000);
    techniqueNoteOn(run, 62, 940); // an event time from another source, less a larger offset
    expect(run.onsets).toEqual([1000, 1000]);
  });

  it('wants two keys hands together, even with Accept any octave', () => {
    const run = techniqueStart(techniqueSteps({ ...spec, hands: 'both' }));
    expect(techniqueNoteOn(run, 60, 0, true)).toBe('partial');
    expect(techniqueNoteOn(run, 60, 10, true)).toBe('wrong'); // the same key again is not the other hand
    expect(techniqueNoteOn(run, 36, 20, true)).toBe('step');
    expect(techniqueNoteOn(run, 62, 250, true)).toBe('partial');
    expect(techniqueNoteOn(run, 50, 260, true)).toBe('step'); // a new step takes any key again
  });
});

describe('Wave 3A natural minor, authentic melodic minor, and thumb-crossing grading', () => {
  it('builds natural minor and authentic ascending/descending melodic minor with accurate spelling', () => {
    const nat = techniqueSteps({ kind: 'naturalMinor', tonicPc: 9, octaves: 1, hands: 'rh' }).slice(0, 8);
    expect(midis(nat, 'rh')).toEqual([69, 71, 72, 74, 76, 77, 79, 81]);
    expect(fingers(nat, 'rh')).toBe(SCALE_FINGERINGS.natural.rh[9]);

    const mel = techniqueSteps({ kind: 'melodicMinor', tonicPc: 9, octaves: 1, hands: 'rh' });
    expect(mel).toHaveLength(15);
    expect(midis(mel.slice(0, 8), 'rh')).toEqual([69, 71, 72, 74, 76, 78, 80, 81]);
    expect(midis(mel.slice(8), 'rh')).toEqual([79, 77, 76, 74, 72, 71, 69]);
    const upSpell = mel.slice(0, 8).map((s) => {
      const n = s.notes[0];
      const { letter, acc } = techniqueSpellDegree('melodicMinor', 9, n.degree, !!n.descending);
      return LETTERS[letter] + (acc === 1 ? '#' : acc === -1 ? 'b' : '');
    });
    const downSpell = mel.slice(8).map((s) => {
      const n = s.notes[0];
      const { letter, acc } = techniqueSpellDegree('melodicMinor', 9, n.degree, !!n.descending);
      return LETTERS[letter] + (acc === 1 ? '#' : acc === -1 ? 'b' : '');
    });
    expect(upSpell).toEqual(['A', 'B', 'C', 'D', 'E', 'F#', 'G#', 'A']);
    expect(downSpell).toEqual(['G', 'F', 'E', 'D', 'C', 'B', 'A']);
  });

  it('never assigns identical consecutive fingers on any 2-octave scale across all 12 tonics', () => {
    for (const kind of ['major', 'minor', 'naturalMinor', 'melodicMinor']) {
      for (const hands of ['rh', 'lh']) {
        for (let tonicPc = 0; tonicPc < 12; tonicPc += 1) {
          const steps = techniqueSteps({ kind, tonicPc, octaves: 2, hands });
          const f = fingers(steps, hands);
          for (let i = 1; i < f.length; i += 1) {
            expect(f[i], `${kind} ${hands} pc=${tonicPc} at ${i}: ${f}`).not.toBe(f[i - 1]);
          }
        }
      }
    }
  });

  it('places thumb (finger 1) strictly on white keys on melodic minor descending across all tonics', () => {
    const white = new Set([0, 2, 4, 5, 7, 9, 11]);
    for (let tonicPc = 0; tonicPc < 12; tonicPc++) {
      for (const octaves of [1, 2]) {
        for (const hands of ['rh', 'lh']) {
          const steps = techniqueSteps({ kind: 'melodicMinor', tonicPc, octaves, hands });
          for (const step of steps) {
            for (const note of step.notes) {
              if (note.descending === true && note.finger === 1) {
                expect(white.has(note.midi % 12)).toBe(true);
              }
            }
          }
        }
      }
    }
  });

  it('flags thumb-crossing bottlenecks separately from ordinary non-crossing hesitations', () => {
    const spec = { kind: 'major', tonicPc: 0, octaves: 1, hands: 'rh' };
    const thumbDelay = techniqueGrade(play(techniqueStart(techniqueSteps(spec)), 250, (index) => (index === 3 ? 150 : 0)));
    expect(thumbDelay.worstStep).toBe(3);
    expect(thumbDelay.worstCrossing).toBe(true);

    const upperDelay = techniqueGrade(play(techniqueStart(techniqueSteps(spec)), 250, (index) => (index === 5 ? 150 : 0)));
    expect(upperDelay.worstStep).toBe(5);
    expect(upperDelay.worstCrossing).toBe(false);
  });
});

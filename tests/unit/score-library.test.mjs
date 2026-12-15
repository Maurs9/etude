import { describe, expect, it } from 'vitest';
import {
  clipLibraryText,
  LibraryError,
  normalizeLibraryTags,
  validateLibraryDifficultyRating,
  validateLibraryLevel,
  validateLibraryMetadata,
  validateLibraryNotes,
  validateLibraryProgress,
  validateLibraryResume,
  validateLibraryStatus,
  validateLibraryTags,
} from '../../src/domain/score-library-store.ts';
import { recoverMusicXmlMetadata } from '../../src/domain/score-metadata.ts';
import { libraryText, libraryTranslations } from '../../src/locales/score-library.ts';

describe('MusicXML metadata recovery', () => {
  const parsed = { title: 'Nocturne', composer: 'Frédéric Chopin' };

  it('updates only the template fields when a score is reimported', () => {
    expect(recoverMusicXmlMetadata({ title: '  Untitled\nScore ', composer: 'Composer/Arranger' }, parsed)).toEqual(parsed);
    expect(recoverMusicXmlMetadata({ title: 'My title', composer: 'Composer / arranger' }, parsed))
      .toEqual({ title: 'My title', composer: parsed.composer });
    expect(recoverMusicXmlMetadata({ title: 'Untitled score', composer: '' }, parsed))
      .toEqual({ title: parsed.title, composer: '' });
    expect(recoverMusicXmlMetadata({ title: 'Untitled score no. 2', composer: 'My composer' }, parsed))
      .toEqual({ title: 'Untitled score no. 2', composer: 'My composer' });
  });
});

const resume = { position: 12.5, measure: '4', speed: 75, hands: 'lh', wait: true, metronome: false, view: 'cont', look: 'night', zoom: 1.2 };
describe('local library validation boundary', () => {
  it('keeps originals metadata as literal text and ignores extraneous properties', () => {
    expect(validateLibraryMetadata({ title: '<img src=x>', composer: 'Șostakovici', extra: 'not persisted' })).toEqual({ title: '<img src=x>', composer: 'Șostakovici' });
    expect(validateLibraryResume({ ...resume, extra: 'not persisted' })).toEqual(resume);
    expect(validateLibraryResume({ ...resume, recon: { hands: 'tracks', grid: 8, key: '-2:1', extra: true } })?.recon).toEqual({ hands: 'tracks', grid: 8, key: '-2:1' });
    expect(validateLibraryResume({ ...resume, recon: { hands: '60', grid: 2, key: 'auto' } })?.recon).toEqual({ hands: '60', grid: 2, key: 'auto' });
    expect(validateLibraryResume(null)).toBeNull();
  });
  it.each([null, [], {}, { title: 1, composer: '' }, { title: '', composer: null }, { title: 'x'.repeat(513), composer: '' }, { title: '\0', composer: '' }])('rejects malformed metadata %#', value => {
    expect(() => validateLibraryMetadata(value)).toThrow(LibraryError);
  });
  it.each([
    { position: -1 }, { position: NaN }, { position: Infinity }, { measure: 4 }, { measure: 'x'.repeat(129) },
    { speed: .75 }, { speed: 3 }, { speed: 73 }, { speed: 35 }, { speed: 130 }, { speed: '75' }, { hands: 'left' }, { wait: 1 }, { metronome: 'false' },
    { view: 'svg' }, { look: 'dark' }, { zoom: 0 }, { zoom: 100 },
    { recon: 'bad' }, { recon: { hands: 'split', grid: 4, key: 'auto' } }, { recon: { hands: 'auto', grid: 16, key: 'auto' } },
    { recon: { hands: 'auto', grid: 4, key: '9:0' } },
  ])('rejects malformed checkpoints %#', patch => {
    expect(() => validateLibraryResume({ ...resume, ...patch })).toThrow(LibraryError);
  });
  it('allows fit, page, cont, and fall layout views in checkpoints', () => {
    for (const view of ['fit', 'page', 'cont', 'fall']) {
      expect(validateLibraryResume({ ...resume, view }).view).toBe(view);
    }
  });
  it.each([40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 120, 125])('stores speed as the supported percent %s', speed => {
    expect(validateLibraryResume({ ...resume, speed }).speed).toBe(speed);
  });
  it('normalizes and validates optional level and tags', () => {
    expect(validateLibraryLevel(undefined)).toBeUndefined();
    expect(validateLibraryLevel(null)).toBeUndefined();
    expect(validateLibraryLevel('   ')).toBeUndefined();
    expect(validateLibraryLevel('  Level 2  ')).toBe('Level 2');
    expect(validateLibraryTags(undefined)).toBeUndefined();
    expect(validateLibraryTags(null)).toBeUndefined();
    expect(validateLibraryTags(['', '  '])).toBeUndefined();
    expect(validateLibraryTags([' Bach ', 'Examen', 'bach', 'Studiu'])).toEqual(['Bach', 'Examen', 'Studiu']);
  });
  it.each([123, {}, [], 'x'.repeat(65), 'bad\0level'])('rejects invalid level %#', value => {
    expect(() => validateLibraryLevel(value)).toThrow(LibraryError);
  });
  it.each(['not-array', {}, [123], ['x'.repeat(65)], ['bad\0tag'], Array.from({ length: 21 }, (_, i) => `tag-${i}`)])('rejects invalid tags %#', value => {
    expect(() => validateLibraryTags(value)).toThrow(LibraryError);
  });
  it('cuts long text to the stored limit without leaving half of a surrogate pair', () => {
    expect(clipLibraryText('short', 512)).toBe('short');
    expect(clipLibraryText('x'.repeat(600), 512)).toHaveLength(512);
    // '𝄞' is two UTF-16 units; placed at units 511-512 its high surrogate would be the 512th unit.
    const straddling = 'x'.repeat(511) + '𝄞' + 'y'.repeat(10);
    expect(clipLibraryText(straddling, 512)).toBe('x'.repeat(511));
    const whole = 'x'.repeat(510) + '𝄞' + 'y'.repeat(10);
    expect(clipLibraryText(whole, 512)).toBe('x'.repeat(510) + '𝄞');
  });
  it('normalizes entered tags to what the store accepts, in entered order', () => {
    const long = 'L'.repeat(80);
    const entered = [' Bach ', '', 'bach', long, ...Array.from({ length: 22 }, (_, i) => `tag-${i}`), 'BACH'];
    const tags = normalizeLibraryTags(entered);
    expect(tags).toEqual(['Bach', 'L'.repeat(64), ...Array.from({ length: 18 }, (_, i) => `tag-${i}`)]);
    expect(validateLibraryTags(tags)).toEqual(tags);
    expect(normalizeLibraryTags(['x'.repeat(63) + '𝄞'])).toEqual(['x'.repeat(63)]);
    expect(normalizeLibraryTags([' ', ''])).toEqual([]);
  });
  it('library metadata from a long-titled score is cut to what the store accepts', async () => {
    const { anLibraryMetadata } = await import('../../src/features/score-player/score-state.ts');
    const title = 'T'.repeat(600);
    const source = { kind: 'midi', title, label: title, parsed: { ppq: 480, format: 1, tracks: 1, names: [], notes: [], meta: [] } };
    const metadata = anLibraryMetadata(source);
    expect(metadata.title).toHaveLength(512);
    expect(validateLibraryMetadata(metadata)).toEqual({ title: 'T'.repeat(512), composer: '' });
    expect(source.title).toBe(title);
  });
  it('normalizes and validates optional status, progress and notes', () => {
    expect(validateLibraryStatus(undefined)).toBeUndefined();
    expect(validateLibraryStatus(null)).toBeUndefined();
    expect(validateLibraryStatus('')).toBeUndefined();
    expect(validateLibraryStatus('in_progress')).toBe('in_progress');
    expect(validateLibraryStatus('mastered')).toBe('mastered');
    expect(validateLibraryProgress(undefined)).toBeUndefined();
    expect(validateLibraryProgress(null)).toBeUndefined();
    expect(validateLibraryProgress(0)).toBe(0);
    expect(validateLibraryProgress(65)).toBe(65);
    expect(validateLibraryProgress(100)).toBe(100);
    expect(validateLibraryNotes(undefined)).toBeUndefined();
    expect(validateLibraryNotes(null)).toBeUndefined();
    expect(validateLibraryNotes('   ')).toBeUndefined();
    expect(validateLibraryNotes('  Hands separate bars 1-8  ')).toBe('Hands separate bars 1-8');
  });
  it.each(['paused', 'done', 1, {}])('rejects invalid status %#', value => {
    expect(() => validateLibraryStatus(value)).toThrow(LibraryError);
  });
  it.each([-1, 101, 50.5, NaN, Infinity, '50'])('rejects invalid progress %#', value => {
    expect(() => validateLibraryProgress(value)).toThrow(LibraryError);
  });
  it.each([123, {}, [], 'x'.repeat(1001), 'bad\0note'])('rejects invalid notes %#', value => {
    expect(() => validateLibraryNotes(value)).toThrow(LibraryError);
  });
  it('validates v1 and v2 difficulty ratings and ignores unknown future versions', () => {
    expect(validateLibraryDifficultyRating(undefined)).toBeUndefined();
    expect(validateLibraryDifficultyRating({ version: 3, stars: 2 })).toBeUndefined();
    expect(validateLibraryDifficultyRating({
      version: 1, stars: 2.5, startingBpm: 90, assessment: { referenceBpm: 90, tempoFallback: false },
    })).toEqual({
      version: 1, stars: 2.5, startingBpm: 90, assessment: { referenceBpm: 90, tempoFallback: false },
    });
    const validV2 = {
      version: 2,
      stars: 4.2,
      startingBpm: 120,
      appliedEnduranceStars: 0.3,
      spanAlert: true,
      assessment: {
        referenceBpm: 120,
        tempoFallback: false,
        tempoSource: 'written',
        voiceSource: 'written',
        handSource: 'written',
        estimatorVersion: 2,
        profileId: 'default',
      },
      axes: { motor: 4.5, rhythm: 3.1, bimanual: 3.8, texture: 2.9, reading: 3.2 },
      drivers: { motor: ['speed', 'wide_span'], reading: ['pattern_unpredictability'] },
    };
    const validV3 = {
      ...validV2,
      assessment: { ...validV2.assessment, estimatorVersion: 3 },
      drivers: {
        motor: ['speed', 'wide_span', 'double_notes', 'polyphonic_fingers'],
        bimanual: ['split_attention'],
        texture: ['pedal_control'],
        reading: ['pattern_unpredictability'],
      },
    };
    expect(validateLibraryDifficultyRating(validV2)).toEqual(validV2);
    expect(validateLibraryDifficultyRating(validV3)).toEqual(validV3);
    expect(() => validateLibraryDifficultyRating({ ...validV2, appliedEnduranceStars: 0.8 })).toThrow(LibraryError);
    expect(() => validateLibraryDifficultyRating({ ...validV2, appliedEnduranceStars: 0.15 })).toThrow(LibraryError);
    expect(() => validateLibraryDifficultyRating({ ...validV2, drivers: { motor: ['not_a_driver'] } })).toThrow(LibraryError);
    expect(() => validateLibraryDifficultyRating({
      ...validV2, assessment: { ...validV2.assessment, estimatorVersion: 1 },
    })).toThrow(LibraryError);
    expect(() => validateLibraryDifficultyRating({
      ...validV2, assessment: { ...validV2.assessment, profileId: 'bad!' },
    })).toThrow(LibraryError);
  });
});

describe('library localized copy', () => {
  for (const [language, copy] of Object.entries(libraryTranslations)) {
    it(`${language}: every label and placeholder is present`, () => {
      expect(Object.keys(copy).sort()).toEqual(Object.keys(libraryTranslations.en).sort());
      for (const [key, text] of Object.entries(copy)) {
        expect(text.trim(), key).not.toBe('');
        const filled = libraryText(language, key, {
          count: 2, title: 'Test', date: 'Today', measure: '4', time: '0:12',
          added: 2, duplicates: 1, errors: 0, best: 92, group: 'Bach', level: '2',
          progress: 65, notes: 'Legato', status: 'In progress', score: 42, bars: '6–9',
          before: 'Level 2', after: 'Level 3', same: 3, skipped: 1, rating: '3.5', bonus: '0.3',
        });
        expect(filled, key).not.toMatch(/\{\w+\}/);
      }
    });
  }
  it('falls back to English for unsupported languages without dropping counts', () => {
    expect(libraryText('unknown', 'heading', { count: 2 })).toBe('My Library (2)');
  });
});

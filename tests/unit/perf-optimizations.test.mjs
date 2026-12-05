import { afterEach, describe, expect, it, vi } from 'vitest';
import { PianoBank } from '../../src/domain/audio.ts';
import { createPersistence } from '../../src/app/persistence.ts';
import { PTT_KEY, PTT_SCHEMA } from '../../src/domain/storage.ts';
import { filterAndSortLibraryItems } from '../../src/features/score-library/library-query.ts';
import { createAutoRatingController } from '../../src/features/score-library/library-actions.ts';
import {
  SRT_BOOK_PIECES,
  srtBookId,
  srtBookTally,
  srtNormalizeBookState,
  srtPiecesRead,
} from '../../src/sight-reading/book-stats.ts';
import {
  SRT_LEDGER_KEY,
  srtCreateLedger,
  srtLedgerUpdate,
  srtReadLedger,
} from '../../src/sight-reading/ledger.ts';

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('performance optimization invariants', () => {
  it('limits concurrent sample decodes in PianoBank.ensure()', async () => {
    const keys = [48, 51, 54, 57, 60, 63, 66, 69, 72, 75, 78, 81, 84];
    const urls = Object.fromEntries(keys.map(k => [k, `/${k}.mp3`]));
    let inflight = 0;
    let peak = 0;
    const context = {
      decodeAudioData: vi.fn(async () => ({ duration: 1, numberOfChannels: 1, length: 128 })),
    };
    const fetchMock = vi.fn(async () => {
      inflight++;
      peak = Math.max(peak, inflight);
      await new Promise(resolve => setTimeout(resolve, 5));
      inflight--;
      return { ok: true, arrayBuffer: async () => new ArrayBuffer(16) };
    });
    vi.stubGlobal('fetch', fetchMock);
    const bank = new PianoBank(keys, urls, () => context, () => {});
    const ok = await bank.ensure(keys);
    expect(ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(keys.length);
    expect(peak).toBeLessThanOrEqual(4);
    expect(peak).toBeGreaterThan(1);
  });

  it('memoizes normalized search haystacks and reflects metadata edits in library-query', () => {
    const item = {
      id: '1',
      name: 'prelude.xml',
      title: 'Prelude in C',
      composer: 'Bach',
      size: 100,
      addedAt: 1,
      lastOpenedAt: null,
      favorite: false,
      resume: null,
      tags: ['Baroque'],
      notes: 'Left hand legato',
    };
    const state = {
      query: 'legato',
      filter: 'all',
      sort: 'added',
      composerFilter: '',
      tagFilter: '',
      group: 'none',
      totalRange: null,
      axis: null,
      axisRange: null,
      locale: 'en',
    };
    const labels = {
      noComposer: 'No composer',
      untagged: 'Untagged',
      unrated: 'Unrated',
      status: { in_progress: 'In progress', mastered: 'Mastered', none: 'Not started' },
    };
    expect(filterAndSortLibraryItems([item], new Map(), state, labels)).toHaveLength(1);
    item.notes = 'Staccato articulation';
    expect(filterAndSortLibraryItems([item], new Map(), state, labels)).toHaveLength(0);
    expect(filterAndSortLibraryItems([item], new Map(), { ...state, query: 'staccato' }, labels)).toHaveLength(1);
  });

  it('suspends automatic library difficulty rating when the Pieces view is inactive', async () => {
    let active = false;
    const difficulty = vi.fn(async () => null);
    vi.stubGlobal('document', { hidden: false });
    vi.stubGlobal('window', { setTimeout, clearTimeout });
    const item = {
      id: 'piece-1',
      name: 'a.xml',
      title: 'Piece A',
      composer: '',
      size: 10,
      addedAt: 1,
      lastOpenedAt: null,
      favorite: false,
      resume: null,
    };
    const ctrl = createAutoRatingController({
      host: {
        language: () => 'en',
        inspect: async () => ({ title: 'Piece A', composer: '' }),
        difficulty,
        open: async () => true,
        flush: async () => {},
        isActive: () => active,
      },
      estimates: new Map(),
      getItems: () => [item],
      isBusy: () => false,
      ratingAffectsResults: () => false,
      updateRowRating: () => {},
      renderPreservingFocus: () => {},
      refresh: async () => {},
      run: async fn => fn(),
      notice: () => {},
      getStatusKey: () => undefined,
    });

    ctrl.queueAutomaticRatings();
    await new Promise(resolve => setTimeout(resolve, 20));
    expect(difficulty).not.toHaveBeenCalled();

    // Activate, queue, then suspend before the timer fires.
    active = true;
    ctrl.queueAutomaticRatings();
    ctrl.suspendAutomaticRatings();
    await new Promise(resolve => setTimeout(resolve, 20));
    expect(difficulty).not.toHaveBeenCalled();
  });

  it('computes sight-reading book tallies purely via book-stats without piece generators', async () => {
    const { readFileSync } = await import('node:fs');
    const raw = {
      v: 2,
      level: 2,
      focusKey: 'G',
      pieces: {
        [srtBookId(2, 1)]: { best: 92, stars: 3, tries: 1, first: 92 },
        [srtBookId(2, 3)]: { best: 80, stars: 2, tries: 2, first: 75 },
      },
      days: ['2026-12-04'],
    };
    const state = srtNormalizeBookState(raw);
    expect(SRT_BOOK_PIECES).toBe(96);
    expect(srtBookTally(state, 2)).toEqual({ done: 2, next: 2 });
    expect(srtPiecesRead(state)).toBe(2);
    for (const rel of ['../../src/features/progress/index.ts', '../../src/domain/reading-stats-view.ts']) {
      const source = readFileSync(new URL(rel, import.meta.url), 'utf8');
      expect(source).not.toMatch(/features\/read|reading-drills|sight-reading\/book\.js|book-prints/);
    }
  });

  it('marks needsBootSave false for up-to-date saves and true for legacy audioEngine saves', async () => {
    const store = new Map();
    const localStorageStub = {
      getItem: k => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, v),
      removeItem: k => store.delete(k),
    };
    vi.stubGlobal('localStorage', localStorageStub);
    vi.stubGlobal('navigator', { languages: ['en'], language: 'en' });
    vi.stubGlobal('window', { innerWidth: 1200, setTimeout, clearTimeout });

    const makePersistence = () => createPersistence({
      t: k => k,
      data: { srs: {}, history: {}, sheet: {}, settings: {} },
      lang: 'en',
      theme: 'auto',
      notation: 'letter',
      labelMode: 'c',
      localeRequest: 0,
      audioEngine: { tone: 'piano', masterVolume: 0.7, muted: false, localSynth: true, reverbWet: 0.1, applyOutputMix: () => {} },
      metro: { bpm: 90 },
      midiController: { restoreSavedDevice: () => {} },
      dock: { pref: true },
      ble: { saved: null },
      pwa: { sw: 'ready' },
      wake: { want: false },
      wakeSet: () => {},
      loadedFeatures: {},
      practice: null,
      read: null,
      scorePlayer: null,
      reloadingForRestore: false,
      todayN: () => 20000,
      freshData: () => ({ srs: {}, history: {}, sheet: {}, settings: {} }),
      restoreTrainerData: d => d,
      applyTheme: () => {},
      setLang: async () => true,
      applyNotation: () => {},
      applyLabels: () => {},
      reflectSettingsUI: () => {},
      calUi: () => {},
      calRecord: () => ({ latency: {} }),
      refreshToday: () => {},
      renderProgress: () => {},
      saveAll: () => {},
      syncWrite: () => {},
      syncPayload: () => ({ v: 3, schema: PTT_SCHEMA, audioEngine: 'recorded-piano-v2', data: {} }),
      scorePrefsNow: () => ({ scoreLook: 'paper', scoreHl: false, scoreLayout: 'page', scoreFallMode: 'score', scoreLayoutExplicit: false, anSide: { open: false, tab: 'now', w: 340 } }),
      setScorePrefs: () => {},
      defaultScoreLayoutForViewport: () => 'page',
      savedScoreView: () => null,
      anyLoadedFeatureBusy: () => false,
      view0: () => 'today',
      localeTag: () => 'en',
      isRuntimeLanguage: v => v === 'en',
      appAlert: async () => {},
      appConfirm: async () => false,
      storeApplyBackup: async () => {},
    });

    store.set(PTT_KEY, JSON.stringify({
      v: 3,
      schema: PTT_SCHEMA,
      audioEngine: 'recorded-piano-v2',
      lang: 'en',
      theme: 'dark',
      data: {},
    }));
    const upToDate = makePersistence();
    await upToDate.loadAll();
    expect(upToDate.needsBootSave()).toBe(false);

    store.set(PTT_KEY, JSON.stringify({
      v: 3,
      schema: PTT_SCHEMA,
      lang: 'en',
      data: {},
    }));
    const legacy = makePersistence();
    await legacy.loadAll();
    expect(legacy.needsBootSave()).toBe(true);
  });

  it('clears only the claimed exposure on finishAttempt while preserving unrelated exposures', async () => {
    const initial = srtCreateLedger();
    const record = {
      ...initial,
      exposures: {
        'fp-other': { firstSeenAt: 1, reason: 'listen' },
        'fp-target': {
          firstSeenAt: 2,
          reason: 'first-sight',
          claim: { attemptId: 'att-1', ownerTabId: 'tab-1', generation: initial.generation },
        },
      },
    };
    const values = new Map([[SRT_LEDGER_KEY, JSON.stringify(record)]]);
    const storage = {
      getItem: k => values.get(k) ?? null,
      setItem: (k, v) => values.set(k, v),
    };
    const result = await srtLedgerUpdate(storage, {
      type: 'finishAttempt',
      generation: initial.generation,
      attempt: {
        attemptId: 'att-1',
        fingerprint: 'fp-target',
        ownerTabId: 'tab-1',
        generation: initial.generation,
        status: 'completed',
        finishedAt: 100,
        scoringVersion: 1,
        N: 1, TP: 1, FP: 0, FN: 0, G: 1, Q: 0,
        lateOrEarlyCount: 0, restViolations: 0,
        pitchPrecision: 1, pitchRecall: 1, pitchF1: 100, rhythmAcc: 100, score: 100,
        stars: 3, perfect: true, meanOffsetMs: 0, meanAbsoluteOffsetMs: 0,
        noteResults: [{ expectedId: 'n', classification: 'good', matchedInputId: 'i', errorMs: 0 }],
        extraInputs: [],
        mixedInput: false,
      },
    });
    expect(result.ok).toBe(true);
    const saved = srtReadLedger(storage);
    expect(saved.exposures['fp-other']).toEqual({ firstSeenAt: 1, reason: 'listen' });
    expect(saved.exposures['fp-target']).toEqual({ firstSeenAt: 2, reason: 'first-sight' });
    expect(saved.attempts['att-1']?.status).toBe('completed');
  });
});

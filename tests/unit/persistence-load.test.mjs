import { afterEach, describe, expect, it, vi } from 'vitest';
import { createPersistence } from '../../src/app/persistence.ts';
import { SRT_LEDGER_KEY, srtCreateLedger } from '../../src/sight-reading/ledger.ts';

function memoryStorage(initial) {
  const m = new Map(Object.entries(initial));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: (k) => { m.delete(k); },
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
}

function makeDeps(overrides = {}) {
  const wakeSet = vi.fn();
  const saveAll = vi.fn();
  const syncWrite = vi.fn();
  return {
    data: { srs: {}, history: {}, settings: {}, sheet: {} },
    lang: 'en',
    notation: 'letter',
    theme: 'auto',
    labelMode: 'off',
    reloadingForRestore: false,
    strings: {},
    localeRequest: 0,
    audioEngine: { tone: 'piano', masterVolume: 1, muted: false, localSynth: false, reverbWet: 0, applyOutputMix: vi.fn() },
    midiController: { restoreSavedDevice: vi.fn() },
    metro: { bpm: 90 },
    dock: { pref: null },
    ble: { saved: null },
    pwa: { sw: '', err: '', prompt: null, installed: false },
    wake: { want: false, lock: null, busy: false, err: '', fails: 0, idle: false, last: 0, idleT: 0, gest: false },
    wakeSet,
    loadedFeatures: {},
    practice: null,
    read: null,
    todayN: () => 20500,
    view0: () => 'today',
    t: (k) => k,
    appAlert: vi.fn(async () => {}),
    appConfirm: vi.fn(async () => true),
    setLang: vi.fn(async () => {}),
    isRuntimeLanguage: (v) => ['en', 'ro'].includes(v),
    applyTheme: vi.fn(),
    applyNotation: vi.fn(),
    localeLoadError: vi.fn(),
    reflectSettingsUI: vi.fn(),
    refreshToday: vi.fn(),
    renderProgress: vi.fn(),
    anyLoadedFeatureBusy: () => false,
    freshData: () => ({ srs: {}, history: {}, settings: {}, sheet: {} }),
    restoreTrainerData: (d) => ({ srs: {}, history: {}, settings: {}, sheet: {}, ...d }),
    scorePrefsNow: () => ({ scoreLook: 'paper', scoreHl: true, scoreLayout: 'page', scoreFallMode: 'score', scoreLayoutExplicit: false, anSide: { open: false, tab: 'info', w: 320 } }),
    setScorePrefs: vi.fn(),
    savedScoreView: () => null,
    defaultScoreLayoutForViewport: () => 'page',
    buildKeyboard: vi.fn(),
    repaintHeld: vi.fn(),
    calUi: vi.fn(),
    calRecord: () => ({}),
    pwaStandalone: () => false,
    bleLive: () => false,
    bleName: () => '',
    syncWrite,
    storeApplyBackup: vi.fn(async () => {}),
    syncPayload: () => ({ v: 3, data: { totalReviews: 0 } }),
    saveAll,
    ...overrides,
  };
}

async function firstLoad(stored, language) {
  vi.stubGlobal('localStorage', memoryStorage(stored));
  vi.stubGlobal('navigator', { language });
  vi.stubGlobal('document', { getElementById: () => null });
  vi.stubGlobal('window', { innerWidth: 1200 });
  const deps = makeDeps();
  await createPersistence(deps).loadAll();
  return deps;
}

afterEach(() => { vi.unstubAllGlobals(); });

describe('first load on a Romanian browser', () => {
  it('keeps the notation migrated from the old v2 settings', async () => {
    const deps = await firstLoad({ 'ptt-settings-v2': JSON.stringify({ noteSys: 'german', vol: 0.4 }) }, 'ro-RO');
    expect(deps.notation).toBe('german');
    expect(deps.lang).toBe('ro');
  });

  it('defaults to Do-Re-Mi when there is nothing to migrate', async () => {
    const deps = await firstLoad({}, 'ro-RO');
    expect(deps.notation).toBe('solfege');
  });
});

describe('backupJson future-schema preservation', () => {
  it('preserves a newer embedded sightLedger when etude-sight-v1 is missing or older schema 1', () => {
    const futureLedger = { schemaVersion: 2, generation: 'gen-v2', exposures: { 'v2:piece': { firstSeenAt: 1, reason: 'first-sight' } } };
    const futureRecord = { v: 3, data: { totalReviews: 7, sightLedger: futureLedger } };

    vi.stubGlobal('localStorage', memoryStorage({ 'ptt-v3': JSON.stringify(futureRecord) }));
    vi.stubGlobal('document', { getElementById: () => null });
    const deps = makeDeps();
    const exportedWithoutKey = JSON.parse(createPersistence(deps).backupJson());
    expect(exportedWithoutKey.data.sightLedger).toEqual(futureLedger);

    const v1Ledger = { ...srtCreateLedger(), exposures: { 'v1:old': { firstSeenAt: 1, reason: 'practice' } } };
    vi.stubGlobal('localStorage', memoryStorage({
      'ptt-v3': JSON.stringify(futureRecord),
      [SRT_LEDGER_KEY]: JSON.stringify(v1Ledger),
    }));
    const exportedWithV1Key = JSON.parse(createPersistence(deps).backupJson());
    expect(exportedWithV1Key.data.sightLedger).toEqual(futureLedger);
  });

  it('preserves a newer ptt-v3 schema record verbatim without injecting a schema-1 sightLedger', () => {
    const futureSchemaRecord = { v: 3, schema: 99, data: { totalReviews: 12, futureField: 'keep-me' } };
    const v1Ledger = srtCreateLedger();
    vi.stubGlobal('document', { getElementById: () => null });
    const deps = makeDeps();

    vi.stubGlobal('localStorage', memoryStorage({ 'ptt-v3': JSON.stringify(futureSchemaRecord) }));
    expect(JSON.parse(createPersistence(deps).backupJson())).toEqual(futureSchemaRecord);

    vi.stubGlobal('localStorage', memoryStorage({
      'ptt-v3': JSON.stringify(futureSchemaRecord),
      [SRT_LEDGER_KEY]: JSON.stringify(v1Ledger),
    }));
    expect(JSON.parse(createPersistence(deps).backupJson())).toEqual(futureSchemaRecord);
  });

  it('still exports a future etude-sight-v1 and schema-1 fallback for current-schema ptt-v3', () => {
    const currentRecord = { v: 3, data: { totalReviews: 3 } };
    const futureLedgerKey = { schemaVersion: 2, generation: 'gen-v2-key', exposures: { 'v2:key': { firstSeenAt: 5, reason: 'listen' } } };
    vi.stubGlobal('document', { getElementById: () => null });
    const deps = makeDeps();

    vi.stubGlobal('localStorage', memoryStorage({
      'ptt-v3': JSON.stringify(currentRecord),
      [SRT_LEDGER_KEY]: JSON.stringify(futureLedgerKey),
    }));
    expect(JSON.parse(createPersistence(deps).backupJson()).data.sightLedger).toEqual(futureLedgerKey);

    vi.stubGlobal('localStorage', memoryStorage({ 'ptt-v3': JSON.stringify(currentRecord) }));
    expect(JSON.parse(createPersistence(deps).backupJson()).data.sightLedger.schemaVersion).toBe(1);
  });
});

describe('syncPull validation and wake synchronization', () => {
  it('ignores a remote ptt-v3 record whose data.history is malformed', async () => {
    const initial = { v: 3, gen: '000000001a', data: { totalReviews: 4, history: { '20500': 2 } } };
    const storage = memoryStorage({ 'ptt-v3': JSON.stringify(initial) });
    vi.stubGlobal('localStorage', storage);
    vi.stubGlobal('navigator', { language: 'en-US' });
    vi.stubGlobal('document', { getElementById: () => null });
    vi.stubGlobal('window', { innerWidth: 1200 });
    const deps = makeDeps();
    const persistence = createPersistence(deps);
    await persistence.loadAll();

    storage.setItem('ptt-v3', JSON.stringify({ v: 3, gen: '000000002b', data: { totalReviews: 9, history: 'broken' } }));
    expect(persistence.syncPull()).toBe('');
    expect(deps.data.history).toEqual({ '20500': 2 });
  });

  it('sets wake.want directly on boot without calling wakeSet, and routes cross-tab swap through wakeSet({ save: false })', async () => {
    const initial = { v: 3, gen: '000000001a', wake: true, data: { totalReviews: 2 } };
    const storage = memoryStorage({ 'ptt-v3': JSON.stringify(initial) });
    vi.stubGlobal('localStorage', storage);
    vi.stubGlobal('navigator', { language: 'en-US' });
    vi.stubGlobal('document', { getElementById: () => null });
    vi.stubGlobal('window', { innerWidth: 1200 });
    const deps = makeDeps();
    const persistence = createPersistence(deps);

    await persistence.loadAll();
    expect(deps.wake.want).toBe(true);
    expect(deps.wakeSet).not.toHaveBeenCalled();

    storage.setItem('ptt-v3', JSON.stringify({ v: 3, gen: '000000002b', wake: false, data: { totalReviews: 3 } }));
    expect(persistence.syncPull()).toBe('swap');
    expect(deps.wakeSet).toHaveBeenLastCalledWith(false, { save: false });
    expect(deps.saveAll).not.toHaveBeenCalled();
    expect(deps.syncWrite).not.toHaveBeenCalled();

    storage.setItem('ptt-v3', JSON.stringify({ v: 3, gen: '000000003c', wake: true, data: { totalReviews: 4 } }));
    expect(persistence.syncPull()).toBe('swap');
    expect(deps.wakeSet).toHaveBeenLastCalledWith(true, { save: false });
    expect(deps.wakeSet).toHaveBeenCalledTimes(2);
    expect(deps.saveAll).not.toHaveBeenCalled();
    expect(deps.syncWrite).not.toHaveBeenCalled();
  });
});

import { readFile } from 'node:fs/promises';
import { describe, expect, it, vi } from 'vitest';
import { isBackupPayload, isHistoryMap, isImportableBackup, isRecord, legacySettings, migratePtt, parsePttV3, PTT_SCHEMA, pttSchema, readPttV3, restoreHistory, restoreProgressBackup, restoreSettings, restoreSrs, restoreSrsEntry, serializeProgressBackup, writePttV3 } from '../../src/domain/storage.ts';
import { SRT_LEDGER_KEY, srtCreateLedger, srtReadLedger } from '../../src/sight-reading/ledger.ts';

const fixture = name => readFile(new URL(`../fixtures/storage/${name}`, import.meta.url), 'utf8');

it('transfers the ledger in the backup, stores it once, and rolls back if the live write fails', async () => {
  const ledger = { ...srtCreateLedger(), exposures: { piece: { firstSeenAt: 1, reason: 'practice' } } };
  const transfer = parsePttV3(serializeProgressBackup({ v: 3, data: { totalReviews: 2 } }, ledger));
  expect(transfer.data.sightLedger).toEqual(ledger);
  const values = new Map();
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
  await expect(restoreProgressBackup(storage, transfer, () => { throw new Error('save changed'); })).rejects.toThrow('save changed');
  expect(values.has(SRT_LEDGER_KEY)).toBe(false);
  expect(readPttV3(storage)).toBeNull();
  await expect(restoreProgressBackup(storage, transfer, () => 'fresh')).resolves.toMatchObject({ ok: true });
  expect(readPttV3(storage).payload).toEqual({ v: 3, gen: 'fresh', data: { totalReviews: 2 } });
  expect(srtReadLedger(storage).exposures).toEqual(ledger.exposures);
});

it('preserves payload.data.sightLedger when serializeProgressBackup receives undefined ledger', () => {
  const futureLedger = { schemaVersion: 2, generation: 'gen-v2', exposures: { 'v2:piece': { firstSeenAt: 1, reason: 'first-sight' } } };
  const withFuture = { v: 3, data: { totalReviews: 5, sightLedger: futureLedger } };
  expect(JSON.parse(serializeProgressBackup(withFuture, undefined))).toEqual(withFuture);
  expect(JSON.parse(serializeProgressBackup(withFuture))).toEqual(withFuture);
  const withoutLedger = { v: 3, data: { totalReviews: 2 } };
  expect(JSON.parse(serializeProgressBackup(withoutLedger, undefined))).toEqual(withoutLedger);
  expect('sightLedger' in JSON.parse(serializeProgressBackup(withoutLedger, undefined)).data).toBe(false);
});

it('aborts restoreProgressBackup cleanly when prepare returns false, both with and without sightLedger', async () => {
  const currentLedger = { ...srtCreateLedger(), exposures: { kept: { firstSeenAt: 1, reason: 'practice' } } };
  const snapshotLedger = { ...srtCreateLedger(), exposures: { older: { firstSeenAt: 0, reason: 'listen' } } };
  const initialPtt = JSON.stringify({ v: 3, gen: 'g0', data: { totalReviews: 10 } });
  const initialLedgerRaw = JSON.stringify(currentLedger);
  const values = new Map([['ptt-v3', initialPtt], [SRT_LEDGER_KEY, initialLedgerRaw]]);
  const storage = {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
  };
  const nextGen = vi.fn(() => 'g1');

  const withLedgerBackup = parsePttV3(serializeProgressBackup({ v: 3, data: { totalReviews: 1 } }, snapshotLedger));
  await expect(restoreProgressBackup(storage, withLedgerBackup, nextGen, {
    replace: true,
    prepare: async () => false,
  })).resolves.toBeNull();
  expect(nextGen).not.toHaveBeenCalled();
  expect(values.get('ptt-v3')).toBe(initialPtt);
  expect(values.get(SRT_LEDGER_KEY)).toBe(initialLedgerRaw);

  const legacyBackup = { v: 3, data: { totalReviews: 1 } };
  await expect(restoreProgressBackup(storage, legacyBackup, nextGen, {
    replace: true,
    prepare: async () => false,
  })).resolves.toBeNull();
  expect(nextGen).not.toHaveBeenCalled();
  expect(values.get('ptt-v3')).toBe(initialPtt);

  const order = [];
  await expect(restoreProgressBackup(storage, withLedgerBackup, () => {
    order.push('commit');
    return 'g2';
  }, {
    replace: true,
    prepare: async () => {
      order.push('prepare');
      return true;
    },
  })).resolves.toMatchObject({ ok: true });
  expect(order).toEqual(['prepare', 'commit']);
  expect(readPttV3(storage)?.payload.gen).toBe('g2');
  expect(Object.keys(srtReadLedger(storage).exposures)).toEqual(['older']);
});

it('blocks restore when live etude-sight-v1 has a future schema and replaces ledger on snapshot restore', async () => {
  const futureValues = new Map([[SRT_LEDGER_KEY, JSON.stringify({ schemaVersion: 99, generation: 'gen-future' })]]);
  const futureStorage = {
    getItem: key => futureValues.get(key) ?? null,
    setItem: (key, value) => futureValues.set(key, value),
    removeItem: key => futureValues.delete(key),
  };
  await expect(restoreProgressBackup(futureStorage, { v: 3, data: { totalReviews: 9 } }, () => 'next')).resolves.toEqual({ ok: false, reason: 'unsupported' });
  expect(readPttV3(futureStorage)).toBeNull();

  const currentLedger = {
    ...srtCreateLedger(),
    exposures: {
      kept: { firstSeenAt: 1, reason: 'practice' },
      newer: { firstSeenAt: 2, reason: 'first-sight' },
    },
  };
  const snapshotLedger = {
    ...srtCreateLedger(),
    exposures: {
      kept: { firstSeenAt: 1, reason: 'practice' },
    },
  };
  const liveValues = new Map([[SRT_LEDGER_KEY, JSON.stringify(currentLedger)]]);
  const liveStorage = {
    getItem: key => liveValues.get(key) ?? null,
    setItem: (key, value) => liveValues.set(key, value),
    removeItem: key => liveValues.delete(key),
  };
  const snapshotBackup = parsePttV3(serializeProgressBackup({ v: 3, data: { totalReviews: 1 } }, snapshotLedger));
  await expect(restoreProgressBackup(liveStorage, snapshotBackup, () => 'snap-gen', { replace: true })).resolves.toMatchObject({ ok: true });
  expect(Object.keys(srtReadLedger(liveStorage).exposures)).toEqual(['kept']);
});

describe('ptt-v3 storage reader', () => {
  it('supplies scheduling defaults for legacy cards while keeping their progress', async () => {
    const payload = parsePttV3(await fixture('ptt-v3-legacy.json'));
    const current = { box: 5, ease: 2.6, due: 123, reps: 8, lapses: 2, last: 102 };
    expect(isRecord(current)).toBe(true);
    expect(restoreSrsEntry(null)).toEqual({ box: 0, ease: 2.3, due: 0, reps: 0, lapses: 0, last: 0 });
    expect(restoreSrs({ ...payload.data.srs, 'iv:2': current })).toEqual({
      'iv:1': { box: 2, ease: 2.3, due: 0, reps: 3, lapses: 0, last: 0 },
      'iv:2': current,
    });
  });

  it('accepts older valid saves and normalizes settings without changing data', async () => {
    const payload = parsePttV3(await fixture('ptt-v3-legacy.json'));
    expect(payload).not.toBeNull();
    expect(payload?.lang).toBe('ro');
    expect(payload?.data.srs).toHaveProperty('iv:1');
    expect(restoreSettings(payload?.data.settings)).toEqual({
      goal: 12,
      newPerDay: 5,
      allowInv: true,
      metronome: false,
      drone: false,
      earKeys: false,
      weakSpotInjection: false,
      anyOctave: false,
    });
  });

  it('rejects malformed, incompatible, and empty records', async () => {
    expect(parsePttV3(await fixture('ptt-v3-minimal.json'))).not.toBeNull();
    expect(parsePttV3(await fixture('ptt-settings-v2.json'))).toBeNull();
    expect(parsePttV3('{')).toBeNull();
    expect(isBackupPayload({ v: 2, data: {} })).toBe(false);
  });

  it('normalizes malformed local data.history while keeping strict validation for imports', () => {
    expect(isBackupPayload({ v: 3, data: {} })).toBe(true);
    expect(isBackupPayload({ v: 3, data: { history: {} } })).toBe(true);
    expect(isBackupPayload({ v: 3, data: { history: { '20500': 0, '20501': 7 } } })).toBe(true);
    expect(parsePttV3(JSON.stringify({ v: 3, data: { history: { '20500': 3 } } }))?.data.history).toEqual({ '20500': 3 });

    // Local saves with one bad history entry or a non-object history still parse so valid totalReviews/SRS are never quarantined or wiped.
    const partialCorrupt = { v: 3, data: { totalReviews: 77, srs: { 'iv:7': { box: 3, ease: 2.5, due: 20510, reps: 5, lapses: 0, last: 20500 } }, history: { '20500': 4, '20501': 'bad' } } };
    expect(isBackupPayload(partialCorrupt)).toBe(true);
    expect(parsePttV3(JSON.stringify(partialCorrupt))?.data.totalReviews).toBe(77);
    expect(parsePttV3(JSON.stringify({ v: 3, data: { totalReviews: 7, history: 'broken' } }))?.data.totalReviews).toBe(7);

    // Strict history validation still rejects every malformed history shape for external imports.
    const protoHistory = Object.defineProperty({}, '__proto__', { value: 1, enumerable: true });
    for (const bad of [
      'broken', null, [], 42, true,
      { '20500': '5' }, { '20500': Number.NaN }, { '20500': Number.POSITIVE_INFINITY },
      { '20500': -1 }, { '20500': null },
      protoHistory, { constructor: 1 }, { prototype: 1 },
    ]) {
      expect(isHistoryMap(bad)).toBe(false);
      expect(isImportableBackup({ v: 3, data: { history: bad } })).toBe(false);
    }

    // Future-schema saves bypass schema-1 nested validation so they are blocked as too-new rather than quarantined.
    const future = { v: 3, schema: 99, data: { history: 'v99-format' } };
    expect(parsePttV3(JSON.stringify(future))).toEqual(future);

    // restoreHistory normalizes non-records and strips only invalid/unsafe entries.
    expect(restoreHistory('broken')).toEqual({});
    expect(restoreHistory([])).toEqual({});
    const mixed = Object.defineProperty({ '20500': 4, '20501': 0, bad: 'x', neg: -2, inf: Infinity, constructor: 3 }, '__proto__', { value: 2, enumerable: true });
    expect(restoreHistory(mixed)).toEqual({ '20500': 4, '20501': 0 });
  });

  it('accepts legacy partial progress and rejects malformed maps before import', async () => {
    expect(isImportableBackup(JSON.parse(await fixture('ptt-v3-legacy.json')))).toBe(true);
    expect(isImportableBackup({ v: 3, data: { sheet: { w5rh: { best: 82, learned: true } } } })).toBe(true);
    expect(isImportableBackup({ v: 3, data: { lastBuiltinPiece: { id: 'clair', at: 1700000000000, measure: '12', speed: 70, elapsed: 18 } } })).toBe(true);
    for (const data of [{ sheet: null }, { sheet: { w5rh: true } }, { sheet: { w5rh: { best: '82' } } },
      { lastBuiltinPiece: null }, { lastBuiltinPiece: { id: 'clair', at: 'now' } }, { lastBuiltinPiece: { id: 12, at: 100 } }, { lastBuiltinPiece: { id: 'clair', at: 100, speed: '70' } },
      { learnRev: { keys: { best: '<img src=x onerror=alert(1)>' } } },
      { learnRev: { keys: { last: '19000' } } },
      { srs: { 'iv:1': null } }, { history: [] }, { history: 'broken' }, { history: { '20500': 'bad' } }, { history: { '20500': -1 } }, { reading: { lv: 'broken' } },
      { bestStreak: '7' }, { lastDrill: { n: '7' } }, { reading: { tot: { n: '7' } } },
      { reading: { nt: { 'iv:1': { ok: '7' } }, lv: {} } }, { reading: { lv: { x: { s: '7' } } } }]) {
      expect(isImportableBackup({ v: 3, data })).toBe(false);
    }
    expect(isImportableBackup({ v: 3, data: { learnRev: { keys: { last: 19000, n: 1, rv: 19007, best: 100 } } } })).toBe(true);
  });

  it('filters reserved object keys at every depth while retaining ordinary fields', () => {
    const data = Object.fromEntries([['__proto__', {}], ['totalReviews', 4], ['reading', { nt: { constructor: {}, prototype: {}, sample: { n: 1 } } }]]);
    expect(parsePttV3(JSON.stringify({ v: 3, data })).data).toEqual({ totalReviews: 4, reading: { nt: { sample: { n: 1 } } } });
  });

  it('reads and writes the browser record through a typed storage adapter', () => {
    const values = new Map([['ptt-v3', JSON.stringify({ v: 3, data: { settings: {} } })]]);
    const storage = {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    };
    const read = readPttV3(storage);
    expect(read?.payload.v).toBe(3);
    const raw = writePttV3(storage, { v: 3, data: { settings: { goal: 16 } } });
    expect(JSON.parse(raw).data.settings.goal).toBe(16);
    expect(legacySettings({ getItem: () => JSON.stringify({ noteSys: 'german' }), setItem: () => {} })?.noteSys).toBe('german');
  });
});

describe('ptt-v3 schema versions', () => {
  it('treats every saved fixture without a schema field as schema 1, the current one', async () => {
    expect(PTT_SCHEMA).toBe(1);
    for (const name of ['ptt-v3-legacy.json', 'ptt-v3-minimal.json']) {
      const payload = parsePttV3(await fixture(name));
      expect(pttSchema(payload)).toBe(1);
      expect(migratePtt(payload)).toEqual({ status: 'current', payload });
    }
    for (const schema of [0, -1, 1.5, '2', null]) expect(pttSchema({ v: 3, schema, data: {} })).toBe(1);
  });

  it('reports a record from a newer build without changing it', async () => {
    const raw = await fixture('ptt-v3-future-schema.json'), payload = parsePttV3(raw);
    expect(isBackupPayload(payload)).toBe(true);
    expect(migratePtt(payload)).toEqual({ status: 'too-new', schema: 99 });
    expect(payload).toEqual(JSON.parse(raw));
    const newer = { v: 3, schema: 99, data: { srs: [], sightLedger: { schemaVersion: 99 } } };
    expect(parsePttV3(JSON.stringify(newer))).toEqual(newer);
  });

  it('runs each upgrade step in order and stamps the new schema', () => {
    const steps = [
      p => ({ ...p, data: { ...p.data, step1: true } }),
      p => ({ ...p, data: { ...p.data, step2: p.data.step1 === true } }),
    ];
    const result = migratePtt({ v: 3, data: { totalReviews: 3 } }, steps);
    expect(result).toEqual({ status: 'migrated', from: 1, payload: { v: 3, schema: 3, data: { totalReviews: 3, step1: true, step2: true } } });
    expect(migratePtt({ v: 3, schema: 2, data: {} }, steps)).toMatchObject({ status: 'migrated', from: 2, payload: { schema: 3, data: { step2: false } } });
  });

  it('refuses an upgrade step that breaks the record', () => {
    expect(() => migratePtt({ v: 3, data: {} }, [() => ({ v: 2, data: {} })])).toThrow(/invalid record/);
  });
});


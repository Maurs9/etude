import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  SRT_MAX_ATTEMPTS,
  SRT_MAX_EXPOSURES,
  srtCreateLedger,
  srtLedgerUpdate,
  srtReadLedger,
} from '../../src/sight-reading/ledger.ts';

class MemoryStorage {
  constructor(value = null) {
    this.value = value;
  }
  getItem() {
    return this.value;
  }
  setItem(_key, value) {
    this.value = value;
  }
}

function emptyAttempt(overrides = {}) {
  return {
    attemptId: 'attempt-1',
    fingerprint: 'v1:test',
    ownerTabId: 'tab-a',
    generation: 'gen-a',
    status: 'completed',
    finishedAt: 1,
    scoringVersion: 1,
    N: 0,
    TP: 0,
    FP: 0,
    FN: 0,
    G: 0,
    Q: 0,
    lateOrEarlyCount: 0,
    restViolations: 0,
    pitchPrecision: null,
    pitchRecall: null,
    pitchF1: null,
    rhythmAcc: null,
    score: null,
    stars: 0,
    perfect: false,
    meanOffsetMs: null,
    meanAbsoluteOffsetMs: null,
    noteResults: [],
    extraInputs: [],
    ...overrides,
  };
}

describe('sight-reading iteration 4 ledger invariants', () => {
  it('accepts an identical terminal retry but rejects a conflicting retry', async () => {
    const storage = new MemoryStorage();
    const ledger = srtCreateLedger();
    const attempt = emptyAttempt({ generation: ledger.generation });
    storage.setItem('etude-sight-v1', JSON.stringify({
      ...ledger,
      exposures: {
        [attempt.fingerprint]: {
          firstSeenAt: 1,
          reason: 'first-sight',
          claim: { attemptId: attempt.attemptId, ownerTabId: attempt.ownerTabId, generation: ledger.generation },
        },
      },
    }));
    const first = await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt, generation: ledger.generation });
    const retry = await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt, generation: ledger.generation });
    const conflict = await srtLedgerUpdate(storage, {
      type: 'finishAttempt',
      attempt: { ...attempt, stars: 1 },
      generation: ledger.generation,
    });
    expect(first.ok).toBe(true);
    expect(retry).toEqual(first);
    expect(conflict).toMatchObject({ ok: false, reason: 'conflict' });
  });

  it('rejects stale imports after the local generation changes', async () => {
    const storage = new MemoryStorage();
    const original = srtCreateLedger();
    storage.setItem('etude-sight-v1', JSON.stringify(original));
    const reset = await srtLedgerUpdate(storage, { type: 'resetLedger' });
    expect(reset.ok).toBe(true);
    const current = srtReadLedger(storage);
    const imported = await srtLedgerUpdate(storage, {
      type: 'importLedger',
      imported: original,
      generation: original.generation,
    });
    expect(current.generation).not.toBe(original.generation);
    expect(imported).toMatchObject({ ok: false, reason: 'stale_generation' });
  });

  it('deduplicates a structurally identical imported attempt with reordered keys', async () => {
    const storage = new MemoryStorage();
    const ledger = srtCreateLedger();
    const attempt = emptyAttempt({ generation: ledger.generation });
    storage.setItem('etude-sight-v1', JSON.stringify({
      ...ledger,
      attempts: { [attempt.attemptId]: attempt },
    }));
    const reorderedAttempt = Object.fromEntries(Object.entries(attempt).reverse());
    const result = await srtLedgerUpdate(storage, {
      type: 'importLedger',
      imported: {
        ...ledger,
        attempts: { [attempt.attemptId]: reorderedAttempt },
      },
      generation: ledger.generation,
    });
    expect(result.ok).toBe(true);
    expect(Object.keys(srtReadLedger(storage).attempts)).toEqual([attempt.attemptId]);
  });

  it('persists interrupted terminal state and clears the claim', async () => {
    const storage = new MemoryStorage();
    const ledger = srtCreateLedger();
    const exposure = {
      firstSeenAt: 1,
      reason: 'first-sight',
      claim: { attemptId: 'attempt-interrupted', ownerTabId: 'tab-a', generation: ledger.generation },
    };
    storage.setItem('etude-sight-v1', JSON.stringify({ ...ledger, exposures: { 'v1:test': exposure } }));
    const result = await srtLedgerUpdate(storage, {
      type: 'abandonAttempt',
      attemptId: 'attempt-interrupted',
      ownerTabId: 'tab-a',
      generation: ledger.generation,
      status: 'interrupted',
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.ledger.attempts['attempt-interrupted'].status).toBe('interrupted');
      expect(result.ledger.exposures['v1:test'].claim).toBeUndefined();
    }
  });

  it('enforces exposure and attempt limits without silent overflow', async () => {
    const storage = new MemoryStorage();
    const ledger = srtCreateLedger();
    // A full record lets go of its oldest exposure to make room; it never grows past the limit.
    const exposures = Object.fromEntries(Array.from({ length: SRT_MAX_EXPOSURES }, (_, index) => [
      `v1:${index}`,
      { firstSeenAt: index, reason: 'listen' },
    ]));
    storage.setItem('etude-sight-v1', JSON.stringify({ ...ledger, exposures }));
    const exposureResult = await srtLedgerUpdate(storage, {
      type: 'recordExposure',
      fingerprint: 'v1:overflow',
      reason: 'listen',
      generation: ledger.generation,
    });
    expect(exposureResult).toMatchObject({ ok: true });
    expect(Object.keys(exposureResult.ledger.exposures)).toHaveLength(SRT_MAX_EXPOSURES);
    expect(exposureResult.ledger.exposures['v1:0']).toBeUndefined();
    expect(exposureResult.ledger.exposures['v1:1']).toBeDefined();
    expect(exposureResult.ledger.exposures['v1:overflow']).toMatchObject({ reason: 'listen' });

    // When nothing can go (every exposure was seen today), the record is still refused as full.
    const today = Object.fromEntries(Array.from({ length: SRT_MAX_EXPOSURES }, (_, index) => [
      `v1:${index}`,
      { firstSeenAt: Date.now(), reason: 'listen' },
    ]));
    storage.setItem('etude-sight-v1', JSON.stringify({ ...ledger, exposures: today }));
    expect(await srtLedgerUpdate(storage, {
      type: 'recordExposure',
      fingerprint: 'v1:overflow',
      reason: 'listen',
      generation: ledger.generation,
    })).toMatchObject({ ok: false, reason: 'quota' });

    const attempts = Object.fromEntries(Array.from({ length: SRT_MAX_ATTEMPTS }, (_, index) => [
      `attempt-${index}`,
      emptyAttempt({ attemptId: `attempt-${index}`, fingerprint: `v1:${index}`, generation: ledger.generation, finishedAt: index }),
    ]));
    const bounded = { ...ledger, attempts };
    storage.setItem('etude-sight-v1', JSON.stringify(bounded));
    const invalid = srtReadLedger(storage);
    expect(Object.keys(invalid.attempts).length).toBe(SRT_MAX_ATTEMPTS);
  });
});

describe('making room in a full exposure record', () => {
  const DAY = 24 * 60 * 60 * 1000;
  const NOW = new Date(2026, 5, 15, 14, 30).getTime();
  const START_OF_TODAY = new Date(2026, 5, 15).getTime();

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  function fullStorage(ledger, exposureAt) {
    const storage = new MemoryStorage();
    const exposures = Object.fromEntries(Array.from({ length: SRT_MAX_EXPOSURES }, (_, index) => [
      `v1:${index}`, exposureAt(index),
    ]));
    storage.setItem('etude-sight-v1', JSON.stringify({ ...ledger, exposures }));
    return storage;
  }

  function claimAt(ledger, fingerprint) {
    return { type: 'claimExposure', fingerprint, attemptId: `attempt-${fingerprint}`, ownerTabId: 'tab-a', generation: ledger.generation };
  }

  it('claims a new piece by letting go of the oldest exposure without a claim and not seen today', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(NOW);
    vi.stubGlobal('navigator', { locks: { request: (_name, opts, cb) => (typeof opts === 'function' ? opts({}) : cb({})) } });
    const ledger = srtCreateLedger();
    const storage = fullStorage(ledger, (index) => {
      // The oldest one is still claimed (an attempt in progress, perhaps in another tab): it stays.
      if (index === 0) return { firstSeenAt: 1, reason: 'first-sight', claim: { attemptId: 'running', ownerTabId: 'tab-b', generation: ledger.generation } };
      // The next oldest by first sight are kept in an order unlike their keys.
      if (index === 9) return { firstSeenAt: 2, reason: 'first-sight' };
      return { firstSeenAt: START_OF_TODAY - DAY + index, reason: 'listen' };
    });
    const result = await srtLedgerUpdate(storage, claimAt(ledger, 'v1:new'));
    expect(result).toMatchObject({ ok: true });
    const exposures = srtReadLedger(storage).exposures;
    expect(Object.keys(exposures)).toHaveLength(SRT_MAX_EXPOSURES);
    expect(exposures['v1:0'].claim.attemptId).toBe('running');
    expect(exposures['v1:9']).toBeUndefined();
    expect(exposures['v1:1']).toBeDefined();
    expect(exposures['v1:new']).toMatchObject({ firstSeenAt: NOW, reason: 'first-sight', claim: { attemptId: 'attempt-v1:new' } });
    // The next new piece lets go of the next oldest.
    expect(await srtLedgerUpdate(storage, claimAt(ledger, 'v1:newer'))).toMatchObject({ ok: true });
    expect(srtReadLedger(storage).exposures['v1:1']).toBeUndefined();
    expect(Object.keys(srtReadLedger(storage).exposures)).toHaveLength(SRT_MAX_EXPOSURES);
  });

  it('keeps every exposure seen since midnight and every claimed one, and then reports the record as full', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(NOW);
    vi.stubGlobal('navigator', { locks: { request: (_name, opts, cb) => (typeof opts === 'function' ? opts({}) : cb({})) } });
    const ledger = srtCreateLedger();
    const storage = fullStorage(ledger, (index) => index % 2
      ? { firstSeenAt: START_OF_TODAY + index, reason: 'listen' }
      : { firstSeenAt: index, reason: 'first-sight', claim: { attemptId: `running-${index}`, ownerTabId: 'tab-b', generation: ledger.generation } });
    const before = storage.getItem('etude-sight-v1');
    expect(await srtLedgerUpdate(storage, claimAt(ledger, 'v1:new'))).toEqual({ ok: false, reason: 'quota' });
    expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'v1:new', generation: ledger.generation })).toEqual({ ok: false, reason: 'quota' });
    expect(storage.getItem('etude-sight-v1')).toBe(before);
    // A piece already in the record is updated without making room.
    expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'v1:1', generation: ledger.generation })).toMatchObject({ ok: true });

    // One exposure from yesterday is enough for one more piece.
    const yesterday = fullStorage(ledger, (index) => index === 7
      ? { firstSeenAt: START_OF_TODAY - 1, reason: 'listen' }
      : { firstSeenAt: START_OF_TODAY + index, reason: 'listen' });
    expect(await srtLedgerUpdate(yesterday, claimAt(ledger, 'v1:new'))).toMatchObject({ ok: true });
    expect(srtReadLedger(yesterday).exposures['v1:7']).toBeUndefined();
    expect(await srtLedgerUpdate(yesterday, claimAt(ledger, 'v1:newer'))).toEqual({ ok: false, reason: 'quota' });
  });
});

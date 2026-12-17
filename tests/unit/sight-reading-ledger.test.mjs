import { describe, expect, it, vi } from 'vitest';
import {
  SRT_LEDGER_KEY,
  srtCreateLedger,
  srtImportLedgerTransaction,
  srtLedgerReadStatus,
  srtLedgerUpdate,
  srtReadLedger,
  srtReplaceLedgerTransaction,
  srtSerializeLedger,
} from '../../src/sight-reading/ledger.ts';

const parses = vi.hoisted(() => ({ count: 0 }));
vi.mock('../../src/core/safe-json.ts', async (importOriginal) => {
  const real = await importOriginal();
  return { ...real, parseJson: (text) => { parses.count += 1; return real.parseJson(text); } };
});

function storageWith(value) {
  const values = new Map([[SRT_LEDGER_KEY, JSON.stringify(value)]]);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, next) => values.set(key, next),
  };
}

function attempt({ attemptId, fingerprint, ownerTabId, generation, status = 'completed', finishedAt = 10 } = {}) {
  return {
    attemptId,
    fingerprint,
    ownerTabId,
    generation,
    status,
    finishedAt,
    scoringVersion: 1,
    N: 1,
    TP: 1,
    FP: 0,
    FN: 0,
    G: 1,
    Q: 0,
    lateOrEarlyCount: 0,
    restViolations: 0,
    pitchPrecision: 1,
    pitchRecall: 1,
    pitchF1: 100,
    rhythmAcc: 100,
    score: 100,
    stars: 3,
    perfect: true,
    meanOffsetMs: 0,
    meanAbsoluteOffsetMs: 0,
    noteResults: [{ expectedId: 'n', classification: 'good', matchedInputId: 'i', errorMs: 0 }],
    extraInputs: [],
  };
}

function claimedLedger() {
  const ledger = srtCreateLedger();
  return {
    ...ledger,
    exposures: {
      'v1:test': {
        firstSeenAt: 1,
        reason: 'first-sight',
        claim: { attemptId: 'attempt-1', ownerTabId: 'tab-1', generation: ledger.generation },
      },
    },
  };
}

describe('sight-reading ledger lifecycle', () => {
  it.each(['recordListen', 'recordExposure'])('keeps an active attempt claim across %s', async type => {
    const initial = claimedLedger(), generation = initial.generation;
    const fingerprint = 'v1:test';
    const storage = storageWith(initial);
    expect(await srtLedgerUpdate(storage, { type, fingerprint, generation, reason: 'learn' })).toMatchObject({ ok: true });
    expect(srtReadLedger(storage).exposures[fingerprint].claim).toEqual(initial.exposures[fingerprint].claim);
    const result = await srtLedgerUpdate(storage, {
      type: 'finishAttempt', generation,
      attempt: attempt({ attemptId: 'attempt-1', ownerTabId: 'tab-1', fingerprint, generation }),
    });
    expect(result).toMatchObject({ ok: true });
  });

  it('reads a corrupt ledger without replacing its bytes and quarantines it before a write', async () => {
    const storage = storageWith({});
    storage.setItem(SRT_LEDGER_KEY, '{corrupt');
    const ledger = srtReadLedger(storage);
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe('{corrupt');
    expect(storage.getItem(SRT_LEDGER_KEY + '-unreadable')).toBeNull();
    vi.stubGlobal('navigator', {
      locks: {
        request: (_name, opts, cb) => (typeof opts === 'function' ? opts({}) : cb({})),
      },
    });
    try {
      expect(await srtLedgerUpdate(storage, {
        type: 'recoverOrphanClaims', generation: ledger.generation,
      })).toMatchObject({ ok: true });
    } finally {
      vi.unstubAllGlobals();
    }
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe('{corrupt');
    expect(storage.getItem(SRT_LEDGER_KEY + '-unreadable')).toBeNull();
    expect(await srtLedgerUpdate(storage, {
      type: 'recordListen', fingerprint: 'piece', generation: ledger.generation,
    })).toMatchObject({ ok: true });
    expect(storage.getItem(SRT_LEDGER_KEY + '-unreadable')).toBe('{corrupt');
    expect(srtReadLedger(storage).generation).toMatch(/^gen-/);
    expect(srtReadLedger(storage).exposures.piece.reason).toBe('listen');
  });

  it('writes the ledger on orphan recovery only when a claim was orphaned', async () => {
    const initial = claimedLedger(), generation = initial.generation;
    const storage = storageWith(initial);
    const setItem = vi.spyOn(storage, 'setItem');
    let held = true;
    vi.stubGlobal('navigator', {
      locks: {
        // The ledger lock is always granted; the attempt's lease only once its tab let go of it.
        request: async (_name, opts, cb) => (typeof opts === 'function' ? opts({}) : cb(opts.ifAvailable && held ? null : {})),
      },
    });
    try {
      expect(await srtLedgerUpdate(storage, { type: 'recoverOrphanClaims', generation })).toMatchObject({ ok: true });
      expect(setItem).not.toHaveBeenCalled();
      held = false;
      expect(await srtLedgerUpdate(storage, { type: 'recoverOrphanClaims', generation })).toMatchObject({ ok: true });
      expect(setItem).toHaveBeenCalledTimes(1);
      expect(srtReadLedger(storage).attempts['attempt-1'].status).toBe('abandoned');
      expect(srtReadLedger(storage).revision).toBe(initial.revision + 1);
      expect(await srtLedgerUpdate(storage, { type: 'recoverOrphanClaims', generation })).toMatchObject({ ok: true });
      expect(setItem).toHaveBeenCalledTimes(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('parses the stored ledger once to update it, and again only when its text changed meanwhile', async () => {
    const initial = claimedLedger(), generation = initial.generation;
    const storage = storageWith(initial);
    let during = () => {};
    vi.stubGlobal('navigator', {
      locks: {
        // The attempt's lease is asked for with ifAvailable, after the ledger was read.
        request: async (_name, opts, cb) => {
          if (opts.ifAvailable) during();
          return cb({});
        },
      },
    });
    try {
      parses.count = 0;
      expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'piece', generation })).toMatchObject({ ok: true });
      expect(parses.count).toBe(1);
      // Text written while an orphaned claim was checked is read again before it is replaced.
      during = () => storage.setItem(SRT_LEDGER_KEY, '{broken');
      expect(await srtLedgerUpdate(storage, { type: 'recoverOrphanClaims', generation })).toMatchObject({ ok: true });
      expect(storage.getItem(SRT_LEDGER_KEY + '-unreadable')).toBe('{broken');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('preserves newer ledger bytes and disables only unsupported operations', async () => {
    const newer = JSON.stringify({ schemaVersion: 2, marker: 'keep-me', exposures: { future: true } });
    const storage = storageWith(JSON.parse(newer));
    const read = srtReadLedger(storage);
    expect(read.schemaVersion).toBe(1);
    expect(srtLedgerReadStatus(storage)).toBe('unsupported');
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe(newer);
    expect(await srtLedgerUpdate(storage, {
      type: 'claimExposure',
      fingerprint: 'v1:test',
      attemptId: 'attempt-1',
      ownerTabId: 'tab-1',
      generation: read.generation,
    })).toMatchObject({ ok: false, reason: 'unsupported' });
  });

  it('rejects array-shaped ledger records and invalid nested values', () => {
    const ledger = srtCreateLedger();
    const cases = [
      { ...ledger, prefs: [] },
      { ...ledger, sessions: [] },
      { ...ledger, exposures: [] },
      { ...ledger, attempts: [] },
      { ...ledger, prefs: { practiceHints: 'yes', lookAhead: false } },
      { ...ledger, sessions: { current: [] } },
      { ...ledger, exposures: { 'v1:test': { firstSeenAt: -1, reason: 'listen' } } },
      { ...ledger, attempts: { bad: { ...attempt({ attemptId: 'other', generation: ledger.generation }), N: 1.5 } } },
    ];
    for (const value of cases) {
      const storage = storageWith(value);
      expect(srtLedgerReadStatus(storage)).not.toBe('supported');
      expect(srtReadLedger(storage).schemaVersion).toBe(1);
    }
  });

  it('accepts an identical terminal retry after the claim was cleared', async () => {
    const initial = claimedLedger();
    const storage = storageWith(initial);
    const savedAttempt = attempt({
      attemptId: 'attempt-1',
      fingerprint: 'v1:test',
      ownerTabId: 'tab-1',
      generation: initial.generation,
    });
    const first = await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt: savedAttempt, generation: initial.generation });
    const second = await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt: savedAttempt, generation: initial.generation });
    const conflict = await srtLedgerUpdate(storage, {
      type: 'finishAttempt',
      attempt: { ...savedAttempt, finishedAt: 11 },
      generation: initial.generation,
    });
    expect(first.ok).toBe(true);
    expect(second.ok).toBe(true);
    expect(conflict).toEqual({ ok: false, reason: 'conflict' });
  });

  it('treats reordered terminal payload keys as the same attempt', async () => {
    const initial = claimedLedger();
    const storage = storageWith(initial);
    const savedAttempt = attempt({
      attemptId: 'attempt-1',
      fingerprint: 'v1:test',
      ownerTabId: 'tab-1',
      generation: initial.generation,
    });
    const first = await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt: savedAttempt, generation: initial.generation });
    const reorderedAttempt = Object.fromEntries(Object.entries(savedAttempt).reverse());
    const retry = await srtLedgerUpdate(storage, {
      type: 'finishAttempt',
      attempt: reorderedAttempt,
      generation: initial.generation,
    });
    expect(first.ok).toBe(true);
    expect(retry).toEqual(first);
  });

  it('rejects an import from the generation that a reset replaced', async () => {
    const oldLedger = srtCreateLedger();
    const storage = storageWith(oldLedger);
    const reset = await srtLedgerUpdate(storage, { type: 'resetLedger' });
    expect(reset.ok).toBe(true);
    const imported = await srtLedgerUpdate(storage, {
      type: 'importLedger',
      imported: oldLedger,
      generation: oldLedger.generation,
    });
    expect(imported).toEqual({ ok: false, reason: 'stale_generation' });
  });

  it('persists interrupted claims as terminal interrupted attempts', async () => {
    const initial = claimedLedger();
    const storage = storageWith(initial);
    const result = await srtLedgerUpdate(storage, {
      type: 'abandonAttempt',
      attemptId: 'attempt-1',
      ownerTabId: 'tab-1',
      status: 'interrupted',
      generation: initial.generation,
    });
    const ledger = srtReadLedger(storage);
    expect(result.ok).toBe(true);
    expect(ledger.attempts['attempt-1'].status).toBe('interrupted');
    expect(ledger.exposures['v1:test'].claim).toBeUndefined();
  });

  it('turns imported unfinished claims into abandoned attempts', async () => {
    const local = srtCreateLedger();
    const imported = srtCreateLedger();
    const importedAttempt = attempt({
      attemptId: 'attempt-imported',
      fingerprint: 'v1:imported',
      ownerTabId: 'tab-import',
      generation: imported.generation,
    });
    const importedLedger = {
      ...imported,
      attempts: { [importedAttempt.attemptId]: importedAttempt },
      exposures: {
        'v1:imported': {
          firstSeenAt: 2,
          reason: 'first-sight',
          claim: { attemptId: importedAttempt.attemptId, ownerTabId: importedAttempt.ownerTabId, generation: imported.generation },
        },
      },
    };
    const storage = storageWith(local);
    const result = await srtLedgerUpdate(storage, {
      type: 'importLedger',
      imported: importedLedger,
      generation: local.generation,
    });
    expect(result.ok).toBe(true);
    expect(srtReadLedger(storage).attempts['attempt-imported'].status).toBe('abandoned');
    expect(srtReadLedger(storage).exposures['v1:imported'].claim).toBeUndefined();
  });
});

/** An attempt with the per-note data of a level-7 piece (about 11 KB as JSON). */
function fullAttempt(index, generation) {
  return {
    ...attempt({ attemptId: `attempt-${index}`, fingerprint: `v1:piece-${index}`, ownerTabId: 'tab-1', generation, finishedAt: index }),
    N: 120, TP: 116, FP: 6, FN: 4, G: 100, Q: 16, perfect: false, stars: 2, score: 86.4, mixedInput: false,
    noteResults: Array.from({ length: 120 }, (_, n) => ({
      expectedId: `ev-${index}-${n}:0`, classification: n % 7 === 0 ? 'near' : 'good', matchedInputId: `input-${index}-${n}`, errorMs: n % 13 - 6.25,
    })),
    extraInputs: Array.from({ length: 6 }, (_, n) => ({ id: `extra-${index}-${n}`, midi: 60 + n, onMs: 1000.5 * n, offMs: 1000.5 * n + 240 })),
  };
}

const SUMMARY_FIELDS = ['attemptId', 'fingerprint', 'ownerTabId', 'generation', 'status', 'finishedAt', 'scoringVersion', 'N', 'TP', 'FP', 'FN', 'G', 'Q',
  'lateOrEarlyCount', 'restViolations', 'pitchPrecision', 'pitchRecall', 'pitchF1', 'rhythmAcc', 'score', 'stars', 'perfect', 'meanOffsetMs',
  'meanAbsoluteOffsetMs', 'mixedInput'];
const summary = value => Object.fromEntries(SUMMARY_FIELDS.map(key => [key, value[key]]));

describe('stored attempts keep their summary only', () => {
  it('stores a finished attempt without its per-note results and keeps every summary number', async () => {
    const initial = claimedLedger(), generation = initial.generation;
    const storage = storageWith(initial);
    const finished = { ...fullAttempt(1, generation), attemptId: 'attempt-1', fingerprint: 'v1:test' };
    expect(await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt: finished, generation })).toMatchObject({ ok: true });
    const stored = JSON.parse(storage.getItem(SRT_LEDGER_KEY)).attempts['attempt-1'];
    expect(stored.noteResults).toEqual([]);
    expect(stored.extraInputs).toEqual([]);
    expect(summary(stored)).toEqual(summary(finished));
    // The same attempt saved again (a retry with the full evaluation) is not a conflict.
    expect(await srtLedgerUpdate(storage, { type: 'finishAttempt', attempt: finished, generation })).toMatchObject({ ok: true });
  });

  it('accepts an old ledger with per-note data and writes it back compacted', async () => {
    const base = srtCreateLedger(), generation = base.generation;
    const attempts = Object.fromEntries(Array.from({ length: 3 }, (_, index) => [`attempt-${index}`, fullAttempt(index, generation)]));
    const old = { ...base, attempts };
    const storage = storageWith(old);
    expect(srtLedgerReadStatus(storage)).toBe('supported');
    const read = srtReadLedger(storage);
    expect(srtReadLedger(storage)).toBe(read);
    for (const [attemptId, value] of Object.entries(read.attempts)) {
      expect(value.noteResults).toEqual([]);
      expect(value.extraInputs).toEqual([]);
      expect(summary(value)).toEqual(summary(attempts[attemptId]));
    }
    expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'piece', generation })).toMatchObject({ ok: true });
    const written = JSON.parse(storage.getItem(SRT_LEDGER_KEY));
    expect(Object.values(written.attempts).every(value => value.noteResults.length === 0 && value.extraInputs.length === 0)).toBe(true);
    expect(Object.keys(written.attempts)).toEqual(Object.keys(attempts));
  });

  it('keeps 500 level-7-sized attempts far below 1 MB', async () => {
    const base = srtCreateLedger(), generation = base.generation;
    const attempts = Object.fromEntries(Array.from({ length: 500 }, (_, index) => [`attempt-${index}`, fullAttempt(index, generation)]));
    const old = { ...base, attempts };
    expect(JSON.stringify(attempts['attempt-7']).length).toBeGreaterThan(10_000);
    expect(JSON.stringify(old).length).toBeGreaterThan(5_000_000);
    const storage = storageWith(old);
    expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'piece', generation })).toMatchObject({ ok: true });
    const text = storage.getItem(SRT_LEDGER_KEY);
    expect(Object.keys(JSON.parse(text).attempts)).toHaveLength(500);
    expect(text.length).toBeLessThan(300_000);
  });
});

describe('replacing the ledger from a snapshot', () => {
  it('starts a new generation and records a claim that was in flight as abandoned', async () => {
    const live = srtCreateLedger();
    const storage = storageWith(live);
    const base = srtCreateLedger();
    const snapshot = {
      ...base,
      exposures: { 'v1:in-flight': { firstSeenAt: 1, reason: 'first-sight', claim: { attemptId: 'att-1', ownerTabId: 'tab-1', generation: base.generation } } },
    };
    await expect(srtReplaceLedgerTransaction(storage, snapshot, () => {})).resolves.toMatchObject({ ok: true });
    const restored = srtReadLedger(storage);
    expect(restored.generation).not.toBe(live.generation);
    expect(restored.exposures['v1:in-flight'].claim).toBeUndefined();
    expect(restored.attempts['att-1']).toMatchObject({ status: 'abandoned', generation: restored.generation });
    // A tab that still holds the replaced generation can no longer write into the restored history.
    await expect(srtLedgerUpdate(storage, { type: 'importLedger', imported: live, generation: live.generation }))
      .resolves.toEqual({ ok: false, reason: 'stale_generation' });
  });

  it('runs prepare under the exclusive ledger lock so concurrent writes are observed before replacement', async () => {
    let lockTail = Promise.resolve();
    const requestLock = vi.fn((_name, _opts, fn) => {
      const cb = typeof _opts === 'function' ? _opts : fn;
      const run = lockTail.then(() => cb());
      lockTail = run.then(() => undefined, () => undefined);
      return run;
    });
    vi.stubGlobal('navigator', { locks: { request: requestLock } });
    try {
      const live = { ...srtCreateLedger(), exposures: { 'v1:before': { firstSeenAt: 1, reason: 'practice' } } };
      const snapshot = { ...srtCreateLedger(), exposures: { 'v1:older': { firstSeenAt: 0, reason: 'listen' } } };
      const storage = storageWith(live);

      let releaseHolder;
      const holderAcquired = new Promise(resolve => {
        void navigator.locks.request('etude-sight-ledger-v1', { mode: 'exclusive' }, async () => {
          resolve();
          await new Promise(done => { releaseHolder = done; });
        });
      });
      await holderAcquired;

      let observedInPrepare = null;
      const tx = srtReplaceLedgerTransaction(storage, snapshot, () => {}, async () => {
        observedInPrepare = srtReadLedger(storage);
        return true;
      });

      // While tx is waiting for the exclusive lock, the lock holder commits a concurrent exposure.
      const updated = {
        ...live,
        revision: live.revision + 1,
        exposures: { ...live.exposures, 'v1:concurrent': { firstSeenAt: 2, reason: 'first-sight' } },
      };
      storage.setItem(SRT_LEDGER_KEY, JSON.stringify(updated));
      releaseHolder();

      const res = await tx;
      expect(res).toMatchObject({ ok: true });
      expect(observedInPrepare?.exposures['v1:concurrent']).toBeTruthy();
      expect(Object.keys(srtReadLedger(storage).exposures)).toEqual(['v1:older']);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('aborts cleanly without mutating storage when prepare returns false or throws', async () => {
    const live = { ...srtCreateLedger(), exposures: { 'v1:keep': { firstSeenAt: 1, reason: 'practice' } } };
    const snapshot = { ...srtCreateLedger(), exposures: { 'v1:other': { firstSeenAt: 2, reason: 'listen' } } };
    const storage = storageWith(live);
    const beforeRaw = storage.getItem(SRT_LEDGER_KEY);
    const commit = vi.fn();

    await expect(srtReplaceLedgerTransaction(storage, snapshot, commit, async () => false)).resolves.toBeNull();
    await expect(srtImportLedgerTransaction(storage, snapshot, commit, async () => false)).resolves.toBeNull();
    expect(commit).not.toHaveBeenCalled();
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe(beforeRaw);

    await expect(srtReplaceLedgerTransaction(storage, snapshot, commit, async () => {
      throw new Error('protected');
    })).rejects.toThrow('protected');
    expect(commit).not.toHaveBeenCalled();
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe(beforeRaw);
  });
});

describe('reading the stored ledger', () => {
  it('parses the same stored text once and reads a changed text again', () => {
    const first = srtCreateLedger();
    const storage = storageWith({ ...first, exposures: { seen: { firstSeenAt: 1, reason: 'listen' } } });
    parses.count = 0;
    const ledger = srtReadLedger(storage);
    expect(srtReadLedger(storage)).toBe(ledger);
    expect(srtLedgerReadStatus(storage)).toBe('supported');
    expect(srtReadLedger(storage).exposures.seen).toEqual({ firstSeenAt: 1, reason: 'listen' });
    expect(parses.count).toBe(1);

    // Another tab writes a different ledger: it is read, not the one remembered.
    const second = srtCreateLedger();
    storage.setItem(SRT_LEDGER_KEY, JSON.stringify(second));
    expect(srtReadLedger(storage).generation).toBe(second.generation);
    expect(srtReadLedger(storage).exposures).toEqual({});
    expect(parses.count).toBe(2);

    // Each storage keeps its own record.
    const other = storageWith(first);
    expect(srtReadLedger(other).generation).toBe(first.generation);
    expect(srtReadLedger(storage).generation).toBe(second.generation);

    // Unreadable text is reported the same way each time.
    storage.setItem(SRT_LEDGER_KEY, '{broken');
    expect(srtLedgerReadStatus(storage)).toBe('unsupported');
    expect(srtReadLedger(storage).exposures).toEqual({});
    expect(srtLedgerReadStatus(storage)).toBe('unsupported');
  });

  it('reads an update written through srtLedgerUpdate', async () => {
    const ledger = srtCreateLedger();
    const storage = storageWith(ledger);
    expect(srtReadLedger(storage).exposures.piece).toBeUndefined();
    expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'piece', generation: ledger.generation })).toMatchObject({ ok: true });
    expect(srtReadLedger(storage).exposures.piece?.reason).toBe('listen');
    expect(srtReadLedger(storage).revision).toBe(ledger.revision + 1);
  });
});

describe('writing the stored ledger', () => {
  it('serializes exactly as JSON.stringify, also after entries were remembered', async () => {
    const base = srtCreateLedger(), generation = base.generation;
    const ledger = {
      ...base,
      revision: 3,
      exposures: {
        // Integer-like keys come first in both, and escaped characters stay escaped.
        12: { firstSeenAt: 4, reason: 'listen' },
        'v1:"quoted"\\path\u2028': { firstSeenAt: 2, reason: 'first-sight' },
        'v1:é': { firstSeenAt: 3, reason: 'learn', claim: { attemptId: 'attempt-1', ownerTabId: 'tab-1', generation } },
        3: { firstSeenAt: 1, reason: 'listen' },
      },
      attempts: { 'attempt-0': attempt({ attemptId: 'attempt-0', ownerTabId: 'tab-1', fingerprint: '12', generation }) },
      sessions: { s: { nested: [1, 'two', { three: null }] } },
    };
    expect(srtSerializeLedger(ledger)).toBe(JSON.stringify(ledger));
    expect(srtSerializeLedger(ledger)).toBe(JSON.stringify(ledger));

    const storage = storageWith(ledger);
    const finished = await srtLedgerUpdate(storage, {
      type: 'finishAttempt', generation,
      attempt: { ...attempt({ attemptId: 'attempt-1', ownerTabId: 'tab-1', fingerprint: 'v1:é', generation }), mixedInput: true },
    });
    expect(finished).toMatchObject({ ok: true });
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe(JSON.stringify(finished.ledger));
    const listened = await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 3, generation });
    expect(storage.getItem(SRT_LEDGER_KEY)).toBe(JSON.stringify(listened.ledger));
    expect(JSON.parse(storage.getItem(SRT_LEDGER_KEY)).exposures['v1:é']).toEqual({ firstSeenAt: 3, reason: 'learn' });
  });

  it('does not parse again what this tab wrote, but reads what another tab wrote', async () => {
    const initial = claimedLedger(), generation = initial.generation;
    const storage = storageWith(initial);
    parses.count = 0;
    const written = await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'piece', generation });
    expect(parses.count).toBe(1);
    expect(srtReadLedger(storage)).toBe(written.ledger);
    expect(srtLedgerReadStatus(storage)).toBe('supported');
    const finished = await srtLedgerUpdate(storage, {
      type: 'finishAttempt', generation,
      attempt: attempt({ attemptId: 'attempt-1', ownerTabId: 'tab-1', fingerprint: 'v1:test', generation }),
    });
    expect(finished).toMatchObject({ ok: true });
    expect(srtReadLedger(storage)).toBe(finished.ledger);
    expect(parses.count).toBe(1);

    const other = { ...finished.ledger, revision: finished.ledger.revision + 1, exposures: {} };
    storage.setItem(SRT_LEDGER_KEY, JSON.stringify(other));
    expect(srtReadLedger(storage).revision).toBe(other.revision);
    expect(srtReadLedger(storage).exposures).toEqual({});
    expect(parses.count).toBe(2);
  });

  it('remembers nothing from a write that storage refused', async () => {
    const initial = claimedLedger(), generation = initial.generation;
    const storage = storageWith(initial);
    const before = srtReadLedger(storage);
    storage.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); };
    expect(await srtLedgerUpdate(storage, { type: 'recordListen', fingerprint: 'piece', generation })).toEqual({ ok: false, reason: 'storage' });
    expect(srtReadLedger(storage)).toBe(before);
    expect(srtReadLedger(storage).exposures.piece).toBeUndefined();
  });
});

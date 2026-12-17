import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SRT_LEDGER_KEY, SRT_LEDGER_LOCK } from '../../src/sight-reading/ledger.ts';

// Two tabs of one browser. Each tab reads localStorage from its own copy, and a write made in one tab reaches the
// other's copy later; Web Locks are kept in one place for both. The ledger lock alone does not make the second tab
// read what the first one wrote (measured in Chrome: the lock changes hands first in about one handover in ten).

const WRITTEN_PREFIX = 'etude-sight-ledger-v1-written:';
const PROPAGATION_LAG_MS = 5;
const START_TIME = new Date('2026-12-15T12:00:00Z');
// Asking the browser for its lock state is a round trip to another process, advancing controlled time by one tick.
const stepClock = () => vi.advanceTimersByTimeAsync(1);
const frozenTick = () => Promise.resolve();
const flushMicrotasks = async () => {
  await Promise.resolve();
  await Promise.resolve();
};

/** The browser's lock manager, shared by the tabs: exclusive and shared locks, granted in the order asked for. */
function lockManager({ ask = stepClock } = {}) {
  const held = [];
  const pending = [];
  const blocked = (request) => held.some((lock) => lock.name === request.name && (lock.mode === 'exclusive' || request.mode === 'exclusive'));
  const pump = () => {
    for (let index = 0; index < pending.length;) {
      const request = pending[index];
      if (blocked(request) || pending.slice(0, index).some((earlier) => earlier.name === request.name)) { index++; continue; }
      pending.splice(index, 1);
      const lock = { name: request.name, mode: request.mode };
      held.push(lock);
      const settle = (finish) => (value) => { held.splice(held.indexOf(lock), 1); pump(); finish(value); };
      Promise.resolve().then(() => request.callback(lock)).then(settle(request.resolve), settle(request.reject));
    }
  };
  return {
    queries: 0,
    held,
    request(name, options, callback) {
      const run = typeof options === 'function' ? options : callback;
      const mode = (typeof options === 'function' ? undefined : options.mode) ?? 'exclusive';
      return new Promise((resolve, reject) => {
        pending.push({ name, mode, callback: run, resolve, reject });
        pump();
      });
    },
    // The answer comes in a later turn of the page's event loop, in which a write on its way can be taken in.
    async query() {
      this.queries += 1;
      await ask();
      return {
        held: held.map((lock) => ({ name: lock.name, mode: lock.mode, clientId: 'client' })),
        pending: pending.map((request) => ({ name: request.name, mode: request.mode, clientId: 'client' })),
      };
    },
  };
}

/** What the browser has stored, and each tab's copy of it. A write reaches the other tabs after `PROPAGATION_LAG_MS`. */
function browserStorage() {
  const stored = new Map();
  const tabs = [];
  return {
    stored,
    tab() {
      const copy = new Map(stored);
      const tab = {
        copy,
        failWrites: false,
        getItem: (key) => copy.get(key) ?? null,
        setItem(key, value) {
          if (tab.failWrites) throw new DOMException('quota', 'QuotaExceededError');
          copy.set(key, value);
          stored.set(key, value);
          for (const other of tabs) if (other !== tab) setTimeout(() => other.copy.set(key, value), PROPAGATION_LAG_MS);
        },
        removeItem(key) {
          copy.delete(key);
          stored.delete(key);
          for (const other of tabs) if (other !== tab) setTimeout(() => other.copy.delete(key), PROPAGATION_LAG_MS);
        },
      };
      tabs.push(tab);
      return tab;
    },
  };
}

/** A tab's own copy of the ledger module: what it remembers (its write mark, its parsed text) is not shared. */
async function openTab() {
  vi.resetModules();
  return import('../../src/sight-reading/ledger.ts');
}

const claim = (fingerprint, who, generation) => ({
  type: 'claimExposure', fingerprint, attemptId: `attempt-${who}`, ownerTabId: `tab-${who}`, generation,
});

function finished(attemptId, fingerprint, ownerTabId, generation) {
  return {
    attemptId, fingerprint, ownerTabId, generation, status: 'completed', finishedAt: 10, scoringVersion: 1,
    N: 1, TP: 1, FP: 0, FN: 0, G: 1, Q: 0, lateOrEarlyCount: 0, restViolations: 0,
    pitchPrecision: 1, pitchRecall: 1, pitchF1: 100, rhythmAcc: 100, score: 100, stars: 3, perfect: true,
    meanOffsetMs: 0, meanAbsoluteOffsetMs: 0,
    noteResults: [{ expectedId: 'n', classification: 'good', matchedInputId: 'i', errorMs: 0 }],
    extraInputs: [], mixedInput: false,
  };
}

const writtenMarks = (locks) => locks.held.map((lock) => lock.name).filter((name) => name.startsWith(WRITTEN_PREFIX));

describe('sight-reading ledger across tabs whose stored copies lag behind the lock', () => {
  let locks;
  let browser;
  let tabA;
  let tabB;
  let storageA;
  let storageB;
  let generation;

  beforeEach(async () => {
    vi.useFakeTimers();
    vi.setSystemTime(START_TIME);
    locks = lockManager();
    vi.stubGlobal('navigator', { locks });
    browser = browserStorage();
    tabA = await openTab();
    tabB = await openTab();
    const ledger = tabA.srtCreateLedger();
    generation = ledger.generation;
    browser.stored.set(SRT_LEDGER_KEY, JSON.stringify(ledger));
    storageA = browser.tab();
    storageB = browser.tab();
  });

  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('lets only one of two tabs claim the same piece at the same moment', async () => {
    for (let round = 0; round < 20; round++) {
      const fingerprint = `v1:shared-${round}`;
      const [a, b] = await Promise.all([
        tabA.srtLedgerUpdate(storageA, claim(fingerprint, `a-${round}`, generation)),
        tabB.srtLedgerUpdate(storageB, claim(fingerprint, `b-${round}`, generation)),
      ]);
      expect([a.ok, b.ok].filter(Boolean)).toHaveLength(1);
      expect([a.reason, b.reason].filter(Boolean)).toEqual(['already_exposed']);
      const winner = a.ok ? `attempt-a-${round}` : `attempt-b-${round}`;
      expect(JSON.parse(browser.stored.get(SRT_LEDGER_KEY)).exposures[fingerprint].claim.attemptId).toBe(winner);
    }
    // Every claim is still there: no tab wrote over what the other had just written.
    const stored = JSON.parse(browser.stored.get(SRT_LEDGER_KEY));
    expect(Object.keys(stored.exposures)).toHaveLength(20);
    expect(stored.revision).toBe(20);
  });

  it('keeps a finished attempt when another tab writes right after it', async () => {
    await tabA.srtLedgerUpdate(storageA, claim('v1:piece', 'a', generation));
    const attempt = finished('attempt-a', 'v1:piece', 'tab-a', generation);
    const [finish, listen] = await Promise.all([
      tabA.srtLedgerUpdate(storageA, { type: 'finishAttempt', attempt, generation }),
      tabB.srtLedgerUpdate(storageB, { type: 'recordListen', fingerprint: 'v1:other', generation }),
    ]);
    expect(finish.ok).toBe(true);
    expect(listen.ok).toBe(true);
    const stored = JSON.parse(browser.stored.get(SRT_LEDGER_KEY));
    expect(stored.attempts['attempt-a'].status).toBe('completed');
    expect(stored.exposures['v1:other'].reason).toBe('listen');
    expect(stored.exposures['v1:piece'].claim).toBeUndefined();
  });

  it('rejects a write for the old generation right after another tab reset the ledger', async () => {
    const [reset, stale] = await Promise.all([
      tabA.srtLedgerUpdate(storageA, { type: 'resetLedger' }),
      tabB.srtLedgerUpdate(storageB, { type: 'recordExposure', fingerprint: 'v1:stale', reason: 'listen', generation }),
    ]);
    expect(reset.ok).toBe(true);
    expect(stale).toEqual({ ok: false, reason: 'stale_generation' });
    expect(JSON.parse(browser.stored.get(SRT_LEDGER_KEY)).exposures).toEqual({});
  });

  it('waits for a rolled-back import after the uncommitted write reached the other tab', async () => {
    const imported = { ...tabA.srtCreateLedger(), exposures: { 'v1:imported': { firstSeenAt: 1, reason: 'listen' } } };
    const [failed, next] = await Promise.allSettled([
      tabA.srtImportLedgerTransaction(storageA, imported, async () => {
        // Let the uncommitted import reach tabB before commit fails and triggers rollback.
        await vi.advanceTimersByTimeAsync(PROPAGATION_LAG_MS);
        expect(JSON.parse(storageB.getItem(SRT_LEDGER_KEY)).exposures['v1:imported']).toBeDefined();
        locks.queries = 0;
        throw new Error('progress write failed');
      }),
      tabB.srtLedgerUpdate(storageB, claim('v1:after', 'b', generation)),
    ]);
    expect(failed.status).toBe('rejected');
    expect(next.value.ok).toBe(true);
    // tabB had the uncommitted import and had to wait for the rollback write to arrive.
    expect(locks.queries).toBeGreaterThan(1);
    const stored = JSON.parse(browser.stored.get(SRT_LEDGER_KEY));
    expect(Object.keys(stored.exposures)).toEqual(['v1:after']);
    expect(stored.revision).toBe(1);
  });

  it('does not read an undone import during an async prepare when rollback writes are still in flight', async () => {
    const importedA = { ...tabA.srtCreateLedger(), exposures: { 'v1:undone': { firstSeenAt: 1, reason: 'listen' } } };
    const importedB = { ...tabB.srtCreateLedger(), exposures: { 'v1:kept': { firstSeenAt: 2, reason: 'listen' } } };
    let sawUndoneInPrepare = false;
    const [failed, next] = await Promise.allSettled([
      tabA.srtImportLedgerTransaction(storageA, importedA, () => { throw new Error('progress write failed'); }),
      tabB.srtImportLedgerTransaction(storageB, importedB, () => {}, async () => {
        sawUndoneInPrepare = Boolean(tabB.srtReadLedger(storageB).exposures['v1:undone']);
        return true;
      }),
    ]);
    expect(failed.status).toBe('rejected');
    expect(next.value.ok).toBe(true);
    expect(sawUndoneInPrepare).toBe(false);
    const stored = JSON.parse(browser.stored.get(SRT_LEDGER_KEY));
    expect(Object.keys(stored.exposures)).toEqual(['v1:kept']);
  });

  it('adds nothing to the stored ledger and still reads a save written before attempts recorded mixed input', async () => {
    const { mixedInput: _mixedInput, ...oldAttempt } = finished('attempt-old', 'v1:old', 'tab-old', generation);
    const oldSave = {
      schemaVersion: 1, generation, revision: 7,
      exposures: { 'v1:old': { firstSeenAt: 1, reason: 'first-sight' } },
      attempts: { 'attempt-old': oldAttempt },
      prefs: { practiceHints: true, lookAhead: false },
      sessions: {},
    };
    browser.stored.set(SRT_LEDGER_KEY, JSON.stringify(oldSave));
    const storage = browser.tab();
    const result = await tabA.srtLedgerUpdate(storage, claim('v1:new', 'a', generation));
    expect(result.ok).toBe(true);
    expect([...browser.stored.keys()]).toEqual([SRT_LEDGER_KEY]);
    const stored = JSON.parse(browser.stored.get(SRT_LEDGER_KEY));
    expect(Object.keys(stored)).toEqual(Object.keys(oldSave));
    expect(stored.revision).toBe(8);
    // Normalized as it is written: mixed input added, per-note data dropped (stored attempts keep their summary only).
    expect(stored.attempts['attempt-old']).toEqual({ ...oldAttempt, mixedInput: false, noteResults: [], extraInputs: [] });
    expect(stored.exposures['v1:old']).toEqual(oldSave.exposures['v1:old']);
    // The same text the module wrote before: one JSON object, readable by an older copy of the app.
    expect(browser.stored.get(SRT_LEDGER_KEY)).toBe(JSON.stringify(stored));
  });

  it('holds one mark for its last write and lets it go after five seconds', async () => {
    locks = lockManager({ ask: frozenTick });
    vi.stubGlobal('navigator', { locks });
    await tabA.srtLedgerUpdate(storageA, claim('v1:first', 'a1', generation));
    const first = writtenMarks(locks);
    expect(first).toHaveLength(1);
    expect(first[0]).toMatch(new RegExp(`^${WRITTEN_PREFIX}\\d+:1:\\d+:${generation}$`));
    await tabA.srtLedgerUpdate(storageA, claim('v1:second', 'a2', generation));
    const second = writtenMarks(locks);
    expect(second).toHaveLength(1);
    expect(second[0]).not.toBe(first[0]);
    // An update that writes nothing leaves the mark as it is.
    expect(await tabA.srtLedgerUpdate(storageA, claim('v1:second', 'a3', generation))).toEqual({ ok: false, reason: 'already_exposed' });
    expect(writtenMarks(locks)).toEqual(second);
    await vi.advanceTimersByTimeAsync(4999);
    expect(writtenMarks(locks)).toEqual(second);
    await vi.advanceTimersByTimeAsync(1);
    expect(writtenMarks(locks)).toEqual([]);
    expect(locks.held).toEqual([]);
  });

  it('goes on with what the tab has when the marked write never arrives and ignores malformed marks', async () => {
    const hold = (name) => {
      let release;
      void locks.request(name, { mode: 'shared' }, () => new Promise((done) => { release = done; }));
      return () => release();
    };
    const releaseBad1 = hold(`${WRITTEN_PREFIX}not-a-time:99:1:${generation}`);
    const releaseBad2 = hold(`${WRITTEN_PREFIX}${Date.now()}:`);
    const releaseBad3 = hold(`${WRITTEN_PREFIX}${Date.now()}:rollback:`);

    // Written more than a second ago: only what is already on its way is waited for.
    let release = hold(`${WRITTEN_PREFIX}${Date.now() - 2000}:99:1:${generation}`);
    locks.queries = 0;
    expect((await tabB.srtLedgerUpdate(storageB, claim('v1:late', 'b', generation))).ok).toBe(true);
    expect(locks.queries).toBe(17);
    release();
    await flushMicrotasks();

    // Older than a mark is ever kept on purpose (a timer that ran late in a hidden tab): not waited for at all.
    release = hold(`${WRITTEN_PREFIX}${Date.now() - 6000}:99:1:${generation}`);
    await tabB.srtLedgerUpdate(storageB, { type: 'resetLedger' });
    const fresh = tabB.srtReadLedger(storageB).generation;
    await flushMicrotasks();
    const ownMark = writtenMarks(locks).find((name) => name.endsWith(fresh));
    expect(ownMark).toBeDefined();
    release();
    await flushMicrotasks();
    release = hold(`${WRITTEN_PREFIX}${Date.now() - 6000}:99:1:${generation}`);
    // tabB's own mark is the newest one: it wrote last, so its copy is the one to trust.
    expect(writtenMarks(locks)).toContain(ownMark);
    locks.queries = 0;
    expect((await tabB.srtLedgerUpdate(storageB, claim('v1:own', 'b2', fresh))).ok).toBe(true);
    expect(locks.queries).toBe(1);
    release();
    releaseBad1();
    releaseBad2();
    releaseBad3();
  });

  it('bounds waiting to about a second even if the wall clock steps backward', async () => {
    let release;
    const futureWrittenAt = Date.now() + 60_000;
    void locks.request(`${WRITTEN_PREFIX}${futureWrittenAt}:99:1:${generation}`, { mode: 'shared' }, () => new Promise((done) => { release = done; }));
    await flushMicrotasks();
    locks.queries = 0;
    expect((await tabB.srtLedgerUpdate(storageB, claim('v1:skew', 'b', generation))).ok).toBe(true);
    // 1 initial query + 1001 1ms turns until monotonic elapsed > 1000ms (well below the 10,000 frozen-clock cap).
    expect(locks.queries).toBe(1002);
    release();
  });

  it('stops waiting when the clock does not move', async () => {
    locks = lockManager({ ask: frozenTick });
    vi.stubGlobal('navigator', { locks });
    let release;
    void locks.request(`${WRITTEN_PREFIX}${Date.now()}:99:1:${generation}`, { mode: 'shared' }, () => new Promise((done) => { release = done; }));
    await flushMicrotasks();
    locks.queries = 0;
    expect((await tabB.srtLedgerUpdate(storageB, claim('v1:frozen', 'b', generation))).ok).toBe(true);
    expect(locks.queries).toBe(10001);
    release();
  });

  it('still updates and releases any stale mark when lock state fails or a new mark cannot be held', async () => {
    const query = locks.query;
    locks.query = () => Promise.reject(new DOMException('no', 'SecurityError'));
    expect((await tabA.srtLedgerUpdate(storageA, claim('v1:no-query', 'a', generation))).ok).toBe(true);
    locks.query = query;
    expect(writtenMarks(locks)).toHaveLength(1);

    const request = locks.request;
    locks.request = (name, options, callback) => name.startsWith(WRITTEN_PREFIX)
      ? Promise.reject(new DOMException('no', 'NotSupportedError'))
      : request(name, options, callback);
    const result = await tabA.srtLedgerUpdate(storageA, claim('v1:no-mark', 'a2', generation));
    expect(result.ok).toBe(true);
    await flushMicrotasks();
    // The stale mark from the first write must not remain held after the second write failed to mark.
    expect(writtenMarks(locks)).toEqual([]);
    expect(locks.held.map((lock) => lock.name)).not.toContain(SRT_LEDGER_LOCK);

    // Synchronous throw from locks.request is also handled cleanly without leaving a stale mark.
    locks.request = request;
    expect((await tabA.srtLedgerUpdate(storageA, claim('v1:marked-again', 'a3', generation))).ok).toBe(true);
    expect(writtenMarks(locks)).toHaveLength(1);
    locks.request = (name, options, callback) => {
      if (name.startsWith(WRITTEN_PREFIX)) throw new DOMException('no', 'SecurityError');
      return request(name, options, callback);
    };
    expect((await tabA.srtLedgerUpdate(storageA, claim('v1:sync-throw', 'a4', generation))).ok).toBe(true);
    await flushMicrotasks();
    expect(writtenMarks(locks)).toEqual([]);
    expect(Object.keys(JSON.parse(browser.stored.get(SRT_LEDGER_KEY)).exposures)).toEqual([
      'v1:no-query', 'v1:no-mark', 'v1:marked-again', 'v1:sync-throw',
    ]);
  });

  it('handles unreadable storage on rollback and leaves future schemas untouched and unmarked', async () => {
    // Future schema: no write, no mark.
    const futureText = JSON.stringify({ schemaVersion: 99, generation: 'gen-future' });
    browser.stored.set(SRT_LEDGER_KEY, futureText);
    const futureA = browser.tab();
    expect(await tabA.srtLedgerUpdate(futureA, claim('v1:future', 'a', 'gen-future'))).toEqual({ ok: false, reason: 'unsupported' });
    expect(writtenMarks(locks)).toEqual([]);
    expect(browser.stored.get(SRT_LEDGER_KEY)).toBe(futureText);

    // Unreadable storage restored on rollback marks `unreadable:<len>` and still hands off cleanly.
    browser.stored.set(SRT_LEDGER_KEY, '{corrupt');
    const corruptA = browser.tab();
    const corruptB = browser.tab();
    const imported = { ...tabA.srtCreateLedger(), exposures: { 'v1:x': { firstSeenAt: 1, reason: 'listen' } } };
    const [failed, next] = await Promise.allSettled([
      tabA.srtImportLedgerTransaction(corruptA, imported, async () => {
        await vi.advanceTimersByTimeAsync(PROPAGATION_LAG_MS);
        throw new Error('commit failed');
      }),
      tabB.srtLedgerUpdate(corruptB, { type: 'resetLedger' }),
    ]);
    expect(failed.status).toBe('rejected');
    expect(next.value.ok).toBe(true);
    expect(corruptB.getItem(`${SRT_LEDGER_KEY}-unreadable`)).toBe('{corrupt');
  });

  it('reports a failed write, marks nothing, and leaves the other tab able to claim', async () => {
    storageA.failWrites = true;
    expect(await tabA.srtLedgerUpdate(storageA, claim('v1:quota', 'a', generation))).toEqual({ ok: false, reason: 'storage' });
    expect(writtenMarks(locks)).toEqual([]);
    locks.queries = 0;
    expect((await tabB.srtLedgerUpdate(storageB, claim('v1:quota', 'b', generation))).ok).toBe(true);
    expect(locks.queries).toBe(1);
    expect(JSON.parse(browser.stored.get(SRT_LEDGER_KEY)).exposures['v1:quota'].claim.attemptId).toBe('attempt-b');
  });

  it('works as before where Web Locks cannot report their state', async () => {
    vi.stubGlobal('navigator', { locks: { request: (_name, options, callback) => (typeof options === 'function' ? options({}) : callback({})) } });
    expect((await tabA.srtLedgerUpdate(storageA, claim('v1:plain', 'a', generation))).ok).toBe(true);
    expect(JSON.parse(browser.stored.get(SRT_LEDGER_KEY)).exposures['v1:plain'].claim.attemptId).toBe('attempt-a');
  });
});

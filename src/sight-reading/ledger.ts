import type { SightReadingEvaluation } from './evaluate.js';
import { isRecord, parseJson } from '../core/safe-json.js';

export const SRT_LEDGER_KEY = 'etude-sight-v1' as const;
export const SRT_LEDGER_SCHEMA = 1 as const;
export const SRT_LEDGER_LOCK = 'etude-sight-ledger-v1' as const;
export const SRT_MAX_ATTEMPTS = 500 as const;
export const SRT_MAX_EXPOSURES = 4096 as const;

export type SightReadingExposure = {
  readonly firstSeenAt: number;
  readonly reason: string;
  readonly claim?: { readonly attemptId: string; readonly ownerTabId: string; readonly generation: string };
};
export type SightReadingAttempt = Omit<SightReadingEvaluation, 'status'> & {
  readonly attemptId: string;
  readonly fingerprint: string;
  readonly ownerTabId: string;
  readonly generation: string;
  readonly status: 'completed' | 'abandoned' | 'interrupted';
  readonly finishedAt: number;
  readonly mixedInput: boolean;
};
export type SightReadingLedger = {
  readonly schemaVersion: 1;
  readonly generation: string;
  readonly revision: number;
  readonly exposures: Readonly<Record<string, SightReadingExposure>>;
  readonly attempts: Readonly<Record<string, SightReadingAttempt>>;
  readonly prefs: Readonly<Record<string, boolean>>;
  readonly sessions: Readonly<Record<string, unknown>>;
};
export type SightReadingLedgerResult =
  | { readonly ok: true; readonly ledger: SightReadingLedger }
  | { readonly ok: false; readonly reason: 'stale_generation' | 'owner_mismatch' | 'already_exposed' | 'conflict' | 'quota' | 'storage' | 'unsupported' };
export type SightReadingLedgerOperation =
  | { readonly type: 'claimExposure'; readonly fingerprint: string; readonly attemptId: string; readonly ownerTabId: string; readonly generation: string }
  | { readonly type: 'finishAttempt'; readonly attempt: SightReadingAttempt; readonly generation: string }
  | { readonly type: 'abandonAttempt'; readonly attemptId: string; readonly ownerTabId: string; readonly generation: string; readonly status?: 'abandoned' | 'interrupted'; readonly mixedInput?: boolean }
  | { readonly type: 'recordExposure'; readonly fingerprint: string; readonly reason: string; readonly generation: string }
  | { readonly type: 'recordListen'; readonly fingerprint: string; readonly generation: string }
  | { readonly type: 'recoverOrphanClaims'; readonly generation: string }
  | { readonly type: 'resetLedger' }
  | { readonly type: 'updatePrefs'; readonly prefs: Readonly<Record<string, boolean>>; readonly generation: string }
  | { readonly type: 'importLedger'; readonly imported: SightReadingLedger; readonly generation: string };

export interface SightReadingStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export type SightReadingAttemptLease = {
  readonly attemptId: string;
  readonly release: () => void;
  readonly ready: Promise<boolean>;
};

function hasWebLocks(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.locks?.request === 'function';
}

const EMPTY_GENERATION = 'gen-initial';

function newGeneration(): string {
  const suffix = Math.floor(Math.random() * 0x1000000).toString(36).padStart(4, '0');
  return `gen-${Date.now()}-${suffix}`;
}

export function srtCreateLedger(): SightReadingLedger {
  return {
    schemaVersion: 1,
    generation: newGeneration(),
    revision: 0,
    exposures: {},
    attempts: {},
    prefs: { practiceHints: true, lookAhead: false },
    sessions: {},
  };
}

function isAttempt(value: unknown): value is SightReadingAttempt {
  if (!isRecord(value)) return false;
  const noteResults = value.noteResults;
  const extraInputs = value.extraInputs;
  return isNonEmptyString(value.attemptId) &&
    isNonEmptyString(value.fingerprint) &&
    isNonEmptyString(value.ownerTabId) &&
    isNonEmptyString(value.generation) &&
    ['completed', 'abandoned', 'interrupted'].includes(String(value.status)) &&
    isFiniteNumber(value.finishedAt) &&
    value.scoringVersion === 1 &&
    isFiniteNumber(value.N) && Number.isInteger(value.N) && value.N >= 0 &&
    isFiniteNumber(value.TP) && Number.isInteger(value.TP) && value.TP >= 0 &&
    isFiniteNumber(value.FP) && Number.isInteger(value.FP) && value.FP >= 0 &&
    isFiniteNumber(value.FN) && Number.isInteger(value.FN) && value.FN >= 0 &&
    isFiniteNumber(value.G) && Number.isInteger(value.G) && value.G >= 0 &&
    isFiniteNumber(value.Q) && Number.isInteger(value.Q) && value.Q >= 0 &&
    isFiniteNumber(value.lateOrEarlyCount) && Number.isInteger(value.lateOrEarlyCount) && value.lateOrEarlyCount >= 0 &&
    isFiniteNumber(value.restViolations) && Number.isInteger(value.restViolations) && value.restViolations >= 0 &&
    (value.pitchPrecision === null || isFiniteNumber(value.pitchPrecision)) &&
    (value.pitchRecall === null || isFiniteNumber(value.pitchRecall)) &&
    (value.pitchF1 === null || isFiniteNumber(value.pitchF1)) &&
    (value.rhythmAcc === null || isFiniteNumber(value.rhythmAcc)) &&
    (value.score === null || isFiniteNumber(value.score)) &&
    typeof value.stars === 'number' && Number.isInteger(value.stars) && value.stars >= 0 && value.stars <= 3 &&
    typeof value.perfect === 'boolean' &&
    (value.mixedInput === undefined || typeof value.mixedInput === 'boolean') &&
    (value.meanOffsetMs === null || isFiniteNumber(value.meanOffsetMs)) &&
    (value.meanAbsoluteOffsetMs === null || isFiniteNumber(value.meanAbsoluteOffsetMs)) &&
    Array.isArray(noteResults) && noteResults.every((result) => {
      if (!isRecord(result)) return false;
      return typeof result.expectedId === 'string' &&
        ['good', 'near', 'lateOrEarly', 'missed'].includes(String(result.classification)) &&
        (result.matchedInputId === null || typeof result.matchedInputId === 'string') &&
        (result.errorMs === null || isFiniteNumber(result.errorMs));
    }) &&
    Array.isArray(extraInputs) && extraInputs.every((input) => {
      if (!isRecord(input)) return false;
      return typeof input.id === 'string' && Number.isInteger(input.midi) &&
        isFiniteNumber(input.onMs) && (input.offMs === undefined || input.offMs === null || isFiniteNumber(input.offMs));
    });
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}

type JsonValue = null | boolean | number | string | JsonValue[] | { readonly [key: string]: JsonValue };

function isJsonValue(value: unknown): value is JsonValue {
  if (value === null || typeof value === 'boolean' || typeof value === 'string') return true;
  if (typeof value === 'number') return Number.isFinite(value);
  if (Array.isArray(value)) return value.every(isJsonValue);
  if (isRecord(value)) return Object.values(value).every(isJsonValue);
  return false;
}

function isBooleanRecord(value: unknown): value is Readonly<Record<string, boolean>> {
  return isRecord(value) && Object.values(value).every((entry) => typeof entry === 'boolean');
}

function isSessionRecord(value: unknown): value is Readonly<Record<string, JsonValue>> {
  return isRecord(value) && Object.values(value).every(isJsonValue);
}

function isExposure(value: unknown): value is SightReadingExposure {
  if (!isRecord(value) || !isFiniteNumber(value.firstSeenAt) || value.firstSeenAt < 0 || !isNonEmptyString(value.reason))
    return false;
  if (value.claim === undefined) return true;
  if (!isRecord(value.claim)) return false;
  return isNonEmptyString(value.claim.attemptId) &&
    isNonEmptyString(value.claim.ownerTabId) &&
    isNonEmptyString(value.claim.generation);
}

function isLedger(value: unknown): value is SightReadingLedger {
  if (!isRecord(value)) return false;
  const record = value;
  return record.schemaVersion === 1 &&
    isNonEmptyString(record.generation) &&
    isFiniteNumber(record.revision) && Number.isInteger(record.revision) && record.revision >= 0 &&
    isRecord(record.exposures) &&
    isRecord(record.attempts) &&
    isBooleanRecord(record.prefs) &&
    record.prefs.practiceHints !== undefined &&
    record.prefs.lookAhead !== undefined &&
    isRecord(record.sessions) &&
    Object.keys(record.exposures).length <= SRT_MAX_EXPOSURES &&
    Object.keys(record.attempts).length <= SRT_MAX_ATTEMPTS &&
    Object.values(record.exposures).every(isExposure) &&
    Object.entries(record.exposures).every(([fingerprint]) => isNonEmptyString(fingerprint)) &&
    Object.entries(record.attempts).every(([attemptId, attempt]) => isAttempt(attempt) && attemptId === attempt.attemptId) &&
    Object.values(record.sessions).every(isSessionRecord);
}

export function isSightReadingLedger(value: unknown): value is SightReadingLedger {
  return isLedger(value);
}

/** The stored text of the ledger, what it parses to (null when there is none or it cannot be read), and that value when it is a ledger. */
type StoredLedger = { readonly text: string | null; readonly value: unknown; readonly ledger: SightReadingLedger | null };

/**
 * The last text read or written for each storage and what it parsed to. The ledger is large, and one action reads it
 * several times: while the stored text is the same, it is not parsed and checked again. Ledgers are never changed in place.
 */
const storedCache = new WeakMap<SightReadingStorage, StoredLedger & { readonly text: string }>();

function readStored(storage: SightReadingStorage): StoredLedger {
  let text: string | null;
  try {
    text = storage.getItem(SRT_LEDGER_KEY);
  } catch {
    return { text: null, value: null, ledger: null };
  }
  if (!text) return { text, value: null, ledger: null };
  const cached = storedCache.get(storage);
  if (cached && cached.text === text) return cached;
  let value: unknown = null;
  try {
    value = parseJson(text);
  } catch {
    value = null;
  }
  // Normalized once per stored text, so that reading the same text again returns the same ledger.
  const stored = { text, value, ledger: isLedger(value) ? normalizeLedger(value) : null };
  storedCache.set(storage, stored);
  return stored;
}

function readRaw(storage: SightReadingStorage): unknown {
  return readStored(storage).value;
}

export type SightReadingLedgerReadStatus = 'missing' | 'supported' | 'unsupported';

export function isFutureSightLedgerStorage(storage: SightReadingStorage): boolean {
  const raw = readRaw(storage);
  return isRecord(raw) && typeof raw.schemaVersion === 'number' && raw.schemaVersion > SRT_LEDGER_SCHEMA;
}

export function srtLedgerReadStatus(storage: SightReadingStorage): SightReadingLedgerReadStatus {
  const { value: raw, ledger } = readStored(storage);
  if (raw === null) {
    try {
      return storage.getItem(SRT_LEDGER_KEY) === null ? 'missing' : 'unsupported';
    } catch {
      return 'missing';
    }
  }
  if (isRecord(raw) && typeof raw.schemaVersion === 'number' && raw.schemaVersion > SRT_LEDGER_SCHEMA)
    return 'unsupported';
  return ledger ? 'supported' : 'missing';
}

export function srtReadLedger(storage: SightReadingStorage): SightReadingLedger {
  const { value: parsed, ledger } = readStored(storage);
  if (ledger) {
    return normalizeLedger(ledger);
  }
  if (isRecord(parsed) && typeof parsed.schemaVersion === 'number' && parsed.schemaVersion > SRT_LEDGER_SCHEMA) {
    return srtCreateLedger();
  }
  return { ...srtCreateLedger(), generation: EMPTY_GENERATION };
}

function attemptNeedsNormalize(attempt: SightReadingAttempt): boolean {
  return typeof attempt.mixedInput !== 'boolean' || attempt.noteResults.length > 0 || attempt.extraInputs.length > 0;
}

/**
 * A stored attempt keeps its summary only. Nothing reads the per-note results of a finished attempt back, and with
 * up to 500 attempts they would fill most of the storage the main save shares (several megabytes).
 */
function normalizeAttempt(attempt: SightReadingAttempt): SightReadingAttempt {
  if (!attemptNeedsNormalize(attempt)) return attempt;
  return {
    ...attempt,
    mixedInput: typeof attempt.mixedInput === 'boolean' ? attempt.mixedInput : false,
    noteResults: [],
    extraInputs: [],
  };
}

function normalizeLedger(ledger: SightReadingLedger): SightReadingLedger {
  let needsNormalize = false;
  for (const attempt of Object.values(ledger.attempts)) {
    if (attemptNeedsNormalize(attempt)) {
      needsNormalize = true;
      break;
    }
  }
  if (!needsNormalize) return ledger;
  return {
    ...ledger,
    attempts: Object.fromEntries(Object.entries(ledger.attempts).map(([attemptId, attempt]) => [attemptId, normalizeAttempt(attempt)])),
  };
}

/** A stored text that was already checked, so that saving over the same text need not parse it again. */
type CheckedText = { readonly text: string | null; readonly valid: boolean };

/**
 * The JSON text of each attempt written before. A write changes one or two of up to 500 attempts, which hold most of the
 * ledger's text, and entries are never changed in place, so the others are serialized once and reused while they last.
 * Exposures are small and many: remembering each one would cost more than serializing them again.
 */
const entryJson = new WeakMap<object, string>();

function entriesJson(entries: Readonly<Record<string, object>>): string {
  const parts: string[] = [];
  for (const key of Object.keys(entries)) {
    const value = entries[key];
    let json = entryJson.get(value);
    if (json === undefined) {
      json = JSON.stringify(value);
      entryJson.set(value, json);
    }
    parts.push(JSON.stringify(key) + ':' + json);
  }
  return '{' + parts.join(',') + '}';
}

/** The same text as JSON.stringify(ledger), with the attempts built from their remembered text. */
export function srtSerializeLedger(ledger: SightReadingLedger): string {
  const parts: string[] = [];
  for (const key of Object.keys(ledger) as (keyof SightReadingLedger)[]) {
    const value = ledger[key];
    if (value === undefined) continue;
    const json = key === 'attempts' ? entriesJson(ledger.attempts) : JSON.stringify(value);
    parts.push(JSON.stringify(key) + ':' + json);
  }
  return '{' + parts.join(',') + '}';
}

function saveLedger(storage: SightReadingStorage, ledger: SightReadingLedger, checked?: CheckedText): SightReadingLedgerResult {
  try {
    const previous = storage.getItem(SRT_LEDGER_KEY);
    if (previous !== null && !(checked && checked.text === previous ? checked.valid : readStored(storage).ledger !== null)) {
      storage.setItem(SRT_LEDGER_KEY + '-unreadable', previous);
    }
    const text = srtSerializeLedger(ledger);
    storage.setItem(SRT_LEDGER_KEY, text);
    ledgerWrites += 1;
    // This tab knows what it wrote: reading it back need not parse and check it again.
    storedCache.set(storage, { text, value: ledger, ledger });
    return { ok: true, ledger };
  } catch {
    return { ok: false, reason: 'storage' };
  }
}

/**
 * The ledger lock puts the tabs in order, but it does not carry the ledger. Each tab reads localStorage from its own
 * copy, and a write made in another tab reaches that copy a moment after it was made, by a route of its own: the lock
 * can change hands first. The next tab would then read the ledger as it was before the last write, and replace that
 * write with its own.
 *
 * So a tab that wrote the ledger holds, before it lets go of the ledger lock, a second lock whose name says when it
 * wrote and what the stored ledger then was (revision, length and generation). The browser keeps locks in one place
 * for all tabs, so the next tab sees that name however late the stored text is, and waits for the text to arrive.
 * Nothing is added to the stored ledger.
 */
const SRT_LEDGER_WRITTEN_LOCK_PREFIX = 'etude-sight-ledger-v1-written:';
const SRT_WRITTEN_ROLLBACK_TAG = 'rollback:';
/** How long a tab keeps saying what it wrote. Not for ever: a held lock can stop a browser from freezing a hidden tab or keeping the page for Back. */
const SRT_WRITTEN_HOLD_MS = 5000;
/** How long after a write its text is still waited for. Later, only what has already reached this tab is taken in. */
const SRT_WRITTEN_ARRIVAL_MS = 1000;
const SRT_WRITTEN_MIN_WAITS = 16;
/** The bound when the clock does not move (a test with a stopped clock): a second or more of asking the browser. */
const SRT_WRITTEN_MAX_WAITS = 10000;

type WrittenMark = {
  readonly name: string;
  readonly writtenAt: number;
  readonly stamp: string;
  readonly rolledBack: boolean;
};

/** Counts the writes and rollbacks of the ledger's text in this tab, so a locked operation knows what it wrote. */
let ledgerWrites = 0;
let ledgerRollbacks = 0;
let ownWrittenMark: { readonly name: string; readonly release: () => void } | null = null;

function monotonicNow(): number {
  return typeof performance !== 'undefined' && typeof performance.now === 'function' ? performance.now() : Date.now();
}

function storedStamp(storage: SightReadingStorage): string {
  const { text, ledger } = readStored(storage);
  if (text === null) return 'none';
  return ledger ? `${ledger.revision}:${text.length}:${ledger.generation}` : `unreadable:${text.length}`;
}

function formatWrittenMark(writtenAt: number, stamp: string, rolledBack: boolean): string {
  return `${SRT_LEDGER_WRITTEN_LOCK_PREFIX}${writtenAt}:${rolledBack ? SRT_WRITTEN_ROLLBACK_TAG : ''}${stamp}`;
}

function parseWrittenMark(name: string): WrittenMark | null {
  if (!name.startsWith(SRT_LEDGER_WRITTEN_LOCK_PREFIX)) return null;
  const rest = name.slice(SRT_LEDGER_WRITTEN_LOCK_PREFIX.length);
  const split = rest.indexOf(':');
  const writtenAt = split > 0 ? Number(rest.slice(0, split)) : NaN;
  if (!Number.isFinite(writtenAt)) return null;
  const payload = rest.slice(split + 1);
  if (!payload) return null;
  const rolledBack = payload.startsWith(SRT_WRITTEN_ROLLBACK_TAG);
  const stamp = rolledBack ? payload.slice(SRT_WRITTEN_ROLLBACK_TAG.length) : payload;
  return stamp ? { name, writtenAt, stamp, rolledBack } : null;
}

function releaseOwnWrittenMark(target: { readonly name: string; readonly release: () => void } | null): void {
  if (!target) return;
  if (ownWrittenMark === target) ownWrittenMark = null;
  target.release();
}

async function latestWrittenMark(): Promise<WrittenMark | null> {
  const state = await navigator.locks.query();
  let latest: WrittenMark | null = null;
  for (const lock of state.held ?? []) {
    const mark = lock.name ? parseWrittenMark(lock.name) : null;
    if (mark && (!latest || mark.writtenAt > latest.writtenAt)) latest = mark;
  }
  return latest;
}

/** Waits, under the ledger lock, until this tab has the last write another tab made. Returns when that write was made. */
async function awaitLatestWrite(storage: SightReadingStorage, drainRollback = true): Promise<number> {
  const latest = await latestWrittenMark();
  if (!latest) return 0;
  // A mark kept past its time (timers run late in a hidden tab) is older than writes whose marks are already gone.
  if (latest.name === ownWrittenMark?.name || Date.now() - latest.writtenAt > SRT_WRITTEN_HOLD_MS) return latest.writtenAt;
  const startedAt = monotonicNow();
  const mustDrainRollback = drainRollback && latest.rolledBack;
  let sawIntermediate = false;
  for (let waits = 0; waits < SRT_WRITTEN_MAX_WAITS; waits++) {
    const matched = storedStamp(storage) === latest.stamp;
    if (!matched) {
      sawIntermediate = true;
    } else if (!mustDrainRollback || sawIntermediate || waits >= SRT_WRITTEN_MIN_WAITS) {
      break;
    }
    // The text never comes when the tab that wrote it was followed by one that closed, or by a write made outside this module.
    if (waits >= SRT_WRITTEN_MIN_WAITS && (monotonicNow() - startedAt > SRT_WRITTEN_ARRIVAL_MS || Date.now() - latest.writtenAt > SRT_WRITTEN_ARRIVAL_MS)) {
      break;
    }
    // Asking the browser gives the page a turn, in which a write that is on its way is taken in.
    await navigator.locks.query();
  }
  return latest.writtenAt;
}

async function syncAfterPrepare(storage: SightReadingStorage): Promise<void> {
  if (!hasWebLocks() || typeof navigator.locks.query !== 'function') return;
  try {
    await awaitLatestWrite(storage, false);
  } catch {
    // The lock state cannot be read: keep going with what has reached this tab.
  }
}

/** Holds a lock that tells the other tabs what this tab just wrote. Resolves once the lock is held, or cannot be. */
function markWritten(storage: SightReadingStorage, previousWriteAt: number, rolledBack: boolean): Promise<void> {
  const name = formatWrittenMark(Math.max(Date.now(), previousWriteAt + 1), storedStamp(storage), rolledBack);
  const previous = ownWrittenMark;
  return new Promise<void>((settled) => {
    let acquired = false;
    const finish = () => {
      if (!acquired) releaseOwnWrittenMark(previous);
      if (ownWrittenMark?.name === name) ownWrittenMark = null;
      settled();
    };
    try {
      navigator.locks.request(name, { mode: 'shared' }, () => new Promise<void>((release) => {
        acquired = true;
        const timer = setTimeout(release, SRT_WRITTEN_HOLD_MS);
        ownWrittenMark = { name, release: () => { clearTimeout(timer); release(); } };
        releaseOwnWrittenMark(previous);
        settled();
      })).then(finish, finish);
    } catch {
      finish();
    }
  });
}

async function withLedgerLock<T>(storage: SightReadingStorage, callback: () => Promise<T>): Promise<T> {
  if (!hasWebLocks()) return callback();
  return navigator.locks.request(SRT_LEDGER_LOCK, { mode: 'exclusive' }, async () => {
    if (typeof navigator.locks.query !== 'function') return callback();
    let latestWriteAt = 0;
    try {
      latestWriteAt = await awaitLatestWrite(storage);
    } catch {
      // The lock state cannot be read: the lock still keeps the tabs in order.
    }
    const writesBefore = ledgerWrites;
    const rollbacksBefore = ledgerRollbacks;
    try {
      return await callback();
    } finally {
      if (ledgerWrites !== writesBefore) {
        try {
          await markWritten(storage, latestWriteAt, ledgerRollbacks !== rollbacksBefore);
        } catch {
          // The write stands; without the mark the next tab reads what has reached it, as it would without this.
        }
      }
    }
  });
}

export function srtAcquireAttemptLease(attemptId: string): SightReadingAttemptLease | null {
  if (!hasWebLocks()) return null;
  const controller = new AbortController();
  let releaseLease: (() => void) | undefined;
  const ready = new Promise<boolean>((resolveReady) => {
    void Promise.resolve().then(() => navigator.locks.request(
      `etude-sight-attempt-${attemptId}`,
      { mode: 'exclusive', signal: controller.signal },
      () => {
        if (controller.signal.aborted) return;
        return new Promise<void>((release) => {
          releaseLease = release;
          resolveReady(true);
        });
      },
    )).then(() => resolveReady(false), () => resolveReady(false));
  });
  return {
    attemptId,
    ready,
    release: () => {
      controller.abort();
      releaseLease?.();
    },
  };
}

function trimAttempts(attempts: Readonly<Record<string, SightReadingAttempt>>): Readonly<Record<string, SightReadingAttempt>> {
  const entries = Object.entries(attempts);
  if (entries.length <= SRT_MAX_ATTEMPTS) return attempts;
  return Object.fromEntries(entries
    .sort((a, b) => a[1].finishedAt - b[1].finishedAt || a[0].localeCompare(b[0]))
    .slice(-SRT_MAX_ATTEMPTS));
}

function startOfLocalDay(now: number): number {
  const day = new Date(now);
  day.setHours(0, 0, 0, 0);
  return day.getTime();
}

/**
 * The exposures with room for one more. A full record lets go of its oldest pieces (by first sight) so that first-sight
 * attempts go on being recorded; never one with a claim (an attempt that has not finished, perhaps in another tab) and
 * never one seen today. Null when not enough of them can go.
 */
function exposuresWithRoom(
  exposures: Readonly<Record<string, SightReadingExposure>>,
  now: number,
): Readonly<Record<string, SightReadingExposure>> | null {
  const excess = Object.keys(exposures).length - SRT_MAX_EXPOSURES + 1;
  if (excess <= 0) return exposures;
  const today = startOfLocalDay(now);
  const evictable = Object.entries(exposures)
    .filter(([, exposure]) => !exposure.claim && exposure.firstSeenAt < today)
    .sort((a, b) => a[1].firstSeenAt - b[1].firstSeenAt || a[0].localeCompare(b[0]));
  if (evictable.length < excess) return null;
  const kept: Record<string, SightReadingExposure> = { ...exposures };
  for (const [fingerprint] of evictable.slice(0, excess)) delete kept[fingerprint];
  return kept;
}

function findClaimedExposureFingerprint(
  exposures: Readonly<Record<string, SightReadingExposure>>,
  attemptId: string,
  hintFingerprint?: string,
): string | null {
  if (hintFingerprint && exposures[hintFingerprint]?.claim?.attemptId === attemptId) return hintFingerprint;
  for (const [fingerprint, exposure] of Object.entries(exposures)) {
    if (exposure.claim?.attemptId === attemptId) return fingerprint;
  }
  return null;
}

function hasAttemptOwner(ledger: SightReadingLedger, attemptId: string, ownerTabId: string, hintFingerprint?: string): boolean {
  const fingerprint = findClaimedExposureFingerprint(ledger.exposures, attemptId, hintFingerprint);
  return fingerprint !== null && ledger.exposures[fingerprint]?.claim?.ownerTabId === ownerTabId;
}

function structurallyEqual(left: unknown, right: unknown): boolean {
  if (Object.is(left, right)) return true;
  if (Array.isArray(left) || Array.isArray(right)) {
    return Array.isArray(left) && Array.isArray(right) &&
      left.length === right.length &&
      left.every((value, index) => structurallyEqual(value, right[index]));
  }
  if (!isRecord(left) || !isRecord(right)) return false;
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  return leftKeys.length === rightKeys.length &&
    leftKeys.every((key) => Object.prototype.hasOwnProperty.call(right, key) && structurallyEqual(left[key], right[key]));
}

/** The record of an attempt that was still in flight when its ledger was copied: it can no longer finish. */
function abandonedClaim(claim: NonNullable<SightReadingExposure['claim']>, fingerprint: string, generation: string): SightReadingAttempt {
  return {
    attemptId: claim.attemptId,
    fingerprint,
    ownerTabId: claim.ownerTabId,
    generation,
    status: 'abandoned',
    finishedAt: Date.now(),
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
    mixedInput: false,
  };
}

function mergeImported(local: SightReadingLedger, imported: SightReadingLedger): SightReadingLedgerResult {
  const exposures: Record<string, SightReadingExposure> = { ...local.exposures };
  const attempts: Record<string, SightReadingAttempt> = { ...local.attempts };
  const localAttemptIds = new Set(Object.keys(local.attempts));
  for (const [attemptId, attempt] of Object.entries(imported.attempts)) {
    const existing = attempts[attemptId];
    const normalized = { ...normalizeAttempt(attempt), generation: local.generation };
    if (existing && !structurallyEqual(existing, normalized)) return { ok: false, reason: 'conflict' };
    if (!existing) attempts[attemptId] = normalized;
  }
  for (const [fingerprint, exposure] of Object.entries(imported.exposures)) {
    if (exposures[fingerprint]) continue;
    if (exposure.claim) {
      const importedAttempt = attempts[exposure.claim.attemptId];
      if (importedAttempt && !localAttemptIds.has(exposure.claim.attemptId)) {
        attempts[exposure.claim.attemptId] = { ...importedAttempt, status: 'abandoned', finishedAt: Date.now() };
      }
      else if (!importedAttempt) {
        attempts[exposure.claim.attemptId] = abandonedClaim(exposure.claim, fingerprint, local.generation);
      }
    }
    exposures[fingerprint] = { firstSeenAt: exposure.firstSeenAt, reason: exposure.reason };
  }
  if (Object.keys(exposures).length > SRT_MAX_EXPOSURES) return { ok: false, reason: 'quota' };
  const trimmedAttempts = trimAttempts(attempts);
  return {
    ok: true,
    ledger: {
      ...local,
      revision: local.revision + 1,
      attempts: trimmedAttempts,
      exposures,
    },
  };
}

export async function srtLedgerUpdate(storage: SightReadingStorage, operation: SightReadingLedgerOperation, canWrite = () => true): Promise<SightReadingLedgerResult> {
  if ((operation.type === 'claimExposure' || operation.type === 'recoverOrphanClaims') && !hasWebLocks()) return { ok: false, reason: 'unsupported' };
  return withLedgerLock(storage, async () => {
    if (!canWrite()) return { ok: false, reason: "unsupported" };
    // The record is large: it is parsed and checked once here, and saveLedger relies on that while the text is the same.
    const { text, value: raw, ledger: stored } = readStored(storage);
    if (isRecord(raw) && typeof raw.schemaVersion === 'number' && raw.schemaVersion > SRT_LEDGER_SCHEMA)
      return { ok: false, reason: 'unsupported' };
    const valid = stored !== null;
    const ledger = stored ? normalizeLedger(stored) : { ...srtCreateLedger(), generation: EMPTY_GENERATION };
    const save = (next: SightReadingLedger): SightReadingLedgerResult => saveLedger(storage, next, { text, valid });
    if (operation.type === 'resetLedger') return save(srtCreateLedger());
    if (operation.generation !== ledger.generation) return { ok: false, reason: 'stale_generation' };
    if (operation.type === 'recoverOrphanClaims' && !valid) {
      return { ok: true, ledger };
    }
    if (operation.type === 'claimExposure') {
      if (ledger.exposures[operation.fingerprint]) return { ok: false, reason: 'already_exposed' };
      const now = Date.now();
      const room = exposuresWithRoom(ledger.exposures, now);
      if (!room) return { ok: false, reason: 'quota' };
      const exposures = {
        ...room,
        [operation.fingerprint]: {
          firstSeenAt: now,
          reason: 'first-sight',
          claim: { attemptId: operation.attemptId, ownerTabId: operation.ownerTabId, generation: ledger.generation },
        },
      };
      return save({ ...ledger, revision: ledger.revision + 1, exposures });
    }
    if (operation.type === 'recordExposure' || operation.type === 'recordListen') {
      const exposure = ledger.exposures[operation.fingerprint];
      const now = Date.now();
      const room = exposure ? ledger.exposures : exposuresWithRoom(ledger.exposures, now);
      if (!room) return { ok: false, reason: 'quota' };
      const exposures = {
        ...room,
        [operation.fingerprint]: {
          ...exposure,
          firstSeenAt: exposure?.firstSeenAt ?? now,
          reason: operation.type === 'recordListen' ? 'listen' : operation.reason,
        },
      };
      return save({ ...ledger, revision: ledger.revision + 1, exposures });
    }
    if (operation.type === 'finishAttempt') {
      const attempt = normalizeAttempt(operation.attempt);
      const existing = ledger.attempts[attempt.attemptId];
      if (existing && !structurallyEqual(existing, attempt)) return { ok: false, reason: 'conflict' };
      if (existing) return { ok: true, ledger };
      if (attempt.generation !== ledger.generation || !hasAttemptOwner(ledger, attempt.attemptId, attempt.ownerTabId, attempt.fingerprint)) return { ok: false, reason: 'owner_mismatch' };
      const attempts = trimAttempts({ ...ledger.attempts, [attempt.attemptId]: attempt });
      const claimedFingerprint = findClaimedExposureFingerprint(ledger.exposures, attempt.attemptId, attempt.fingerprint);
      let exposures: Readonly<Record<string, SightReadingExposure>> = ledger.exposures;
      if (claimedFingerprint) {
        const claimed = ledger.exposures[claimedFingerprint];
        exposures = {
          ...ledger.exposures,
          [claimedFingerprint]: { firstSeenAt: claimed.firstSeenAt, reason: claimed.reason },
        };
      }
      return save({ ...ledger, revision: ledger.revision + 1, exposures, attempts });
    }
    if (operation.type === 'abandonAttempt') {
      const fingerprint = findClaimedExposureFingerprint(ledger.exposures, operation.attemptId);
      if (!fingerprint || ledger.exposures[fingerprint].claim?.ownerTabId !== operation.ownerTabId) return { ok: false, reason: 'owner_mismatch' };
      const attempt: SightReadingAttempt = {
        attemptId: operation.attemptId, fingerprint, ownerTabId: operation.ownerTabId, generation: ledger.generation,
        status: operation.status ?? 'abandoned', finishedAt: Date.now(), scoringVersion: 1, N: 0, TP: 0, FP: 0, FN: 0, G: 0, Q: 0,
        lateOrEarlyCount: 0, restViolations: 0, pitchPrecision: null, pitchRecall: null, pitchF1: null, rhythmAcc: null, score: null,
        stars: 0, perfect: false, meanOffsetMs: null, meanAbsoluteOffsetMs: null, noteResults: [], extraInputs: [],
        mixedInput: operation.mixedInput === true,
      };
      const exposures = { ...ledger.exposures, [fingerprint]: { firstSeenAt: ledger.exposures[fingerprint].firstSeenAt, reason: ledger.exposures[fingerprint].reason } };
      return save({ ...ledger, revision: ledger.revision + 1, exposures, attempts: trimAttempts({ ...ledger.attempts, [operation.attemptId]: attempt }) });
    }
    if (operation.type === 'recoverOrphanClaims') {
      const attempts = { ...ledger.attempts };
      const exposures = { ...ledger.exposures };
      for (const [fingerprint, exposure] of Object.entries(exposures)) {
        const claim = exposure.claim;
        if (!claim || attempts[claim.attemptId] || claim.generation !== ledger.generation) continue;
        const available = await navigator.locks.request(`etude-sight-attempt-${claim.attemptId}`, { mode: 'exclusive', ifAvailable: true }, (lock) => lock !== null);
        if (!available) continue;
        attempts[claim.attemptId] = {
          attemptId: claim.attemptId, fingerprint, ownerTabId: claim.ownerTabId, generation: ledger.generation, status: 'abandoned', finishedAt: Date.now(),
          scoringVersion: 1, N: 0, TP: 0, FP: 0, FN: 0, G: 0, Q: 0, lateOrEarlyCount: 0, restViolations: 0,
          pitchPrecision: null, pitchRecall: null, pitchF1: null, rhythmAcc: null, score: null, stars: 0, perfect: false,
          meanOffsetMs: null, meanAbsoluteOffsetMs: null, noteResults: [], extraInputs: [], mixedInput: false,
        };
        exposures[fingerprint] = { firstSeenAt: exposure.firstSeenAt, reason: exposure.reason };
      }
      // This runs on every piece open: with no orphan, rewriting the whole ledger would only cost time.
      if (Object.keys(attempts).length === Object.keys(ledger.attempts).length) return { ok: true, ledger };
      return save({ ...ledger, revision: ledger.revision + 1, exposures, attempts: trimAttempts(attempts) });
    }
    if (operation.type === 'importLedger') {
      const imported = mergeImported(ledger, operation.imported);
      if (!imported.ok) return imported;
      return save(imported.ledger);
    }
    if (operation.type === 'updatePrefs') {
      return save({ ...ledger, revision: ledger.revision + 1, prefs: { ...ledger.prefs, ...operation.prefs } });
    }
    return { ok: false, reason: 'unsupported' };
  });
}

function replaceLedger(local: SightReadingLedger, imported: SightReadingLedger): SightReadingLedgerResult {
  const normalized = normalizeLedger(imported);
  const exposures: Record<string, SightReadingExposure> = {};
  for (const [fingerprint, exposure] of Object.entries(normalized.exposures)) {
    exposures[fingerprint] = { firstSeenAt: exposure.firstSeenAt, reason: exposure.reason };
  }
  if (Object.keys(exposures).length > SRT_MAX_EXPOSURES) return { ok: false, reason: 'quota' };
  // A new generation, as after a reset: tabs holding the replaced history must not write into the restored one.
  const { generation } = srtCreateLedger();
  const attempts: Record<string, SightReadingAttempt> = {};
  for (const [attemptId, attempt] of Object.entries(normalized.attempts)) {
    const claimed = Object.values(normalized.exposures).some((exposure) => exposure.claim?.attemptId === attemptId);
    attempts[attemptId] = {
      ...attempt,
      generation,
      status: claimed ? 'abandoned' : attempt.status,
    };
  }
  for (const [fingerprint, exposure] of Object.entries(normalized.exposures)) {
    if (exposure.claim && !attempts[exposure.claim.attemptId]) attempts[exposure.claim.attemptId] = abandonedClaim(exposure.claim, fingerprint, generation);
  }
  return {
    ok: true,
    ledger: {
      ...local,
      generation,
      revision: Math.max(local.revision, normalized.revision) + 1,
      exposures,
      attempts: trimAttempts(attempts),
      prefs: { ...normalized.prefs },
      sessions: { ...normalized.sessions },
    },
  };
}

export async function srtImportLedgerTransaction(
  storage: SightReadingStorage,
  imported: SightReadingLedger,
  commit: () => void | Promise<void>,
  prepare?: () => Promise<boolean>,
): Promise<SightReadingLedgerResult | null> {
  return withLedgerLock(storage, async () => {
    if (prepare) {
      if (!await prepare()) return null;
      await syncAfterPrepare(storage);
    }
    return writeLedgerTransaction(storage, ledger => mergeImported(ledger, imported), commit);
  });
}

export async function srtReplaceLedgerTransaction(
  storage: SightReadingStorage,
  imported: SightReadingLedger,
  commit: () => void | Promise<void>,
  prepare?: () => Promise<boolean>,
): Promise<SightReadingLedgerResult | null> {
  return withLedgerLock(storage, async () => {
    if (prepare) {
      if (!await prepare()) return null;
      await syncAfterPrepare(storage);
    }
    return writeLedgerTransaction(storage, ledger => replaceLedger(ledger, imported), commit);
  });
}

export async function srtResetLedgerTransaction(
  storage: SightReadingStorage,
  prepare: () => Promise<boolean>,
  commit: () => void,
): Promise<SightReadingLedgerResult | null> {
  return withLedgerLock(storage, async () => {
    if (!await prepare()) return null;
    await syncAfterPrepare(storage);
    return writeLedgerTransaction(storage, ledger => ({
      ok: true,
      ledger: { ...srtCreateLedger(), prefs: ledger.prefs },
    }), commit);
  });
}

async function writeLedgerTransaction(
  storage: SightReadingStorage,
  next: (ledger: SightReadingLedger) => SightReadingLedgerResult,
  commit: () => void | Promise<void>,
): Promise<SightReadingLedgerResult> {
  let prevRaw: string | null = null;
  try {
    prevRaw = storage.getItem(SRT_LEDGER_KEY);
  } catch {
    return { ok: false, reason: 'storage' };
  }
  const { text, value: raw, ledger: stored } = readStored(storage);
  if (isRecord(raw) && typeof raw.schemaVersion === 'number' && raw.schemaVersion > SRT_LEDGER_SCHEMA)
    return { ok: false, reason: 'unsupported' };
  const valid = stored !== null;
  const ledger = stored
    ? normalizeLedger(stored)
    : { ...srtCreateLedger(), generation: EMPTY_GENERATION };
  const update = next(ledger);
  if (!update.ok) return update;
  const saved = saveLedger(storage, update.ledger, { text, valid });
  if (!saved.ok) return saved;
  try {
    await commit();
    return saved;
  } catch (err) {
    // Putting the old text back reuses its stamp: mark the write as a rollback so other tabs wait out the undone write.
    ledgerRollbacks += 1;
    try {
      if (prevRaw === null) {
        storage.removeItem?.(SRT_LEDGER_KEY);
      } else {
        storage.setItem(SRT_LEDGER_KEY, prevRaw);
      }
    } catch { }
    throw err;
  }
}

export function srtLedgerExport(ledger: SightReadingLedger): SightReadingLedger {
  return normalizeLedger(ledger);
}

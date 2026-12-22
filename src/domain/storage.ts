import { SRT_LEDGER_SCHEMA, isFutureSightLedgerStorage, isSightReadingLedger, srtImportLedgerTransaction, srtReplaceLedgerTransaction, type SightReadingStorage } from '../sight-reading/ledger.js';
import { isRecord, isSafeRecordKey, parseJson } from '../core/safe-json.js';
import { restoreSrs, restoreSrsEntry, type StoredSrsEntry } from '../core/srs-entry.js';

export { isRecord, isSafeRecordKey, parseJson, restoreSrs, restoreSrsEntry, type StoredSrsEntry };

export const PTT_KEY = 'ptt-v3' as const;

export const SETTING_DEFAULTS = {
  goal: 12,
  newPerDay: 5,
  allowInv: false,
  metronome: false,
  drone: false,
  earKeys: false,
  weakSpotInjection: false,
  anyOctave: false,
} as const;

export const SETTING_GOALS = [8, 12, 16, 24] as const;
export const SETTING_NEW_PER_DAY = [3, 5, 8, 12] as const;

export type AppSettings = {
  goal: number;
  newPerDay: number;
  allowInv: boolean;
  metronome: boolean;
  drone: boolean;
  earKeys: boolean;
  weakSpotInjection: boolean;
  anyOctave: boolean;
  /** Drills move on by themselves after a right answer. Absent until chosen: then on while a piano is connected. */
  autoNext?: boolean;
};

export type PttV3Payload = {
  v: 3;
  data: Record<string, unknown> & {
    settings?: Record<string, unknown>;
    srs?: Record<string, unknown>;
    history?: Record<string, number>;
    sightLedger?: Record<string, unknown>;
  };
  [key: string]: unknown;
};

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export type ReadPttResult = {
  raw: string;
  payload: PttV3Payload;
};

export function restoreSettings(value: unknown): AppSettings {
  const settings = isRecord(value) ? value : {};
  const goal = SETTING_GOALS.includes(settings.goal as (typeof SETTING_GOALS)[number])
    ? settings.goal as number
    : SETTING_DEFAULTS.goal;
  const newPerDay = SETTING_NEW_PER_DAY.includes(settings.newPerDay as (typeof SETTING_NEW_PER_DAY)[number])
    ? settings.newPerDay as number
    : SETTING_DEFAULTS.newPerDay;
  return {
    goal,
    newPerDay,
    allowInv: settings.allowInv === true,
    metronome: settings.metronome === true,
    drone: settings.drone === true,
    earKeys: settings.earKeys === true,
    weakSpotInjection: settings.weakSpotInjection === true,
    anyOctave: settings.anyOctave === true,
    ...(typeof settings.autoNext === 'boolean' ? { autoNext: settings.autoNext } : {}),
  };
}

function isPttEnvelope(value: unknown): value is PttV3Payload {
  return isRecord(value) && value.v === 3 && isRecord(value.data);
}

export function hasFutureSightLedger(payload: PttV3Payload): boolean {
  const ledger = payload.data.sightLedger;
  return isRecord(ledger) && typeof ledger.schemaVersion === 'number' && ledger.schemaVersion > SRT_LEDGER_SCHEMA;
}

export function isHistoryMap(value: unknown): value is Record<string, number> {
  return isRecord(value) && Object.entries(value).every(
    ([key, count]) => isSafeRecordKey(key) && typeof count === 'number' && Number.isFinite(count) && count >= 0,
  );
}

export function restoreHistory(value: unknown): Record<string, number> {
  if (!isRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, count] of Object.entries(value)) {
    if (isSafeRecordKey(key) && typeof count === 'number' && Number.isFinite(count) && count >= 0) {
      out[key] = count;
    }
  }
  return out;
}

export function isBackupPayload(value: unknown): value is PttV3Payload {
  return isPttEnvelope(value) &&
    (value.data.settings === undefined || isRecord(value.data.settings)) &&
    (value.data.srs === undefined || isRecord(value.data.srs)) &&
    (value.data.sightLedger === undefined || isSightReadingLedger(value.data.sightLedger));
}

/** Validate progress maps before replacing a live save. Older backups may omit them or contain partial rows. */
export function isImportableBackup(value: unknown): value is PttV3Payload {
  if (!isBackupPayload(value)) return false;
  const data = value.data;
  const numbers = (entry: unknown) => typeof entry === 'number' && Number.isFinite(entry);
  const mapOf = (map: unknown, valid: (entry: unknown) => boolean) =>
    map === undefined || (isRecord(map) && Object.values(map).every(valid));
  const optionalFields = (record: Record<string, unknown>, keys: readonly string[], valid: (entry: unknown) => boolean) =>
    keys.every(key => record[key] === undefined || valid(record[key]));
  const numericRecord = (record: unknown, keys: readonly string[]) =>
    isRecord(record) && optionalFields(record, keys, numbers);
  const reading = data.reading;
  const drill = data.lastDrill;
  const builtin = data.lastBuiltinPiece;
  return optionalFields(data, [
      'streak', 'bestStreak', 'lastActive', 'todayDay', 'todayCount', 'newToday',
      'totalReviews', 'totalCorrect', 'earDay', 'earToday', 'revDay', 'revToday', 'learnSel',
    ], numbers) &&
    optionalFields(data, ['placed'], entry => typeof entry === 'boolean') &&
    (drill === undefined || (isRecord(drill) && optionalFields(drill, ['c', 'n', 'day'], numbers) &&
      optionalFields(drill, ['cat', 'mode', 'key', 'dir'], entry => typeof entry === 'string') &&
      optionalFields(drill, ['keys'], entry => typeof entry === 'boolean'))) &&
    (builtin === undefined || (isRecord(builtin) && typeof builtin.id === 'string' && numbers(builtin.at) &&
      optionalFields(builtin, ['measure'], entry => typeof entry === 'string') &&
      optionalFields(builtin, ['speed', 'elapsed'], numbers))) &&
    (data.practiceLog === undefined || numericRecord(data.practiceLog, ['techRuns', 'techClean', 'techBestBpm', 'melRuns', 'melCorrect', 'melTotal'])) &&
    mapOf(data.confusions, row => numericRecord(row, ['n', 'day'])) &&
    mapOf(data.srs, isRecord) &&
    (data.history === undefined || isHistoryMap(data.history)) &&
    mapOf(data.singCleared, entry => typeof entry === 'boolean') &&
    mapOf(data.sheet, entry => isRecord(entry) &&
      (entry.best === undefined || numbers(entry.best)) &&
      (entry.learned === undefined || typeof entry.learned === 'boolean')) &&
    mapOf(data.toolDay, numbers) &&
    mapOf(data.learnDone, numbers) &&
    mapOf(data.learnRev, row => numericRecord(row, ['last', 'n', 'rv', 'best'])) &&
    mapOf(data.learnUnlock, numbers) &&
    (reading === undefined || (isRecord(reading) &&
      mapOf(reading.lv, row => numericRecord(row, ['s', 'acc', 't', 'n', 'rush', 'sv', 'ta', 'mn'])) &&
      mapOf(reading.nt, row => numericRecord(row, ['n', 'ok', 'ms', 'e', 't'])) &&
      (reading.tot === undefined || numericRecord(reading.tot, ['n', 'ok', 'ms', 'sess'])) &&
      ['prefs', 'book'].every(key => reading[key] === undefined || isRecord(reading[key]))));
}

export function parsePttV3(raw: string | null): PttV3Payload | null {
  if (!raw) return null;
  try {
    return readPttV3Value(parseJson(raw));
  } catch {
    return null;
  }
}

export function readPttV3Value(value: unknown): PttV3Payload | null {
  // Recognize a newer record before interpreting any of its nested structures.
  if (isPttEnvelope(value) && (pttSchema(value) > PTT_SCHEMA || hasFutureSightLedger(value))) return value;
  return isBackupPayload(value) ? value : null;
}

export function readPttV3(storage: StorageLike, key = PTT_KEY): ReadPttResult | null {
  const raw = storage.getItem(key);
  const payload = parsePttV3(raw);
  return payload && raw ? { raw, payload } : null;
}

export function writePttV3(storage: StorageLike, payload: PttV3Payload, key = PTT_KEY): string {
  // Imports carry the ledger in the transfer file. The live ledger has its own storage key.
  const { sightLedger: _sightLedger, ...data } = payload.data;
  const raw = JSON.stringify({ ...payload, data });
  storage.setItem(key, raw);
  return raw;
}

export function serializeProgressBackup(payload: PttV3Payload, ledger?: unknown): string {
  if (ledger === undefined) return JSON.stringify(payload);
  return JSON.stringify({ ...payload, data: { ...payload.data, sightLedger: ledger } });
}

/** Commit the live record and any transferred ledger together. Check writability when the ledger lock is held. */
export async function restoreProgressBackup(
  storage: SightReadingStorage,
  payload: PttV3Payload,
  nextGeneration: () => string,
  options?: { replace?: boolean; prepare?: () => Promise<boolean> },
) {
  const write = () => { writePttV3(storage, { ...payload, gen: nextGeneration() }); };
  const ledger = payload.data.sightLedger;
  if (hasFutureSightLedger(payload) || isFutureSightLedgerStorage(storage)) return { ok: false, reason: 'unsupported' } as const;
  if (isSightReadingLedger(ledger)) {
    return options?.replace
      ? srtReplaceLedgerTransaction(storage, ledger, write, options.prepare)
      : srtImportLedgerTransaction(storage, ledger, write, options?.prepare);
  }
  if (options?.prepare && !await options.prepare()) return null;
  write();
  return { ok: true } as const;
}

export type PttMigration = (payload: PttV3Payload) => PttV3Payload;

// PTT_MIGRATIONS[n - 1] upgrades a schema n record to schema n + 1.
// For each change to the saved format, append one entry and a fixture test.
export const PTT_MIGRATIONS: readonly PttMigration[] = [];
export const PTT_SCHEMA = PTT_MIGRATIONS.length + 1;

/** Records written before the schema field existed are schema 1. */
export function pttSchema(payload: PttV3Payload): number {
  const schema = payload.schema;
  return typeof schema === 'number' && Number.isInteger(schema) && schema >= 1 ? schema : 1;
}

export type PttMigrateResult =
  | { status: 'current'; payload: PttV3Payload }
  | { status: 'migrated'; payload: PttV3Payload; from: number }
  | { status: 'too-new'; schema: number };

/** Brings a record up to the current schema. A record from a newer build is reported, never changed. */
export function migratePtt(payload: PttV3Payload, migrations: readonly PttMigration[] = PTT_MIGRATIONS): PttMigrateResult {
  const target = migrations.length + 1, from = pttSchema(payload);
  if (from > target) return { status: 'too-new', schema: from };
  if (from === target) return { status: 'current', payload };
  let next = payload;
  for (let schema = from; schema < target; schema++) {
    const step = migrations[schema - 1];
    if (!step) throw new Error(`missing migration from schema ${schema}`);
    next = step(next);
    if (!isBackupPayload(next)) throw new Error(`migration from schema ${schema} returned an invalid record`);
  }
  return { status: 'migrated', payload: { ...next, schema: target }, from };
}

export function legacySettings(storage: StorageLike, key = 'ptt-settings-v2'): Record<string, unknown> | null {
  const raw = storage.getItem(key);
  if (!raw) return null;
  try {
    const value = parseJson(raw);
    return isRecord(value) ? value : null;
  } catch {
    return null;
  }
}

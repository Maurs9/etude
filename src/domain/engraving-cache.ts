// Engravings kept between visits, so a score that was drawn before opens without engraving it again. One record per
// score (the key is a hash of its MusicXML), compressed, in a database of its own. It is a cache and nothing else:
// every failure reads as "nothing saved", it is never part of a backup or an export, and removing a score from the
// library empties it.
const DATABASE = 'etude-engraving-cache-v1';
const META = 'meta', BODY = 'body';

/** At most this many scores and bytes; a single engraving over `entryBytes` is not kept at all. */
export const ENGRAVING_CACHE_LIMITS = { entries: 16, bytes: 24 * 1024 * 1024, entryBytes: 8 * 1024 * 1024 } as const;

export interface EngravingCacheMeta { id: string; signature: string; bytes: number; usedAt: number }
export interface EngravingCacheEntry { markup: string; data: unknown }

/** The records to delete so that a new one fits, least recently used first. Null: the new one is too large to keep. */
export function engravingCacheEvictions(
  entries: readonly EngravingCacheMeta[], incoming: { id: string; bytes: number },
  limits: { entries: number; bytes: number; entryBytes: number } = ENGRAVING_CACHE_LIMITS,
): string[] | null {
  if (incoming.bytes > limits.entryBytes || incoming.bytes > limits.bytes || limits.entries < 1) return null;
  const others = entries.filter((entry) => entry.id !== incoming.id).sort((a, b) => a.usedAt - b.usedAt || a.id.localeCompare(b.id));
  let count = others.length + 1, bytes = others.reduce((sum, entry) => sum + entry.bytes, incoming.bytes);
  const evicted: string[] = [];
  for (const entry of others) {
    if (count <= limits.entries && bytes <= limits.bytes) break;
    evicted.push(entry.id);
    count--;
    bytes -= entry.bytes;
  }
  return evicted;
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isMeta = (value: unknown): value is EngravingCacheMeta => isRecord(value) && typeof value.id === 'string' && typeof value.signature === 'string'
  && typeof value.bytes === 'number' && typeof value.usedAt === 'number';

// A failed write (most likely an origin out of room) turns the cache off until the next visit.
let disabled = false;
// Times the cache was emptied in this visit. A drawing made before the last one is not saved after it: the score it
// shows may be the one that was deleted.
let emptied = 0;

export function engravingCacheGeneration(): number {
  return emptied;
}
let opening: Promise<IDBDatabase> | null = null;

/** Whether this browser can keep engravings: storage, compression and hashing are all needed. */
export function engravingCacheAvailable(): boolean {
  return !disabled && typeof indexedDB !== 'undefined' && typeof CompressionStream === 'function' && typeof DecompressionStream === 'function'
    && typeof crypto !== 'undefined' && !!crypto.subtle;
}

function database(): Promise<IDBDatabase> {
  opening ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(META)) db.createObjectStore(META, { keyPath: 'id' });
      if (!db.objectStoreNames.contains(BODY)) db.createObjectStore(BODY);
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); opening = null; };
      db.onclose = () => { opening = null; };
      resolve(db);
    };
    request.onerror = () => reject(request.error ?? new Error('The engraving cache could not be opened'));
    request.onblocked = () => reject(new Error('The engraving cache is blocked by another tab'));
  }).catch((error: unknown) => {
    opening = null;
    throw error;
  });
  return opening;
}

const settled = (transaction: IDBTransaction) => new Promise<void>((resolve, reject) => {
  transaction.oncomplete = () => resolve();
  transaction.onerror = transaction.onabort = () => reject(transaction.error ?? new Error('The engraving cache transaction was aborted'));
});
const answer = <T>(request: IDBRequest<T>) => new Promise<T>((resolve, reject) => {
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error ?? new Error('The engraving cache request failed'));
});
const pack = (text: string) => new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();
const unpack = (bytes: ArrayBuffer) => new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();

/** The key of a score: the SHA-256 of its MusicXML, in hex. */
export async function engravingCacheId(xml: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(xml));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** The engraving saved for this score, if it was drawn for exactly `signature`. Reading it marks it as used. */
export async function engravingCacheRead(id: string, signature: string): Promise<EngravingCacheEntry | null> {
  if (!engravingCacheAvailable()) return null;
  try {
    const db = await database();
    const transaction = db.transaction([META, BODY], 'readonly');
    const meta: unknown = await answer(transaction.objectStore(META).get(id));
    if (!isMeta(meta) || meta.signature !== signature) return null;
    const body: unknown = await answer(transaction.objectStore(BODY).get(id));
    if (!isRecord(body) || !(body.markup instanceof ArrayBuffer)) return null;
    const markup = await unpack(body.markup);
    try {
      db.transaction(META, 'readwrite').objectStore(META).put({ ...meta, usedAt: Date.now() });
    } catch { /* the record stays where it was in the eviction order */ }
    return { markup, data: body.data };
  } catch {
    return null;
  }
}

/** Keep one engraving for this score, replacing any other, and make room for it. False: nothing was saved. */
export async function engravingCacheWrite(id: string, signature: string, entry: EngravingCacheEntry): Promise<boolean> {
  if (!engravingCacheAvailable()) return false;
  try {
    const markup = await pack(entry.markup), bytes = markup.byteLength + JSON.stringify(entry.data).length;
    const db = await database();
    const transaction = db.transaction([META, BODY], 'readwrite'), metas = transaction.objectStore(META), bodies = transaction.objectStore(BODY);
    const finished = settled(transaction);
    finished.catch(() => { /* reported by the await below */ });
    const stored: unknown = await answer(metas.getAll());
    const evicted = engravingCacheEvictions(Array.isArray(stored) ? stored.filter(isMeta) : [], { id, bytes });
    if (evicted) {
      for (const old of evicted) {
        metas.delete(old);
        bodies.delete(old);
      }
      const meta: EngravingCacheMeta = { id, signature, bytes, usedAt: Date.now() };
      metas.put(meta);
      bodies.put({ markup, data: entry.data }, id);
    }
    await finished;
    return !!evicted;
  } catch {
    // Give the room back: progress and backups share this origin's storage.
    disabled = true;
    await engravingCacheClear();
    return false;
  }
}

/** Forget one score's engraving (a record that could not be used). */
export async function engravingCacheRemove(id: string): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  try {
    const db = await database();
    const transaction = db.transaction([META, BODY], 'readwrite');
    transaction.objectStore(META).delete(id);
    transaction.objectStore(BODY).delete(id);
    await settled(transaction);
  } catch { /* nothing was kept, or storage is unavailable */ }
}

/** Forget every saved engraving. */
export async function engravingCacheClear(): Promise<void> {
  emptied++;
  if (typeof indexedDB === 'undefined') return;
  try {
    const db = await database();
    const transaction = db.transaction([META, BODY], 'readwrite');
    transaction.objectStore(META).clear();
    transaction.objectStore(BODY).clear();
    await settled(transaction);
  } catch { /* nothing was kept, or storage is unavailable */ }
}

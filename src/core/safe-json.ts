// JSON parsing for persisted and imported records, without keys that could reach a prototype.

export function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

export function isSafeRecordKey(key: string): boolean {
  return key !== '__proto__' && key !== 'constructor' && key !== 'prototype';
}

// An unsafe key is either spelled out between quotes or hidden behind a \u escape.
const MAY_HOLD_UNSAFE_KEY = /\\u|"(?:__proto__|constructor|prototype)"/;

const parseUnknown: (text: string, reviver?: (key: string, value: unknown) => unknown) => unknown = JSON.parse;

export function parseJson(text: string): unknown {
  // A reviver is several times slower than a plain parse, so it only runs when the text could need it.
  return MAY_HOLD_UNSAFE_KEY.test(text)
    ? parseUnknown(text, (key, value) => isSafeRecordKey(key) ? value : undefined)
    : parseUnknown(text);
}

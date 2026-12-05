import { afterEach, describe, expect, it, vi } from 'vitest';
import { isRecord, parseJson } from '../../src/core/safe-json.ts';

describe('safe JSON parsing', () => {
  afterEach(() => vi.restoreAllMocks());

  it('distinguishes plain records from null, arrays, and primitives', () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord({ a: 1 })).toBe(true);
    for (const value of [null, undefined, [], [1], 'text', 42, true, false]) {
      expect(isRecord(value)).toBe(false);
    }
  });

  it.each([
    ['spelled out', '{"a":{"__proto__":{"x":1},"constructor":2,"prototype":3,"b":4}}'],
    ['escaped underscore', '{"a":{"\\u005f_proto__":{"x":1},"b":4}}'],
    ['escaped letter', '{"a":{"\\u0063onstructor":2,"protot\\u0079pe":3,"b":4}}'],
    ['inside an array, with spaces', '{"a":{"list":[{ "prototype" : 1 }],"b":4}}'],
  ])('drops reserved keys at any depth: %s', (_, text) => {
    const { a } = parseJson(text);
    expect(a.b ?? 4).toBe(4);
    for (const record of [a, ...(a.list ?? [])]) {
      expect(Object.keys(record).filter(key => ['__proto__', 'constructor', 'prototype'].includes(key))).toEqual([]);
      expect(Object.getPrototypeOf(record)).toBe(Object.prototype);
    }
  });

  it('keeps reserved words that are values, and ordinary escapes', () => {
    const text = '{"title":"constructor","note":"a\\u0007b","path":"c:\\\\users","list":["__proto__"]}';
    expect(parseJson(text)).toEqual(JSON.parse(text));
  });

  it('uses a plain parse when no key can be reserved', () => {
    const parse = vi.spyOn(JSON, 'parse');
    // The module holds its own reference to JSON.parse, so a fresh import picks up the spy.
    vi.resetModules();
    return import('../../src/core/safe-json.ts').then(fresh => {
      expect(fresh.parseJson('{"errorMs":-12.5}')).toEqual({ errorMs: -12.5 });
      expect(parse.mock.calls.at(-1)).toHaveLength(1);
    });
  });

  it('still throws on malformed text', () => {
    expect(() => parseJson('{broken')).toThrow(SyntaxError);
  });
});

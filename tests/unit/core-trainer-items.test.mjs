import { describe, expect, it } from 'vitest';
import { CATS, INTRO_CH, INTRO_IV, INTRO_SC, INTRO_TIERS, ITEMS, ITEM_BY_ID, isCatKey } from '../../src/core/trainer-items.ts';
import { isSubset, randItem, setEq, shuffle } from '../../src/core/collections.ts';

describe('core trainer items', () => {
  it('builds one unique, indexed item per interval, chord, scale and progression in introduction order', () => {
    const ids = ITEMS.map((it) => it.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const it of ITEMS) expect(ITEM_BY_ID[it.id]).toBe(it);
    expect(ITEMS.filter((it) => it.cat === 'interval').map((it) => it.semi)).toEqual(INTRO_IV);
    expect(ITEMS.filter((it) => it.cat === 'chord').map((it) => it.short)).toEqual(INTRO_CH.filter((s) => ITEM_BY_ID['ch:' + s]));
    expect(ITEMS.filter((it) => it.cat === 'scale').length).toBeLessThanOrEqual(INTRO_SC.length);
    expect(ITEMS.some((it) => it.cat === 'prog')).toBe(true);
    expect(ITEM_BY_ID['iv:7']).toMatchObject({ cat: 'interval', semi: 7, intro: 0 });
    expect(isCatKey('chord')).toBe(true);
    expect(isCatKey('melody')).toBe(false);
    expect(Object.keys(CATS)).toEqual(['interval', 'chord', 'scale', 'prog']);
  });
});

describe('introduction order', () => {
  it('places every item in one tier', () => {
    const order = INTRO_TIERS.flat();
    expect([...order].sort()).toEqual(ITEMS.map((it) => it.id).sort());
    expect(ITEMS.map((it) => it.intro).sort((a, b) => a - b)).toEqual(order.map((_, i) => i));
  });

  it('teaches the major scale and I–IV–V in the first days, before any extended chord', () => {
    const at = (id) => ITEM_BY_ID[id].intro;
    expect(at('sc:Major (Ionian)')).toBeLessThan(10);
    expect(at('pr:I–IV–V')).toBeLessThan(10);
    for (const chord of ['ch:9', 'ch:11', 'ch:13', 'ch:7♯9']) expect(at(chord)).toBeGreaterThan(at('pr:12-bar blues'));
  });

  it('introduces the chords of a progression before the progression', () => {
    for (const it of ITEMS) {
      if (it.cat !== 'prog') continue;
      for (const [, symbol] of it.ref.chords) expect(ITEM_BY_ID['ch:' + symbol].intro, `${it.short}: ${symbol}`).toBeLessThan(it.intro);
    }
  });
});

describe('core collections', () => {
  it('compares, samples and shuffles without mutating the source', () => {
    expect(setEq([1, 2], [1, 2])).toBe(true);
    expect(setEq([1, 2], [2, 1])).toBe(false);
    expect(setEq([1], [1, 2])).toBe(false);
    expect(isSubset([1, 3], [1, 2, 3])).toBe(true);
    expect(isSubset([4], [1, 2, 3])).toBe(false);
    expect([1, 2, 3]).toContain(randItem([1, 2, 3]));
    const src = [1, 2, 3, 4, 5];
    const out = shuffle(src);
    expect(src).toEqual([1, 2, 3, 4, 5]);
    expect([...out].sort()).toEqual(src);
  });
});

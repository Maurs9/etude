import { describe, expect, it } from 'vitest';
import { buildIdentifier, injectBuildId } from '../../scripts/build.mjs';
import { ENGRAVING_CACHE_LIMITS, engravingCacheEvictions } from '../../src/domain/engraving-cache.ts';
import {
  RestoredScoreEngine, SCORE_SNAPSHOT_FORMAT, decodeScoreSnapshot, encodeScoreSnapshot, isScoreSnapshotData,
  scoreSnapshotLayout, scoreSnapshotSignature,
} from '../../src/features/score-player/score-snapshot.ts';

// A stand-in for an element of the page: what the snapshot reads is its kind and two attributes.
class Node {
  constructor(kind, attributes = {}) {
    this.kind = kind;
    this.attributes = attributes;
  }
  getAttribute(name) {
    return name in this.attributes ? this.attributes[name] : null;
  }
}
const isHead = (element) => element.kind === 'head';
const isPage = (element) => element.kind === 'page';

// One page with two notes (the second drawn as two noteheads), a dynamic carried by an element and a marking without one.
function page() {
  const elements = [
    new Node('page'),
    new Node('group'),
    new Node('head', { 'data-i': '0' }),
    new Node('head', { 'data-i': '1' }),
    new Node('head', { 'data-i': '1' }),
    new Node('text', { 'data-sym': '0' }),
    new Node('group'),
  ];
  const [sheet, , first, second, tied, dynamic] = elements;
  const spelling = new Map([[first, { letter: 0, alter: 0 }], [tied, { letter: 6, alter: -1 }]]);
  const source = {
    heads: new Map([[0, [first]], [1, [second, tied]]]),
    spelling: (element) => spelling.get(element),
    geo: {
      scale: 12.5, pages: [sheet, null],
      systems: [{ page: 0, top: 10, bottom: 90 }],
      measures: [{ sys: 0, x0: 1, xn: 2, x1: 30, xs: 3, cx: 15, b0: 0, b1: 4 }, undefined],
      measureOrder: [0],
      anchors: [{ beat: 0, x: 4, sys: 0 }, { beat: 4, x: 30, sys: 0, end: true }],
    },
    syms: [
      { kind: 'dyn', val: 'mf', el: dynamic, loose: false, page: sheet, x0: 1, y0: 2, x1: 3, y1: 4 },
      { kind: undefined, val: { type: 'quarter', dots: 1 }, el: null, loose: true, page: sheet, x0: 5, y0: 6, x1: 7, y1: 8 },
    ],
    pedalUnresolved: undefined,
    fit: { key: 'page|1', step: 2, on: true },
    hasPaint: true,
    zoom: 0.8,
  };
  return { elements, source };
}
const encoded = () => {
  const { elements, source } = page();
  return { elements, source, data: encodeScoreSnapshot(source, elements.length, (element) => elements.indexOf(element)) };
};
const stored = (data) => JSON.parse(JSON.stringify(data));

describe('score snapshot', () => {
  it('survives storage and gives back the same elements, spellings, geometry and markings', () => {
    const { elements, source, data } = encoded();
    expect(isScoreSnapshotData(stored(data))).toBe(true);
    const restored = decodeScoreSnapshot(stored(data), elements, isHead, isPage);
    expect(restored).not.toBeNull();
    expect([...restored.heads]).toEqual([...source.heads]);
    expect(restored.heads.get(1)[1]).toBe(elements[4]);
    expect(restored.spelling).toEqual([[elements[2], 0, 0], [elements[4], 6, -1]]);
    expect(restored.geo).toEqual(source.geo);
    expect(restored.geo.pages[0]).toBe(elements[0]);
    expect(restored.syms).toEqual(source.syms);
    expect(restored.syms[0].el).toBe(elements[5]);
    expect(restored).toMatchObject({ pedalUnresolved: null, fit: source.fit, hasPaint: true, zoom: 0.8 });
  });

  it('keeps an unresolved-pedal note and a missing measure order', () => {
    const { elements, source } = page();
    source.pedalUnresolved = '3';
    delete source.geo.measureOrder;
    source.fit = null;
    const data = stored(encodeScoreSnapshot(source, elements.length, (element) => elements.indexOf(element)));
    const restored = decodeScoreSnapshot(data, elements, isHead, isPage);
    expect(restored.pedalUnresolved).toBe('3');
    expect(restored.fit).toBeNull();
    expect('measureOrder' in restored.geo).toBe(false);
  });

  it('gives no snapshot when something the player holds is not in the saved markup', () => {
    const { elements, source } = page();
    const kept = elements.filter((element) => element !== elements[5]);
    expect(encodeScoreSnapshot(source, kept.length, (element) => kept.indexOf(element))).toBeNull();
    const withoutHead = elements.filter((element) => element !== elements[3]);
    expect(encodeScoreSnapshot(source, withoutHead.length, (element) => withoutHead.indexOf(element))).toBeNull();
  });

  it('is not used on a markup that is not the one it was taken from', () => {
    const { elements, data } = encoded();
    const decode = (list) => decodeScoreSnapshot(stored(data), list, isHead, isPage);
    expect(decode(elements.slice(0, -1))).toBeNull();
    expect(decode([...elements, new Node('group')])).toBeNull();
    const swap = (index, node) => elements.map((element, at) => at === index ? node : element);
    expect(decode(swap(2, new Node('head', { 'data-i': '7' })))).toBeNull();
    expect(decode(swap(2, new Node('head')))).toBeNull();
    expect(decode(swap(3, new Node('text', { 'data-i': '1' })))).toBeNull();
    expect(decode(swap(0, new Node('svg')))).toBeNull();
    expect(decode(swap(5, new Node('text', { 'data-sym': '1' })))).toBeNull();
    // A marking's element may have lost its number (the hover then reads the box alone), not carry another one.
    expect(decode(swap(5, new Node('text')))).not.toBeNull();
  });

  it('rejects stored values of another shape or with positions outside the markup', () => {
    const { data } = encoded();
    const broken = (change) => {
      const copy = stored(data);
      change(copy);
      return isScoreSnapshotData(copy);
    };
    for (const value of [null, undefined, 'text', 12, [], {}, { count: 7 }]) expect(isScoreSnapshotData(value)).toBe(false);
    expect(broken(() => {})).toBe(true);
    expect(broken((copy) => { copy.count = 0; })).toBe(false);
    expect(broken((copy) => { copy.count = 7.5; })).toBe(false);
    expect(broken((copy) => { copy.zoom = 0; })).toBe(false);
    expect(broken((copy) => { copy.zoom = '1'; })).toBe(false);
    expect(broken((copy) => { delete copy.hasPaint; })).toBe(false);
    expect(broken((copy) => { copy.pedalUnresolved = 3; })).toBe(false);
    expect(broken((copy) => { copy.fit = { key: 'page', step: 1 }; })).toBe(false);
    expect(broken((copy) => { copy.heads[0][1] = [7]; })).toBe(false);
    expect(broken((copy) => { copy.heads[0][1] = [-1]; })).toBe(false);
    expect(broken((copy) => { copy.heads[0][1] = []; })).toBe(false);
    expect(broken((copy) => { copy.heads[0][0] = -1; })).toBe(false);
    expect(broken((copy) => { copy.heads = { 0: [2] }; })).toBe(false);
    expect(broken((copy) => { copy.spell[0] = [2, 'c', 0]; })).toBe(false);
    expect(broken((copy) => { copy.spell[0][0] = 99; })).toBe(false);
    expect(broken((copy) => { copy.geo.scale = 0; })).toBe(false);
    expect(broken((copy) => { copy.geo.pages = [9]; })).toBe(false);
    expect(broken((copy) => { copy.geo.systems[0].page = 2; })).toBe(false);
    expect(broken((copy) => { copy.geo.systems[0].top = null; })).toBe(false);
    expect(broken((copy) => { copy.geo.measures[0].sys = 1; })).toBe(false);
    expect(broken((copy) => { delete copy.geo.measures[0].cx; })).toBe(false);
    expect(broken((copy) => { copy.geo.measureOrder = [2]; })).toBe(false);
    expect(broken((copy) => { copy.geo.anchors[0].sys = 1; })).toBe(false);
    expect(broken((copy) => { copy.geo.anchors[1].end = 'yes'; })).toBe(false);
    expect(broken((copy) => { copy.syms[0].el = 7; })).toBe(false);
    expect(broken((copy) => { copy.syms[0].page = -1; })).toBe(false);
    expect(broken((copy) => { copy.syms[1].val = { type: 'quarter' }; })).toBe(false);
    expect(broken((copy) => { copy.syms[0].x1 = '3'; })).toBe(false);
    expect(decodeScoreSnapshot({ ...stored(data), count: 3 }, page().elements.slice(0, 3), isHead, isPage)).toBeNull();
  });

  it('does not bind one note twice or spell an element that is not a bound notehead', () => {
    const { elements, data } = encoded();
    const twice = stored(data);
    twice.heads.push([0, [2]]);
    expect(decodeScoreSnapshot(twice, elements, isHead, isPage)).toBeNull();
    const stray = stored(data);
    stray.spell.push([1, 0, 0]);
    expect(decodeScoreSnapshot(stray, elements, isHead, isPage)).toBeNull();
  });

  it('is valid only for the build, source, language, note naming, pixel ratio and layout it was drawn for', () => {
    const context = { build: '0123456789abcdef', kind: 'xml', notes: 901, language: 'en', notation: 'letters', pixelRatio: 2, layout: 'page|paper|1|640|0|1' };
    const signature = scoreSnapshotSignature(context);
    expect(signature.startsWith(`${SCORE_SNAPSHOT_FORMAT}|`)).toBe(true);
    expect(scoreSnapshotSignature({ ...context })).toBe(signature);
    for (const change of [{ build: 'fedcba9876543210' }, { kind: 'midi' }, { notes: 902 }, { language: 'ro' }, { notation: 'solfege' }, { pixelRatio: 3 }, { layout: 'page|paper|1|641|0|1' }])
      expect(scoreSnapshotSignature({ ...context, ...change })).not.toBe(signature);
  });

  it('describes a layout without the counter of the visit', () => {
    expect(scoreSnapshotLayout('7|page|paper|1|640|0|1')).toBe('page|paper|1|640|0|1');
    expect(scoreSnapshotLayout('12|page|paper|1|640|0|1')).toBe(scoreSnapshotLayout('3|page|paper|1|640|0|1'));
  });

  it('stands in for the engraver with the zoom alone', async () => {
    const engine = new RestoredScoreEngine(0.75);
    expect(engine.getZoom()).toBe(0.75);
    expect(engine.getTitleNode()).toBeNull();
    for (const call of [() => engine.render(), () => engine.readLayout(), () => engine.readCursor(), () => engine.setZoom(1), () => engine.forEachRenderedNote(() => {}),
      () => engine.updateRules({}), () => engine.readRules(), () => engine.setOptions({}), () => engine.setCustomPageFormat(1, 1), () => engine.hasExtraBreaks()])
      expect(call).toThrow(/no engraver/);
    await expect(engine.load('<score-partwise/>')).rejects.toThrow(/no engraver/);
  });
});

describe('engraving cache room', () => {
  const limits = { entries: 3, bytes: 100, entryBytes: 60 };
  const entry = (id, bytes, usedAt) => ({ id, signature: 's', bytes, usedAt });

  it('keeps everything while there is room', () => {
    expect(engravingCacheEvictions([], { id: 'a', bytes: 10 }, limits)).toEqual([]);
    expect(engravingCacheEvictions([entry('a', 10, 1), entry('b', 10, 2)], { id: 'c', bytes: 10 }, limits)).toEqual([]);
  });

  it('drops the least recently used records until the new one fits', () => {
    const entries = [entry('new', 10, 30), entry('old', 10, 10), entry('mid', 10, 20)];
    expect(engravingCacheEvictions(entries, { id: 'd', bytes: 10 }, limits)).toEqual(['old']);
    expect(engravingCacheEvictions([entry('old', 40, 10), entry('mid', 40, 20)], { id: 'd', bytes: 50 }, limits)).toEqual(['old']);
    expect(engravingCacheEvictions([entry('old', 40, 10), entry('mid', 50, 20)], { id: 'd', bytes: 60 }, limits)).toEqual(['old', 'mid']);
  });

  it('replaces the record of the same score without counting it twice', () => {
    const entries = [entry('a', 40, 1), entry('b', 30, 2), entry('c', 20, 3)];
    expect(engravingCacheEvictions(entries, { id: 'a', bytes: 50 }, limits)).toEqual([]);
    expect(engravingCacheEvictions(entries, { id: 'c', bytes: 40 }, limits)).toEqual(['a']);
  });

  it('breaks a tie in time by name, so the order is always the same', () => {
    const entries = [entry('b', 10, 5), entry('a', 10, 5), entry('c', 10, 5)];
    expect(engravingCacheEvictions(entries, { id: 'd', bytes: 10 }, limits)).toEqual(['a']);
  });

  it('does not keep an engraving that is too large, and leaves the others alone', () => {
    expect(engravingCacheEvictions([entry('a', 10, 1)], { id: 'b', bytes: 61 }, limits)).toBeNull();
    expect(engravingCacheEvictions([], { id: 'b', bytes: 10 }, { entries: 0, bytes: 100, entryBytes: 60 })).toBeNull();
    expect(engravingCacheEvictions([], { id: 'b', bytes: 50 }, { entries: 3, bytes: 40, entryBytes: 60 })).toBeNull();
  });

  it('holds a bounded number of scores and bytes', () => {
    expect(ENGRAVING_CACHE_LIMITS.entries).toBeGreaterThan(0);
    expect(ENGRAVING_CACHE_LIMITS.entryBytes).toBeLessThanOrEqual(ENGRAVING_CACHE_LIMITS.bytes);
    const full = Array.from({ length: ENGRAVING_CACHE_LIMITS.entries }, (_, index) => entry(`s${String(index).padStart(2, '0')}`, 1000, index));
    expect(engravingCacheEvictions(full, { id: 'next', bytes: 1000 })).toEqual(['s00']);
  });
});

describe('build identifier', () => {
  const manifest = [{ url: 'etude.html', hash: 'aa' }, { url: 'assets/app.js', hash: 'bb' }];

  it('is 16 hex digits that do not depend on the order of the files', () => {
    const id = buildIdentifier(manifest);
    expect(id).toMatch(/^[0-9a-f]{16}$/);
    expect(buildIdentifier([...manifest].reverse())).toBe(id);
  });

  it('changes with any file', () => {
    const id = buildIdentifier(manifest);
    expect(buildIdentifier([manifest[0], { url: 'assets/app.js', hash: 'bc' }])).not.toBe(id);
    expect(buildIdentifier([manifest[0], { url: 'assets/app2.js', hash: 'bb' }])).not.toBe(id);
    expect(buildIdentifier([...manifest, { url: 'vendor/osmd.js', hash: 'cc' }])).not.toBe(id);
    expect(buildIdentifier([manifest[0]])).not.toBe(id);
  });

  it('is written into the head once, after the charset', () => {
    const html = injectBuildId('<!doctype html><html><head><meta charset="utf-8" /><title>x</title></head></html>', '0123456789abcdef');
    expect(html).toContain('<meta charset="utf-8" />\n<meta name="etude-build" content="0123456789abcdef" />');
    expect(html.match(/etude-build/g)).toHaveLength(1);
  });

  it('refuses a page without a charset and anything that is not an identifier', () => {
    expect(() => injectBuildId('<html><head></head></html>', '0123456789abcdef')).toThrow(/charset/);
    expect(() => injectBuildId('<meta charset="utf-8" />', '"><script>')).toThrow(/16 hex digits/);
  });
});

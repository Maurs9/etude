// A drawn score, in a form that can be kept between visits: the page markup plus everything the player derived from the
// engraver, with each element replaced by its position among the markup's elements (document order). Browser-free:
// the player supplies the element lists.
import type { ScoreRenderer } from '../../domain/notation.js';
import type { ScoreGeoAnchor, ScoreGeoMeasure, ScoreGeoSystem, ScoreGeometry, ScoreSym } from '../../domain/score-symbols.js';

/** Raised whenever the stored shape or what the markup holds changes: older records are then ignored. */
export const SCORE_SNAPSHOT_FORMAT = 1;

export interface ScoreSnapshotSym {
  kind: string | null;
  val: string | { type: string; dots: number };
  /** Position of the marking's element, or -1 when no element carries it. */
  el: number;
  loose: boolean;
  page: number;
  x0: number; y0: number; x1: number; y1: number;
}

export interface ScoreSnapshotData {
  /** Elements in the markup: a markup that parses into another tree is not used. */
  count: number;
  /** Bound noteheads per note, in the order the engraver gave them. */
  heads: [note: number, elements: number[]][];
  /** How a notehead is spelled on the page. */
  spell: [element: number, letter: number, alter: number][];
  geo: {
    scale: number;
    /** Position of each page's element, or -1. */
    pages: number[];
    systems: ScoreGeoSystem[];
    measures: (ScoreGeoMeasure | null)[];
    measureOrder: number[] | null;
    anchors: ScoreGeoAnchor[];
  };
  syms: ScoreSnapshotSym[];
  pedalUnresolved: string | null;
  fit: { key: string; step: number; on: boolean } | null;
  hasPaint: boolean;
  /** The engraver's zoom for this drawing. */
  zoom: number;
}

export interface ScoreSnapshotSource {
  heads: ReadonlyMap<number, readonly Element[]>;
  spelling: (element: Element) => { letter: number; alter: number } | undefined;
  geo: ScoreGeometry;
  syms: readonly ScoreSym[];
  pedalUnresolved: string | undefined;
  fit: { key: string; step: number; on: boolean } | null | undefined;
  hasPaint: boolean;
  zoom: number;
}

export interface ScoreSnapshotPresentation<Head extends Element, Page extends Element> {
  heads: Map<number, Head[]>;
  spelling: [element: Head, letter: number, alter: number][];
  geo: Omit<ScoreGeometry, 'pages'> & { pages: (Page | null)[] };
  syms: ScoreSym[];
  pedalUnresolved: string | null;
  fit: { key: string; step: number; on: boolean } | null;
  hasPaint: boolean;
  zoom: number;
}

/** What a drawing was made for, besides the score itself. Two equal signatures give the same engraving. */
export interface ScoreSnapshotContext {
  /** Identifies the published build; every new release draws again. */
  build: string;
  /** How the score reached the player (a MusicXML file is engraved by other rules than a generated score). */
  kind: string;
  notes: number;
  /** Interface language and note naming: labels inside the markup are written in them. */
  language: string;
  notation: string;
  pixelRatio: number;
  /** The player's layout signature without its per-visit counter: view, look, zoom, width, margins and breaks. */
  layout: string;
}

export function scoreSnapshotSignature(context: ScoreSnapshotContext): string {
  return [SCORE_SNAPSHOT_FORMAT, context.build, context.kind, context.notes, context.language, context.notation, context.pixelRatio, context.layout].join('|');
}

/** A layout signature starts with the counter of the visit's loads; the rest describes the drawing. */
export function scoreSnapshotLayout(renderSignature: string): string {
  return renderSignature.slice(renderSignature.indexOf('|') + 1);
}

/** Replace every element by its position. `indexOf` returns -1 for an element that is not in the markup: there is then no snapshot. */
export function encodeScoreSnapshot(source: ScoreSnapshotSource, count: number, indexOf: (element: Element) => number): ScoreSnapshotData | null {
  let complete = true;
  const at = (element: Element) => {
    const index = indexOf(element);
    if (index < 0) complete = false;
    return index;
  };
  const heads: ScoreSnapshotData['heads'] = [], spell: ScoreSnapshotData['spell'] = [];
  source.heads.forEach((elements, note) => {
    heads.push([note, elements.map((element) => {
      const index = at(element), spelling = source.spelling(element);
      if (spelling) spell.push([index, spelling.letter, spelling.alter]);
      return index;
    })]);
  });
  const geo: ScoreSnapshotData['geo'] = {
    scale: source.geo.scale,
    pages: Array.from(source.geo.pages, (page) => page ? at(page) : -1),
    systems: source.geo.systems.map((system) => ({ ...system })),
    measures: Array.from(source.geo.measures, (measure) => measure ? { ...measure } : null),
    measureOrder: source.geo.measureOrder ? [...source.geo.measureOrder] : null,
    anchors: source.geo.anchors.map((anchor) => ({ ...anchor })),
  };
  const syms = source.syms.map((sym): ScoreSnapshotSym => ({
    kind: sym.kind ?? null,
    val: typeof sym.val === 'string' ? sym.val : { type: sym.val.type, dots: sym.val.dots },
    el: sym.el ? at(sym.el) : -1,
    loose: sym.loose,
    page: at(sym.page),
    x0: sym.x0, y0: sym.y0, x1: sym.x1, y1: sym.y1,
  }));
  if (!complete) return null;
  return {
    count, heads, spell, geo, syms,
    pedalUnresolved: source.pedalUnresolved ?? null,
    fit: source.fit ? { ...source.fit } : null,
    hasPaint: source.hasPaint,
    zoom: source.zoom,
  };
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isList = (value: unknown): value is unknown[] => Array.isArray(value);
const isNumber = (value: unknown): value is number => typeof value === 'number' && !Number.isNaN(value);
const isIndex = (value: unknown, count: number): value is number => typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < count;
const numbers = (record: Record<string, unknown>, keys: readonly string[]) => keys.every((key) => isNumber(record[key]));

/** Whether a stored value has the shape of a snapshot whose positions all fall inside its own element count. */
export function isScoreSnapshotData(value: unknown): value is ScoreSnapshotData {
  if (!isRecord(value)) return false;
  const { count, heads, spell, geo, syms, pedalUnresolved, fit, hasPaint, zoom } = value;
  if (typeof count !== 'number' || !Number.isInteger(count) || count < 1 || !isNumber(zoom) || zoom <= 0 || typeof hasPaint !== 'boolean') return false;
  if (pedalUnresolved !== null && typeof pedalUnresolved !== 'string') return false;
  if (fit !== null && !(isRecord(fit) && typeof fit.key === 'string' && isNumber(fit.step) && typeof fit.on === 'boolean')) return false;
  if (!isList(heads) || !heads.every((entry) => isList(entry) && entry.length === 2 && isIndex(entry[0], Infinity)
    && isList(entry[1]) && entry[1].length > 0 && entry[1].every((index) => isIndex(index, count)))) return false;
  if (!isList(spell) || !spell.every((entry) => isList(entry) && entry.length === 3 && isIndex(entry[0], count) && isNumber(entry[1]) && isNumber(entry[2]))) return false;
  if (!isRecord(geo) || !isNumber(geo.scale) || geo.scale <= 0) return false;
  const { pages, systems, measures, measureOrder, anchors } = geo;
  if (!isList(pages) || !pages.every((index) => index === -1 || isIndex(index, count))) return false;
  if (!isList(systems) || !systems.every((system) => isRecord(system) && isIndex(system.page, pages.length) && isNumber(system.top) && isNumber(system.bottom))) return false;
  if (!isList(measures) || !measures.every((measure) => measure === null
    || (isRecord(measure) && isIndex(measure.sys, systems.length) && numbers(measure, ['x0', 'xn', 'x1', 'xs', 'cx', 'b0', 'b1'])))) return false;
  if (measureOrder !== null && !(isList(measureOrder) && measureOrder.every((index) => isIndex(index, measures.length)))) return false;
  if (!isList(anchors) || !anchors.every((anchor) => isRecord(anchor) && isNumber(anchor.beat) && isNumber(anchor.x) && isIndex(anchor.sys, systems.length)
    && (anchor.end === undefined || typeof anchor.end === 'boolean'))) return false;
  return isList(syms) && syms.every((sym) => isRecord(sym) && (sym.kind === null || typeof sym.kind === 'string')
    && (typeof sym.val === 'string' || (isRecord(sym.val) && typeof sym.val.type === 'string' && isNumber(sym.val.dots)))
    && (sym.el === -1 || isIndex(sym.el, count)) && typeof sym.loose === 'boolean' && isIndex(sym.page, count) && numbers(sym, ['x0', 'y0', 'x1', 'y1']));
}

/** Put the elements back. Returns null when the markup is not the one the snapshot was taken from: another element
 * count, a notehead that is not bound to its note, a marking whose element does not carry its number, or a page or
 * notehead of the wrong kind. `isHead` and `isPage` say what the player accepts in those places. */
export function decodeScoreSnapshot<Head extends Element, Page extends Element>(
  data: unknown, elements: ArrayLike<Element>,
  isHead: (element: Element) => element is Head, isPage: (element: Element) => element is Page,
): ScoreSnapshotPresentation<Head, Page> | null {
  if (!isScoreSnapshotData(data) || elements.length !== data.count) return null;
  const heads = new Map<number, Head[]>(), headAt = new Map<number, Head>();
  for (const [note, indexes] of data.heads) {
    if (heads.has(note)) return null;
    const list: Head[] = [];
    for (const index of indexes) {
      const element = elements[index];
      if (!isHead(element) || element.getAttribute('data-i') !== String(note)) return null;
      list.push(element);
      headAt.set(index, element);
    }
    heads.set(note, list);
  }
  const spelling: [Head, number, number][] = [];
  for (const [index, letter, alter] of data.spell) {
    const element = headAt.get(index);
    if (!element) return null;
    spelling.push([element, letter, alter]);
  }
  const pages: (Page | null)[] = [];
  for (const index of data.geo.pages) {
    if (index < 0) {
      pages.push(null);
      continue;
    }
    const element = elements[index];
    if (!isPage(element)) return null;
    pages.push(element);
  }
  const syms: ScoreSym[] = [];
  for (const [number, sym] of data.syms.entries()) {
    const el = sym.el < 0 ? null : elements[sym.el], marked = el?.getAttribute('data-sym');
    if (marked != null && marked !== String(number)) return null;
    syms.push({ kind: sym.kind ?? undefined, val: sym.val, el, loose: sym.loose, page: elements[sym.page], x0: sym.x0, y0: sym.y0, x1: sym.x1, y1: sym.y1 });
  }
  const measures: (ScoreGeoMeasure | undefined)[] = data.geo.measures.map((measure) => measure ? { ...measure } : undefined);
  const geo: ScoreSnapshotPresentation<Head, Page>['geo'] = {
    scale: data.geo.scale, pages,
    systems: data.geo.systems.map((system) => ({ ...system })),
    measures,
    anchors: data.geo.anchors.map((anchor) => ({ ...anchor })),
  };
  if (data.geo.measureOrder) geo.measureOrder = [...data.geo.measureOrder];
  return { heads, spelling, geo, syms, pedalUnresolved: data.pedalUnresolved, fit: data.fit ? { ...data.fit } : null, hasPaint: data.hasPaint, zoom: data.zoom };
}

/** Stands where the engraver would be while a restored engraving is on the desk. It knows the drawing's zoom and
 * nothing else: before anything is drawn again, the player loads a real engraver in its place (scoreLayout). */
export class RestoredScoreEngine implements ScoreRenderer {
  constructor(private readonly zoom: number) {}
  private unavailable(): never {
    throw new Error('A restored engraving has no engraver; the player loads one before drawing');
  }
  getZoom(): number { return this.zoom; }
  getTitleNode(): SVGElement | null { return null; }
  updateRules(): void { this.unavailable(); }
  readRules(): never { return this.unavailable(); }
  load(): Promise<void> { return Promise.reject(new Error('A restored engraving has no engraver; the player loads one before drawing')); }
  setOptions(): void { this.unavailable(); }
  setCustomPageFormat(): void { this.unavailable(); }
  setZoom(): void { this.unavailable(); }
  render(): void { this.unavailable(); }
  readLayout(): never { return this.unavailable(); }
  readCursor(): never { return this.unavailable(); }
  hasExtraBreaks(): never { return this.unavailable(); }
  forEachRenderedNote(): void { this.unavailable(); }
}

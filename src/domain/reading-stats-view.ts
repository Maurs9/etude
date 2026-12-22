// Shared reading report collector and reading-stats renderer used by Progress without loading the full Read feature.
import { CATS, ITEMS } from '../core/trainer-items.js';
import { RD_ALL, RD_ALLIV, RD_UNITS, type ReadDrillLevel } from '../core/reading-curriculum.js';
import { maybeById } from './dom.js';
import { srClef, srLedger2 } from './grand-staff.js';
import type { buildPracticeReport, PracticeReportPieceInput } from './progress-report.js';
import { PIECES } from './repertoire-data.js';
import type { LibraryItem } from './score-library-types.js';
import { SR_LET, srPitch, ssNotehead } from './score-types.js';
import type { ChordTemplate, NoteSystem, ProgressionTemplate } from './theory.js';
import type { ReadDrillData, StoredTrainerData, TranslateFn } from './views.js';
import {
  SRT_BOOK_PIECES, srtBookTally, srtDemonstratedLevel, srtNormalizeBookState, srtPiecesRead, type ReadingBookState,
} from '../sight-reading/book-stats.js';

type HeatClef = 'treble' | 'bass' | 'alto' | 'tenor';

const RD_REF: Record<HeatClef, number> = { treble: 30, bass: 18, alto: 24, tenor: 22 };
const RD_CLEFC: Record<HeatClef, string> = { treble: 't', bass: 'b', alto: 'a', tenor: 'n' };
const RD_MAJ = ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'];

const normalizedBooks = new WeakSet<object>();

export function normalizedReadingBook(rd: ReadDrillData): ReadingBookState {
  const known = rd.book;
  if (known && typeof known === 'object' && normalizedBooks.has(known)) return known;
  const state = srtNormalizeBookState(known);
  rd.book = state;
  normalizedBooks.add(state);
  return state;
}

export interface CollectPracticeReportOptions {
  readonly data: StoredTrainerData;
  readonly rd: ReadDrillData;
  readonly today: number;
  readonly streak: number;
  readonly mastered: number;
  readonly lessonsDone: number;
  readonly catLabel: (category: string) => string;
  readonly itemLabel: (item: { cat: string; semi?: number; ref?: ChordTemplate | ProgressionTemplate; name?: string }) => string;
  readonly rdStarCount: (value: unknown) => number;
  readonly srPieceTitle: (piece: (typeof PIECES)[number]) => string;
  readonly libraryItems?: readonly LibraryItem[];
}

export function collectPracticeReportData(
  buildReport: typeof buildPracticeReport,
  options: CollectPracticeReportOptions,
): ReturnType<typeof buildPracticeReport> {
  const { data, rd, today, streak, mastered, lessonsDone, catLabel, itemLabel, rdStarCount, srPieceTitle, libraryItems = [] } = options;
  const book = normalizedReadingBook(rd);
  const tally = srtBookTally(book, book.level);
  const stars = RD_ALL.reduce((sum, level) => sum + rdStarCount(rd.lv[level.id]?.s), 0);
  const pieces: PracticeReportPieceInput[] = [];
  for (const piece of PIECES) {
    const rec = data.sheet[piece.id];
    if (rec && (rec.learned || rec.best)) {
      pieces.push({
        title: srPieceTitle(piece),
        source: 'builtin',
        learned: !!rec.learned,
        bestPct: rec.best ? rec.best : null,
      });
    }
  }
  for (const item of libraryItems) {
    const learned = item.status === 'mastered';
    const bestPct = typeof item.best === 'number' ? item.best : null;
    if (learned || bestPct !== null) {
      pieces.push({
        title: item.title || item.name,
        source: 'library',
        learned,
        bestPct,
      });
    }
  }
  return buildReport({
    today,
    totalReviews: data.totalReviews || 0,
    totalCorrect: data.totalCorrect || 0,
    streak,
    bestStreak: data.bestStreak || 0,
    mastered,
    totalItems: ITEMS.length,
    srs: data.srs,
    history: data.history || {},
    items: ITEMS,
    categories: Object.keys(CATS),
    catLabel,
    itemLabel: (it) => {
      const full = ITEMS.find((candidate) => candidate.id === it.id);
      return full ? itemLabel(full) : it.id;
    },
    reading: {
      bookLevel: book.level,
      demonstratedLevel: srtDemonstratedLevel(book),
      bookDone: tally.done,
      bookTotal: SRT_BOOK_PIECES,
      piecesRead: srtPiecesRead(book),
      drillAnswers: rd.tot.n,
      drillCorrect: rd.tot.ok,
      stars,
    },
    pieces,
    lessonsDone,
  });
}

export interface RenderReadingStatsOptions {
  readonly rd: ReadDrillData;
  readonly notation: NoteSystem;
  readonly t: TranslateFn;
  readonly rdEsc: (value: string | number | undefined) => string;
  readonly statHTML: (value: string | number, label: string) => string;
  readonly rdStarCount: (value: unknown) => number;
  readonly rdLvName: (level: ReadDrillLevel) => string;
  readonly spelledName: (notation: NoteSystem, li: number, acc: number) => string;
  readonly anNum: (x: number, decimals: number, minDecimals?: number) => string;
}

function rdCClef(x: number, cy: number): string {
  const p = (s: number) => `<path class="rdx-cc" d="M ${x + 9},${cy} C ${x + 13},${cy - 3 * s} ${x + 14},${cy - 8 * s} ${x + 15},${cy - 11 * s} C ${x + 18},${cy - 8 * s} ${x + 24},${cy - 10 * s} ${x + 24},${cy - 17 * s} C ${x + 24},${cy - 25 * s} ${x + 16},${cy - 26 * s} ${x + 12},${cy - 21 * s}"/>`;
  return `<g class="rdx-cclef"><rect x="${x}" y="${cy - 24}" width="4.5" height="48"/><rect x="${x + 6.5}" y="${cy - 24}" width="1.6" height="48"/>${p(1)}${p(-1)}</g>`;
}

function heatSvg(
  clef: HeatClef,
  cols: ReadonlyArray<{ li: number; oct: number; hc: string | null; tip: string }>,
  lbl: readonly (string | number)[],
  lblCls: readonly string[],
  aria: string,
  rdEsc: (value: string | number | undefined) => string,
): string {
  const top = 40;
  const colW = 24;
  const L0 = 8;
  const head = (clef === 'treble' || clef === 'bass') ? srClef(clef, L0 + 8, top) : rdCClef(L0 + 10, top + (clef === 'alto' ? 24 : 12));
  const x0 = L0 + 4 + 40 + 4 + (cols.length ? 10 : 0);
  const body: string[] = [];
  let minY = top;
  let maxY = top + 48;
  cols.forEach((n, ci) => {
    const nx = x0 + ci * colW + colW / 2;
    const step = n.oct * 7 + n.li;
    const y = top + 48 + (RD_REF[clef] - step) * 6;
    const g = srLedger2(nx, y, top) + ssNotehead(nx, y, 1, (RD_REF[clef] - step) % 2 === 0);
    body.push(`<g class="ss-n" data-c="${ci}" data-i="0"${n.hc ? ` style="--hc:${n.hc}"` : ''}><title>${rdEsc(n.tip)}</title>${g}</g>`);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  });
  const W = x0 + cols.length * colW + 10;
  const lblY = maxY + 24;
  cols.forEach((_, ci) => {
    const l = lbl[ci];
    if (l != null) body.push(`<text class="rdx-lbl${lblCls[ci] ? ' ' + lblCls[ci] : ''}" x="${x0 + ci * colW + colW / 2}" y="${lblY}">${rdEsc(l)}</text>`);
  });
  const yA = Math.min(top - 10, minY - 14);
  const yB = lblY + 10;
  let staff = '';
  for (let k = 0; k < 5; k++) staff += `<line class="ss-line" x1="${L0}" y1="${top + k * 12}" x2="${W - 4}" y2="${top + k * 12}" stroke-width="1.2"/>`;
  staff += `<line class="ss-line" x1="${L0}" y1="${top}" x2="${L0}" y2="${top + 48}" stroke-width="1.6"/><line class="ss-line" x1="${W - 4}" y1="${top}" x2="${W - 4}" y2="${top + 48}" stroke-width="1.2"/>`;
  const sc = 1.2;
  const H = yB - yA;
  return `<svg class="rdx-svg" viewBox="0 ${yA} ${W} ${H}" width="${Math.round(W * sc)}" height="${Math.round(H * sc)}" style="--w:${Math.round(W * sc)}px" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${rdEsc(aria)}">${staff}${head}${body.join('')}</svg>`;
}

export function renderReadingStatsView(options: RenderReadingStatsOptions): void {
  const box = maybeById('rdx-stats');
  if (!box) return;
  const { rd, notation, t, rdEsc, statHTML, rdStarCount, rdLvName, spelledName, anNum } = options;
  const book = normalizedReadingBook(rd);
  const tally = srtBookTally(book, book.level);
  const tot = rd.tot;
  const nt = rd.nt;
  const g = (k: string) => nt[k] || { n: 0, ok: 0 };
  const rdSecs = (ms: number) => anNum(ms / 1000, 1, 1);
  const rdName = (n: { li: number; oct: number; acc?: number }, oct?: boolean) => spelledName(notation, n.li, n.acc || 0) + (oct ? n.oct : '');
  const rdSpell = (s: string) => {
    const m = /^([A-G])([#b]?)$/.exec(s);
    return m ? spelledName(notation, SR_LET.indexOf(m[1]), m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : '';
  };
  const rdKeyLabel = (k: number) => t('key_major', rdSpell(RD_MAJ[k + 7]));
  const rdIvName = (n: string | number) => t('rdx_iv' + n);
  const rdKeyText = (k: string): string => {
    const clefOf: Record<string, string> = { t: 'treble', b: 'bass', a: 'alto', n: 'tenor' };
    let m = /^([tban]):([A-G])([#b]?)(\d)$/.exec(k);
    if (m) return rdName({ li: SR_LET.indexOf(m[2]), acc: m[3] === '#' ? 1 : m[3] === 'b' ? -1 : 0, oct: +m[4] }, true) + ' (' + t('rdx_clef_' + clefOf[m[1]]) + ')';
    if ((m = /^iv:(\d)$/.exec(k))) return rdIvName(+m[1]);
    if ((m = /^ch:(\w+)$/.exec(k))) return t('rdx_q_' + m[1]);
    if ((m = /^ks:(-?\d)$/.exec(k))) return rdKeyLabel(+m[1]);
    return k;
  };
  const rdAgg = (c: string, li: number, oct: number) => {
    let n = 0;
    let ok = 0;
    let ms = 0;
    const re = /^([tban]):([A-G])([#b]?)(\d)$/;
    for (const [k, s] of Object.entries(nt)) {
      const m = re.exec(k);
      if (m && m[1] === c && SR_LET.indexOf(m[2]) === li && +m[4] === oct) {
        n += s.n;
        ok += s.ok;
        ms += s.ms;
      }
    }
    return { n, ok, ms };
  };
  const rdHeat = (clef: HeatClef, lo: string, hi: string) => {
    const pLo = srPitch(lo);
    const pHi = srPitch(hi);
    if (!pLo || !pHi) return '';
    const c = RD_CLEFC[clef];
    const cols: { li: number; oct: number; hc: string | null; tip: string }[] = [];
    const lbl: (string | number)[] = [];
    const cls: string[] = [];
    for (let s = pLo.oct * 7 + pLo.li; s <= pHi.oct * 7 + pHi.li; s++) {
      const li = ((s % 7) + 7) % 7;
      const oct = Math.floor(s / 7);
      const a = rdAgg(c, li, oct);
      const acc = a.n ? Math.round(100 * a.ok / a.n) : null;
      cols.push({
        li,
        oct,
        hc: acc == null ? null : `hsl(${Math.round(acc * 1.2)},58%,44%)`,
        tip: rdName({ li, oct, acc: 0 }, true) + (a.n ? `: ${acc}%${a.ms ? ` · ${rdSecs(a.ms / a.n)} s` : ''} · ${a.n}×` : ': —'),
      });
      lbl.push(acc == null ? '·' : acc);
      cls.push(acc == null ? 'none' : acc >= 90 ? 'hi' : acc >= 70 ? 'mid' : 'lo');
    }
    return heatSvg(clef, cols, lbl, cls, t('rdx_heat_aria', t('rdx_clef_' + clef)), rdEsc);
  };
  const rdBars = (rows: readonly { l: string; n: number; ok: number }[]) =>
    rows.map((r) => `<div class="rdx-bar"><span>${rdEsc(r.l)}</span><div class="rdx-bar-t"><i style="width:${r.n ? Math.round(100 * r.ok / r.n) : 0}%"></i></div><em>${r.n ? Math.round(100 * r.ok / r.n) + '% · ' + rdEsc(r.n) + '×' : '—'}</em></div>`).join('');

  const lvDone = RD_ALL.filter(L => rdStarCount(rd.lv[L.id]?.s) > 0).length;
  const st = RD_ALL.reduce((sum, level) => sum + rdStarCount(rd.lv[level.id]?.s), 0);
  const weak = Object.entries(nt).filter(([k, s]) => s.n >= 3 && !/^rh:/.test(k)).sort((a, b) => (b[1].e - a[1].e) || (b[1].t - a[1].t)).slice(0, 10);
  const ks: { l: string; n: number; ok: number }[] = [];
  for (let k = -7; k <= 7; k++) {
    if (g('ks:' + k).n) ks.push({ l: rdKeyLabel(k), ...g('ks:' + k) });
  }
  const rh = (RD_UNITS.find((u) => u.u === 'rh')?.lv ?? []).filter((L: ReadDrillLevel) => g('rh:' + L.id).n).map((L: ReadDrillLevel) => ({ l: rdLvName(L), ...g('rh:' + L.id) }));
  const extra = (['alto', 'tenor'] as const).filter((c) => Object.keys(nt).some((k) => k[0] === RD_CLEFC[c]));
  box.innerHTML = `<div class="panel rdx-stat-p" id="rdx-book-progress"><h3>${rdEsc(t('rdn_book_head', book.level))}</h3>
        <p class="rdx-desc">${rdEsc(t('rdn_done_of', tally.done, SRT_BOOK_PIECES))}</p>
        <div class="stat-row">${statHTML(srtPiecesRead(book), t('rdn_stat_read'))}</div></div>
      <div class="rdx-tiles rdx-tiles-lg">${[[tot.n, t('rdx_st_ans')], [tot.n ? Math.round(100 * tot.ok / tot.n) + '%' : '—', t('rdx_st_acc')], [tot.n ? rdSecs(tot.ms / tot.n) + 's' : '—', t('rdx_st_time')], [tot.sess, t('rdx_st_sess')], ['★ ' + st, t('rdx_hero_stars')], [lvDone + '/' + RD_ALL.length, t('rdx_st_lv')]].map((x) => `<div><b>${rdEsc(x[0])}</b><span>${rdEsc(x[1])}</span></div>`).join('')}</div>
      <div class="panel rdx-stat-p rdx-heat-p"><h3>${t('rdx_heat')}</h3><p class="rdx-desc">${t('rdx_heat_d')}</p>
        <div class="rdx-staff rdx-heat">${rdHeat('treble', 'A3', 'C6')}</div><div class="rdx-staff rdx-heat">${rdHeat('bass', 'C2', 'E4')}</div>
        ${extra.map((c) => `<div class="rdx-staff rdx-heat">${rdHeat(c, c === 'alto' ? 'C3' : 'A2', c === 'alto' ? 'D5' : 'B4')}</div>`).join('')}</div>
      <div class="rdx-stat-grid"><div class="panel rdx-stat-p"><h3>${t('rdx_u_iv')}</h3>${rdBars(RD_ALLIV.map((v) => ({ l: rdIvName(v), ...g('iv:' + v) })))}</div>
        <div class="panel rdx-stat-p"><h3>${t('rdx_u_ch')}</h3>${rdBars(['maj', 'min', 'dim', 'aug'].map((q) => ({ l: t('rdx_q_' + q), ...g('ch:' + q) })))}</div>
        <div class="panel rdx-stat-p"><h3>${t('rdx_u_ks')}</h3>${ks.length ? rdBars(ks) : `<p class="rdx-desc">${t('rdx_nodata')}</p>`}</div>
        <div class="panel rdx-stat-p"><h3>${t('rdx_u_rh')}</h3>${rh.length ? rdBars(rh) : `<p class="rdx-desc">${t('rdx_nodata')}</p>`}</div></div>
      <div class="panel rdx-stat-p"><h3>${t('rdx_weakest')}</h3>${weak.length ? `<div class="rdx-weak">${weak.map(([k, s]) => `<i class="rdx-tag">${rdEsc(rdKeyText(k))} · ${Math.round(100 * s.ok / s.n)}%${s.t ? ` · ${rdSecs(s.t)}s` : ''}</i>`).join('')}</div>` : `<p class="rdx-desc">${t('rdx_nodata')}</p>`}
        <div class="row" style="margin-top:14px"><button class="btn ghost sm" id="rdx-reset">${t('rdx_reset')}</button></div></div>`;
}

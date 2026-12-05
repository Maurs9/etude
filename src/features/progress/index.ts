import { byId, downloadBlob, eventElement, maybeById } from '../../domain/dom.js';
import { xmlEsc } from '../../domain/score-types.js';
import * as scoreLibraryStore from '../../domain/score-library-store.js';
import { CATS, ITEMS } from '../../core/trainer-items.js';
import type { LibraryItem } from '../../domain/score-library-types.js';
import type { buildPracticeReport } from '../../domain/progress-report.js';
import type { AppHost, ProgressController, ProgressShell, ShowOptions, TestSurfaceRegistry } from '../../domain/views.js';

/*
 * Progress: statistics, milestones, the studio summary, reading stats, and the practice report (CSV and print).
 * Loads progress-view and the lightweight reading-stats-view in parallel without loading or mounting the Read feature.
 */
export function createProgressFeature(host: AppHost, shell: ProgressShell): ProgressController {
  const t = host.i18n.t;
  const show = host.nav.show;
  const { storeHasProgress, todayN, currentStreak, masteredCount, itemLabel, catLabel, statHTML } = shell;
  let mounted = false;
  /* ---------- PROGRESS ---------- */
  let progressView: typeof import('../../domain/progress-view.js') | null = null;
  let readingStatsView: typeof import('../../domain/reading-stats-view.js') | null = null;
  function collectPracticeReport(buildReport: typeof buildPracticeReport, libraryItems: readonly LibraryItem[] = []) {
      if (!readingStatsView) throw new Error('Étude: reading stats view is not loaded');
      return readingStatsView.collectPracticeReportData(buildReport, {
          data: host.store.data(),
          rd: shell.rdData(),
          today: todayN(),
          streak: currentStreak(),
          mastered: masteredCount(),
          lessonsDone: shell.learnLessonsDone(),
          catLabel,
          itemLabel,
          rdStarCount: shell.rdStarCount,
          srPieceTitle: shell.srPieceTitle,
          libraryItems,
      });
  }
  function renderReadingStats(): void {
      readingStatsView?.renderReadingStatsView({
          rd: shell.rdData(),
          notation: host.i18n.notation(),
          t,
          rdEsc: shell.rdEsc,
          statHTML,
          rdStarCount: shell.rdStarCount,
          rdLvName: shell.rdLvName,
          spelledName: shell.spelledName,
          anNum: shell.anNum,
      });
  }
  function standingLabelOf(report: ReturnType<typeof buildPracticeReport>): string {
      const highest = report.milestones.highestId
          ? report.milestones.milestones.find((m) => m.id === report.milestones.highestId)
          : null;
      return highest ? t(highest.labelKey) : t('prog_ms_none');
  }
  function renderPrintSummaryHtml(report: ReturnType<typeof buildPracticeReport>): string {
      const esc = xmlEsc;
      const piecesLine = report.pieces.length
          ? `<p class="prog-print-pieces"><b>${esc(t('prog_rep_pieces'))}:</b> ${report.pieces.map((p) => {
              const marks = [p.learned ? '✓ ' + t('prog_rep_learned') : '', p.bestPct !== null ? t('prog_rep_best', p.bestPct) : ''].filter(Boolean).join(', ');
              return marks ? `${esc(p.title)} (${esc(marks)})` : esc(p.title);
          }).join(' · ')}</p>`
          : '';
      return `<h2>Étude — ${esc(t('prog_rep_title'))}</h2>`
          + `<p class="prog-print-meta">${esc(report.generatedDateIso)} · ${esc(t('prog_ms_standing', standingLabelOf(report)))} · ${esc(t('prog_rep_7d', report.reviews7d, report.activeDays7d))} · ${esc(t('prog_rep_30d', report.reviews30d, report.activeDays30d))}</p>`
          + piecesLine;
  }
  function updatePrintSummaryHead(buildReport: typeof buildPracticeReport, libraryItems: readonly LibraryItem[] = []): { html: string; report: ReturnType<typeof buildPracticeReport> } {
      const report = collectPracticeReport(buildReport, libraryItems);
      const html = renderPrintSummaryHtml(report);
      const head = maybeById('prog-print-head');
      if (head) head.innerHTML = html;
      return { html, report };
  }
  function renderProgress() {
      if (!progressView || !readingStatsView) return;
      const { html: printSummaryHtml, report } = updatePrintSummaryHead(progressView.buildPracticeReport);
      const log = host.store.data().practiceLog ?? {};
      const melTotal = log.melTotal || 0;
      const singCleared = Object.values(host.store.data().singCleared || {}).filter(Boolean).length;
      progressView.renderProgress({
          data: host.store.data(), hasActivity: storeHasProgress(), items: ITEMS, categories: Object.keys(CATS), today: todayN(), loc: shell.localeTag(),
          t, currentStreak, masteredCount, itemLabel, catLabel, statHTML, rdRenderStats: renderReadingStats,
          printSummaryHtml,
          milestones: report.milestones,
          studioSummary: {
              techRuns: log.techRuns || 0,
              techClean: log.techClean || 0,
              techBestBpm: log.techBestBpm || 0,
              melRuns: log.melRuns || 0,
              melAcc: melTotal > 0 ? Math.round(100 * (log.melCorrect || 0) / melTotal) : null,
              singCleared,
              singTotal: 7, // pinned to SS_LEVELS.length in tests/unit/voice-feature.test.mjs
          },
          openStudio(kind) {
              if (kind === 'sing') {
                  show('sing');
                  return;
              }
              const opts: ShowOptions = kind === 'tech' ? { practiceTopic: 'scale', practiceMode: 'tech' } : { practiceTopic: 'melody' };
              void Promise.resolve(show('practice', opts)).then(() => byId('pr-start').focus());
          },
          openDrill(category) {
              void Promise.resolve(show('practice', { practiceTopic: category })).then(() => byId('pr-start').focus());
          },
      });
  }

  function mount(): void {
    if (mounted) return;
    const listeners = new AbortController();
    try {
      wireControls(listeners.signal);
      mounted = true;
    } catch (err) {
      listeners.abort();
      throw err;
    }
  }

  function wireControls(signal: AbortSignal): void {
      const options = { signal };
      byId('prog-report-csv').addEventListener('click', () => {
          void (async () => {
              const reportModule = progressView;
              if (!reportModule || !readingStatsView) return;
              const libraryItems = await scoreLibraryStore.libraryList().catch(() => []);
              const report = collectPracticeReport(reportModule.buildPracticeReport, libraryItems);
              const csv = reportModule.formatPracticeReportCsv(report, {
                  title: t('prog_rep_title'),
                  secSummary: t('prog_rep_sec_summary'),
                  secTopics: t('prog_rep_sec_topics'),
                  secWeak: t('prog_rep_sec_weak'),
                  secReading: t('prog_rep_sec_reading'),
                  secPieces: t('prog_rep_sec_pieces'),
                  period7d: t('prog_rep_period', 7),
                  period30d: t('prog_rep_period', 30),
                  dateLabel: t('prog_rep_date'),
                  streakLabel: t('st_streak'),
                  bestStreakLabel: t('st_best'),
                  masteredLabel: t('st_mastered'),
                  reviewsLabel: t('st_reviews'),
                  accuracyLabel: t('st_acc'),
                  categoryCol: t('cat_col'),
                  conceptCol: t('prog_rep_concept'),
                  repsCol: t('prog_rep_reps'),
                  masteryCol: t('mastery_head'),
                  readingLevelCol: t('rd_level'),
                  readingBookCol: t('prog_rep_book'),
                  readingPiecesCol: t('rdn_stat_read'),
                  readingDrillsCol: t('rdx_st_ans'),
                  readingStarsCol: t('rdx_hero_stars'),
                  pieceCol: t('nav_scores'),
                  sourceCol: t('prog_rep_source'),
                  sourceBuiltin: t('prog_rep_builtin'),
                  sourceLibrary: t('prog_rep_library'),
                  learnedCol: t('prog_rep_learned'),
                  bestCol: t('prog_rep_best_col'),
                  yes: t('yes_word'),
                  no: t('no_word'),
                  standingLabel: t('prog_ms_head'),
                  standingValue: standingLabelOf(report),
              });
              downloadBlob(`etude-practice-report-${report.generatedDateIso}.csv`, new Blob([csv], { type: 'text/csv;charset=utf-8' }));
          })();
      }, options);
      byId('prog-report-print').addEventListener('click', () => {
          void (async () => {
              const reportModule = progressView;
              if (!reportModule || !readingStatsView) return;
              const libraryItems = await scoreLibraryStore.libraryList().catch(() => []);
              updatePrintSummaryHead(reportModule.buildPracticeReport, libraryItems);
              if (typeof window.print === 'function')
                  window.print();
          })();
      }, options);
      byId('prog-import').addEventListener('click', () => byId('importBtn').click(), options);
      byId('prog-start').addEventListener('click', () => { show('today'); shell.startReview(); }, options);
      maybeById('rdx-stats')?.addEventListener('click', (e) => {
          if (eventElement(e)?.id !== 'rdx-reset') return;
          void (async () => {
              if (!await shell.appConfirm(t('rdx_reset_q'))) return;
              const d = shell.rdData();
              d.nt = {};
              d.tot = { n: 0, ok: 0, ms: 0, sess: 0 };
              host.store.saveNow();
              renderProgress();
          })();
      }, options);
  }

  // Both view modules load in parallel on the first visit and are kept; the signal drops a render for a view left meanwhile.
  async function enter(_params: Readonly<Record<string, unknown>> | undefined, signal: AbortSignal): Promise<void> {
    if (signal.aborted) return;
    if (!progressView || !readingStatsView) {
      let pv: typeof import('../../domain/progress-view.js');
      let rs: typeof import('../../domain/reading-stats-view.js');
      try {
        [pv, rs] = await Promise.all([
          progressView ? Promise.resolve(progressView) : import('../../domain/progress-view.js'),
          readingStatsView ? Promise.resolve(readingStatsView) : import('../../domain/reading-stats-view.js'),
        ]);
      }
      catch {
        if (!signal.aborted) {
          host.overlays.showLoadError(async () => { await show('progress'); });
          const toast = document.getElementById('locale-load-error');
          if (toast) toast.dataset.lazyOwner = 'progress';
        }
        return;
      }
      if (signal.aborted) return;
      progressView = pv;
      readingStatsView = rs;
      document.querySelector('#locale-load-error[data-lazy-owner="progress"]')?.remove();
    }
    renderProgress();
  }

  function registerTestSurface(registry: TestSurfaceRegistry): void {
    registry.define({
      renderProgress: { get: () => renderProgress },
      progressView: { get: () => progressView },
    });
  }

  return {
    mount,
    enter,
    leave: () => {},
    onStorageSync: () => { if (host.nav.activeView() === 'progress') renderProgress(); },
    registerTestSurface,
    render: renderProgress,
  };
}

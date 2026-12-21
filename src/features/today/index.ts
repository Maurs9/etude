import { byId, buttonById } from '../../domain/dom.js';
import * as router from '../../domain/router.js';
import { ITEMS } from '../../core/trainer-items.js';
import type { AppHost, DailyPlanTask, TestSurfaceRegistry, TodayController, TodayShell } from '../../domain/views.js';

const { navGroup, isMovedView, isMergedView, MERGED_VIEWS } = router;

function createPlanRow() {
  const row = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'plan-item';
  button.innerHTML = '<span class="ck" aria-hidden="true"></span><span class="pt"><span></span><span class="visually-hidden"></span></span><span class="pd"></span><span class="plan-end" aria-hidden="true"><span class="plan-pill"></span><span class="plan-go">→</span></span><span class="plan-bar" aria-hidden="true"><i></i></span>';
  row.appendChild(button);
  return {
    row,
    button,
    number: button.querySelector<HTMLElement>('.ck')!,
    title: button.querySelector<HTMLElement>('.pt > span')!,
    completion: button.querySelector<HTMLElement>('.pt .visually-hidden')!,
    description: button.querySelector<HTMLElement>('.pd')!,
    pill: button.querySelector<HTMLElement>('.plan-pill')!,
    progress: button.querySelector<HTMLElement>('.plan-bar i')!,
    segment: document.createElement('i'),
  };
}

/*
 * Today: the greeting, streak and goal, the review counts and the daily plan. The session it starts belongs to Practice
 * (shell.startReview and shell.earCheck load it on demand).
 */
export function createTodayFeature(host: AppHost, shell: TodayShell): TodayController {
  const t = host.i18n.t;
  const show = host.nav.show;
  const todayN = shell.todayN;
  const { currentStreak, dueItems, newItemsAvail, newQuotaLeft, masteredCount, isNew, itemLabel, catLabel, learnPlanItems } = shell;
  const planRows = new Map<string, ReturnType<typeof createPlanRow>>();
  let renderedDay: number | undefined;
  /* ---------- TODAY ---------- */
  function greeting() { const h = new Date().getHours(); return h < 5 ? t('g_late') : h < 12 ? t('g_morning') : h < 18 ? t('g_afternoon') : t('g_evening'); }
  /** What the next review session holds: due items first, then new ones while the session has room (as buildQueue does). */
  function reviewCounts() {
      const due = dueItems().length;
      return { due, fresh: Math.min(newItemsAvail().length, newQuotaLeft(), Math.max(0, host.store.data().settings.goal - due)) };
  }
  function refreshToday() {
      const gr = greeting();
      byId('greet-title').textContent = /[.?!…]$/.test(gr) ? gr : gr + '.';
      const tn = todayN();
      renderedDay = tn;
      byId('streakN').textContent = String(currentStreak());
      const goal = host.store.data().settings.goal, done = Math.min(host.store.data().todayDay === tn ? host.store.data().todayCount : 0, goal);
      const gd = byId('goaldots');
      const litDots = Math.round(gd.children.length * done / goal);
      Array.from(gd.children).forEach((dot, i) => dot.classList.toggle('on', i < litDots));
      gd.setAttribute('aria-label', t('goal_aria', done, goal));
      byId('goal-txt').textContent = t('goal_txt', done, goal);
      const { due, fresh } = reviewCounts();
      byId('c-due').textContent = String(due);
      byId('c-new').textContent = String(fresh);
      byId('c-mastered').textContent = String(masteredCount());
      const progress = host.store.data(), placement = buttonById('placeBtn'), pending = shell.placementPending();
      const placementLabel = pending ? 'place_resume' : 'place';
      placement.hidden = progress.placed || (!pending && progress.totalReviews > 0 && Object.keys(progress.srs).length > 0);
      placement.dataset.i18n = placementLabel;
      placement.textContent = t(placementLabel);
      const example = dueItems()[0] || (fresh ? newItemsAvail()[0] : null);
      byId('nextup').innerHTML = example ? (t('nextup') + ' <b>' + itemLabel(example) + '</b> · ' + catLabel(example.cat).toLowerCase()) : t('nextup_none');
      const caughtUp = due === 0 && fresh === 0;
      buttonById('startBtn').disabled = caughtUp && !ITEMS.some(it => !isNew(it.id));
      byId('startBtn').textContent = caughtUp ? t('start_caught') : t('start');
      byId('hero-title').textContent = caughtUp ? t('hero_caught') : t('hero_session');
      byId('why-text').textContent = caughtUp ? t('why_caught') : t('why_due');
      renderPlan();
  }
  /* ---------- TODAY: daily plan ---------- */
  function toolName(v: string) { return t(v === 'practice' ? 'nav_drills' : v === 'songs' ? 'pr_songs' : v === 'accompany' ? 'pr_along' : 'nav_' + (isMergedView(v) ? MERGED_VIEWS[v] : v)); }
  function renderPlan() {
      const list = byId('plan-list');
      const segments = byId('plan-segs');
      const tn = todayN();
      // The review row counts review answers only; the daily goal above it counts every kind of practice.
      const done = host.store.data().revDay === tn ? (host.store.data().revToday || 0) : 0;
      const { due, fresh } = reviewCounts();
      const nothingLeft = done > 0 && due === 0 && fresh === 0;
      const goal = nothingLeft ? Math.min(done, host.store.data().settings.goal) : host.store.data().settings.goal;
      const td = host.store.data().toolDay || {}, ear = host.store.data().earDay === tn ? (host.store.data().earToday || 0) : 0;
      const items: DailyPlanTask[] = [
          { id: 'review', done: done >= goal, partial: done > 0 && done < goal, prog: goal ? Math.min(1, done / goal) : 0, pill: Math.min(done, goal) + '/' + goal, t: t('plan_review'), d: done >= goal ? t('plan_review_done') : t('plan_review_d', done, goal), go: () => shell.startReview() },
          ...learnPlanItems(tn),
          { id: 'read', done: td.read === tn, t: t('plan_read'), d: t('plan_read_d'), go: () => show('read') },
          { id: 'piece', done: td.piece === tn, t: t('plan_piece'), d: t('plan_piece_d'), go: () => show('analysis') }, // toolDay.piece: a piece run completed today
          { id: 'ear', done: ear >= 5, partial: ear > 0 && ear < 5, prog: Math.min(1, ear / 5), pill: Math.min(ear, 5) + '/5', t: t('plan_ear'), d: ear ? t('plan_ear_dn', Math.min(ear, 5)) : t('plan_ear_d'), go: () => shell.earCheck() },
      ];
      const nextIdx = items.findIndex((i) => !i.done);
      const ids = new Set(items.map(it => it.id));
      for (const [id, entry] of planRows) {
          if (ids.has(id))
              continue;
          entry.row.remove();
          entry.segment.remove();
          planRows.delete(id);
      }
      items.forEach((it, idx) => {
          let entry = planRows.get(it.id);
          if (!entry) {
              entry = createPlanRow();
              entry.button.dataset.plan = it.id;
              planRows.set(it.id, entry);
          }
          const { button, row, segment } = entry;
          const isNext = idx === nextIdx, isPart = !it.done && !!it.partial;
          button.dataset.done = String(it.done);
          if (isNext) {
              button.dataset.next = 'true';
              button.setAttribute('aria-current', 'step');
          } else {
              delete button.dataset.next;
              button.removeAttribute('aria-current');
          }
          if (isPart)
              button.dataset.partial = 'true';
          else
              delete button.dataset.partial;
          entry.number.textContent = it.done ? '✓' : String(idx + 1);
          entry.title.textContent = it.t;
          entry.completion.textContent = it.done ? ' — ' + t('done_today') : '';
          entry.description.textContent = it.d;
          entry.pill.textContent = it.pill ?? '';
          entry.pill.hidden = !it.pill;
          entry.progress.style.width = Math.round((it.prog ?? 0) * 100) + '%';
          segment.dataset.state = it.done ? 'done' : isPart ? 'partial' : isNext ? 'next' : 'todo';
          button.onclick = it.go;
          // Keep the focused button and the progress elements in place across updates.
          if (list.children[idx] !== row)
              list.insertBefore(row, list.children[idx] ?? null);
          if (segments.children[idx] !== segment)
              segments.insertBefore(segment, segments.children[idx] ?? null);
      });
      byId('plan-sub').textContent = t('plan_sub', items.filter((i) => i.done).length, items.length);
      const nextIt = nextIdx >= 0 ? items[nextIdx] : null, lt = host.store.data().lastTool, cb = byId('plan-continue');
      if (nextIt && nextIt.id !== 'review') {
          cb.hidden = false;
          cb.textContent = t('plan_continue', nextIt.t);
          cb.onclick = nextIt.go;
      }
      else if (!nextIt && lt && lt !== 'today' && (navGroup(lt) || isMovedView(lt) || isMergedView(lt))) {
          cb.hidden = false;
          cb.textContent = t('plan_continue', toolName(lt));
          cb.onclick = () => show(lt);
      }
      else {
          cb.hidden = true;
          cb.onclick = null;
      }
  }

  function enter(_params: Readonly<Record<string, unknown>> | undefined, signal: AbortSignal): void {
    if (signal.aborted || shell.sesActive()) return;
    const refreshOnDayChange = () => {
      if (!document.hidden && !shell.sesActive() && todayN() !== renderedDay) refreshToday();
    };
    document.addEventListener('visibilitychange', refreshOnDayChange, { signal });
    window.addEventListener('focus', refreshOnDayChange, { signal });
    window.addEventListener('pageshow', refreshOnDayChange, { signal });
    byId('today-home').style.display = 'block';
    byId('summary').style.display = 'none';
    refreshToday();
  }

  function registerTestSurface(registry: TestSurfaceRegistry): void {
    registry.define({
      greeting: { get: () => greeting },
      renderPlan: { get: () => renderPlan },
      toolName: { get: () => toolName },
    });
  }

  return {
    enter,
    leave: () => {},
    registerTestSurface,
    refresh: refreshToday,
  };
}

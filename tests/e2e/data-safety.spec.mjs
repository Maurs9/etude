import { readFile } from 'node:fs/promises';
import { test, expect, APP, handleAppDialog, todayN } from '../helpers/fixtures.mjs';

// Progress worth protecting: a few reviews and one learned interval.
const saved = { v: 3, lang: 'en', gen: '', data: { totalReviews: 7, totalCorrect: 6, srs: { 'iv:7': { box: 3, ease: 2.3, reps: 4, lapses: 0, due: 1, last: 1 } } } };

// Seeds the raw `ptt-v3` text once, so a test can start from a record that does not parse.
async function openRaw(page, raw) {
  await page.addInitScript(text => {
    if (sessionStorage.getItem('__seeded')) return;
    sessionStorage.setItem('__seeded', '1');
    localStorage.clear();
    localStorage.setItem('ptt-v3', text);
  }, raw);
  await page.goto(APP);
  await page.waitForFunction(() => typeof window.__etude?.show === 'function' && document.querySelector('#keys .key'));
}

const snapshots = page => page.evaluate(async () => { await window.__etude.storeRefresh(); return window.__etude.STORE.snaps.map(s => s.reason); });
const dailyDays = page => page.evaluate(async () => { await window.__etude.storeRefresh(); return window.__etude.STORE.snaps.filter(s => s.reason === 'daily').map(s => s.day); });

// Writes one automatic backup copy straight into IndexedDB, as an earlier session would have.
const addSnapshot = (page, snap) => page.evaluate(entry => new Promise((resolve, reject) => {
  const open = indexedDB.open('etude-backups', 1);
  open.onupgradeneeded = () => { if (!open.result.objectStoreNames.contains('snapshots')) open.result.createObjectStore('snapshots', { keyPath: 'id' }); };
  open.onerror = () => reject(open.error);
  open.onsuccess = () => {
    const db = open.result, tx = db.transaction('snapshots', 'readwrite');
    tx.objectStore('snapshots').put(entry);
    tx.oncomplete = () => { db.close(); resolve(); };
    tx.onerror = () => { db.close(); reject(tx.error); };
  };
}), snap);

// Yesterday's progress, as a daily copy keeps it.
const goodYesterday = today => ({ v: 3, schema: 1, gen: '', data: { srs: {}, streak: 3, bestStreak: 9, lastActive: today - 1, todayDay: today - 1, todayCount: 4, newToday: 0, totalReviews: 50, totalCorrect: 40, placed: true, history: {}, singCleared: {}, sheet: {}, settings: {} } });

test.describe('data safety', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => { if (!sessionStorage.getItem('__seeded')) indexedDB.deleteDatabase('etude-backups'); });
  });

  test('opens Practice with a malformed tool day map and preserves other progress', async ({ app, page }) => {
    await app.open({ hash: 'practice', saved: { ...saved, data: { ...saved.data, toolDay: 'broken' } } });
    await expect(page.locator('#view-practice')).toHaveClass(/active/);
    expect(await page.evaluate(() => window.__etude.data.totalReviews)).toBe(7);
    expect(await page.evaluate(() => window.__etude.data.toolDay)).toEqual({ practice: todayN() });
  });

  test('a failed save shows a banner with Export, and the next good save clears it', async ({ app, page }) => {
    await app.open({ saved });
    await page.evaluate(() => {
      const real = Storage.prototype.setItem;
      window.__realSetItem = real;
      Storage.prototype.setItem = function (key, value) { if (key === 'ptt-v3') throw new DOMException('full', 'QuotaExceededError'); return real.call(this, key, value); };
      window.__etude.saveAll();
    });
    await expect(page.locator('#storeNote')).toBeVisible();
    await expect(page.locator('#storeNoteText')).toHaveText(/couldn't be saved/);
    await expect(page.locator('#storeNoteExport')).toBeVisible();

    // Export still carries the progress held in memory.
    const download = page.waitForEvent('download');
    await page.locator('#storeNoteExport').click();
    const file = JSON.parse(await readFile(await (await download).path(), 'utf8'));
    expect(file.data.totalReviews).toBe(7);

    await page.evaluate(() => { Storage.prototype.setItem = window.__realSetItem; window.__etude.saveAll(); });
    await expect(page.locator('#storeNote')).toBeHidden();
  });

  test('an unreadable record is kept before anything saves over it', async ({ page }) => {
    await openRaw(page, '{"v":3,"data":{"totalReviews":7');
    await expect(page.locator('#storeNote')).toBeVisible();
    await expect(page.locator('#storeNoteText')).toHaveText(/couldn't be read/);
    await expect.poll(() => snapshots(page)).toContain('unreadable');
    const kept = await page.evaluate(async () => {
      const info = window.__etude.STORE.snaps.find(s => s.reason === 'unreadable');
      const db = await new Promise(r => { const q = indexedDB.open('etude-backups'); q.onsuccess = () => r(q.result); });
      const snap = await new Promise(r => { const q = db.transaction('snapshots').objectStore('snapshots').get(info.id); q.onsuccess = () => r(q.result); });
      db.close();
      return snap.raw;
    });
    expect(kept).toBe('{"v":3,"data":{"totalReviews":7');
    // IndexedDB holds the copy, so the quota-heavy localStorage copy is gone.
    await expect.poll(() => page.evaluate(() => localStorage.getItem('ptt-v3-unreadable'))).toBeNull();
    await page.locator('#storeNoteOk').click();
    await expect(page.locator('#storeNote')).toBeHidden();
  });

  test('after an unreadable record, Restore backup brings back the last good copy, not the fresh start', async ({ app, page }) => {
    await app.open();
    const day = todayN();
    await addSnapshot(page, { id: Date.now() - 864e5, day: day - 1, reason: 'daily', raw: JSON.stringify(goodYesterday(day)) });
    await page.evaluate(() => localStorage.setItem('ptt-v3', '{"v":3,"data":{ corrupt'));
    await page.reload();
    await page.waitForFunction(() => typeof window.__etude?.show === 'function' && document.querySelector('#keys .key'));
    await expect(page.locator('#storeNoteText')).toHaveText(/Restore an automatic backup/);
    await expect.poll(() => snapshots(page)).toEqual(['unreadable', 'daily']);
    await expect(page.locator('#storeNoteRestore')).toBeVisible();

    // One answer while the notice is up saves progress, but must not copy the fresh start as today's daily backup.
    await page.evaluate(() => window.__etude.reviewItem('iv:7', true));
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(1);
    await expect.poll(() => page.evaluate(() => window.__etude.STORE.snapPending)).toBe(false);
    expect(await dailyDays(page)).toEqual([day - 1]);

    const reloaded = page.waitForEvent('load');
    await page.locator('#storeNoteRestore').click();
    await handleAppDialog(page, 'accept', { waitHidden: false });
    await reloaded;
    await page.waitForFunction(() => typeof window.__etude?.show === 'function' && document.querySelector('#keys .key'));
    expect(await page.evaluate(() => ({ totalReviews: window.__etude.data.totalReviews, bestStreak: window.__etude.data.bestStreak })))
      .toEqual({ totalReviews: 50, bestStreak: 9 });
  });

  test('a copy taken after the unreadable record was set aside is not offered as its backup', async ({ app, page }) => {
    await openRaw(page, '{"v":3,"data":{"totalReviews":7');
    await expect.poll(() => snapshots(page)).toEqual(['unreadable']);
    await expect(page.locator('#storeNoteText')).toHaveText(/Import an exported backup/);
    await addSnapshot(page, { id: Date.now(), day: todayN(), reason: 'before-import', raw: JSON.stringify({ v: 3, data: {} }) });
    await expect.poll(() => snapshots(page)).toEqual(['before-import', 'unreadable']);
    await expect(page.locator('#storeNote')).toBeVisible();
    await expect(page.locator('#storeNoteRestore')).toBeHidden();
    await expect(page.locator('#storeNoteText')).toHaveText(/Import an exported backup/);
  });

  test('dismissing the unreadable notice lets the next save take the daily copy again', async ({ app, page }) => {
    await openRaw(page, '{"v":3,"data":{"totalReviews":7');
    await expect.poll(() => snapshots(page)).toEqual(['unreadable']);
    await page.evaluate(() => window.__etude.reviewItem('iv:7', true));
    await expect.poll(() => page.evaluate(() => window.__etude.STORE.snapPending)).toBe(false);
    expect(await snapshots(page)).toEqual(['unreadable']);
    await page.locator('#storeNoteOk').click();
    await expect(page.locator('#storeNote')).toBeHidden();
    await page.evaluate(() => window.__etude.reviewItem('iv:7', true));
    await expect.poll(() => dailyDays(page)).toEqual([todayN()]);
  });

  test('opening again on a day that already has its daily copy does not rebuild the backup', async ({ app, page }) => {
    await page.addInitScript(() => {
      window.__snapshotReads = 0;
      const getAll = IDBObjectStore.prototype.getAll;
      IDBObjectStore.prototype.getAll = function (...args) { if (this.name === 'snapshots') window.__snapshotReads++; return getAll.apply(this, args); };
    });
    await app.open({ saved });
    await expect.poll(() => snapshots(page)).toEqual(['daily']);
    await page.reload();
    await page.waitForFunction(() => typeof window.__etude?.show === 'function' && document.querySelector('#keys .key'));
    // Boot's listing finds today's copy and remembers it.
    await expect.poll(() => page.evaluate(() => window.__etude.STORE.snapDay)).toBe(todayN());
    await expect.poll(() => page.evaluate(() => window.__etude.STORE.snapPending)).toBe(false);
    const before = await page.evaluate(() => window.__snapshotReads);
    const started = await page.evaluate(() => {
      window.__etude.data.totalReviews++;
      window.__etude.saveAll();
      return window.__etude.STORE.snapPending;
    });
    expect(started).toBe(false);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(8);
    expect(await page.evaluate(() => window.__snapshotReads)).toBe(before);
  });

  test('hiding the page writes a pending slider save at once', async ({ app, page }) => {
    await app.open();
    const bpm = await page.evaluate(() => {
      const bpm = document.getElementById('bpm');
      bpm.value = '123';
      bpm.dispatchEvent(new Event('input', { bubbles: true }));
      const queued = JSON.parse(localStorage.getItem('ptt-v3')).bpm;
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
      return { queued, written: JSON.parse(localStorage.getItem('ptt-v3')).bpm };
    });
    expect(bpm.queued).not.toBe(123); // still waiting for the 400 ms debounce
    expect(bpm.written).toBe(123);
  });

  test('a record from a newer build is never overwritten', async ({ page }) => {
    const raw = JSON.stringify({ ...saved, schema: 99, data: { ...saved.data, srs: [] } });
    await openRaw(page, raw);
    await expect(page.locator('#storeNoteText')).toHaveText(/newer version/);
    await expect(page.locator('#storeNoteReload')).toBeVisible();
    await page.evaluate(() => { window.__etude.data.totalReviews = 1; window.__etude.saveAll(); });
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(raw);
    await expect(page.locator('#importBtn')).toBeDisabled();
    await expect(page.locator('#prog-import')).toBeDisabled();
    await expect(page.locator('#set-snap-restore')).toBeDisabled();
    await page.locator('#importFile').setInputFiles({
      name: 'old.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(saved)),
    });
    expect((await handleAppDialog(page, 'accept')).message).toMatch(/newer version/);
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(raw);
  });

  test('blocks import when newer progress appears at commit and rolls the ledger back', async ({ app, page }) => {
    await app.open({ saved });
    const newer = JSON.stringify({ ...saved, schema: 99 });
    const { backup, before } = await page.evaluate(next => {
      const ledger = window.__etude.srtCreateLedger();
      const before = JSON.stringify(ledger);
      localStorage.setItem('etude-sight-v1', before);
      const backup = { v: 3, data: { sightLedger: { ...ledger, exposures: { 'v1:test': { firstSeenAt: 1, reason: 'listen' } } } } };
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'etude-sight-v1') {
          set.call(this, 'ptt-v3', next);
          Storage.prototype.setItem = set;
        }
        return set.call(this, key, value);
      };
      return { backup, before };
    }, newer);
    await page.locator('#importFile').setInputFiles({
      name: 'older.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)),
    });
    await handleAppDialog(page, 'accept');
    const alert = await handleAppDialog(page, 'accept');
    expect(alert.type).toBe('alert');
    expect(alert.message).toMatch(/newer version/);
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(newer);
    expect(await page.evaluate(() => localStorage.getItem('etude-sight-v1'))).toBe(before);
  });

  test('keeps the imported preferences when a save is pending at reload', async ({ app, page }) => {
    const future = (Date.now() + 86_400_000).toString(36).padStart(9, '0') + 'future';
    await app.open({ saved: { ...saved, gen: future }, hash: 'progress' });
    await page.evaluate(() => {
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'ptt-v3' && JSON.parse(value).masterVol === 0.15) {
          Storage.prototype.setItem = write;
          window.__etude.saveSoon();
        }
        return write.call(this, key, value);
      };
    });
    const backup = { ...saved, masterVol: 0.15, muted: true, reverb: 0.45, bpm: 150 };
    const reloaded = page.waitForEvent('load');
    await page.locator('#importFile').setInputFiles({
      name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(backup)),
    });
    await handleAppDialog(page, 'accept', { waitHidden: false });
    await reloaded;
    await expect(page.locator('#volume')).toHaveValue('15');
    const restored = await page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')));
    expect(restored).toMatchObject({ ...backup, gen: expect.any(String) });
    expect(restored.gen > future).toBe(true);
  });

  test('rejects a malformed Pieces map without replacing progress', async ({ app, page }) => {
    await app.open({ saved });
    await page.locator('#importFile').setInputFiles({
      name: 'broken.json', mimeType: 'application/json', buffer: Buffer.from('{"v":3,"data":{"sheet":null}}'),
    });
    const dialog = await handleAppDialog(page, 'accept');
    expect([dialog.type, dialog.message]).toEqual(['alert', expect.stringMatching(/doesn’t look like an Étude backup/)]);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(7);
    await page.locator('#nav button[data-view="analysis"]').click();
    await expect(page.locator('#pc-list')).toContainText('Prelude');
  });

  test('shows usable Reading statistics with malformed counters saved by an older build', async ({ app, page }) => {
    const reading = { tot: { n: 'invalid', ok: 0, ms: 0, sess: 0 } };
    await app.open({ saved: { ...saved, data: { ...saved.data, reading } }, hash: 'progress' });
    await expect(page.locator('#rdx-stats .rdx-tiles b').first()).toHaveText('0');
    await page.evaluate(() => window.__etude.show('read'));
    await page.locator('#rdt-drills').click();
    await expect(page.locator('#rdx-hero .rdx-hero-m b').first()).toHaveText('0');
  });

  test('Pieces still opens when a previous build saved a null Pieces map', async ({ app, page }) => {
    await app.open({ hash: 'analysis', saved: { ...saved, data: { ...saved.data, sheet: null } } });
    await expect(page.locator('#pc-list')).toContainText('Prelude');
    expect(await page.evaluate(() => window.__etude.data.totalReviews)).toBe(7);
  });

  test('restores a large export into an empty browser with a single stored ledger', async ({ app, page, browser }) => {
    await app.open({ saved });
    await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      for (let i = 0; i < 500; i++) {
        const attemptId = 'attempt-' + i, fingerprint = 'v1:piece-' + i;
        ledger.exposures[fingerprint] = { firstSeenAt: i, reason: 'first-sight' };
        ledger.attempts[attemptId] = {
          attemptId, fingerprint, ownerTabId: 'tab', generation: ledger.generation, status: 'completed', finishedAt: i,
          scoringVersion: 1, N: 68, TP: 68, FP: 0, FN: 0, G: 68, Q: 0, lateOrEarlyCount: 0, restViolations: 0,
          pitchPrecision: 1, pitchRecall: 1, pitchF1: 100, rhythmAcc: 100, score: 100, stars: 3, perfect: true,
          meanOffsetMs: 0, meanAbsoluteOffsetMs: 0, extraInputs: [],
          noteResults: Array.from({ length: 68 }, (_, n) => ({
            expectedId: 'note-' + n, classification: 'good', matchedInputId: 'input-' + n, errorMs: 0,
          })),
        };
      }
      localStorage.setItem('etude-sight-v1', JSON.stringify(ledger));
    });
    await page.locator('#settingsBtn').click();
    const download = page.waitForEvent('download');
    await page.locator('#exportBtn').click();
    const buffer = await readFile(await (await download).path());
    expect(buffer.length).toBeGreaterThan(3_000_000);

    const context = await browser.newContext({ serviceWorkers: 'block' });
    try {
      const destination = await context.newPage();
      await destination.goto(page.url());
      await destination.waitForFunction(() => document.querySelector('#keys .key'));
      const reloaded = destination.waitForEvent('load');
      await destination.locator('#importFile').setInputFiles({ name: 'export.json', mimeType: 'application/json', buffer });
      await handleAppDialog(destination, 'accept', { waitHidden: false });
      await reloaded;
      await destination.waitForFunction(() => document.querySelector('#keys .key'));
      const restored = await destination.evaluate(() => {
        const progress = JSON.parse(localStorage.getItem('ptt-v3') ?? 'null');
        const ledger = JSON.parse(localStorage.getItem('etude-sight-v1') ?? '{}');
        return [progress?.data.totalReviews, progress?.data.sightLedger === undefined, Object.keys(ledger.attempts ?? {}).length];
      });
      expect(restored).toEqual([7, true, 500]);
    }
    finally {
      await context.close();
    }
  });

  test('a daily copy and a pre-reset copy let a reset be undone', async ({ app, page }) => {
    await app.open({ saved });
    await expect.poll(() => snapshots(page)).toEqual(['daily']);
    const before = await page.evaluate(() => {
      const ledger = window.__etude.srtReadLedger(localStorage);
      const attempt = {
        attemptId: 'a1', fingerprint: 'v1:x', ownerTabId: 'tab', generation: ledger.generation, status: 'completed', finishedAt: 10,
        scoringVersion: 1, N: 1, TP: 1, FP: 0, FN: 0, G: 1, Q: 0, lateOrEarlyCount: 0, restViolations: 0, durationViolations: 0,
        pitchPrecision: 1, pitchRecall: 1, pitchF1: 100, rhythmAcc: 100, score: 100, stars: 3, perfect: true, meanOffsetMs: 0, meanAbsoluteOffsetMs: 0,
        noteResults: [{ expectedId: 'n', classification: 'good', matchedInputId: 'i', errorMs: 0 }], extraInputs: [],
      };
      const exposures = { 'v1:x': { firstSeenAt: 1, reason: 'first-sight' } };
      localStorage.setItem('etude-sight-v1', JSON.stringify({ ...ledger, attempts: { a1: attempt }, exposures, prefs: { ...ledger.prefs, practiceHints: false } }));
      return ledger.generation;
    });
    await page.evaluate(() => window.__etude.show('progress'));
    await page.locator('#resetBtn').click();
    await handleAppDialog(page, 'accept');
    await expect.poll(() => page.evaluate(() => window.__etude.data.totalReviews)).toBe(0);
    await expect.poll(() => snapshots(page)).toEqual(['before-reset', 'daily']);
    const ledger = await page.evaluate(() => window.__etude.srtReadLedger(localStorage));
    expect(ledger).toMatchObject({ attempts: {}, exposures: {}, sessions: {}, prefs: { practiceHints: false } });
    expect(Object.keys(ledger.attempts)).toEqual([]);
    expect(Object.keys(ledger.exposures)).toEqual([]);
    expect(ledger.generation).not.toBe(before);
    expect(await page.evaluate(generation => window.__etude.srtLedgerUpdate(localStorage, {
      type: 'recordListen', fingerprint: 'v1:old-tab', generation,
    }), before)).toEqual({ ok: false, reason: 'stale_generation' });

    await page.locator('#settingsBtn').click();
    await expect(page.locator('#set-snaps option')).toHaveCount(2);
    await expect(page.locator('#set-snaps option').first()).toHaveText(/before reset/);
    const reloaded = page.waitForEvent('load');
    await page.locator('#set-snap-restore').click();
    await handleAppDialog(page, 'accept', { waitHidden: false });
    await reloaded;
    await page.waitForFunction(() => typeof window.__etude?.show === 'function' && window.__etude.data.totalReviews === 7);
    expect(await page.evaluate(() => window.__etude.srtReadLedger(localStorage).attempts.a1?.status)).toBe('completed');
    // The restore kept a copy of the reset state too.
    await expect.poll(() => snapshots(page)).toContain('before-restore');
  });

  test('reset waits for a backup and leaves history intact if the user declines without one', async ({ app, page }) => {
    await app.open({ hash: 'progress', saved });
    await page.evaluate(() => {
      window.__etude.srtReadLedger(localStorage);
      IDBFactory.prototype.open = () => { throw new DOMException('blocked', 'InvalidStateError'); };
    });
    const progress = () => page.evaluate(() => {
      const { data, gen } = JSON.parse(localStorage.getItem('ptt-v3'));
      return { data, gen, ledger: localStorage.getItem('etude-sight-v1') };
    });
    const before = await progress();
    await page.locator('#resetBtn').click();
    const first = await handleAppDialog(page, 'accept');
    const second = await handleAppDialog(page, 'dismiss');
    expect([first.message, second.message]).toEqual([expect.stringMatching(/Reset all learning/), expect.stringMatching(/Reset it anyway/)]);
    await expect(page.locator('#resetBtn')).toBeEnabled();
    expect(await progress()).toEqual(before);
  });

  test('reset rolls back the ledger if the progress write fails', async ({ app, page }) => {
    await app.open({ hash: 'progress', saved });
    const before = await page.evaluate(() => {
      window.__etude.srtReadLedger(localStorage);
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'ptt-v3') throw new DOMException('full', 'QuotaExceededError');
        set.call(this, key, value);
      };
      return ['ptt-v3', 'etude-sight-v1'].map(key => localStorage.getItem(key));
    });
    await page.locator('#resetBtn').click();
    await handleAppDialog(page, 'accept');
    const failed = await handleAppDialog(page, 'accept');
    expect(failed.type).toBe('alert');
    expect(failed.message).toMatch(/couldn't reset your progress/);
    expect(await page.evaluate(() => ['ptt-v3', 'etude-sight-v1'].map(key => localStorage.getItem(key)))).toEqual(before);
    expect(await page.evaluate(() => window.__etude.data.totalReviews)).toBe(7);
    await expect.poll(() => snapshots(page)).toContain('before-reset');
  });

  test('completing a lesson alone earns a daily copy', async ({ app, page }) => {
    await app.open({ hash: 'learn' });
    await expect.poll(() => snapshots(page)).toEqual([]);
    await page.locator('[data-ln="mark"]').click();
    await expect.poll(() => snapshots(page)).toEqual(['daily']);
  });

  test('reviews a legacy imported card with a finite ease and due date', async ({ app, page }) => {
    await app.open({ saved });
    const reloaded = page.waitForEvent('load');
    await page.locator('#importFile').setInputFiles('tests/fixtures/storage/ptt-v3-legacy.json');
    await handleAppDialog(page, 'accept', { waitHidden: false });
    await reloaded;
    await page.waitForFunction(() => typeof window.__etude?.reviewItem === 'function');
    const review = await page.evaluate(() => {
      window.__etude.reviewItem('iv:1', true);
      return JSON.parse(localStorage.getItem('ptt-v3')).data.srs['iv:1'];
    });
    expect(review).toMatchObject({ box: 3, reps: 4, lapses: 0 });
    expect(review.ease).toBeCloseTo(2.35);
    expect(review.due).toBe(review.last + 4);
  });

  test('Settings records a complete backup separately from a progress export', async ({ app, page }) => {
    await app.open({ saved, hash: 'progress' });
    const progressDownload = page.waitForEvent('download');
    await page.locator('#prog-export').click();
    const progress = JSON.parse(await readFile(await (await progressDownload).path(), 'utf8'));
    expect(progress.data.totalReviews).toBe(7);
    expect(progress).not.toHaveProperty('library');
    await page.locator('#settingsBtn').click();
    await expect(page.locator('#set-storage-status')).toHaveText(/Protected|Not protected|can't protect/);
    await expect(page.locator('#set-backup-age')).toHaveText('Not exported yet.');
    await expect(page.locator('#set-backup-age')).toHaveClass(/warn/);
    const download = page.waitForEvent('download');
    await page.locator('#exportBtn').click();
    await download;
    await expect(page.locator('#set-backup-age')).toHaveText(/^Last exported /);
    await expect(page.locator('#set-backup-age')).not.toHaveClass(/warn/);
  });

  test('a backup from a newer build is refused on import', async ({ app, page }) => {
    await app.open({ saved });
    const before = await page.evaluate(() => localStorage.getItem('ptt-v3'));
    await page.locator('#importFile').setInputFiles({ name: 'new.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ v: 3, schema: 99, data: {} })) });
    expect((await handleAppDialog(page, 'accept')).message).toMatch(/newer version/);
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(before);
  });

  test('the diagnostics panel lists storage, backups, MIDI and audio facts', async ({ app, page }) => {
    await app.open({ saved });
    await page.locator('#settingsBtn').click();
    await page.locator('#set-diag summary').click();
    const out = page.locator('#set-diag-out');
    await expect(out).toContainText('App version: ');
    await expect(out).toContainText(/Storage: (persisted|best-effort|unsupported)/);
    await expect(out).toContainText('Saving: ok');
    await expect(out).toContainText(/Automatic backups: 1, newest /);
    await expect(out).toContainText('MIDI: ');
    await expect(out).toContainText('Audio: ');
  });

  test('with no room for a copy, an unreadable record blocks saving and the banner cannot be dismissed', async ({ page }) => {
    await page.addInitScript(() => {
      const real = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) { if (key === 'ptt-v3-unreadable') throw new DOMException('full', 'QuotaExceededError'); return real.call(this, key, value); };
      IDBFactory.prototype.open = function () { throw new DOMException('full', 'QuotaExceededError'); };
    });
    await openRaw(page, '{"v":3,"data":{"totalReviews":7');
    await expect(page.locator('#storeNoteText')).toHaveText(/no room to keep a copy/);
    await expect(page.locator('#storeNoteOk')).toBeHidden();
    await expect(page.locator('#storeNoteExport')).toBeVisible();
    await page.evaluate(() => window.__etude.saveAll());
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe('{"v":3,"data":{"totalReviews":7');
  });

  test('with no room for a copy, an import cannot overwrite the unreadable record', async ({ page }) => {
    await page.addInitScript(() => {
      const real = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) { if (key === 'ptt-v3-unreadable') throw new DOMException('full', 'QuotaExceededError'); return real.call(this, key, value); };
      IDBFactory.prototype.open = function () { throw new DOMException('full', 'QuotaExceededError'); };
    });
    await openRaw(page, '{"v":3,"data":{"totalReviews":7');
    await expect(page.locator('#storeNoteText')).toHaveText(/no room to keep a copy/);
    await page.locator('#importFile').setInputFiles({ name: 'old.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ v: 3, data: { totalReviews: 1 } })) });
    await handleAppDialog(page, 'accept');
    const refusal = await handleAppDialog(page, 'accept');
    expect(refusal.message).toMatch(/no room to keep a copy/);
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe('{"v":3,"data":{"totalReviews":7');
  });

  test('an import asks before replacing progress when the safety copy fails', async ({ app, page }) => {
    await app.open({ saved });
    const before = await page.evaluate(() => { IDBFactory.prototype.open = function () { throw new DOMException('full', 'QuotaExceededError'); }; return localStorage.getItem('ptt-v3'); });
    await page.locator('#importFile').setInputFiles({ name: 'old.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ v: 3, data: { totalReviews: 1 } })) });
    await handleAppDialog(page, 'accept');
    const second = await handleAppDialog(page, 'dismiss');
    expect(second.message).toMatch(/couldn't keep a copy/);
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(before);
  });

  test('sight-reading history alone earns a daily copy', async ({ app, page }) => {
    await app.open();
    await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      const attempt = {
        attemptId: 'a1', fingerprint: 'v1:x', ownerTabId: 'tab', generation: ledger.generation, status: 'completed', finishedAt: 10,
        scoringVersion: 1, N: 1, TP: 1, FP: 0, FN: 0, G: 1, Q: 0, lateOrEarlyCount: 0, restViolations: 0, pitchPrecision: 1, pitchRecall: 1,
        pitchF1: 100, rhythmAcc: 100, score: 100, stars: 3, perfect: true, meanOffsetMs: 0, meanAbsoluteOffsetMs: 0,
        noteResults: [{ expectedId: 'n', classification: 'good', matchedInputId: 'i', errorMs: 0 }], extraInputs: [],
      };
      localStorage.setItem('etude-sight-v1', JSON.stringify({ ...ledger, attempts: { a1: attempt } }));
      window.__etude.STORE.snapDay = -1;
      window.__etude.saveAll();
    });
    await expect.poll(() => snapshots(page)).toEqual(['daily']);
  });

  test('a broken record while the strings are still loading boots without errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    // Hold the English strings back, so the backup copy of the broken record finishes first.
    await page.route(/ui-en[^/]*\.(ts|js)(\?|$)/, async route => { await new Promise(r => setTimeout(r, 1500)); await route.continue(); });
    await openRaw(page, '"hello world"');
    await expect(page.locator('#storeNoteText')).toHaveText(/couldn't be read/);
    expect(errors).toEqual([]);
  });

  test('an import failure on ptt-v3 rolls back the sight-reading ledger instead of leaving split state', async ({ app, page }) => {
    await app.open({ saved });
    const initialLedger = await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      localStorage.setItem('etude-sight-v1', JSON.stringify(ledger));
      return localStorage.getItem('etude-sight-v1');
    });
    const beforePtt = await page.evaluate(() => localStorage.getItem('ptt-v3'));

    const importedLedger = await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      const attempt = {
        attemptId: 'imp-1', fingerprint: 'v1:x', ownerTabId: 'tab', generation: ledger.generation, status: 'completed', finishedAt: 10,
        scoringVersion: 1, N: 1, TP: 1, FP: 0, FN: 0, G: 1, Q: 0, lateOrEarlyCount: 0, restViolations: 0, pitchPrecision: 1, pitchRecall: 1,
        pitchF1: 100, rhythmAcc: 100, score: 100, stars: 3, perfect: true, meanOffsetMs: 0, meanAbsoluteOffsetMs: 0,
        noteResults: [{ expectedId: 'n', classification: 'good', matchedInputId: 'i', errorMs: 0 }], extraInputs: [],
      };
      return { ...ledger, attempts: { 'imp-1': attempt } };
    });

    await page.evaluate(() => {
      const real = Storage.prototype.setItem;
      window.__realSetItem = real;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'ptt-v3') throw new DOMException('full', 'QuotaExceededError');
        return real.call(this, key, value);
      };
    });

    await page.locator('#importFile').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ v: 3, data: { totalReviews: 99, sightLedger: importedLedger } })),
    });
    await handleAppDialog(page, 'accept');
    const msg = await handleAppDialog(page, 'accept');
    expect(msg.message).toMatch(/browser storage/i);

    await page.evaluate(() => { Storage.prototype.setItem = window.__realSetItem; });
    expect(await page.evaluate(() => localStorage.getItem('etude-sight-v1'))).toBe(initialLedger);
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(beforePtt);
  });

  test('failed backup rollback captures snapshot under lock and preserves concurrent exposures', async ({ app, page, context }) => {
    await app.open({ saved });
    const seed = await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      localStorage.setItem('etude-sight-v1', JSON.stringify(ledger));
      return ledger;
    });
    const importedLedger = {
      ...seed,
      exposures: { 'fp-backup': { firstSeenAt: 50, reason: 'listen' } },
    };

    const secondTab = await context.newPage();
    await secondTab.goto(page.url());
    await secondTab.waitForFunction(() => typeof window.__etude?.srtLedgerUpdate === 'function');
    const beforePtt = await page.evaluate(() => localStorage.getItem('ptt-v3'));

    // Hold the exclusive ledger lock from tab 2, kick off backup import on tab 1,
    // record a concurrent exposure in tab 2, and fail ptt-v3 write on tab 1.
    await secondTab.evaluate(() => {
      window.__releaseLock = null;
      window.__lockAcquired = new Promise(resolve => {
        void navigator.locks.request('etude-sight-ledger-v1', { mode: 'exclusive' }, async () => {
          resolve();
          await new Promise(done => { window.__releaseLock = done; });
        });
      });
    });
    await secondTab.evaluate(() => window.__lockAcquired);

    await page.evaluate(() => {
      const real = Storage.prototype.setItem;
      window.__realSetItem = real;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'ptt-v3') throw new DOMException('full', 'QuotaExceededError');
        return real.call(this, key, value);
      };
    });

    await page.locator('#importFile').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ v: 3, data: { totalReviews: 99, sightLedger: importedLedger } })),
    });
    await handleAppDialog(page, 'accept');

    // Wait until import is queued on the ledger lock, then tab 2 commits a concurrent exposure while holding
    // the lock and lets Chromium propagate localStorage to tab 1 before releasing the lock.
    await expect.poll(() => secondTab.evaluate(async () =>
      (await navigator.locks.query()).pending.some(l => l.name === 'etude-sight-ledger-v1'),
    )).toBe(true);
    await page.evaluate(() => {
      window.__sawConcurrentLedger = new Promise(resolve => {
        window.addEventListener('storage', (e) => {
          if (e.key === 'etude-sight-v1' && e.newValue?.includes('fp-concurrent-tab2')) resolve();
        });
      });
    });
    await secondTab.evaluate((base) => {
      const updated = {
        ...base,
        revision: base.revision + 1,
        exposures: {
          ...base.exposures,
          'fp-concurrent-tab2': { firstSeenAt: 42, reason: 'learn' },
        },
      };
      localStorage.setItem('etude-sight-v1', JSON.stringify(updated));
    }, seed);
    await page.evaluate(() => window.__sawConcurrentLedger);
    await secondTab.evaluate(() => { window.__releaseLock(); });

    const msg = await handleAppDialog(page, 'accept');
    expect(msg.message).toMatch(/browser storage/i);
    await page.evaluate(() => { Storage.prototype.setItem = window.__realSetItem; });

    const ledgerAfter = await page.evaluate(() => JSON.parse(localStorage.getItem('etude-sight-v1')));
    expect(ledgerAfter.exposures['fp-concurrent-tab2']).toBeTruthy();
    expect(ledgerAfter.exposures['fp-backup']).toBeUndefined();
    expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(beforePtt);
    await secondTab.close();
  });

  for (const [label, future] of [
    ['progress schema', { ...saved, schema: 99, data: { totalReviews: 17, futureFlag: true } }],
    ['embedded ledger', { ...saved, schema: 1, data: { totalReviews: 17, sightLedger: { schemaVersion: 99, futureFlag: true } } }],
  ]) {
    test(`exports a newer ${label} after a local save failed`, async ({ app, page, context }) => {
      await app.open({ saved });
      const newerTab = await context.newPage();
      try {
        await newerTab.goto(APP);
        await newerTab.waitForFunction(() => typeof window.__etude?.show === 'function');
        await page.evaluate(() => {
          const original = Storage.prototype.setItem;
          try {
            Storage.prototype.setItem = function (key, value) {
              if (key === 'ptt-v3') throw new DOMException('full', 'QuotaExceededError');
              return original.call(this, key, value);
            };
            window.__etude.data.totalReviews = 9;
            window.__etude.saveAll();
          } finally {
            Storage.prototype.setItem = original;
          }
        });
        await expect(page.locator('#storeNoteText')).toHaveText(/couldn't be saved/);
        await newerTab.evaluate(record => localStorage.setItem('ptt-v3', JSON.stringify(record)), future);
        await expect(page.locator('#storeNoteText')).toHaveText(/newer version/);
        await page.locator('#settingsBtn').click();
        const download = page.waitForEvent('download');
        await page.locator('#exportBtn').click();
        const exported = JSON.parse(await readFile(await (await download).path(), 'utf8'));
        expect(exported).toMatchObject(future);
      } finally {
        await newerTab.close();
      }
    });
  }

  test('export preserves a newer-schema sightLedger in ptt-v3 when etude-sight-v1 is missing or older', async ({ page }) => {
    const futureLedger = {
      schemaVersion: 2,
      generation: 'gen-v2',
      exposures: { 'v2:piece': { firstSeenAt: 1, reason: 'first-sight' } },
    };
    const rawFuture = JSON.stringify({ v: 3, lang: 'en', data: { totalReviews: 7, sightLedger: futureLedger } });
    await openRaw(page, rawFuture);
    await expect(page.locator('#storeNoteText')).toHaveText(/newer version/);

    // 1) No etude-sight-v1 key: export must preserve the schema-2 sightLedger instead of fabricating an empty schema-1 ledger.
    await page.locator('#settingsBtn').click();
    const dl1 = page.waitForEvent('download');
    await page.locator('#exportBtn').click();
    const exported1 = JSON.parse(await readFile(await (await dl1).path(), 'utf8'));
    expect(exported1.data.sightLedger).toEqual(futureLedger);
    await page.locator('#drawerClose').click();

    // 2) Older schema-1 etude-sight-v1 present alongside schema-2 ptt-v3: progress export must still preserve the schema-2 sightLedger.
    await page.evaluate(() => {
      const v1 = window.__etude.srtCreateLedger();
      v1.exposures['v1:stale'] = { firstSeenAt: 9, reason: 'practice' };
      localStorage.setItem('etude-sight-v1', JSON.stringify(v1));
    });
    await page.locator('#nav [data-view="progress"]').click();
    await expect(page.locator('#prog-export')).toBeVisible();
    const dl2 = page.waitForEvent('download');
    await page.locator('#prog-export').click();
    const exported2 = JSON.parse(await readFile(await (await dl2).path(), 'utf8'));
    expect(exported2.data.sightLedger).toEqual(futureLedger);

    // 3) Future ptt-v3 schema (schema 2) without embedded sightLedger, alongside a separate etude-sight-v1 with activity:
    // export must keep schema 2 AND include the separate sight-reading ledger.
    await page.evaluate(() => {
      const v1 = window.__etude.srtCreateLedger();
      v1.exposures['v1:real-activity'] = { firstSeenAt: 123, reason: 'first-sight' };
      localStorage.setItem('etude-sight-v1', JSON.stringify(v1));
      localStorage.setItem('ptt-v3', JSON.stringify({ v: 3, schema: 2, lang: 'en', data: { totalReviews: 14, futureFlag: true } }));
    });
    await page.reload();
    await page.waitForFunction(() => typeof window.__etude?.show === 'function');
    await expect(page.locator('#storeNoteText')).toHaveText(/newer version/);
    await page.locator('#settingsBtn').click();
    const dl3 = page.waitForEvent('download');
    await page.locator('#exportBtn').click();
    const exported3 = JSON.parse(await readFile(await (await dl3).path(), 'utf8'));
    expect(exported3.schema).toBe(2);
    expect(exported3.data.futureFlag).toBe(true);
    expect(exported3.data.sightLedger.exposures['v1:real-activity']).toBeTruthy();
  });

  test('snapshot restore captures concurrent tab exposures in before-restore snapshot under the ledger lock', async ({ app, page, context }) => {
    await app.open({ saved });
    await expect.poll(() => snapshots(page)).toEqual(['daily']);

    const seed = await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      ledger.exposures['fp-initial'] = { firstSeenAt: 1, reason: 'practice' };
      localStorage.setItem('etude-sight-v1', JSON.stringify(ledger));
      return ledger;
    });

    const secondTab = await context.newPage();
    await secondTab.goto(page.url());
    await secondTab.waitForFunction(() => typeof window.__etude?.srtLedgerUpdate === 'function');

    // Hold the exclusive ledger lock from tab 2 before tab 1 starts restoring the older daily snapshot.
    await secondTab.evaluate(() => {
      window.__releaseLock = null;
      window.__lockAcquired = new Promise(resolve => {
        void navigator.locks.request('etude-sight-ledger-v1', { mode: 'exclusive' }, async () => {
          resolve();
          await new Promise(done => { window.__releaseLock = done; });
        });
      });
    });
    await secondTab.evaluate(() => window.__lockAcquired);

    await page.locator('#settingsBtn').click();
    await expect(page.locator('#set-snaps option')).toHaveCount(1);
    const reloaded = page.waitForEvent('load');
    await page.locator('#set-snap-restore').click();
    await handleAppDialog(page, 'accept', { waitHidden: false });

    // Wait deterministically until tab 1's restore transaction is queued on etude-sight-ledger-v1.
    await expect.poll(() => secondTab.evaluate(async () =>
      (await navigator.locks.query()).pending.some(l => l.name === 'etude-sight-ledger-v1'),
    )).toBe(true);

    // Tab 2 commits an exposure while still holding the exclusive lock; wait for Chromium to propagate
    // the localStorage change to tab 1's renderer before releasing the lock.
    await page.evaluate(() => {
      window.__sawTab2Ledger = new Promise(resolve => {
        window.addEventListener('storage', (e) => {
          if (e.key === 'etude-sight-v1' && e.newValue?.includes('fp-race-tab2')) resolve();
        });
      });
    });
    await secondTab.evaluate((base) => {
      const updated = {
        ...base,
        revision: base.revision + 1,
        exposures: {
          ...base.exposures,
          'fp-race-tab2': { firstSeenAt: 42, reason: 'first-sight' },
        },
      };
      localStorage.setItem('etude-sight-v1', JSON.stringify(updated));
    }, seed);
    await page.evaluate(() => window.__sawTab2Ledger);
    await secondTab.evaluate(() => { window.__releaseLock(); });

    await reloaded;
    await page.waitForFunction(() => typeof window.__etude?.show === 'function');

    // Active ledger reflects the restored daily snapshot (does not have fp-race-tab2).
    const activeLedger = await page.evaluate(() => window.__etude.srtReadLedger(localStorage));
    expect(activeLedger.exposures['fp-race-tab2']).toBeUndefined();

    // The before-restore snapshot was taken under the lock and preserved fp-race-tab2.
    await expect.poll(() => snapshots(page)).toContain('before-restore');
    const beforeRestoreRaw = await page.evaluate(async () => {
      await window.__etude.storeRefresh();
      const info = window.__etude.STORE.snaps.find(s => s.reason === 'before-restore');
      const db = await new Promise(r => { const q = indexedDB.open('etude-backups'); q.onsuccess = () => r(q.result); });
      const snap = await new Promise(r => { const q = db.transaction('snapshots').objectStore('snapshots').get(info.id); q.onsuccess = () => r(q.result); });
      db.close();
      return snap.raw;
    });
    const beforeRestore = JSON.parse(beforeRestoreRaw);
    expect(beforeRestore.data.sightLedger.exposures['fp-race-tab2']).toBeTruthy();
    await secondTab.close();
  });

  test('snapshot restore retries before-restore copy when another tab saves ptt-v3 during the IndexedDB write', async ({ app, page, context }) => {
    const initial = { v: 3, lang: 'en', data: { totalReviews: 1, totalCorrect: 1, streak: 1, bestStreak: 1, lastActive: todayN(), todayDay: todayN(), todayCount: 1 } };
    await app.open({ saved: initial });
    await expect.poll(() => snapshots(page)).toEqual(['daily']);

    // Advance live ptt-v3 to 7 reviews while the daily snapshot still holds 1 review.
    await page.evaluate(() => {
      for (let i = 0; i < 6; i++) window.__etude.reviewItem('iv:7', true);
    });
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(7);

    const secondTab = await context.newPage();
    await secondTab.goto(page.url());
    await secondTab.waitForFunction(() => typeof window.__etude?.reviewItem === 'function');

    await page.locator('#settingsBtn').click();
    await expect(page.locator('#set-snaps option')).toHaveCount(1);
    const reloaded = page.waitForEvent('load');
    await page.locator('#set-snap-restore').click();
    await expect(page.locator('#appDialog.on')).toBeVisible();

    // Delay the first IndexedDB snapshot write AFTER readSnapshot() has finished and the restore confirm dialog is open.
    await page.evaluate(() => {
      const realOpen = IDBFactory.prototype.open;
      let delayedOnce = false;
      window.__snapshotOpenStarted = new Promise(resolve => { window.__notifyOpenStarted = resolve; });
      window.__releaseSnapshotOpen = null;
      IDBFactory.prototype.open = function (name, version) {
        if (name === 'etude-backups' && !delayedOnce) {
          delayedOnce = true;
          const proxy = { onupgradeneeded: null, onblocked: null, onerror: null, onsuccess: null, result: null, error: null };
          window.__notifyOpenStarted();
          new Promise(done => { window.__releaseSnapshotOpen = done; }).then(() => {
            const req = realOpen.call(this, name, version);
            req.onupgradeneeded = (ev) => { proxy.result = req.result; proxy.onupgradeneeded?.(ev); };
            req.onblocked = (ev) => proxy.onblocked?.(ev);
            req.onerror = (ev) => { proxy.error = req.error; proxy.onerror?.(ev); };
            req.onsuccess = (ev) => { proxy.result = req.result; proxy.onsuccess?.(ev); };
          });
          return proxy;
        }
        return realOpen.call(this, name, version);
      };
    });
    await handleAppDialog(page, 'accept', { waitHidden: false });

    // Wait until tab 1 has captured 7 reviews and started the delayed IndexedDB write.
    await page.evaluate(() => window.__snapshotOpenStarted);

    // Tab 2 saves answer #8 into ptt-v3 while tab 1's snapshot write is in flight.
    await page.evaluate(() => {
      window.__sawReview8 = new Promise(resolve => {
        window.addEventListener('storage', (e) => {
          if (e.key === 'ptt-v3' && JSON.parse(e.newValue || '{}')?.data?.totalReviews === 8) resolve();
        });
      });
    });
    await secondTab.evaluate(() => window.__etude.reviewItem('iv:7', true));
    await page.evaluate(() => window.__sawReview8);
    await page.evaluate(() => { window.__releaseSnapshotOpen(); });

    await reloaded;
    await page.waitForFunction(() => typeof window.__etude?.show === 'function');

    // Live save was restored to the daily snapshot (1 review), while the latest before-restore snapshot captured answer #8.
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')).data.totalReviews)).toBe(1);
    await expect.poll(() => snapshots(page)).toContain('before-restore');
    const latestBeforeRestore = await page.evaluate(async () => {
      await window.__etude.storeRefresh();
      const info = window.__etude.STORE.snaps.find(s => s.reason === 'before-restore');
      const db = await new Promise(r => { const q = indexedDB.open('etude-backups'); q.onsuccess = () => r(q.result); });
      const snap = await new Promise(r => { const q = db.transaction('snapshots').objectStore('snapshots').get(info.id); q.onsuccess = () => r(q.result); });
      db.close();
      return JSON.parse(snap.raw);
    });
    expect(latestBeforeRestore.data.totalReviews).toBe(8);
    await secondTab.close();
  });

  test('snapshot-failure confirmation dialog releases the ledger lock so other tabs can write while it is open', async ({ app, page, context }) => {
    await app.open({ saved });
    const seed = await page.evaluate(() => {
      const ledger = window.__etude.srtCreateLedger();
      ledger.exposures['fp-seed'] = { firstSeenAt: 1, reason: 'practice' };
      localStorage.setItem('etude-sight-v1', JSON.stringify(ledger));
      return ledger;
    });

    const secondTab = await context.newPage();
    await secondTab.goto(page.url());
    await secondTab.waitForFunction(() => typeof window.__etude?.srtLedgerUpdate === 'function');

    // Force IndexedDB snapshot writes to fail in tab 1 so store_copy_failed confirm opens during import.
    await page.evaluate(() => {
      IDBFactory.prototype.open = () => { throw new DOMException('blocked', 'InvalidStateError'); };
    });

    const importPayload = {
      v: 3,
      lang: 'en',
      data: {
        totalReviews: 9,
        sightLedger: {
          ...seed,
          exposures: { ...seed.exposures, 'fp-imported': { firstSeenAt: 50, reason: 'practice' } },
        },
      },
    };
    await page.locator('#importFile').setInputFiles({
      name: 'backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(importPayload)),
    });
    // First dialog: confirm import; second dialog: snapshot failed, proceed without backup?
    await handleAppDialog(page, 'accept');
    await expect(page.locator('#appDialog.on')).toBeVisible();
    await expect(page.locator('#appDialogMsg')).toHaveText(/keep a copy|Replace it anyway/i);

    // While the confirmation dialog is open in tab 1, tab 2 must NOT be blocked on etude-sight-ledger-v1.
    const tab2Result = await secondTab.evaluate((gen) =>
      window.__etude.srtLedgerUpdate(localStorage, { type: 'recordExposure', generation: gen, fingerprint: 'fp-while-dialog-open', reason: 'first-sight' }),
    seed.generation);
    expect(tab2Result.ok).toBe(true);
    expect(tab2Result.ledger.exposures['fp-while-dialog-open']).toBeTruthy();

    // Now accept proceeding without a backup and verify import completes while merging tab 2's exposure.
    const reloaded = page.waitForEvent('load');
    await handleAppDialog(page, 'accept', { waitHidden: false });
    await reloaded;
    await page.waitForFunction(() => typeof window.__etude?.srtReadLedger === 'function');
    const finalLedger = await page.evaluate(() => window.__etude.srtReadLedger(localStorage));
    expect(finalLedger.exposures['fp-while-dialog-open']).toBeTruthy();
    expect(finalLedger.exposures['fp-imported']).toBeTruthy();
    await secondTab.close();
  });

  test('invalid data.history entries on boot or from another tab preserve valid progress and never break answering in Today', async ({ page, context }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));

    const prevDay = String(todayN() - 1);
    const dayKey = String(todayN());
    const validCard = { box: 3, ease: 2.5, due: todayN() + 5, reps: 5, lapses: 0, last: todayN() - 1 };

    // 1) One invalid entry in data.history alongside 77 reviews and a valid SRS card must NOT quarantine or reset progress.
    await openRaw(page, JSON.stringify({
      v: 3,
      lang: 'en',
      data: {
        totalReviews: 77,
        totalCorrect: 70,
        srs: { 'iv:7': validCard },
        history: { [prevDay]: 4, '20000': 'bad-count' },
      },
    }));
    await expect(page.locator('#storeNote')).toBeHidden();
    expect(await page.evaluate(() => ({
      totalReviews: window.__etude.data.totalReviews,
      box: window.__etude.data.srs['iv:7']?.box,
      reps: window.__etude.data.srs['iv:7']?.reps,
      history: window.__etude.data.history,
    }))).toEqual({
      totalReviews: 77,
      box: 3,
      reps: 5,
      history: { [prevDay]: 4 },
    });

    await page.locator('#startBtn').click();
    await expect(page.locator('#session')).toHaveClass(/\bon\b/);
    await page.locator('#q-reveal').click();
    await expect(page.locator('#q-next')).toBeVisible();

    const savedAfterAnswer = await page.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')));
    expect(savedAfterAnswer.data.totalReviews).toBe(78);
    expect(savedAfterAnswer.data.srs['iv:7']?.reps).toBeGreaterThanOrEqual(5);
    expect(savedAfterAnswer.data.history[prevDay]).toBe(4);
    expect(savedAfterAnswer.data.history[dayKey]).toBe(1);
    expect(errors).toEqual([]);

    // 2) Non-object data.history ('broken') on boot also preserves totalReviews & SRS and answers cleanly.
    const brokenBootTab = await context.newPage();
    brokenBootTab.on('pageerror', err => errors.push(err.message));
    await openRaw(brokenBootTab, JSON.stringify({ v: 3, lang: 'en', data: { totalReviews: 15, srs: { 'iv:7': validCard }, history: 'broken' } }));
    expect(await brokenBootTab.evaluate(() => window.__etude.data.totalReviews)).toBe(15);
    await brokenBootTab.evaluate(() => window.__etude.reviewItem('iv:1', true));
    const afterBrokenBoot = await brokenBootTab.evaluate(() => JSON.parse(localStorage.getItem('ptt-v3')));
    expect(afterBrokenBoot.data.totalReviews).toBe(16);
    expect(afterBrokenBoot.data.srs['iv:7']?.box).toBe(3);
    expect(afterBrokenBoot.data.history[dayKey]).toBe(1);

    // 3) Cross-tab malformed data.history normalizes cleanly without throwing on the next answer.
    const cleanTab = await context.newPage();
    cleanTab.on('pageerror', err => errors.push(err.message));
    await cleanTab.goto(APP);
    await cleanTab.waitForFunction(() => typeof window.__etude?.show === 'function');
    await cleanTab.evaluate(() => {
      window.__sawCorruptSync = new Promise(resolve => {
        window.addEventListener('storage', (e) => { if (e.key === 'ptt-v3') resolve(); }, { once: true });
      });
    });

    await brokenBootTab.evaluate(() => {
      const cur = JSON.parse(localStorage.getItem('ptt-v3'));
      localStorage.setItem('ptt-v3', JSON.stringify({ ...cur, gen: 'zzzzzzzzzz', data: { ...cur.data, history: 'broken' } }));
    });
    await cleanTab.evaluate(() => window.__sawCorruptSync);
    await cleanTab.evaluate(() => window.__etude.reviewItem('iv:7', true));
    const afterCrossTab = await cleanTab.evaluate(() => ({
      totalReviews: window.__etude.data.totalReviews,
      history: window.__etude.data.history,
    }));
    expect(afterCrossTab.totalReviews).toBe(17);
    expect(afterCrossTab.history[dayKey]).toBe(1);
    expect(errors).toEqual([]);
    await cleanTab.close();
    await brokenBootTab.close();
  });
});

test('oversized progress imports are rejected before the file is read', async ({ app, page }) => {
  await app.open();
  await page.evaluate(() => {
    window.backupRead = false;
    File.prototype.text = function () {
      window.backupRead = true;
      return Blob.prototype.text.call(this);
    };
    const files = new DataTransfer();
    files.items.add(new File([new Uint8Array(16 * 1024 * 1024 + 1)], 'oversized.json'));
    const input = document.querySelector('#importFile');
    input.files = files.files;
    input.dispatchEvent(new Event('change'));
  });
  expect((await handleAppDialog(page, 'dismiss')).message).toContain('16 MiB');
  expect(await page.evaluate(() => window.backupRead)).toBe(false);
});

test('a second progress import is ignored while the first file is being read', async ({ app, page }) => {
  await app.open();
  await page.evaluate(() => {
    window.readBackupNames = [];
    File.prototype.text = function () {
      window.readBackupNames.push(this.name);
      return new Promise(resolve => { window.finishBackupRead = resolve; });
    };
  });
  const input = page.locator('#importFile');
  const file = name => ({ name, mimeType: 'application/json', buffer: Buffer.from('{}') });
  await input.setInputFiles(file('first.json'));
  await expect.poll(() => page.evaluate(() => window.readBackupNames)).toEqual(['first.json']);
  await input.setInputFiles(file('second.json'));
  await page.evaluate(() => window.finishBackupRead('{}'));
  await handleAppDialog(page, 'dismiss');
  expect(await page.evaluate(() => window.readBackupNames)).toEqual(['first.json']);
  await input.setInputFiles(file('retry.json'));
  await expect.poll(() => page.evaluate(() => window.readBackupNames)).toEqual(['first.json', 'retry.json']);
});

test('upgrade-blocked state disables imports and refuses reset without overwriting saved progress', async ({ app, page }) => {
  await app.open({ saved });
  const before = await page.evaluate(() => localStorage.getItem('ptt-v3'));
  await page.evaluate(async () => {
    window.__etude.STORE.blocked = 'upgrade';
    await window.__etude.storeRefresh();
  });

  await expect(page.locator('#storeNote')).toBeVisible();
  await expect(page.locator('#storeNoteText')).toContainText('The required backup for updating saved progress could not be made');
  await expect(page.locator('#storeNoteExport')).toBeVisible();
  await expect(page.locator('#storeNoteReload')).toBeVisible();
  await page.locator('#settingsBtn').click();
  await expect(page.locator('#importBtn')).toBeDisabled();
  await expect(page.locator('#set-snap-restore')).toBeDisabled();
  await page.locator('#drawerClose').click();
  await page.evaluate(() => window.__etude.show('progress'));
  await expect(page.locator('#prog-import')).toBeDisabled();

  await page.locator('#resetBtn').click();
  await handleAppDialog(page, 'accept');
  const blockedAlert = await handleAppDialog(page, 'accept');
  expect(blockedAlert.type).toBe('alert');
  expect(blockedAlert.message).toContain('The required backup for updating saved progress could not be made');
  expect(await page.evaluate(() => localStorage.getItem('ptt-v3'))).toBe(before);
});

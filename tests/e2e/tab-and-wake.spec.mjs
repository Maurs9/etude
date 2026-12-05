import { test, expect, APP } from '../helpers/fixtures.mjs';

test('another tab refreshes Learn, Read, Pieces, calibration, and backup metadata', async ({ app, page }) => {
  await app.open({ hash: 'learn' });
  const lesson = page.locator('#learnToc button[data-li="0"]');
  await expect(lesson).toBeVisible();
  await lesson.focus();
  const id = await page.evaluate(() => window.__etude.LESSONS[0].id);
  const other = await page.context().newPage();
  await other.goto(APP);
  await other.waitForFunction(() => window.__etude?.show);
  const update = patch => other.evaluate(patch => {
    const record = JSON.parse(localStorage.getItem('ptt-v3'));
    record.syncParent = record.syncId;
    record.syncId = Math.random().toString(36).slice(2).padEnd(15, '0');
    Object.assign(record.data, patch);
    localStorage.setItem('ptt-v3', JSON.stringify(record));
  }, patch);

  await update({ learnDone: { [id]: 1 } });
  await expect(lesson.locator('.done, .due')).toHaveCount(1);
  await expect(lesson).toBeFocused();

  await page.evaluate(() => window.__etude.show('read'));
  await expect(page.locator('#rdn-home')).toBeVisible();
  await update({ reading: { book: { v: 2, level: 1, pieces: { 'b1.1': { best: 88, stars: 2, tries: 1, first: 88 } } } } });
  await expect(page.locator('.rdn-stats .count.mastered .num')).toHaveText('1');

  await page.evaluate(() => window.__etude.show('analysis'));
  const piece = page.locator('#pc-list [data-piece="w5rh"]');
  await expect(piece).toBeVisible();
  await update({ sheet: { w5rh: { best: 90 } }, latency: { usb: 37 } });
  await expect(piece.locator('.pc-best')).toHaveText('Best: 90%');
  await expect(page.locator('#lat-v-usb')).toHaveText('37');

  await expect(page.locator('#set-backup-age')).toHaveText('Not exported yet.');
  await other.locator('#settingsBtn').click();
  const download = other.waitForEvent('download');
  await other.locator('#exportBtn').click();
  await download;
  await expect(page.locator('#set-backup-age')).toHaveText(/Last export/i);
  await other.close();
});

test('wake lock recovers once after release and requests again from bfcache', async ({ app, page }) => {
  await page.addInitScript(() => {
    const locks = [];
    Object.defineProperty(navigator, 'wakeLock', {
      value: {
        async request() {
          const lock = new EventTarget();
          lock.release = async () => lock.dispatchEvent(new Event('release'));
          locks.push(lock);
          return lock;
        },
      },
    });
    window.__wakeLocks = locks;
  });
  await app.open({ saved: { v: 3, lang: 'en', wake: true, data: {} } });
  const status = page.locator('#set-wake-status');
  await expect(status).toHaveAttribute('data-s', 'on');
  await page.evaluate(() => window.__wakeLocks[0].release());
  await expect.poll(() => page.evaluate(() => window.__wakeLocks.length)).toBe(2);
  await expect(status).toHaveAttribute('data-s', 'on');
  await page.mouse.click(10, 10);
  expect(await page.evaluate(() => window.__wakeLocks.length)).toBe(2);
  await page.evaluate(async () => {
    await window.__wakeLocks[1].release();
    window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect.poll(() => page.evaluate(() => window.__wakeLocks.length)).toBe(3);
  await expect(status).toHaveAttribute('data-s', 'on');
});

test('cross-tab swap updates wake lock, timer, and checkbox in both directions without rewriting ptt-v3', async ({ app, page }) => {
  await page.addInitScript(() => {
    const locks = [];
    Object.defineProperty(navigator, 'wakeLock', {
      value: {
        async request() {
          const lock = new EventTarget();
          lock.released = false;
          lock.releaseCalls = 0;
          lock.release = async () => {
            lock.releaseCalls += 1;
            if (!lock.released) {
              lock.released = true;
              lock.dispatchEvent(new Event('release'));
            }
          };
          locks.push(lock);
          return lock;
        },
      },
    });
    window.__wakeLocks = locks;
  });

  await app.open({ saved: { v: 3, lang: 'en', gen: '000000001a', wake: true, data: {} } });
  const toggle = page.locator('#set-wake');
  const status = page.locator('#set-wake-status');
  await expect(toggle).toBeChecked();
  await expect(status).toHaveAttribute('data-s', 'on');
  await expect.poll(() => page.evaluate(() => ({ count: window.__wakeLocks.length, idleT: window.__etude.WAKE.idleT })))
    .toEqual({ count: 1, idleT: expect.any(Number) });
  expect(await page.evaluate(() => window.__etude.WAKE.idleT)).not.toBe(0);

  await page.evaluate(() => {
    window.__pttWrites = 0;
    const real = Storage.prototype.setItem;
    window.__realSetItem = real;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'ptt-v3') window.__pttWrites += 1;
      return real.call(this, key, value);
    };
  });

  const other = await page.context().newPage();
  await other.goto(APP);
  await other.waitForFunction(() => typeof window.__etude?.show === 'function');
  await page.bringToFront();

  // Swap wake: true -> false from tab 2.
  await other.evaluate(() => {
    localStorage.setItem('ptt-v3', JSON.stringify({ v: 3, lang: 'en', gen: '000000002b', wake: false, data: {} }));
  });
  await expect(toggle).not.toBeChecked();
  await expect(status).toHaveAttribute('data-s', '');
  await expect.poll(() => page.evaluate(() => ({
    releaseCalls: window.__wakeLocks[0].releaseCalls,
    lock: window.__etude.WAKE.lock,
    idleT: window.__etude.WAKE.idleT,
    writes: window.__pttWrites,
  }))).toEqual({ releaseCalls: 1, lock: null, idleT: 0, writes: 0 });

  // Swap wake: false -> true from tab 2 while tab 1 is visible.
  await page.bringToFront();
  await other.evaluate(() => {
    localStorage.setItem('ptt-v3', JSON.stringify({ v: 3, lang: 'en', gen: '000000003c', wake: true, data: {} }));
  });
  await expect(toggle).toBeChecked();
  await expect(status).toHaveAttribute('data-s', 'on');
  await expect.poll(() => page.evaluate(() => ({
    count: window.__wakeLocks.length,
    hasLock: window.__etude.WAKE.lock !== null,
    hasTimer: window.__etude.WAKE.idleT !== 0,
    writes: window.__pttWrites,
  }))).toEqual({ count: 2, hasLock: true, hasTimer: true, writes: 0 });

  await page.evaluate(() => { Storage.prototype.setItem = window.__realSetItem; });
  await other.close();
});

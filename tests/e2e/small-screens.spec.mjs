import { test, expect, todayN } from '../helpers/fixtures.mjs';
import { STRINGS } from '../../src/locales/index.js';

const xml = `<?xml version="1.0"?><score-partwise version="4.0"><work><work-title>Alpha</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>whole</type></note></measure></part></score-partwise>`;
const box = locator => locator.evaluate(node => { const r = node.getBoundingClientRect(); return { top: r.top, bottom: r.bottom }; });
const dockTop = page => page.locator('.dock').evaluate(node => node.getBoundingClientRect().top);

async function editFirstPiece(page) {
  await page.locator('#an-tab-library').click();
  if (!await page.locator('#score-library').evaluate(node => node.open)) await page.locator('#score-library > summary').click();
  await page.locator('#library-files').setInputFiles({ name: 'a.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.locator('#library-items [data-library-action=more]').first().click();
  await page.locator('#library-items [data-library-action=edit]').first().click();
}

test('Today practice tools fit as a list on mobile and three cards on desktop', async ({ app }) => {
  const page = await app.open({ lang: 'de' });
  await page.evaluate(() => document.fonts.ready);
  const tools = page.locator('#tools');
  await expect(tools.getByRole('button')).toHaveCount(3);
  await expect(tools.locator('.tool-icon[aria-hidden="true"]')).toHaveCount(3);
  for (const width of [320, 768, 819, 820, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const cards = await tools.getByRole('button').evaluateAll(nodes => nodes.map(node => {
      const { top, right } = node.getBoundingClientRect();
      const textFits = [...node.querySelectorAll('span')].every(part => part.scrollWidth <= part.clientWidth + 1);
      return { top, right, textFits };
    }));
    expect(new Set(cards.map(card => card.top)).size, `rows at ${width}px`).toBe(width < 820 ? 3 : 1);
    expect(cards.every(card => card.right <= width && card.textFits), `tool text at ${width}px`).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  }
  await expect(page.locator('body > details.osmd-lic + footer')).toBeVisible();
});

for (const [name, viewport, dock] of [['a phone', { width: 360, height: 740 }, false], ['a desktop', { width: 1440, height: 900 }, false], ['a phone on its side', { width: 740, height: 360 }, true]]) {
  test(`the library editor shows Save and Cancel and closes on Escape on ${name}`, async ({ app }) => {
    const page = await app.open();
    await page.setViewportSize(viewport);
    await app.open({ hash: 'analysis', dock });
    await editFirstPiece(page);
    const editor = page.locator('.score-library-editor');
    for (const action of ['save-edit', 'cancel-edit']) {
      const button = editor.locator(`[data-library-action=${action}]`);
      await expect(button).toBeInViewport({ ratio: 1 });
      // Nothing covers it.
      expect(await button.evaluate(node => { const r = node.getBoundingClientRect(); return node.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); })).toBe(true);
    }
    await expect(editor.locator('input').first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(editor).toHaveCount(0);
    await expect(page.locator('#library-items [data-library-action=more]').first()).toBeFocused();
  });
}

for (const viewport of [{ width: 740, height: 360 }, { width: 720, height: 450 }]) {
  test(`a drill keeps Show answer above the keys at ${viewport.width}x${viewport.height}`, async ({ app }) => {
    const page = await app.open();
    await page.setViewportSize(viewport);
    await app.open({ dock: true });
    await page.locator('#startBtn').click();
    const reveal = page.locator('#q-reveal');
    await expect(reveal).toBeVisible();
    await expect.poll(async () => (await box(reveal)).bottom - await dockTop(page)).toBeLessThanOrEqual(0);
    await expect(page.locator('details.osmd-lic')).toBeHidden();
  });
}

test.describe('on an upright phone', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true });

  test('the first lesson title is on the first screen', async ({ app }) => {
    const page = await app.open({ hash: 'learn' });
    const title = page.locator('#learnBody h3').first();
    await expect(title).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const bar = await page.evaluate(() => Math.min(...[...document.querySelectorAll('.dock, #bottomNav')].filter(n => n.getClientRects().length).map(n => n.getBoundingClientRect().top)));
    await expect.poll(async () => (await box(title)).bottom).toBeLessThanOrEqual(bar);
  });

  test('the Voice lists leave room for their arrow', async ({ app }) => {
    const page = await app.open({ hash: 'sing' });
    const padding = await page.locator('#vo-sing select').evaluateAll(nodes => nodes.map(node => parseFloat(getComputedStyle(node).paddingRight)));
    // The arrow is drawn 11 to 21px from the right edge.
    for (const value of padding) expect(value).toBeGreaterThanOrEqual(23);
  });

  // Numbers on one grid: each stat starts where the one above it does, and no stat is left alone on a row.
  for (const lang of ['en', 'de', 'ro']) {
    test(`stat rows line up on a grid in ${lang}`, async ({ app, page }) => {
      const t = todayN(), history = {};
      for (let i = 0; i < 8; i++) history[t - i] = 6;
      await app.open({ hash: 'progress', saved: { v: 3, lang, data: { streak: 7, bestStreak: 12, lastActive: t, totalReviews: 210, totalCorrect: 170, placed: true, history } } });
      const cells = selector => page.locator(selector).first().evaluate(row => [...row.children].filter(c => c.getClientRects().length).map(cell => {
        const n = cell.querySelector('b').getBoundingClientRect(), label = cell.querySelector('span');
        return { left: Math.round(n.left), top: Math.round(n.top), fits: label.scrollWidth <= label.clientWidth + 1 && label.getBoundingClientRect().right <= row.getBoundingClientRect().right + 1 };
      }));
      await expect(page.locator('#progStats .s')).toHaveCount(5);
      const progress = await cells('#progStats');
      // Five stats in two columns: rows of two, the last alone under the first column.
      expect(new Set(progress.map(c => c.left)).size, 'progress columns').toBe(2);
      expect([0, 2, 4].map(i => progress[i].left)).toEqual(Array(3).fill(progress[0].left));
      expect(progress[0].top).toBe(progress[1].top);
      expect(progress[2].top).toBe(progress[3].top);
      expect(progress.every(c => c.fits)).toBe(true);
      for (const [view, selector] of [['today', '#view-today .counts'], ['read', '#rdn-home .counts']]) {
        await page.evaluate(v => window.__etude.show(v), view);
        await expect(page.locator(selector).first()).toBeVisible();
        const counts = await cells(selector);
        expect(counts, `${view} counts`).toHaveLength(3);
        // The three counts share one row at 360px, evenly spaced, their labels inside the row.
        expect(new Set(counts.map(c => c.top)).size, `${view} rows`).toBe(1);
        expect(Math.abs((counts[2].left - counts[1].left) - (counts[1].left - counts[0].left)), `${view} spacing`).toBeLessThanOrEqual(1);
        expect(counts.every(c => c.fits), `${view} labels`).toBe(true);
      }
    });
  }

  for (const lang of ['en', 'de']) test(`the Voice settings stand on one grid and the room under the staff stays (${lang})`, async ({ app }) => {
    {
      const page = await app.open({ hash: 'sing', lang });
      await expect(page.locator('#si-level')).toBeVisible();
      const boxes = await page.evaluate(() => ['si-level', 'si-range', 'si-clef'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return { left: Math.round(r.left), width: Math.round(r.width) }; }));
      expect(new Set(boxes.map(b => b.left)).size, `${lang} left edges`).toBe(1);
      expect(new Set(boxes.map(b => b.width)).size, `${lang} widths`).toBe(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      // The empty row under the staff keeps its height, so the staff does not move when a note is heard.
      expect(await page.locator('#si-live-row').evaluate(node => node.getBoundingClientRect().height)).toBeGreaterThan(20);
    }
  });

  test('Help lists each shortcut with its description left-aligned in one column', async ({ app }) => {
    const page = await app.open({ lang: 'de' });
    await page.locator('#helpBtn').click();
    await expect(page.locator('#helpBox')).toHaveClass(/on/);
    const rows = await page.locator('#helpBox .hk').evaluateAll(nodes => nodes.filter(n => n.getClientRects().length).map(row => {
      const key = row.querySelector('kbd').getBoundingClientRect(), text = row.querySelector('span');
      return { align: getComputedStyle(text).textAlign, left: Math.round(text.getBoundingClientRect().left), keyRight: key.right, fits: text.scrollWidth <= text.clientWidth + 1 };
    }));
    expect(rows.length).toBeGreaterThanOrEqual(3);
    expect(rows.every(r => r.align === 'left' && r.fits && r.keyRight <= r.left)).toBe(true);
    expect(new Set(rows.map(r => r.left)).size).toBe(1);
  });

  test('a refused MIDI permission is said on screen', async ({ app }) => {
    await app.page.addInitScript(() => { navigator.requestMIDIAccess = () => Promise.reject(new DOMException('denied', 'NotAllowedError')); });
    const page = await app.open();
    await page.locator('#midiChip').click();
    const note = page.locator('#midiNote');
    await expect(note).toHaveText(STRINGS.en.midi_denied);
    await expect(note).toBeInViewport({ ratio: 1 });
    await note.click();
    await expect(note).toBeHidden();
  });
});

// Help with a mouse lists the computer-key shortcuts too: at 320px the long German and Romanian rows stay readable.
for (const lang of ['de', 'ro']) {
  test(`Help shortcuts stay in one left-aligned column at 320px in ${lang}`, async ({ app, page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await app.open({ lang });
    await page.locator('#helpBtn').click();
    await expect(page.locator('#helpBox')).toHaveClass(/on/);
    const rows = await page.locator('#helpBox .hk').evaluateAll(nodes => nodes.filter(n => n.getClientRects().length).map(row => {
      const key = row.querySelector('kbd'), text = row.querySelector('span'), k = key.getBoundingClientRect(), box = row.getBoundingClientRect();
      return { align: getComputedStyle(text).textAlign, left: Math.round(text.getBoundingClientRect().left), keyRight: k.right, right: text.getBoundingClientRect().right, boxRight: box.right,
        fits: text.scrollWidth <= text.clientWidth + 1 && key.scrollWidth <= key.clientWidth + 1 };
    }));
    expect(rows.length).toBeGreaterThanOrEqual(6);
    expect(rows.filter(r => !(r.align === 'left' && r.fits && r.keyRight <= r.left && r.right <= r.boxRight + 1))).toEqual([]);
    expect(new Set(rows.map(r => r.left)).size).toBe(1);
  });
}

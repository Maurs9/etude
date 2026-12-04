import { test, expect } from '../helpers/fixtures.mjs';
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

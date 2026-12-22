import { test, expect } from '../helpers/fixtures.mjs';
import { STRINGS } from '../../src/locales/index.js';

const fill = (s, ...args) => args.reduce((r, a) => r.replace(/%[sab]/, String(a)), s);
const settingsLanguage = async (page, lang) => {
  await page.locator('#settingsBtn').click();
  await page.locator(`#set-lang button[data-v="${lang}"]`).click();
  await expect(page.locator(`#set-lang button[data-v="${lang}"]`)).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
};

test.describe('localized text', () => {
  test('one sharp and one flat are written in the singular', async ({ app }) => {
    const page = await app.open({ hash: 'explore', lang: 'fr' });
    await page.locator('#circle .cof-k[data-ring="maj"][data-i="1"]').click();
    await expect(page.locator('#view-explore')).toContainText('1 dièse : ');
    await page.locator('#circle .cof-k[data-ring="maj"][data-i="2"]').click();
    await expect(page.locator('#view-explore')).toContainText('2 dièses : ');
    await page.locator('#circle .cof-k[data-ring="maj"][data-i="11"]').click();
    await expect(page.locator('#view-explore')).toContainText('1 bémol : ');
  });

  test('French and Portuguese solfège carries its accents', async ({ app }) => {
    const page = await app.open({ saved: { v: 3, lang: 'pt-BR', notation: 'solfege', data: {} }, hash: 'explore' });
    await expect(page.locator('#set-labels button[data-v="c"]')).toHaveText('Dó');
    expect(await page.evaluate(() => [0, 2, 5, 9, 11].map(pc => window.__etude.rootName(pc)))).toEqual(['Dó', 'Ré', 'Fá', 'Lá', 'Si']);
    await settingsLanguage(page, 'fr');
    expect(await page.evaluate(() => [0, 2, 3, 5, 9].map(pc => window.__etude.rootName(pc)))).toEqual(['Do', 'Ré', 'Mi♭', 'Fa', 'La']);
    await settingsLanguage(page, 'en');
    expect(await page.evaluate(() => [0, 2, 5, 9].map(pc => window.__etude.rootName(pc)))).toEqual(['Do', 'Re', 'Fa', 'La']);
  });

  test('the first lesson names the notes of the chosen notation', async ({ app }) => {
    const page = await app.open({ saved: { v: 3, lang: 'en', notation: 'german', data: {} }, hash: 'learn' });
    await expect(page.locator('#learnBody .lu-names')).toHaveText(fill(STRINGS.en.lu_your_names, 'B = H'));
    await page.locator('#settingsBtn').click();
    await page.locator('#set-notation button[data-v="letter"]').click();
    await expect(page.locator('#learnBody .lu-names')).toHaveCount(0);
    await page.locator('#set-notation button[data-v="solfege"]').click();
    await expect(page.locator('#learnBody .lu-names')).toContainText('C = Do · D = Re');
  });

  test('the sight-singing checkbox says it shows the labels', async ({ app }) => {
    const page = await app.open({ hash: 'sing' });
    await expect(page.locator('label:has(#si-solf)')).toHaveText(STRINGS.en.si_solfege);
    expect(STRINGS.en.si_solfege).not.toBe(STRINGS.en.si_lbl_solf);
  });

  test('the longer checkbox label does not break the sight-singing settings on a laptop', async ({ app }) => {
    const page = await app.open();
    await page.setViewportSize({ width: 1180, height: 820 });
    await app.open({ hash: 'sing' });
    const row = page.locator('#vo-sing .vo-sing-panel > .row').first();
    await expect.poll(async () => (await row.boundingBox()).height).toBeLessThan(60);
    await expect(page.getByRole('combobox', { name: STRINGS.en.si_lbl_mode })).toHaveId('si-lbl-mode');
  });

  test('a session summary follows a change of language', async ({ app }) => {
    const page = await app.open();
    await page.evaluate(() => { window.__etude.ensureFeature?.('practice'); });
    await page.locator('#startBtn').click();
    await expect(page.locator('#session')).toBeVisible();
    await page.evaluate(() => { window.__etude.endSession(false); window.__etude.showSummary(true); });
    await expect(page.locator('#sum-title')).toHaveText(STRINGS.en.sum_place);
    await settingsLanguage(page, 'de');
    await expect(page.locator('#sum-title')).toHaveText(STRINGS.de.sum_place);
  });

  test('a reading drill summary follows a change of language, decimal mark included', async ({ app }) => {
    const page = await app.open({ hash: 'read' });
    await page.evaluate(() => {
      const e = window.__etude, level = Object.values(e.RD_LV).find(l => l.ty === 'play' && l.clef === 'treble' && !l.acc && !l.keys);
      e.rdData().prefs.flow = false;
      e.rdOpen(level);
      e.rdStart('practice');
      for (let i = 0; i < 3; i++) { const m = e.RD.q.midi; e.midiIn(0x90, m, 100, 'midi'); e.midiIn(0x80, m, 0, 'midi'); e.rdNext(); }
    });
    await page.locator('#rdx-end').click();
    const summary = page.locator('#rdx-sum');
    await expect(summary.locator('h2')).toHaveText(STRINGS.en.rdx_sum_title);
    await expect(summary.locator('.rdx-tiles')).toContainText(/\d\.\ds/);
    await settingsLanguage(page, 'fr');
    await expect(summary.locator('h2')).toHaveText(STRINGS.fr.rdx_sum_title);
    await expect(summary).toContainText(fill(STRINGS.fr.rdx_chk_wait, 3, 20));
    await expect(summary.locator('.rdx-tiles')).toContainText(/\d,\ds/);
  });
});

test.describe('localized text on narrow phones', () => {
  test.use({ viewport: { width: 320, height: 700 }, hasTouch: true, isMobile: true });

  for (const lang of ['fr', 'de', 'pt-BR']) {
    test(`the bottom navigation keeps whole labels in ${lang}`, async ({ app }) => {
      const page = await app.open({ lang });
      const cut = await page.locator('#bottomNav button span').evaluateAll(spans => spans.filter(s => s.scrollWidth > s.clientWidth).map(s => s.textContent));
      expect(cut).toEqual([]);
    });
  }

  test('the German challenge piece stays inside its slot', async ({ app }) => {
    const page = await app.open({ lang: 'de', hash: 'read' });
    await expect(page.locator('.rdn-slot')).toHaveCount(5);
    const out = await page.locator('.rdn-slot').evaluateAll(slots => slots.filter(slot => {
      const box = slot.getBoundingClientRect(), text = slot.querySelector('small').getBoundingClientRect();
      return text.left < box.left - .5 || text.right > box.right + .5;
    }).length);
    expect(out).toBe(0);
  });

  test('a long Spanish piece title is engraved inside the page', async ({ app }) => {
    const page = await app.open({ lang: 'es', hash: 'analysis' });
    await page.locator('#pc-list .pc-item').first().click();
    const title = page.locator('#an-roll g.osmd-title > text');
    await expect(title).toBeVisible();
    await expect.poll(() => title.evaluate(node => {
      const box = node.getBoundingClientRect(), svg = node.ownerSVGElement.getBoundingClientRect();
      return box.left >= svg.left - 1 && box.right <= svg.right + 1;
    })).toBe(true);
  });
});

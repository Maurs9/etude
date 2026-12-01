import { test, expect } from '../helpers/fixtures.mjs';

// A chord has no playing order: the same keys must pass whichever goes down first.
const press = (page, midis) => page.evaluate(notes => { for (const midi of notes) window.__etude.handleNoteOn(midi, 90, 'test'); }, midis);

for (const [name, key, midis] of [
  ['C major pressed from the top', 0, [67, 64, 60]],
  ['G major in root position, bottom up', 7, [67, 71, 74]],
]) test(`a Practice chord accepts ${name}`, async ({ app }) => {
  const page = await app.open({ hash: 'practice', dock: true });
  await page.evaluate(root => {
    const api = window.__etude;
    api.startSession({ cat: 'chord', mode: 'play', key: String(root) });
    const q = api.makeQuestion(api.ITEM_BY_ID['ch:maj']);
    q.key = root;
    api.SES.q = q;
    api.SES.answered = false;
    api.presentQuestion(q);
  }, key);
  await press(page, midis);
  await expect.poll(() => page.evaluate(() => window.__etude.SES.answered)).toBe(true);
  expect(await page.evaluate(() => window.__etude.SES.q.missed)).toBe(false);
});

test('a reading-drill chord accepts the keys pressed from the top', async ({ app }) => {
  const page = await app.open({ hash: 'read', dock: true });
  const midis = await page.evaluate(() => {
    const api = window.__etude;
    api.rdOpen(Object.values(api.RD_LV).find(level => level.ty === 'ch' && !level.inv));
    api.rdStart('practice');
    return [...api.RD.q.midis].sort((a, b) => b - a);
  });
  await press(page, midis);
  await expect.poll(() => page.evaluate(() => window.__etude.RD.n)).toBe(1);
  expect(await page.evaluate(() => window.__etude.RD.ok)).toBe(1);
});

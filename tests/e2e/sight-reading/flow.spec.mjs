import { test, expect } from '../../helpers/fixtures.mjs';

async function openAssessGenerator(app) {
  const page = await app.open({ hash: 'read' });
  await page.locator('#rdt-pieces').click();
  await page.locator('#rd-mode button[data-v="assess"]').click();
  await page.locator('#rd-gen').click();
  return page;
}

test.describe('Sight-Reading browser flow', () => {
  test('covers blocked, preview abandonment, completed interruption, and repeated practice', async ({ app }) => {
    const page = await openAssessGenerator(app);
    const states = await page.evaluate(() => {
      const api = window.__etude;
      api.SR.srtState = { name: 'idle', mode: 'firstSight', attemptId: null, fingerprint: api.SR.srtFingerprint };
      api.srtSetState({ type: 'prepare', mode: 'firstSight', fingerprint: api.SR.srtFingerprint, attemptId: 'blocked-attempt' });
      api.srtSetState({ type: 'claim' });
      api.srtSetState({ type: 'blocked', reason: 'unsupported' });
      const blocked = api.SR.srtState.name;

      api.SR.srtState = { name: 'preview', mode: 'firstSight', attemptId: 'preview-attempt', fingerprint: api.SR.srtFingerprint };
      api.srtSetState({ type: 'abandon' });
      const abandoned = api.SR.srtState.name;

      api.SR.srtState = { name: 'playing', mode: 'practice', attemptId: null, fingerprint: api.SR.srtFingerprint };
      api.SR.active = true;
      api.srGo();
      const interrupted = api.SR.srtState.name;

      api.SR.srtState = { name: 'completed', mode: 'practice', attemptId: null, fingerprint: api.SR.srtFingerprint };
      api.SR.active = false;
      api.srGo();
      const preparingToCountIn = api.SR.srtState.name;
      api.srtSetState({ type: 'countInDone' });
      const playing = api.SR.srtState.name;
      api.srAssessFinish();
      return { blocked, abandoned, interrupted, preparingToCountIn, playing, completed: api.SR.srtState.name };
    });
    expect(states).toEqual({
      blocked: 'blocked',
      abandoned: 'abandoned',
      interrupted: 'interrupted',
      preparingToCountIn: 'countIn',
      playing: 'playing',
      completed: 'completed',
    });
  });

  test('uses the preview, count-in, playing, and completed states for a first attempt', async ({ app }) => {
    const page = await openAssessGenerator(app);
    await page.locator('#rd-go').click();
    await expect.poll(() => page.evaluate(() => window.__etude.SR.srtState.name)).toBe('preview');
    await page.locator('#rd-srt-start').click();
    await expect.poll(() => page.evaluate(() => window.__etude.SR.srtState.name)).toBe('countIn');
    await page.evaluate(() => window.__etude.srtSetState({ type: 'countInDone' }));
    await expect.poll(() => page.evaluate(() => window.__etude.SR.srtState.name)).toBe('playing');
    await page.evaluate(() => window.__etude.srAssessFinish());
    await expect.poll(() => page.evaluate(() => ['completed', 'saved', 'pendingSave'].includes(window.__etude.SR.srtState.name))).toBe(true);
  });
});

test.describe('Sight-Reading result marks', () => {
  test('marks the missed left-hand note on a two-hand drill, not a right-hand one', async ({ app }) => {
    const page = await app.open({ hash: 'read' });
    await page.evaluate(() => {
      const api = window.__etude;
      api.RD.L = api.RD_LV.sr8;
      api.rdSightStart('test', 11);
    });
    await page.clock.install();
    await page.locator('#rd-go').click();
    await page.locator('#rd-srt-start').click();
    await page.clock.runFor(5000);
    await expect.poll(() => page.evaluate(() => window.__etude.SR.srtState.name)).toBe('playing');
    const { missed, marked } = await page.evaluate(() => {
      const api = window.__etude;
      const expected = api.srtBuildExpected(api.SR.srtPiece, { bpm: api.SR.bpm });
      const skipped = expected.find(note => note.hand === 'lh');
      // Every other note is played on time.
      for (const note of expected) {
        if (note === skipped) continue;
        api.srtRecorder.record('on', note.midi, 'test', null, note.onMs);
        api.srtRecorder.record('off', note.midi, 'test', null, note.offMs);
      }
      api.srAssessFinish();
      return {
        missed: [{ hand: skipped.hand, midi: skipped.midi }],
        marked: api.SR.notes.filter(note => api.SR.results[note.nid] === 'bad').map(note => ({ hand: note.hand, midi: note.midi })),
      };
    });
    expect(marked).toEqual(missed);
  });
});

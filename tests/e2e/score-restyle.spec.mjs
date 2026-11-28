import { test, expect } from '../helpers/fixtures.mjs';

// Playback stays smooth on a large score: a frame writes to the DOM only what changed, and a text change restyles
// only its own corner of the page. A :has() rule anchored on an ancestor (html, body, #an-panel) used to make every
// text write restyle the whole engraved score: about 23,000 elements a frame on a dense piece, around 12 fps on a
// slow CPU.

// Two staves of steady sixteenths over three-note chords: thousands of engraved elements.
function denseXml(bars) {
  const steps = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const note = (step, oct, dur, type, staff, voice, chord = false) =>
    `<note>${chord ? '<chord/>' : ''}<pitch><step>${step}</step><octave>${oct}</octave></pitch><duration>${dur}</duration><voice>${voice}</voice><type>${type}</type><staff>${staff}</staff></note>`;
  let body = '';
  for (let b = 1; b <= bars; b++) {
    body += `<measure number="${b}">`;
    if (b === 1) body += '<attributes><divisions>4</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>';
    for (let i = 0; i < 16; i++) body += note(steps[(b + i) % 7], 5, 1, '16th', 1, 1);
    body += '<backup><duration>16</duration></backup>';
    for (let q = 0; q < 4; q++) {
      const r = (b + q) % 7;
      body += note(steps[r], 3, 4, 'quarter', 2, 2) + note(steps[(r + 2) % 7], 3, 4, 'quarter', 2, 2, true) + note(steps[(r + 4) % 7], 3, 4, 'quarter', 2, 2, true);
    }
    body += '</measure>';
  }
  return `<?xml version="1.0" encoding="UTF-8"?><score-partwise version="3.1"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${body}</part></score-partwise>`;
}

test('a playback frame writes the status and speed controls only when their text changes', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('mary'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(() => window.__etude.scorePlay(false, 0));
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.playing)).toBe(true);
  const writes = await page.evaluate(() => new Promise(resolve => {
    const ids = ['sc-speed-reset', 'an-fs-bar', 'pr-count'], count = Object.fromEntries(ids.map(id => [id, 0]));
    let frames = 0;
    const mo = new MutationObserver(list => list.forEach(m => {
      const el = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (el && el.id in count) count[el.id]++;
    }));
    ids.forEach(id => { const el = document.getElementById(id); if (el) mo.observe(el, { attributes: true, childList: true, characterData: true, subtree: true }); });
    const tick = () => { if (++frames < 60) requestAnimationFrame(tick); else { mo.disconnect(); resolve({ count, frames, playing: !!window.__etude.SCORE.playing }); } };
    requestAnimationFrame(tick);
  }));
  expect(writes.playing).toBe(true);
  // The speed and the count-in do not change during a plain run. The fullscreen bar label changes once per bar.
  expect(writes.count['sc-speed-reset']).toBe(0);
  expect(writes.count['pr-count']).toBe(0);
  expect(writes.count['an-fs-bar']).toBeLessThanOrEqual(2);
  await page.evaluate(() => window.__etude.scoreStop?.());
});

test('a status text change on a dense score restyles a few elements, not the whole engraving', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const opened = await page.evaluate(xml => window.__etude.anOpenFile(new File([xml], 'dense.musicxml', { type: 'application/xml' })), denseXml(40));
  expect(opened).toBe(true);
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  const engraved = await page.locator('#an-roll *').count();
  expect(engraved).toBeGreaterThan(5000);
  await page.evaluate(() => getComputedStyle(document.body).color);   // settle pending style work first
  const cdp = await page.context().newCDPSession(page);
  const events = [];
  cdp.on('Tracing.dataCollected', e => events.push(...e.value));
  const complete = new Promise(resolve => cdp.once('Tracing.tracingComplete', resolve));
  await cdp.send('Tracing.start', { categories: 'devtools.timeline,disabled-by-default-devtools.timeline', transferMode: 'ReportEvents' });
  await page.evaluate(() => {
    for (const id of ['st-beat', 'sc-speed-reset', 'an-fs-bar']) {
      const el = document.getElementById(id);
      if (!el) continue;
      el.textContent = el.textContent + ' ';
      getComputedStyle(document.body).color;   // forces the style update this one write needs
    }
  });
  await cdp.send('Tracing.end');
  await complete;
  const restyled = events.filter(e => e.name === 'UpdateLayoutTree' && e.ph === 'X').map(e => e.args?.elementCount ?? 0);
  expect(restyled.length).toBeGreaterThan(0);
  // A handful of status elements, against thousands when a :has() rule invalidated the document.
  expect(Math.max(...restyled)).toBeLessThan(200);
});

test('the keyboard is shorter in Pieces than on Today', async ({ app, page }) => {
  await app.open({ dock: true });
  const today = (await page.locator('#keys').boundingBox()).height;
  await page.evaluate(() => window.__etude.show('analysis'));
  await expect(page.locator('#view-analysis')).toHaveClass(/active/);
  await expect(page.locator('body')).toHaveAttribute('data-view', 'analysis');
  await expect.poll(async () => (await page.locator('#keys').boundingBox())?.height ?? 0).toBeLessThan(today);
  await page.evaluate(() => window.__etude.show('today'));
  await expect(page.locator('body')).toHaveAttribute('data-view', 'today');
  await expect.poll(async () => (await page.locator('#keys').boundingBox())?.height ?? 0).toBeCloseTo(today, 0);
});

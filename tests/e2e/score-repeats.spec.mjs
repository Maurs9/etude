import { readFileSync } from 'node:fs';
import { test, expect } from '../helpers/fixtures.mjs';
const note = '<note><pitch><step>C</step><octave>4</octave></pitch><duration>4</duration><type>whole</type></note>';
const xml = `<score-partwise version="4.0"><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1"><measure number="1"><attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction><sound tempo="120"/></direction>${note}</measure><measure number="2">${note}<barline location="right"><repeat direction="backward"/></barline></measure><measure number="3">${note}</measure></part></score-partwise>`;
test('the actual scheduler jumps back at a repeat, preserving the written score and a paused route', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'repeat.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { window.__etude.pracSet('countIn', false); await window.__etude.scorePlay(false, 0); });
  const state = await page.evaluate(() => {
    const a = window.__etude, r = a.SCORE.run;
    return { firstEnd: r.segs[0].t1, route: r.route, measures: a.SCORE.measures.length };
  });
  expect(state).toEqual({ firstEnd: 4, route: [{ a: 0, b: 6 }], measures: 3 });
  await page.evaluate(() => { const a = window.__etude, r = a.SCORE.run; r.judged.set(0, 'perfect'); r.segs[0].a0 -= 4.2; a.pracTick(); });
  expect(await page.evaluate(() => window.__etude.SCORE.run.segs[0].t0)).toBe(0);
  expect(await page.evaluate(() => window.__etude.SCORE.run.completed.has(0))).toBe(true);
  await page.evaluate(() => window.__etude.scorePause());
  expect(await page.evaluate(() => window.__etude.SCORE.resume.run.route.length)).toBeGreaterThan(0);
  await page.evaluate(async () => { const a = window.__etude; await a.scorePlay(false, 2); });
  expect(await page.evaluate(() => window.__etude.SCORE.run.notes.some(n => n.start === 0))).toBe(true);
});
test('the visible cursor reaches a repeat when the audio reaches the output', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'repeat.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { const a = window.__etude; a.pracSet('countIn', false); await a.scorePlay(false, 0); });
  await page.waitForFunction(() => window.__etude.actx.currentTime > .2);
  const result = await page.evaluate(() => {
    const a = window.__etude, run = a.SCORE.run, ctx = a.actx;
    const now = ctx.currentTime, first = run.segs[0];
    first.a0 = now - (first.t1 - first.t0) / first.f - .04;
    const audible = now - .12;
    run.outputTime = 0;
    ctx.getOutputTimestamp = () => ({ contextTime: audible, performanceTime: performance.now() });
    a.pracTick();
    const cursorX = () => {
      cancelAnimationFrame(a.SCORE.followRaf);
      a.scoreFollow();
      const el = a.SCORE.cursorEl;
      return new DOMMatrix(el.style.transform).m41 + parseFloat(el.style.width) / 2;
    };
    const expectedX = sec => a.scoreCursorAt(a.scoreBeatAt(sec)).x * a.SCORE.geo.scale;
    const before = cursorX();
    const renderPosition = a.fallTime(now);
    ctx.getOutputTimestamp = () => ({ contextTime: now, performanceTime: performance.now() });
    const after = cursorX();
    a.scoreStop();
    return {
      renderPosition,
      beforeError: Math.abs(before - expectedX(first.t0 + (audible - first.a0) * first.f)),
      afterError: Math.abs(after - expectedX(renderPosition)),
    };
  });
  expect(result.renderPosition).toBeCloseTo(.04, 2);
  expect(result.beforeError).toBeLessThan(.5);
  expect(result.afterError).toBeLessThan(.5);
});

test('alternate endings create distinct performance ranges without changing the printed measures', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const volta = xml.replace('<repeat direction="backward"/>', '<ending number="1" type="start"/><ending number="1" type="stop"/><repeat direction="backward"/>')
    .replace('<measure number="3">', '<measure number="3"><barline location="left"><ending number="2" type="start"/></barline>');
  await page.locator('#an-file').setInputFiles({ name: 'volta.musicxml', mimeType: 'application/xml', buffer: Buffer.from(volta) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { window.__etude.pracSet('countIn', false); await window.__etude.scorePlay(false, 0); });
  expect(await page.evaluate(() => window.__etude.SCORE.run.route)).toEqual([{ a: 0, b: 2 }, { a: 4, b: 6 }]);
});
for (const piece of ['canon', 'brahms', 'elise', 'london']) test(`engraved cursor crosses noteheads at their onsets (${piece})`, async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(id => window.__etude.pcOpen(id), piece);
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  const errors = await page.evaluate(() => {
    const a = window.__etude, g = a.SCORE.geo;
    return [...a.SCORE.heads].flatMap(([i, heads]) => {
      const n = a.AN.notes[i], head = heads[0];
      if (!n || !head) return [];
      const pos = a.scoreCursorAt(n.start), sys = g.systems[pos.sys], page = g.pages[sys.page];
      const r = head.getBoundingClientRect(), pr = page.getBoundingClientRect();
      return [{ beat: n.start, error: Math.abs(pos.x * g.scale - (r.x + r.width / 2 - pr.x)) }];
    });
  });
  expect(errors.length).toBeGreaterThan(10);
  expect(Math.max(...errors.map(e => e.error)), JSON.stringify(errors.filter(e => e.error > 3))).toBeLessThan(3);
});

test('cursor velocity joins smoothly at engraved onsets and refreshes after a tempo-map change', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('canon'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  const result = await page.evaluate(() => {
    const a = window.__etude, groups = new Map();
    for (const p of a.SCORE.geo.anchors) {
      if (!groups.has(p.sys)) groups.set(p.sys, []);
      const list = groups.get(p.sys);
      if (list.length && Math.abs(list.at(-1).beat - p.beat) < 1e-9) list[list.length - 1] = p;
      else list.push(p);
    }
    const jumps = [];
    for (const list of groups.values()) for (const p of list.slice(1, -1)) {
      const t = a.scoreSeconds(p.beat), dt = 1e-6;
      const x = a.scoreAnchorAt(a.SCORE.geo.anchors, p.beat, p.sys).x;
      const left = (x - a.scoreAnchorAt(a.SCORE.geo.anchors, a.scoreBeatAt(t - dt), p.sys).x) / dt;
      const right = (a.scoreAnchorAt(a.SCORE.geo.anchors, a.scoreBeatAt(t + dt), p.sys).x - x) / dt;
      jumps.push(Math.abs(left - right));
    }
    const anchors = [0, 1, 2, 3].map((beat, i) => ({ beat, x: [0, 20, 80, 100][i], sys: 0 }));
    a.SCORE.tempoList = [{ beat: 0, bpm: 120 }];
    const before = a.scoreAnchorAt(anchors, 1.5, 0).x;
    a.SCORE.tempoList = [{ beat: 0, bpm: 60 }, { beat: 1, bpm: 240 }];
    const after = a.scoreAnchorAt(anchors, 1.5, 0).x;
    const fresh = a.scoreAnchorAt(anchors.map(p => ({ ...p })), 1.5, 0).x;
    return { jumps, before, after, fresh };
  });
  expect(result.jumps.length).toBeGreaterThan(10);
  expect(Math.max(...result.jumps)).toBeLessThan(.02);
  expect(result.after).toBeCloseTo(result.fresh, 10);
  expect(Math.abs(result.after - result.before)).toBeGreaterThan(.1);
});

test('Wait for me asks again on every repeat before continuing', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'wait-repeat.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml.replace('tempo="120"', 'tempo="600"')) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { const a = window.__etude; a.pracSet('countIn', false); a.pracSet('wait', true); await a.scorePlay(false, 0); });
  const visits = [];
  for (let i = 0; i < 5; i++) {
    await page.waitForFunction(() => { const a = window.__etude; return a.PRAC.bar && a.PRAC.bar.seg === a.SCORE.run.segs[0] && a.actx.currentTime >= a.SCORE.run.segs[0].a0 && a.fallTime() >= a.PRAC.bar.t - 1e-6; });
    visits.push(await page.evaluate(() => window.__etude.PRAC.bar.t));
    await page.evaluate(() => { const a = window.__etude; for (const m of [...a.PRAC.bar.need]) { a.handleNoteOn(m, 100); a.handleNoteOff(m); } });
  }
  expect(visits).toEqual([0, .4, 0, .4, .8]);
  await expect.poll(() => page.evaluate(() => window.__etude.SCORE.playing)).toBe(false);
});

test('Wait for me also asks again on explicit selection loops', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'wait-loop.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml.replace('tempo="120"', 'tempo="600"')) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { const a = window.__etude; a.AN.selected = new Set([0]); a.anSelectionChanged(); a.pracSet('countIn', false); a.pracSet('wait', true); await a.scoreLoopStart(); });
  for (let pass = 1; pass <= 3; pass++) {
    await page.waitForFunction(want => { const a = window.__etude, r = a.SCORE.run; return r?.pass === want && a.PRAC.bar && a.PRAC.bar.seg === r.segs[0] && a.actx.currentTime >= r.segs[0].a0; }, pass);
    expect(await page.evaluate(() => window.__etude.PRAC.bar.got.size)).toBe(0);
    await page.evaluate(() => { const a = window.__etude; for (const m of [...a.PRAC.bar.need]) { a.handleNoteOn(m, 100); a.handleNoteOff(m); } });
  }
  await page.evaluate(() => window.__etude.scoreStop());
});

test('at 70 percent the cursor reaches each note at its scheduled audio onset after a rest', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('brahms'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.locator('#an-tools-btn').click();
  await page.locator('#score-speed').selectOption('70');
  await page.locator('#an-tools-btn').click();
  await page.evaluate(async () => {
    const a = window.__etude, real = a.previewNote;
    window.cursorAudioChecks = [];
    a.previewNote = (midi, when, ...rest) => {
      const g = a.SCORE.geo, beat = a.scoreBeatAt(a.fallTime(when)), p = a.scoreCursorAt(beat);
      const note = a.AN.notes.find(n => n.midi === midi && Math.abs(n.start - beat) < 1e-7);
      const head = a.SCORE.heads.get(a.AN.notes.indexOf(note))[0].getBoundingClientRect();
      const page = g.pages[g.systems[p.sys].page].getBoundingClientRect();
      window.cursorAudioChecks.push({ beatError: Math.abs(beat - note.start), pixelError: Math.abs(p.x * g.scale - (head.x + head.width / 2 - page.x)) });
      return real(midi, when, ...rest);
    };
    a.pracSet('countIn', false);
    await a.scorePlay(false, 0);
  });
  await page.waitForFunction(() => window.cursorAudioChecks.length >= 4, null, { timeout: 8000 });
  const checks = await page.evaluate(() => window.cursorAudioChecks);
  expect(Math.max(...checks.map(c => c.beatError))).toBeLessThan(1e-7);
  expect(Math.max(...checks.map(c => c.pixelError))).toBeLessThan(3);
  await page.evaluate(() => window.__etude.scoreStop());
});

test('timed practice does not mark skipped bars missed after seeking and resuming', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.evaluate(() => window.__etude.pcOpen('canon'));
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  const result = await page.evaluate(async () => {
    const e = window.__etude;
    e.pracSet('countIn', false);
    e.pracSet('wait', false);
    const note = e.fallData().find(n => n.start > 4);
    await e.scorePlay(false, note.start);
    e.SCORE.run.segs[0].a0 = e.actx.currentTime;
    e.handleNoteOn(note.n.midi, 100);
    e.handleNoteOff(note.n.midi);
    e.scorePause();
    const carry = e.SCORE.resume.run;
    await e.scorePlay(false, e.FALL.position, carry);
    return { misses: e.PRAC.stats.miss, hits: e.PRAC.stats.perfect };
  });
  expect(result).toEqual({ misses: 0, hits: 1 });
});

test('a MusicXML da capo takes effect in the playback route and stops at Fine', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const marked = xml.replace('<repeat direction="backward"/>', '')
    .replace('<measure number="2">', '<measure number="2"><direction><sound fine="yes"/></direction>')
    .replace('<measure number="3">', '<measure number="3"><direction><sound dacapo="yes"/></direction>');
  await page.locator('#an-file').setInputFiles({ name: 'dc.musicxml', mimeType: 'application/xml', buffer: Buffer.from(marked) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(async () => { window.__etude.pracSet('countIn', false); await window.__etude.scorePlay(false, 0); });
  const route = await page.evaluate(() => window.__etude.SCORE.run.route);
  expect(route).toEqual([{ a: 0, b: 4 }]);
  await page.evaluate(() => {
    const a = window.__etude, r = a.SCORE.run;
    r.segs[0].a0 = a.actx.currentTime - 6.1;
    a.pracTick();
    r.segs[0].a0 = a.actx.currentTime - 4.5;
    a.pracTick();
  });
  const finished = await page.evaluate(() => {
    const a = window.__etude;
    return { playing: a.SCORE.playing, pos: a.FALL.position, end: a.fallEnd() };
  });
  expect(finished).toEqual({ playing: false, pos: 4, end: 6 });
  await page.evaluate(() => window.__etude.scoreToggle());
  await page.waitForFunction(() => window.__etude.SCORE.playing && !!window.__etude.SCORE.run);
  const replayed = await page.evaluate(() => {
    const r = window.__etude.SCORE.run;
    return { t0: r.segs[0].t0, t1: r.segs[0].t1, route: r.route };
  });
  expect(replayed).toEqual({ t0: 0, t1: 6, route: [{ a: 0, b: 4 }] });
});

for (const playing of [false, true]) test(`changing a practice option keeps the repeat pass (${playing ? 'playing' : 'stopped'})`, async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  await page.locator('#an-file').setInputFiles({ name: 'repeat.musicxml', mimeType: 'application/xml', buffer: Buffer.from(xml) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  await page.evaluate(() => window.__etude.pracSet('countIn', false));
  // 7 s into the performance: the second time through bar 2, with no repeat left to take.
  await page.evaluate(() => { const seek = document.getElementById('fall-seek'); seek.value = '7'; seek.dispatchEvent(new Event('input', { bubbles: true })); seek.dispatchEvent(new Event('change', { bubbles: true })); });
  if (playing) {
    await page.locator('#score-play').click();
    await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.playing)).toBe(true);
    expect(await page.evaluate(() => window.__etude.SCORE.run.route.length)).toBe(0);
  }
  await page.evaluate(() => window.__etude.pracSet('metro', true));
  if (!playing) await page.locator('#score-play').click();
  await expect.poll(() => page.evaluate(() => !!window.__etude.SCORE.playing)).toBe(true);
  expect(await page.evaluate(() => window.__etude.SCORE.run.route.length)).toBe(0);
});

test('resuming in a second ending does not mark the played pass missed', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const volta = xml.replace('<repeat direction="backward"/>', '<ending number="1" type="start"/><ending number="1" type="stop"/><repeat direction="backward"/>')
    .replace('<measure number="3">', '<measure number="3"><barline location="left"><ending number="2" type="start"/></barline>');
  await page.locator('#an-file').setInputFiles({ name: 'volta.musicxml', mimeType: 'application/xml', buffer: Buffer.from(volta) });
  await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
  const result = await page.evaluate(async () => {
    const a = window.__etude, read = () => ({ hits: a.PRAC.stats.perfect + a.PRAC.stats.good, misses: a.PRAC.stats.miss });
    a.pracSet('countIn', false);
    a.pracSet('wait', false);
    await a.scorePlay(false, 0);
    // The test drives the scheduler and the clock, so every note is played exactly on time however busy the machine is.
    const run = () => a.SCORE.run;
    clearInterval(run().timer);
    const seek = time => { const s = run().segs[0]; s.a0 = a.actx.currentTime - (time - s.t0) / s.f; };
    const play = time => { seek(time); a.pracTick(); a.handleNoteOn(60, 100); a.handleNoteOff(60); };
    // The audio clock enters the queued next segment, and the scheduler follows.
    const enter = time => { seek(time); a.pracTick(); run().segs[1].a0 = a.actx.currentTime - .01; a.pracTick(); };
    // Bars 1 and 2, bar 1 again, then the second ending: every note played on time.
    play(0);
    play(2);
    enter(3.9);
    play(.01);
    enter(1.9);
    play(4.01);
    const before = read();
    a.scorePause();
    await a.scorePlay(false, a.FALL.position, a.SCORE.resume.run);
    return { before, after: read(), mistakes: a.SCORE.run.mistakes.map(m => `${m.kind} bar ${m.measureNumber}`) };
  });
  expect(result).toEqual({ before: { hits: 4, misses: 0 }, after: { hits: 4, misses: 0 }, mistakes: [] });
});

// The pause lands after the audio clock has entered the next pass and before the scheduler has noticed.
for (const [boundary, jump] of [['the jump to the second ending', true], ['the repeat', false]]) {
  test(`a note skipped just before ${boundary} stays missed when the pause beats the scheduler`, async ({ app, page }) => {
    await app.open({ hash: 'analysis' });
    // Bars 1 and 2 end on a sixteenth, closer to the barline than the 220 ms judging tolerance.
    const n = (duration, type) => `<note><pitch><step>C</step><octave>4</octave></pitch><duration>${duration}</duration><type>${type}</type></note>`;
    const short = n(16, 'half') + n(8, 'quarter') + n(4, 'eighth') + n(2, '16th') + n(2, '16th');
    const volta = xml.replace('<divisions>1</divisions>', '<divisions>8</divisions>')
      .replace(note, short).replace(note, short)
      .replace('<measure number="2">', '<measure number="2"><barline location="left"><ending number="1" type="start"/></barline>')
      .replace('<repeat direction="backward"/>', '<ending number="1" type="stop"/><repeat direction="backward"/>')
      .replace('<measure number="3">', '<measure number="3"><barline location="left"><ending number="2" type="start"/></barline>')
      .replace(note, n(32, 'whole'));
    await page.locator('#an-file').setInputFiles({ name: 'volta.musicxml', mimeType: 'application/xml', buffer: Buffer.from(volta) });
    await page.waitForFunction(() => !window.__etude.AN.loading && !!window.__etude.SCORE.geo);
    const result = await page.evaluate(async jump => {
      const a = window.__etude;
      a.pracSet('countIn', false);
      a.pracSet('wait', false);
      await a.scorePlay(false, 0);
      const run = () => a.SCORE.run;
      // The test drives the scheduler and the clock itself.
      clearInterval(run().timer);
      a.PRAC.active = true;
      const seek = time => { const s = run().segs[0]; s.a0 = a.actx.currentTime - (time - s.t0) / s.f; };
      const hit = filter => { for (const d of run().mine.filter(filter)) run().judged.set(d.i, 'perfect'); };
      if (jump) { // pass 1 played in full, on to bar 1 again
        hit(() => true);
        seek(3.9);
        a.pracTick();
        seek(4.01);
        run().segs[1].a0 = a.actx.currentTime - .01;
        a.pracTick();
      }
      const end = run().segs[0].t1, last = run().mine.filter(d => d.start < end - 1e-6).at(-1);
      hit(d => d.start < last.start - 1e-6); // everything in this pass but its last note
      seek(end - .1);
      a.pracTick(); // queues the next segment
      const early = run().segs[1].a0 - a.actx.currentTime + .005;
      for (const s of run().segs) s.a0 -= early; // the clock is in it; pracTick has not run
      a.scorePause();
      const carry = a.SCORE.resume.run;
      await a.scorePlay(false, a.FALL.position, carry);
      clearInterval(run().timer);
      seek(run().segs[0].t0 + .6);
      a.pracTick();
      const first = run().mine.find(d => d.start >= carry.due - 1e-6);
      return { pass: carry.pass, due: carry.due, carried: carry.judged.size,
        skipped: run().mistakes.filter(m => m.noteIndex === last.i).length,
        first: run().mistakes.filter(m => m.noteIndex === first.i && m.pass === 2).length };
    }, jump);
    // The skipped note is missed once, and the notes of the new pass are judged afresh.
    expect(result).toEqual({ pass: 2, due: jump ? 4 : 0, carried: 0, skipped: 1, first: 1 });
  });
}

// Parsing a long score costs as long as everything else its reopening does: the composer and the repeat bars come from
// the document the file was read into, not from parsing its text again.
test('opening a MusicXML score parses its text once', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const named = xml.replace('<part-list>', '<identification><creator type="composer">Clara Once</creator></identification><part-list>');
  await page.evaluate(() => {
    const parse = DOMParser.prototype.parseFromString;
    window.__parses = 0;
    DOMParser.prototype.parseFromString = function (text, type) {
      // The engraver reads the score for itself; only the app's own parses are counted.
      if (String(text).includes('<score-partwise') && !/osmd/.test(new Error().stack)) window.__parses++;
      return parse.call(this, text, type);
    };
  });
  await page.locator('#an-file').setInputFiles({ name: 'once.musicxml', mimeType: 'application/xml', buffer: Buffer.from(named) });
  await expect(page.locator('#an-msg')).toContainText('Saved to My Library');
  await expect.poll(() => page.evaluate(async () => (await window.__etude.scoreLibraryStore.libraryList()).map(item => [item.composer, !!item.difficultyRating?.assessment]))).toEqual([['Clara Once', true]]);
  expect(await page.evaluate(() => window.__parses)).toBe(1);
});

test('the repeat bars and composer read with a file are those its saved text gives', async ({ app, page }) => {
  await app.open({ hash: 'analysis' });
  const endings = `<score-partwise version="4.0"><identification><creator type="composer"> A &amp; B </creator></identification><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${[
    '<attributes><divisions>1</divisions><time><beats>4</beats><beat-type>4</beat-type></time></attributes><barline location="left"><repeat direction="forward"/></barline>',
    '<barline location="left"><ending number="1, 2" type="start">&lt;b&gt;1.2.&lt;/b&gt;</ending></barline>|<barline location="right"><ending number="1, 2" type="stop"/><repeat direction="backward" times="3"/></barline>',
    '<barline location="left"><ending number="3" type="start"/></barline><direction><direction-type><words>Fine</words></direction-type><sound fine="yes" segno="S"/></direction>|<barline location="right"><ending number="3" type="discontinue"/></barline>',
    '<direction><direction-type><words>D.S.</words></direction-type><sound dalsegno="S"/></direction>',
  ].map((marks, i) => { const [before, after = ''] = marks.split('|'); return `<measure number="${i + 1}">${before}${note}${after}</measure>`; }).join('')}</part></score-partwise>`;
  const files = ['fur-elise-beethoven', 'moonlight-pedal', 'bach-pedal', 'sur-le-fil-yann-tiersen'].map(name => [`${name}.mxl`, readFileSync(new URL(`../fixtures/${name}.mxl`, import.meta.url))]);
  for (const [name, bytes] of [['endings.musicxml', Buffer.from(endings)], ...files]) {
    const { read, again } = await page.evaluate(async ({ name, b64 }) => {
      const pick = source => ({ composer: source.composer, bars: source.repeatBars });
      const source = await window.__etude.anReadXml(new File([Uint8Array.from(atob(b64), c => c.charCodeAt(0))], name), 'x');
      return { read: pick(source), again: pick(await window.__etude.anReadXml(new File([source.xml], 'again.musicxml'), 'x')) };
    }, { name, b64: bytes.toString('base64') });
    expect(read, name).toEqual(again);
    expect(read.bars.length, name).toBeGreaterThan(0);
    if (name === 'endings.musicxml') {
      expect(read.composer).toBe('A & B');
      expect(read.bars).toMatchObject([{ forward: true }, { ending: [1, 2], backward: 3 }, { ending: [3], fine: true, segno: 'S' }, { dalSegno: 'S' }]);
    }
  }
});

#!/usr/bin/env node
/* global window, document, requestAnimationFrame */
// Measures switching the score display mode while a piece plays. It builds the app with the test surface into a temporary
// folder, serves it on loopback and drives headless Chromium. See docs/performance/README.md ("Score display modes").
import { execFileSync } from 'node:child_process';
import { realpathSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { build, ROOT } from './build.mjs';
import { serve } from './serve.mjs';

export const SCORES = ['mary', 'elise', 'dense'];
export const CASES = ['playing', 'idle'];
// A late attack is one that starts more than this much later than in the same playback without a switch.
export const LATE_MS = 10;

const LIMITS = [
  'Each sample is a fresh browser context at 1440 × 900 with service workers blocked. Times come from `performance.now()` in the page.',
  '`playing`: background preparation off. Fit width is shown, the cache is emptied, Listen starts from the beginning, and 1.5 s of audio later the mode buttons switch Continuous (first visit), Fit width (return) and Continuous (return), 1 s of audio apart.',
  '`idle`: the score sits in Fit width with background preparation on for the idle time (12 s by default) before Listen starts; 1.5 s of audio later Continuous is chosen. It runs once per reported device memory.',
  'Usable: the time from the click to the second animation frame after the new mode has its geometry, bound note heads, an interactive sheet and `aria-busy="false"`. Longest frame gap: the longest interval between animation frames (or from the click to the first) until then.',
  'Late attacks compare each note attack (matched by pitch and occurrence) with the same playback repeated without switching in that context, with expressive timing off. Delays above 10 ms are counted. A control attack the trial never played is missing and a trial attack beyond the control count for its pitch is extra; both are reported apart from the delays. This is Web Audio scheduling, not the speaker output, and the signal itself is not captured.',
  'Headless desktop Chromium on this host. Not a phone: a device-memory value only changes how many views the app keeps.',
];

export function parseArgs(args) {
  const options = { samples: 3, cpu: 1, scores: [...SCORES], cases: [...CASES], memory: [2, 8], idleMs: 12000 };
  for (let index = 0; index < args.length; index++) {
    const arg = args[index], value = () => {
      const next = args[++index];
      if (next === undefined) throw new Error(`Missing value for ${arg}`);
      return next;
    };
    const list = () => value().split(',').map(item => item.trim()).filter(Boolean);
    if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--samples') options.samples = Number(value());
    else if (arg === '--cpu') options.cpu = Number(value());
    else if (arg === '--idle-ms') options.idleMs = Number(value());
    else if (arg === '--scores') options.scores = list();
    else if (arg === '--cases') options.cases = list();
    else if (arg === '--memory') options.memory = list().map(Number);
    else if (arg === '--label') options.label = value();
    else throw new Error(`Unknown option ${arg}`);
  }
  if (!Number.isInteger(options.samples) || options.samples < 1) throw new Error('--samples must be a positive integer');
  if (!Number.isFinite(options.cpu) || options.cpu < 1) throw new Error('--cpu must be at least 1');
  if (!Number.isFinite(options.idleMs) || options.idleMs < 0) throw new Error('--idle-ms must not be negative');
  for (const score of options.scores) if (!SCORES.includes(score)) throw new Error(`Unknown score ${score}; use ${SCORES.join(', ')}`);
  for (const name of options.cases) if (!CASES.includes(name)) throw new Error(`Unknown case ${name}; use ${CASES.join(', ')}`);
  if (!options.memory.length || options.memory.some(memory => !(memory > 0))) throw new Error('--memory needs positive GB values');
  if (options.label !== undefined && !/^[\w.-]{1,40}$/.test(options.label)) throw new Error('--label may use letters, digits, ".", "_" and "-"');
  return options;
}

// One part, two notes a beat in 4/4: `measures` × 8 notes.
export function denseScoreXml(measures = 200) {
  const steps = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const bars = Array.from({ length: measures }, (_, bar) => {
    const notes = Array.from({ length: 8 }, (_, index) => {
      const degree = (bar * 3 + index * 2) % 14;
      return `<note><pitch><step>${steps[degree % 7]}</step><octave>${4 + Math.floor(degree / 7)}</octave></pitch><duration>1</duration><type>eighth</type></note>`;
    }).join('');
    const head = bar ? '' : '<attributes><divisions>2</divisions><time><beats>4</beats><beat-type>4</beat-type></time><clef><sign>G</sign><line>2</line></clef></attributes><direction placement="above"><sound tempo="120"/></direction>';
    return `<measure number="${bar + 1}">${head}${notes}</measure>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0"><work><work-title>Dense study</work-title></work><part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list><part id="P1">${bars}</part></score-partwise>`;
}

// Attacks are { midi, when } in seconds from the start of playback. The k-th attack of a pitch in the trial is compared
// with the k-th attack of that pitch in the control, for control attacks before `until`. A control attack with no k-th
// trial attack is missing, and a trial attack before `until` beyond the control's count is extra; neither is a delay.
export function attackDelays(control, trial, until = Infinity) {
  const byPitch = list => {
    const map = new Map();
    for (const attack of [...list].sort((a, b) => a.when - b.when)) {
      if (!map.has(attack.midi)) map.set(attack.midi, []);
      map.get(attack.midi).push(attack.when);
    }
    return map;
  };
  const expected = byPitch(control), actual = byPitch(trial), delays = [];
  let missing = 0, extra = 0;
  for (const [midi, times] of expected) {
    const got = actual.get(midi) ?? [];
    times.forEach((when, index) => {
      if (when >= until) return;
      if (index < got.length) delays.push((got[index] - when) * 1000);
      else missing++;
    });
  }
  for (const [midi, times] of actual) {
    const due = (expected.get(midi) ?? []).length;
    extra += times.filter((when, index) => index >= due && when < until).length;
  }
  const late = delays.filter(delay => delay > LATE_MS);
  return { compared: delays.length, late: late.length, missing, extra, maxMs: delays.length ? Math.max(0, ...delays) : 0 };
}

export function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b), middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

const range = values => values.length ? `${Math.round(Math.min(...values))}–${Math.round(Math.max(...values))}` : '–';

async function openScore(page, score) {
  if (score === 'mary') await page.evaluate(() => window.__etude.pcOpen('mary'));
  else {
    const file = score === 'elise'
      ? { name: 'fur-elise-beethoven.mxl', mimeType: 'application/vnd.recordare.musicxml', buffer: await readFile(join(ROOT, 'tests', 'fixtures', 'fur-elise-beethoven.mxl')) }
      : { name: 'dense-study.xml', mimeType: 'application/xml', buffer: Buffer.from(denseScoreXml()) };
    await page.locator('#an-file').setInputFiles(file);
  }
  await page.waitForFunction(() => {
    const e = window.__etude, roll = document.querySelector('#an-roll');
    return !e.AN.loading && e.AN.notes.length > 0 && !!e.SCORE.geo && roll.getAttribute('aria-busy') === 'false';
  }, null, { timeout: 120000 });
}

// Switches without measuring, then empties the cache so the next visit of every other mode is a first visit.
async function showFitOnly(page) {
  await page.evaluate(() => {
    const e = window.__etude;
    if (e.SCORE.renderedLayout !== 'fit') document.querySelector('[data-score-mode="fit"]').click();
  });
  await page.waitForFunction(() => window.__etude.SCORE.renderedLayout === 'fit'
    && document.querySelector('#an-roll').getAttribute('aria-busy') === 'false', null, { timeout: 120000 });
  await page.evaluate(() => window.__etude.scoreClearCachedLayouts());
}

async function startPlayback(page) {
  return page.evaluate(async () => {
    const e = window.__etude;
    window.__benchAttacks = [];
    if (!window.__benchWrapped) {
      window.__benchWrapped = true;
      const original = e.previewNote;
      e.previewNote = (midi, when, ...rest) => {
        window.__benchAttacks?.push({ midi, when: typeof when === 'number' ? when : e.actx.currentTime, at: e.actx.currentTime });
        return original(midi, when, ...rest);
      };
    }
    e.pracSet('expressive', false);
    await e.scorePlay(false, 0);
    const run = e.SCORE.run;
    return { a0: run.segs[0].a0, state: e.actx?.state ?? 'none' };
  });
}

const waitAudio = (page, a0, seconds) => page.waitForFunction(([a0, seconds]) => window.__etude.actx.currentTime >= a0 + seconds,
  [a0, seconds], { timeout: 120000, polling: 50 });

async function measuredSwitch(page, mode) {
  return page.evaluate(mode => new Promise(resolve => {
    const e = window.__etude, roll = document.querySelector('#an-roll');
    const cached = e.scoreCachedLayouts.has(mode);
    const ready = () => e.SCORE.renderedLayout === mode && roll.getAttribute('aria-busy') === 'false' && !!e.SCORE.geo
      && e.SCORE.heads.size > 0 && [...e.SCORE.heads.values()].flat().every(head => head.isConnected && roll.contains(head))
      && !roll.querySelector('.an-sheet')?.inert;
    const start = performance.now();
    let last = start, maxGap = 0, after = -1;
    const tick = () => {
      const now = performance.now();
      maxGap = Math.max(maxGap, now - last);
      last = now;
      if (after >= 0 && ++after >= 2) return resolve({ mode, cached, usableMs: now - start, maxFrameGapMs: maxGap });
      if (after < 0 && ready()) after = 0;
      if (now - start > 60000) return resolve({ mode, cached, timedOut: true, usableMs: now - start, maxFrameGapMs: maxGap });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    document.querySelector(`[data-score-mode="${mode}"]`).click();
  }), mode);
}

async function stopPlayback(page, a0) {
  return page.evaluate(a0 => {
    const e = window.__etude, end = e.actx.currentTime - a0;
    e.scoreStop();
    const attacks = (window.__benchAttacks ?? []).map(attack => ({ midi: attack.midi, when: attack.when - a0, clamped: attack.when <= attack.at + 1e-3 }));
    window.__benchAttacks = null;
    return { end, attacks };
  }, a0);
}

async function controlPlayback(page, seconds) {
  const { a0 } = await startPlayback(page);
  await waitAudio(page, a0, seconds);
  return stopPlayback(page, a0);
}

async function runSample(browser, url, options, score, name, memory) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' });
  try {
    await context.addInitScript(([memory]) => {
      if (!sessionStorage.getItem('__seeded')) {
        sessionStorage.setItem('__seeded', '1');
        localStorage.clear();
        localStorage.setItem('ptt-v3', JSON.stringify({ v: 3, lang: 'en', data: {} }));
      }
      if (memory !== null) Object.defineProperty(Navigator.prototype, 'deviceMemory', { configurable: true, get: () => memory });
    }, [memory ?? null]);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    await page.waitForFunction(() => typeof window.__etude?.show === 'function' && document.querySelector('#keys .key'), null, { timeout: 120000 });
    await page.waitForFunction(() => typeof window.__etude.pcOpen === 'function', null, { timeout: 120000 });
    await page.evaluate(() => { window.__etude.scorePrewarmEnabled = false; });
    await openScore(page, score);
    await showFitOnly(page);
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: options.cpu });
    const sample = { score, case: name, memory, notes: await page.evaluate(() => window.__etude.AN.notes.length) };
    if (name === 'idle') {
      const startedAt = Date.now();
      await page.evaluate(() => { window.__etude.scorePrewarmEnabled = true; });
      const prepared = {};
      while (Date.now() - startedAt < options.idleMs) {
        for (const layout of await page.evaluate(() => [...window.__etude.scoreCachedLayouts.keys()]))
          prepared[layout] ??= Date.now() - startedAt;
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      sample.preparedMs = prepared;
    }
    const { a0, state } = await startPlayback(page);
    sample.audioState = state;
    await waitAudio(page, a0, 1.5);
    sample.switches = [await measuredSwitch(page, 'cont')];
    if (name === 'playing') {
      for (const mode of ['fit', 'cont']) {
        const now = await page.evaluate(() => window.__etude.actx.currentTime);
        await waitAudio(page, now, 1);
        sample.switches.push(await measuredSwitch(page, mode));
      }
    }
    const now = await page.evaluate(() => window.__etude.actx.currentTime);
    await waitAudio(page, now, 1);
    const trial = await stopPlayback(page, a0);
    const control = await controlPlayback(page, trial.end);
    sample.attacks = { ...attackDelays(control.attacks, trial.attacks, Math.min(control.end, trial.end)),
      clamped: trial.attacks.filter(attack => attack.clamped).length, controlClamped: control.attacks.filter(attack => attack.clamped).length };
    sample.errors = errors;
    if (errors.length) throw new Error(`Page errors: ${JSON.stringify(errors)}`);
    return sample;
  } finally { await context.close(); }
}

function aggregate(samples) {
  const rows = [];
  const groups = new Map();
  for (const sample of samples) {
    const labels = sample.case === 'playing' ? ['first visit', 'return to Fit', 'return to Continuous'] : [`after idle, ${sample.memory} GB`];
    sample.switches.forEach((entry, index) => {
      const key = `${sample.score}|${labels[index]}`;
      if (!groups.has(key)) groups.set(key, { score: sample.score, label: labels[index], notes: sample.notes, entries: [], attacks: [] });
      groups.get(key).entries.push(entry);
      if (index === 0) groups.get(key).attacks.push(sample.attacks);
    });
  }
  for (const group of groups.values()) {
    const usable = group.entries.map(entry => entry.usableMs), gaps = group.entries.map(entry => entry.maxFrameGapMs);
    rows.push({ score: group.score, notes: group.notes, label: group.label, samples: group.entries.length,
      cached: group.entries.filter(entry => entry.cached).length, usableMedianMs: median(usable), usableRange: range(usable),
      maxFrameGapMedianMs: median(gaps), maxFrameGapRange: range(gaps),
      lateAttacks: group.attacks.length ? group.attacks.map(attack => attack.late).join(', ') : '',
      missingExtra: group.attacks.length ? group.attacks.map(attack => `${attack.missing}/${attack.extra}`).join(', ') : '',
      maxDelayMs: group.attacks.length ? Math.round(Math.max(...group.attacks.map(attack => attack.maxMs))) : null });
  }
  return rows;
}

function report(result, jsonName) {
  const names = { mary: '*Mary Had a Little Lamb*', elise: '*Für Elise* (MusicXML import)', dense: 'Dense synthetic study' };
  const rows = result.rows.map(row => `| ${names[row.score]} | ${row.notes} | ${row.label} | ${row.cached}/${row.samples} | ${Math.round(row.usableMedianMs)} (${row.usableRange}) | ${Math.round(row.maxFrameGapMedianMs)} (${row.maxFrameGapRange}) | ${row.lateAttacks || '–'} | ${row.missingExtra || '–'} | ${row.maxDelayMs ?? '–'} |`);
  return `# Score display mode switch during playback\n\nCaptured: ${result.startedAt}. Commit: \`${result.git.commit}\`; dirty: **${result.git.dirty}**.\nBrowser: ${result.environment.browserVersion}; ${result.environment.platform} ${result.environment.release}; Node ${result.environment.node}. CPU slowdown: ${result.options.cpu}×. Samples per row: ${result.options.samples}.\nRaw samples: [${jsonName}](./${jsonName}).\n\n| Score | Notes | Switch to | From cache | Usable, median (min–max) ms | Longest frame gap, median (min–max) ms | Attacks > ${LATE_MS} ms late, per sample | Missing/extra attacks, per sample | Largest delay ms |\n|---|---:|---|---:|---:|---:|---|---|---:|\n${rows.join('\n')}\n\nLate, missing and extra attacks and the largest delay cover the whole switching sequence of a sample, so they are listed on its first row.\n\n## Definitions and limits\n\n${LIMITS.map(limit => `- ${limit}`).join('\n')}\n`;
}

export async function main(args = process.argv.slice(2)) {
  const options = parseArgs(args);
  if (options.help) {
    console.log('Usage: node scripts/perf-score-mode.mjs [--samples N] [--cpu N] [--scores mary,elise,dense] [--cases playing,idle] [--memory 2,8] [--idle-ms N] [--label NAME]\nPW_CHANNEL empty/unset uses bundled Chromium. Results: docs/performance/score-mode-<UTC timestamp>[-label].{json,md}');
    return;
  }
  const startedAt = new Date().toISOString();
  const git = command => execFileSync('git', command, { cwd: ROOT, encoding: 'utf8' }).trim();
  const status = git(['status', '--porcelain=v1', '--untracked-files=all']);
  const result = { schemaVersion: 1, startedAt, options, git: { commit: git(['rev-parse', 'HEAD']), dirty: Boolean(status), status },
    environment: { platform: os.platform(), release: os.release(), arch: os.arch(), node: process.version,
      cpuModel: os.cpus()[0]?.model, logicalCpuCount: os.cpus().length, channel: process.env.PW_CHANNEL || 'bundled-chromium' },
    definitions: LIMITS, samples: [] };
  const temp = await mkdtemp(join(os.tmpdir(), 'etude-score-mode-'));
  let browser;
  let server;
  try {
    await build(join(temp, 'etude'), { testSurface: true });
    server = await serve(temp, { port: 0, host: '127.0.0.1' });
    const url = `http://127.0.0.1:${server.address().port}/etude/etude.html#analysis`;
    browser = await chromium.launch({ headless: true, args: ['--autoplay-policy=no-user-gesture-required'],
      ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}) });
    result.environment.browserVersion = browser.version();
    for (const score of options.scores) for (const name of options.cases) {
      for (const memory of name === 'idle' ? options.memory : [null]) {
        for (let index = 0; index < options.samples; index++) {
          const sample = await runSample(browser, url, options, score, name, memory);
          result.samples.push({ index: index + 1, ...sample });
          console.log(`${score} ${name}${memory ? ` ${memory} GB` : ''} ${index + 1}/${options.samples}: ${sample.switches.map(entry => `${entry.mode}${entry.cached ? '*' : ''}=${Math.round(entry.usableMs)} ms (gap ${Math.round(entry.maxFrameGapMs)})`).join(', ')}; late attacks ${sample.attacks.late}, missing ${sample.attacks.missing}, extra ${sample.attacks.extra}, max ${Math.round(sample.attacks.maxMs)} ms`);
        }
      }
    }
    result.rows = aggregate(result.samples);
    result.finishedAt = new Date().toISOString();
    const directory = join(ROOT, 'docs', 'performance');
    await mkdir(directory, { recursive: true });
    const stem = `score-mode-${startedAt.replaceAll(':', '-').replaceAll('.', '-')}${options.label ? `-${options.label}` : ''}`;
    await writeFile(join(directory, `${stem}.json`), JSON.stringify(result, null, 2) + '\n');
    await writeFile(join(directory, `${stem}.md`), report(result, `${stem}.json`));
    console.log(`Results: docs/performance/${stem}.{json,md}`);
    return result;
  } finally {
    try { if (browser) await browser.close(); }
    finally {
      try { if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())); }
      finally { await rm(temp, { recursive: true, force: true }); }
    }
  }
}

let invokedDirectly = false;
try { invokedDirectly = realpathSync(process.argv[1]) === fileURLToPath(import.meta.url); } catch { /* Imported without a script argument. */ }
if (invokedDirectly) {
  try { await main(); }
  catch (error) { console.error(`Score mode benchmark failed: ${error.message}`); process.exitCode = 1; }
}

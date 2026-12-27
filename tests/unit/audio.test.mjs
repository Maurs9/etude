import { describe, expect, it, vi } from 'vitest';
import { audioPresentationTime, AudioEngine, fetchPianoAudio, nearestPianoKey, PianoBank } from '../../src/domain/audio.ts';
import { ACCOMP_PROGS } from '../../src/domain/repertoire-data.ts';
import { buildAccompEvents } from '../../src/features/practice/accompaniment.ts';

describe('audio presentation clock', () => {
  it('projects the output timestamp onto the current display frame and bounds it by render time', () => {
    const context = { currentTime: 2, state: 'running', getOutputTimestamp: () => ({ contextTime: 1.8, performanceTime: 1000 }) };
    expect(audioPresentationTime(context, 1040)).toBeCloseTo(1.84);
    expect(audioPresentationTime(context, 1250)).toBe(2);
    expect(audioPresentationTime({ ...context, getOutputTimestamp: () => ({ contextTime: 0, performanceTime: 1000 }) }, 1040)).toBe(2);
    expect(audioPresentationTime({ ...context, currentTime: .12, getOutputTimestamp: () => ({ contextTime: 0, performanceTime: 1000 }) }, 1040)).toBeCloseTo(.04);
  });

  it('uses the render time when timestamps are missing, invalid, stale or suspended', () => {
    const context = { currentTime: 2, state: 'running' };
    expect(audioPresentationTime(context, 1040)).toBe(2);
    expect(audioPresentationTime({ ...context, getOutputTimestamp: () => ({ contextTime: 0, performanceTime: 0 }) }, 1040)).toBe(2);
    expect(audioPresentationTime({ ...context, getOutputTimestamp: () => ({ contextTime: NaN, performanceTime: 1000 }) }, 1040)).toBe(2);
    expect(audioPresentationTime({ ...context, getOutputTimestamp: () => ({ contextTime: .8, performanceTime: 30 }) }, 1040)).toBe(2);
    const suspended = { ...context, state: 'suspended', getOutputTimestamp: vi.fn() };
    expect(audioPresentationTime(suspended, 1040)).toBe(2);
    expect(suspended.getOutputTimestamp).not.toHaveBeenCalled();
  });
});

describe('piano audio domain', () => {
  it('prepares reverb in bounded tasks without allocating in the input handler', async () => {
    vi.useFakeTimers();
    try {
      const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
      const channels = [new Float32Array(5000), new Float32Array(5000)];
      const buffer = { getChannelData: i => channels[i] };
      const createBuffer = vi.fn(() => buffer);
      engine.context = { state: 'running', sampleRate: 3000, createBuffer };
      const node = { buffer: null };
      engine.reverbNode = node;
      engine.ensureReverbBuffer();
      engine.ensureReverbBuffer();
      expect(createBuffer).not.toHaveBeenCalled();
      await vi.runAllTimersAsync();
      expect(createBuffer).toHaveBeenCalledTimes(1);
      expect(node.buffer).toBe(buffer);
      expect(channels.every(channel => channel.some(value => value !== 0))).toBe(true);
    } finally { vi.useRealTimers(); }
  });

  it('abandons reverb preparation when the audio context is replaced', async () => {
    vi.useFakeTimers();
    try {
      const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
      const createBuffer = vi.fn();
      engine.context = { state: 'running', sampleRate: 3000, createBuffer };
      engine.reverbNode = { buffer: null };
      engine.ensureReverbBuffer();
      engine.context = null;
      await vi.runAllTimersAsync();
      expect(createBuffer).not.toHaveBeenCalled();
    } finally { vi.useRealTimers(); }
  });
  it('fetches only successful samples and decodes their bytes', async () => {
    const bytes = new Uint8Array([1, 2, 3]).buffer;
    const decodeAudioData = vi.fn(async value => ({ length: value.byteLength, duration: 1 }));
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      status: 200,
      arrayBuffer: async () => bytes,
    })));
    await expect(fetchPianoAudio('/piano/60.mp3', { decodeAudioData })).resolves.toMatchObject({ length: 3 });
    expect(decodeAudioData).toHaveBeenCalledWith(bytes);
  });

  it('rejects failed fetches and chooses the nearest sample key', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 503 })));
    await expect(fetchPianoAudio('/piano/60.mp3', { decodeAudioData: async () => ({ length: 1, duration: 1 }) }))
      .rejects.toThrow('503');
    expect(nearestPianoKey(62, [60, 66, 72])).toBe(60);
    expect(nearestPianoKey(65, [60, 66, 72])).toBe(66);
  });

  it('resets the pending warm-up after an aborted sample so retry can succeed', async () => {
    const context = { decodeAudioData: async () => ({ length: 1, duration: 1 }) };
    let fail = true;
    vi.stubGlobal('fetch', vi.fn(async () => {
      if (fail) throw new DOMException('aborted', 'AbortError');
      return { ok: true, status: 200, arrayBuffer: async () => new ArrayBuffer(1) };
    }));
    const bank = new PianoBank([48], { 48: '/48.mp3' }, () => context);
    expect(await bank.prepare([48, 48])).toBe(false);
    expect(bank.promise).toBeNull();
    fail = false;
    expect(await bank.prepare([48, 48])).toBe(true);
    expect(bank.status).toBe('ready');
  });

  it('ends ready when a note outside the warm range fails during the warm load', async () => {
    const context = { decodeAudioData: async () => ({ length: 1, duration: 1 }) };
    let releaseWarm;
    const warmGate = new Promise((resolve) => { releaseWarm = resolve; });
    vi.stubGlobal('fetch', vi.fn(async (url) => {
      if (url === '/72.mp3') throw new Error('offline');
      await warmGate;
      return { ok: true, status: 200, arrayBuffer: async () => new ArrayBuffer(1) };
    }));
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const bank = new PianoBank([48, 72], { 48: '/48.mp3', 72: '/72.mp3' }, () => context);
    const warm = bank.prepare([48, 48]);
    expect(await bank.ensure([72])).toBe(false);
    expect(bank.status).toBe('error');
    releaseWarm();
    expect(await warm).toBe(true);
    expect(bank.status).toBe('ready');
    expect(bank.promise).toBe(warm);
    quiet.mockRestore();
  });

  it('resumes a suspended context when the page returns and reports the state', async () => {
    const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
    expect(await engine.resumeOnReturn()).toBeNull();
    const context = { state: 'suspended', resume: vi.fn(async () => { context.state = 'running'; }) };
    engine.context = context;
    expect(await engine.resumeOnReturn()).toBe('running');
    expect(await engine.resumeOnReturn()).toBe('running');
    expect(context.resume).toHaveBeenCalledTimes(1);
  });

  it('reports a context that stays locked, also when resume never settles', async () => {
    const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
    engine.context = { state: 'interrupted', resume: vi.fn(async () => { throw new DOMException('no', 'InvalidStateError'); }) };
    expect(await engine.resumeOnReturn()).toBe('interrupted');
    engine.context = { state: 'suspended', resume: vi.fn(() => new Promise(() => {})) };
    expect(await engine.resumeOnReturn(20)).toBe('suspended');
    engine.context = { state: 'closed', resume: vi.fn() };
    expect(await engine.resumeOnReturn()).toBeNull();
    expect(engine.context.resume).not.toHaveBeenCalled();
  });

  it('caps retained PCM bytes in PianoBank using LRU eviction', async () => {
    const context = {
      decodeAudioData: async (data) => ({ length: data.byteLength, numberOfChannels: 2, duration: 1 }),
    };
    const keys = [36, 48, 60, 72, 84];
    const urls = Object.fromEntries(keys.map(k => [k, `/piano/${k}.mp3`]));
    vi.stubGlobal('fetch', vi.fn(async () => ({
      ok: true,
      status: 200,
      arrayBuffer: async () => new ArrayBuffer(100), // 100 * 2 * 4 = 800 B per buffer
    })));
    const bank = new PianoBank(keys, urls, () => context);
    bank.maxPcmBytes = 2000; // allows at most 2 buffers (1600 B)
    bank.warmRange = [48, 72];
    expect(await bank.ensure(keys)).toBe(true);
    expect(bank.pcmBytes()).toBeLessThanOrEqual(bank.maxPcmBytes);
    expect(bank.buffers.size).toBe(2);
    // warmRange keys (60, 72) should be preferred over out-of-range keys (36, 84) when evicting
    expect(bank.buffers.has(60) || bank.buffers.has(72)).toBe(true);
  });

  it('keeps held recordings through trimming, decodes trimmed ones again and lets go on release', async () => {
    const context = {
      decodeAudioData: async (data) => ({ length: data.byteLength, numberOfChannels: 2, duration: 1 }),
    };
    const keys = [36, 45, 48, 60, 72];
    const urls = Object.fromEntries(keys.map(k => [k, `/piano/${k}.mp3`]));
    const fetchMock = vi.fn(async () => ({ ok: true, status: 200, arrayBuffer: async () => new ArrayBuffer(100) }));
    vi.stubGlobal('fetch', fetchMock);
    try {
      const bank = new PianoBank(keys, urls, () => context);
      bank.maxPcmBytes = 2000; // two 800 B buffers
      bank.warmRange = [48, 72];
      // A bass note outside the warm range is trimmed first.
      expect(await bank.ensure([45, 60, 72])).toBe(true);
      expect(bank.buffers.has(45)).toBe(false);
      // Held: it is decoded again and survives the next trim.
      expect(await bank.hold([44, 46])).toBe(true);
      expect([...bank.heldKeys()]).toEqual([45]);
      expect(bank.buffers.has(45)).toBe(true);
      await bank.decode(48);
      expect(bank.buffers.has(45)).toBe(true);
      expect(bank.pcmBytes()).toBeLessThanOrEqual(bank.maxPcmBytes);
      // Nothing new to fetch when the held recordings are present.
      const calls = fetchMock.mock.calls.length;
      expect(await bank.hold([45])).toBe(true);
      expect(fetchMock.mock.calls.length).toBe(calls);
      bank.release();
      expect(bank.heldKeys().size).toBe(0);
      bank.trimBuffers();
      await bank.decode(36);
      expect(bank.buffers.has(45)).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('reports a held recording that cannot be decoded without failing the bank', async () => {
    const context = { decodeAudioData: async () => ({ length: 10, numberOfChannels: 1, duration: 1 }) };
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 404, arrayBuffer: async () => new ArrayBuffer(0) })));
    vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      const bank = new PianoBank([60], { 60: '/60.mp3' }, () => context);
      expect(await bank.hold([60])).toBe(false);
      expect(bank.status).toBe('idle');
      expect(await new PianoBank([], {}, () => context).hold([60])).toBe(false);
    } finally {
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    }
  });

  it('keeps an existing decode through prepare and preserves the bank after an optional warm-up failure', async () => {
    vi.useFakeTimers();
    const context = { decodeAudioData: async () => ({ length: 10, numberOfChannels: 1, duration: 1 }) };
    const fetchMock = vi.fn(async url => ({ ok: url !== '/72.mp3', status: url === '/72.mp3' ? 404 : 200, arrayBuffer: async () => new ArrayBuffer(10) }));
    vi.stubGlobal('fetch', fetchMock);
    const bank = new PianoBank([60, 72], { 60: '/60.mp3', 72: '/72.mp3' }, () => context);
    try {
      const early = bank.decode(60);
      const ready = bank.prepare([60, 60]);
      expect(await ready).toBe(true);
      expect(bank.buffers.get(60)).toBe(await early);
      await vi.advanceTimersByTimeAsync(500);
      expect(fetchMock.mock.calls.map(([url]) => url)).toEqual(['/60.mp3', '/72.mp3']);
      expect(bank.status).toBe('ready');
      expect(bank.prepare([60, 60])).toBe(ready);
    } finally {
      bank.cancelWarmIdle();
      vi.useRealTimers();
      vi.unstubAllGlobals();
    }
  });

  it('cancels idle warmup cleanly and skips idle warmup when page is hidden', async () => {
    vi.useFakeTimers();
    const originalDoc = globalThis.document;
    vi.stubGlobal('document', { hidden: false, addEventListener: vi.fn() });
    const context = { decodeAudioData: async () => ({ length: 10, numberOfChannels: 1, duration: 1 }) };
    const urls = { 48: '/48.mp3', 60: '/60.mp3' };
    const fetchMock = vi.fn(async () => ({
      ok: true,
      status: 200,
      arrayBuffer: async () => new ArrayBuffer(10),
    }));
    vi.stubGlobal('fetch', fetchMock);
    const bank = new PianoBank([48, 60], urls, () => context);
    bank.ctx = context;
    bank.warmIdle(60);
    bank.cancelWarmIdle();
    await vi.advanceTimersByTimeAsync(500);
    expect(fetchMock).not.toHaveBeenCalled();

    globalThis.document.hidden = true;
    bank.warmIdle(60);
    await vi.advanceTimersByTimeAsync(500);
    expect(fetchMock).not.toHaveBeenCalled();
    vi.useRealTimers();
    vi.stubGlobal('document', originalDoc);
  });

  it('guards noteOn and startDrone when AudioContext is unavailable', () => {
    const originalAudioContext = globalThis.AudioContext;
    const originalWebkitAudioContext = globalThis.webkitAudioContext;
    vi.stubGlobal('AudioContext', undefined);
    vi.stubGlobal('webkitAudioContext', undefined);
    try {
      const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
      expect(() => engine.noteOn(60, 0.8)).not.toThrow();
      expect(() => engine.startDrone(0)).not.toThrow();
      expect(engine.liveVoices.size).toBe(0);
      expect(engine.droneVoices).toEqual([]);
    } finally {
      vi.stubGlobal('AudioContext', originalAudioContext);
      vi.stubGlobal('webkitAudioContext', originalWebkitAudioContext);
    }
  });

  it('updates metronome tempo dynamically when startMetro is called again', () => {
    vi.useFakeTimers();
    try {
      const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
      let now = 1;
      const clicks = [];
      engine.context = {
        state: 'running',
        get currentTime() { return now; },
        resume: vi.fn(async () => {}),
      };
      engine.master = {};
      engine.metroClick = vi.fn((when, accent) => clicks.push({ when, accent }));

      engine.startMetro(60);
      now = 1.05;
      vi.advanceTimersByTime(25);
      expect(clicks).toHaveLength(1);

      engine.startMetro(120);
      now = 1.65;
      vi.advanceTimersByTime(25);

      engine.stopMetro();
      const afterSwitch = clicks.slice(1);
      expect(afterSwitch.length).toBeGreaterThanOrEqual(2);
      expect(afterSwitch[1].when - afterSwitch[0].when).toBeCloseTo(0.5, 5);
    } finally {
      vi.useRealTimers();
    }
  });
});

it('disconnects only the finished voice from the shared LFO and output', () => {
  const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
  const oscillators = [], gains = [];
  const param = () => ({
    value: .4,
    setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(),
    cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn(),
  });
  const node = () => ({ connect: vi.fn(function (target) { return target; }), disconnect: vi.fn() });
  engine.context = {
    currentTime: 0, sampleRate: 48000,
    createOscillator: () => {
      const osc = { ...node(), detune: param(), frequency: param(), start: vi.fn(), stop: vi.fn() };
      oscillators.push(osc);
      return osc;
    },
    createGain: () => {
      const gain = { ...node(), gain: param() };
      gains.push(gain);
      return gain;
    },
    createBiquadFilter: () => ({ ...node(), frequency: param(), Q: param() }),
  };
  engine.master = node();
  engine.lfoGain = node();
  engine.reverbWet = 0;
  engine.tone = 'organ';
  engine.makeVoice(440, 100, 0, .5);
  engine.makeVoice(550, 100, 0, .5);
  oscillators[0].onended();
  expect(engine.lfoGain.disconnect).toHaveBeenCalledExactlyOnceWith(oscillators[0].detune);
  expect(gains[0].disconnect).not.toHaveBeenCalled();
  oscillators.slice(1, 3).forEach(osc => osc.onended());
  expect(gains[0].disconnect).toHaveBeenCalledOnce();
  expect(gains[1].disconnect).not.toHaveBeenCalled();
  expect(engine.lfoGain.disconnect.mock.calls).toEqual(oscillators.slice(0, 3).map(osc => [osc.detune]));
});

it('releases finished voice nodes even if LFO detune disconnect throws, and cleans up piano-synth and click nodes', () => {
  const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
  const oscillators = [], sources = [], gains = [], filters = [];
  const param = () => ({
    value: .4,
    setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn(),
    cancelScheduledValues: vi.fn(), setTargetAtTime: vi.fn(), cancelAndHoldAtTime: vi.fn(),
  });
  const node = () => ({ connect: vi.fn(function (target) { return target; }), disconnect: vi.fn() });
  engine.context = {
    currentTime: 0, sampleRate: 48000,
    createOscillator: () => {
      const osc = { ...node(), detune: param(), frequency: param(), start: vi.fn(), stop: vi.fn() };
      oscillators.push(osc);
      return osc;
    },
    createBuffer: (_ch, len) => ({ getChannelData: () => new Float32Array(len) }),
    createBufferSource: () => {
      const src = { ...node(), buffer: null, detune: param(), start: vi.fn(), stop: vi.fn() };
      sources.push(src);
      return src;
    },
    createGain: () => {
      const gain = { ...node(), gain: param() };
      gains.push(gain);
      return gain;
    },
    createBiquadFilter: () => {
      const filter = { ...node(), frequency: param(), Q: param() };
      filters.push(filter);
      return filter;
    },
  };
  engine.master = node();
  engine.lfoGain = {
    connect: vi.fn(),
    disconnect: vi.fn(() => { throw new DOMException('Not connected', 'InvalidAccessError'); }),
  };
  engine.reverbWet = 0;
  engine.tone = 'organ';
  engine.makeVoice(440, 100, 0, .5);
  oscillators.splice(0, 3).forEach(osc => expect(() => osc.onended()).not.toThrow());
  expect(gains.shift().disconnect).toHaveBeenCalledOnce();
  expect(filters.shift().disconnect).toHaveBeenCalledOnce();

  engine.tone = 'piano-synth';
  engine.makeVoice(440, 100, 0, .5);
  const pianoOscs = oscillators.splice(0);
  const pianoGains = gains.splice(0);
  const pianoFilters = filters.splice(0);
  const pianoSources = sources.splice(0);
  expect(pianoOscs.length).toBeGreaterThan(0);
  pianoOscs.forEach(osc => osc.onended());
  pianoSources.forEach(src => src.onended());
  pianoOscs.forEach(osc => expect(osc.disconnect).toHaveBeenCalledOnce());
  pianoSources.forEach(src => expect(src.disconnect).toHaveBeenCalledOnce());
  pianoGains.forEach(gain => expect(gain.disconnect).toHaveBeenCalledOnce());
  pianoFilters.forEach(filter => expect(filter.disconnect).toHaveBeenCalledOnce());

  const tracked = new Set();
  const click = engine.scheduleClick(0, true, tracked);
  expect(tracked.has(click)).toBe(true);
  const [clickOsc] = oscillators.splice(0);
  const [clickGain] = gains.splice(0);
  clickOsc.onended();
  expect(tracked.size).toBe(0);
  expect(clickOsc.disconnect).toHaveBeenCalledOnce();
  expect(clickGain.disconnect).toHaveBeenCalledOnce();

  engine.scheduleClick(0, false);
  const [untrackedOsc] = oscillators.splice(0);
  const [untrackedGain] = gains.splice(0);
  untrackedOsc.onended();
  expect(untrackedOsc.disconnect).toHaveBeenCalledOnce();
  expect(untrackedGain.disconnect).toHaveBeenCalledOnce();
});

it('shapes sampled piano filter, attack, register release, stereo pan, and cleanup', () => {
  const engine = new AudioEngine({ pianoKeys: [48, 60, 84], pianoUrls: {}, warmRange: [48, 84] });
  const sources = [], gains = [], filters = [], panners = [];
  const param = (initial = 0) => ({
    value: initial,
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    cancelScheduledValues: vi.fn(),
    setTargetAtTime: vi.fn(),
  });
  const node = () => ({ connect: vi.fn(function (target) { return target; }), disconnect: vi.fn() });
  engine.context = {
    currentTime: 0,
    sampleRate: 48000,
    state: 'running',
    createBufferSource: () => {
      const src = { ...node(), buffer: null, playbackRate: param(1), detune: param(0), start: vi.fn(), stop: vi.fn() };
      sources.push(src);
      return src;
    },
    createGain: () => {
      const gain = { ...node(), gain: param(0) };
      gains.push(gain);
      return gain;
    },
    createBiquadFilter: () => {
      const filter = { ...node(), type: '', frequency: param(0), Q: param(0) };
      filters.push(filter);
      return filter;
    },
    createStereoPanner: () => {
      const panner = { ...node(), pan: param(0) };
      panners.push(panner);
      return panner;
    },
  };
  engine.master = node();
  engine.lfoGain = node();
  engine.reverbWet = 0;

  const sampleBuffer = { length: 48000, numberOfChannels: 2, duration: 1.5 };
  engine.pianoBank.ctx = engine.context;
  for (const key of [48, 60, 84]) engine.pianoBank.buffers.set(key, sampleBuffer);

  // 1. Soft warm note vs loud accented note
  engine.sampledPianoVoice(261.63, 36, 0.1, 1.0, { warm: true });
  engine.sampledPianoVoice(261.63, 118, 0.1, 1.0, { accent: true });
  const softCut = filters[0].frequency.setValueAtTime.mock.calls[0][0];
  const loudCut = filters[1].frequency.setValueAtTime.mock.calls[0][0];
  expect(softCut).toBeLessThan(loudCut);
  expect(filters[0].frequency.exponentialRampToValueAtTime).toHaveBeenCalled();

  const softAttackEnd = gains[0].gain.linearRampToValueAtTime.mock.calls[0][1];
  const loudAttackEnd = gains[1].gain.linearRampToValueAtTime.mock.calls[0][1];
  expect(softAttackEnd).toBeGreaterThan(loudAttackEnd);

  // 2. Register-aware release: bass (C3=48) and undamped high treble (C6=84) release slower than C4=60
  engine.sampledPianoVoice(261.63, 90, 0.1, 0.5); // MIDI 60 (release 0.17)
  engine.sampledPianoVoice(130.81, 90, 0.1, 0.5); // MIDI 48 (release 0.23)
  engine.sampledPianoVoice(1046.50, 90, 0.1, 0.5); // MIDI 84 (release 0.62)
  const midReleaseStop = sources[2].stop.mock.calls[0][0];
  const bassReleaseStop = sources[3].stop.mock.calls[0][0];
  const trebleReleaseStop = sources[4].stop.mock.calls[0][0];
  expect(bassReleaseStop).toBeGreaterThan(midReleaseStop);
  expect(trebleReleaseStop).toBeGreaterThan(bassReleaseStop);

  // 3. Stereo pan left on bass, right on treble, and cleanup disconnects panner
  expect(panners[3].pan.value).toBeLessThan(0);
  expect(panners[4].pan.value).toBeGreaterThan(0);
  sources[3].onended();
  expect(gains[3].disconnect).toHaveBeenCalledOnce();
  expect(filters[3].disconnect).toHaveBeenCalledOnce();
  expect(panners[3].disconnect).toHaveBeenCalledOnce();
});

it('builds reverb buffer with silent pre-delay and decaying stereo tail', async () => {
  vi.useFakeTimers();
  try {
    const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
    const channels = [new Float32Array(5700), new Float32Array(5700)];
    const buffer = { getChannelData: i => channels[i] };
    engine.context = { state: 'running', sampleRate: 3000, createBuffer: vi.fn(() => buffer) };
    engine.reverbNode = { buffer: null };
    engine.ensureReverbBuffer();
    await vi.runAllTimersAsync();
    const preDelay = Math.floor(3000 * 0.014);
    expect(channels[0].slice(0, preDelay).every(v => v === 0)).toBe(true);
    expect(channels[0].slice(preDelay, 400).some(v => v !== 0)).toBe(true);
    expect(channels[1].slice(preDelay, 400).some(v => v !== 0)).toBe(true);
  } finally {
    vi.useRealTimers();
  }
});

it('caps active synth and sampled voices by stealing the oldest voice', () => {
  const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
  engine.context = { state: 'running', currentTime: 10, resume: vi.fn(async () => {}) };
  engine.master = {};

  engine.tone = 'soft';
  const stoppedSynth = [];
  engine.makeVoice = (freq) => {
    const voice = { stop: vi.fn(() => { voice.released = true; stoppedSynth.push(freq); }), setBend: vi.fn(), voiceKind: 'synth', released: false };
    return voice;
  };
  for (let m = 40; m < 65; m += 1) engine.noteOn(m, 90);
  expect(engine.liveVoices.size).toBe(engine.maxSynthVoices);
  expect(engine.liveVoices.has(40)).toBe(false);
  expect(engine.liveVoices.has(64)).toBe(true);
  expect(stoppedSynth).toHaveLength(5);

  engine.liveVoices.clear();
  engine.tone = 'piano';
  const stoppedSampled = [];
  engine.sampledPianoVoice = (freq) => {
    const voice = { stop: vi.fn(() => { voice.released = true; stoppedSampled.push(freq); }), setBend: vi.fn(), voiceKind: 'sampled', released: false };
    return voice;
  };
  for (let i = 0; i < 52; i += 1) engine.preview(30 + i, 10 + i * 0.01, 2);
  expect(engine.previewVoices.length).toBeLessThanOrEqual(engine.maxSampledVoices);
  expect(stoppedSampled).toHaveLength(4);
  expect(engine.availableSampledVoices(10)).toBe(0);
  expect(engine.availableSampledVoices(13)).toBe(engine.maxSampledVoices);
  expect(stoppedSampled).toHaveLength(4);
});

it('anchors beat 0 of startMetro to explicit startAt time', () => {
  vi.useFakeTimers();
  try {
    const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
    let now = 5;
    const clicks = [];
    engine.context = { state: 'running', get currentTime() { return now; }, resume: vi.fn(async () => {}) };
    engine.master = {};
    engine.metroClick = vi.fn((when, accent) => clicks.push({ when, accent }));

    engine.startMetro(120, 5.25);
    now = 5.2;
    vi.advanceTimersByTime(25);
    expect(clicks).toHaveLength(1);
    expect(clicks[0]).toEqual({ when: 5.25, accent: true });
    engine.stopMetro();
  } finally {
    vi.useRealTimers();
  }
});

it('resets graph-dependent state after AudioContext closes, bypasses reverb when wet=0, and mutes stopped future notes', () => {
  const param = (v = 0) => ({
    value: v,
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
    cancelScheduledValues: vi.fn(),
    setTargetAtTime: vi.fn(),
  });
  const contexts = [];
  const originalCtor = globalThis.AudioContext;
  globalThis.AudioContext = class MockAudioContext {
    constructor() {
      this.state = 'running';
      this.currentTime = 1;
      this.sampleRate = 48000;
      this.destination = {};
      this.connections = [];
      this.resume = vi.fn(async () => {});
      this.addEventListener = vi.fn();
      const mkNode = extra => ({
        ...extra,
        connect: vi.fn(target => { this.connections.push(target); return target; }),
        disconnect: vi.fn(),
      });
      this.createGain = () => mkNode({ gain: param(1) });
      this.createBiquadFilter = () => mkNode({ type: '', frequency: param(1000), Q: param(0.5) });
      this.createDynamicsCompressor = () => mkNode({ threshold: param(), knee: param(), ratio: param(), attack: param(), release: param() });
      this.createConvolver = () => mkNode({ buffer: null });
      this.createOscillator = () => mkNode({ frequency: param(), detune: param(), start: vi.fn(), stop: vi.fn() });
      this.createBuffer = (_ch, len) => ({ duration: len / 48000, getChannelData: () => new Float32Array(len) });
      this.createBufferSource = () => mkNode({ buffer: null, playbackRate: param(1), detune: param(0), start: vi.fn(), stop: vi.fn() });
      contexts.push(this);
    }
  };
  try {
    const engine = new AudioEngine({ pianoKeys: [60], pianoUrls: {}, warmRange: [60, 60] });
    engine.reverbWet = 0;
    const ctx1 = engine.ensureAudio();
    expect(engine.masterFilter.connect).toHaveBeenCalledTimes(1); // Only compressor, not reverbNode
    engine.setReverbWet(0.2);
    expect(engine.masterFilter.connect).toHaveBeenCalledWith(engine.reverbNode);
    engine.setReverbWet(0);
    expect(engine.masterFilter.disconnect).toHaveBeenCalledWith(engine.reverbNode);

    const futureVoice = engine.sampledPianoVoice(440, 100, 10, 1);
    const fakeBuffer = { duration: 1 };
    engine.pianoBank.buffers.set(60, fakeBuffer);
    const future2 = engine.sampledPianoVoice(440, 100, 10, 1);
    future2.stop(1); // releaseAt <= startAt (10)
    futureVoice.stop(1);

    ctx1.state = 'closed';
    engine.liveVoices.set(60, futureVoice);
    engine.previewVoices.push(futureVoice);
    engine.droneVoices.push(futureVoice);
    const ctx2 = engine.ensureAudio();
    expect(ctx2).not.toBe(ctx1);
    expect(engine.liveVoices.size).toBe(0);
    expect(engine.previewVoices).toEqual([]);
    expect(engine.droneVoices).toEqual([]);
  } finally {
    globalThis.AudioContext = originalCtor;
  }
});

it('applies a mod wheel moved before the sound starts, and again to a new audio context', () => {
  const param = value => ({ value, setTargetAtTime: vi.fn() });
  const oscillators = [];
  vi.stubGlobal('AudioContext', class {
    constructor() {
      const node = extra => ({ ...extra, connect: vi.fn(target => target), disconnect: vi.fn() });
      Object.assign(this, { state: 'running', currentTime: 0, sampleRate: 48000, destination: {} });
      this.resume = async () => {};
      this.addEventListener = vi.fn();
      this.createGain = () => node({ gain: param(1) });
      this.createConvolver = () => node({ buffer: null });
      this.createBiquadFilter = () => node({ frequency: param(0), Q: param(0) });
      this.createDynamicsCompressor = () => node({ threshold: param(0), knee: param(0), ratio: param(0), attack: param(0), release: param(0) });
      this.createOscillator = () => { const o = node({ frequency: param(0), start: vi.fn() }); oscillators.push(o); return o; };
    }
  });
  try {
    const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
    engine.reverbWet = 0;
    engine.setModulation(20);
    const first = engine.ensureAudio();
    expect(engine.lfoGain.gain.setTargetAtTime).toHaveBeenLastCalledWith(20, 0, expect.any(Number));
    expect(oscillators[0].start).toHaveBeenCalledTimes(1);

    first.state = 'closed';
    engine.ensureAudio();
    expect(engine.lfoGain.gain.setTargetAtTime).toHaveBeenLastCalledWith(20, 0, expect.any(Number));
    expect(oscillators[1].start).toHaveBeenCalledTimes(1);

    engine.setModulation(0);
    engine.context.state = 'closed';
    engine.ensureAudio();
    expect(oscillators[2].start).not.toHaveBeenCalled();   // a wheel at rest needs no vibrato
  } finally {
    vi.unstubAllGlobals();
  }
});

it('stops counting a held sampled voice once its recording has finished', () => {
  const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
  const sources = [];
  const param = () => ({ value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
  const node = () => ({ connect: vi.fn(target => target), disconnect: vi.fn() });
  engine.context = {
    state: 'running', currentTime: 10, sampleRate: 48000, resume: vi.fn(async () => {}),
    createBufferSource: () => {
      const source = { ...node(), playbackRate: param(), detune: param(), start: vi.fn(), stop: vi.fn() };
      sources.push(source);
      return source;
    },
    createGain: () => ({ ...node(), gain: param() }),
    createBiquadFilter: () => ({ ...node(), frequency: param(), Q: param() }),
  };
  engine.master = node();
  engine.reverbWet = 0;
  engine.tone = 'piano';
  engine.pianoBank.touch = () => ({ duration: 2 });
  for (let midi = 40; midi < 87; midi += 1) engine.noteOn(midi, 90);
  expect(engine.availableSampledVoices(10)).toBe(engine.maxSampledVoices - 47);
  sources.forEach(source => source.onended());
  expect(engine.availableSampledVoices(10)).toBe(engine.maxSampledVoices);
});

describe('polyphony cap for notes scheduled ahead', () => {
  function pianoEngine() {
    const engine = new AudioEngine({ pianoKeys: [], pianoUrls: {}, warmRange: [60, 60] });
    const context = { state: 'running', currentTime: 0, resume: vi.fn(async () => {}) };
    engine.context = context;
    engine.master = {};
    engine.tone = 'piano';
    const voices = [];
    engine.sampledPianoVoice = () => {
      const voice = { stoppedAt: null, voiceKind: 'sampled', released: false, setBend: vi.fn() };
      voice.stop = vi.fn(at => { voice.released = true; voice.stoppedAt = at ?? context.currentTime; });
      voices.push(voice);
      return voice;
    };
    return { engine, context, voices };
  }

  it('keeps every note of an accompaniment loop that is longer than the cap', () => {
    const { engine, voices } = pianoEngine();
    const blues = ACCOMP_PROGS.findIndex(progression => progression.name === '12-bar blues');
    const { events } = buildAccompEvents(blues, 0, 'boomchick');
    expect(events.length).toBeGreaterThan(engine.maxSampledVoices);
    const beat = 60 / 90;
    for (const event of events) engine.preview(event.midi, 0.1 + event.beat * beat, event.durB * beat * 0.95);
    expect(voices.filter(voice => voice.stoppedAt !== null)).toEqual([]);
  });

  it('makes room among the notes still sounding when a new one starts, at that moment', () => {
    const { engine, voices } = pianoEngine();
    for (let i = 0; i < engine.maxSampledVoices; i += 1) engine.preview(40 + (i % 40), 10, 2);
    engine.preview(72, 11, 1);
    expect(voices.filter(voice => voice.stoppedAt !== null)).toEqual([voices[0]]);
    expect(voices[0].stoppedAt).toBe(11);
    // Stopping the demo before then silences the cut note at once.
    engine.stopPreviews();
    expect(voices[0].stoppedAt).toBe(0);
  });

  it('does not take a note scheduled for later when a key is pressed now', () => {
    const { engine, voices } = pianoEngine();
    for (let i = 0; i < engine.maxSampledVoices; i += 1) engine.preview(40 + (i % 40), 10 + i, 0.5);
    engine.noteOn(60, 90);
    expect(voices.filter(voice => voice.stoppedAt !== null)).toEqual([]);
    expect(engine.liveVoices.has(60)).toBe(true);
  });
});

describe('a scheduled note whose recording is still loading', () => {
  function coldEngine({ buffers = [] } = {}) {
    const engine = new AudioEngine({ pianoKeys: [60], pianoUrls: {}, warmRange: [60, 60] });
    const context = { state: 'running', currentTime: 0, sampleRate: 48000, resume: vi.fn(async () => {}) };
    const sources = [];
    const param = () => ({ value: 0, setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() });
    const node = () => ({ connect: vi.fn(target => target), disconnect: vi.fn() });
    context.createBufferSource = () => {
      const source = { ...node(), playbackRate: param(), detune: param(), start: vi.fn(), stop: vi.fn() };
      sources.push(source);
      return source;
    };
    context.createGain = () => ({ ...node(), gain: param() });
    context.createBiquadFilter = () => ({ ...node(), frequency: param(), Q: param() });
    engine.context = context;
    engine.master = node();
    engine.reverbWet = 0;
    for (const key of buffers) engine.pianoBank.buffers.set(key, { duration: 3 });
    const synths = [];
    let arrive;
    const hooks = {
      decode: () => new Promise(resolve => { arrive = resolve; }),
      fallbackVoice: (frequency, velocity, when, duration) => { synths.push({ when, duration }); return { stop: vi.fn(), setBend: vi.fn() }; },
    };
    const advance = async seconds => { context.currentTime += seconds; await vi.advanceTimersByTimeAsync(seconds * 1000); };
    const play = (when, duration) => engine.sampledPianoVoice(261.63, 90, when, duration, {}, hooks);
    return { sources, synths, advance, play, arrive: async buffer => { arrive(buffer); await vi.advanceTimersByTimeAsync(0); } };
  }

  it('plays the recording alone when it arrives before the note starts', async () => {
    vi.useFakeTimers();
    try {
      const cold = coldEngine();
      cold.play(1, 0.5);
      await cold.arrive({ duration: 3 });
      await cold.advance(2);
      expect(cold.sources).toHaveLength(1);
      expect(cold.synths).toEqual([]);
    } finally { vi.useRealTimers(); }
  });

  it('sounds on the synth for the time left, and ignores the recording that comes after', async () => {
    vi.useFakeTimers();
    try {
      const cold = coldEngine();
      cold.play(0.2, 0.6);
      await cold.advance(0.35);
      expect(cold.synths).toHaveLength(1);
      expect(cold.synths[0].when).toBeCloseTo(0.35);
      expect(cold.synths[0].duration).toBeCloseTo(0.45);
      await cold.arrive({ duration: 3 });
      expect(cold.sources).toHaveLength(0);
    } finally { vi.useRealTimers(); }
  });

  it('uses a decoded recording within an octave before the synth', async () => {
    vi.useFakeTimers();
    try {
      const cold = coldEngine({ buffers: [64] });
      cold.play(0.1, 1);
      await cold.advance(0.25);
      expect(cold.sources).toHaveLength(1);
      expect(cold.synths).toEqual([]);
    } finally { vi.useRealTimers(); }
  });

  it('stays silent once it has been stopped', async () => {
    vi.useFakeTimers();
    try {
      const cold = coldEngine();
      cold.play(0.1, 1).stop();
      await cold.advance(1.5);
      expect(cold.synths).toEqual([]);
      expect(cold.sources).toHaveLength(0);
    } finally { vi.useRealTimers(); }
  });
});

import { afterEach, describe, expect, it, vi } from 'vitest';
import { createTestSurfaceRegistry } from '../../src/domain/views.ts';

describe('voice feature slice', () => {
  it('imports all voice modules in Node with zero DOM or window side effects', async () => {
    const [voiceMod, micMod, trxMod, singMod] = await Promise.all([
      import('../../src/features/voice/index.ts'),
      import('../../src/features/voice/voice-mic.ts'),
      import('../../src/features/voice/voice-transcribe.ts'),
      import('../../src/features/voice/voice-sing.ts'),
    ]);
    expect(typeof voiceMod.createVoiceFeature).toBe('function');
    expect(typeof micMod.micOpen).toBe('function');
    expect(trxMod.trxFreqToMidi(440)).toBe(69);
    expect(trxMod.trxDurLabel(1)).toBe('1/4');
    expect(trxMod.trxDurLabel(1.5)).toBe('1/4.');
    expect(singMod.ssNeed(2, 0)).toBe(2);
    expect(singMod.ssNeed(11, 0)).toBe(-1);

    const out = [];
    trxMod.trxPushVar(out, 480);
    expect(out).toEqual([0x83, 0x60]);
  });

  it('registers Voice/Transcribe/Sight-Singing test hooks and respects aborted enter signals', async () => {
    const { createVoiceFeature } = await import('../../src/features/voice/index.ts');
    const host = {
      i18n: {
        t: (k) => k,
        lang: () => 'en',
        spell: () => 'C',
        notation: () => 'letter',
        loadLearn: async () => {},
        chordDisp: () => 'Major',
        scaleDisp: (n) => n,
        invName: () => '',
        intervalLabel: () => 'Major 3rd',
        noteName: () => 'C4',
        pcName: () => 'C',
        slashLabel: () => 'C',
        formatChord: (r, s) => r + s,
        fillRoots: vi.fn(),
      },
      audio: {
        ensure: vi.fn(() => null),
        context: vi.fn(() => null),
        requireContext: vi.fn(() => { throw new Error('no audio'); }),
        timedReady: vi.fn(async () => false),
        scheduleClick: vi.fn(),
        stopPhraseClicks: vi.fn(),
        noteOn: vi.fn(),
        noteOff: vi.fn(),
        previewNote: vi.fn(),
        playInterval: vi.fn(),
        playChordMidis: vi.fn(),
        playScaleNotes: vi.fn(),
        stopPreviews: vi.fn(),
      },
      metro: {
        getBpm: () => 80,
        isRunning: () => false,
        start: vi.fn(),
        stop: vi.fn(),
        click: vi.fn(),
        startDrone: vi.fn(),
        stopDrone: vi.fn(),
      },
      input: {
        subscribe: vi.fn(() => () => {}),
        heldMidis: () => [],
        heldPcs: () => [],
        isMidiLive: () => false,
        releaseLiveInput: vi.fn(),
        releaseFocusInput: vi.fn(),
      },
      dock: {
        sync: vi.fn(),
        setOpen: vi.fn(),
        isShown: () => false,
        clear: vi.fn(),
        mark: vi.fn(),
        clearKeyIfState: vi.fn(),
        setDegrees: vi.fn(),
        ensureVisible: vi.fn(),
        fixedBottomTop: () => 800,
        onReflow: vi.fn(() => () => {}),
      },
      nav: {
        show: vi.fn(),
        activeView: () => 'today',
        isPendingSaveProtected: () => false,
        setPendingSave: vi.fn(),
      },
      overlays: {
        pushModal: vi.fn(),
        popModal: vi.fn(),
        openCount: () => 0,
        focusView: vi.fn(),
      },
      store: {
        data: () => ({ singCleared: {} }),
        saveNow: vi.fn(),
        saveSoon: vi.fn(),
        flushSaveSoon: vi.fn(),
        uiPrefs: () => ({ get: vi.fn(), set: vi.fn() }),
      },
      previews: {
        registerStopper: vi.fn(() => () => {}),
        registerSequenceHandler: vi.fn(() => () => {}),
        stopAll: vi.fn(),
      },
      wake: { ping: vi.fn(), sync: vi.fn() },
      coach: { setContext: vi.fn(), refresh: vi.fn() },
      reduceMotion: () => false,
      testSurface: null,
    };

    const feature = createVoiceFeature(host);
    const target = {};
    feature.registerTestSurface?.(createTestSurfaceRegistry(target));

    expect(target.SS_LEVELS.length).toBe(7);
    expect(target.voice).toEqual({ act: 'sing' });
    expect(target.sing.active).toBe(false);
    expect(target.trx.on).toBe(false);
    expect(typeof target.renderVoice).toBe('function');
    expect(typeof target.trxRender).toBe('function');
    expect(typeof target.ssCurNote).toBe('function');
    expect(feature.isBusy?.()).toBe(false);

    const aborted = new AbortController();
    aborted.abort();
    expect(() => feature.enter({ voiceAct: 'hum' }, aborted.signal)).not.toThrow();
    expect(target.voice.act).toBe('sing');
  });
});

describe('hum to notes timing', () => {
  it('ends a hummed note at its last voiced frame, not after the silence wait', async () => {
    const { createTranscribeController } = await import('../../src/features/voice/voice-transcribe.ts');
    const el = { textContent: '' };
    vi.stubGlobal('document', { getElementById: () => el });
    vi.stubGlobal('requestAnimationFrame', () => 0);
    const ctx = { currentTime: 1.43, sampleRate: 44100 };
    const host = { audio: { context: () => ctx }, i18n: { t: (k) => k } };
    const trx = createTranscribeController(host, () => true);
    Object.assign(trx.state, {
      on: true, analyser: { getFloatTimeDomainData: (b) => b.fill(0) }, buf: new Float32Array(2048),
      curMidi: 60, curStart: 1.0, lastVoice: 1.3, lastPitchTs: 0, stream: null,
    });
    trx.loop(100);
    expect(trx.state.notes).toHaveLength(1);
    expect(trx.state.notes[0].dur).toBeCloseTo(0.3, 5);
    vi.unstubAllGlobals();
  });
});

describe('microphone startup', () => {
  afterEach(() => vi.unstubAllGlobals());

  function suspendedMicrophone(timedReady) {
    const track = { readyState: 'live', stop() { this.readyState = 'ended'; } };
    const stream = { getTracks: () => [track], getAudioTracks: () => [track] };
    vi.stubGlobal('navigator', { mediaDevices: { getUserMedia: async () => stream } });
    const context = {
      state: 'suspended',
      sampleRate: 44100,
      resume: async () => { throw new Error('Audio is unavailable'); },
      createMediaStreamSource: () => ({ connect() {} }),
      createAnalyser: () => ({ fftSize: 2048 }),
    };
    const host = { audio: { ensure: () => context, requireContext: () => context, timedReady } };
    return { host, track };
  }

  it('releases the microphone when audio remains suspended', async () => {
    const { micOpen } = await import('../../src/features/voice/voice-mic.ts');
    const { host, track } = suspendedMicrophone(async () => false);

    expect(await micOpen(host, () => true)).toBe('fail');
    expect(track.readyState).toBe('ended');
  });

  it('releases a microphone canceled while audio resumes', async () => {
    const { micOpen } = await import('../../src/features/voice/voice-mic.ts');
    const started = Promise.withResolvers();
    const ready = Promise.withResolvers();
    const { host, track } = suspendedMicrophone(() => {
      started.resolve();
      return ready.promise;
    });
    let wanted = true;
    const opening = micOpen(host, () => wanted);
    await Promise.race([started.promise, opening]);
    wanted = false;
    ready.resolve(true);

    expect(await opening).toBe('stale');
    expect(track.readyState).toBe('ended');
  });

  it('refuses a microphone that stopped while waiting for audio', async () => {
    const { micOpen } = await import('../../src/features/voice/voice-mic.ts');
    const { host, track } = suspendedMicrophone(async () => {
      track.stop();
      return true;
    });

    expect(await micOpen(host, () => true)).toBe('fail');
  });
});

describe('live pitch readout', () => {
  it('shows the same pitch again after a silence', async () => {
    const { livePitch } = await import('../../src/features/voice/voice-mic.ts');
    const classes = new Set();
    const el = {
      textContent: '—', dataset: {},
      classList: { contains: c => classes.has(c), add: c => classes.add(c) },
      set innerHTML(value) { this.textContent = value; },
    };
    const host = { i18n: { noteName: midi => 'note ' + midi } };
    livePitch(host, el, 60);
    expect(el.textContent).toBe('note 60');
    el.textContent = '—'; // a breath
    livePitch(host, el, 60);
    expect(el.textContent).toBe('note 60');
  });
});

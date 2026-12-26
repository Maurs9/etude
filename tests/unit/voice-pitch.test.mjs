import { describe, expect, it } from 'vitest';
import { detectVoicePitch } from '../../src/domain/voice-pitch.ts';

function sineWave(freq, sampleRate, length, amplitude = 0.4, dcOffset = 0) {
  const out = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    out[i] = dcOffset + amplitude * Math.sin((2 * Math.PI * freq * i) / sampleRate);
  }
  return out;
}

function harmonicVoiceWave(freq, sampleRate, length) {
  const out = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const t = (2 * Math.PI * freq * i) / sampleRate;
    // Strong 2nd and 3rd harmonics typical of vocal formants must not trigger an octave-up error.
    out[i] = 0.35 * Math.sin(t) + 0.45 * Math.sin(2 * t + 0.3) + 0.25 * Math.sin(3 * t + 0.7);
  }
  return out;
}

describe('YIN voice pitch detector', () => {
  it('detects pure frequencies cleanly across 44.1 kHz, 48 kHz, and 96 kHz sample rates', () => {
    expect(detectVoicePitch(sineWave(82.41, 44100, 4096), 44100)).toBeCloseTo(82.41, 0);
    expect(detectVoicePitch(sineWave(220, 48000, 4096), 48000)).toBeCloseTo(220, 0);
    expect(detectVoicePitch(sineWave(440, 48000, 4096), 48000)).toBeCloseTo(440, 0);
    expect(detectVoicePitch(sineWave(880, 96000, 4096), 96000)).toBeCloseTo(880, 0);
  });

  it('tracks harmonic-rich vocal waves at the true fundamental without jumping an octave', () => {
    for (const freq of [110, 196, 261.63, 392]) {
      const detected = detectVoicePitch(harmonicVoiceWave(freq, 48000, 4096), 48000);
      expect(Math.abs(detected - freq)).toBeLessThan(freq * 0.02);
    }
  });

  it('ignores DC offset and rejects silence and breath noise', () => {
    const dcSilence = new Float32Array(4096).fill(0.35);
    expect(detectVoicePitch(dcSilence, 48000)).toBe(-1);

    const waveWithDc = sineWave(220, 48000, 4096, 0.25, 0.4);
    expect(detectVoicePitch(waveWithDc, 48000)).toBeCloseTo(220, 0);

    let seed = 1337;
    const noise = new Float32Array(4096);
    for (let i = 0; i < noise.length; i++) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      noise[i] = ((seed / 0xffffffff) * 2 - 1) * 0.15;
    }
    expect(detectVoicePitch(noise, 48000)).toBe(-1);
  });
});

// The detector computes the YIN difference with an FFT. This is the same YIN written out lag by lag, as the
// detector did before, so every sample rate the change touches is checked against the direct definition.
function directYin(samples, sampleRate) {
  const minLag = Math.max(2, Math.floor(sampleRate / 1300));
  const maxLag = Math.min(Math.floor(samples.length / 2) - 1, Math.ceil(sampleRate / 70));
  const windowLength = Math.min(samples.length - maxLag - 2, Math.max(512, maxLag));
  samples = samples.slice(-(maxLag + windowLength + 2)); // the newest sound in the buffer
  let mean = 0;
  for (const v of samples) mean += v;
  mean /= samples.length;
  let energy = 0;
  for (const v of samples) energy += (v - mean) ** 2;
  if (Math.sqrt(energy / samples.length) < 0.012) return -1;
  const yin = new Float64Array(maxLag + 2);
  yin[0] = 1;
  let runningSum = 0;
  for (let lag = 1; lag <= maxLag + 1; lag++) {
    let diff = 0;
    for (let i = 0; i < windowLength; i++) diff += (samples[i] - samples[i + lag]) ** 2;
    runningSum += diff;
    yin[lag] = runningSum > 0 ? (diff * lag) / runningSum : 1;
  }
  let tau = -1;
  for (let lag = minLag; lag <= maxLag; lag++) {
    if (yin[lag] < 0.15) {
      tau = lag;
      while (tau < maxLag && yin[tau + 1] < yin[tau]) tau++;
      break;
    }
  }
  if (tau < 0) {
    tau = minLag;
    for (let lag = minLag + 1; lag <= maxLag; lag++) if (yin[lag] < yin[tau]) tau = lag;
    if (yin[tau] >= 0.22) return -1;
  }
  const prev = yin[tau - 1], curr = yin[tau], next = yin[tau + 1];
  const curvature = prev + next - 2 * curr;
  const shift = curvature > 0 ? Math.max(-0.5, Math.min(0.5, (prev - next) / (2 * curvature))) : 0;
  const frequency = sampleRate / (tau + shift);
  return frequency > 70 && frequency < 1300 ? frequency : -1;
}

function mulberry32(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fundamental plus second and third harmonics, as the 2026-12 Voice profile used.
function profileTone(freq, sampleRate, length, amplitude = 0.3) {
  const out = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const t = (2 * Math.PI * freq * i) / sampleRate;
    out[i] = amplitude * (Math.sin(t) + 0.5 * Math.sin(2 * t) + 0.25 * Math.sin(3 * t));
  }
  return out;
}

const CAPTURE_SIZES = [[32000, 2048], [44100, 4096], [48000, 4096], [96000, 8192]];

describe('YIN voice pitch detector at each capture sample rate', () => {
  it.each(CAPTURE_SIZES)('finds low, high, and soft tones at %i Hz with a %i-sample buffer', (sampleRate, size) => {
    for (const freq of [82.41, 110, 261.63, 659.26, 1046.5]) {
      expect(Math.abs(detectVoicePitch(profileTone(freq, sampleRate, size), sampleRate) - freq)).toBeLessThan(freq * 0.01);
      // Soft singing just above the silence gate.
      expect(Math.abs(detectVoicePitch(profileTone(freq, sampleRate, size, 0.02), sampleRate) - freq)).toBeLessThan(freq * 0.01);
    }
    for (const freq of [110, 196, 392]) {
      expect(Math.abs(detectVoicePitch(harmonicVoiceWave(freq, sampleRate, size), sampleRate) - freq)).toBeLessThan(freq * 0.02);
    }
  });

  it.each(CAPTURE_SIZES)('rejects silence, offset silence, and noise at %i Hz with a %i-sample buffer', (sampleRate, size) => {
    expect(detectVoicePitch(new Float32Array(size), sampleRate)).toBe(-1);
    expect(detectVoicePitch(new Float32Array(size).fill(-0.4), sampleRate)).toBe(-1);
    const rnd = mulberry32(20261205);
    const noise = new Float32Array(size).map(() => rnd() * 0.6 - 0.3);
    expect(detectVoicePitch(noise, sampleRate)).toBe(-1);
  });

  it.each([...CAPTURE_SIZES, [22050, 1024], [44100, 2048], [88200, 8192], [96000, 4096]])(
    'matches the lag-by-lag YIN definition at %i Hz with a %i-sample buffer',
    (sampleRate, size) => {
      const rnd = mulberry32(sampleRate + size);
      for (let trial = 0; trial < 40; trial++) {
        const freq = 60 * Math.pow(1400 / 60, rnd());
        const amplitude = trial % 4 === 3 ? 0.015 : 0.05 + rnd() * 0.4;
        const noise = trial % 4 === 2 ? 0.08 : trial % 4 === 1 ? 0.3 : 0.01;
        const dc = (rnd() - 0.5) * 0.5, h2 = rnd() * 0.8, h3 = rnd() * 0.5;
        const buf = new Float32Array(size);
        for (let i = 0; i < size; i++) {
          const t = (2 * Math.PI * freq * i) / sampleRate;
          buf[i] = dc + amplitude * (Math.sin(t) + h2 * Math.sin(2 * t + 0.3) + h3 * Math.sin(3 * t + 0.7)) + (rnd() * 2 - 1) * noise;
        }
        const expected = directYin(buf, sampleRate);
        const detected = detectVoicePitch(buf, sampleRate);
        if (expected < 0) expect(detected).toBe(-1);
        else expect(Math.abs(detected - expected)).toBeLessThan(expected * 1e-5);
      }
    },
  );

  it('keeps the result when the buffer size or sample rate changes between calls', () => {
    const a = profileTone(220, 96000, 8192);
    const b = profileTone(440, 32000, 2048);
    const first = detectVoicePitch(a, 96000);
    expect(detectVoicePitch(b, 32000)).toBeCloseTo(440, 0);
    expect(detectVoicePitch(a, 96000)).toBe(first);
    expect(first).toBeCloseTo(220, 0);
  });
});

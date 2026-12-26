const MIN_FREQUENCY = 70;
const MAX_FREQUENCY = 1300;
const YIN_THRESHOLD = 0.15;
const YIN_FALLBACK_THRESHOLD = 0.22;

let yinBuffer = new Float32Array(1024);

/** Twiddle factors for the largest transform, bit-reversal orders, and work arrays for one FFT size. */
interface FftPlan {
  readonly size: number;
  readonly cos: Float64Array;
  readonly sin: Float64Array;
  readonly reverse: Uint32Array;
  readonly halfReverse: Uint32Array;
  readonly re: Float64Array;
  readonly im: Float64Array;
  readonly halfRe: Float64Array;
  readonly halfIm: Float64Array;
  readonly squares: Float64Array;
}

let fftPlan: FftPlan | null = null;

function bitReversal(size: number): Uint32Array {
  const bits = Math.log2(size);
  const reverse = new Uint32Array(size);
  for (let i = 0; i < size; i++) {
    let r = 0;
    for (let b = 0, v = i; b < bits; b++, v >>= 1) r = (r << 1) | (v & 1);
    reverse[i] = r;
  }
  return reverse;
}

function planFor(size: number): FftPlan {
  if (fftPlan?.size === size) return fftPlan;
  const half = size >> 1;
  const cos = new Float64Array(half);
  const sin = new Float64Array(half);
  for (let k = 0; k < half; k++) {
    cos[k] = Math.cos((2 * Math.PI * k) / size);
    sin[k] = -Math.sin((2 * Math.PI * k) / size);
  }
  fftPlan = {
    size, cos, sin,
    reverse: bitReversal(size),
    halfReverse: bitReversal(half),
    re: new Float64Array(size),
    im: new Float64Array(size),
    halfRe: new Float64Array(half),
    halfIm: new Float64Array(half),
    squares: new Float64Array(size + 1),
  };
  return fftPlan;
}

/**
 * In-place forward radix-2 FFT of `re` + i·`im` with `n` points. The twiddle tables belong to a transform
 * `stride` times longer, so a half-length transform reuses them.
 */
function fft(re: Float64Array, im: Float64Array, n: number, reverse: Uint32Array, cos: Float64Array, sin: Float64Array, stride: number): void {
  for (let i = 0; i < n; i++) {
    const j = reverse[i];
    if (j > i) {
      const tr = re[i]; re[i] = re[j]; re[j] = tr;
      const ti = im[i]; im[i] = im[j]; im[j] = ti;
    }
  }
  // The first two stages multiply only by 1 and −i.
  for (let i = 0; i < n; i += 4) {
    const r0 = re[i] + re[i + 1], i0 = im[i] + im[i + 1];
    const r1 = re[i] - re[i + 1], i1 = im[i] - im[i + 1];
    const r2 = re[i + 2] + re[i + 3], i2 = im[i + 2] + im[i + 3];
    const r3 = re[i + 2] - re[i + 3], i3 = im[i + 2] - im[i + 3];
    re[i] = r0 + r2; im[i] = i0 + i2;
    re[i + 2] = r0 - r2; im[i + 2] = i0 - i2;
    re[i + 1] = r1 + i3; im[i + 1] = i1 - r3;
    re[i + 3] = r1 - i3; im[i + 3] = i1 + r3;
  }
  // Then two stages per pass (radix 2²): each pass reads and writes the arrays once instead of twice.
  let quarter = 4;
  for (; quarter * 4 <= n; quarter <<= 2) {
    const block = quarter << 2;
    const step1 = (n / (quarter << 1)) * stride;
    const step2 = (n / block) * stride;
    for (let k = 0; k < quarter; k++) {
      const w1r = cos[k * step1], w1i = sin[k * step1];
      const w2r = cos[k * step2], w2i = sin[k * step2];
      for (let a0 = k; a0 < n; a0 += block) {
        const a1 = a0 + quarter, a2 = a1 + quarter, a3 = a2 + quarter;
        let tr = re[a1] * w1r - im[a1] * w1i, ti = re[a1] * w1i + im[a1] * w1r;
        const y0r = re[a0] + tr, y0i = im[a0] + ti, y1r = re[a0] - tr, y1i = im[a0] - ti;
        tr = re[a3] * w1r - im[a3] * w1i; ti = re[a3] * w1i + im[a3] * w1r;
        const y2r = re[a2] + tr, y2i = im[a2] + ti, y3r = re[a2] - tr, y3i = im[a2] - ti;
        // The second stage pairs a0 with a2 (twiddle w2) and a1 with a3 (twiddle −i·w2).
        const ur = y2r * w2r - y2i * w2i, ui = y2r * w2i + y2i * w2r;
        const vr = y3r * w2i + y3i * w2r, vi = y3r * w2r - y3i * w2i;
        re[a0] = y0r + ur; im[a0] = y0i + ui;
        re[a2] = y0r - ur; im[a2] = y0i - ui;
        re[a1] = y1r + vr; im[a1] = y1i - vi;
        re[a3] = y1r - vr; im[a3] = y1i + vi;
      }
    }
  }
  // An odd number of stages leaves one radix-2 stage.
  if (quarter * 2 <= n) {
    const halfLen = quarter;
    const len = halfLen << 1;
    const step = (n / len) * stride;
    for (let k = 0; k < halfLen; k++) {
      const wr = cos[k * step], wi = sin[k * step];
      for (let a = k; a < n; a += len) {
        const b = a + halfLen;
        const xr = re[b] * wr - im[b] * wi;
        const xi = re[b] * wi + im[b] * wr;
        re[b] = re[a] - xr;
        im[b] = im[a] - xi;
        re[a] += xr;
        im[a] += xi;
      }
    }
  }
}

/**
 * Fill `yinBuffer[1..maxLag + 1]` with the YIN difference d(τ) = Σ_{i<W} (x_i − x_{i+τ})².
 *
 * Expanded, d(τ) = Σ x_i² + Σ x_{i+τ}² − 2·Σ x_i·x_{i+τ}: two sums of squares from a running total and one
 * cross-correlation, which the FFT gives for every lag at once. That replaces W multiplications per lag with
 * O(N log N) for the whole sweep, so the cost no longer grows with the square of the sample rate. The
 * difference does not depend on a constant offset, so the mean is removed first to keep the sums small.
 */
function differences(samples: Float32Array, mean: number, windowLength: number, maxLag: number): void {
  const span = windowLength + maxLag + 1;
  let size = 8;
  while (size < span) size <<= 1;
  const plan = planFor(size);
  const { re, im, halfRe, halfIm, cos, sin, squares } = plan;
  const half = size >> 1;

  // One complex transform carries both real signals: the analysis window (real part) and the whole span
  // (imaginary part). The span ends before the padding, so the circular correlation never wraps.
  squares[0] = 0;
  for (let i = 0; i < size; i++) {
    const x = i < span ? samples[i] - mean : 0;
    re[i] = i < windowLength ? x : 0;
    im[i] = x;
    squares[i + 1] = squares[i] + x * x;
  }
  fft(re, im, size, plan.reverse, cos, sin, 1);

  // Split the two spectra and form the cross-correlation spectrum P = conj(A)·B. P belongs to a real signal, so
  // its inverse is taken with a half-length transform: the even and odd outputs become the real and imaginary
  // parts of one complex sequence. The conjugate is stored so that a forward transform computes the inverse.
  for (let k = 0; k < half; k++) {
    const m = k + half;
    let zr = re[k], zi = im[k], wr = re[(size - k) & (size - 1)], wi = im[(size - k) & (size - 1)];
    let ar = (zr + wr) / 2, ai = (zi - wi) / 2, br = (zi + wi) / 2, bi = (wr - zr) / 2;
    const pr = ar * br + ai * bi, pi = ar * bi - ai * br;
    zr = re[m]; zi = im[m]; wr = re[size - m]; wi = im[size - m];
    ar = (zr + wr) / 2; ai = (zi - wi) / 2; br = (zi + wi) / 2; bi = (wr - zr) / 2;
    const qr = ar * br + ai * bi, qi = ar * bi - ai * br;
    // Even part (P_k + P_{k+N/2}) / 2 and odd part (P_k − P_{k+N/2}) / 2 · e^{+2πik/N}.
    const er = (pr + qr) / 2, ei = (pi + qi) / 2;
    const dr = (pr - qr) / 2, di = (pi - qi) / 2;
    const c = cos[k], s = -sin[k];
    const or = dr * c - di * s, oi = dr * s + di * c;
    halfRe[k] = er - oi;
    halfIm[k] = -(ei + or);
  }
  fft(halfRe, halfIm, half, plan.halfReverse, cos, sin, 2);

  const windowEnergy = squares[windowLength];
  for (let lag = 1; lag <= maxLag + 1; lag++) {
    const product = (lag & 1 ? -halfIm[lag >> 1] : halfRe[lag >> 1]) / half;
    const diff = windowEnergy + squares[lag + windowLength] - squares[lag] - 2 * product;
    yinBuffer[lag] = diff > 0 ? diff : 0;
  }
}

/** Return the fundamental in Hz using YIN (CMNDF), or -1 for silence, noise, or out-of-range pitch. */
export function detectVoicePitch(samples: Float32Array, sampleRate: number): number {
  if (!(sampleRate > 0) || !Number.isFinite(sampleRate) || samples.length < 32) return -1;

  const minLag = Math.max(2, Math.floor(sampleRate / MAX_FREQUENCY));
  const maxLag = Math.min(Math.floor(samples.length / 2) - 1, Math.ceil(sampleRate / MIN_FREQUENCY));
  const windowLength = Math.min(samples.length - maxLag - 2, Math.max(512, maxLag));
  if (maxLag <= minLag + 1 || windowLength < 16) return -1;
  // The microphone buffer ends with the newest sound; reading its start showed a pitch up to 85 ms old.
  samples = samples.subarray(samples.length - (maxLag + windowLength + 2));

  let mean = 0;
  for (let i = 0; i < samples.length; i++) mean += samples[i];
  mean /= samples.length;

  let energy = 0;
  for (let i = 0; i < samples.length; i++) {
    const centered = samples[i] - mean;
    energy += centered * centered;
  }
  if (Math.sqrt(energy / samples.length) < 0.012) return -1;

  if (yinBuffer.length < maxLag + 2) yinBuffer = new Float32Array(maxLag + 2);
  differences(samples, mean, windowLength, maxLag);

  // Cumulative mean normalisation. The answer is the first dip under the threshold, followed down to its local
  // minimum; the interpolation reads one lag past it.
  yinBuffer[0] = 1;
  let runningSum = 0;
  let tau = -1;
  for (let lag = 1; lag <= maxLag + 1; lag++) {
    const diff = yinBuffer[lag];
    runningSum += diff;
    yinBuffer[lag] = runningSum > 0 ? (diff * lag) / runningSum : 1;
    if (tau >= 0) {
      if (lag > maxLag || !(yinBuffer[lag] < yinBuffer[tau])) break;
      tau = lag;
    } else if (lag >= minLag && lag <= maxLag && yinBuffer[lag] < YIN_THRESHOLD) {
      tau = lag;
    }
  }
  if (tau < 0) {
    let bestLag = minLag;
    let bestVal = yinBuffer[minLag];
    for (let lag = minLag + 1; lag <= maxLag; lag++) {
      if (yinBuffer[lag] < bestVal) {
        bestVal = yinBuffer[lag];
        bestLag = lag;
      }
    }
    if (bestVal >= YIN_FALLBACK_THRESHOLD) return -1;
    tau = bestLag;
  }

  const prev = yinBuffer[tau - 1];
  const curr = yinBuffer[tau];
  const next = yinBuffer[tau + 1];
  const curvature = prev + next - 2 * curr;
  const shift = curvature > 0 ? Math.max(-0.5, Math.min(0.5, (prev - next) / (2 * curvature))) : 0;
  const period = tau + shift;
  if (!(period > 0)) return -1;
  const frequency = sampleRate / period;
  return frequency > MIN_FREQUENCY && frequency < MAX_FREQUENCY ? frequency : -1;
}

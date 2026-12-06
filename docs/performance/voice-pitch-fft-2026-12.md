# Voice pitch detection with an FFT difference

Captured 2026-12-06 (UTC). Before: 9ba51b3 (`main`). After: the commit that adds this report.
Chromium 158.0.8127.88 on linux 6.18.44 x64, Intel Xeon @ 2.10GHz, 2 cores. Node v22.23.5.
Same method as the [2026-12-05 profile](voice-pitch-profile-2026-12.md): a test-surface build with service workers blocked, a 1440 × 900 viewport, and 1× and 4× Chromium CDP CPU profiles.

[Per-round percentiles and environment metadata](voice-pitch-fft-2026-12.json)

## Change

YIN's difference d(τ) = Σ (x_i − x_{i+τ})² was summed lag by lag. The window is as long as the longest lag, so a full sweep (low notes, noise) cost about W × L multiply-adds and grew with the square of the sample rate: about 1.9 million at 96 kHz.

d(τ) is now expanded into Σ x_i² + Σ x_{i+τ}² − 2·Σ x_i·x_{i+τ}. The two sums of squares come from one running total, and the cross-correlation for every lag comes from one packed complex FFT (the window and the span as the real and imaginary parts) and one half-length inverse. The window, lag range, thresholds, mean removal and interpolation are unchanged.

Against the previous detector, 4,000 random signals over ten sample rate and buffer pairs (22.05 to 192 kHz; tones with harmonics, offsets, noise, near-silent input) gave the same detection everywhere, with a largest relative difference of 5.6 × 10⁻⁸ in the frequency. The unit tests compare the detector with the lag-by-lag definition at each capture rate.

## Method

Each round loaded `#sing` and called `window.__etude.trxAutoCorrelate` 50 times untimed, then 1,000 times timed, for each case. The signals are those of the earlier profile: silence, E2 (82.4 Hz) and E5 (659.3 Hz) with second and third harmonics weighted 1, 0.5 and 0.25 and scaled by 0.3, and uniform noise from −0.3 to 0.3 seeded with 20261205. Three rounds alternated the before and after builds, with nothing else running. Percentiles use nearest rank. The table gives the median of the three rounds' values and, in brackets, the largest round. Calls that fast tie at the browser clock's 0.1 ms resolution, and at 4× the throttle adds about 1 ms to the p99 even of silence.

| CPU | Sample rate (Hz) | Buffer | Signal | Before median (ms) | Before p99 (ms) | After median (ms) | After p99 (ms) |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| 1× | 32000 | 2048 | silence | 0.00 | 0.10 (0.10) | 0.00 | 0.10 (0.10) |
| 1× | 32000 | 2048 | low | 0.30 | 0.50 (0.50) | 0.00 | 0.20 (0.20) |
| 1× | 32000 | 2048 | high | 0.00 | 0.10 (0.20) | 0.00 | 0.10 (0.10) |
| 1× | 32000 | 2048 | noise | 0.30 | 0.50 (0.70) | 0.00 | 0.10 (0.20) |
| 1× | 44100 | 4096 | silence | 0.00 | 0.10 (0.10) | 0.00 | 0.10 (0.10) |
| 1× | 44100 | 4096 | low | 0.50 | 0.70 (0.90) | 0.10 | 0.20 (0.20) |
| 1× | 44100 | 4096 | high | 0.10 | 0.20 (0.20) | 0.10 | 0.20 (0.20) |
| 1× | 44100 | 4096 | noise | 0.90 | 1.00 (1.10) | 0.10 | 0.20 (0.20) |
| 1× | 48000 | 4096 | silence | 0.00 | 0.10 (0.10) | 0.00 | 0.10 (0.10) |
| 1× | 48000 | 4096 | low | 0.70 | 1.10 (1.30) | 0.10 | 0.20 (0.20) |
| 1× | 48000 | 4096 | high | 0.10 | 0.20 (0.20) | 0.10 | 0.20 (0.20) |
| 1× | 48000 | 4096 | noise | 0.70 | 1.40 (1.40) | 0.10 | 0.20 (0.20) |
| 1× | 96000 | 8192 | silence | 0.00 | 0.10 (0.10) | 0.00 | 0.10 (0.10) |
| 1× | 96000 | 8192 | low | 2.10 | 4.20 (6.50) | 0.20 | 0.30 (0.40) |
| 1× | 96000 | 8192 | high | 0.30 | 0.60 (0.60) | 0.20 | 0.30 (0.40) |
| 1× | 96000 | 8192 | noise | 2.30 | 4.40 (4.70) | 0.20 | 0.30 (0.30) |
| 4× | 32000 | 2048 | silence | 0.00 | 0.70 (0.70) | 0.00 | 0.40 (0.40) |
| 4× | 32000 | 2048 | low | 1.40 | 2.80 (3.30) | 0.00 | 0.90 (1.00) |
| 4× | 32000 | 2048 | high | 0.00 | 1.00 (1.10) | 0.00 | 1.00 (1.00) |
| 4× | 32000 | 2048 | noise | 1.60 | 3.20 (3.30) | 0.00 | 1.00 (1.00) |
| 4× | 44100 | 4096 | silence | 0.00 | 0.80 (0.90) | 0.00 | 0.70 (0.70) |
| 4× | 44100 | 4096 | low | 2.10 | 4.50 (5.70) | 0.10 | 1.10 (1.40) |
| 4× | 44100 | 4096 | high | 0.10 | 1.40 (2.40) | 0.10 | 1.10 (1.20) |
| 4× | 44100 | 4096 | noise | 2.50 | 5.10 (6.00) | 0.10 | 1.10 (1.50) |
| 4× | 48000 | 4096 | silence | 0.00 | 0.80 (1.00) | 0.00 | 0.90 (0.90) |
| 4× | 48000 | 4096 | low | 2.30 | 4.50 (4.80) | 0.10 | 1.20 (1.30) |
| 4× | 48000 | 4096 | high | 0.10 | 1.10 (1.50) | 0.10 | 1.30 (1.30) |
| 4× | 48000 | 4096 | noise | 2.60 | 6.20 (6.60) | 0.10 | 1.30 (1.40) |
| 4× | 96000 | 8192 | silence | 0.00 | 0.90 (0.90) | 0.00 | 1.00 (1.10) |
| 4× | 96000 | 8192 | low | 8.60 | 17.90 (20.10) | 0.80 | 1.90 (2.40) |
| 4× | 96000 | 8192 | high | 1.90 | 3.20 (3.60) | 0.70 | 1.90 (2.10) |
| 4× | 96000 | 8192 | noise | 9.90 | 20.60 (21.90) | 0.80 | 2.20 (2.90) |

## Result

Every case stays under the 3 ms p99 budget at 4× in every round. Before, eight cases crossed it here (by the median of the three rounds), against nine in the earlier profile. The slowest case, noise at 96 kHz, fell from 20.6 ms to 2.2 ms at 4× p99 (2.9 ms in the slowest round). High tones, which the old sweep could stop early, cost about the same: every call now computes the whole difference, but that is cheaper than the old full sweep.

This microbenchmark excludes microphone capture, the rest of the Voice frame, and audio contention on a physical device. A sung check on a phone remains part of `docs/runbooks/device-smoke.md`.

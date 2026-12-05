# Voice pitch detection on the main thread

Captured 2026-12-05T15:37:32.634Z to 2026-12-05T15:38:25.708Z (UTC).
Baseline 1784397 (clean checkout).
Chromium 156.0.8078.79 on linux 6.18.64 x64, INTEL(R) XEON(R) PLATINUM 8573C. Node v22.23.5.
The browser ran locally against a test-surface build with service workers blocked, a 1440 × 900 viewport, and 1× and 4× Chromium CDP CPU profiles.

[Raw samples and environment metadata](voice-pitch-profile-2026-12.json)

## Method

The browser loaded `#sing` and exercised the built `window.__etude.trxAutoCorrelate` entry for the live detector. Each case used 50 discarded warm-up calls and 1,000 individually timed synchronous calls. Timing covered the detector alone. Buffer creation and accuracy checks were outside the timed interval.

Each buffer contained silence, a low E2 tone at 82.4 Hz, a higher E5 tone at 659.3 Hz, or noise from Mulberry32 seeded with 20261205. Both tones used a fundamental plus second and third harmonics weighted 1, 0.5 and 0.25, scaled by 0.3. Noise was uniform from -0.3 to 0.3. Every tone result fell within 1% of its target. Silence and noise returned -1. Percentiles use nearest rank. Very fast calls can tie at zero at browser clock resolution.

| Sample rate (Hz) | Buffer | Signal | 1× median (ms) | 1× p99 (ms) | 4× median (ms) | 4× p99 (ms) |
| ---: | ---: | --- | ---: | ---: | ---: | ---: |
| 32000 | 2048 | silence | 0.00 | 0.10 | 0.00 | 0.80 |
| 32000 | 2048 | low | 0.30 | 0.50 | 1.10 | 2.00 |
| 32000 | 2048 | high | 0.00 | 0.10 | 0.10 | 0.90 |
| 32000 | 2048 | noise | 0.30 | 0.50 | 1.30 | 3.20 |
| 44100 | 4096 | silence | 0.00 | 0.10 | 0.00 | 0.80 |
| 44100 | 4096 | low | 0.50 | 0.70 | 2.00 | 3.90 |
| 44100 | 4096 | high | 0.10 | 0.20 | 0.10 | 1.20 |
| 44100 | 4096 | noise | 0.50 | 0.70 | 2.30 | 4.20 |
| 48000 | 4096 | silence | 0.00 | 0.10 | 0.00 | 0.70 |
| 48000 | 4096 | low | 0.50 | 1.50 | 2.40 | 5.60 |
| 48000 | 4096 | high | 0.10 | 0.20 | 0.20 | 4.00 |
| 48000 | 4096 | noise | 0.60 | 3.40 | 2.80 | 4.60 |
| 96000 | 8192 | silence | 0.00 | 0.10 | 0.00 | 0.80 |
| 96000 | 8192 | low | 2.10 | 5.10 | 9.20 | 12.20 |
| 96000 | 8192 | high | 0.30 | 0.40 | 1.50 | 6.40 |
| 96000 | 8192 | noise | 2.50 | 5.30 | 11.00 | 23.30 |

## Decision

Nine of 16 cases exceeded the 3 ms budget at 4×. The slowest was noise at 96 kHz, with p99 of 23.30 ms. Investigate the failing sample rates in a separate pass. Compare a shorter analysis window or decimation to the existing detector and add pitch-accuracy coverage at each changed rate.

This microbenchmark excludes microphone capture, the rest of the Voice frame, and audio contention on a physical device.

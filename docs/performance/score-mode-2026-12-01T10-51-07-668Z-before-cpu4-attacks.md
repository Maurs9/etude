# Score display mode switch during playback

Captured: 2026-12-01T10:51:07.668Z. Commit: `62ee75ba1e6847120984ab7315e6804371a7a669`; dirty: **true**.
Browser: 158.0.8127.18; win32 10.0.26200; Node v22.23.2. CPU slowdown: 4×. Samples per row: 3.
Raw samples: [score-mode-2026-12-01T10-51-07-668Z-before-cpu4-attacks.json](./score-mode-2026-12-01T10-51-07-668Z-before-cpu4-attacks.json).

| Score | Notes | Switch to | From cache | Usable, median (min–max) ms | Longest frame gap, median (min–max) ms | Attacks > 10 ms late, per sample | Missing/extra attacks, per sample | Largest delay ms |
|---|---:|---|---:|---:|---:|---|---|---:|
| *Für Elise* (MusicXML import) | 901 | first visit | 0/3 | 3726 (3696–4188) | 2242 (2213–2547) | 14, 10, 13 | 0/0, 0/0, 0/0 | 1859 |
| *Für Elise* (MusicXML import) | 901 | return to Fit | 3/3 | 311 (305–338) | 220 (218–234) | – | – | – |
| *Für Elise* (MusicXML import) | 901 | return to Continuous | 3/3 | 271 (258–289) | 203 (192–221) | – | – | – |

Late, missing and extra attacks and the largest delay cover the whole switching sequence of a sample, so they are listed on its first row.

## Definitions and limits

- Each sample is a fresh browser context at 1440 × 900 with service workers blocked. Times come from `performance.now()` in the page.
- `playing`: background preparation off. Fit width is shown, the cache is emptied, Listen starts from the beginning, and 1.5 s of audio later the mode buttons switch Continuous (first visit), Fit width (return) and Continuous (return), 1 s of audio apart.
- `idle`: the score sits in Fit width with background preparation on for the idle time (12 s by default) before Listen starts; 1.5 s of audio later Continuous is chosen. It runs once per reported device memory.
- Usable: the time from the click to the second animation frame after the new mode has its geometry, bound note heads, an interactive sheet and `aria-busy="false"`. Longest frame gap: the longest interval between animation frames (or from the click to the first) until then.
- Late attacks compare each note attack (matched by pitch and occurrence) with the same playback repeated without switching in that context, with expressive timing off. Delays above 10 ms are counted. A control attack the trial never played is missing and a trial attack beyond the control count for its pitch is extra; both are reported apart from the delays. This is Web Audio scheduling, not the speaker output, and the signal itself is not captured.
- Headless desktop Chromium on this host. Not a phone: a device-memory value only changes how many views the app keeps.

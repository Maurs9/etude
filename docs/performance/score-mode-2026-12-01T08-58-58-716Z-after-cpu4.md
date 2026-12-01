# Score display mode switch during playback

Captured: 2026-12-01T08:58:58.716Z. Commit: `f3cb80f6cb2ab1db4892b2ee6854e424fe4b5711`; dirty: **true**.
Browser: 158.0.8127.18; win32 10.0.26200; Node v22.23.2. CPU slowdown: 4×. Samples per row: 3.
Raw samples: [score-mode-2026-12-01T08-58-58-716Z-after-cpu4.json](./score-mode-2026-12-01T08-58-58-716Z-after-cpu4.json).

| Score | Notes | Switch to | From cache | Usable, median (min–max) ms | Longest frame gap, median (min–max) ms | Attacks > 10 ms late, per sample | Largest delay ms |
|---|---:|---|---:|---:|---:|---|---:|
| *Für Elise* (MusicXML import) | 901 | first visit | 0/3 | 2408 (2235–2508) | 1088 (1087–1313) | 0, 0, 0 | 0 |
| *Für Elise* (MusicXML import) | 901 | return to Fit | 3/3 | 205 (193–210) | 145 (131–147) | – | – |
| *Für Elise* (MusicXML import) | 901 | return to Continuous | 3/3 | 188 (181–194) | 130 (126–141) | – | – |

Late attacks and the largest delay cover the whole switching sequence of a sample, so they are listed on its first row.

## Definitions and limits

- Each sample is a fresh browser context at 1440 × 900 with service workers blocked. Times come from `performance.now()` in the page.
- `playing`: background preparation off. Fit width is shown, the cache is emptied, Listen starts from the beginning, and 1.5 s of audio later the mode buttons switch Continuous (first visit), Fit width (return) and Continuous (return), 1 s of audio apart.
- `idle`: the score sits in Fit width with background preparation on for the idle time (12 s by default) before Listen starts; 1.5 s of audio later Continuous is chosen. It runs once per reported device memory.
- Usable: the time from the click to the second animation frame after the new mode has its geometry, bound note heads, an interactive sheet and `aria-busy="false"`. Longest frame gap: the longest interval between animation frames (or from the click to the first) until then.
- Late attacks compare each note attack (matched by pitch and occurrence) with the same playback repeated without switching in that context, with expressive timing off. Delays above 10 ms are counted. This is Web Audio scheduling, not the speaker output, and the signal itself is not captured.
- Headless desktop Chromium on this host. Not a phone: a device-memory value only changes how many views the app keeps.

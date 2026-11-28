# Score playback: whole-document restyle (2026-11-28)

## Rule

Do not anchor a `:has()` selector on an ancestor of the score player (`html`, `body`, a bare `:has(...)`,
`#an-panel`), and do not add one with a universal subject such as `:has(> .x) > :not(.x)`. With these rules
loaded, Chrome restyled the whole document on every text write. Mark the state with a class or a `data-`
attribute from JS instead: `body[data-view]`, `#an-panel[data-score-empty]`, `.rdx-heat-p`.

A playback frame writes text and attributes only when the value changes.

## Evidence

Dense test score: 120 bars of sixteenths over three-note chords, 3,360 notes, about 22,500 engraved SVG
elements. Desktop Chrome, 1440 × 900, 8 s of playback.

| Profile | Frame p50 | Long tasks | Style recalc per frame |
| --- | --- | --- | --- |
| Before, CPU 1× | 16.7 ms, main thread 85 % busy | 0 | about 16 ms, 23,220 elements |
| Before, CPU 4× | 83 ms (about 12 fps) | 104 | about 67 ms, 23,220 elements |
| After (rules removed in CSSOM), CPU 4× | 16.7 ms | 0 | about 2 ms |

The largest share came from the two `#rdx-stats .rdx-stat-p:has(> .rdx-heat)` rules (Reading → Note map).
`tests/e2e/score-restyle.spec.mjs` guards the restyle size and the per-frame writes.

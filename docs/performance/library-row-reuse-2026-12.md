# My Library row reuse with 1,000 scores

Captured 2026-12-06 (UTC). Before: 9ba51b3 (`main`). After: the commit that adds this report.
Chromium 158.0.8127.88 on linux 6.18.44 x64, Intel Xeon @ 2.10GHz, 2 cores. Node v22.23.5.
Production build, service workers blocked, a 1440 × 900 viewport, and 1× and 4× Chromium CDP CPU throttling.

[Per-sample results and environment metadata](library-row-reuse-2026-12.json)

Follows issue #239 and the [ledger and library scale report](ledger-and-library-scale-2026-12.md).

## Change

A search used to remove every row it hid, so clearing it rebuilt every one of the 1,000 rows (HTML, rating summary, listeners) from scratch.

Rows that a search hides now wait in a cache, detached from the list, and come back as the same elements when the filter lets them through again. A row is rebuilt only when something it shows may have changed since it was last drawn:

- A render that is not a search (a sort, a save, a rating, a delete, a language change) advances a content version. A row drawn at an older version is redrawn when it comes back.
- A rating that arrives while its row is hidden marks that row stale.
- A row's busy state is applied as it returns, so a row hidden during an import does not come back disabled.
- Rows are placed by walking the list once and moving only the elements that are out of place, instead of reinserting every row.
- A row's open menu closes when its row is hidden. An open editor and its unsaved draft stay with the row.

Filtering, ordering, selection (select all selects only the rows shown) and search focus are unchanged. `tests/e2e/score-library-row-reuse.spec.mjs` covers these behaviors. Both of its tests fail on the previous code.

## Method

The fixture has 1,000 four-measure MusicXML scores (Piece 0006 to Piece 1000, and five titled Zebra), all rated by the built-in estimator (version 3), sorted by title, in one seeded browser profile. Each sample copies that profile without its HTTP cache and opens a new browser on it.

- **Opening.** Load `#today`, wait 1.5 s, set the CPU rate, then navigate to `#analysis`. Opening ends one frame after the list holds 1,000 rows and the first row has layout bounds. It is measured both from navigation start and from the first frame the Pieces view is shown.
- **Keyboard.** Focus the search field. Press `z` (5 rows remain), then Backspace (1,000 rows), twice per sample. Each interval runs from the trusted `keydown` timestamp to one frame after the list holds the expected number of rows.
- **Longest task.** The longest Long Tasks entry that overlaps the interval.

The before and after builds alternated, one sample each, in three rounds per CPU rate, with nothing else running. That gives 3 samples for opening and 6 per key. Percentiles use nearest rank, so with 3 or 6 samples p95 is the slowest one.

## Results

| CPU | Interaction | n | Before median (ms) | Before p95 (ms) | Before longest task (ms) | After median (ms) | After p95 (ms) | After longest task (ms) |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1× | Open 1,000 scores (navigation) | 3 | 2048.3 | 2137.7 | 169 | 2047.3 | 2224.9 | 179 |
| 4× | Open 1,000 scores (navigation) | 3 | 3327.9 | 4185.5 | 1463 | 3418.7 | 3645.8 | 795 |
| 1× | Open, from the first active Pieces frame | 3 | 369.5 | 427.9 | 169 | 345.3 | 459.7 | 179 |
| 4× | Open, from the first active Pieces frame | 3 | 1515.2 | 2408.5 | 1463 | 1562.7 | 1847.1 | 795 |
| 1× | Type filter | 6 | 39.2 | 50.8 | — | 32.5 | 50.1 | — |
| 4× | Type filter | 6 | 136.6 | 173.5 | 114 | 157.3 | 284.1 | 203 |
| 1× | Clear filter | 6 | 214.6 | 319.1 | 287 | 91.8 | 122.9 | 91 |
| 4× | Clear filter | 6 | 1071.3 | 1277.7 | 1147 | 540.5 | 699.0 | 563 |

A dash means no task reached 50 ms.

## Reading

**Clearing the filter** is about twice as fast: the median fell from 215 to 92 ms at 1× and from 1,071 to 541 ms at 4×. At 1× the median is now within the 100 ms target. At 4× it is not: p95 is 699 ms against 100 ms.

**Typing** is unchanged within the noise. Typing removes rows, which the change does not touch. The after p95 at 4× (284 ms) is one first keystroke of one sample. CPU profiles of typing on both builds show the same work (about 20 to 25 ms of garbage collection and 18 to 32 ms removing rows) and the same spread. Neither build meets the 100 ms target at 4× p95 (174 and 284 ms).

**Opening** is unchanged: the first render builds every row either way. A 1× profile of the 585 ms from navigation to rows breaks down as about 218 ms of style, layout and paint, 186 ms in the library render (61 ms building rows, 84 ms in rating summaries) and 70 ms of garbage collection.

## What the target would take

What remains when the filter clears is mostly the browser's own work: style recalculation, layout and paint of 1,000 rows, each with its buttons, rating summary and text, even though rows past the 30th already skip layout and paint off screen (`content-visibility: auto`). Moving fewer nodes cannot remove that cost. Reaching 100 ms at 4× for clearing, typing and opening would need the list to hold only the rows near the viewport (virtualization) or to show results in pages.

Either one changes how the list behaves: find in page, scroll position, selection of rows not drawn, and screen reader row counts. That is a product decision, so it is left for a separate change.

This benchmark runs in an emulated, throttled desktop browser. A phone with a large library remains part of `docs/runbooks/device-smoke.md`.

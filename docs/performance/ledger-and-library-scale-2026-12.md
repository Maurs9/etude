# Sight-reading ledger and score library at their caps

Captured 2026-12-05T15:29:49.756Z to 2026-12-05T15:37:31.626Z (UTC).
Baseline 1784397 (clean checkout).
Chromium 156.0.8078.79 on linux 6.18.64 x64, INTEL(R) XEON(R) PLATINUM 8573C. Node v22.23.5.
The browser ran locally against a test-surface build with service workers blocked, a 1440 × 900 viewport, and 1× and 4× Chromium CDP CPU profiles.

[Raw samples and environment metadata](ledger-and-library-scale-2026-12.json)

## Sight-reading ledger

Each sample started with 500 completed attempts containing 48 note results each and 4,096 exposures. The incoming attempt owned one existing claim. The same fixture was staged and round-tripped before each timing. The timer covered the entire awaited `srtLedgerUpdate` path for `finishAttempt`, including the Web Lock and the `localStorage` write. The check after each write verified the revision increment, both caps, the new attempt, the oldest attempt trimmed, and the claim cleared. There were five untimed warm-ups and 30 timed writes per CPU rate. Percentiles use nearest rank.

| CPU | Payload characters | UTF-8 bytes | Writes | Median (ms) | p95 (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1× | 2660974 | 2660974 | 30 | 55.4 | 89.1 |
| 4× | 2660974 | 2660974 | 30 | 240.7 | 336.5 |

The fixture approximates a full library of medium-length sight-reading attempts. Per-write cost varies with note and input history. The probe ran on a single tab without Web Lock contention.

## Score library

The fixture held 1,000 distinct four-measure MusicXML files with quarter notes at a written tempo of 96 BPM. Each title included its sequence number, five titles started with Zebra, and the pitch sequence rotated through C to B. The built-in automatic rating worker analyzed and persisted all 1,000 version-2 ratings. Its preflight wall time includes Pieces navigation and polling for the final IndexedDB write.

| CPU | Scores checked | Rated preflight (ms) |
| --- | ---: | ---: |
| 1× | 1000 | 31823.3 |
| 4× | 1000 | 170319.1 |

For each opening sample, a fresh context first opened Today. Its IndexedDB was then restored from the fully rated synthetic backup and verified. The matched empty-library control followed the same Today-to-Pieces navigation with an empty store. Opening runs from navigation start to the animation frame after the expected list is visible. The test recorded when Pieces first became active as a secondary marker. The HTTP cache was warmed only by Today.

In each full-library context, two `z` and Backspace pairs used real browser key input. Typing went from 1,000 rows to the five Zebra scores and clearing restored all 1,000 rows. The interval starts at the input event and ends one frame after the expected row count is reached. The longest task is the longest buffered Long Tasks entry overlapping the interval. A dash means no qualifying entry of at least 50 ms. With five or ten samples, nearest-rank p95 is the maximum.

| CPU | Interaction | Samples | Median (ms) | p95 (ms) | Longest task (ms) |
| --- | --- | ---: | ---: | ---: | ---: |
| 1× | Open 1,000 scores | 5 | 999.4 | 1057.6 | 433.0 |
| 1× | Open empty Pieces control | 5 | 221.5 | 285.2 | 79.0 |
| 1× | Type filter | 10 | 28.2 | 49.2 | — |
| 1× | Clear filter | 10 | 509.2 | 591.0 | 587.0 |
| 4× | Open 1,000 scores | 5 | 5937.2 | 6821.4 | 3957.0 |
| 4× | Open empty Pieces control | 5 | 832.0 | 1147.4 | 261.0 |
| 4× | Type filter | 10 | 163.3 | 321.3 | 315.0 |
| 4× | Clear filter | 10 | 3368.7 | 4708.1 | 4572.0 |

## Decisions

- **Ledger.** The 4× p95 of 336.5 ms crosses the 16 ms budget. Profile the parse, validation, serialization and storage phases in a separate investigation. If the main cost is rewriting both collections, assess a persisted layout change with migration, recovery and multi-tab atomicity coverage.
- **Library opening.** At 4×, full opening p95 was 6821.4 ms, the empty control p95 was 1147.4 ms, and the p95 of paired differences was 5674.0 ms. Opening exceeds the budget even after comparing with the matched empty Pieces control. Profile library loading and first row construction before choosing a change.
- **Library filtering.** Typing and clearing exceeded 100 ms at 4×. Profile row construction and assess reuse of rows removed by the filter, with focus and editor behavior covered.

The 4× profile applies a renderer slowdown on this cloud host. The library results concern the currently supported 1,000-score cap.

# Sight-reading ledger writes at the caps

Captured 2026-12-06 (UTC). Before: 2775125 (`main`). After: the commit that adds this report.
Chromium 158.0.8127.88 on linux 6.18.44 x64, Intel Xeon @ 2.10GHz, 2 cores. Node v22.23.5.
Test-surface build, service workers blocked, a 1440 × 900 viewport, and 1× and 4× Chromium CDP CPU throttling.

[Per-sample results, native phase timings and environment metadata](ledger-write-2026-12.json)

Follows issue #238 and the [ledger and library scale report](ledger-and-library-scale-2026-12.md).

## Where the time goes

The capped ledger (500 attempts of 48 note results, 4,096 exposures) is stored as one `localStorage` value of about 2.59 million characters. Every write reads it, builds the next ledger and stores all of it again. Timed alone on this fixture (30 samples, median / p95 in ms):

| CPU | `JSON.parse` | `JSON.stringify` | `localStorage.setItem` |
| --- | ---: | ---: | ---: |
| 1× | 7.0 / 26.8 | 8.5 / 12.5 | 8.3 / 10.5 |
| 4× | 35.1 / 74.2 | 40.6 / 66.9 | 40.3 / 51.0 |

The 1× CPU profile of a write from this tab after the change agrees: `setItem` is the largest phase at about 10 ms per write. **Storing the whole value once already takes 40 ms at 4×, more than twice the 16 ms budget**, so no change that keeps one stored value can meet the target.

## Change

#242 already kept the text this tab read with what it parsed to, so one write no longer parsed the ledger several times. This change removes two more full passes from a write:

- **Serialization.** A write changes one or two attempts, but `JSON.stringify` serialized all 500 again. Each attempt's JSON text is now remembered (ledger entries are never changed in place), and the attempts map is assembled from it. Exposures are many and small: remembering each one cost more than it saved when another tab had written, so they are still serialized whole.
- **Reading back.** The text this tab writes is kept with its ledger, so the next read does not parse and check it again.

The stored text is byte for byte what `JSON.stringify` gives, and the format, key and schema are unchanged, so older saves, backups and other tabs read it as before. Unit tests compare the two after real operations (including integer-like keys and escapes), check that the tab does not reparse its own write but does reparse another tab's, and that a refused write caches nothing.

## Method

Each iteration models a Read attempt. Another tab writes the ledger. This tab reads it, claims the piece's exposure (**claim**, its first write), and finishes the attempt (**finish**, its next write). Then another tab writes the claimed ledger and this tab finishes again (**finish after another tab**). The timer covers the awaited `srtLedgerUpdate`, Web Lock included. After each write the bench checks the revision, both caps, the claim and the attempt, and that the stored text equals `JSON.stringify` of the result.

There are five untimed iterations, then 30 timed, per browser context. The before and after builds alternated, one context each, in three rounds per CPU rate, with nothing else running. That gives 90 samples per row. Percentiles use nearest rank.

## Results

| CPU | Write | n | Before median (ms) | Before p95 (ms) | After median (ms) | After p95 (ms) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1× | Claim (first write after reading) | 90 | 50.8 | 65.0 | 50.7 | 62.1 |
| 1× | Finish (this tab's next write) | 90 | 41.1 | 55.7 | 22.4 | 34.7 |
| 1× | Finish after another tab's write | 90 | 44.6 | 70.8 | 51.4 | 67.4 |
| 4× | Claim (first write after reading) | 90 | 197.1 | 259.2 | 185.3 | 249.9 |
| 4× | Finish (this tab's next write) | 90 | 201.0 | 292.4 | 144.0 | 190.5 |
| 4× | Finish after another tab's write | 90 | 245.7 | 356.6 | 242.6 | 347.0 |

## Reading

A write that follows this tab's own write, which is every write after the first in a single-tab session, is about a third faster: the 4× p95 fell from 292 to 191 ms, and at 1× the median nearly halved. A write right after reading text from another tab or from a reload pays the full cost either way, and is unchanged within the noise.

**The 16 ms p95 target at 4× is not met.** The remaining cost is reading and writing one 2.6 MB value. Meeting the target needs a different stored layout, for example attempts and exposures in separate keys or IndexedDB records so that a write stores only what changed. That changes the persisted format: it needs an explicit migration of existing ledgers, fixtures, cross-tab atomicity for a claim and its attempt, recovery from an interrupted write, and backup/restore of both layouts. That is a larger, separate change for the maintainer to approve.

This benchmark runs in an emulated, throttled desktop browser. Finishing attempts on a phone with a long history remains part of `docs/runbooks/device-smoke.md`.

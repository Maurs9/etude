# Opening scores: kept engravings and a lighter opening path

Reference checkout `8637104` and the updated build `6b58955`, both built as test-surface production builds and served locally with gzip in headless Chromium, service workers blocked. Every number is a median: three fresh browser contexts per score, five samples per start-up profile. The raw values are in `engraving-cache-2026-12.json`. This is browser emulation, not a phone.

The goal that started the work was "at least ten times faster". The measurements below do not reach it. Opening a score that was opened before is 1.4 to 3.2 times faster; a first opening is 9 to 26 % faster. The last section says where the rest of the time goes.

## What changed

- **Kept engravings.** The first time a score is drawn, the finished page (its markup, compressed, and what the player read from the engraver) is saved in a database of its own, `etude-engraving-cache-v1`. The next visit that opens the same score for the same view, look, zoom, panel width, language, note naming, pixel ratio and build puts the page back without loading OSMD. Anything that draws the page again loads the engraver first. The cache holds at most 16 scores and 24 MB, is emptied when a score is deleted from My Library, and is never used by the dev server or the standalone file (they have no build identifier).
- **Score markings.** `recognizeScoreMarkings` compiled about 110 Unicode-property regular expressions on first use. It now scans the text once against the vocabulary. First two calls in Node: 58.8 ms and 45.0 ms before, 2.2 ms and 0.8 ms after.
- **Layout variables.** `anLayoutVars` and `scoreLayoutVars` measure the bars first and write the root custom properties afterwards, and skip a value that did not change. Each write used to restyle the whole page, engraving included, at the next measurement.
- **Number formatting.** `anNum` keeps one `Intl.NumberFormat` per language and precision instead of building one per call.
- **A frame between loading and drawing.** The engraver's load and its drawing are two tasks instead of one.
- **Start-up.** A small script in the head starts fetching the saved language's strings and the opening route's feature chunks while the entry module loads. The closed Settings drawer no longer fetches Inter latin-ext.

## Opening a score

The timer starts when the score is requested and stops when the player reports it ready (`AN.loading` false, geometry present, `aria-busy="false"`). "Again" is the same score opened in a new page load of the same browser context, after the first visit sat idle long enough for the updated build to keep the page (the reference build waited 4 s). MXL files go through the file input both times. "Longest task" is the longest Long Task during the opening.

Pixel 5 emulation, 4× CPU slowdown:

| Score | First opening, reference | First opening, updated | Again, reference | Again, updated | Longest task again, reference | Longest task again, updated |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mary Had a Little Lamb (built-in, 41 notes) | 1.57 s | 1.30 s | 0.61 s | 0.39 s | 0.37 s | 0.20 s |
| Canon (built-in, 77 notes) | 1.64 s | 1.22 s | 0.70 s | 0.37 s | 0.44 s | 0.21 s |
| Moonlight fixture (MXL, 71 notes) | 1.81 s | 1.60 s | 0.92 s | 0.66 s | 0.58 s | 0.21 s |
| Für Elise (MXL, 901 notes) | 4.82 s | 4.17 s | 3.80 s | 1.81 s | 3.03 s | 0.94 s |
| Sur le fil (MXL, 953 notes) | 4.78 s | 4.02 s | 3.35 s | 1.85 s | 2.68 s | 1.06 s |

Desktop, 1440 × 900, no throttling:

| Score | First opening, reference | First opening, updated | Again, reference | Again, updated | Longest task again, reference | Longest task again, updated |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Mary Had a Little Lamb | 0.46 s | 0.36 s | 0.22 s | 0.12 s | 0.13 s | 0.06 s |
| Canon | 0.48 s | 0.38 s | 0.26 s | 0.12 s | 0.17 s | 0.08 s |
| Moonlight fixture | 0.58 s | 0.49 s | 0.38 s | 0.24 s | 0.22 s | 0.08 s |
| Für Elise | 1.80 s | 1.65 s | 1.56 s | 0.49 s | 1.33 s | 0.23 s |
| Sur le fil | 1.65 s | 1.40 s | 1.28 s | 0.51 s | 1.07 s | 0.28 s |

In every "again" sample of the updated build the page came from the cache. For the built-in pieces the engraver was not loaded at all. For MXL files it was: the archive is still unpacked with the zip reader inside the OSMD bundle.

The longest task of a first opening of Für Elise fell from 3.45 s to 2.56 s at 4× CPU (1.43 s to 1.16 s unthrottled). What is left of it is OSMD's own layout and drawing, which the app cannot split.

## What a reopening still costs

A profile of reopening Für Elise at 4× CPU (2.8 s of sampled time with the profiler on, 1.96 s wall):

| Part | Sampled time |
| --- | ---: |
| Time the profiler gives to the browser, not to script (`(program)`). Not broken down further; it includes parsing the kept markup, style, layout and paint of the page, decompression and storage | 1.09 s |
| Putting the page back (`scoreSnapshotRestore`), of which 0.43 s is the first analysis of the score and 0.14 s of that the repeat route, which parses the MusicXML again | 0.75 s |
| Reading the MusicXML (`anReadXml`): 0.13 s parsing, 0.15 s reading notes | 0.36 s |
| Showing the player (`anSetScreen`, mostly the first forced layout on focus) | 0.22 s |
| Library metadata for a file opened through the file input: one more parse of the MusicXML. A score opened from its library row skips it | 0.13 s |
| OSMD, for unpacking the MXL archive | 0.08 s |

The page of a 900-note score is a large SVG tree. Building it and laying it out is now the largest single cost, and the browser pays it whether the engraver or the cache produced the markup.

Follow-ups this points to, none of them done here:

1. Draw only the pages near the viewport (the "first page first" option of the proposal), or let the browser skip off-screen pages with `content-visibility`. Both change what the player may measure and need the golden layout checks.
2. Keep what the import derives from the MusicXML (notes, measures, repeat bars) next to the engraving, so a reopening does not parse and read the file again. The repeat route alone parses the text a second time on every opening.
3. Unpack MXL archives with the browser's own deflate stream, so a reopening does not load the OSMD bundle.

## Start-up

Today route, cold and warm navigation. "Ready" is the first frame with piano keys after the start-up marker is removed.

| Profile | Ready cold, reference | Ready cold, updated | First paint cold, reference | First paint cold, updated | Ready warm, reference | Ready warm, updated |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Pixel 5, 4× CPU, 1.6 Mbit/s, 150 ms | 4.86 s | 4.23 s | 1.33 s | 1.51 s | 0.79 s | 0.75 s |
| Same, service worker installing | 3.70 s | 3.18 s | 1.30 s | 1.50 s | 0.78 s | 0.68 s |
| Pixel 5, 4× CPU, faster link | 1.36 s | 1.19 s | 0.43 s | 0.45 s | 0.65 s | 0.64 s |
| Desktop, no throttling | 0.21 s | 0.19 s | 0.10 s | 0.10 s | 0.12 s | 0.11 s |

On the slow link the app is ready 0.5 to 0.6 s earlier, and the first paint is 0.2 s later: the chunks fetched early share the link with the stylesheet. A cold visit transfers 80 kB less (650 kB against 730 kB), the latin-ext font.

These are test-surface builds, which make more requests at start than the published site; the reference and the updated build are the same kind. `npm run perf:baseline` was not run: it needs the Chromium revision pinned by the project's Playwright, which this environment does not have.

## Where the first estimates were wrong

The proposal that preceded this work expected 25 to 30 % from the clean-ups and a far larger gain for reopening than a kept page turned out to give. Measured: 9 to 26 % and 1.4 to 3.2 times. Two of its claims did not hold up under a profile:

- The 8,237 `getBoundingClientRect` calls of an opening cost about 13 ms together. The cost was a handful of forced style and layout passes caused by writing root custom properties between measurements.
- "Memoise the markings" was a regular-expression compilation cost, not a repeated-work cost.

## Checks

Kept and fresh pages were compared in the browser tests (`tests/e2e/engraving-cache.spec.mjs`): the markup, the bound noteheads and their spellings, the geometry, the markings and the notehead boxes of a restored page equal those of the page the engraver drew, and a restored page that is drawn again (other look, view, zoom) equals a fresh drawing with the same settings once the engraver's running element numbers are removed.

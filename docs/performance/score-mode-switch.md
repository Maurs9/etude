# Score mode switching during playback

Reference checkout `c86242c` and a build with the score-player changes, both served locally in Chromium 156. The following are individual smoke runs with a Pixel 5 viewport and 4× CPU slowdown. The timer starts when the mode is requested and ends at the first animation frame with completed score geometry. The second Continuous switch follows a return to Fit width. Treat the numbers as examples from this host.

| Score | First Continuous, reference | First Continuous, updated | Return to Continuous, reference | Return to Continuous, updated |
| --- | ---: | ---: | ---: | ---: |
| Dense synthetic score, 3,360 notes | 3.07 s | 5.01 s | 2.21 s | 0.53 s |
| Sur le fil | 2.17 s | 3.34 s | 1.21 s | 0.21 s |
| Für Elise | 3.82 s | 3.79 s | 1.96 s | 0.27 s |

The first switch pays for a separate renderer. On the dense score, the extra OSMD load took about 1.02 s, layout took 0.98 s, and drawing the continuous system took 0.90 s. A return to a cached layout performed no OSMD load, layout, or drawing. The dense trial's JavaScript heap after collection grew from 36.6 MB before switching to 61.5 MB after the cache trial. That total includes other state created during the session. At the time of this measurement, the cache held one inactive renderer. The next section describes the current limit.

On the dense score, the first switch scheduled 47 attacks more than 10 ms late on the reference build and 15 on the updated build. The maximum observed scheduling delay fell from 1.74 s to 0.50 s. The controlled-clock test also checks that the lookahead stops at a chord that would exceed the voice budget and the regular tick resumes at that same chord. These measurements describe Web Audio scheduling. Physical playback and touch checks are tracked in the device runbook.

The first Continuous render of Für Elise spent 1.29 s in pedal correction on the reference build and 0.53 s on the updated build. On the updated build, collecting obstacle geometry took 95 ms and placing the marks took 429 ms. The geometry and piano recording golden files stayed the same.

## Keeping every visited mode

The single cache entry only helped when switching straight back to the previous mode. Rotating through Fit width, Page and Continuous redrew every view. Each visited mode now stays ready until the score, look, zoom or sheet width changes. The cache keeps two inactive renderers, or one when the browser reports less than 4 GB of device memory.

Measured on a synthetic presto with 4,800 notes and 150 bars, similar to Moonlight Sonata, 3rd movement: 16th-note arpeggios over eighth-note octaves, two staves, four sharps, cut time, pedal marks and a system break every four bars. Chromium 158 at 1440 × 900. The timer runs from `scoreSetView` until the frame after the new layout's geometry is ready. These are single runs of the sequence Fit width, Continuous, Page, Fit width, Continuous, Page after opening in Page.

| Switch | Reference `7bb279a`, no throttling | Updated, no throttling | Reference `7bb279a`, 4× CPU | Updated, 4× CPU |
| --- | ---: | ---: | ---: | ---: |
| First Fit width | 1.45 s | 1.76 s | 8.21 s | 7.74 s |
| First Continuous | 1.31 s | 1.22 s | 6.72 s | 6.05 s |
| Later switches | 1.10–1.78 s, or 0.12 s for a direct return to the previous mode | 0.10–0.13 s | 5.87–9.11 s, longest task up to 5.4 s | 0.58–0.65 s, longest task 0.14 s |

The remaining cost of a cached switch is mostly layout of the reattached SVG (`scrollTo` forcing a reflow, 76 ms in the profile). The first visit to a mode still loads a renderer (about 0.35 s, 0.28 s of it parsing the XML), draws progressively (about 0.43 s) and corrects pedal and fingering marks (about 0.40 s).

## Background preparation

The first visit to each mode still drew the whole score while the user waited. When the score is idle, the views it is not showing are now drawn one at a time on a hidden copy of the panel, which has the same classes, width and look. They are stored with the cached views, up to the cache limit, so the first switch is a swap. The work starts 1.2 s after the visible layout finishes. It also waits for 1.5 s without a tap, key or wheel, and runs in idle callbacks. Its steps stop as soon as playback or practice starts, the window size or panel width changes, the zoom or look changes, a new score opens, or the visible layout redraws. A prepared view records the window it was planned for, so after a resize it is not swapped in without a new plan. A Page view planned on the other side of the short-landscape margin rule is prepared again. A view that cannot be prepared, for example one with an unplaced pedal mark, is left to the visible switch, which reports the error as before.

The prepared views were compared with views drawn by a visible switch on the pedal, Für Elise, Sur le fil and Bach fixtures and on the synthetic presto, in Fit width, Continuous and Page, on paper and at night. The SVG markup was identical once the auto-generated `vf-auto` and cursor-image ids were normalized. The note bindings, geometry, symbols, pedal state and layout signature matched too.

On the synthetic presto, the page was left idle after opening in Page until both other views were ready, about 15 s without throttling and 45 s at 4× CPU. The table then shows the first switch to each mode. The reference values are the visible switches from the table above.

| First switch | Reference, no throttling | Prepared, no throttling | Reference, 4× CPU | Prepared, 4× CPU |
| --- | ---: | ---: | ---: | ---: |
| Fit width | 1.45 s | 0.18 s | 8.21 s | 0.74 s |
| Continuous | 1.31 s | 0.19 s | 6.72 s | 0.83 s |

Preparing both views cost 2.2 s of main-thread work in 10 long tasks without throttling and 9.9 s in 16 long tasks at 4× CPU. The longest tasks were 0.30 s and 1.29 s. These are loads of the new renderer, which OSMD cannot split. This is why the work waits for a pause in input. A tap that arrives during such a task still waits for it to finish.

While a view is being prepared, a thin bar along the top of the stage still shows any visible engraving. It appears after 0.3 s, so swaps never flash, and animates only `transform` and `opacity`. With reduced motion it stays still.

## Separate measurements

- The sticky header blur A/B produced the same 16.7 ms median frame interval in both states during the scroll probe.
- A single throttled Explore boot without a service worker took 13.88 s cold and 1.91 s warm. The separate unthrottled-network service-worker run reached the app at 2.57 s, control at 3.21 s, and an offline reload at 1.74 s. These profiles have different network conditions.
- Four-at-a-time piano warming did not produce a consistent gain over the 13-request warmup in the four-trial comparison. The warmup policy was kept.
- On generated 100 and 220 Hz tones, the pitch detector's median at 4× was 3.1–3.4 ms at 48 kHz and 12.0–12.9 ms at 96 kHz. Voice exercise drawing and microphone delivery were outside this probe.
- Warm difficulty ratings from compressed MusicXML took about 0.78–0.91 s end to end. Extracting notes with difficulty metadata from the unpacked Für Elise XML took 0.48–0.51 s, including the DOM parse. Parsing a 3,600-note synthetic MIDI file took 20–25 ms. These timings leave a case for profiling and moving pure difficulty calculation separately.

# Device smoke check

Run this on the Android phone after a release that changes storage, the service worker, audio or MIDI.
It takes about 15 minutes. Automated tests can't cover these, because they need the real phone and piano.

Before you start, open **Settings → Your data → Diagnostics** and tap **Copy**. Paste the text into your notes, so you can compare before and after.

## Install and offline

1. Open https://maurs9.github.io/etude/etude.html in Chrome while online. Wait until **Settings → App & screen** says the app works offline.
2. Install it (Chrome menu → **Install app**). Open it from the home screen icon.
3. Check that Diagnostics shows `Display: installed app`. With a score playing, launch the **Scores** shortcut from the home screen and verify that the catalog opens and playback stops. Repeat while **Voice → Open in Pieces** is still loading a recording and verify that the catalog stays open.
4. Turn on Airplane mode. Close the app fully and open it again. Check that Today, Learn and a drill all work.
5. Still in Airplane mode, change the language in Settings and check that the new language loads. The app installs English and the language in use first and the other languages after; with Data Saver on, a language that was never picked is only available online.
6. Turn Airplane mode off.

## Storage and backups

1. In Diagnostics, check `Storage:`. On an installed app, Chrome usually shows `persisted` after your first tap. `best-effort` means Chrome may clear progress when space runs low, so export more often.
2. Answer a few review questions. Check that **Settings → Your data → Automatic backups** lists a `daily` copy for today.
3. Tap **Export**. Check that the file downloads and that **Backup** now shows today's date.
4. On Progress, tap **Reset progress** and confirm. Then restore the `before reset` copy in Settings. Check that your reviews are back.
5. On a disposable profile in the installed app, import a score into **My Library** and wait for its five difficulty values. Favorite the piece, add a note, and stop at a later measure. Use **Settings → Your data → Backup → Export**, then **Import** that file in another disposable profile. Confirm progress, favorites, notes, and difficulty values match, and tapping the title resumes from the saved measure.
   On a physical device, check that **Choose files** can select multiple scores and that **Choose folder**, where available, imports scores in subfolders and skips unrelated files. Cancel a picker and confirm the library is unchanged.
6. Update a disposable installed app that previously used a difficulty calibration profile. Import an older library-only backup through **Settings → Your data → Backup → Import** and verify its scores are recalculated with the built-in model. For a score without a written tempo, use **Set BPM**, save the recalculated rating, and confirm it survives a reload.
7. Reimport a MusicXML or MXL score previously saved as “Untitled score” and “Composer / arranger” with real printed credits. Verify that there is still one entry, the printed credits appear, and its favorite and practice checkpoint survive a reload.

Kept engravings follow-up (physical Android/TWA and iOS PWA pending). In the installed app, open an imported score in Pieces and leave the page untouched for about ten seconds. Close the app fully, open it again and open the same score: it should appear without the long wait of the first opening, and playback, note selection and the explanations of markings should work as before. Zoom in once and check that the page is drawn again at the new size. Rotate the phone and check that the score is drawn for the new width. Delete a score from **My Library**, then open another one and check that it opens and plays. After the app updates to a new `App version`, the first opening of each score takes the long wait once more; that is expected.

## Update while open

1. Leave the app open on Today. Deploy a new build to GitHub Pages.
2. Switch to another app and back. Reload when you are ready.
3. Check that `App version` in Diagnostics changed and that your progress is still there. On a disposable profile with a save failure in an older tab, check that exporting after the new version saves preserves the newer progress record.

## Sound after switching apps

1. Start the metronome or a drill with sound. Switch to another app for 30 seconds, then come back.
2. Tap once. Check that sound plays. If the banner says sound is off, tap **Turn sound on** and note it.
3. In Voice, start recording after switching back from an app that uses audio. Confirm that pitch detection starts once audio is available. If audio remains blocked, check that Étude reports the failure and the microphone indicator turns off. Retry once audio is available.

Practice hints follow-up (physical iOS PWA and Android TWA pending). In Practice, open a chord hint in **By ear**. Listen once, then tap **Show keys** and check the sequence against the sound. In **Scales and arpeggios**, check that the finger numbers follow the sounding notes. Hide the keyboard during a demonstration and confirm that the saved dock preference is restored when the preview ends. While a preview is playing, switch topics, close the panel and repeat after switching apps. Check that the preview does not resume from a late audio unlock. Browser tests exercise playback scheduling and keyboard marks. Use the built-in speaker and a Bluetooth output to check audible synchronization on a device.

Interval song hints (physical Android/TWA pending): open Practice → Intervals → Song hints with the piano dock visible. Play an ascending and a descending song from the same reference note. On the first play after opening the app, listen for both opening attacks. Check that the first two notes stand out and that the quieter notes are still easy to follow. The dock should follow the melody, and closing Song hints or pressing Hear should clear the previous highlights. Repeat with the phone speaker and Bluetooth audio.

Chord diagram follow-up (physical iOS PWA and Android TWA pending). Open a chord card in Practice, play its comparison, and verify that the mini keyboard and staff switch together when the second chord sounds. Repeat with built-in and Bluetooth audio, then close the card mid-playback and check that the sound stops and the diagram returns to the card’s chord.

Progression and technique diagrams (physical iOS PWA and Android TWA pending). Open the jazz cadence in Practice and check the selected chord, bass staff and mini keyboard together while the progression sounds. Play the bass and resolution separately and select an individual chord. Open the common major-scale technique card in C, compare the right-hand passage with the full run, and check that the digit on the mini keyboard matches the sounding note. Switch hands and close the card during playback. Repeat with device speakers and Bluetooth audio.

Metronome-only practice (physical audio pending): in Pieces → Practice, enable Metronome only and play with the score through a full measure and an A–B loop. Listen for the accented downbeat and check that live keys remain audible while the score's automatic notes are silent.

## MIDI

1. **USB:** connect the piano's USB-to-Host port with a USB-C cable. Check that Diagnostics lists the piano under `MIDI:` and that keys light up in Explore.
2. Unplug the cable for 5 seconds and plug it back in. Note whether the piano is picked up again without opening Settings.
3. **Bluetooth:** in **Settings → Bluetooth MIDI (direct)**, connect the piano. Play a scale in Explore.
4. Turn the piano off and on. Note whether it reconnects by itself, and how long it takes. Cancel a pending Bluetooth connection, reconnect the same piano and check that the first key press registers once. Disconnect again and check that no keys remain held.

MIDI auto-reconnect warm-up (physical USB MIDI pending). Use Chrome on Android with remote DevTools and grant MIDI permission before the check. Wait for the service worker to finish installing or updating and confirm that the offline copy is ready. With the piano connected, reload on Today and filter the Network panel for MP3s. Check that the piano appears in the MIDI status and that the page requests no samples before the first note. Play a note, check that the sample requests start, and listen for sound from Chrome. If Chrome displays **Turn sound on**, record whether the first note was audible, tap the button, and verify sound on a second note. Repeat the reload with the piano unplugged and check for zero sample requests. Use the Initiator column to identify any service-worker precache requests.

## Record the result

Cursor/audio sync follow-up (physical Android/TWA pending): use the reported Tchaikovsky score at 70% speed. Check the cursor against sounding noteheads after rests, at the last note of each system, through repeats, after pause/resume, and after a live speed change. Check that speed changes between engraved notes are gradual, without stopping at every note or animating across a repeat/system jump. Repeat with the built-in speaker and wired/Bluetooth audio separately, including switching outputs during playback. Browser tests verify engraved positions at scheduled Web Audio onsets and simulate delayed output through a repeat. A device recording is needed to measure physical output latency and display refresh.

While listening to a dense score, switch from Fit View to Continuous and back. Repeat the switch midway through a passage with chords and sustain. Check for delayed or missing attacks, pause or seek while the new layout is loading, and check that the cursor lands at the current position. Compare the first switch with a return to a previously displayed mode. Repeat on the built-in speaker and Bluetooth. Then cycle Fit width, Page and Continuous several times on a low-memory Android phone: after each mode's first visit, switches should be immediate. Check that the app is not reloaded in the background and that memory use stays stable. Open the score, wait a few seconds without touching it, then switch modes for the first time: the switch should be immediate. Tap Play straight after opening a dense score and check that playback starts without a delay. Background preparation waits for a pause in input but cannot interrupt the renderer once it starts loading. Browser tests use a controlled clock for lookahead and do not measure physical output.

Mode switch follow-up (physical low-memory Android/TWA pending). Open a score in Fit width on a phone that reports less than 4 GB, wait a few seconds, start Listen and switch to Continuous: the switch should be immediate. Go to Page and back, wait, and check that Page is now the immediate one. During a first switch, tap Stop while the old score is still shown and check that playback stops at once. Play a passage with low bass notes (below the C an octave under middle C) through a first switch and listen for late or missing bass attacks, with the built-in speaker and Bluetooth. Browser tests check the order of preparation, the pause before drawing and the recordings kept for upcoming notes; they do not measure physical output.

Falling notes follow-up (physical device pending). Play a MusicXML score with a repeat and alternate endings at 70%, then loop two bars with A–B. Check that the upcoming notes already show the next played passage and reach the keyboard as they sound. Repeat with the phone speaker and a Bluetooth output.

Score touch tools follow-up (physical Android/TWA pending): open a score in Pieces. With Navigate active, drag with one finger and tap a note. Switch to Select and circle notes with one finger, then try rectangle selection. During an unfinished lasso, add a second finger: the lasso must disappear and the previous selection must remain. Pan and pinch with two fingers; confirm the score visibly grows/shrinks, including page and continuous layouts. Lift one finger and continue moving: navigation must continue until both lift. The next one-finger gesture must use the still-active tool. Repeat in fullscreen, after rotation, and with a stylus if available. Browser tests use Chrome touch emulation and do not verify a physical APK.

Performance timeline follow-up (physical device pending): play a MusicXML score through repeats and alternate endings. Confirm that the elapsed clock and progress move forward while the engraved cursor returns to the repeated bar; change speed during playback, pause/resume, seek into the second pass, then close and reopen from My Library. Verify the same occurrence is restored, including offline and after a library backup transfer. In Wait for me, progress freezes while awaiting keys; loop clocks show the loop duration and the pass counter advances only on a repeat. Check final rests and MIDI/audio synchronization on the real piano.

Wait-for-me chord follow-up (physical MIDI pending): verify a normal chord requires fresh attacks within 150 ms with all required keys physically held. Press/release its notes successively, then assemble it slowly while holding: neither should pass. Sustain pedal must not replace released keys; extra wrong held keys must block validation, while written sustained notes and the unpractised hand remain allowed. Check marked arpeggios, any-octave mode, USB/Bluetooth input timestamps, disconnection and partial-chord pause/resume.

Sight-reading Step by step (physical USB and Bluetooth MIDI pending). Play a score with simultaneous notes in both hands. Strike and release the keys separately, with and without sustain, and then strike them over 150 ms apart while holding them. The current step should stay highlighted. Strike the keys together and check that both notes are marked and the next step is highlighted.

Wait-for-me repeat follow-up (physical MIDI pending): with both hands selected, verify that an incomplete chord keeps the cursor stopped, a wrong note does not release it, and a full chord resumes playback. Repeat the passage through a printed repeat and a selection loop: every pass must ask for the notes again. Check pause/resume and disabling Wait for me during playback with the real piano; browser tests use synthetic input.

Repeat playback follow-up (physical piano pending): import a MusicXML score with a backward repeat, play through the jump with sound and MIDI, pause/resume on each pass, and check that the blue line returns with the audio. Check pedal releases at the jump, alternate endings, and both page and continuous views. Automated tests cover the scheduler and repeat order, not physical audio timing.

Imported MIDI sustain (physical audio pending): press the sustain pedal while holding a note. Release the key, keep the pedal down briefly, then release it. Import that MIDI and check that the written note ends at key release and the sampled sound continues until pedal release. Repeat with a second channel without sustain and confirm its note stops at key release. In a MIDI editor, place a key release and a pedal press at the same tick. Compare both event orders and check that only the key released after the pedal press sustains.

Imported-piece practice scoring (physical USB and Bluetooth MIDI pending). Play a MusicXML score with a pedal press, change and release, then repeat with a MIDI file containing CC64. Check that an extra key lowers the note score, and that a missed pedal release lowers the separate sustain score. Repeat at reduced tempo and in Wait for me. Check that the sustain score is absent when playing with the on-screen keys or when the file has no pedal information.

Score fullscreen follow-up (physical Android/TWA and iOS Safari still pending): in Pieces and Read, expand the score before Start and during playback, rotate the device, zoom and fit the width, and show/hide the keyboard. Exit using the visible button and the system Back/Escape gesture; the current run must continue. Complete a Read attempt and verify its result and Next controls appear. Check screen cutouts and navigation bars in the installed PWA/TWA. Browser tests cover layout, native-API rejection/fallback and lifecycle, but do not verify system bars or gestures on physical devices.

Sight-reading ledger write follow-up (physical device pending): on a disposable profile with a long Read history, finish several attempts in a row, then finish one while a second tab of the app is open on Read. Confirm each result and its stars, and that Read progress survives a reload, and that a progress backup exported afterwards restores the same attempts in another profile. Browser emulation measured the timings; it does not verify phone storage speed.

Sight-reading two-tab claim follow-up (physical device pending): open Read in two tabs or windows of the same profile, generate the same Assessment piece in both (same level and seed, or a level piece), and press Start in both as close together as you can. Confirm that only one tab runs the first-sight attempt, the other says the piece was already seen and offers practice, and the finished attempt keeps its result after a reload of both tabs. Repeat once on Safari (iOS) and once on Firefox, where the handover between tabs was not measured; desktop Chrome was measured in automated tests only.

My Library row reuse follow-up (physical device pending): with a library of several hundred scores, type in the search field and then clear it. Confirm every row returns in the chosen sort order, a favorite or rating changed while rows were hidden shows on return, an open edit draft survives, and the search field keeps focus and the on-screen keyboard. Browser emulation measured the timings; it does not verify a phone's responsiveness.

Performance follow-up (physical Android/TWA still required): play the first piano note immediately after opening, check that reverb joins without delaying the attack, then switch apps and return. Open a large score, resize/rotate while it is being drawn, and check the last measures, cursor, selection and audio in both page and continuous views. Browser emulation covers recovery and drawing completeness; it does not verify physical audio latency or Android battery use.

Write the date, the Diagnostics text and any step that failed in TODO.md under the device rollout item.

## Backup restore and calibrated sight-reading

- On two disposable browser profiles, transfer a progress export containing first-sight attempts and verify the destination shows the same attempt history after reload.
- On a real USB or Bluetooth MIDI piano, calibrate timing and start a first-sight piece with its first note. Check that the onset, held duration, and following notes align with the metronome and the result. Repeat using the Start button and its count-in.
- With a real MIDI piano, open an unplayed Book piece. Play its first note while Settings or Help is open and verify the attempt stays idle. Close the dialog and play the first note again to verify the attempt starts.
- On a disposable installed-app profile, finish a lesson or a first-sight piece, reset learning progress, then restore the pre-reset copy. Verify that the lesson, attempt, and exposure return after reload.
- On an installed Android PWA, interrupt the first offline download, then restore connectivity and retry from Settings. Once it reports offline availability, use airplane mode and verify that the app opens and the recorded piano plays. Repeat with an old tab left open while an update that changes the sample files activates.

### Practice and devices follow-up

- With a USB piano and a second input attached, disconnect the piano and reload while the other input takes over. Connect MIDI while the piano is still unplugged and verify that the other input works. Reconnect the piano and verify that it takes over again.
- Start timing calibration and dismiss Settings with Close and system Back. Repeat by switching apps during calibration or a Pieces count-in. Confirm that the scheduled clicks stop. Reopen and calibrate with a Bluetooth speaker to check that the saved offset matches the timing you hear.
- Save a low volume and distinct Room Ambience level, then close and reopen the installed app. Verify that the first note uses the saved level. In Voice, leave Drone enabled through a phrase, then tap New Melody and confirm that the sound and checkbox both turn off.
- In Voice, sing a slightly flat target and verify the upward hint. Revoke microphone access during Hum to notes and verify that the captured notes remain available. Re-enable permission and start recording again.
- Background a running rhythm drill on a phone and verify that it can be restarted without grading the interrupted round.

- On a disposable profile, export progress and restore it from the device file picker. Reopen a saved MIDI score after changing its grid and key, and verify the score uses those settings.
- On a phone, record both low and high notes in Hum to notes, then play several minutes with synth tones, sustain, and modulation. Verify that pitch tracking remains responsive and the held notes keep their vibrato while earlier voices end.
- Pitch detection now uses an FFT (physical check pending). On a phone and on a desktop with a 96 kHz audio interface, sing a low note near E2 and a high note near E5 in Sing and in Hum to notes, then hum softly and stay silent in a noisy room. Verify that the low and high notes register at the right pitch, soft singing is still followed, and noise and silence show no note. Browser tests compare the detector with the lag-by-lag definition but do not use a microphone.
- Put the device on the music stand and run a scale in Practice and an 8-bar piece in Read. Check from the bench that the notes, fingers and result are easy to read, and that the expanded piece shows whole on a laptop or tablet.
- Reconnect a USB piano whose port ID changes and verify that the previous device is selected by name. On a BLE piano, switch devices while connected and check that rapid chords still sound after reconnecting.
- With Keep screen awake enabled, switch to another app and return, then return to Étude through browser Back. Verify the setting reports the lock again. Disable it and verify it stays off.
- Connect a piano and open a level piece in Read that you have already played. Turn on **Read ahead**, start a run, and check that the cover moves with the bar being played and does not make the score stutter. On the first sight of a new piece no bar is covered.
- In Pieces, play When the Saints, Brahms Lullaby and Chopin's preludes Op. 28 No. 7 and No. 4 against a printed edition, and check notes, rhythm and upbeats by ear.
- In Practice, run a chord drill with a USB or Bluetooth piano connected. A right chord should open the next question once the keys are up; after a miss, play the notes shown and check that the drill moves on. Switch **Move on automatically** off and check that it waits for Next.
- In Voice, sing a held note with a wide vibrato in Note by note and in Phrase, and hum the same line in Hum to notes. The note should be accepted at its centre and stay one note. Repeat a phrase with Bluetooth headphones and check that the cursor follows the clicks you hear.
- Turn a phone sideways in Read and play a two-hand piece. Both staves should be whole on the screen. In Pieces, use Wait for me on a score with grace notes and trills and check that playing them, or leaving them out, is not counted as a mistake.
- Finish a Today session with a piano connected and press the sustain pedal on the summary. Another session should start.

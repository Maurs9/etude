# Étude: review final înainte de lansare

Data: 2026-12-14. Bază: `main` la `43fd7bf` (versiunea 0.9.1), ramura de lucru `claude/funny-hopper-vqbmx2`.
Faza 1 (review) a fost doar citire: niciun fișier din repo nu a fost modificat. Acest document este rezultatul fazei 2 (consolidare) și așteaptă aprobare înainte de orice remediere.

Actualizare 2026-12-15: toate cele cinci loturi au fost aprobate și aplicate. Rezultatele, validarea și riscurile rămase sunt în secțiunea 9; secțiunile 1–8 descriu starea de dinaintea remedierii.

Scop: găsirea și repararea bugurilor, îmbunătățirea performanței și finisarea interfeței, fără funcții noi și fără schimbări ale funcționalității de bază.

## 1. Rezumat

- Opt agenți au lucrat în paralel, fiecare pe o zonă îngustă: buguri (patru zone de cod), performanță, calitatea codului, UI/UX și accesibilitate.
- Au rezultat 59 de constatări: 3 cu impact mare, 20 cu impact mediu și 36 cu impact mic. Două perechi se suprapun (UX-11 cu AX-09, UX-04 cu AX-02), deci sunt 57 de probleme distincte.
- Nu s-a găsit niciun bug care să blocheze un flux principal. Cele mai importante trei probleme sunt:
  - **BS-01:** butonul „Restore backup” din notificarea de progres ilizibil poate restaura o copie aproape goală în locul ultimei copii bune.
  - **PF-01:** cu o partitură din bibliotecă deschisă și pusă pe pauză, fiecare mutare redesenează toate rândurile din My Library, deși lista este ascunsă.
  - **UX-01:** în Explore, pe desktop, numele acordurilor apar tăiate („D…”, „A…”).
- Zona de citire la prima vedere (Read și `src/sight-reading`) nu are niciun bug confirmat, după două treceri.
- Propun cinci loturi de remediere (48 de constatări) și amânarea a 11 constatări (secțiunea 5).

### Cine a făcut ce

| Parte | Cine | Model |
| --- | --- | --- |
| Buguri: shell, salvare, dispozitive (`BS`) | subagent | Opus |
| Buguri: partituri și bibliotecă (`BC`) | subagent | Opus |
| Buguri: citire la prima vedere (`BR`) | subagent, două treceri | Opus |
| Buguri: exersare, voce, lecții, explorare (`BT`) | subagent | Opus |
| Performanță (`PF`) | subagent | Opus |
| Calitatea codului (`CQ`) | subagent | Sonnet |
| UI/UX (`UX`) | subagent | Sonnet |
| Accesibilitate (`AX`) | subagent | Sonnet |
| Consolidare, verificare, plan | orchestrator | modelul sesiunii |

### Starea testelor înainte de orice modificare

| Verificare | Rezultat |
| --- | --- |
| `npm run typecheck` | trece |
| `npm run lint` | trece |
| `npm run test:unit` | 1.050 de teste trec (cu istoricul git complet; pe o clonă superficială pică `split-etude.test.mjs`) |
| `npm run test:i18n` | trece |
| `npm test` (site construit, proiectele `app` și `sw`) | 1.127 trec, 11 sărite (cer fișiere locale de partituri), 1 eșuat prin timeout |
| `npm run test:dev` | nerulat încă; îl rulez după primul lot |

Testul eșuat este `tests/e2e/sight-reading/claim-races.spec.mjs:33`. Rulat singur trece, dar durează 58 s dintr-o limită de 60 s. Este sensibil la încărcarea mașinii (rula în paralel cu cei opt agenți), nu o regresie.

## 2. Cum se citește lista

- **Impact:** Mare = pierdere de date, conținut inutilizabil sau sacadare vizibilă într-un flux principal. Mediu = rezultat greșit sau barieră reală într-un caz realist. Mic = caz rar sau finisaj.
- **Efort:** S = sub 20 de linii într-un fișier. M = un modul plus test, sau text nou în 7 limbi. L = mai multe module.
- **Verificat:**
  - `cod` = am citit eu codul citat și se confirmă.
  - `captură` = am deschis captura de ecran a agentului.
  - `repro agent` = agentul a reprodus problema cu un script; eu am citit codul.
  - `agent` = am doar dovada agentului; verific înainte de remediere.
- **Lot:** lotul propus în secțiunea 4, sau `amânat` (secțiunea 5).

## 3. Lista consolidată

Sortată după impact, apoi după efort.

### Impact mare

| ID | Zonă | Fișier:linie | Problemă | Dovadă | Impact | Efort | Remediere recomandată | Verificat | Lot |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| PF-01 | Performanță: My Library cu o partitură deschisă pe pauză | `src/features/score-player/index.ts:283` | Fiecare salvare de poziție făcută pe pauză recitește toată biblioteca din IndexedDB și redesenează toate rândurile catalogului ascuns. | `anLibraryFlush` amână reîmprospătarea doar când `SCORE.playing`. Măsurat de agent pe 1.000 de partituri: 3 mutări pe pauză = 3 citiri complete și 84.420 de modificări DOM (circa 28.000 per mutare), cu sarcini lungi de 98 ms și 67 ms la CPU 1× (orientativ). | Mare | S | Amânarea să depindă doar de ecran: `if (pending.length && anScreen !== 'catalog') anLibraryStale = true;`. `anSetScreen('catalog')` reîmprospătează deja când `anLibraryStale` e setat. Măsurare: scriptul agentului `libpause3.cjs 1000`, înainte și după. | cod | 2 |
| UX-01 | Explore: jetoanele „Chords in this key” | `src/styles/explore.css:48`, `:55` | Pe desktop, în așezarea pe două coloane, numele acordurilor sunt tăiate: „D…”, „A…”. | Captura `chips_desk.png` (1280×800, EN, Do major). Jetoanele au 35 px la 1280 și 31 px la 1200; „Dm” are 29 px într-o cutie de 25 px. | Mare | S | Fără elipsă pe `.cof-chip b` și `padding:6px 0`, sau 4 coloane între 1000 și 1400 px, cum face deja `explore.css:87` pe ecrane înguste. | captură + cod | 4 |
| BS-01 | Salvare: recuperare după progres ilizibil | `src/app/shell-controls.ts:536`, `src/app/persistence.ts:378-381` | Butonul „Restore backup” alege cea mai nouă copie care nu e `unreadable`. După carantină, prima salvare cu progres creează o copie `daily` a stării noi, aproape goale; dacă registrul de citire are deja încercări, asta se întâmplă chiar la pornire. Restaurarea aduce atunci starea goală, nu ultima copie bună. Pe zilele următoare, fereastra de 3 copii zilnice poate scoate și copiile bune. | `storeRestore(STORE.snaps.find(x => x.reason !== 'unreadable')?.id)`; `storeDaily` nu ține cont de `STORE.unreadable`. Reprodus de agent: copie zilnică de ieri cu `totalReviews` 50, `ptt-v3` corupt, un răspuns, Restore: s-a restaurat `totalReviews` 1. Niciun test e2e nu acoperă `storeNoteRestore`. Agentul l-a notat Mediu; eu îl ridic la Mare pentru că e pe calea de recuperare a datelor. | Mare | M | Să se rețină momentul carantinei; `storeNoteRestore` să aleagă cea mai nouă copie mai veche decât acel moment. `storeDaily` să nu ruleze cât timp `STORE.unreadable` e setat. Test e2e care repetă scenariul. | cod + repro agent | 1 |

### Impact mediu

| ID | Zonă | Fișier:linie | Problemă | Dovadă | Impact | Efort | Remediere recomandată | Verificat | Lot |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BT-01 | Explore: cifre romane în tonalitate minoră | `src/features/explore/index.ts:418-421`, `src/domain/theory.ts:474-507` | În context minor, acordurile pe treapta a 6-a urcată primesc bemol: în La minor, F♯dim apare „♭vii°”, F♯m „♭vii”, F♯ major „♭VII”. | Explore folosește doar minorul natural și cel armonic; `preferFlat` din `romanFor` e scris pentru scara majoră. Reprodus de agent cu un script node. | Mediu | S | Treapta să se citească „♯vi” (♯vi°, ♯vi, ♯VI), fără nicio schimbare pentru tonalitățile majore și pentru celelalte trepte minore. Test unitar pe toate cele 12 rădăcini × 2 moduri. Alternativă: „vi°”, după modelul „vii°” existent (vezi decizia D1). | cod | 2 |
| PF-02 | Salvare: copia zilnică automată | `src/app/persistence.ts:378` | La fiecare deschidere a aplicației, prima salvare reconstruiește backupul complet și deschide IndexedDB, chiar dacă există deja copia zilei. Apoi anunță celelalte taburi, care recitesc toate copiile. | `STORE.snapDay` pornește de la `-1` și e setat doar după `storeDaily()`. La plafonul registrului (2,59 M caractere) costul măsurat în repo e circa 15 ms la CPU 1× și 75 ms la 4×. | Mediu | S | În `storeRefresh`, după `listSnapshots()`, `STORE.snapDay = todayN()` când `!needsDailySnapshot(STORE.snaps, todayN())` (funcția există, dar aplicația nu o folosește). Test unitar: a doua salvare din aceeași zi nu construiește backup. | cod | 1 |
| AX-01 | Accesibilitate: simboluri din partitură | `src/domain/score-symbols.ts:211-215` | Simbolurile (bară, cheie, armură, tempo, alterații) au `aria-label` pe un `<g>` fără `role`, deci numele poate să nu fie expus. Fiecare e și oprire de Tab (14 până la 42 pe piesă). | axe `aria-prohibited-attr` ×12. WCAG 4.1.2. | Mediu | S | Doar `role="img"` lângă etichetă. Opririle de Tab rămân: prin ele ajunge tastatura la explicația simbolului. Agentul propunea `tabIndex=-1`, dar asta ar scoate o funcție existentă. | cod | 3 |
| AX-02 | Accesibilitate: contrastul marginilor și al textului implicit | `src/styles/etude.css:1248`, `:1265`, `src/styles/score-library.css:82` | Câmpurile și listele folosesc `--line` în loc de `--ctl-line`; textul implicit din glosar are griul browserului. | Margine față de card: 1,4:1 pe temă deschisă, 1,2:1 pe temă închisă. Text implicit: 3,77:1 pe temă închisă. WCAG 1.4.11, 1.4.3. | Mediu | S | Cele trei margini pe `var(--ctl-line)`; `::placeholder{color:var(--muted);opacity:1}`. | cod | 3 |
| UX-04 | Learn: lista de capitole `#learnPick` | `src/styles/etude.css:1248` | Lista nu are săgeată și arată ca un câmp de text. | `background` prescurtat șterge imaginea săgeții; `padding:8px 10px` scoate spațiul din dreapta. Aceeași regulă ca la AX-02. | Mediu | S | `background-color:` și `padding:8px 30px 8px 10px`. Se repară împreună cu AX-02. | cod | 3 |
| AX-03 | Accesibilitate: focus după intrarea într-un ecran | `src/features/read/reading-drills.ts:1345`, `src/features/score-player/index.ts:549-555` | Când butonul apăsat dispare, focusul cade pe `<body>`: la pornirea unui exercițiu de citire și la deschiderea unei piese. | `activeElement` este BODY; primul Tab merge la linkul de salt. Today, Practice și „Start today's set” o fac corect. WCAG 2.4.3. | Mediu | S | După `rdStart`, focus pe titlu sau pe primul răspuns. În `anSetScreen('player')`, focus pe `#an-back`. | agent | 3 |
| AX-05 | Accesibilitate: inel de focus pe clapele albe, temă închisă | `src/styles/etude.css:1451` | Inelul auriu pe clapă crem are circa 1,9:1; se vede doar arcul de jos. | `#d4ae64` pe `#fdf6df`. Tema deschisă și clapele negre sunt în regulă. WCAG 1.4.11, 2.4.7. | Mediu | S | `.key.white:focus-visible{outline-color:#1e4266; outline-offset:-3px}`. | cod | 3 |
| UX-02 | Practice: configurare, desktop | `src/styles/practice.css:24` | Titlul „HOW TO ANSWER” stă cu 16 px mai jos decât „KEY” de lângă el. | `:first-child` nu se potrivește niciodată: primul copil e `#pr-prog-split`, ascuns. | Mediu | S | `:first-of-type` în acel selector. | captură + cod | 4 |
| UX-03 | Pieces: My Library goală | `src/features/score-library/library-view.ts:84`, `:188`, `:259-263`, `:1068` | O bibliotecă goală arată „My Library (0)” restrânsă; deschisă, arată căutare, sortare și cinci filtre pentru zero partituri, iar „No scores yet” vine la sfârșit. | Capturile `lib_phone_empty.png` și `lib_phone_empty_open_full.png`. | Mediu | S | Bara de unelte ascunsă cât timp nu există partituri; mesajul de gol primul; secțiunea deschisă implicit când e goală. | captură | 4 |
| UX-05 | Read: „Today's set”, germană, telefon | `src/styles/read-home.css:64` | „Herausforderung” se rupe în mijlocul cuvântului pe 3 rânduri. | Captura `s_read_phone_light_de_data_p1.png`; cutie de text de 46 px. | Mediu | S | La ≤380 px: font 10 px, `padding:4px 1px`, `hyphens:manual`, `overflow-wrap:normal`. | cod | 4 |
| UX-06 | My Library: rezultatul importului | `src/styles/score-library.css:14`, `:104` | După un import eșuat, „Failed: 1” și motivul au același gri ca indiciile. | Captura `lib_phone_filled_p1.png`. | Mediu | S | Culoare de eroare și margine stângă pe `#library-failures`; rând de stare mai apăsat când raportează eșecuri. | agent | 4 |
| CQ-02 | Cod mort: „limita tipată a vederilor” | `src/domain/views.ts:23-66`, `:83-95`, `:886-912`; `src/domain/view-contracts.ts` | Un grup de tipuri și funcții nefolosite (`ViewRuntimeBoundary`, `viewRuntime`, `getSurface` și altele). Comentariul fișierului îndeamnă codul nou să le folosească. | Căutarea fiecărui nume în `src`, `tests`, `scripts` găsește doar `views.ts`. | Mediu | S | Șterse declarațiile și `view-contracts.ts`; corectat comentariul. | cod | 5 |
| CQ-03 | Nume duplicat | `src/types/architecture.ts:1-12`, `src/domain/notation.ts:99`, `src/domain/views.ts:860` | Două tipuri diferite se numesc `AppLanguage` (2 limbi și 7 limbi). `BootState` și `isAppLanguage` nu au utilizatori. `Window.__etude` e declarat de două ori. | Căutare în `src` și `tests`. | Mediu | S | `notation.ts` folosește `InterfaceLanguage`; șterse `BootState` și `isAppLanguage`; o singură declarație globală. | cod | 5 |
| CQ-06 | Duplicare: escapare HTML | `src/features/learn/index.ts:26`, `learn-staves-and-demos.ts:25`, `src/features/practice/accompaniment.ts:12`, `src/app/shell-helpers.ts:95`, `src/domain/technique-drill.ts:45`, `src/domain/score-types.ts:173` | Aceeași funcție de escapare e copiată de 5 ori; a șasea (`xmlEsc`) escapează și `'`, deci copiile diferă deja. | Căutarea `&amp;` în `src` găsește exact aceste 6 locuri. Azi nu există atribut cu ghilimele simple construit cu ele. | Mediu | S | O singură `escapeHtml` care escapează și `'`, importată în cele 5 fișiere; `xmlEsc` o apelează. Rezultatul pentru utilizările actuale nu se schimbă. | agent | 5 |
| CQ-07 | Duplicare: generator cu sămânță | `src/sight-reading/generator.ts:36`, `melody.ts:41`, `src/domain/score-difficulty-calibration.ts:362` | `mulberry32` există de trei ori; copia din `generator.ts` nu limitează valoarea la 32 de biți. Rezultatul e azi același, dar cărțile și amprentele depind de el. | Am comparat cele două corpuri. | Mediu | S | `generator.ts` importă `mulberry32` din `./melody.js`. Confirmare: testele unitare de citire și `node scripts/generate-book-prints.mjs` fără nicio diferență. | cod | 5 |
| CQ-01 | Cod mort: studiu de tehnică | `src/domain/practice-study-view.ts:106`; `src/domain/practice-hints.ts:50`, `:296`, `:604`, `:608` | `renderTechniqueStudy` (circa 70 de linii) nu are apelant. E singurul utilizator al lanțului `TECHNIQUE_HINTS`, `techniqueHintTonic`, `techniqueHintSteps`. | A fost înlocuit de indiciile unificate în commitul `0d3e01e`; testul e2e `technique-hints.spec.mjs` acoperă noua cale. | Mediu | M | Șterse funcția, datele și cazurile de test unitar aferente. Cheile de traducere `t_<id>` rămân pentru o trecere separată. | cod | 5 |
| PF-03 | Salvare: listarea copiilor | `src/domain/data-safety.ts:106` | Listarea metadatelor citește conținutul complet al fiecărei copii, la fiecare pornire și în fiecare tab. | `store.getAll()` apoi `.map`. Orientativ: 47-95 ms pentru 6 copii de 2,6 M caractere. | Mediu | M | Index sau magazin separat de metadate (versiunea 2 a bazei IndexedDB). | cod | amânat |
| AX-04 | Accesibilitate: scurtături de o tastă | `src/app/devices.ts:333` | A–K, cifrele și alte taste acționează în orice ecran, chiar cu un buton focalizat; nu există comutator. | Pe Progress, tasta `a` cântă Do4. WCAG 2.1.4. | Mediu | M | Setare nouă salvată, cu text în 7 limbi. | cod | amânat |
| CQ-14 | Complexitate | `src/domain/score-import.ts:265`, `src/domain/grand-staff.ts:313`, `src/domain/score-difficulty.ts:543` | Trei funcții pure foarte lungi (550, 506 și 304 linii). | Scanare AST a agentului. | Mediu | M | Extragere pe elemente, doar cu testele golden rulând. | agent | amânat |
| CQ-13 | Regulă de arhitectură | `src/features/score-player/index.ts:2070-2071`, `:2213`, `:2222` | Funcția parcurge direct arborele grafic OSMD, deși regula cere ca vederile să nu atingă interiorul bibliotecii. | Arborele vine totuși prin adaptorul tipat, deci abaterea e parțială. | Mediu | L | Mutarea geometriei într-un adaptor din `src/domain`. | agent | amânat |

### Impact mic

| ID | Zonă | Fișier:linie | Problemă | Dovadă | Impact | Efort | Remediere recomandată | Verificat | Lot |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BS-02 | Salvare: aplicație trimisă în fundal | `src/app/shell-controls.ts:590`, `:626-627` | Salvarea amânată (400 ms) e golită doar la `pagehide`. Pe telefon, o aplicație din fundal e adesea închisă fără `pagehide`, deci ultimele schimbări se pot pierde. | La `visibilitychange` se apelează doar `panic()`. Nereprodus (cere închiderea procesului de către sistem). | Mic | S | `flushSaveSoon()` și când `document.hidden` devine adevărat. | cod | 1 |
| BC-01 | Bibliotecă: titlu foarte lung | `src/features/score-player/score-state.ts:33` | Un MusicXML cu titlu sau compozitor peste 512 caractere se deschide, dar nu poate fi salvat niciodată în bibliotecă („save failed”). | `anLibraryMetadata` nu limitează lungimea; `validateLibraryMetadata` cere cel mult 512. Reprodus de agent. | Mic | S | Titlul și compozitorul tăiate la 512 caractere în `anLibraryMetadata`; validarea rămâne. Test unitar. | cod + repro agent | 2 |
| BC-02 | Bibliotecă: etichete | `src/features/score-library/library-dialogs.ts:302` | Formularul acceptă peste 20 de etichete sau o etichetă peste 64 de caractere; salvarea eșuează cu mesajul generic. | `validateLibraryTags` respinge; câmpul nu are limită. Reprodus de agent. Nimic nu se pierde. | Mic | S | La trimitere: fără dubluri, primele 20, fiecare tăiată la 64 de caractere. | cod + repro agent | 2 |
| BC-03 | Partituri: sfatul „multe clape greșite” | `src/features/score-player/index.ts:135-139`, `:192-195` | Mâna propusă pentru exersat separat se alege doar din notele ratate; fără note ratate, oferă mereu mâna dreaptă. | `pracWeakHand` întoarce `'rh'` când ambele numere sunt 0. | Mic | S | Întoarce `null` când ambele sunt 0 (sfat fără buton de mână). | cod | 2 |
| BT-02 | Practice: cartonașe cu indicii de acord | `src/domain/practice-hints.ts:329-331` | Acordurile minore, diminuate și semidiminuate pe Do♯ se scriu ca în Re♭ minor, cu Fa♭ și dublu bemoli: C♯m apare „D♭ F♭ A♭”, deși jetonul de tonalitate spune C♯. | Am rulat `chordHintTones` pe toate cele 12 rădăcini. Rădăcina e scrisă mereu ca într-o tonalitate majoră. | Mic | S | Pentru acordurile de tip minor, rădăcina scrisă cu `keyFifths(tonic, true)`, ca în `exploreRootSpell`. Tabel înainte și după pe cele 12 rădăcini; numele rădăcinii trebuie să rămână cel de pe jeton. | cod + rulare proprie | 2 |
| BT-03 | Practice: acompaniament | `src/features/practice/accompaniment.ts:420-424` | Cu scara de improvizație pe „auto” și bucla oprită, schimbarea progresiei colorează clapele după progresia veche. | `state.progIdx` e actualizat doar în `sync()`, care nu rulează când bucla e oprită. | Mic | S | `state.progIdx` setat înainte de `paintImproScale()` în handlerul de schimbare. | cod | 2 |
| BR-H1 | Read: întărire, fără bug confirmat | `src/features/read/read-play-engine.ts:1547`, `:910` | Lanțul de salvare a rezultatului nu are `.catch`. Agentul nu a găsit nicio cale reală de respingere; dacă ar exista, Next și Home ar rămâne blocate până la reîncărcare. | Toate căile de respingere au fost urmărite și sunt închise. | Mic | S | `.catch` care setează `saveFailed` și arată panoul de reîncercare. | agent | 2 |
| UX-07 | Setări: eroare la încărcarea limbii | `src/domain/views-runtime.ts:123-135`, `src/styles/etude.css:629-630` | Mesajul de eroare e un paragraf de circa 16 px, mai mare decât restul setărilor, fără culoare de eroare. | Captura `fail_locale.png`. | Mic | S | `.drawer #locale-load-error p` la 13 px, culoare `--bad`, margine stângă. | agent | 4 |
| UX-08 | Rânduri de statistici | `src/styles/etude.css:378`, `:166` | Pe telefon, cifrele stau la poziții diferite pe fiecare rând; în germană și română a treia statistică trece singură pe rând. | Capturile de Progress, Today și Read la 360 px. | Mic | S | La ≤480 px, grilă pe 2 coloane pentru `.stat-row`. | agent | 4 |
| UX-09 | Voice, telefon | `src/styles/voice.css:36-38` | Listele Level, Voice, Clef au lățimi diferite și marginile stângi în trepte. | Captura `s_sing_phone_light_en_fresh.png`. | Mic | S | Grilă pe 2 coloane la ≤680 px. Rândul gol de sub portativ rămâne: rezervă loc ca portativul să nu sară când apare nota. | agent | 4 |
| UX-10 | Help, sub 600 px | `src/styles/etude.css:738` | Pe telefon, descrierile scurtăturilor sunt aliniate la dreapta și se rup neregulat. | Regula corectă există doar de la 600 px în sus (`layout.css:65-70`). | Mic | S | Grila din `layout.css:65-70` la toate lățimile. | cod | 4 |
| UX-11 | Pieces: banda de taburi | `src/styles/pieces.css:24-26` | Tabul selectat se deosebește foarte slab de celelalte. Același lucru ca AX-09. | Capturile `lib_desk_empty.png`, `lib_phone_empty.png`. | Mic | S | `--sel-bg`, `--sel-border`, `--sel-ink`, ca în `voice.css:14`. Rezolvă și AX-09. | cod | 3 |
| AX-09 | Accesibilitate: tabul selectat din Pieces | `src/styles/pieces.css:26` | Diferența de umplere e de circa 1,02:1. Duplicat al UX-11. | WCAG 1.4.11, 1.4.1. | Mic | S | Vezi UX-11. | cod | 3 |
| UX-12 | Bara de stare a partiturii, 768 px | `src/styles/etude.css:975` | Indiciul de gesturi e tăiat (text de 489 px într-o cutie de 362 px). | Captura `splayer_tab_light_en.png`. | Mic | S | Rupere pe 2 rânduri sau ascundere sub circa 900 px. | agent | 4 |
| UX-13 | My Library: rânduri, telefon | `src/styles/score-library.css:253` | Când compozitorul trece pe rând nou, punctul separator rămâne la început de rând. | Captura `lib_phone_filled_p1.png`. | Mic | S | Fără glif; `gap` în loc. | agent | 4 |
| UX-14 | Titluri: Read față de celelalte taburi | `src/styles/etude.css:144`, `:250` | Titlul din Read are 66 px la 1280, celelalte 58 px. | Poate fi un stil intenționat. | Mic | S | Decizie (D2). | agent | amânat |
| AX-07 | Accesibilitate: meniul „More” | `src/features/score-library/library-view.ts:1002`, `:1010` | Două elemente `menuitem` poartă `aria-pressed`, care nu e permis acolo. | axe `aria-allowed-attr` ×2. WCAG 4.1.2. | Mic | S | Fără `aria-pressed` pe cele două, sau `menuitemcheckbox` cu `aria-checked`. | cod | 3 |
| AX-08 | Accesibilitate: portativ derulabil | `etude.html:309` | La 360 px, portativul din Read se derulează orizontal, dar nu poate primi focus. | `scrollWidth` 1469 față de 284. WCAG 2.1.1. | Mic | S | `tabindex="0"`; eticheta există deja. | cod | 3 |
| AX-10 | Accesibilitate: titluri | `etude.html:121`, `src/features/read/reading-drills.ts:1551`, `src/features/score-library/library-view.ts:563` | Unele ecrane active nu au niciun titlu; în altele se sare de la h1 la h3. | axe `page-has-heading-one`, `heading-order`. WCAG 1.3.1. | Mic | S | h2 în loc de h3, cu aspectul păstrat; titlu ascuns vizual în containerul activ, din texte existente. | agent | 3 |
| AX-11 | Accesibilitate: mărire 400% | `src/styles/etude.css:391-392` | La 320×256, claviatura fixă ocupă 197 px din 256. | WCAG 1.4.10. | Mic | S | `@media (max-height:300px){.dock{position:static}}`. | agent | 3 |
| AX-12 | Accesibilitate: mișcare redusă | `src/styles/etude.css:1459` | `*{animation:none}` nu prinde pseudo-elementele; indicatorul de încărcare continuă să se miște. | WCAG 2.2.2. | Mic | S | Selector `*,*::before,*::after`. | cod | 3 |
| AX-13 | Accesibilitate: contrastul cifrei de pe răspunsuri | `src/styles/etude.css:1540` | Cifra de 9,5 px are 4,31:1 pe jetonul verde, temă închisă. | `#9b9388` pe `#26342a`. WCAG 1.4.3. | Mic | S | `--muted` pentru `.rdx-a kbd` pe temă închisă. | cod | 3 |
| AX-14 | Accesibilitate: repere | `etude.html:925` | Claviatura de jos nu e în niciun reper. | axe `region`. | Mic | S | `role="region"` și eticheta existentă `aria_keys` pe elementul `#dock`, fără schimbare de structură. | agent | 3 |
| CQ-04 | Cod mort: nume nefolosite | multe fișiere (`views-runtime.ts:175`, `:599`, `:661`; `audio.ts:422`; `src/features/read/*`; `score-player/index.ts`) | 63 de variabile, importuri și parametri nefolosiți; nicio verificare nu îi prinde. | `tsc --noUnusedLocals --noUnusedParameters` dă 63 de erori. | Mic | S | Șterse numele nefolosite. Ultimul pas, pentru că atinge fișiere din celelalte loturi. | agent | 5 |
| CQ-05 | CSS mort | `etude.css:609-610`, `:806`, `:1142`; `pieces.css:89-94`; `practice.css:121`, `:136-137`, `:170-172`, `:271-273`; `read-home.css:54` | Selectori care nu se potrivesc cu nimic. | Căutare în `src`, `etude.html`, `tests`, `scripts`. | Mic | S | Șterse regulile. | agent | 5 |
| CQ-08 | Duplicare: validatori | `src/sight-reading/progress.ts:34-35`, `book-stats.ts:69-73`, `ledger.ts:125`, `src/core/safe-json.ts:3` | `isLevel`, `isKey`, `isDate`, `isRecord` sunt redeclarate. | Corpuri identice. | Mic | S | Un singur set exportat. | agent | 5 |
| CQ-09 | Nume înșelător | `src/features/read/reading-drills.ts:999`, `:1125`, `:1915` | `srtLegacyPiece` e convertorul folosit la fiecare nivel, dar numele spune „vechi”. | Apel la linia 1125. | Mic | S | Redenumire, de exemplu `srtToPlayerPiece`. | agent | 5 |
| CQ-10 | Comentariu învechit | `src/domain/views-runtime.ts:2135` | `/* @generated */` marchează un bloc întreținut de mână. | Niciun script nu îl generează. | Mic | S | Șters marcajul. | cod | 5 |
| CQ-12 | Cod mort: exporturi fără utilizator | `theory.ts:177`, `generator.ts:307`, `recorder.ts:102`, `model.ts:295`, `midi-timing.ts:19` | Cinci exporturi nefolosite nicăieri, nici în teste. | Căutare pe fiecare nume. | Mic | S | Șterse. | cod | 5 |
| CQ-16 | Duplicare mică | `src/features/explore/index.ts:19`, `src/domain/views-runtime.ts:334` | `isFlatKey` e definit de două ori identic; `shuffle` la fel. | Corpuri identice. | Mic | S | Explore primește `isFlatKey` prin dependențe; `shuffle` importat din `core/collections`. | cod | 5 |
| CQ-15 | Scripturi nereferite | `scripts/calibrate-score-difficulty.mjs`, `scripts/score-difficulty-report.mjs` | Două unelte de dezvoltare fără nicio referință. | Căutare în `package.json`, CI, teste, documente. | Mic | S | Decizie (D3). | agent | amânat |
| PF-04 | Pornire: registrul de citire | `src/app/persistence.ts:788` | La pornire se parsează tot registrul doar pentru `schemaVersion`. | La plafon: 7 ms la 1×, 35 ms la 4×. | Mic | S | Verificare pe prefix. | cod | amânat |
| PF-05 | Pornire: fonturi | `etude.html:981`, `src/styles/etude.css:619-621` | Sertarul de setări, închis, e totuși așezat în pagină, iar „Română” cere fontul `inter-latin-ext.woff2` (85 KB) la fiecare pornire la rece. | Sertarul se închide cu `visibility:hidden`, nu cu `display:none`. | Mic | S | `content-visibility:hidden` pe sertarul închis. | agent | amânat |
| BS-03 | Sincronizare între taburi după carantină | `src/app/persistence.ts:213-226`, `:424-447` | Când un tab pornește curat după carantină, celelalte taburi deschise își aruncă progresul din memorie. | Reprodus de agent doar cu corupere introdusă de mână. | Mic | M | Marcaj pe salvările pornite din carantină. | repro agent | amânat |
| AX-06 | Accesibilitate: clapele în ordinea Tab | `src/app/keyboard-dock.ts:76`, `:107` | Toate cele 49 de clape sunt opriri de Tab. | 79–120 de opriri cu claviatura afișată. | Mic | M | O singură oprire, cu săgeți. | cod | amânat |
| CQ-11 | Exporturi folosite doar de teste | `model.ts:232`, `practice-hints.ts`, `book.ts`, `levels.ts`, `ledger.ts`, `data-safety.ts`, `midi-timing.ts`, `theory.ts` | Funcții exportate al căror singur utilizator e un test unitar. | Script de referințe încrucișate. | Mic | M | Revizuire una câte una, după lansare. | agent | amânat |

## 4. Plan de remediere pe loturi

Un lot pe rând. Fiecare lot merge la un subagent limitat la fișierele lui; doi subagenți nu editează același fișier în același timp. După fiecare lot rulez: `npm run typecheck`, `npm run lint`, `npm run test:unit`, `npm run test:i18n`, `npm run build`, `npm test` și `npm run test:dev`, apoi pornesc aplicația și verific vizual ce s-a schimbat. Un lot durează, cu teste, circa 40 de minute.

| Lot | Conținut | Constatări | Fișiere principale | Verificare specifică |
| --- | --- | --- | --- | --- |
| 1 | Siguranța datelor și salvare | BS-01, BS-02, PF-02 | `src/app/persistence.ts`, `src/app/shell-controls.ts`, teste noi | Test e2e nou pentru restaurarea din carantină; numărul de citiri și de backupuri la reîncărcare, înainte și după |
| 2 | Buguri în funcții și PF-01 | BT-01, BT-02, BT-03, BR-H1 (subagent A); PF-01, BC-01, BC-02, BC-03 (subagent B) | A: `theory.ts`, `explore/index.ts`, `practice-hints.ts`, `accompaniment.ts`, `read-play-engine.ts`. B: `score-player/index.ts`, `score-state.ts`, `library-dialogs.ts` | Teste unitare noi; măsurarea PF-01 pe 1.000 de partituri, înainte și după |
| 3 | Accesibilitate | AX-01, AX-02 + UX-04, AX-03, AX-05, AX-07, AX-08, AX-09 + UX-11, AX-10, AX-11, AX-12, AX-13, AX-14 | `etude.css`, `pieces.css`, `score-library.css`, `etude.html`, `score-symbols.ts`, `reading-drills.ts`, `score-player/index.ts`, `library-view.ts` | Rapoarte de contrast recalculate; axe pe ecranele atinse; capturi înainte și după |
| 4 | Finisaj UI | UX-01, UX-02, UX-03, UX-05, UX-06, UX-07, UX-08, UX-09, UX-10, UX-12, UX-13 | `explore.css`, `practice.css`, `read-home.css`, `score-library.css`, `voice.css`, `etude.css`, `layout.css`, `library-view.ts` | Capturi înainte și după la 360, 768 și 1280 px, EN și DE |
| 5 | Curățenie de cod | CQ-01, CQ-02, CQ-03, CQ-05, CQ-06, CQ-07, CQ-08, CQ-09, CQ-10, CQ-12, CQ-16, apoi CQ-04 | multe fișiere din `src` | `tsc` cu `--noUnusedLocals`; `generate-book-prints.mjs` fără diferențe; testele golden neschimbate |

Lotul 5 nu schimbă comportamentul și e cel mai larg ca fișiere atinse. Dacă vrei un risc minim la lansare, poate fi lăsat pentru după lansare fără nicio pierdere pentru utilizatori.

### Conflicte rezolvate între agenți

- **UX-11 și AX-09** descriu același tab selectat din Pieces. O singură remediere, cu culorile de selecție existente, care dă și contrastul de 3:1.
- **UX-04 și AX-02** ating aceeași regulă CSS (`etude.css:1248`). Se repară o dată: margine, săgeată și spațiu.
- **AX-01:** agentul propunea scoaterea simbolurilor din ordinea Tab. Asta ar tăia accesul de la tastatură la explicațiile simbolurilor, deci păstrez opririle și adaug doar rolul.
- **UX-09:** agentul propunea ascunderea rândului gol de sub portativ în Voice. Rândul rezervă loc ca portativul să nu sară când apare nota, deci rămâne; repar doar alinierea listelor.
- **BS-01 și PF-02** modifică aceeași funcție (`storeDaily`). Merg în același lot, la același subagent.
- **PF-02 și CQ-11:** `needsDailySnapshot` apare la CQ-11 ca export folosit doar de teste, dar PF-02 îl pune în uz. Nu se șterge.
- **PF-05 față de animația sertarului:** `content-visibility:hidden` ar goli sertarul în timpul animației de închidere. Câștigul e mic (un font de 85 KB, o singură dată), deci îl amân.

## 5. Amânate și decizii

### Recomand amânarea (11)

| ID | De ce |
| --- | --- |
| PF-03 | Cere o versiune nouă a bazei IndexedDB cu copiile de siguranță. Prea riscant chiar înainte de lansare pentru un câștig în afara primei afișări. |
| PF-04 | Atinge verificarea care blochează scrierea peste date dintr-o versiune mai nouă. Câștig de cel mult 35–75 ms, doar la utilizatorii cu registrul la plafon. |
| PF-05 | Conflict cu animația sertarului; câștig mic. |
| BS-03 | Caz rar (două taburi plus o înregistrare coruptă); cere o schimbare în formatul de sincronizare. |
| AX-04 | Cere o setare nouă și text în 7 limbi, adică o funcție nouă. De documentat ca limitare cunoscută. |
| AX-06 | Schimbă felul în care tastatura parcurge clapele; e o refacere de componentă. |
| CQ-11, CQ-13, CQ-14 | Refactorizări fără efect pentru utilizator; de făcut după lansare, cu testele golden. |
| UX-14, CQ-15 | Așteaptă o decizie (mai jos). |

### Decizii care îți aparțin

- **D1 (BT-01):** cum se notează acordul pe treapta a 6-a urcată în minor. Recomand „♯vi°” (fără ambiguitate față de VI). Alternativa este „vi°”, după modelul „vii°” folosit deja pentru sensibilă.
- **D2 (UX-14):** titlul mai mare din Read (66 px față de 58 px) e intenționat? Implicit îl las așa.
- **D3 (CQ-15):** cele două scripturi de calibrare nereferite: le păstrez (implicit) sau le șterg?
- **D4 (lotul 5):** curățenia de cod intră înainte de lansare sau după? Dacă intră, CQ-04 (63 de nume nefolosite, în multe fișiere) e primul de scos pentru un diff mai mic.

## 6. Suspiciuni neconfirmate

Agenții le-au raportat separat, fără dovadă. Nu intră în plan.

**Shell și date**
- `src/domain/views-runtime.ts:2094`: dacă `enter()` al unei funcții ar respinge la pornire, restul pornirii nu ar mai rula. Nu s-a găsit niciun `enter` care respinge.
- `src/infra/midi-controller.ts` (~289): fiecare `connectMidi` deschide un `MIDIAccess` nou; obiectele vechi ar putea livra în continuare mesaje. Dublurile par filtrate; neconfirmat pe hardware.
- `scripts/generate-sw.mjs`: se păstrează un singur cache anterior; un tab deschis peste două lansări ar putea primi 404 pe bucăți încărcate târziu.
- `src/app/persistence.ts:378-389`: fără IndexedDB, `storeDaily` reîncearcă backupul complet la fiecare salvare.
- `scripts/sw-kill-switch.js`: `client.navigate()` respinge pentru clienți necontrolați în `Promise.all`.
- `src/app/persistence.ts:424-430`: fără IndexedDB, copia `ptt-v3-unreadable` rămâne permanent în localStorage.

**Partituri**
- Tempo scris ca text („c. 60”, „60-66”) fără `<sound tempo>`: piesa cântă la 120 BPM.
- Schimbarea vitezei în timpul unei bucle o repornește de la început.
- O măsură MusicXML goală (`<measure/>`) primește lungime zero.
- Gruparea după compozitor: același nume în NFC și NFD ar da două titluri de grup.
- Zoomul salvat poate fi aplicat celeilalte vederi la înregistrări vechi.

**Citire**
- `read-home.ts:153-169`: o acțiune amânată e abandonată după 2 s fără mesaj, dacă alt tab ține blocat registrul.
- Prima notă sosită înainte de reluarea sunetului duce la pornire cu numărătoare.
- Importul a două exporturi cu aceeași încercare abandonată într-unul și terminată în celălalt eșuează ca „conflict”.

**Exersare, voce, lecții**
- `gradeProgChord` ar putea nota greșit o schimbare de acord legato.
- În Voice, dacă pista de microfon se termină, bucla de desenare pare să continue.
- `localize()` din acompaniament reface lista de progresii fără grupuri după schimbarea limbii.
- Formula scării de blues ar putea eticheta ♭5 ca „♯4” pe căile generice.

**Performanță**
- `pracInput` parcurge toate notele de la început la fiecare clapă, în modul fără așteptare.
- Explore rescrie `aria-label` pe fiecare clapă la fiecare actualizare (51 de scrieri).
- O singură foaie de stil de 235 KB, blocantă (circa 35 KB comprimată).
- `scoreCachedLayouts` păstrează așezarea ultimei partituri după ieșirea din Pieces; memoria a rămas constantă pe 18 deschideri.

**Calitatea codului, observat în treacăt**
- `views-runtime.ts:851`: un `identifyChord` local cu aceeași denumire ca `theory.identifyChord`, dar cu altă semnătură.
- `audio.ts:367`: `midiToFrequency` identic cu cel din `theory.ts:122`; probabil intenționat, pentru că `audio.ts` nu are importuri.

## 7. Ce s-a verificat și e în regulă

- **Stocare:** parsarea și validarea `ptt-v3`, migrările, blocarea scrierii peste o schemă mai nouă, validarea importului și a backupului, îmbinarea între taburi, restaurarea cu copie de siguranță înainte, fără raportare falsă de succes.
- **Rutare și pornire:** hash necunoscut duce la Today; eșecul încărcării unei funcții arată un mesaj și permite reîncercarea.
- **Service worker:** instalare, activare, identitatea cache-ului din octeții construiți.
- **MIDI și audio:** reconectare, parserul BLE, calibrarea latenței, limitele de voci, eșecul și reîncercarea încărcării pianului.
- **Biblioteca de partituri:** tranzacții atomice, validare înainte de scriere, limita de 1.000, text importat introdus doar prin `textContent` sau `xmlEsc`.
- **Import MIDI și MusicXML:** verificări de limite, legato de prelungire, apogiaturi, repetiții, hartă de tempo, MXL (zip64, limite de decomprimare).
- **Redare:** oprirea, terminarea și ieșirea din vedere curăță temporizatoarele, cadrele de animație și vocile.
- **Citire la prima vedere:** registrul de încercări (plafoane, tăiere, import, resetare), cursele de revendicare, auto-next, ieșirea din vedere în mijlocul piesei, evaluarea timpului, setul zilnic peste miezul nopții, modurile Survival, Time attack și Marathon. Generatoarele: zeci de mii de piese generate fără nicio eroare.
- **Teorie muzicală:** `keyFifths` pe tonalitățile de margine, armuri, enarmonii, toate deschiderile de cântece pentru intervale.
- **Scurgeri:** fără creștere de ascultători, temporizatoare sau noduri DOM după parcurgerea a 8 vederi de 4 ori și 18 deschideri de partituri.
- **Reguli de arhitectură:** fără variabile globale de browser în `theory.ts`, `router.ts`, `storage.ts`; fără `any` sau suprimări TypeScript; `window.__etude` nu e folosit ca magistrală de stare.
- **Accesibilitate:** dialogurile mută și rețin focusul, se închid cu Escape, redau focusul și fac fundalul `inert`; grupurile radio și taburile au tabindex itinerant; schimbarea limbii actualizează `<html lang>`; toate cele 22 de capitole Learn trec axe pe ambele teme.
- **Așezare:** nicio derulare orizontală în nicio vedere, limbă sau lățime, nici la mărire 200% și 400%.

## 8. Ce nu s-a verificat

- Dispozitive reale: MIDI prin USB și Bluetooth, microfon, trimiterea în fundal pe iOS și Android. Pentru lotul 1 rămâne verificarea din `docs/runbooks/device-smoke.md`.
- Cititor de ecran real, modurile de contrast forțat.
- Corectitudinea internă a analizei armonice (`score-harmony.ts`) și a scorului de dificultate.
- `melody.ts` (liniile 1-860), `patterns.ts` și `rules.ts` linie cu linie; au fost exersate prin piesele generate.
- Tema închisă pentru Read, Explore, Voice, Learn, Practice și Pieces (capturi făcute, nedeschise).
- Cardul de rezultat din Read și rulările arcade în interfață, starea de microfon refuzat, dialogul de resetare a progresului.
- Mărimea fișierului standalone.

## 9. Rezultatul remedierii (2026-12-15)

Toate cele cinci loturi au fost aprobate și aplicate pe ramura `claude/funny-hopper-vqbmx2`. Pentru D1 (BT-01) s-a ales notația „♯vi°”. D2 și D3 au rămas pe varianta implicită (titlul din Read neschimbat, scripturile de calibrare păstrate), iar pentru D4 lotul 5 a intrat înainte de lansare. Cele 11 constatări din secțiunea 5 au rămas amânate.

### Commituri

| Lot | Commit | Constatări |
| --- | --- | --- |
| 1 – siguranța datelor | `b2e02fd` | BS-01, BS-02, PF-02 |
| 2 – teorie și Read | `da0e59b` | BT-01, BT-02, BT-03, BR-H1 |
| 2 – partituri și bibliotecă | `08ed5f5` | PF-01, BC-01, BC-02, BC-03 |
| 3 – accesibilitate | `c195b88`, `bbd9671` | AX-01, AX-02 + UX-04, AX-03, AX-05, AX-07, AX-08, AX-09 + UX-11, AX-10, AX-11, AX-12, AX-13, AX-14 |
| 4 – finisaj UI | `07328e3` | UX-01, UX-02, UX-03, UX-05, UX-06, UX-07, UX-08, UX-09, UX-10, UX-12, UX-13 |
| 5 – curățenie de cod | `cbcfb16` | CQ-01, CQ-02, CQ-03, CQ-04, CQ-05, CQ-06, CQ-07, CQ-08, CQ-09, CQ-10, CQ-12, CQ-16 |

Fiecare lot a fost implementat de un subagent (Opus) într-o copie de lucru izolată, revizuit de sesiunea principală și abia apoi adus în ramură.

### Reparate parțial

| ID | Ce a rămas | De ce |
| --- | --- | --- |
| AX-10 | Pe telefon (≤480 px), titlul exercițiului de citire rămâne ascuns în modul pe tot ecranul; `#session` a primit `<h1 class="visually-hidden">` cu textul existent `nav_practice`. | În modul pe tot ecranul pe telefon nu există bară de titlu vizibilă. |
| CQ-04 | 7 din cele 63 de nume nefolosite. | Parametri de callback sau de funcții de pe suprafața de test; în `score-svg-post.ts` citirea nefolosită declanșează un cache în OSMD, deci a rămas. |
| CQ-07 | A treia copie a generatorului (`score-difficulty-calibration.ts`). | Corp scris diferit; importul ar trage generatorul de melodii în fragmentul de calibrare. |
| CQ-08 | `isDate` din `book-stats.ts` a rămas local (nu are duplicat); `isRecord` e acum importat din `src/core/safe-json.ts` în `ledger.ts` și `book-stats.ts`, iar `isLevel` și `isKey` sunt partajate din `book-stats.ts`. | Nu mai există duplicate ale acestor validatori. |
| CQ-02 | `ViewSessionState` și `ViewData` au rămas. | Sunt folosite de `ViewApplicationState.session`; nu erau cod mort. |

### Abateri de la remedierea recomandată

- **BT-02:** pe treapta 8 (`A♭` pe jeton), acordurile de tip minor/diminuate se scriu ca `G♯` (ex. `G♯ B D♯`), nu `A♭ C♭ E♭`, evitând `C♭` și dublu-bemoli.
- **AX-03:** în `anSetScreen('player')`, focusul merge pe `#an-name` (cu `#an-panel` de rezervă) după terminarea încărcării, nu pe `#an-back`, ca Space și scurtăturile să rămână neschimbate și să nu se focalizeze titlul piesei precedente.
- **AX-07:** evidențierea vizuală a butoanelor din meniul de rând s-a păstrat, mutată de pe `aria-pressed` pe `data-active`.
- **AX-08:** pe lângă `tabindex`, săgețile derulează portativul focalizat cât timp e mai lat decât cutia lui; altfel rămân „piesa următoare/anterioară”.
- **AX-11:** interogarea include și `and (max-width:500px)` (acoperă 320×256 și 480×270 la zoom 400%, păstrând claviatura fixă pe telefoanele ținute pe lat ≥568 px) și setează `--dock-h:0px!important`.
- **AX-12:** regula comună oprește acum și animațiile de pe pseudo-elemente. Bara de progres întârziată de pe scena partiturii, care e varianta fără mișcare a baleiajului, a fost exceptată explicit (`bbd9671`), după ce validarea completă a prins regresia.
- **AX-14:** `#dock` folosește eticheta existentă `an_kb` („Keyboard”) în loc de `aria_keys`, ca să nu dubleze numele grupului `#keys` din interior.
- **UX-01:** în loc de o singură regulă, interogări de container aplicate la toate lățimile (inclusiv telefoane de 320 px): rândul îngust de acorduri trece pe două rânduri de câte patru, iar numele scad la 16/15 px în coloana cea mai îngustă.
- **UX-02:** folosit selectorul `.pr-setup-main > .pr-prog-split[hidden] + .pr-sec` în locul `:first-of-type`, pentru a păstra alinierea când `#pr-prog-split` e vizibil la Progressions.
- **UX-03:** biblioteca goală se deschide singură o singură dată pe sesiune (nu există o preferință salvată); închisă de utilizator, rămâne închisă.
- **UX-05:** sub 350 px, „Today's set” are 3 casete pe rând; la 320 px cuvintele „Herausforderung” și „provocare” nu încap altfel întregi.
- **UX-08:** grila s-a aplicat și contoarelor `.counts` (Today și Read), unde era de fapt ruperea din germană.
- **UX-12:** indiciul din bara de stare e construit din părți și se oprește după o parte întreagă; ascunderea sub 900 px nu ar fi rezolvat germana, tăiată până la circa 1180 px.
- **CQ-06:** funcția comună `escapeHtml` stă în `src/domain/score-types.ts`, nu în `src/core/`, ca setul de fragmente încărcate la pornire să rămână același. Cele cinci copii HTML escapează acum și apostroful (`&apos;`); ieșirea `xmlEsc` e neschimbată.
- **CQ-16:** `isFlatKey` e exportat din `src/domain/theory.ts` și folosit direct din Explore și `views-runtime.ts`.

### Măsurători

| Ce | Înainte | După |
| --- | --- | --- |
| PF-01: citiri complete ale bibliotecii la 3 derulări în pauză (1.000 de partituri) | 3 | 0 |
| PF-01: modificări DOM în lista ascunsă, aceeași secvență | 84.768 | 1.200 |
| PF-02: citiri ale listei de copii de siguranță la a doua și a treia reîncărcare din aceeași zi | 3 | 1 |
| PF-02: serializări mari ale progresului, aceeași secvență | 2 | 1 (doar salvarea propriu-zisă) |
| Lotul 5: JavaScript construit, total | 4.240.015 octeți | 4.238.694 octeți |
| Lotul 5: CSS construit, total | 238.921 octeți | 237.159 octeți |
| Lotul 5: nume nefolosite raportate de `tsc --noUnusedLocals --noUnusedParameters` | 63 | 7 |

Câștigul de mărime al lotului 5 e neglijabil; valoarea lui e în codul mai puțin de întreținut, nu în viteză. Rapoartele de contrast și capturile înainte/după pentru loturile 3 și 4 sunt în rapoartele subagenților.

### Validare după fiecare lot

Lanțul complet: `npm run typecheck`, verificarea strictă din CI, `npm run lint`, `npm run test:unit`, `npm run test:i18n`, `node scripts/split-locales.mjs --check`, `npm run build`, `npm test`, `npm run build:standalone -- --test-surface`, `npm run test:dev`. Loturile 2 și 3 au avut o singură rulare completă comună, pe vârful lotului 3; fiecare fusese testat separat de subagentul lui pe specificațiile din zona sa.

| Punct | Teste unitare | Browser, site construit | Browser, server de dezvoltare |
| --- | --- | --- | --- |
| Înainte de modificări (`43fd7bf`) | 1.050 | 1.127 trecute, 11 sărite, 1 picat | nerulat |
| Lotul 1 (`b2e02fd`) | 1.051 | 1.132 trecute, 11 sărite, 1 picat | 1.125 trecute, 11 sărite, 4 picate |
| Loturile 2 și 3 (`c195b88`) | 1.056 | 1.152 trecute, 11 sărite, 2 picate | 1.149 trecute, 11 sărite, 2 picate |
| Lotul 4 (`07328e3`) | 1.056 | 1.172 trecute, 11 sărite, 1 picat | 1.169 trecute, 11 sărite, 1 picat |
| Lotul 5 (`cbcfb16`) | 1.059 | 1.171 trecute, 11 sărite, 2 picate | 1.169 trecute, 11 sărite, 1 picat |

Eșecurile, toate reluate izolat:

- `tests/e2e/sight-reading/claim-races.spec.mjs:33` pică la fiecare rulare completă prin depășirea limitei de 60 s. Pe această mașină (4 nuclee) durează 58 s rulat singur chiar înainte de orice modificare; cu o limită mai mare trece (72 s pe lotul 1 și pe lotul 5). Nu ține de aceste loturi.
- Lotul 1, serverul de dezvoltare: `navigation-recovery.spec.mjs:409` și `:454` au picat pentru că pagina s-a reîncărcat când un subagent și-a creat copia de lucru în directorul urmărit de server; `technique.spec.mjs:33` măsoară uniformitatea în timp real și a picat sub încărcare. Toate trei trec rulate singure pe `b2e02fd`. Validările următoare au rulat într-o copie din afara directorului urmărit.
- Loturile 2 și 3: `performance-recovery.spec.mjs:316` a fost o regresie reală din AX-12, reparată în `bbd9671`.
- Lotul 5, site construit: `tests/e2e/sight-reading/full-matrix.spec.mjs:438` (două taburi revendică aceeași piesă în același moment) a picat o dată: ambele taburi au primit revendicarea. Lotul 5 nu a schimbat logica de revendicare. Repetat de 30 de ori, testul pică de 3 ori pe `cbcfb16` și de 2 ori pe codul de dinaintea oricărei modificări (`43fd7bf`), deci e o instabilitate care exista deja.
- Testele unitare din `domain-boundaries.test.mjs` depășesc 5 s sub încărcare (lotul 1: 2 picate din 1.051) și trec rulate singure (14 din 14).
- Cele 11 teste sărite au nevoie de un director local de partituri (`ETUDE_SCORES_DIR`).

Liniile de bază golden nu s-au schimbat. `node scripts/generate-book-prints.mjs` nu produce nicio diferență după lotul 5.

### Riscuri rămase

- **CI:** fluxul Tests a rulat pe pull requestul Maurs9/etude#248, îmbinat cu `main`: la `588c6f7` au trecut toate cele șase joburi (`checks`, `e2e-build` 1–3, `e2e-dev` 1–2). Măsurătorile și rezultatele pe loturi de mai sus rămân locale, cu Chrome for Testing 158 pe Linux.
- **`claim-races.spec.mjs:33`** — reparat în `main` prin Maurs9/etude#247 (`4e7bf02`). Cauza: pagina testată stătea în spatele a două taburi ajutătoare și primea cam un cadru de animație pe secundă, iar cele 32 de clicuri așteaptă cadre (52 din 57 de secunde). Testul aduce acum pagina în față înainte de clicuri și durează 8–18 secunde; nicio aserțiune nu a fost scoasă.
- **Revendicarea din două taburi** (`full-matrix.spec.mjs:438`) — reparată în `main` prin Maurs9/etude#247 (`7c73933`, `3b25393`). Ipoteza s-a confirmat ca defect real al aplicației: în Chrome, cu taburi în procese separate, predarea blocării Web Locks putea ajunge înaintea scrierii în `localStorage`, deci al doilea tab citea registrul vechi (ambele taburi reușeau în 182 din 500 de runde într-o sondă directă). Acum tabul care scrie lasă un semn, iar următorul așteaptă sub blocare până își vede scrierea; formatul `etude-sight-v1` și salvările vechi sunt neschimbate. După reparație: 0 din 2.000 de runde în sondă și 100 din 100 de repetări ale testului. Neverificat pe Safari, Firefox și dispozitive reale; pasul e în `docs/runbooks/device-smoke.md`.
- **Dispozitive reale** (`docs/runbooks/device-smoke.md`), neverificate; emularea din browser nu le înlocuiește:
  - „Storage and backups”: copia zilnică și restaurarea (BS-01, PF-02), plus salvarea la trecerea aplicației în fundal pe iOS și Android (BS-02).
  - AX-11 la zoom real de 400% și pe un telefon ținut pe lat; AX-05 pe un ecran real în tema întunecată.
  - Sunetul, MIDI și modul offline nu au fost atinse de aceste loturi.
- **CQ-06:** apostroful e acum escapat în cinci constructori de HTML. Fiecare apel a fost verificat prin citirea codului (toate ajung în `innerHTML` sau în șabloane HTML) și testele de localizare trec, dar verificarea nu e exhaustivă prin rulare.
- **Cititor de ecran real:** mutarea focusului (AX-03) și rolurile noi (AX-01, AX-10, AX-14) au fost verificate cu axe și prin teste, nu cu un cititor de ecran.
- Suspiciunile neconfirmate din secțiunea 6 și zonele neverificate din secțiunea 8 rămân valabile.

### Observate în timpul remedierii, nereparate

Nu făceau parte din constatările aprobate:

- Read: panourile din ecranul Stats sunt `h3` direct sub `h1`.
- My Library: marginile butoanelor au contrast 1,4:1 (câmpurile au fost reparate la AX-02); rândul de stare pentru `save_failed`, `unavailable` și `action_failed` nu are stilul de eroare dat importului eșuat; separatorii „· ” dintre note pot ajunge la început de rând, ca la UX-13.
- Partituri: fiecare simbol e o oprire Tab separată; în bara de stare, indiciul atinge butonul Shortcuts fără spațiu.
- Practice, Melodies: primul element vizibil stă cu 10 px sub „Key”.
- Voice: cea mai lungă opțiune de nivel în franceză e cu 1 px mai lată decât lista la 320 px.
- După CQ-01: clasele CSS `pr-technique-staff` și `pr-hint-fingers` nu mai au utilizatori, iar `pr-study-passage`, `pr-study-finger`, `pr-technique-keyboard` și `pr-study-direction` apar doar în `practice.css`; câmpurile `StudyHintState.hand` și `open.technique` par nefolosite.
- `docs/plans/2026-11-13-read-redesign-integration-map.md` mai pomenește `srtLegacyPiece` (redenumit `srtToPlayerPiece`).

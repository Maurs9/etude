import type { GlossaryEntry, LearnQuizSpec, LearnSummaryRow, LearnSummaryTranslations, LearnUnit, Lesson } from './content-types.js';

/* Generated from the frozen Step 3 app data. Keep locale data static and synchronously importable. */
export const LESSONS: Lesson[] = [
  {
    "id": "keys",
    "icon": "♪",
    "en": {
      "t": "The keyboard & note names",
      "b": "\n<p>Music uses just <b>12 different notes</b>. After the twelfth, the pattern starts over — the same note, higher up. That distance is an <b>octave</b>, and the piano is simply the same 12-key pattern repeated over and over.</p>\n<p>The white keys are named <b>C D E F G A B</b> (Do Re Mi Fa Sol La Si). The black keys sit between them and borrow their names: the black key above C is <b>C♯</b> (“C sharp”); the same key seen from D is <b>D♭</b> (“D flat”). One key, two names — that’s called <i>enharmonic</i> spelling.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Middle C</button><button class=\"demo\" data-demo=\"n:61\">C♯ / D♭</button><button class=\"demo\" data-demo=\"iv:60:12\">An octave: C to C</button></div>\n<h4>Half steps &amp; whole steps</h4>\n<p>From any key to its closest neighbour (black or white) is a <b>half step</b> (semitone) — the smallest distance we use. Two half steps make a <b>whole step</b>. Notice that <b>E–F</b> and <b>B–C</b> have no black key between them: those are natural half steps, and they’re what gives every scale its shape.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Half step: E→F</button><button class=\"demo\" data-demo=\"iv:60:2\">Whole step: C→D</button></div>\n<h4>Diatonic vs. chromatic half steps &amp; octaves</h4>\n<p>A half step between two notes with the <b>same letter</b> (C→C♯) is <b>chromatic</b>; between adjacent letters (E→F or C♯→D) it is <b>diatonic</b> — essential for spelling scales cleanly. Across a piano, octaves are numbered around <b>Middle C = C4</b> (upwards C5–C7, downwards C3–C1).</p>\n<p class=\"learn-note\">To find any C: look for the group of two black keys — C is the white key just to their left. Middle C (C4) sits closest to the centre of the piano.</p>"
    },
    "ro": {
      "t": "Claviatura și numele notelor",
      "b": "\n<p>Muzica folosește doar <b>12 note diferite</b>. După a douăsprezecea, tiparul se reia — aceeași notă, mai sus. Distanța aceasta e o <b>octavă</b>, iar pianul e același tipar de 12 clape repetat iar și iar.</p>\n<p>Clapele albe se numesc <b>Do Re Mi Fa Sol La Si</b> (C D E F G A B). Clapele negre stau între ele și le împrumută numele: clapa neagră din dreapta lui Do e <b>Do♯</b> (diez); aceeași clapă, văzută dinspre Re, e <b>Re♭</b> (bemol). O clapă, două nume — se numește scriere <i>enarmonică</i>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Do central</button><button class=\"demo\" data-demo=\"n:61\">Do♯ / Re♭</button><button class=\"demo\" data-demo=\"iv:60:12\">O octavă: Do la Do</button></div>\n<h4>Semitonuri și tonuri</h4>\n<p>De la orice clapă la vecina ei cea mai apropiată (albă sau neagră) e un <b>semiton</b> — cea mai mică distanță folosită. Două semitonuri fac un <b>ton</b>. Observă că între <b>Mi–Fa</b> și <b>Si–Do</b> nu există clapă neagră: sunt semitonuri naturale, și ele dau forma fiecărei game.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Semiton: Mi→Fa</button><button class=\"demo\" data-demo=\"iv:60:2\">Ton: Do→Re</button></div>\n<h4>Semiton diatonic vs. cromatic și octavele</h4>\n<p>Un semiton între două note cu <b>același nume</b> (Do→Do♯) este <b>cromatic</b>; între două trepte vecine (Mi→Fa sau Do♯→Re) este <b>diatonic</b> — esențial pentru scrierea corectă a gamelor. Pe pian, octavele se numerotează în jurul lui <b>Do central = C4</b> (octava 1 în notația clasică; dedesubt mică, mare, contra).</p>\n<p class=\"learn-note\">Ca să găsești orice Do: caută grupul de două clape negre — Do e clapa albă din stânga lor. Do central (C4) stă aproape de mijlocul pianului.</p>"
    },
    "es": {
      "t": "El teclado y los nombres de las notas",
      "b": "\n<p>La música utiliza solo <b>12 notas diferentes</b>. Después de la duodécima, el patrón vuelve a comenzar: la misma nota, más aguda. Esa distancia es una <b>octava</b>, y el piano es simplemente el mismo patrón de 12 teclas repetido una y otra vez.</p>\n<p>Las teclas blancas se llaman <b>C D E F G A B</b> (Do Re Mi Fa Sol La Si). Las teclas negras se sitúan entre ellas y toman prestados sus nombres: la tecla negra por encima de C es <b>C♯</b> («Do sostenido»); esa misma tecla vista desde D es <b>D♭</b> («Re bemol»). Una tecla, dos nombres: esto se llama escritura <i>enarmónica</i>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Do central</button><button class=\"demo\" data-demo=\"n:61\">C♯ / D♭</button><button class=\"demo\" data-demo=\"iv:60:12\">Una octava: de Do a Do</button></div>\n<h4>Semitonos y tonos enteros</h4>\n<p>Desde cualquier tecla hasta su vecina más próxima (negra o blanca) hay un <b>semitono</b> (medio tono): la distancia más pequeña que utilizamos. Dos semitonos forman un <b>tono entero</b>. Observa que entre <b>E–F (Mi–Fa)</b> y <b>B–C (Si–Do)</b> no hay tecla negra intermedia: son semitonos naturales, y son los que dan forma a cada escala.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Semitono: E→F</button><button class=\"demo\" data-demo=\"iv:60:2\">Tono entero: C→D</button></div>\n<h4>Semitonos diatónicos vs. cromáticos y octavas</h4>\n<p>Un semitono entre dos notas con el <b>mismo nombre</b> (C→C♯) es <b>cromático</b>; entre letras vecinas (E→F o C♯→D) es <b>diatónico</b>, esencial para escribir las escalas con claridad. En el piano, las octavas se numeran tomando como referencia el <b>Do central = C4</b> (hacia arriba C5–C7, hacia abajo C3–C1).</p>\n<p class=\"learn-note\">Para encontrar cualquier Do: busca el grupo de dos teclas negras; Do es la tecla blanca inmediatamente a su izquierda. El Do central (C4) se encuentra cerca del centro del piano.</p>"
    },
    "fr": {
      "t": "Le clavier et le nom des notes",
      "b": "\n<p>La musique utilise seulement <b>12 notes différentes</b>. Après la douzième, le cycle recommence : c’est la même note, plus aiguë. Cette distance est une <b>octave</b>, et le piano répète simplement le même motif de 12 touches.</p>\n<p>Les touches blanches s’appellent <b>C D E F G A B</b> (do ré mi fa sol la si). Les touches noires se trouvent entre elles et leur empruntent leur nom : la touche noire au-dessus de C est <b>C♯</b> (« do dièse ») ; vue depuis D, cette même touche est <b>D♭</b> (« ré bémol »). Une touche, deux noms : on parle d’écriture <i>enharmonique</i>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Do central</button><button class=\"demo\" data-demo=\"n:61\">C♯ / D♭</button><button class=\"demo\" data-demo=\"iv:60:12\">Une octave : de do à do</button></div>\n<h4>Demi-tons et tons</h4>\n<p>La distance entre une touche et sa voisine la plus proche (noire ou blanche) est un <b>demi-ton</b> : c’est le plus petit intervalle utilisé ici. Deux demi-tons forment un <b>ton</b>. Remarquez qu’il n’y a pas de touche noire entre <b>E–F (mi–fa)</b> et <b>B–C (si–do)</b> : ce sont des demi-tons naturels, qui donnent à chaque gamme sa forme.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Demi-ton : mi→fa</button><button class=\"demo\" data-demo=\"iv:60:2\">Ton : do→ré</button></div>\n<h4>Demi-tons diatoniques vs chromatiques et octaves</h4>\n<p>Un demi-ton entre deux notes portant la <b>même lettre</b> (do→do♯) est <b>chromatique</b> ; entre deux lettres voisines (mi→fa ou do♯→ré), il est <b>diatonique</b> — essentiel pour noter les gammes proprement. Sur le piano, les octaves sont numérotées autour du <b>do central = C4</b> (C5–C7 vers l’aigu, C3–C1 vers le grave).</p>\n<p class=\"learn-note\">Pour trouver un do, cherchez le groupe de deux touches noires : do est la touche blanche immédiatement à leur gauche. Le do central (C4) se trouve près du milieu du piano.</p>"
    },
    "de": {
      "t": "Die Klaviatur und die Notennamen",
      "b": "\n<p>In der Musik gibt es nur <b>12 verschiedene Töne</b>. Nach dem zwölften beginnt das Muster von vorn – derselbe Ton erklingt höher. Dieser Abstand heißt <b>Oktave</b>; auf dem Klavier wiederholt sich das Muster aus 12 Tasten immer wieder.</p>\n<p>Die weißen Tasten heißen <b>C D E F G A B</b> (Do Re Mi Fa Sol La Si). Dabei bezeichnet B in der internationalen Schreibweise den Ton H; das deutsche B entspricht B♭. Die schwarzen Tasten liegen dazwischen und leiten ihre Namen davon ab: Die schwarze Taste über C heißt <b>C♯</b> („Cis“); von D aus betrachtet heißt dieselbe Taste <b>D♭</b> („Des“). Eine Taste, zwei Namen – das nennt man <i>enharmonische</i> Schreibweise.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Mittleres C</button><button class=\"demo\" data-demo=\"n:61\">C♯ / D♭</button><button class=\"demo\" data-demo=\"iv:60:12\">Eine Oktave: C bis C</button></div>\n<h4>Halbton- &amp; Ganztonschritte</h4>\n<p>Von einer Taste zur nächsten benachbarten Taste (schwarz oder weiß) ist es ein <b>Halbtonschritt</b> (Halbton) – der kleinste Abstand, den wir verwenden. Zwei Halbtonschritte ergeben einen <b>Ganztonschritt</b>. Zwischen <b>E–F</b> und <b>H–C</b> liegt keine schwarze Taste: Das sind natürliche Halbtonschritte (international E–F und B–C), die jeder Tonleiter ihre Gestalt geben.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Halbton: E→F</button><button class=\"demo\" data-demo=\"iv:60:2\">Ganzton: C→D</button></div>\n<h4>Diatonische vs. chromatische Halbtöne &amp; Oktaven</h4>\n<p>Ein Halbtonschritt zwischen zwei Tönen mit demselben <b>Stammnamen</b> (C→C♯) ist <b>chromatisch</b>; zwischen benachbarten Stammnamen (E→F oder C♯→D) ist er <b>diatonisch</b> — entscheidend für saubere Tonleiterschrift. Auf dem Klavier werden die Oktaven rund um das <b>mittlere C = C4</b> nummeriert (aufwärts C5–C7, abwärts C3–C1).</p>\n<p class=\"learn-note\">So findest du jedes C: Suche die Gruppe aus zwei schwarzen Tasten – C ist die weiße Taste unmittelbar links davon. Das mittlere C (C4) liegt nahe der Mitte des Klaviers.</p>"
    },
    "it": {
      "t": "La tastiera e i nomi delle note",
      "b": "\n<p>La musica usa soltanto <b>12 note diverse</b>. Dopo la dodicesima, lo schema ricomincia: è la stessa nota, più acuta. Questa distanza è un’<b>ottava</b> e il pianoforte non è altro che lo stesso schema di 12 tasti ripetuto più volte.</p>\n<p>I tasti bianchi si chiamano  <b>C D E F G A B</b>  (Do Re Mi Fa Sol La Si). I tasti neri si trovano tra quelli bianchi e ne prendono in prestito i nomi: il tasto nero sopra C è  <b>C♯</b>  («do diesis»); lo stesso tasto visto da D è  <b>D♭</b>  («re bemolle»). Un tasto, due nomi: è la scrittura  <i>enarmonica</i>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Do centrale</button><button class=\"demo\" data-demo=\"n:61\">C♯ / D♭</button><button class=\"demo\" data-demo=\"iv:60:12\">Un’ottava: da C a C</button></div>\n<h4>Semitoni &amp; toni</h4>\n<p>Da un tasto qualsiasi al tasto più vicino (nero o bianco) c’è un  <b>semitono</b>, la distanza più piccola che usiamo. Due semitoni formano un  <b>tono</b>. Nota che tra  <b>E–F</b>  e tra  <b>B–C</b>  non c’è un tasto nero: sono semitoni naturali e contribuiscono a definire la struttura di ogni scala.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Semitono: E→F</button><button class=\"demo\" data-demo=\"iv:60:2\">Tono: C→D</button></div>\n<h4>Semitoni diatonici vs cromatici e ottave</h4>\n<p>Un semitono tra due note con la <b>stessa lettera</b> (C→C♯) è <b>cromatico</b>; tra lettere adiacenti (E→F o C♯→D) è <b>diatonico</b> — essenziale per scrivere correttamente le scale. Sulla tastiera le ottave si numerano intorno al <b>Do centrale = C4</b> (salendo C5–C7, scendendo C3–C1).</p>\n<p class=\"learn-note\">Per trovare un C, cerca il gruppo di due tasti neri: C è il tasto bianco subito alla loro sinistra. Il do centrale (C4) si trova vicino al centro del pianoforte.</p>"
    },
    "pt-BR": {
      "t": "O teclado e os nomes das notas",
      "b": "\n<p>A música usa apenas <b>12 notas diferentes</b>. Após a décima segunda, o padrão recomeça — a mesma nota, mais aguda. Essa distância é uma <b>oitava</b>, e o piano é simplesmente o mesmo padrão de 12 teclas repetido continuamente.</p>\n<p>As teclas brancas chamam-se <b>C D E F G A B</b> (Dó Ré Mi Fá Sol Lá Si). As teclas pretas ficam entre elas e emprestam seus nomes: a tecla preta acima de C é <b>C♯</b> (“Dó sustenido”); a mesma tecla vista a partir de D é <b>D♭</b> (“Ré bemol”). Uma tecla, dois nomes — isso se chama escrita <i>enarmônica</i>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:60\">Dó central</button><button class=\"demo\" data-demo=\"n:61\">C♯ / D♭</button><button class=\"demo\" data-demo=\"iv:60:12\">Uma oitava: de Dó a Dó</button></div>\n<h4>Semitons e tons inteiros</h4>\n<p>De qualquer tecla para sua vizinha mais próxima (preta ou branca) há um <b>semitom</b> (meio tom) — a menor distância que usamos. Dois semitons formam um <b>tom inteiro</b>. Observe que <b>E–F (Mi–Fá)</b> e <b>B–C (Si–Dó)</b> não têm tecla preta entre si: são semitons naturais, e são eles que dão forma a cada escala.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:64:1\">Semitom: E→F</button><button class=\"demo\" data-demo=\"iv:60:2\">Tom inteiro: C→D</button></div>\n<h4>Semitons diatônicos vs. cromáticos e oitavas</h4>\n<p>Um semitom entre duas notas com a <b>mesma letra</b> (C→C♯) é <b>cromático</b>; entre letras vizinhas (E→F ou C♯→D) é <b>diatônico</b> — essencial para grafar escalas corretamente. Ao longo do piano, as oitavas são numeradas em torno do <b>Dó central = C4</b> (acima C5–C7, abaixo C3–C1).</p>\n<p class=\"learn-note\">Para encontrar qualquer Dó: procure o grupo de duas teclas pretas — o Dó é a tecla branca imediatamente à esquerda. O Dó central (C4) é o que fica mais próximo do centro do piano.</p>"
    }
  },
  {
    "id": "how",
    "icon": "✦",
    "en": {
      "t": "How to learn it all",
      "b": "\n<p>Theory sticks when it moves through your <b>ears and hands</b>, not just your eyes. Étude’s whole design follows a few rules you can use anywhere:</p>\n<ul>\n<li><b>Recall, don’t reread.</b> Always try to produce the answer — play it, sing it, name it — before you peek.</li>\n<li><b>Anchor sounds to songs.</b> Every interval hides at the start of a tune you already know.</li>\n<li><b>Sing everything.</b> If you can sing a third, you own it. Humming counts.</li>\n<li><b>All keys, small doses.</b> Ideas, not fingerings: a chord you only know in C is a quarter of a chord.</li>\n<li><b>Daily beats weekly.</b> Five minutes a day outruns an hour on Sunday — that’s the spacing effect.</li>\n<li><b>Analyze before you play.</b> First map the key signature, meter, form, repeating motifs and cadences away from the keys; then play through in time without stopping for small slips.</li>\n<li><b>Inner-ear drill (6 steps).</b> Look at a bar → hear it mentally → sing it → touch the silent keys → play aloud → check by ear.</li>\n</ul>\n<p class=\"learn-note\">The science behind this is in <a href=\"#\" data-go=\"method\">Method</a>. When you’re ready: <a href=\"#\" data-go=\"today\">today’s session →</a></p>"
    },
    "ro": {
      "t": "Cum le înveți pe toate",
      "b": "\n<p>Teoria se fixează când trece prin <b>urechi și mâini</b>, nu doar prin ochi. Întreaga concepție a aplicației Étude urmează câteva reguli pe care le poți folosi oriunde:</p>\n<ul>\n<li><b>Amintește-ți, nu reciti.</b> Încearcă mereu să produci răspunsul — cântă-l, intonează-l, numește-l — înainte să tragi cu ochiul.</li>\n<li><b>Leagă sunetele de melodii.</b> Fiecare interval se ascunde la începutul unei piese pe care o știi deja.</li>\n<li><b>Cântă tot cu vocea.</b> Dacă poți intona o terță, e a ta. Și fredonatul contează.</li>\n<li><b>Toate tonalitățile, în doze mici.</b> Idei, nu digitații: un acord știut doar în Do e un sfert de acord.</li>\n<li><b>Puțin în fiecare zi, nu mult o dată pe săptămână.</b> Cinci minute pe zi aduc mai mult decât o oră duminica — acesta e efectul repetiției spațiate.</li>\n<li><b>Analizează înainte să cânți.</b> Identifică mai întâi, fără să atingi clapele, armura, măsura, forma, motivele repetate și cadențele; abia apoi cântă piesa în tempo, fără să te oprești la greșelile mici.</li>\n<li><b>Exercițiu de auz intern (6 pași).</b> Privește măsura → auzi-o în gând → intoneaz-o → atinge clapele fără sunet → cânt-o cu sunet → verifică cu urechea.</li>\n</ul>\n<p class=\"learn-note\">Explicația științifică o găsești în <a href=\"#\" data-go=\"method\">Metodă</a>. Când ești gata: <a href=\"#\" data-go=\"today\">sesiunea de azi →</a></p>"
    },
    "es": {
      "t": "Cómo aprenderlo todo",
      "b": "\n<p>La teoría se consolida cuando pasa a través de tu <b>oído y tus manos</b>, no solo de tus ojos. Todo el diseño de Étude sigue unas pocas reglas que puedes aplicar en cualquier lugar:</p>\n<ul>\n<li><b>Recuerda, no releas.</b> Intenta siempre producir la respuesta (tocarla, cantarla, nombrarla) antes de mirarla.</li>\n<li><b>Asocia sonidos a canciones.</b> Cada intervalo se esconde en el inicio de una melodía que ya conoces.</li>\n<li><b>Cántalo todo.</b> Si eres capaz de cantar una tercera, la dominas por completo. Tararear cuenta.</li>\n<li><b>En todas las tonalidades, en dosis pequeñas.</b> Aprende ideas, no digitaciones fijas: un acorde que solo conoces en Do es solo un cuarto de acorde.</li>\n<li><b>La práctica diaria supera a la semanal.</b> Cinco minutos al día rinden más que una hora el domingo: es el efecto de espaciado.</li>\n<li><b>Analiza antes de tocar.</b> Primero identifica la armadura, el compás, la forma, los motivos que se repiten y las cadencias, lejos del teclado; después toca de principio a fin, en tempo y sin parar por pequeños fallos.</li>\n<li><b>Ejercicio de oído interno (6 pasos).</b> Mira un compás → escúchalo mentalmente → cántalo → toca las teclas en silencio → tócalo en voz alta → comprueba de oído.</li>\n</ul>\n<p class=\"learn-note\">La base científica detrás de esto se detalla en <a href=\"#\" data-go=\"method\">Método</a>. Cuando estés preparado: <a href=\"#\" data-go=\"today\">sesión de hoy →</a></p>"
    },
    "fr": {
      "t": "Comment tout apprendre",
      "b": "\n<p>La théorie prend racine lorsqu’elle traverse vos <b>oreilles et vos mains</b>, pas seulement vos yeux. Toute la conception d’Étude obéit à quelques règles éprouvées que vous pouvez appliquer partout :</p>\n<ul>\n<li><b>Rappelez activement, ne vous contentez pas de relire.</b> Efforcez-vous toujours de produire la réponse (jouer, chanter, nommer) avant de vérifier.</li>\n<li><b>Associez les sons à des chansons connues.</b> Chaque intervalle se cache au début d’un air que vous avez déjà en tête.</li>\n<li><b>Chantez tout.</b> Si vous pouvez chanter une tierce, elle vous appartient. Fredonner fonctionne parfaitement.</li>\n<li><b>Toutes les tonalités, à petites doses.</b> Retenez les principes, pas des doigtés figés : un accord que vous ne connaissez qu’en do n’est qu’un quart d’accord.</li>\n<li><b>La régularité quotidienne surpasse l’effort hebdomadaire.</b> Cinq minutes par jour sont bien plus payantes qu’une heure le dimanche : c’est l’effet d’espacement.</li>\n<li><b>Analysez avant de jouer.</b> Repérez d’abord, loin du clavier, l’armure, la mesure, la forme, les motifs qui reviennent et les cadences ; jouez ensuite le morceau en mesure, sans vous arrêter pour les petites erreurs.</li>\n<li><b>Exercice d’oreille intérieure (6 étapes).</b> Regardez une mesure → entendez-la mentalement → chantez-la → effleurez les touches sans les enfoncer → jouez-la → vérifiez à l’oreille.</li>\n</ul>\n<p class=\"learn-note\">Les fondements scientifiques sont présentés dans <a href=\"#\" data-go=\"method\">Méthode</a>. Dès que vous êtes prêt : <a href=\"#\" data-go=\"today\">séance du jour →</a></p>"
    },
    "de": {
      "t": "Wie man effektiv lernt",
      "b": "\n<p>Theorie prägt sich ein, wenn sie durch deine <b>Ohren und Hände</b> wandert, nicht allein durch die Augen. Das gesamte Design von Étude folgt einigen Grundregeln, die du überall nutzen kannst:</p>\n<ul>\n<li><b>Abrufen statt nur durchlesen.</b> Versuche stets, die Antwort aktiv hervorzubringen – spiele sie, singe sie, benenne sie –, bevor du nachschaust.</li>\n<li><b>Klänge mit Liedern verankern.</b> Jedes Intervall verbirgt sich am Anfang einer Melodie, die du bereits kennst.</li>\n<li><b>Alles singen.</b> Wenn du eine Terz singen kannst, beherrschst du sie wirklich. Mitsummen zählt genauso.</li>\n<li><b>Alle Tonarten, kleine Einheiten.</b> Musikalische Ideen, nicht nur Griffmuster: Ein Akkord, den du nur in C kennst, ist nur ein Viertel eines Akkords.</li>\n<li><b>Täglich schlägt wöchentlich.</b> Fünf Minuten am Tag bringen mehr als eine Stunde am Sonntag – das ist der Effekt verteilter Wiederholung.</li>\n<li><b>Erst analysieren, dann spielen.</b> Erfasse zuerst Generalvorzeichen, Taktart, Form, wiederkehrende Motive und Kadenzen abseits der Tasten. Spiele dann im Tempo durch und halte wegen kleiner Fehler nicht an.</li>\n<li><b>Training des inneren Gehörs (6 Schritte).</b> Takt ansehen → innerlich hören → singen → die stummen Tasten berühren → laut spielen → nach Gehör prüfen.</li>\n</ul>\n<p class=\"learn-note\">Die wissenschaftlichen Hintergründe findest du unter <a href=\"#\" data-go=\"method\">Methode</a>. Wenn du bereit bist: <a href=\"#\" data-go=\"today\">Heutige Einheit starten →</a></p>"
    },
    "it": {
      "t": "Come studiare efficacemente",
      "b": "\n<p>La teoria musicale si fissa quando passa attraverso  <b>le orecchie e le mani</b>, non solo attraverso gli occhi. L'intera impostazione di Étude segue poche regole che puoi applicare ovunque:</p>\n<ul>\n<li><b>Richiamo attivo, non rilettura.</b>  Cerca sempre di produrre la risposta — suonala, cantala, nominala — prima di sbirciare la soluzione.</li>\n<li><b>Associa i suoni alle canzoni.</b>  Ogni intervallo si nasconde all'inizio di un brano che già conosci.</li>\n<li><b>Canta tutto.</b>  Se riesci a intonare una terza, è davvero tua. Canticchiare a bocca chiusa conta.</li>\n<li><b>Tutte le tonalità, a piccole dosi.</b>  Impara i concetti, non solo le diteggiature: un accordo che conosci solo in Do è solo un quarto di accordo.</li>\n<li><b>La costanza quotidiana batte la maratona.</b>  Cinque minuti al giorno superano un'ora la domenica: è l’effetto di distribuzione.</li>\n<li><b>Analizza prima di suonare.</b> Lontano dalla tastiera, individua prima armatura di chiave, metro, forma, motivi ricorrenti e cadenze; poi suona il brano a tempo senza fermarti per i piccoli errori.</li>\n<li><b>Esercizio per l'orecchio interno (6 passaggi).</b> Guarda una battuta → sentila mentalmente → cantala → sfiora i tasti senza suonarli → suonala → verifica a orecchio.</li>\n</ul>\n<p class=\"learn-note\">I principi scientifici alla base di questo metodo sono spiegati in  <a href=\"#\" data-go=\"method\">Metodo</a>. Quando sei pronto:  <a href=\"#\" data-go=\"today\">sessione di oggi →</a></p>"
    },
    "pt-BR": {
      "t": "Como aprender qualquer coisa",
      "b": "\n<p>A teoria se consolida quando passa pelos seus <b>ouvidos e mãos</b>, não apenas pelos seus olhos. Toda a arquitetura do Étude segue princípios que você pode aplicar em qualquer lugar:</p>\n<ul>\n<li><b>Recupere ativamente, não releia.</b> Tente sempre produzir a resposta (tocar, cantar, nomear) antes de espiar.</li>\n<li><b>Associe sons a canções.</b> Cada intervalo esconde-se no início de uma melodia que você já conhece.</li>\n<li><b>Cante tudo.</b> Se você consegue cantar uma terça, você realmente a domina. Cantarolar conta.</li>\n<li><b>Todas as tonalidades, em pequenas doses.</b> Aprenda ideias, não dedilhados fixos: um acorde que você só conhece em Dó é apenas um quarto de acorde.</li>\n<li><b>Prática diária supera sessões semanais longas.</b> Cinco minutos por dia rendem muito mais que uma hora no domingo: é o efeito do espaçamento.</li>\n<li><b>Analise antes de tocar.</b> Primeiro mapeie a armadura de clave, a fórmula de compasso, a forma, os motivos que se repetem e as cadências, longe do teclado. Depois toque do início ao fim, no tempo, sem parar por causa de pequenos deslizes.</li>\n<li><b>Treino do ouvido interno (6 passos).</b> Olhe um compasso → ouça-o mentalmente → cante-o → toque as teclas em silêncio → toque com som → confira de ouvido.</li>\n</ul>\n<p class=\"learn-note\">A base científica por trás disso está detalhada em <a href=\"#\" data-go=\"method\">Método</a>. Quando estiver pronto: <a href=\"#\" data-go=\"today\">sessão de hoje →</a></p>"
    }
  },
  {
    "id": "notation",
    "icon": "𝄞",
    "en": {
      "t": "Reading sheet music",
      "b": "\n<p>Written music is a graph: <b>time flows left to right, pitch runs up and down</b>. Notes sit on a grid of five lines — the <b>staff</b>. Every line and every space is one letter name; move up one position and the name moves up one letter.</p>\n<h4>Two clefs, one keyboard</h4>\n<p>The <b>treble clef</b> (𝄞) marks the staff for higher notes — usually the right hand. Its curl wraps the <b>G4</b> line. The <b>bass clef</b> (𝄢) is for lower notes — the left hand — and its two dots hug the <b>F3</b> line. <b>Middle C sits exactly between the two staves</b>, on its own little ledger line — together, both five-line staves come from a single historic <b>11-line grand staff</b> whose middle line (line 6) is Middle C.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">G4 — the treble line</button><button class=\"demo\" data-demo=\"n:53\">F3 — the bass line</button><button class=\"demo\" data-demo=\"n:60\">Middle C — in between</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Read patterns, not letters</h4>\n<p>Good readers don’t spell out every note — they read <b>intervals on the page</b>: odd intervals (3rd, 5th, 7th) go <b>line-to-line</b> or <b>space-to-space</b>; even intervals (2nd, 4th, 6th, 8ve) mix <b>line-to-space</b>. Learn a few anchor notes and step from them.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Steps: C D E F G</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Skips: C E G C</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Ledger lines, accidentals & the key signature</h4>\n<p>Notes above or below the staff ride on short <b>ledger lines</b>. A <b>♯ or ♭ written before a note</b> lasts to the end of that bar. The cluster of sharps or flats at the very start — the <b>key signature</b> — applies to the whole piece and names its key.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Put it into practice in <a href=\"#\" data-go=\"read\">Read &amp; play</a> — step-by-step mode waits for the right key, then Assessment scores you against the beat.</p>"
    },
    "ro": {
      "t": "Citirea partiturii",
      "b": "\n<p>Muzica scrisă e un grafic: <b>timpul curge de la stânga la dreapta, înălțimea urcă și coboară</b>. Notele stau pe o grilă de cinci linii — <b>portativul</b>. Fiecare linie și fiecare spațiu corespunde unei note; urci o poziție și treci la nota următoare.</p>\n<h4>Două chei, o singură claviatură</h4>\n<p><b>Cheia sol</b> (𝄞) marchează portativul notelor înalte — de obicei mâna dreaptă. Bucla ei înconjoară linia lui <b>Sol4</b>. <b>Cheia fa</b> (𝄢) e pentru notele joase — mâna stângă — iar cele două puncte ale ei încadrează linia lui <b>Fa3</b>. <b>Do central stă exact între cele două portative</b>, pe propria lui linie suplimentară — împreună, cele două portative provin dintr-un <b>sistem unic de 11 linii</b> a cărui linie mijlocie (linia 6) este Do central.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">Sol4 — linia cheii sol</button><button class=\"demo\" data-demo=\"n:53\">Fa3 — linia cheii fa</button><button class=\"demo\" data-demo=\"n:60\">Do central — între ele</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Citește tipare, nu litere</h4>\n<p>Cititorii buni nu silabisesc fiecare notă — citesc <b>intervale pe pagină</b>: intervalele impare (3, 5, 7) sar de pe <b>linie pe linie</b> sau <b>spațiu pe spațiu</b>; cele pare (2, 4, 6, 8) merg <b>linie–spațiu</b>. Învață câteva note de reper și pornește de la ele.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Trepte: Do Re Mi Fa Sol</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Salturi: Do Mi Sol Do</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Linii suplimentare, alterații și armura</h4>\n<p>Notele de deasupra sau dedesubtul portativului stau pe <b>linii suplimentare</b> scurte. Un <b>♯ sau ♭ scris înaintea unei note</b> ține până la finalul măsurii. Grupul de diezi sau bemoli de la început — <b>armura</b> — e valabil pentru toată piesa și îi indică tonalitatea.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Pune totul în practică în <a href=\"#\" data-go=\"read\">Citește și cântă</a> — modul „pas cu pas” așteaptă clapa corectă, apoi Evaluarea îți dă un scor după cât de exact cânți pe timp.</p>"
    },
    "es": {
      "t": "Lectura de partituras",
      "b": "\n<p>Una partitura es una gráfica: <b>el tiempo avanza de izquierda a derecha, la altura sube y baja</b>. Las notas se asientan sobre una cuadrícula de cinco líneas: el <b>pentagrama</b>. Cada línea y cada espacio representa un nombre de nota; sube una posición y el nombre sube una letra.</p>\n<h4>Dos claves, un teclado</h4>\n<p>La <b>clave de sol</b> (𝄞) señala el pentagrama para las notas más agudas, habitualmente la mano derecha. Su espiral envuelve la línea de <b>Sol4 (G4)</b>. La <b>clave de fa</b> (𝄢) es para las notas más graves (mano izquierda), y sus dos puntos abrazan la línea de <b>Fa3 (F3)</b>. <b>El Do central se sitúa exactamente entre ambos pentagramas</b>, sobre su propia línea adicional pequeña. Juntos, los dos pentagramas de cinco líneas proceden de un único <b>gran pentagrama</b> histórico de 11 líneas, cuya línea central (la 6.ª) es el Do central.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">Sol4 — la línea de clave de sol</button><button class=\"demo\" data-demo=\"n:53\">Fa3 — la línea de clave de fa</button><button class=\"demo\" data-demo=\"n:60\">Do central — justo en medio</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Lee patrones, no letras aisladas</h4>\n<p>Quienes leen bien a primera vista no deletrean cada nota: leen <b>intervalos sobre la página</b>: los intervalos impares (3.ª, 5.ª, 7.ª) van de <b>línea a línea</b> o de <b>espacio a espacio</b>; los pares (2.ª, 4.ª, 6.ª, 8.ª) mezclan <b>línea y espacio</b>. Aprende unas pocas notas de referencia y muévete a partir de ellas.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Pasos: C D E F G</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Saltos: C E G C</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Líneas adicionales, alteraciones y armadura</h4>\n<p>Las notas situadas por encima o por debajo del pentagrama descansan sobre breves <b>líneas adicionales</b>. Un <b>♯ o ♭ escrito delante de una nota</b> mantiene su efecto hasta el final de ese compás. El grupo de sostenidos o bemoles al principio del pentagrama (la <b>armadura de clave</b>) se aplica a toda la pieza y define su tonalidad.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Ponlo en práctica en <a href=\"#\" data-go=\"read\">Leer y tocar</a>: el modo paso a paso espera a que toques la tecla correcta, y luego el modo Evaluación puntúa cómo te ajustas al pulso.</p>"
    },
    "fr": {
      "t": "Lire une partition",
      "b": "\n<p>Une partition est un graphique : <b>le temps s’écoule de gauche à droite, la hauteur varie de bas en haut</b>. Les notes se placent sur une grille de cinq lignes — la <b>portée</b>. Chaque ligne et chaque interligne correspond à un nom de note ; monter d’une position fait monter d’une lettre.</p>\n<h4>Deux clés, un seul clavier</h4>\n<p>La <b>clé de sol</b> (𝄞) indique les notes aiguës — généralement jouées par la main droite. Son enroulement désigne la ligne du <b>Sol4 (G4)</b>. La <b>clé de fa</b> (𝄢) est réservée aux notes graves — main gauche — et ses deux points encadrent la ligne du <b>Fa3 (F3)</b>. <b>Le do central se place exactement entre les deux portées</b>, sur sa propre petite ligne supplémentaire : ensemble, les deux portées de cinq lignes viennent d’une seule grande portée historique de 11 lignes, dont la ligne centrale (la 6e) est le do central.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">Sol4 — la ligne de la clé de sol</button><button class=\"demo\" data-demo=\"n:53\">Fa3 — la ligne de la clé de fa</button><button class=\"demo\" data-demo=\"n:60\">Do central — juste entre les deux</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Lire des motifs, pas des lettres isolées</h4>\n<p>Les bons lecteurs ne déchiffrent pas chaque note individuellement : ils lisent <b>les intervalles sur la page</b> : les intervalles impairs (tierce, quinte, septième) vont de ligne à ligne ou d’interligne à interligne ; les intervalles pairs (seconde, quarte, sixte, octave) vont d’une ligne à un interligne. Apprenez quelques notes de repère et déplacez-vous à partir d’elles.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Degrés conjoints : do ré mi fa sol</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Sauts : do mi sol do</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Lignes supplémentaires, altérations et armure</h4>\n<p>Les notes situées au-dessus ou en dessous de la portée s’appuient sur de courtes <b>lignes supplémentaires</b>. Un <b>♯ ou ♭ placé devant une note</b> reste valable jusqu’à la fin de la mesure. Le groupe de dièses ou de bémols au tout début de la portée — l’<b>armure</b> — s’applique à tout le morceau et détermine sa tonalité.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Mettez cela en pratique dans <a href=\"#\" data-go=\"read\">Lire et jouer</a> — le mode pas à pas attend la touche exacte, puis l’Évaluation mesure votre précision en rythme.</p>"
    },
    "de": {
      "t": "Notenlesen lernen",
      "b": "\n<p>Geschriebene Musik ist ein Koordinatensystem: <b>die Zeit fließt von links nach rechts, die Tonhöhe verläuft von unten nach oben</b>. Noten sitzen auf einem Raster aus fünf Linien – dem <b>Notensystem</b>. Jede Linie und jeder Zwischenraum entspricht einem Stammtonnamen; rückt man eine Position nach oben, rückt der Name um einen Buchstaben weiter.</p>\n<h4>Zwei Schlüssel, eine Klaviatur</h4>\n<p>Der <b>Violinschlüssel</b> (𝄞) bezeichnet das System für höhere Töne – meist die rechte Hand. Sein Kringel umschließt die <b>G4</b>-Linie. Der <b>Bassschlüssel</b> (𝄢) ist für tiefere Töne bestimmt – die linke Hand – und seine zwei Punkte fassen die <b>F3</b>-Linie ein. <b>Das mittlere C liegt genau zwischen den beiden Notensystemen</b>, auf einer eigenen kleinen Hilfslinie – beide Fünfliniensysteme gehen auf ein einziges historisches <b>Elf-Linien-System</b> zurück, dessen mittlere Linie (Linie 6) das mittlere C ist.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">G4 — die Violinschlüssel-Linie</button><button class=\"demo\" data-demo=\"n:53\">F3 — die Bassschlüssel-Linie</button><button class=\"demo\" data-demo=\"n:60\">Mittleres C — genau dazwischen</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Lies Muster, nicht einzelne Buchstaben</h4>\n<p>Erfahrene Notenleser buchstabieren nicht jeden Ton einzeln – sie erfassen <b>Intervalle im Notenbild</b>: Ungerade Intervalle (Terz, Quinte, Septime) gehen von <b>Linie zu Linie</b> oder von <b>Zwischenraum zu Zwischenraum</b>; gerade Intervalle (Sekunde, Quarte, Sexte, Oktave) wechseln von <b>Linie zu Zwischenraum</b>. Präge dir einige feste Anker-Noten ein und orientiere dich von dort aus schrittweise.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Schritte: C D E F G</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Sprünge: C E G C</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Hilfslinien, Versetzungszeichen &amp; Generalvorzeichen</h4>\n<p>Noten über oder unter dem System sitzen auf kurzen <b>Hilfslinien</b>. Ein <b>♯ oder ♭ direkt vor einer Note</b> gilt bis zum Ende des aktuellen Takts. Die Vorzeichengruppe ganz zu Beginn – die <b>Generalvorzeichen</b> – gilt für das gesamte Stück und legt seine Grundtonart fest.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Wende dein Wissen direkt an in <a href=\"#\" data-go=\"read\">Lesen &amp; spielen</a> — der Schritt-für-Schritt-Modus wartet auf die richtige Taste, danach prüft der Modus „Bewertung“ dein Spiel im Takt.</p>"
    },
    "it": {
      "t": "Leggere la musica",
      "b": "\n<p>La musica scritta è un grafico:  <b>il tempo scorre da sinistra a destra, l'altezza dal basso verso l'alto</b>. Le note si posizionano su una griglia di cinque linee — il  <b>pentagramma</b>. Ogni linea e ogni spazio rappresentano una nota; salendo di una posizione, il nome sale di una lettera.</p>\n<h4>Due chiavi, una sola tastiera</h4>\n<p>La  <b>chiave di violino</b>  (𝄞) contrassegna il pentagramma per le note più acute — di solito la mano destra. La sua voluta avvolge la linea del  <b>G4</b>. La  <b>chiave di basso</b>  (𝄢) serve per le note più gravi — la mano sinistra — e i suoi due punti abbracciano la linea del  <b>F3</b>.  <b>Il do centrale si trova esattamente tra i due pentagrammi</b>, sul proprio taglio addizionale: insieme, i due pentagrammi di cinque linee derivano da un unico antico pentagramma di 11 linee, la cui linea centrale (la sesta) è il do centrale.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">Sol4 — linea di violino</button><button class=\"demo\" data-demo=\"n:53\">Fa3 — linea di basso</button><button class=\"demo\" data-demo=\"n:60\">Do centrale — in mezzo</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Leggere schemi, non lettere</h4>\n<p>I bravi lettori non sillabano ogni singola nota — leggono gli  <b>intervalli sulla pagina</b>: gli intervalli dispari (terza, quinta, settima) vanno da linea a linea o da spazio a spazio, quelli pari (seconda, quarta, sesta, ottava) da linea a spazio. Impara poche note di riferimento e muoviti da quelle.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Gradi congiunti: C D E F G</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Salti di terza: C E G C</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Tagli addizionali, alterazioni e armatura di chiave</h4>\n<p>Le note sopra o sotto il pentagramma poggiano su brevi  <b>tagli addizionali</b>. Un  <b>diesis (♯) o bemolle (♭) scritto davanti a una nota</b>  rimane valido fino alla stanghetta della battuta. Il gruppo di diesis o bemolli all'inizio di ogni rigo — l’<b>armatura di chiave</b>  — vale per l'intero brano e ne definisce la tonalità.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Mettilo in pratica in  <a href=\"#\" data-go=\"read\">Leggi &amp; suona</a>  — la modalità passo dopo passo aspetta il tasto corretto, poi la Valutazione misura la tua precisione a tempo.</p>"
    },
    "pt-BR": {
      "t": "Leitura de partitura",
      "b": "\n<p>Uma partitura é um gráfico: <b>o tempo avança da esquerda para a direita, a altura sobe e desce</b>. As notas ficam sobre uma grade de cinco linhas: a <b>pauta (pentagrama)</b>. Cada linha e cada espaço representa um nome de nota; suba uma posição e o nome avançará uma letra.</p>\n<h4>Duas claves, um teclado</h4>\n<p>A <b>clave de sol</b> (𝄞) indica a pauta para as notas mais agudas, normalmente a mão direita. Sua espiral envolve a linha de <b>Sol4 (G4)</b>. A <b>clave de fá</b> (𝄢) é para as notas mais graves (mão esquerda), e seus dois pontos abraçam a linha de <b>Fá3 (F3)</b>. <b>O Dó central fica exatamente entre as duas pautas</b>, sobre sua própria linha suplementar pequena. As duas pautas de cinco linhas vêm de uma única <b>grande pauta histórica de 11 linhas</b>, cuja linha central (a 6ª) é o Dó central.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"n:67\">Sol4 — linha da clave de sol</button><button class=\"demo\" data-demo=\"n:53\">Fá3 — linha da clave de fá</button><button class=\"demo\" data-demo=\"n:60\">Dó central — bem no meio</button></div>\n<div data-staff=\"n_clefs\"></div>\n<h4>Leia padrões, não letras isoladas</h4>\n<p>Bons leitores à primeira vista não soletram nota por nota: leem <b>intervalos na página</b>. Os intervalos ímpares (3ª, 5ª, 7ª) vão de <b>linha a linha</b> ou de <b>espaço a espaço</b>; os pares (2ª, 4ª, 6ª, 8ª) misturam <b>linha e espaço</b>. Memorize algumas notas de referência e avance a partir delas.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:60.62.64.65.67\">Graus conjuntos: C D E F G</button><button class=\"demo\" data-demo=\"run:60.64.67.72\">Saltos: C E G C</button></div>\n<div data-staff=\"n_steps\"></div>\n<h4>Linhas suplementares, acidentes e armadura</h4>\n<p>Notas acima ou abaixo da pauta repousam sobre pequenas <b>linhas suplementares</b>. Um <b>♯ ou ♭ escrito antes de uma nota</b> mantém seu efeito até o final do compasso. O grupo de sustenidos ou bemóis no início da pauta (a <b>armadura de clave</b>) aplica-se a toda a peça e define sua tonalidade.</p>\n<div data-staff=\"n_acc\"></div>\n<p class=\"learn-note\">Coloque em prática em <a href=\"#\" data-go=\"read\">Ler e tocar</a>: o modo passo a passo aguarda você tocar a tecla certa, e a Avaliação mede sua precisão no ritmo da pulsação.</p>"
    }
  },
  {
    "id": "symbols",
    "icon": "↻",
    "en": {
      "t": "Road signs: repeats, codas, pedal & ornaments",
      "b": "\n<p>Composers save paper with <b>navigation marks</b> — they tell you where to jump instead of writing music out twice. Read them before you start playing, like checking a map.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Repeats &amp; jumps</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Repeat signs</b> — play the section between them twice. If there is no start sign, go back to the beginning. <b>1st / 2nd endings</b> (brackets over bars) change only the last bar(s) of the repeat.</li>\n<li><b>D.C.</b> (<i>da capo</i>, “from the head”) — go back to the very beginning. <b>D.S.</b> (<i>dal segno</i>) — go back to the sign <span class=\"fm\">𝄋</span>.</li>\n<li><b>al Fine</b> — then stop at the word <i>Fine</i> (“end”). <b>al Coda</b> — play until “To Coda”, then jump to the coda <span class=\"fm\">𝄌</span>, the closing tail.</li>\n</ul>\n<h4>Pedal, fingering &amp; ornaments</h4>\n<ul>\n<li><b>Ped. … ✱</b> or a bracket line — hold the sustain (right) pedal, then lift. Change pedal with each new harmony so chords don’t smear.</li>\n<li><b>Fingering numbers</b> — 1 is the thumb, 5 the little finger, in both hands. Small numbers above or below notes are suggestions that save you from running out of fingers.</li>\n<li><b>Ornaments</b> decorate a note: <b>tr</b> trill (rapid alternation with the note above), <b>mordent</b> (one quick flick to the neighbour and back), <b>turn</b> (𝆗 — above, note, below, note), <b>grace note</b> (a tiny note crushed in just before the beat).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Trill on C</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordent</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Turn</button></div>\n<p class=\"learn-note\">Before playing a new piece, trace its road map with your finger: where are the repeats, where does D.C. send you, where is <i>Fine</i>? Most “wrong notes” in a first run-through are actually wrong turns.</p>"
    },
    "ro": {
      "t": "Indicatoare: repetiții, coda, pedală și ornamente",
      "b": "\n<p>Compozitorii economisesc hârtie cu <b>semne de navigație</b> — îți arată unde să sari, ca muzica să nu fie scrisă de două ori. Citește-le înainte să începi, ca pe o hartă.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Repetiții și salturi</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Semne de repetiție</b> — cânți de două ori secțiunea dintre ele. Dacă lipsește semnul de început, te întorci la început. <b>Volta 1 / volta 2</b> (paranteze deasupra măsurilor) schimbă doar ultima măsură (ultimele măsuri) a repetiției.</li>\n<li><b>D.C.</b> (<i>da capo</i>, „de la cap”) — te întorci la început. <b>D.S.</b> (<i>dal segno</i>) — te întorci la semnul <span class=\"fm\">𝄋</span>.</li>\n<li><b>al Fine</b> — apoi te oprești la cuvântul <i>Fine</i> („sfârșit”). <b>al Coda</b> — cânți până la „To Coda”, apoi sari la coda <span class=\"fm\">𝄌</span>, finalul piesei.</li>\n</ul>\n<h4>Pedală, digitație și ornamente</h4>\n<ul>\n<li><b>Ped. … ✱</b> sau o linie cu paranteză — ții pedala de rezonanță (dreapta), apoi o ridici. Schimbă pedala la fiecare armonie nouă, ca acordurile să nu se amestece.</li>\n<li><b>Digitația</b> — 1 e degetul mare, 5 degetul mic, la ambele mâini. Cifrele mici de deasupra sau de sub note sunt sugestii care te ajută să nu rămâi fără degete.</li>\n<li><b>Ornamentele</b> decorează o notă: <b>tr</b> tril (alternare rapidă cu nota de deasupra), <b>mordent</b> (o atingere rapidă a notei vecine, cu revenire), <b>grupet</b> (𝆗 — deasupra, nota, dedesubt, nota), <b>apogiatură scurtă</b> (o notă mică „strivită” chiar înaintea timpului).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Tril pe Do</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordent</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Grupet</button></div>\n<p class=\"learn-note\">Înainte să cânți o piesă nouă, urmărește-i traseul cu degetul: unde sunt repetițiile, unde te trimite D.C., unde e <i>Fine</i>? Multe „note greșite” la prima citire sunt de fapt viraje greșite.</p>"
    },
    "es": {
      "t": "Señales de ruta: repeticiones, codas, pedal y ornamentos",
      "b": "\n<p>Los compositores ahorran espacio con <b>marcas de navegación</b>: te indican adónde saltar en lugar de escribir la música dos veces. Léelas antes de empezar a tocar, como quien consulta un mapa.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Repeticiones y saltos</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Barras de repetición</b>: toca dos veces la sección comprendida entre ellas. Si no hay barra de inicio, regresa al principio. Las <b>casillas de 1.ª y 2.ª vez</b> (corchetes sobre los compases) cambian solo el último compás o los últimos compases de la repetición.</li>\n<li><b>D.C.</b> (<i>da capo</i>, «desde la cabeza»): vuelve al principio de todo. <b>D.S.</b> (<i>dal segno</i>): regresa al signo <span class=\"fm\">𝄋</span>.</li>\n<li><b>al Fine</b>: detén la interpretación donde ponga la palabra <i>Fine</i> («final»). <b>al Coda</b>: toca hasta la indicación «Al Coda» y salta directamente a la coda <span class=\"fm\">𝄌</span>, la sección final de cierre.</li>\n</ul>\n<h4>Pedal, digitación y ornamentos</h4>\n<ul>\n<li><b>Ped. … ✱</b> o una línea con corchete: pisa el pedal de resonancia (derecho) y luego suéltalo. Cambia el pedal con cada nueva armonía para que los acordes no suenen borrosos.</li>\n<li><b>Números de digitación</b>: el 1 es el pulgar y el 5 el meñique en ambas manos. Los números pequeños sobre o bajo las notas son sugerencias que evitan quedarte sin dedos a mitad de frase.</li>\n<li><b>Los ornamentos</b> decoran una nota: <b>tr</b> trino (alternancia rápida con la nota superior), <b>mordente</b> (un toque rápido a la nota vecina y vuelta), <b>grupeto</b> (𝆗: superior, nota, inferior, nota), <b>apoyatura o acciaccatura</b> (una nota pequeña apoyada justo antes del pulso).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Trino en Do</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordente</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Grupeto</button></div>\n<p class=\"learn-note\">Antes de tocar una pieza nueva, recorre su mapa con el dedo: dónde están las repeticiones, adónde te envía el D.C., dónde está <i>Fine</i>… La mayoría de «notas erróneas» en una primera lectura son simplemente giros equivocados en el camino.</p>"
    },
    "fr": {
      "t": "Repères de navigation : reprises, codas, pédale et ornements",
      "b": "\n<p>Les compositeurs économisent de l’espace grâce aux <b>signes de navigation</b> : ils vous indiquent où sauter au lieu de recopier deux fois la musique. Lisez-les avant de jouer, comme on consulte un itinéraire.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Reprises et sauts</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Barres de reprise</b> — rejouez la section comprise entre les barres. S’il n’y a pas de barre d’ouverture, reprenez depuis le début. Les <b>1re / 2e fois</b> (crochets au-dessus des mesures) ne modifient que la ou les dernières mesures de la reprise.</li>\n<li><b>D.C.</b> (<i>da capo</i>, « depuis la tête ») — retournez tout au début. <b>D.S.</b> (<i>dal segno</i>) — retournez au signe <span class=\"fm\">𝄋</span>.</li>\n<li><b>al Fine</b> — arrêtez-vous ensuite au mot <i>Fine</i> (« fin »). <b>al Coda</b> — jouez jusqu’à « To Coda », puis sautez directement à la coda <span class=\"fm\">𝄌</span>, la section finale conclusive.</li>\n</ul>\n<h4>Pédale, doigté et ornements</h4>\n<ul>\n<li><b>Ped. … ✱</b> ou une ligne à crochets — enfoncez la pédale forte (droite), puis relâchez. Renouvelez la pédale à chaque changement d’harmonie pour que les accords ne se brouillent pas.</li>\n<li><b>Numéros de doigté</b> — 1 est le pouce, 5 l’auriculaire, aux deux mains. Ces petits chiffres au-dessus ou sous les notes sont des conseils précieux pour ne pas vous retrouver à court de doigts.</li>\n<li><b>Les ornements</b> décorent une note : <b>tr</b> trille (alternance rapide avec la note supérieure), <b>mordant</b> (un battement vif vers la voisine et retour), <b>grupetto</b> (𝆗 — au-dessus, note, en dessous, note), <b>acciaccature</b> (une toute petite note écrasée juste avant le temps).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Trille sur do</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordant</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Grupetto</button></div>\n<p class=\"learn-note\">Avant de déchiffrer un nouveau morceau, suivez son parcours du doigt : où sont les reprises, où renvoie le D.C., où est le mot <i>Fine</i> ? La plupart des « fausses notes » à la première lecture sont simplement de mauvais aiguillages.</p>"
    },
    "de": {
      "t": "Wegweiser: Wiederholungen, Codas, Pedal & Verzierungen",
      "b": "\n<p>Komponisten sparen Notenpapier mit <b>Navigationszeichen</b> — sie weisen den Weg, statt Musik doppelt auszuschreiben. Lies sie vor dem Spielen wie eine Landkarte.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Wiederholungen &amp; Sprünge</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Wiederholungszeichen</b> — spiele den Abschnitt zwischen den Doppelstrichen zweimal. Fehlt das Anfangszeichen, wiederhole von ganz vorne. <b>1. / 2. Voltenklammer</b> (Klammern über den Takten) ändert nur den letzten Takt oder die letzten Takte der Wiederholung.</li>\n<li><b>D.C.</b> (<i>da capo</i>, „vom Kopf an“) — springe ganz zum Anfang des Stücks zurück. <b>D.S.</b> (<i>dal segno</i>) — springe zum Zeichen <span class=\"fm\">𝄋</span> zurück.</li>\n<li><b>al Fine</b> — spiele dann bis zum Wort <i>Fine</i> („Ende“) und halte dort an. <b>al Coda</b> — spiele bis zur Anweisung „To Coda“ und springe dann zur Coda <span class=\"fm\">𝄌</span>, dem abschließenden Schlussteil.</li>\n</ul>\n<h4>Pedal, Fingersatz &amp; Verzierungen</h4>\n<ul>\n<li><b>Ped. … ✱</b> oder eine Klammerlinie — halte das rechte Haltepedal (Sustain) gedrückt und hebe es am Stern an. Wechsle das Pedal bei jedem Harmoniewechsel, damit Klänge nicht verschwimmen.</li>\n<li><b>Fingersatz-Zahlen</b> — 1 ist der Daumen, 5 der kleine Finger in beiden Händen. Kleine Zahlen über oder unter den Noten sind Empfehlungen, damit dir die Finger nicht ausgehen.</li>\n<li><b>Verzierungen</b> schmücken eine Note melodisch aus: <b>tr</b> Triller (rascher Wechsel mit der oberen Nebennote), <b>Mordent</b> (ein kurzer Praller zur Nebennote und zurück), <b>Doppelschlag</b> (𝆗 — oben, Hauptnote, unten, Hauptnote), <b>Vorschlagsnote</b> (eine winzige Note, kurz vor dem Schlag hineingequetscht).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Triller auf C</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordent</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Doppelschlag</button></div>\n<p class=\"learn-note\">Fahre vor dem Spielen eines neuen Stücks den Ablauf mit dem Finger ab: Wo liegen Wiederholungen, wohin schickt dich das D.C., wo steht <i>Fine</i>? Die meisten „falschen Töne“ beim ersten Durchspielen sind schlicht falsche Abzweigungen.</p>"
    },
    "it": {
      "t": "Segni di navigazione: ritornelli, code, pedale e abbellimenti",
      "b": "\n<p>I compositori risparmiano carta grazie ai  <b>segni di navigazione</b>  — ti dicono dove saltare invece di riscrivere la musica due volte. Leggili prima di iniziare a suonare, come quando consulti una mappa.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Ritornelli e salti</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Segni di ritornello</b>  — suona due volte la sezione compresa tra di essi. Se non c'è il segno di apertura, torna direttamente all'inizio del brano. Le  <b>caselle di 1ª e 2ª volta</b>  (parentesi sopra le battute) modificano solo l'ultima battuta o le ultime battute prima della ripetizione.</li>\n<li><b>D.C.</b>  (<i>da capo</i>) — torna all'inizio assoluto del brano.  <b>D.S.</b>  (<i>dal segno</i>) — torna al segno  <span class=\"fm\">𝄋</span>.</li>\n<li><b>al Fine</b>  — fermati alla parola  <i>Fine</i>.  <b>al Coda</b>  — suona fino all'indicazione «al Coda», poi salta alla Coda  <span class=\"fm\">𝄌</span>, la sezione conclusiva del brano.</li>\n</ul>\n<h4>Pedale, diteggiatura e abbellimenti</h4>\n<ul>\n<li><b>Ped. … ✱</b>  o una linea a staffa — premi il pedale di risonanza (destro), poi sollevalo. Cambia pedale a ogni cambio di accordo per non impastare i suoni.</li>\n<li><b>Numeri di diteggiatura</b>  — 1 è il pollice, 5 il mignolo, per entrambe le mani. I piccoli numeri sopra o sotto le note sono suggerimenti per non rimanere a corto di dita.</li>\n<li><b>Gli abbellimenti</b>  decorano una nota:  <b>tr</b>  trillo (rapida alternanza con la nota superiore),  <b>mordente</b>  (un rapido tocco alla nota vicina e ritorno),  <b>gruppetto</b>  (𝆗 — nota sopra, nota reale, sotto, nota reale),  <b>acciaccatura</b>  (una minuscola nota suonata un istante prima del tempo).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Trillo su C</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordente</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Gruppetto</button></div>\n<p class=\"learn-note\">Prima di eseguire un nuovo brano, tracciane la mappa con un dito: dove sono i ritornelli, dove ti manda il D.C., dov'è la  <i>Fine</i>? Spesso le «note sbagliate» alla prima lettura sono in realtà svolte mancate.</p>"
    },
    "pt-BR": {
      "t": "Sinais de navegação: repetições, codas, pedal e ornamentos",
      "b": "\n<p>Os compositores economizam espaço com <b>sinais de navegação</b>: indicam para onde pular em vez de escrever a música duas vezes. Leia-os antes de começar a tocar, como quem consulta um mapa.</p>\n<div data-staff=\"sym1\"></div>\n<h4>Repetições e saltos</h4>\n<ul>\n<li><span class=\"fm\">𝄆 … 𝄇</span> <b>Barras de repetição</b>: toque duas vezes a seção entre elas. Se não houver barra inicial, volte ao começo. As <b>casas de 1ª e 2ª vez</b> (chaves sobre os compassos) alteram apenas o compasso final da repetição.</li>\n<li><b>D.C.</b> (<i>da capo</i>, “do início”): volta ao princípio de tudo. <b>D.S.</b> (<i>dal segno</i>): retorna ao sinal <span class=\"fm\">𝄋</span>.</li>\n<li><b>al Fine</b>: encerre a execução onde estiver a palavra <i>Fine</i> (“fim”). <b>al Coda</b>: toque até a indicação “Al Coda” e salte direto para a coda <span class=\"fm\">𝄌</span>, a seção de encerramento.</li>\n</ul>\n<h4>Pedal, dedilhado e ornamentos</h4>\n<ul>\n<li><b>Ped. … ✱</b> ou uma linha com entalhes: pressione o pedal de sustentação (direito) e solte. Troque o pedal a cada mudança de harmonia para não embolar os acordes.</li>\n<li><b>Números de dedilhado</b>: 1 é o polegar e 5 é o mindinho em ambas as mãos. Os números pequenos sobre ou sob as notas são sugestões para não faltar dedo no meio da frase.</li>\n<li><b>Os ornamentos</b> enfeitam uma nota: <b>tr</b> trinado (alternância rápida com a nota superior), <b>mordente</b> (toque rápido na nota vizinha e volta), <b>grupeto</b> (𝆗: superior, nota, inferior, nota), <b>apojatura ou aciaccatura</b> (uma nota pequena executada imediatamente antes ou sobre o tempo).</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:72.74.72.74.72.74.72.74.72\">Trinado em Dó</button><button class=\"demo\" data-demo=\"run:72.74.72\">Mordente</button><button class=\"demo\" data-demo=\"run:74.72.71.72\">Grupeto</button></div>\n<p class=\"learn-note\">Antes de tocar uma peça nova, trace seu mapa com o dedo: onde estão as repetições, para onde o D.C. te manda, onde fica o <i>Fine</i>… A maioria dos “erros de notas” na primeira leitura são apenas desvios no caminho.</p>"
    }
  },
  {
    "id": "dyn",
    "icon": "ƒ",
    "en": {
      "t": "Dynamics & articulation",
      "b": "\n<p>The notes tell you <b>what</b> to play; the markings around them tell you <b>how</b>. These are what turn typing into music.</p>\n<h4>Dynamics — how loud</h4>\n<ul>\n<li><span class=\"fm\">pp</span> pianissimo — very soft · <span class=\"fm\">p</span> piano — soft · <span class=\"fm\">mp</span> mezzo-piano — medium soft</li>\n<li><span class=\"fm\">mf</span> mezzo-forte — medium loud · <span class=\"fm\">f</span> forte — loud · <span class=\"fm\">ff</span> fortissimo — very loud</li>\n<li><b>crescendo</b> (hairpin &lt;) — gradually louder · <b>diminuendo</b> (&gt;) — gradually softer</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Articulation — how notes touch</h4>\n<ul>\n<li><b>Legato</b> (a slur arc over notes) — smooth and connected; one finger releases as the next lands.</li>\n<li><b>Staccato</b> (a dot) — short and detached; bounce off the key.</li>\n<li><b>Accent</b> (&gt;) — lean into the note. <b>Tenuto</b> (–) — hold its full value, slightly weighted.</li>\n<li>A <b>tie</b> joins two notes of the same pitch into one longer note; a <b>fermata</b> (𝄐) holds a note beyond the beat.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">On a piano, dynamics come from key speed. Étude’s synth responds to MIDI velocity — try the same chord soft, then hard, in <a href=\"#\" data-go=\"explore\">Explore</a> and listen to the colour change, not just the volume.</p>"
    },
    "ro": {
      "t": "Dinamică și articulație",
      "b": "\n<p>Notele îți spun <b>ce</b> să cânți; semnele din jurul lor îți spun <b>cum</b>. Ele fac diferența dintre simpla apăsare a clapelor și muzică.</p>\n<h4>Dinamica — cât de tare</h4>\n<ul>\n<li><span class=\"fm\">pp</span> pianissimo — foarte încet · <span class=\"fm\">p</span> piano — încet · <span class=\"fm\">mp</span> mezzo-piano — potrivit de încet</li>\n<li><span class=\"fm\">mf</span> mezzo-forte — potrivit de tare · <span class=\"fm\">f</span> forte — tare · <span class=\"fm\">ff</span> fortissimo — foarte tare</li>\n<li><b>crescendo</b> (furculiță &lt;) — treptat mai tare · <b>diminuendo</b> (&gt;) — treptat mai încet</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Articulația — cum se ating notele</h4>\n<ul>\n<li><b>Legato</b> (legătură de expresie peste note) — lin și legat; un deget se ridică exact când următorul apasă clapa.</li>\n<li><b>Staccato</b> (punct) — scurt și detașat; desprinde-te repede de pe clapă.</li>\n<li><b>Accent</b> (&gt;) — apasă nota cu greutate. <b>Tenuto</b> (–) — ține valoarea întreagă, ușor apăsat.</li>\n<li><b>Legato-ul de prelungire</b> unește două note de aceeași înălțime într-una mai lungă; <b>fermata</b> (𝄐) ține nota peste durata ei.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">La pian, dinamica vine din viteza clapei. Sintetizatorul din Étude reacționează la intensitatea MIDI (velocity) — încearcă același acord încet, apoi tare, în <a href=\"#\" data-go=\"explore\">Explorează</a> și ascultă cum se schimbă culoarea, nu doar volumul.</p>"
    },
    "es": {
      "t": "Dinámica y articulación",
      "b": "\n<p>Las notas indican <b>qué</b> tocar; las indicaciones a su alrededor indican <b>cómo</b>. Son las que transforman el pulsar teclas en auténtica música.</p>\n<h4>Dinámica: el volumen</h4>\n<ul>\n<li><span class=\"fm\">pp</span> pianissimo — muy suave · <span class=\"fm\">p</span> piano — suave · <span class=\"fm\">mp</span> mezzo-piano — moderadamente suave</li>\n<li><span class=\"fm\">mf</span> mezzo-forte — moderadamente fuerte · <span class=\"fm\">f</span> forte — fuerte · <span class=\"fm\">ff</span> fortissimo — muy fuerte</li>\n<li><b>crescendo</b> (regulador &lt;) — gradualmente más fuerte · <b>diminuendo</b> (&gt;) — gradualmente más suave</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Articulación: cómo se tocan las notas</h4>\n<ul>\n<li><b>Legato</b> (una ligadura curva sobre las notas): suave y conectado; un dedo suelta la tecla justo cuando el siguiente se apoya.</li>\n<li><b>Staccato</b> (un punto sobre o bajo la nota): corto y separado; rebota ágilmente sobre la tecla.</li>\n<li><b>Acento</b> (&gt;): destaca con peso la nota. <b>Tenuto</b> (–): mantén su duración completa con un ligero apoyo expresivo.</li>\n<li>Una <b>ligadura de prolongación</b> enlaza dos notas de la misma altura en un único sonido continuo; un <b>calderón</b> (𝄐) prolonga la nota más allá del pulso.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">En el piano, la dinámica nace de la velocidad con que baja la tecla. El sintetizador de Étude responde a la velocidad MIDI: prueba el mismo acorde suave y luego fuerte en <a href=\"#\" data-go=\"explore\">Explorar</a> y escucha cómo cambia el timbre, no solo el volumen.</p>"
    },
    "fr": {
      "t": "Nuances et articulation",
      "b": "\n<p>Les notes indiquent <b>ce qu’il faut</b> jouer ; les indications autour précisent <b>comment</b>. Ce sont elles qui transforment une simple frappe de touches en musique vivante.</p>\n<h4>Nuances — l’intensité sonore</h4>\n<ul>\n<li><span class=\"fm\">pp</span> pianissimo — très doux · <span class=\"fm\">p</span> piano — doux · <span class=\"fm\">mp</span> mezzo-piano — moyennement doux</li>\n<li><span class=\"fm\">mf</span> mezzo-forte — moyennement fort · <span class=\"fm\">f</span> forte — fort · <span class=\"fm\">ff</span> fortissimo — très fort</li>\n<li><b>crescendo</b> (soufflet &lt;) — de plus en plus fort · <b>diminuendo</b> (&gt;) — de plus en plus doux</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Articulation — le toucher des notes</h4>\n<ul>\n<li><b>Legato</b> (une liaison courbe au-dessus des notes) — lié et fluide ; un doigt relâche la touche au moment précis où le suivant se pose.</li>\n<li><b>Staccato</b> (un point) — bref et détaché ; rebondissez sur la touche.</li>\n<li><b>Accent</b> (&gt;) — attaquez la note avec fermeté. <b>Tenuto</b> (–) — tenez toute sa durée, avec un léger appui expressif.</li>\n<li>Une <b>liaison de prolongation</b> réunit deux notes de même hauteur en un son unique continu ; un <b>point d’orgue</b> (𝄐) prolonge la note au-delà de sa durée écrite.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">Sur un piano, la nuance provient de la vitesse d’attaque. Le synthétiseur d’Étude réagit à la vélocité MIDI : essayez le même accord doucement puis vigoureusement dans <a href=\"#\" data-go=\"explore\">Explorer</a> et écoutez la couleur changer, pas seulement le volume.</p>"
    },
    "de": {
      "t": "Dynamik & Artikulation",
      "b": "\n<p>Die Noten verraten dir, <b>was</b> du spielen sollst; die Zeichen darum herum sagen dir, <b>wie</b>. Sie machen aus bloßem Tastenanschlagen echte Musik.</p>\n<h4>Dynamik — wie laut</h4>\n<ul>\n<li><span class=\"fm\">pp</span> pianissimo — sehr leise · <span class=\"fm\">p</span> piano — leise · <span class=\"fm\">mp</span> mezzopiano — mittelleise</li>\n<li><span class=\"fm\">mf</span> mezzoforte — mittellaut · <span class=\"fm\">f</span> forte — laut · <span class=\"fm\">ff</span> fortissimo — sehr laut</li>\n<li><b>crescendo</b> (Gabel &lt;) — allmählich lauter · <b>diminuendo</b> (&gt;) — allmählich leiser</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Artikulation — wie die Töne gespielt werden</h4>\n<ul>\n<li><b>Legato</b> (ein Bogen über den Noten) — gebunden und fließend; ein Finger löst, sobald der nächste anschlägt.</li>\n<li><b>Staccato</b> (ein Punkt) — kurz und abgesetzt; federnd von der Taste abheben.</li>\n<li><b>Akzent</b> (&gt;) — kräftiger Anschlag auf den Ton. <b>Tenuto</b> (–) — in voller Länge gehalten und leicht gewichtet.</li>\n<li>Ein <b>Haltebogen</b> verbindet zwei Noten gleicher Tonhöhe zu einer längeren Note; eine <b>Fermate</b> (𝄐) hält einen Ton über den Grundschlag hinaus aus.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">Auf dem Klavier entsteht Dynamik durch die Anschlagsgeschwindigkeit der Tasten. Der Synthesizer von Étude reagiert auf MIDI-Anschlagsstärke – probiere denselben Akkord leise und danach kraftvoll im Bereich <a href=\"#\" data-go=\"explore\">Entdecken</a> aus und achte darauf, wie sich die Klangfarbe wandelt, nicht nur die Lautstärke.</p>"
    },
    "it": {
      "t": "Dinamica e articolazione",
      "b": "\n<p>Le note indicano  <b>cosa</b>  suonare; i segni che le circondano indicano  <b>come</b> suonarlo. Sono proprio questi dettagli a trasformare un esercizio in musica viva.</p>\n<h4>Dinamica — l'intensità del suono</h4>\n<ul>\n<li><span class=\"fm\">pp</span>  pianissimo — molto piano ·  <span class=\"fm\">p</span>  piano — piano ·  <span class=\"fm\">mp</span>  mezzo-piano — moderatamente piano</li>\n<li><span class=\"fm\">mf</span>  mezzo-forte — moderatamente forte ·  <span class=\"fm\">f</span>  forte — forte ·  <span class=\"fm\">ff</span>  fortissimo — molto forte</li>\n<li><b>crescendo</b>  (forcella &lt;) — gradualmente più forte ·  <b>diminuendo</b>  (&gt;) — gradualmente più piano</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Articolazione — il tocco delle note</h4>\n<ul>\n<li><b>Legato</b>  (legatura di portamento sopra le note) — fluido e collegato; un dito rilascia il tasto esattamente quando il successivo si abbassa.</li>\n<li><b>Staccato</b>  (un punto) — breve e staccato; rimbalza via dal tasto.</li>\n<li><b>Accento</b>  (&gt;) — dai enfasi e peso alla nota.  <b>Tenuto</b>  (–) — tieni la nota per l'intera durata, leggermente appoggiata.</li>\n<li>Una  <b>legatura di valore</b>  unisce due note della stessa altezza in un unico suono più lungo; una  <b>corona (fermata)</b>  (𝄐) prolunga il suono oltre la sua durata normale.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">Sul pianoforte, la dinamica nasce dalla velocità con cui si abbassa il tasto. Il sintetizzatore di Étude risponde alla velocity MIDI: prova lo stesso accordo piano e poi forte in  <a href=\"#\" data-go=\"explore\">Esplora</a>  e ascolta come cambia il timbro, non solo il volume.</p>"
    },
    "pt-BR": {
      "t": "Dinâmica e articulação",
      "b": "\n<p>As notas indicam <b>o que</b> tocar; as indicações ao redor mostram <b>como</b> tocar. São elas que transformam apertar teclas em música de verdade.</p>\n<h4>Dinâmica: o volume</h4>\n<ul>\n<li><span class=\"fm\">pp</span> pianissimo — muito suave · <span class=\"fm\">p</span> piano — suave · <span class=\"fm\">mp</span> mezzo-piano — moderadamente suave</li>\n<li><span class=\"fm\">mf</span> mezzo-forte — moderadamente forte · <span class=\"fm\">f</span> forte — forte · <span class=\"fm\">ff</span> fortissimo — muito forte</li>\n<li><b>crescendo</b> (regulador &lt;) — gradualmente mais forte · <b>diminuendo</b> (&gt;) — gradualmente mais suave</li>\n</ul>\n<div data-staff=\"dyn1\"></div>\n<h4>Articulação: como tocar cada nota</h4>\n<ul>\n<li><b>Legato</b> (uma ligadura curva sobre as notas): suave e conectado; um dedo solta a tecla no exato instante em que o seguinte pousa.</li>\n<li><b>Staccato</b> (um ponto acima ou abaixo da nota): curto e destacado; salte da tecla com agilidade.</li>\n<li><b>Acento</b> (&gt;): dê ênfase à nota. <b>Tenuto</b> (–): sustente a nota por sua duração total com leve apoio expressivo.</li>\n<li>Uma <b>ligadura de prolongamento</b> une duas notas da mesma altura num único som contínuo; uma <b>fermata</b> (𝄐) prolonga a nota além do tempo regular.</li>\n</ul>\n<div data-staff=\"dyn2\"></div>\n<p class=\"learn-note\">No piano, a dinâmica nasce da velocidade com que a tecla é pressionada. O sintetizador do Étude responde à velocidade MIDI: experimente o mesmo acorde suave e forte em <a href=\"#\" data-go=\"explore\">Explorar</a> e ouça como o timbre muda, não apenas o volume.</p>"
    }
  },
  {
    "id": "rh",
    "icon": "♩",
    "en": {
      "t": "Rhythm & meter",
      "b": "\n<p>Rhythm has two layers: a steady <b>beat</b> (what you tap your foot to) and the pattern of longer and shorter notes riding on top. Beats group into <b>bars</b>; the grouping is the <b>meter</b>, written as a time signature.</p>\n<ul>\n<li><span class=\"fm\">4/4</span> four beats per bar — pop, rock, almost everything. <b>ONE</b> two three four…</li>\n<li><span class=\"fm\">3/4</span> three per bar — the waltz. <b>ONE</b> two three…</li>\n<li><span class=\"fm\">6/8</span> six quick eighths felt as two big beats — a lilting, rolling feel.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">Play 4/4</button><button class=\"demo\" data-demo=\"beat:3\">Play 3/4</button><button class=\"demo\" data-demo=\"beat:68\">Play 6/8</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>Note values</h4>\n<p>Each note value lasts half as long as the one before: <b>whole</b> (4 beats) → <b>half</b> (2) → <b>quarter</b> (1) → <b>eighth</b> (½) → <b>sixteenth</b> (¼). A <b>dot</b> adds half the note’s own length again — a dotted half = 3 beats.</p>\n<p><b>Tempo</b> is the speed of the beat, in beats per minute (BPM): 60 = one per second; 120 = twice as fast.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">The <a href=\"#\" data-go=\"sing\">sight-singing</a> exercises start with long notes and add faster values level by level.</p>"
    },
    "ro": {
      "t": "Ritm și măsură",
      "b": "\n<p>Ritmul are două straturi: o <b>pulsație</b> constantă (bătaia din picior) și succesiunea de note mai lungi și mai scurte care se așază peste ea. Bătăile se grupează în <b>măsuri</b>; gruparea e <b>metrul</b>, scris ca indicație de măsură.</p>\n<ul>\n<li><span class=\"fm\">4/4</span> patru bătăi pe măsură — pop, rock, aproape tot. <b>UNU</b> doi trei patru…</li>\n<li><span class=\"fm\">3/4</span> trei pe măsură — valsul. <b>UNU</b> doi trei…</li>\n<li><span class=\"fm\">6/8</span> șase optimi rapide simțite ca două bătăi mari — o mișcare legănată, unduitoare.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">Ascultă 4/4</button><button class=\"demo\" data-demo=\"beat:3\">Ascultă 3/4</button><button class=\"demo\" data-demo=\"beat:68\">Ascultă 6/8</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>Valorile notelor</h4>\n<p>Fiecare valoare ține jumătate din cea dinainte: <b>notă întreagă</b> (4 bătăi) → <b>doime</b> (2) → <b>pătrime</b> (1) → <b>optime</b> (½) → <b>șaisprezecime</b> (¼). <b>Punctul</b> adaugă încă jumătate din durata notei — o doime cu punct = 3 bătăi.</p>\n<p><b>Tempoul</b> e viteza pulsației, în bătăi pe minut (BPM): 60 = una pe secundă; 120 = de două ori mai repede.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">Exercițiile de <a href=\"#\" data-go=\"sing\">solfegiu la prima vedere</a> încep cu note lungi și adaugă valori mai rapide nivel cu nivel.</p>"
    },
    "es": {
      "t": "Ritmo y compás",
      "b": "\n<p>El ritmo tiene dos planos: un <b>pulso</b> constante (aquello con lo que marcas el compás con el pie) y el patrón de notas largas y cortas que cabalga encima. Los pulsos se agrupan en <b>compases</b>; esa agrupación es la <b>métrica</b>, escrito como indicación de compás.</p>\n<ul>\n<li><span class=\"fm\">4/4</span> cuatro pulsos por compás: pop, rock, casi todo. <b>UNO</b> dos tres cuatro…</li>\n<li><span class=\"fm\">3/4</span> tres pulsos por compás: el vals. <b>UNO</b> dos tres…</li>\n<li><span class=\"fm\">6/8</span> seis corcheas rápidas sentidas como dos grandes pulsos: un balanceo ondulante.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">Escuchar 4/4</button><button class=\"demo\" data-demo=\"beat:3\">Escuchar 3/4</button><button class=\"demo\" data-demo=\"beat:68\">Escuchar 6/8</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>Valores de las figuras</h4>\n<p>Cada figura musical dura la mitad que la precedente: <b>redonda</b> (4 pulsos) → <b>blanca</b> (2) → <b>negra</b> (1) → <b>corchea</b> (½) → <b>semicorchea</b> (¼). Un <b>puntillo</b> añade la mitad del propio valor de la nota: una blanca con puntillo = 3 pulsos.</p>\n<p><b>El tempo</b> es la velocidad del pulso, medida en pulsos por minuto (BPM): 60 = uno por segundo; 120 = el doble de rápido.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">Los ejercicios de <a href=\"#\" data-go=\"sing\">lectura cantada</a> comienzan con notas largas y van añadiendo figuras más rápidas nivel a nivel.</p>"
    },
    "fr": {
      "t": "Rythme et mesure",
      "b": "\n<p>Le rythme possède deux strates : une <b>pulsation</b> régulière (ce que vous marquez du pied) et le motif de notes longues et brèves qui s’y superpose. Les temps se regroupent en <b>mesures</b> ; ce regroupement s’appelle la <b>métrique</b> et s’écrit sous la forme d’un chiffrage de mesure.</p>\n<ul>\n<li><span class=\"fm\">4/4</span> quatre temps par mesure — pop, rock, presque tout. <b>UN</b> deux trois quatre…</li>\n<li><span class=\"fm\">3/4</span> trois temps par mesure — la valse. <b>UN</b> deux trois…</li>\n<li><span class=\"fm\">6/8</span> six croches vives ressenties comme deux grands temps ternaires — un balancement chaloupé.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">Écouter le 4/4</button><button class=\"demo\" data-demo=\"beat:3\">Écouter le 3/4</button><button class=\"demo\" data-demo=\"beat:68\">Écouter le 6/8</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>Valeurs de notes</h4>\n<p>Chaque valeur de note dure la moitié de la précédente : <b>ronde</b> (4 temps) → <b>blanche</b> (2) → <b>noire</b> (1) → <b>croche</b> (½) → <b>double croche</b> (¼). Un <b>point</b> prolonge la note de la moitié de sa durée — une blanche pointée = 3 temps.</p>\n<p><b>Le tempo</b> est la vitesse de la pulsation, en battements par minute (BPM) : 60 = un par seconde ; 120 = deux fois plus rapide.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">Les exercices de <a href=\"#\" data-go=\"sing\">déchiffrage chanté</a> débutent avec des valeurs longues et introduisent des rythmes plus vifs niveau par niveau.</p>"
    },
    "de": {
      "t": "Rhythmus & Taktart",
      "b": "\n<p>Rhythmus besteht aus zwei Schichten: einem gleichmäßigen <b>Grundschlag</b> (zu dem man mit dem Fuß wippt) und dem Geflecht aus längeren und kürzeren Noten darüber. Schläge gruppieren sich zu <b>Takten</b>; die Gruppierung nennt man <b>Taktart</b>, notiert als Bruch zu Beginn.</p>\n<ul>\n<li><span class=\"fm\">4/4</span> vier Schläge pro Takt — Pop, Rock und fast alles andere. <b>EINS</b> zwei drei vier …</li>\n<li><span class=\"fm\">3/4</span> drei Schläge pro Takt — der Walzer. <b>EINS</b> zwei drei …</li>\n<li><span class=\"fm\">6/8</span> sechs rasche Achtel, empfunden als zwei große Dreierschläge — ein wiegendes Spielgefühl.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">4/4 anhören</button><button class=\"demo\" data-demo=\"beat:3\">3/4 anhören</button><button class=\"demo\" data-demo=\"beat:68\">6/8 anhören</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>Notenwerte</h4>\n<p>Jeder Notenwert dauert halb so lang wie der vorangehende: <b>Ganze</b> (4 Schläge) → <b>Halbe</b> (2) → <b>Viertel</b> (1) → <b>Achtel</b> (½) → <b>Sechzehntel</b> (¼). Ein <b>Punkt</b> verlängert die Note um die Hälfte ihres eigenen Wertes – eine punktierte Halbe = 3 Schläge.</p>\n<p><b>Tempo</b> bezeichnet die Geschwindigkeit des Grundschlags in Schlägen pro Minute (BPM): 60 = ein Schlag pro Sekunde; 120 = doppelt so schnell.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">Die Übungen im <a href=\"#\" data-go=\"sing\">Blattsingen</a> beginnen mit langen Tönen und führen Stufe für Stufe zu rascheren Notenwerten.</p>"
    },
    "it": {
      "t": "Ritmo e metro",
      "b": "\n<p>Il ritmo vive su due livelli: una  <b>pulsazione (battito)</b>  costante (quella con cui batti il piede) e la successione di note più lunghe e più corte che ci viaggiano sopra. Le pulsazioni si raggruppano in  <b>battute (misure)</b>; questo raggruppamento è il  <b>metro</b>, scritto come indicazione di tempo.</p>\n<ul>\n<li><span class=\"fm\">4/4</span>  quattro battiti per battuta — pop, rock e la maggior parte dei generi musicali.  <b>UNO</b>  due tre quattro…</li>\n<li><span class=\"fm\">3/4</span>  tre battiti per battuta — il tempo di valzer.  <b>UNO</b>  due tre…</li>\n<li><span class=\"fm\">6/8</span>  sei crome rapide raggruppate in due grandi battiti ternari — un andamento cullante e ondeggiante.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">Ascolta il 4/4</button><button class=\"demo\" data-demo=\"beat:3\">Ascolta il 3/4</button><button class=\"demo\" data-demo=\"beat:68\">Ascolta il 6/8</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>I valori delle note</h4>\n<p>Ogni figura musicale dura la metà di quella precedente:  <b>semibreve</b>  (4 battiti) →  <b>minima</b>  (2) →  <b>semiminima</b>  (1) →  <b>croma</b>  (½) →  <b>semicroma</b>  (¼). Un  <b>punto di valore</b>  aggiunge alla nota la metà della sua durata — una minima col punto vale 3 battiti.</p>\n<p><b>Il tempo</b>  è la velocità della pulsazione, misurata in battiti al minuto (BPM): 60 = un battito al secondo; 120 = due volte più veloce.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">Gli esercizi di  <a href=\"#\" data-go=\"sing\">canto a prima vista</a>  iniziano con valori lunghi e introducono figure più veloci livello dopo livello.</p>"
    },
    "pt-BR": {
      "t": "Ritmo e compasso",
      "b": "\n<p>O ritmo tem dois planos: uma <b>pulsação</b> constante (aquela que você marca com o pé) e o padrão de notas longas e curtas que cavalga sobre ela. As pulsações agrupam-se em <b>compassos</b>; esse agrupamento é a <b>métrica</b>, expressa pela fórmula de compasso.</p>\n<ul>\n<li><span class=\"fm\">4/4</span> quatro tempos por compasso: pop, rock, quase tudo. <b>UM</b> dois três quatro…</li>\n<li><span class=\"fm\">3/4</span> três tempos por compasso: a valsa. <b>UM</b> dois três…</li>\n<li><span class=\"fm\">6/8</span> seis colcheias rápidas sentidas como dois grandes tempos: um balanço ondulante.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:4\">Ouvir 4/4</button><button class=\"demo\" data-demo=\"beat:3\">Ouvir 3/4</button><button class=\"demo\" data-demo=\"beat:68\">Ouvir 6/8</button></div>\n<div data-staff=\"rh1\"></div>\n<h4>Valores das figuras</h4>\n<p>Cada figura musical vale metade da anterior: <b>semibreve</b> (4 tempos) → <b>mínima</b> (2) → <b>semínima</b> (1) → <b>colcheia</b> (½) → <b>semicolcheia</b> (¼). Um <b>ponto de aumento</b> adiciona metade do valor da nota: uma mínima pontuada = 3 tempos.</p>\n<p><b>O andamento (tempo)</b> é a velocidade da pulsação, medida em batimentos por minuto (BPM): 60 = uma batida por segundo; 120 = duas vezes mais rápido.</p>\n<div data-widget=\"metro\"></div>\n<p class=\"learn-note\">Os exercícios de <a href=\"#\" data-go=\"sing\">leitura cantada</a> começam com notas longas e vão introduzindo figuras mais rápidas nível por nível.</p>"
    }
  },
  {
    "id": "rh2",
    "icon": "³",
    "en": {
      "t": "Rests, ties, triplets & syncopation",
      "b": "\n<p>Silence is part of rhythm. Every note value has a matching <b>rest</b> of the same length — count rests exactly as firmly as notes.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Dots &amp; ties</h4>\n<p>A <b>dot</b> adds half the value: a dotted quarter = 1½ beats, usually followed by an eighth to finish the beat. A <b>tie</b> (a curve joining two notes of the <i>same</i> pitch) glues them into one sound — the only way to hold a note across a bar line. Don’t confuse it with a <b>slur</b>, which joins <i>different</i> pitches and means legato.</p>\n<h4>Triplets &amp; syncopation</h4>\n<p>A <b>triplet</b> squeezes three notes into the time of two — a “3” over the group. <b>Syncopation</b> puts the accent where you don’t expect it: on an off-beat, often a note that starts between beats and is held through the next one. It’s the lifeblood of ragtime, jazz, funk and pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Play triplets</button></div>\n<h4>Compound meter</h4>\n<p>In <span class=\"fm\">6/8</span>, <span class=\"fm\">9/8</span> and <span class=\"fm\">12/8</span> the beat is a <b>dotted quarter</b> that splits into <b>three</b> eighths: ONE-and-a TWO-and-a. Simple meters (2/4, 3/4, 4/4) split each beat into two.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Tempo words</h4>\n<p><b>Largo</b> (very slow) · <b>Adagio</b> (slow) · <b>Andante</b> (walking) · <b>Moderato</b> · <b>Allegro</b> (fast, lively) · <b>Presto</b> (very fast). Changes: <b>rit.</b>/<b>rall.</b> slow down gradually, <b>accel.</b> speed up, <b>a tempo</b> back to the original speed, <i>rubato</i> flexible, breathing time.</p>\n<p class=\"learn-note\">Count out loud — “1-and-2-and”, “1-trip-let 2-trip-let” — while you tap. Saying the subdivision is what makes syncopation land in the right place.</p>"
    },
    "ro": {
      "t": "Pauze, legato de prelungire, triolete și sincope",
      "b": "\n<p>Și tăcerea face parte din ritm. Fiecare valoare de notă are o <b>pauză</b> de aceeași durată — numără pauzele la fel de ferm ca notele.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Punctul și legato-ul de prelungire</h4>\n<p><b>Punctul</b> adaugă jumătate din valoare: o pătrime cu punct = 1½ bătăi, urmată de obicei de o optime care completează timpul. <b>Legato-ul de prelungire</b> (un arc între două note de <i>aceeași</i> înălțime) le leagă într-un singur sunet — singurul mod de a ține o notă peste bara de măsură. Nu-l confunda cu <b>legato-ul de expresie</b>, care unește înălțimi <i>diferite</i> și se cântă legat.</p>\n<h4>Triolete și sincope</h4>\n<p><b>Trioletul</b> așază trei note în durata a două — un „3” deasupra grupului. <b>Sincopa</b> pune accentul unde nu-l aștepți: pe contratimp, adesea o notă care începe între bătăi și ține peste următoarea. E esența ragtime-ului, a jazzului, a funk-ului și a muzicii pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Ascultă trioletele</button></div>\n<h4>Măsuri compuse</h4>\n<p>În <span class=\"fm\">6/8</span>, <span class=\"fm\">9/8</span> și <span class=\"fm\">12/8</span> bătaia e o <b>pătrime cu punct</b> care se împarte în <b>trei</b> optimi: UNU-și-a DOI-și-a. Măsurile simple (2/4, 3/4, 4/4) împart fiecare bătaie în două.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Termeni de tempo</h4>\n<p><b>Largo</b> (foarte lent) · <b>Adagio</b> (lent) · <b>Andante</b> (în pas de mers) · <b>Moderato</b> · <b>Allegro</b> (repede, vioi) · <b>Presto</b> (foarte repede). Schimbări: <b>rit.</b>/<b>rall.</b> încetinești treptat, <b>accel.</b> accelerezi, <b>a tempo</b> revii la viteza inițială, <i>rubato</i> timp flexibil, care respiră.</p>\n<p class=\"learn-note\">Numără cu voce tare — „1-și-2-și”, „1-tri-o 2-tri-o” — în timp ce bați tactul. Rostirea subdiviziunii face ca sincopa să cadă exact unde trebuie.</p>"
    },
    "es": {
      "t": "Silencios, ligaduras, tresillos y síncopas",
      "b": "\n<p>El silencio forma parte del ritmo. Cada valor de nota tiene un <b>silencio</b> correspondiente de idéntica duración: cuenta los silencios con la misma firmeza que las notas.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Puntillos y ligaduras</h4>\n<p>Un <b>puntillo</b> añade la mitad del valor: una negra con puntillo = 1½ pulsos, habitualmente seguida de una corchea para completar el pulso. Una <b>ligadura de prolongación</b> (línea curva que une dos notas de la <i>misma</i> altura) las funde en un solo sonido continuo: es el único modo de mantener una nota a través de una línea divisoria. No la confundas con una <b>ligadura de expresión</b>, que une notas de <i>diferente</i> altura e indica legato.</p>\n<h4>Tresillos y síncopa</h4>\n<p>Un <b>tresillo</b> comprime tres notas en el tiempo de dos, señalado con un «3» sobre el grupo. La <b>síncopa</b> coloca el acento donde no se espera: en un contratiempo, a menudo una nota que comienza entre pulsos y se mantiene a lo largo del siguiente. Es el alma del ragtime, el jazz, el funk y el pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Escuchar tresillos</button></div>\n<h4>Compases compuestos</h4>\n<p>En <span class=\"fm\">6/8</span>, <span class=\"fm\">9/8</span> y <span class=\"fm\">12/8</span>, el pulso es una <b>negra con puntillo</b> que se divide en <b>tres</b> corcheas: UNO-y-a DOS-y-a. Los compases simples (2/4, 3/4, 4/4) dividen cada pulso en dos partes iguales.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Términos de tempo</h4>\n<p><b>Largo</b> (muy lento) · <b>Adagio</b> (lento) · <b>Andante</b> (tranquilo, al paso) · <b>Moderato</b> · <b>Allegro</b> (rápido, alegre) · <b>Presto</b> (muy rápido). Cambios: <b>rit.</b>/<b>rall.</b> frenar gradualmente, <b>accel.</b> acelerar, <b>a tempo</b> volver a la velocidad original, <i>rubato</i> tiempo flexible y expresivo.</p>\n<p class=\"learn-note\">Cuenta en voz alta («un-y-dos-y», «un-tre-si-llo dos-tre-si-llo») mientras marcas el pulso. Decir la subdivisión en voz alta es lo que hace que la síncopa caiga en su sitio.</p>"
    },
    "fr": {
      "t": "Silences, liaisons, triolets et syncopes",
      "b": "\n<p>Le silence fait partie intégrante du rythme. Chaque valeur de note correspond à un <b>silence</b> de même durée — comptez les silences avec autant de rigueur que les notes.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Points et liaisons</h4>\n<p>Un <b>point</b> ajoute la moitié de la valeur : une noire pointée = 1½ temps, généralement suivie d’une croche pour compléter le temps. Une <b>liaison de prolongation</b> (un arc reliant deux notes de <i>même</i> hauteur) les fond en un son unique — la seule manière de prolonger une note à travers une barre de mesure. Ne la confondez pas avec une <b>liaison d’expression</b>, qui réunit des notes de hauteurs <i>différentes</i> et commande de jouer legato.</p>\n<h4>Triolets et syncope</h4>\n<p>Un <b>triolet</b> fait entrer trois notes dans la durée normale de deux — indiqué par un « 3 » au-dessus du groupe. La <b>syncope</b> place l’accentuation là où on ne l’attend pas : sur un contretemps, souvent une note attaquée entre les temps et prolongée sur le suivant. C’est le cœur du ragtime, du jazz, du funk et de la pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Écouter les triolets</button></div>\n<h4>Mesure composée</h4>\n<p>En <span class=\"fm\">6/8</span>, <span class=\"fm\">9/8</span> et <span class=\"fm\">12/8</span>, l’unité de temps est une <b>noire pointée</b> qui se décompose en <b>trois</b> croches : UN-la-li DEUX-la-li. Les mesures simples (2/4, 3/4, 4/4) divisent chaque temps en deux parties égales.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Vocabulaire du tempo</h4>\n<p><b>Largo</b> (très lent) · <b>Adagio</b> (lent) · <b>Andante</b> (allant, au pas) · <b>Moderato</b> · <b>Allegro</b> (vif, gai) · <b>Presto</b> (très rapide). Variations : <b>rit.</b>/<b>rall.</b> ralentir progressivement, <b>accel.</b> accélérer, <b>a tempo</b> revenir au tempo initial, <i>rubato</i> souplesse expressive du tempo.</p>\n<p class=\"learn-note\">Comptez à voix haute — « un-et-deux-et », « un-tri-o-let deux-tri-o-let » — tout en battant la mesure. Verbaliser la subdivision est le secret pour caler parfaitement les syncopes.</p>"
    },
    "de": {
      "t": "Pausen, Haltebögen, Triolen & Synkopen",
      "b": "\n<p>Stille ist ein gleichberechtigter Teil des Rhythmus. Jeder Notenwert besitzt eine exakt passende <b>Pause</b> derselben Dauer — zähle Pausen ebenso genau wie klingende Noten.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Punkte &amp; Haltebögen</h4>\n<p>Ein <b>Punkt</b> verlängert den Wert um die Hälfte: eine punktierte Viertel = 1½ Schläge, meist gefolgt von einer Achtel, um den Schlag zu vervollständigen. Ein <b>Haltebogen</b> (eine gebogene Linie, die zwei Noten der <i>gleichen</i> Tonhöhe verbindet) verschmilzt sie zu einem einzigen Klang – die einzige Möglichkeit, eine Note über einen Taktstrich hinweg auszuhalten. Verwechsle ihn nicht mit einem <b>Bindebogen (Legato)</b>, der <i>verschiedene</i> Tonhöhen nahtlos miteinander verbindet.</p>\n<h4>Triolen &amp; Synkopen</h4>\n<p>Eine <b>Triole</b> bringt drei Noten in der Zeitdauer von zweien unter – erkennbar an der „3“ über der Gruppe. <b>Synkopen</b> setzen den Akzent dorthin, wo man ihn nicht erwartet: auf den Offbeat, oft beginnend zwischen den Schlägen und gehalten über den nächsten Schlag. Sie sind das Lebenselixier von Ragtime, Jazz, Funk und Pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Triolen anhören</button></div>\n<h4>Zusammengesetzte Taktarten</h4>\n<p>Im <span class=\"fm\">6/8</span>-, <span class=\"fm\">9/8</span>- und <span class=\"fm\">12/8</span>-Takt ist der Grundschlag eine <b>punktierte Viertel</b>, die sich in <b>drei</b> Achtel unterteilt: EINS-und-a ZWEI-und-a. Einfache Taktarten (2/4, 3/4, 4/4) unterteilen jeden Schlag in zwei.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Tempoangaben</h4>\n<p><b>Largo</b> (sehr langsam, breit) · <b>Adagio</b> (langsam) · <b>Andante</b> (gehend) · <b>Moderato</b> (mäßig) · <b>Allegro</b> (schnell, lebhaft) · <b>Presto</b> (sehr schnell). Tempoänderungen: <b>rit.</b>/<b>rall.</b> langsamer werden, <b>accel.</b> schneller werden, <b>a tempo</b> zurück zum ursprünglichen Tempo, <i>rubato</i> mit flexiblem Tempo.</p>\n<p class=\"learn-note\">Zähle die Unterteilungen beim Klopfen laut mit: „eins-und-zwei-und“ oder „1-Tri-o-le 2-Tri-o-le“. Das hilft dir, Synkopen genau zu treffen.</p>"
    },
    "it": {
      "t": "Pause, legature, terzine e sincopi",
      "b": "\n<p>Il silenzio è parte integrante del ritmo. A ogni figura musicale corrisponde una  <b>pausa</b>  della stessa durata: conta le pause con la stessa precisione con cui conti le note.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Punti e legature di valore</h4>\n<p>Un  <b>punto</b>  aggiunge metà valore: una semiminima col punto = 1½ battiti, solitamente seguita da una croma per completare il tempo. Una  <b>legatura di valore</b>  (una curva che unisce due note della  <i>stessa</i>  altezza) le fonde in un unico suono: è l'unico modo per tenere una nota oltre la stanghetta di battuta. Non confonderla con la  <b>legatura di portamento</b>, che unisce altezze  <i>diverse</i>  e significa legato.</p>\n<h4>Terzine e sincope</h4>\n<p>Una  <b>terzina</b>  racchiude tre note nello spazio di due, indicata da un «3» sopra il gruppo. La  <b>sincope</b>  sposta l'accento dove non te lo aspetti: sul levare, spesso con una nota che inizia tra i battiti e si prolunga sul tempo successivo. È l'anima di ragtime, jazz, funk e pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Ascolta le terzine</button></div>\n<h4>Metro composto</h4>\n<p>In  <span class=\"fm\">6/8</span>,  <span class=\"fm\">9/8</span>  e  <span class=\"fm\">12/8</span>  il battito principale è una  <b>semiminima col punto</b>  che si suddivide in  <b>tre</b>  crome: UN-e-a DUE-e-a. I tempi semplici (2/4, 3/4, 4/4) suddividono ogni battito in due.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Termini di andamento</h4>\n<p><b>Largo</b>  (molto lento) ·  <b>Adagio</b>  (lento) ·  <b>Andante</b>  (a passo di cammino) ·  <b>Moderato</b>  ·  <b>Allegro</b>  (veloce, vivace) ·  <b>Presto</b>  (molto veloce). Variazioni:  <b>rit.</b>/<b>rall.</b>  rallenta gradualmente,  <b>accel.</b>  accelera,  <b>a tempo</b>  torna alla velocità iniziale,  <i>rubato</i>  tempo elastico ed espressivo.</p>\n<p class=\"learn-note\">Conta a voce alta — «1-e-2-e», «1-ter-zi-na 2-ter-zi-na» — mentre batti il tempo. Scandire la suddivisione è ciò che fa cadere la sincope esattamente al posto giusto.</p>"
    },
    "pt-BR": {
      "t": "Pausas, ligaduras, tercinas e síncope",
      "b": "\n<p>O silêncio faz parte do ritmo. Cada figura de nota tem uma <b>pausa</b> correspondente de mesma duração: conte as pausas com a mesma precisão com que conta as notas.</p>\n<div data-staff=\"rh2a\"></div>\n<h4>Pontos e ligaduras</h4>\n<p>Um <b>ponto de aumento</b> acrescenta metade do valor: uma semínima pontuada = 1½ tempos, normalmente seguida de uma colcheia para completar o tempo. Uma <b>ligadura de prolongamento</b> (linha curva unindo duas notas da <i>mesma</i> altura) funde-as num único som sustentado: é a única forma de manter uma nota através de uma barra de compasso. Não confunda com a <b>ligadura de expressão</b>, que une notas de alturas <i>diferentes</i> indicando legato.</p>\n<h4>Tercinas e síncope</h4>\n<p>Uma <b>tercina</b> encaixa três notas no tempo de duas, indicada com um “3” sobre o grupo. A <b>síncope</b> desloca o acento para onde não é esperado: num contratempo, frequentemente iniciando entre os tempos e prolongando-se sobre o tempo forte seguinte. É a alma do ragtime, jazz, samba, funk e pop.</p>\n<div data-staff=\"rh2b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"beat:3t\">Ouvir tercinas</button></div>\n<h4>Compassos compostos</h4>\n<p>Em <span class=\"fm\">6/8</span>, <span class=\"fm\">9/8</span> e <span class=\"fm\">12/8</span>, o pulso é uma <b>semínima pontuada</b> dividida em <b>três</b> colcheias: UM-e-a DOIS-e-a. Já os compassos simples (2/4, 3/4, 4/4) dividem cada tempo em duas partes iguais.</p>\n<div data-staff=\"rh2c\"></div>\n<h4>Termos de andamento</h4>\n<p><b>Largo</b> (muito lento) · <b>Adagio</b> (lento) · <b>Andante</b> (no passo, moderado) · <b>Moderato</b> · <b>Allegro</b> (rápido, alegre) · <b>Presto</b> (muito rápido). Mudanças: <b>rit.</b>/<b>rall.</b> desacelerar gradualmente, <b>accel.</b> acelerar, <b>a tempo</b> voltar à velocidade original, <i>rubato</i> tempo flexível e expressivo.</p>\n<p class=\"learn-note\">Conte em voz alta (“um-e-dois-e”, “um-ter-ci-na dois-ter-ci-na”) enquanto marca o pulso. Dizer a subdivisão em voz alta é o que faz a síncope cair no lugar certo.</p>"
    }
  },
  {
    "id": "iv",
    "icon": "⇄",
    "en": {
      "t": "Intervals",
      "b": "\n<p>An <b>interval</b> is the distance between two notes, counted in half steps. Every melody and every chord is built from them — learn to hear intervals and you can pull songs out of the air.</p>\n<p>Each interval has a size (2nd, 3rd, 5th…) and a quality (major, minor, perfect). Play them all from C:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">m2 · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">M2 · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">m3 · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">M3 · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">P4 · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Tritone · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">P5 · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">m6 · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">M6 · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">m7 · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">M7 · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Octave · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Consonance &amp; dissonance</h4>\n<p>Octaves, 5ths, 4ths, 3rds and 6ths sound <b>stable</b> (consonant). 2nds, 7ths and the tritone sound <b>tense</b> (dissonant) — they want to move somewhere. Music breathes by moving between the two.</p>\n<p class=\"learn-note\">The fastest way to memorise intervals is to anchor each one to a song you know — a major 6th is the start of “My Bonnie”. Browse the <a href=\"#\" data-go=\"songs\">interval song book</a>, then <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">drill them by ear</a>.</p>"
    },
    "ro": {
      "t": "Intervalele",
      "b": "\n<p>Un <b>interval</b> e distanța dintre două note, numărată în semitonuri. Orice melodie și orice acord sunt construite din intervale — învață să le recunoști după ureche și vei putea reproduce melodiile pe care le auzi.</p>\n<p>Fiecare interval are o mărime (secundă, terță, cvintă…) și o calitate (mare, mică, perfectă). Cântă-le pe toate de la Do:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">2m · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">2M · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">3m · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">3M · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">4P · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Triton · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">5P · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">6m · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">6M · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">7m · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">7M · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Octavă · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Consonanță și disonanță</h4>\n<p>Octavele, cvintele, cvartele, terțele și sextele sună <b>stabil</b> (consonante). Secundele, septimele și tritonul sună <b>tensionat</b> (disonante) — cer rezolvare. Muzica respiră alternând între ele.</p>\n<p class=\"learn-note\">Cel mai rapid mod de a memora intervalele e să legi fiecare interval de o melodie cunoscută — o sextă mare deschide „My Bonnie”. Răsfoiește <a href=\"#\" data-go=\"songs\">melodiile pe intervale</a>, apoi <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">exersează-le după ureche</a>.</p>"
    },
    "es": {
      "t": "Los intervalos",
      "b": "\n<p>Un <b>intervalo</b> es la distancia entre dos notas, medida en semitonos. Todas las melodías y todos los acordes se construyen a partir de ellos: aprende a escuchar los intervalos y podrás sacar canciones de oído.</p>\n<p>Cada intervalo tiene una distancia numérica (2.ª, 3.ª, 5.ª…) y una cualidad (mayor, menor, justa). Tócalos todos desde Do (C):</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">2m · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">2M · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">3m · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">3M · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">4J · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Tritono · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">5J · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">6m · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">6M · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">7m · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">7M · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Octava · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Consonancia y disonancia</h4>\n<p>Las octavas, quintas, cuartas, terceras y sextas suenan <b>estables</b> (consonantes). Las segundas, las séptimas y el tritono suenan <b>tensos</b> (disonantes): piden moverse hacia algún sitio. La música respira moviéndose entre ambas sensaciones.</p>\n<p class=\"learn-note\">La forma más rápida de memorizar los intervalos es asociar cada uno a una canción conocida: una 6.ª mayor es el comienzo de «My Bonnie». Explora el <a href=\"#\" data-go=\"songs\">repertorio de canciones por intervalo</a>, y luego <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">entrena el oído</a>.</p>"
    },
    "fr": {
      "t": "Les intervalles",
      "b": "\n<p>Un <b>intervalle</b> est la distance entre deux notes, comptée en demi-tons. Toute mélodie et tout accord sont construits à partir d’intervalles : apprendre à les entendre permet de retrouver les chansons à l’oreille.</p>\n<p>Chaque intervalle a un nombre (seconde, tierce, quinte…) et une qualité (majeur, mineur, juste). Jouez-les tous à partir de do :</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">2nde m · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">2nde M · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">3ce m · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">3ce M · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">4te J · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Triton · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">5te J · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">6te m · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">6te M · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">7e m · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">7e M · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Octave · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Consonance et dissonance</h4>\n<p>Les octaves, quintes, quartes, tierces et sixtes produisent une impression de <b>stabilité</b> (consonance). Les secondes, septièmes et le triton créent une <b>tension</b> (dissonance) et appellent un mouvement. La musique respire en passant de l’une à l’autre.</p>\n<p class=\"learn-note\">Pour mémoriser rapidement les intervalles, associez chacun à une chanson connue : le début de « My Bonnie » forme une sixte majeure. Parcourez le <a href=\"#\" data-go=\"songs\">recueil de chansons par intervalle</a>, puis <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">exercez-vous à les reconnaître à l’oreille</a>.</p>"
    },
    "de": {
      "t": "Intervalle",
      "b": "\n<p>Ein <b>Intervall</b> ist der Abstand zwischen zwei Tönen, gezählt in Halbtonschritten. Jede Melodie und jeder Akkord baut darauf auf – lerne, Intervalle zu hören, und du kannst Lieder einfach nach Gehör nachspielen.</p>\n<p>Jedes Intervall besitzt eine Größe (2., 3., 5. …) und eine Qualität (groß, klein, rein). Spiele sie alle ausgehend von C:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">k2 · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">g2 · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">k3 · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">g3 · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">r4 · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Tritonus · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">r5 · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">k6 · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">g6 · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">k7 · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">g7 · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Oktave · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Konsonanz &amp; Dissonanz</h4>\n<p>Oktaven, Quinten, Quarten, Terzen und Sexten klingen <b>stabil</b> (konsonant). Sekunden, Septimen und der Tritonus klingen <b>spannungsreich</b> (dissonant) – sie drängen nach Auflösung. Musik atmet durch den Wechsel zwischen beiden.</p>\n<p class=\"learn-note\">Am schnellsten prägst du dir Intervalle ein, indem du jedes mit einem bekannten Liedanfang verknüpfst – eine große Sexte eröffnet z. B. „My Bonnie“. Stöbere in der <a href=\"#\" data-go=\"songs\">Intervall-Liedsammlung</a>, und <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">trainiere sie nach Gehör</a>.</p>"
    },
    "it": {
      "t": "Gli intervalli",
      "b": "\n<p>Un  <b>intervallo</b>  è la distanza tra due note, contata in semitoni. Ogni melodia e ogni accordo sono costruiti con gli intervalli: impara a riconoscerli all’ascolto e saprai ricavare le canzoni a orecchio.</p>\n<p>Ogni intervallo ha un numero (2ª, 3ª, 5ª…) e una qualità (maggiore, minore, giusto). Suonali tutti partendo da C:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">2ª minore · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">2ª maggiore · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">3ª minore · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">3ª maggiore · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">4ª giusta · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Tritono · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">5ª giusta · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">6ª minore · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">6ª maggiore · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">7ª minore · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">7ª maggiore · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Ottava · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Consonanza &amp; dissonanza</h4>\n<p>Ottave, quinte, quarte, terze e seste suonano  <b>stabili</b>  (consonanti). Seconde, settime e tritono suonano  <b>tesi</b>  (dissonanti): tendono a risolversi. La musica respira alternando queste due sensazioni.</p>\n<p class=\"learn-note\">Per memorizzare rapidamente gli intervalli, associa ciascuno a una canzone che conosci: «My Bonnie» inizia con una sesta maggiore. Consulta la  <a href=\"#\" data-go=\"songs\">raccolta di canzoni per gli intervalli</a>, poi  <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">esercitati a riconoscerli a orecchio</a>.</p>"
    },
    "pt-BR": {
      "t": "Os intervalos",
      "b": "\n<p>Um <b>intervalo</b> é a distância entre duas notas, contada em semitons. Toda melodia e todo acorde são construídos a partir deles — aprenda a ouvir intervalos e você poderá tirar músicas de ouvido.</p>\n<p>Cada intervalo tem um tamanho (2ª, 3ª, 5ª…) e uma qualidade (maior, menor, justa). Toque todos eles a partir de Dó (C):</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:1\">2ªm · 1</button><button class=\"demo\" data-demo=\"iv:60:2\">2ªM · 2</button><button class=\"demo\" data-demo=\"iv:60:3\">3ªm · 3</button><button class=\"demo\" data-demo=\"iv:60:4\">3ªM · 4</button><button class=\"demo\" data-demo=\"iv:60:5\">4ªJ · 5</button><button class=\"demo\" data-demo=\"iv:60:6\">Trítono · 6</button><button class=\"demo\" data-demo=\"iv:60:7\">5ªJ · 7</button><button class=\"demo\" data-demo=\"iv:60:8\">6ªm · 8</button><button class=\"demo\" data-demo=\"iv:60:9\">6ªM · 9</button><button class=\"demo\" data-demo=\"iv:60:10\">7ªm · 10</button><button class=\"demo\" data-demo=\"iv:60:11\">7ªM · 11</button><button class=\"demo\" data-demo=\"iv:60:12\">Oitava · 12</button></div>\n<div data-staff=\"iv1\"></div>\n<h4>Consonância e dissonância</h4>\n<p>Oitavas, 5ªs, 4ªs, 3ªs e 6ªs soam <b>estáveis</b> (consonantes). 2ªs, 7ªs e o trítono soam <b>tensos</b> (dissonantes) — pedem resolução. A música respira movendo-se entre os dois.</p>\n<p class=\"learn-note\">A forma mais rápida de memorizar intervalos é associar cada um a uma canção conhecida — uma 6ª maior é o início de “My Bonnie”. Explore o <a href=\"#\" data-go=\"songs\">repertório de canções por intervalo</a>, e depois <a href=\"#\" data-go=\"practice\" data-cat=\"interval\">treine o ouvido</a>.</p>"
    }
  },
  {
    "id": "iv2",
    "icon": "⇅",
    "en": {
      "t": "Interval qualities, inversions & compounds",
      "b": "\n<p>An interval has two names: the <b>number</b> (count letter names, both ends included: C up to E = C-D-E = a 3rd) and the <b>quality</b> (count half steps). The number comes from the page; the quality from the keyboard.</p>\n<ul>\n<li><b>Perfect</b> intervals — unison, 4th, 5th, octave. Make them one half step bigger → <b>augmented</b>; smaller → <b>diminished</b> (the unison cannot be diminished — lowering the upper note produces a downward augmented unison).</li>\n<li><b>Major/minor</b> intervals — 2nd, 3rd, 6th, 7th. Major minus a half step = minor; minor minus another = diminished; major plus one = augmented.</li>\n</ul>\n<p>So the same key distance can have two spellings: F–B is an <b>augmented 4th</b>, B–F a <b>diminished 5th</b> — both are the 6-half-step <i>tritone</i>. C–E♭ (minor 3rd) and C–D♯ (augmented 2nd) sound identical, but they mean different things in a key.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Inversion — flip it over</h4>\n<p>Move the bottom note up an octave and the interval inverts. The numbers always add to <b>9</b>, and the qualities swap: major ↔ minor, augmented ↔ diminished, perfect stays perfect. A major 3rd (C–E) inverts to a minor 6th (E–C).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">M3: C–E</button><button class=\"demo\" data-demo=\"iv:64:8\">m6: E–C</button><button class=\"demo\" data-demo=\"iv:60:7\">P5: C–G</button><button class=\"demo\" data-demo=\"iv:67:5\">P4: G–C</button></div>\n<h4>Compound intervals</h4>\n<p>Intervals larger than an octave are <b>compound</b>: subtract 7 to find the simple interval. A 9th is an octave + a 2nd, a 10th an octave + a 3rd. Jazz chord names (9, 11, 13) use these numbers.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">9th: C–D'</button><button class=\"demo\" data-demo=\"iv:60:16\">10th: C–E'</button></div>\n<p class=\"learn-note\">Quick check for any interval: count letters for the number, then compare with the major scale of the bottom note — if the top note is in that scale, the interval is major or perfect.</p>"
    },
    "ro": {
      "t": "Calitatea intervalelor, răsturnări și intervale compuse",
      "b": "\n<p>Un interval are două nume: <b>numărul</b> (numeri treptele, inclusiv cele două capete: Do până la Mi = Do-Re-Mi = terță) și <b>calitatea</b> (numeri semitonurile). Numărul vine din partitură, calitatea de pe claviatură.</p>\n<ul>\n<li>Intervalele <b>perfecte</b> — prima, cvarta, cvinta, octava. Mai mari cu un semiton → <b>mărite</b>; mai mici → <b>micșorate</b> (prima nu poate fi micșorată — coborârea notei de sus produce o primă mărită descendentă).</li>\n<li>Intervalele <b>mari/mici</b> — secunda, terța, sexta, septima. Mare minus un semiton = mică; mică minus încă unul = micșorată; mare plus unul = mărită.</li>\n</ul>\n<p>Aceeași distanță pe claviatură poate avea două scrieri: Fa–Si e o <b>cvartă mărită</b>, Si–Fa o <b>cvintă micșorată</b> — ambele sunt <i>tritonul</i> de 6 semitonuri. Do–Mi♭ (terță mică) și Do–Re♯ (secundă mărită) sună identic, dar înseamnă lucruri diferite într-o tonalitate.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Răsturnarea — inversează notele</h4>\n<p>Mută nota de jos cu o octavă mai sus și intervalul se răstoarnă. Numerele însumează mereu <b>9</b>, iar calitățile se schimbă: mare ↔ mică, mărită ↔ micșorată, perfectă rămâne perfectă. O terță mare (Do–Mi) devine sextă mică (Mi–Do).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">3M: Do–Mi</button><button class=\"demo\" data-demo=\"iv:64:8\">6m: Mi–Do</button><button class=\"demo\" data-demo=\"iv:60:7\">5P: Do–Sol</button><button class=\"demo\" data-demo=\"iv:67:5\">4P: Sol–Do</button></div>\n<h4>Intervale compuse</h4>\n<p>Intervalele mai mari decât octava sunt <b>compuse</b>: scazi 7 ca să afli intervalul simplu. Nona e o octavă + o secundă, decima o octavă + o terță. Numele acordurilor din jazz (9, 11, 13) folosesc aceste numere.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">Nona: Do–Re'</button><button class=\"demo\" data-demo=\"iv:60:16\">Decima: Do–Mi'</button></div>\n<p class=\"learn-note\">Verificare rapidă pentru orice interval: numeri treptele pentru număr, apoi compari cu gama majoră a notei de jos — dacă nota de sus e în acea gamă, intervalul e mare sau perfect.</p>"
    },
    "es": {
      "t": "Cualidades, inversiones e intervalos compuestos",
      "b": "\n<p>Un intervalo tiene dos nombres: el <b>número</b> (cuenta los nombres de notas, incluyendo ambos extremos: Do hacia arriba hasta Mi = Do-Re-Mi = una 3.ª) y la <b>cualidad</b> (cuenta los semitonos). El número se lee en la página; la cualidad en el teclado.</p>\n<ul>\n<li><b>Intervalos justos</b>: unísono, 4.ª, 5.ª y octava. Si los haces un semitono más grandes → <b>aumentados</b>; un semitono más pequeños → <b>disminuidos</b> (el unísono no puede disminuirse: bajar la nota superior produce un unísono aumentado descendente).</li>\n<li><b>Intervalos mayores/menores</b>: 2.ª, 3.ª, 6.ª y 7.ª. Mayor menos un semitono = menor; menor menos otro = disminuido; mayor más uno = aumentado.</li>\n</ul>\n<p>De este modo, la misma distancia física en teclas puede tener dos escrituras: Fa–Si es una <b>4.ª aumentada</b>; Si–Fa es una <b>5.ª disminuida</b>: ambos corresponden al <i>tritono</i> de 6 semitonos. Do–Mi♭ (3.ª menor) y Do–Re♯ (2.ª aumentada) suenan idénticos en el teclado, pero representan funciones distintas dentro de una tonalidad.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Inversión: darle la vuelta al intervalo</h4>\n<p>Traslada la nota inferior una octava hacia arriba y el intervalo se invierte. Los números siempre suman <b>9</b>, y las cualidades se intercambian: mayor ↔ menor, aumentado ↔ disminuido, y justo permanece justo. Una 3.ª mayor (C–E) se invierte en una 6.ª menor (E–C).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">3M: C–E</button><button class=\"demo\" data-demo=\"iv:64:8\">6m: E–C</button><button class=\"demo\" data-demo=\"iv:60:7\">5J: C–G</button><button class=\"demo\" data-demo=\"iv:67:5\">4J: G–C</button></div>\n<h4>Intervalos compuestos</h4>\n<p>Los intervalos mayores que una octava son <b>compuestos</b>: resta 7 para conocer el intervalo simple correspondiente. Una 9.ª es una octava + una 2.ª; una 10.ª es una octava + una 3.ª. Las extensiones de acordes en jazz (9, 11, 13) emplean estos números.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">9.ª: C–D'</button><button class=\"demo\" data-demo=\"iv:60:16\">10.ª: C–E'</button></div>\n<p class=\"learn-note\">Comprobación rápida de cualquier intervalo: cuenta las letras para obtener el número y compáralo con la escala mayor de la nota grave: si la nota aguda pertenece a esa escala, el intervalo es mayor o justo.</p>"
    },
    "fr": {
      "t": "Qualités, renversements et intervalles redoublés",
      "b": "\n<p>Un intervalle comporte deux indications : le <b>nom de l’intervalle</b> (comptez les degrés sur la portée en incluant les deux extrémités : do montant à mi = do-ré-mi = une tierce) et la <b>qualité</b> (comptez les demi-tons). Le nom vient de la portée ; la qualité vient du clavier.</p>\n<ul>\n<li><b>Intervalles justes</b> — unisson, quarte, quinte, octave. Agrandis d’un demi-ton → <b>augmentés</b> ; réduits d’un demi-ton → <b>diminués</b> (l’unisson ne peut pas être diminué : abaisser la note supérieure donne un unisson augmenté descendant).</li>\n<li><b>Intervalles majeurs/mineurs</b> — seconde, tierce, sixte, septième. Majeur moins un demi-ton = mineur ; mineur moins un autre = diminué ; majeur plus un = augmenté.</li>\n</ul>\n<p>Ainsi, la même distance sur le clavier peut avoir deux orthographes : fa–si est une <b>quarte augmentée</b>, si–fa une <b>quinte diminuée</b> — toutes deux forment le <i>triton</i> de 6 demi-tons. Do–mi♭ (tierce mineure) et do–ré♯ (seconde augmentée) sonnent de façon identique, mais remplissent des fonctions différentes dans une tonalité.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Renversement — inverser l’intervalle</h4>\n<p>Montez la note grave d’une octave et l’intervalle est renversé. La somme des chiffres donne toujours <b>9</b>, et les qualités s’échangent : majeur ↔ mineur, augmenté ↔ diminué, et juste reste juste. Une 3ce majeure (do–mi) se renverse en une 6te mineure (mi–do).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">3ce M : do–mi</button><button class=\"demo\" data-demo=\"iv:64:8\">6te m : mi–do</button><button class=\"demo\" data-demo=\"iv:60:7\">5te J : do–sol</button><button class=\"demo\" data-demo=\"iv:67:5\">4te J : sol–do</button></div>\n<h4>Intervalles redoublés</h4>\n<p>Les intervalles plus grands qu’une octave sont qualifiés de <b>redoublés</b> : retranchez 7 pour trouver l’intervalle simple équivalent. Une 9e est une octave + une seconde ; une 10e une octave + une tierce. Les enrichissements d’accords en jazz (9, 11, 13) utilisent cette numérotation.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">9e : do–ré'</button><button class=\"demo\" data-demo=\"iv:60:16\">10e : do–mi'</button></div>\n<p class=\"learn-note\">Astuce pour identifier rapidement un intervalle : comptez les degrés pour trouver le nombre, puis comparez avec la gamme majeure de la note du bas — si la note supérieure appartient à cette gamme, l’intervalle est majeur ou juste.</p>"
    },
    "de": {
      "t": "Intervallqualitäten, Umkehrungen & zusammengesetzte Intervalle",
      "b": "\n<p>Ein Intervall besitzt zwei Namen: die <b>Zahl</b> (zähle Stammtonnamen einschließlich beider Enden: C aufwärts nach E = C-D-E = eine Terz) und die <b>Qualität</b> (zähle Halbtonschritte). Die Zahl stammt aus dem Notenbild, die Qualität von den Tasten.</p>\n<ul>\n<li><b>Reine</b> Intervalle — Prime, Quarte, Quinte, Oktave. Einen Halbtonschritt weiter → <b>übermäßig</b>; enger → <b>vermindert</b> (die Prime kann nicht vermindert werden – senkt man den oberen Ton, entsteht eine übermäßige Prime abwärts).</li>\n<li><b>Große und kleine</b> Intervalle — 2., 3., 6., 7. Stufe. Groß minus Halbton = klein; klein minus Halbton = vermindert; groß plus Halbton = übermäßig.</li>\n</ul>\n<p>Derselbe Tastenabstand kann zwei Schreibweisen haben: F–H (international F–B) ist eine <b>übermäßige Quarte</b>, H–F eine <b>verminderte Quinte</b> — beide umfassen den <i>Tritonus</i> aus 6 Halbtönen. C–Es (kleine Terz) und C–Dis (übermäßige Sekunde) klingen identisch, bedeuten in einer Tonart aber etwas anderes.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Umkehrung — Intervall auf den Kopf stellen</h4>\n<p>Versetze den unteren Ton um eine Oktave nach oben, und das Intervall kehrt sich um. Die Ziffernsumme ergibt immer <b>9</b>, und die Qualitäten tauschen sich: groß ↔ klein, übermäßig ↔ vermindert, rein bleibt rein. Eine große Terz (C–E) kehrt sich um zur kleinen Sexte (E–C).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">g3: C–E</button><button class=\"demo\" data-demo=\"iv:64:8\">k6: E–C</button><button class=\"demo\" data-demo=\"iv:60:7\">r5: C–G</button><button class=\"demo\" data-demo=\"iv:67:5\">r4: G–C</button></div>\n<h4>Zusammengesetzte Intervalle</h4>\n<p>Intervalle größer als eine Oktave nennt man <b>zusammengesetzt</b>: Ziehe 7 ab, um das Grundintervall zu finden. Eine None ist Oktave + Sekunde, eine Dezime Oktave + Terz. Die Zahlen jazztypischer Akkordsymbole (9, 11, 13) stammen daher.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">9.: C–D'</button><button class=\"demo\" data-demo=\"iv:60:16\">10.: C–E'</button></div>\n<p class=\"learn-note\">Schnellprüfung für jedes Intervall: Zähle für die Zahl die Stammtonnamen, vergleiche dann mit der Dur-Tonleiter des unteren Tons – liegt der obere Ton in dieser Tonleiter, ist das Intervall groß oder rein.</p>"
    },
    "it": {
      "t": "Specie degli intervalli, rivolti e intervalli composti",
      "b": "\n<p>Un intervallo ha due coordinate: il  <b>numero</b>  (conta le note estreme incluse: da C a E = C-D-E = una terza) e la  <b>specie (qualità)</b>  (conta i semitoni). Il numero viene dal rigo; la qualità dalla tastiera.</p>\n<ul>\n<li><b>Intervalli giusti</b>  — unisono, quarta, quinta, ottava. Allargali di un semitono →  <b>aumentati</b>; restringili di un semitono →  <b>diminuiti</b> (l’unisono non può essere diminuito: abbassando la nota superiore si ottiene un unisono aumentato discendente).</li>\n<li><b>Intervalli maggiori/minori</b>  — seconda, terza, sesta, settima. Maggiore meno un semitono = minore; minore meno un altro = diminuito; maggiore più uno = aumentato.</li>\n</ul>\n<p>Così la stessa distanza sui tasti può avere due notazioni: F–B è una  <b>quarta aumentata</b>, B–F una  <b>quinta diminuita</b>  — entrambi sono il  <i>tritono</i> da 6 semitoni. C–E♭ (terza minore) e C–D♯ (seconda aumentata) suonano identici, ma hanno funzioni diverse nella tonalità.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Rivolto — rovesciare l'intervallo</h4>\n<p>Sposta la nota inferiore un'ottava più in alto e l'intervallo si rivolta. La somma dei numeri è sempre  <b>9</b>, e le qualità si scambiano: maggiore ↔ minore, aumentato ↔ diminuito, giusto resta giusto. Una terza maggiore (C–E) si rivolta in una sesta minore (E–C).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">3M: C–E</button><button class=\"demo\" data-demo=\"iv:64:8\">6m: E–C</button><button class=\"demo\" data-demo=\"iv:60:7\">5G: C–G</button><button class=\"demo\" data-demo=\"iv:67:5\">4G: G–C</button></div>\n<h4>Intervalli composti</h4>\n<p>Gli intervalli più ampi di un'ottava sono  <b>composti</b>: sottrai 7 per trovare l'intervallo semplice. Una nona è un'ottava + una seconda, una decima un'ottava + una terza. Le sigle degli accordi jazz (9, 11, 13) usano questi numeri.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">9ª: C–D'</button><button class=\"demo\" data-demo=\"iv:60:16\">10ª: C–E'</button></div>\n<p class=\"learn-note\">Regola rapida per qualsiasi intervallo: conta le lettere per il numero, poi confronta con la scala maggiore della nota inferiore — se la nota superiore appartiene a quella scala, l'intervallo è maggiore o giusto.</p>"
    },
    "pt-BR": {
      "t": "Qualidades, inversões e intervalos compostos",
      "b": "\n<p>Um intervalo tem dois nomes: o <b>número</b> (conte os nomes das notas, incluindo os extremos: Dó subindo até Mi = Dó-Ré-Mi = uma 3ª) e a <b>qualidade</b> (conte os semitons). O número você lê na pauta; a qualidade, no teclado.</p>\n<ul>\n<li><b>Intervalos justos</b>: uníssono, 4ª, 5ª e oitava. Se ficarem um semitom maiores, tornam-se <b>aumentados</b>; um semitom menores, <b>diminutos</b> (o uníssono não pode ser diminuto: abaixar a nota superior produz um uníssono aumentado descendente).</li>\n<li><b>Intervalos maiores/menores</b>: 2ª, 3ª, 6ª e 7ª. Maior menos um semitom = menor; menor menos outro = diminuto; maior mais um = aumentado.</li>\n</ul>\n<p>Assim, a mesma distância física nas teclas pode ter duas grafias: Fá–Si é uma <b>4ª aumentada</b>; Si–Fá é uma <b>5ª diminuta</b>: ambos são o <i>trítono</i> de 6 semitons. Dó–Mi♭ (3ª menor) e Dó–Ré♯ (2ª aumentada) soam idênticos nas teclas, mas têm papéis bem diferentes numa tonalidade.</p>\n<div data-staff=\"iv2a\"></div>\n<h4>Inversão: virando o intervalo</h4>\n<p>Leve a nota inferior uma oitava para cima e o intervalo se inverterá. Os números sempre somam <b>9</b>, e as qualidades se trocam: maior ↔ menor, aumentado ↔ diminuto, e justo permanece justo. Uma 3ª maior (C–E) inverte para uma 6ª menor (E–C).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:4\">3ªM: C–E</button><button class=\"demo\" data-demo=\"iv:64:8\">6ªm: E–C</button><button class=\"demo\" data-demo=\"iv:60:7\">5ªJ: C–G</button><button class=\"demo\" data-demo=\"iv:67:5\">4ªJ: G–C</button></div>\n<h4>Intervalos compostos</h4>\n<p>Intervalos maiores que uma oitava são <b>compostos</b>: subtraia 7 para saber o intervalo simples equivalente. Uma 9ª é uma oitava + uma 2ª; uma 10ª é uma oitava + uma 3ª. Os nomes de acordes do jazz (9, 11, 13) usam esses números.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"iv:60:14\">9ª: C–D'</button><button class=\"demo\" data-demo=\"iv:60:16\">10ª: C–E'</button></div>\n<p class=\"learn-note\">Dica rápida para qualquer intervalo: conte os nomes das notas para saber o número e compare com a escala maior da nota de baixo: se a nota de cima estiver nessa escala, o intervalo é maior ou justo.</p>"
    }
  },
  {
    "id": "sc",
    "icon": "♬",
    "en": {
      "t": "Scales & keys",
      "b": "\n<p>A <b>scale</b> is a ladder of whole (W) and half (H) steps. The pattern is what matters — start it on any note and you get the same flavour, just higher or lower. The <b>major scale</b> is the sound of “Do Re Mi”:</p>\n<p><span class=\"fm\">W · W · H · W · W · W · H</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">C major</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">G major — same shape</button></div>\n<p>The <b>natural minor</b> scale rearranges the same steps for a darker mood: <span class=\"fm\">W · H · W · W · H · W · W</span>. Every major scale hides a minor one that uses exactly the same notes, starting from its 6th degree — <b>A minor</b> is the <i>relative minor</i> of C major.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">A minor</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">C major pentatonic</button><button class=\"demo\" data-demo=\"sc:60:Blues\">C blues</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>The finger-4 landmark on piano scales:</b> in the major scales of C, G, D, A and E, right-hand finger <b>4</b> falls once per octave on degree <b>7</b> (the leading tone) and left-hand finger <b>4</b> on degree <b>2</b> (<b>F major</b> too); in flat keys, RH finger 4 tracks <b>B♭</b>.</p>\n<h4>So what is a “key”?</h4>\n<p>Saying a song is “in C major” means the C major scale is its home base: its notes feel right, and the note C feels like <b>home</b>. The sharps or flats that scale needs are written once at the start of the staff — the <b>key signature</b>.</p>\n<p class=\"learn-note\">Pentatonic scales drop the two “spicy” degrees (4 and 7 of the major scale in the major pentatonic, 2 and 6 of the natural minor in the minor pentatonic) — five notes that sound good in almost any order, which is why they’re everywhere from folk to rock solos. <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Drill scales →</a></p>"
    },
    "ro": {
      "t": "Game și tonalități",
      "b": "\n<p>O <b>gamă</b> e o scară de tonuri (T) și semitonuri (S). Tiparul contează — pornește-l de pe orice notă și obții aceeași culoare, doar mai sus sau mai jos. <b>Gama majoră</b> sună ca „Do Re Mi”-ul pe care îl știi:</p>\n<p><span class=\"fm\">T · T · S · T · T · T · S</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do major</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">Sol major — aceeași formă</button></div>\n<p><b>Minorul natural</b> rearanjează aceiași pași pentru o culoare mai întunecată: <span class=\"fm\">T · S · T · T · S · T · T</span>. Fiecare gamă majoră ascunde una minoră cu exact aceleași note, pornind de pe treapta a 6-a — <b>La minor</b> e <i>relativa minoră</i> a lui Do major.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La minor</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">Do pentatonică majoră</button><button class=\"demo\" data-demo=\"sc:60:Blues\">Do blues</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>Reperul degetului 4 în game:</b> în gamele majore cu diezi (Do, Sol, Re, La, Mi), degetul <b>4</b> al mâinii drepte cade o singură dată pe octavă, pe treapta a <b>7-a</b> (sensibila), iar al mâinii stângi pe treapta a <b>2-a</b> (sau a <b>4-a</b> în Fa major); în gamele cu bemoli, mâna dreaptă pune degetul 4 pe <b>Si♭</b>.</p>\n<h4>Ce e o „tonalitate”?</h4>\n<p>Când spunem că o piesă e „în Do major”, înseamnă că gama Do major îi este baza: notele ei sună firesc, iar nota Do se simte ca <b>acasă</b>. Diezii sau bemolii gamei se scriu o singură dată, la începutul portativului — <b>armura</b>.</p>\n<p class=\"learn-note\">Pentatonicele renunță la cele două trepte „picante” (4 și 7 din gama majoră la pentatonica majoră, 2 și 6 din minora naturală la pentatonica minoră) — cinci note care sună bine aproape în orice ordine; de aceea apar peste tot, de la folclor la solouri rock. <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Exersează gamele →</a></p>"
    },
    "es": {
      "t": "Escalas y tonalidades",
      "b": "\n<p>Una <b>escala</b> es una escalera de tonos (T) y semitonos (S). El patrón es lo esencial: empieza en cualquier nota y obtendrás el mismo color sonoro, solo que más agudo o más grave. La <b>escala mayor</b> es el sonido familiar de «Do Re Mi»:</p>\n<p><span class=\"fm\">T · T · S · T · T · T · S</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do mayor (C)</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">Sol mayor (G) — idéntica estructura</button></div>\n<p>La escala <b>menor natural</b> reordena esas mismas distancias para lograr un tono más sombrío: <span class=\"fm\">T · S · T · T · S · T · T</span>. Toda escala mayor esconde una menor que utiliza exactamente las mismas notas, comenzando desde su 6.º grado: <b>La menor (Am)</b> es la <i>menor relativa</i> de Do mayor.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La menor (Am)</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">Pentatónica mayor de Do</button><button class=\"demo\" data-demo=\"sc:60:Blues\">Blues en Do</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>La referencia del dedo 4 en las escalas de piano:</b> en las escalas mayores de Do, Sol, Re, La y Mi, el dedo <b>4</b> de la mano derecha cae una vez por octava en el grado <b>7</b> (la sensible) y el dedo <b>4</b> de la mano izquierda en el grado <b>2</b> (también en Fa mayor); en las tonalidades con bemoles, el dedo 4 de la mano derecha coincide con <b>Si♭</b>.</p>\n<h4>¿Qué es exactamente una «tonalidad»?</h4>\n<p>Decir que una canción está «en Do mayor» significa que la escala de Do mayor es su centro de reposo: sus notas suenan naturales y la nota Do transmite la sensación de <b>llegar a casa</b>. Las alteraciones que esa escala necesita se escriben una sola vez al inicio del pentagrama: la <b>armadura de clave</b>.</p>\n<p class=\"learn-note\">Las escalas pentatónicas omiten los dos grados más inestables (4 y 7 de la escala mayor en la pentatónica mayor; 2 y 6 de la menor natural en la pentatónica menor): cinco notas que suenan bien en casi cualquier orden, razón por la que están presentes en todas partes, desde el folk hasta los solos de rock. <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Practicar escalas →</a></p>"
    },
    "fr": {
      "t": "Gammes et tonalités",
      "b": "\n<p>Une <b>gamme</b> est une succession de tons (T) et de demi-tons (S). C’est le motif qui compte : en le commençant sur une autre note, on conserve la même couleur, mais plus aiguë ou plus grave. La <b>gamme majeure</b> est celle de « do ré mi » :</p>\n<p><span class=\"fm\">T · T · S · T · T · T · S</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do majeur</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">Sol majeur : même structure</button></div>\n<p>La gamme <b>mineure naturelle</b> dispose les mêmes intervalles autrement, pour une couleur plus sombre : <span class=\"fm\">T · S · T · T · S · T · T</span>. Chaque gamme majeure possède une gamme mineure utilisant exactement les mêmes notes et commençant sur son sixième degré : <b>La mineur</b> est la <i>relative mineure</i> de do majeur.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La mineur</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">Pentatonique majeure de do</button><button class=\"demo\" data-demo=\"sc:60:Blues\">Blues en do</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>Le repère du 4e doigt dans les gammes au piano :</b> dans les gammes majeures de do, sol, ré, la et mi, le doigt <b>4</b> de la main droite tombe une fois par octave sur le <b>7</b>e degré (la sensible) et le doigt <b>4</b> de la main gauche sur le <b>2</b>e degré (fa majeur compris) ; dans les tonalités avec bémols, le doigt 4 de la main droite suit le <b>si♭</b>.</p>\n<h4>Qu’est-ce qu’une tonalité ?</h4>\n<p>Dire qu’une chanson est « en do majeur » signifie que la gamme de do majeur lui sert de point d’appui : ses notes semblent naturelles et la note do donne une impression de <b>retour au point de départ</b>. Les dièses ou bémols nécessaires à cette gamme sont inscrits une fois au début de la portée : c’est l’<b>armure</b>.</p>\n<p class=\"learn-note\">Les gammes pentatoniques omettent les deux degrés les plus « piquants » (4 et 7 de la gamme majeure dans la pentatonique majeure, 2 et 6 de la mineure naturelle dans la pentatonique mineure) : ces cinq notes sonnent bien dans presque n’importe quel ordre, d’où leur présence partout, de la musique traditionnelle aux solos de rock. <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Travailler les gammes →</a></p>"
    },
    "de": {
      "t": "Tonleitern & Tonarten",
      "b": "\n<p>Eine <b>Tonleiter</b> ist eine Abfolge von Ganzton- (GT) und Halbtonschritten (HT). Entscheidend ist das Schrittmuster: Beginne auf einem beliebigen Ton, und du erhältst denselben Charakter, nur höher oder tiefer. Die <b>Dur-Tonleiter</b> ist der vertraute Klang von „Do Re Mi“:</p>\n<p><span class=\"fm\">GT · GT · HT · GT · GT · GT · HT</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">C-Dur</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">G-Dur — dieselbe Gestalt</button></div>\n<p>Die <b>natürliche Moll-Tonleiter</b> ordnet dieselben Schritte für eine dunklere Stimmung neu an: <span class=\"fm\">GT · HT · GT · GT · HT · GT · GT</span>. Jede Dur-Tonleiter birgt eine Moll-Tonleiter mit genau denselben Tönen in sich, beginnend auf der 6. Stufe – <b>a-Moll</b> ist die <i>parallele Molltonart</i> zu C-Dur.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">a-Moll</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">C-Dur-Pentatonik</button><button class=\"demo\" data-demo=\"sc:60:Blues\">C-Blues</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>Der Finger-4-Orientierungspunkt bei Klaviertonleitern:</b> In Dur-Tonleitern mit Kreuzen (C, G, D, A, E) fällt der Finger <b>4</b> der rechten Hand einmal pro Oktave auf die <b>7.</b> Stufe (den Leitton), der Finger <b>4</b> der linken Hand auf die <b>2.</b> Stufe (in F-Dur auf die <b>4.</b> Stufe). In Tonarten mit Be-Vorzeichen liegt der Finger 4 der rechten Hand auf <b>B♭</b>.</p>\n<h4>Was ist eigentlich eine „Tonart“?</h4>\n<p>Wenn ein Lied „in C-Dur“ steht, bedeutet das: Die C-Dur-Tonleiter ist das tonale Fundament, ihre Töne fühlen sich passend an und der Ton C wirkt wie das musikalische <b>Zuhause</b>. Die benötigten Vorzeichen stehen einmal am Zeilenanfang – die <b>Generalvorzeichen</b>.</p>\n<p class=\"learn-note\">Pentatonische Tonleitern lassen die beiden spannungsgeladenen Stufen weg (4 und 7 der Dur-Tonleiter bei der Dur-Pentatonik, 2 und 6 von natürlichem Moll bei der Moll-Pentatonik) – fünf Töne, die in fast jeder Reihenfolge harmonisch klingen, weshalb sie von Volksliedern bis zu Rocksoli allgegenwärtig sind. <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Tonleitern üben →</a></p>"
    },
    "it": {
      "t": "Scale e tonalità",
      "b": "\n<p>Una  <b>scala</b>  è una successione di toni (T) e semitoni (S). La sequenza è ciò che conta: iniziala su qualsiasi nota e otterrai lo stesso sapore, solo più acuto o più grave. La  <b>scala maggiore</b>  ha il suono di «Do Re Mi»:</p>\n<p><span class=\"fm\">T · T · S · T · T · T · S</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do maggiore</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">Sol maggiore — stessa struttura</button></div>\n<p>La scala  <b>minore naturale</b>  riorganizza gli stessi passi per un'atmosfera più scura:  <span class=\"fm\">T · S · T · T · S · T · T</span>. Ogni scala maggiore nasconde una scala minore che usa esattamente le stesse note, partendo dal suo 6° grado —  <b>La minore</b>  è la  <i>relativa minore</i>  di Do maggiore.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La minore</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">Pentatonica maggiore di Do</button><button class=\"demo\" data-demo=\"sc:60:Blues\">Blues in Do</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>Il riferimento del dito 4 nelle scale al pianoforte:</b> nelle scale maggiori di Do, Sol, Re, La e Mi il dito <b>4</b> della mano destra cade una volta per ottava sul <b>7</b>° grado (la sensibile) e il dito <b>4</b> della mano sinistra sul <b>2</b>° grado (anche in Fa maggiore); nelle tonalità con bemolle, il dito 4 della destra segue il <b>Si♭</b>.</p>\n<h4>Che cos'è allora una «tonalità»?</h4>\n<p>Dire che una canzone è «in Do maggiore» significa che la scala di Do maggiore è il suo centro di riferimento: le sue note suonano naturali e la nota Do dà la sensazione di  <b>casa (riposo)</b>. I diesis o i bemolli necessari a quella scala sono scritti una volta sola all'inizio del pentagramma — l’<b>armatura di chiave</b>.</p>\n<p class=\"learn-note\">Le scale pentatoniche eliminano i due gradi più «tesi» (il 4 e il 7 della scala maggiore nella pentatonica maggiore, il 2 e il 6 della minore naturale nella pentatonica minore): cinque note che suonano bene in quasi qualsiasi ordine, motivo per cui sono ovunque, dal folk agli assoli rock.  <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Esercitati sulle scale →</a></p>"
    },
    "pt-BR": {
      "t": "Escalas e tonalidades",
      "b": "\n<p>Uma <b>escala</b> é uma escada de tons (T) e semitons (S). O padrão é o que importa: comece em qualquer nota e terá a mesma cor sonora, apenas mais aguda ou mais grave. A <b>escala maior</b> é o som familiar de “Dó Ré Mi”:</p>\n<p><span class=\"fm\">T · T · S · T · T · T · S</span></p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Dó maior (C)</button><button class=\"demo\" data-demo=\"sc:67:Major (Ionian)\">Sol maior (G) — estrutura idêntica</button></div>\n<p>A escala <b>menor natural</b> reorganiza essas mesmas distâncias para criar um clima mais sombrio: <span class=\"fm\">T · S · T · T · S · T · T</span>. Toda escala maior esconde uma menor que usa exatamente as mesmas notas, começando do seu 6º grau: <b>Lá menor (Am)</b> é a <i>relativa menor</i> de Dó maior.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">Lá menor (Am)</button><button class=\"demo\" data-demo=\"sc:60:Major pentatonic\">Pentatônica maior de Dó</button><button class=\"demo\" data-demo=\"sc:60:Blues\">Blues em Dó</button></div>\n<div data-widget=\"scale\"></div>\n<p><b>O marco do dedo 4 nas escalas de piano:</b> nas escalas maiores de Dó, Sol, Ré, Lá e Mi, o dedo <b>4</b> da mão direita cai uma vez por oitava no grau <b>7</b> (a sensível) e o dedo <b>4</b> da mão esquerda no grau <b>2</b> (também em Fá maior); nas tonalidades com bemóis, o dedo 4 da mão direita acompanha o <b>B♭</b>.</p>\n<h4>O que é uma “tonalidade”?</h4>\n<p>Dizer que uma música está “em Dó maior” significa que a escala de Dó maior é seu centro de repouso: suas notas soam naturais e a nota Dó transmite a sensação de <b>chegar em casa</b>. Os acidentes que essa escala precisa são escritos uma única vez no início da pauta: a <b>armadura de clave</b>.</p>\n<p class=\"learn-note\">As escalas pentatônicas omitem os dois graus mais instáveis (4 e 7 da escala maior na pentatônica maior; 2 e 6 da menor natural na pentatônica menor): cinco notas que soam bem em praticamente qualquer ordem, por isso aparecem em toda parte, do folk aos solos de rock. <a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Praticar escalas →</a></p>"
    }
  },
  {
    "id": "minor",
    "icon": "♮",
    "en": {
      "t": "Minor scales & scale degrees",
      "b": "\n<p>Every scale step has a name and a job. Learn the names once and you can talk about any key:</p>\n<p><span class=\"fm\">1 tonic</span><span class=\"fm\">2 supertonic</span><span class=\"fm\">3 mediant</span><span class=\"fm\">4 subdominant</span><span class=\"fm\">5 dominant</span><span class=\"fm\">6 submediant</span><span class=\"fm\">7 leading tone</span></p>\n<p>The <b>leading tone</b> sits a half step below the tonic and pulls up into it. When the 7th is a <i>whole</i> step below (as in natural minor) it’s called the <b>subtonic</b> — and that pull disappears.</p>\n<h4>Three minors</h4>\n<ul>\n<li><b>Natural minor</b> <span class=\"fm\">W H W W H W W</span> — the relative minor, same notes as its major.</li>\n<li><b>Harmonic minor</b> — raise the 7th (G → G♯ in A minor). Now V is a major chord with a real leading tone. The gap between 6 and 7 is an exotic <b>augmented 2nd</b> (W+H).</li>\n<li><b>Melodic minor</b> — raise 6 <i>and</i> 7 going up, to smooth that gap; classical style returns to natural minor coming down.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">A natural minor</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">A harmonic minor</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">A melodic minor</button></div>\n<h4>Relative &amp; parallel</h4>\n<p><b>Relative</b> keys share a key signature (C major / A minor — the minor tonic is 3 half steps below). <b>Parallel</b> keys share a tonic (C major / C minor). Composers borrow freely between both.</p>\n<p class=\"learn-note\">Build any of these with the scale builder in <i>Scales &amp; keys</i>: start from natural minor, then move the last steps.</p>"
    },
    "ro": {
      "t": "Gamele minore și treptele gamei",
      "b": "\n<p>Fiecare treaptă a gamei are un nume și un rol. Învață numele o dată și poți vorbi despre orice tonalitate:</p>\n<p><span class=\"fm\">1 tonica</span><span class=\"fm\">2 supertonica</span><span class=\"fm\">3 medianta</span><span class=\"fm\">4 subdominanta</span><span class=\"fm\">5 dominanta</span><span class=\"fm\">6 submedianta</span><span class=\"fm\">7 sensibila</span></p>\n<p><b>Sensibila</b> stă la un semiton sub tonică și tinde să urce spre ea. Când treapta a 7-a e la un <i>ton</i> sub tonică (ca în minorul natural), se numește <b>subtonică</b> — și atracția dispare.</p>\n<h4>Trei feluri de minor</h4>\n<ul>\n<li><b>Minorul natural</b> <span class=\"fm\">T S T T S T T</span> — relativa minoră, cu aceleași note ca majora ei.</li>\n<li><b>Minorul armonic</b> — ridici treapta a 7-a cu un semiton (Sol → Sol♯ în La minor). Acum V devine acord major, cu sensibilă adevărată. Între 6 și 7 apare o <b>secundă mărită</b> exotică (T+S).</li>\n<li><b>Minorul melodic</b> — ridici treptele 6 <i>și</i> 7 la urcare, ca să netezești saltul; în stilul clasic, la coborâre revii la minorul natural.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La minor natural</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">La minor armonic</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">La minor melodic</button></div>\n<h4>Relative și omonime</h4>\n<p>Tonalitățile <b>relative</b> au aceeași armură (Do major / La minor — tonica minoră e cu 3 semitonuri mai jos). Tonalitățile <b>omonime</b> au aceeași tonică (Do major / Do minor). Compozitorii împrumută liber dintr-una în alta.</p>\n<p class=\"learn-note\">Construiește oricare dintre ele cu constructorul de game din <i>Game și tonalități</i>: pornește de la minorul natural, apoi modifică ultimii pași.</p>"
    },
    "es": {
      "t": "Escalas menores y grados de la escala",
      "b": "\n<p>Cada grado de la escala tiene un nombre y una función. Aprende sus nombres y podrás hablar con precisión de cualquier tonalidad:</p>\n<p><span class=\"fm\">1 tónica</span><span class=\"fm\">2 supertónica</span><span class=\"fm\">3 mediante</span><span class=\"fm\">4 subdominante</span><span class=\"fm\">5 dominante</span><span class=\"fm\">6 submediante</span><span class=\"fm\">7 sensible</span></p>\n<p>La <b>sensible</b> se sitúa a medio tono de la tónica y empuja con fuerza hacia ella. Cuando el 7.º grado está a un tono <i>entero</i> por debajo (como en la menor natural) se denomina <b>subtónica</b>, y esa atracción resolutiva desaparece.</p>\n<h4>Tres variantes de la escala menor</h4>\n<ul>\n<li><b>Menor natural</b> <span class=\"fm\">T S T T S T T</span>: la relativa menor, con las mismas notas que su correspondiente mayor.</li>\n<li><b>Menor armónica</b>: eleva el 7.º grado (Sol → Sol♯ en La menor). Ahora el acorde V es mayor y posee una auténtica sensible. El salto entre el grado 6 y el 7 es una exótica <b>segunda aumentada</b> (T+S).</li>\n<li><b>Menor melódica</b>: eleva tanto el 6 <i>como el</i> 7 al ascender para suavizar ese salto; la tradición clásica regresa a la menor natural al descender.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La menor natural</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">La menor armónica</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">La menor melódica</button></div>\n<h4>Relativas y homónimas</h4>\n<p><b>Relativas</b>: comparten la misma armadura de clave (Do mayor / La menor: la tónica menor está 3 semitonos por debajo). <b>Homónimas o paralelas</b>: comparten la misma tónica (Do mayor / Do menor). Los compositores toman prestado de ambas con total libertad.</p>\n<p class=\"learn-note\">Construye cualquiera de ellas con el creador de escalas en <i>Escalas y tonalidades</i>: parte de la menor natural y desplaza los últimos peldaños.</p>"
    },
    "fr": {
      "t": "Gammes mineures et degrés",
      "b": "\n<p>Chaque degré de la gamme possède un nom et une fonction. Apprenez ces termes pour analyser n’importe quelle tonalité :</p>\n<p><span class=\"fm\">1 tonique</span><span class=\"fm\">2 sus-tonique</span><span class=\"fm\">3 médiante</span><span class=\"fm\">4 sous-dominante</span><span class=\"fm\">5 dominante</span><span class=\"fm\">6 sus-dominante</span><span class=\"fm\">7 sensible</span></p>\n<p>La <b>sensible</b> se trouve un demi-ton sous la tonique et attire irrésistiblement vers elle. Lorsque le 7e degré est situé un ton <i>entier</i> en dessous (comme dans la gamme mineure naturelle), on l’appelle la <b>sous-tonique</b> — et cette attraction disparaît.</p>\n<h4>Trois gammes mineures</h4>\n<ul>\n<li><b>Mineure naturelle</b> <span class=\"fm\">T S T T S T T</span> — la relative mineure, utilisant exactement les mêmes notes que sa majeure correspondante.</li>\n<li><b>Mineure harmonique</b> — haussez le 7e degré (sol → sol♯ en la mineur). L’accord V devient ainsi majeur avec une véritable sensible. L’écart entre 6 et 7 forme une exotique <b>seconde augmentée</b> (T+S).</li>\n<li><b>Mineure mélodique</b> — haussez à la fois le 6e <i>et le</i> 7e degré en montant pour adoucir la mélodie ; le style classique revient à la mineure naturelle en descendant.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La mineur naturel</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">La mineur harmonique</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">La mineur mélodique</button></div>\n<h4>Relatives et homonymes</h4>\n<p><b>Relatives</b> : tonalités partageant la même armure (do majeur / la mineur — la tonique mineure est située 3 demi-tons plus bas). <b>Homonymes</b> : tonalités partageant la même tonique (do majeur / do mineur). Les compositeurs passent librement de l’une à l’autre.</p>\n<p class=\"learn-note\">Construisez chacune d’elles grâce au constructeur de gammes dans <i>Gammes et tonalités</i> : partez de la mineure naturelle et ajustez les derniers échelons.</p>"
    },
    "de": {
      "t": "Molltonleitern & Tonleiterstufen",
      "b": "\n<p>Jede Tonleiterstufe besitzt einen festen Namen und eine Aufgabe. Präge sie dir einmal ein, und du kannst über jede Tonart mitreden:</p>\n<p><span class=\"fm\">1. Tonika</span><span class=\"fm\">2. Supertonika</span><span class=\"fm\">3. Mediante</span><span class=\"fm\">4. Subdominante</span><span class=\"fm\">5. Dominante</span><span class=\"fm\">6. Submediante</span><span class=\"fm\">7. Leitton</span></p>\n<p>Der <b>Leitton</b> liegt einen Halbtonschritt unter der Tonika und zieht mit Nachdruck nach oben. Liegt die 7. Stufe einen <i>Ganzton</i> darunter (wie im natürlichen Moll), nennt man sie <b>Subtonika</b> — und dieser Zug nach oben verschwindet.</p>\n<h4>Drei Moll-Varianten</h4>\n<ul>\n<li><b>Natürliches Moll</b> <span class=\"fm\">GT HT GT GT HT GT GT</span> — die parallele Molltonart, dieselben Töne wie ihre Dur-Parallele.</li>\n<li><b>Harmonisches Moll</b> — erhöhe die 7. Stufe (G → Gis in a-Moll). Nun ist V ein Dur-Akkord mit echtem Leitton. Die Lücke zwischen 6 und 7 wird zur exotischen <b>übermäßigen Sekunde</b> (GT+HT).</li>\n<li><b>Melodisches Moll</b> — erhöhe die 6. <i>und</i> 7. Stufe aufwärts, um diesen Sprung zu glätten; die klassische Musik kehrt abwärts zum natürlichen Moll zurück.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">a-Moll natürlich</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">a-Moll harmonisch</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">a-Moll melodisch</button></div>\n<h4>Parallele &amp; gleichnamige Tonarten</h4>\n<p><b>Parallele</b> Tonarten teilen sich dieselben Vorzeichen (C-Dur / a-Moll – die Moll-Tonika liegt 3 Halbtöne darunter). <b>Gleichnamige</b> Tonarten (Variante) teilen sich denselben Grundton (C-Dur / c-Moll). Komponisten wechseln frei zwischen beiden.</p>\n<p class=\"learn-note\">Baue jede dieser Tonleitern mit dem Tonleiter-Baukasten unter <i>Tonleitern &amp; Tonarten</i>: Gehe von natürlichem Moll aus und verändere die letzten Stufen.</p>"
    },
    "it": {
      "t": "Scale minori e gradi della scala",
      "b": "\n<p>Ogni grado della scala ha un nome e una funzione. Impara i nomi una volta e potrai descrivere qualsiasi tonalità:</p>\n<p><span class=\"fm\">1 tonica</span><span class=\"fm\">2 sopratonica</span><span class=\"fm\">3 mediante</span><span class=\"fm\">4 sottodominante</span><span class=\"fm\">5 dominante</span><span class=\"fm\">6 sopradominante</span><span class=\"fm\">7 sensibile</span></p>\n<p>La  <b>sensibile</b>  si trova un semitono sotto la tonica e vi tende con forza. Quando il 7° grado dista un  <i>tono</i>  intero (come nella minore naturale) si chiama  <b>sottotonica</b>  — e quella spinta risolutiva svanisce.</p>\n<h4>Tre scale minori</h4>\n<ul>\n<li><b>Minore naturale</b> <span class=\"fm\">T S T T S T T</span>  — la relativa minore, con le stesse identiche note della maggiore.</li>\n<li><b>Minore armonica</b>  — alza il 7° grado (Sol → Sol♯ in La minore). Ora il V grado è un accordo maggiore con una vera sensibile. L'intervallo tra il 6° e il 7° grado è un'esotica  <b>seconda aumentata</b>  (T+S).</li>\n<li><b>Minore melodica</b>  — alza il 6°  <i>e</i>  il 7° grado a salire, per addolcire quel salto; lo stile classico torna alla minore naturale a scendere.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">La minore naturale</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">La minore armonica</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">La minore melodica</button></div>\n<h4>Relative e parallele</h4>\n<p><b>Relative</b>  condividono l'armatura di chiave (Do maggiore / La minore — la tonica minore è 3 semitoni sotto).  <b>Parallele</b>  condividono la stessa tonica (Do maggiore / Do minore). I compositori prendono continuamente in prestito elementi da entrambe.</p>\n<p class=\"learn-note\">Costruisci ciascuna di queste scale con il costruttore di scale in  <i>Scale &amp; tonalità</i>: parti dalla minore naturale e modifica gli ultimi gradi.</p>"
    },
    "pt-BR": {
      "t": "Escalas menores e graus da escala",
      "b": "\n<p>Cada grau da escala tem um nome e uma função. Aprenda esses nomes e você poderá conversar sobre qualquer tonalidade com precisão:</p>\n<p><span class=\"fm\">1 tônica</span><span class=\"fm\">2 supertônica</span><span class=\"fm\">3 mediante</span><span class=\"fm\">4 subdominante</span><span class=\"fm\">5 dominante</span><span class=\"fm\">6 superdominante</span><span class=\"fm\">7 sensível</span></p>\n<p>A <b>sensível</b> fica a meio tom da tônica e puxa com força em direção a ela. Quando o 7º grau fica a um tom <i>inteiro</i> abaixo (como na menor natural), chama-se <b>subtônica</b>, e essa atração de resolução desaparece.</p>\n<h4>Três variações da escala menor</h4>\n<ul>\n<li><b>Menor natural</b> <span class=\"fm\">T S T T S T T</span>: a relativa menor, com as mesmas notas de sua correspondente maior.</li>\n<li><b>Menor harmônica</b>: eleva o 7º grau (Sol → Sol♯ em Lá menor). Agora o acorde V é maior e ganha uma sensível verdadeira. O salto entre o 6º e o 7º grau é uma exótica <b>segunda aumentada</b> (T+S).</li>\n<li><b>Menor melódica</b>: eleva o 6º <i>e o</i> 7º grau ao subir para suavizar o salto; a tradição clássica retorna à menor natural ao descer.</li>\n</ul>\n<div data-staff=\"minor1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:57:Aeolian (Natural minor)\">Lá menor natural</button><button class=\"demo\" data-demo=\"sc:57:Harmonic minor\">Lá menor harmônica</button><button class=\"demo\" data-demo=\"sc:57:Melodic minor\">Lá menor melódica</button></div>\n<h4>Relativas e homônimas</h4>\n<p><b>Relativas</b>: compartilham a mesma armadura de clave (Dó maior / Lá menor: a tônica menor fica 3 semitons abaixo). <b>Homônimas (ou paralelas)</b>: compartilham a mesma nota tônica (Dó maior / Dó menor). Compositores transitam livremente entre as duas.</p>\n<p class=\"learn-note\">Construa qualquer uma delas no construtor de escalas em <i>Escalas e tonalidades</i>: comece da menor natural e ajuste os últimos degraus.</p>"
    }
  },
  {
    "id": "cof",
    "icon": "◎",
    "en": {
      "t": "The circle of fifths",
      "b": "\n<p>Line up the 12 keys so each step is a <b>perfect 5th</b> and they close into a circle: C → G → D → A… all the way back to C. This is the <b>circle of fifths</b> — the subway map of harmony.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">C → G → D → A</button></div>\n<div data-widget=\"cof\"></div>\n<p>Why it matters:</p>\n<ul>\n<li><b>Key signatures &amp; order of accidentals:</b> sharps climb clockwise by fifths (<b>F♯ C♯ G♯ D♯ A♯ E♯ B♯</b>); flats mirror them counterclockwise (<b>B♭ E♭ A♭ D♭ G♭ C♭ F♭</b>). Including the three enharmonic overlaps at the bottom (B/C♭, F♯/G♭, C♯/D♭) gives all <b>15 signatures — 30 keys</b> (15 major + 15 minor).</li>\n<li><b>Quick reading tricks:</b> for sharp keys, the <i>last sharp + 1 semitone</i> names the major tonic; for flat keys, the <i>second-to-last flat</i> is the major tonic (1♭ = F). Count down 3 semitones for the relative minor.</li>\n<li><b>Neighbouring diatonic scales (major or natural minor) share 6 of 7 notes</b>. Harmonic and melodic minor alter notes and can change that count; moving one step is generally one of the smoothest key changes.</li>\n<li><b>Chord movement by 5ths feels inevitable</b> — the V → I cadence, the jazz ii–V–I, and the endless “circle” progressions all walk this wheel.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Circle progression: vi–ii–V–I</button></div>\n<p class=\"learn-note\">The interactive circle lives in <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Explore › Circle of fifths</a> — click any key to hear its scale or chord, see the fingering for both hands and set the Roman-numeral context.</p>"
    },
    "ro": {
      "t": "Cercul cvintelor",
      "b": "\n<p>Așază cele 12 tonalități astfel încât fiecare pas să fie o <b>cvintă perfectă</b> și se închid într-un cerc: Do → Sol → Re → La… până înapoi la Do. Acesta e <b>cercul cvintelor</b> — harta de metrou a armoniei.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">Do → Sol → Re → La</button></div>\n<div data-widget=\"cof\"></div>\n<p>De ce contează:</p>\n<ul>\n<li><b>Armurile și ordinea alterațiilor:</b> diezii urcă orar din cvintă în cvintă (<b>Fa♯ Do♯ Sol♯ Re♯ La♯ Mi♯ Si♯</b>); bemolii vin în ordine inversă, antiorar (<b>Si♭ Mi♭ La♭ Re♭ Sol♭ Do♭ Fa♭</b>). Cu cele trei suprapuneri enarmonice de jos (Si/Do♭, Fa♯/Sol♭, Do♯/Re♭), obținem toate cele <b>15 armuri — 30 de tonalități</b> (15 majore + 15 minore).</li>\n<li><b>Truc rapid de citire:</b> la diezi, <i>ultimul ♯ + un semiton</i> dă tonica majoră; la bemoli, <i>penultimul ♭</i> este tonica majoră (1♭ = Fa). Coboară 3 semitonuri pentru relativa minoră.</li>\n<li><b>Gamele diatonice vecine (majore sau minore naturale) au 6 din 7 note comune</b>. Minorul armonic și cel melodic alterează unele note și pot schimba acest număr; trecerea cu un pas pe cerc este, în general, una dintre cele mai line schimbări de tonalitate.</li>\n<li><b>Mișcarea acordurilor prin cvinte sună inevitabil</b> — cadența V → I, ii–V–I din jazz și nesfârșitele progresii „în cerc” merg toate pe această roată.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Progresie în cerc: vi–ii–V–I</button></div>\n<p class=\"learn-note\">Cercul interactiv e în <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Explorează › Cercul cvintelor</a> — apasă orice tonalitate ca să-i auzi gama sau acordul, să vezi digitația pentru ambele mâini și să alegi tonalitatea pentru cifrajul roman.</p>"
    },
    "es": {
      "t": "El círculo de quintas",
      "b": "\n<p>Coloca las 12 tonalidades de modo que cada paso sea una <b>quinta justa</b> y se cerrarán formando un círculo: C → G → D → A… hasta regresar a C. Este es el <b>círculo de quintas</b>: el plano de metro de la armonía.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">C → G → D → A</button></div>\n<div data-widget=\"cof\"></div>\n<p>Por qué es tan importante:</p>\n<ul>\n<li><b>Armaduras de clave:</b> cada paso en el sentido de las agujas del reloj añade un sostenido (G tiene 1, D tiene 2…); cada paso en sentido contrario añade un bemol.</li>\n<li><b>Las escalas diatónicas vecinas (mayores o menores naturales) comparten 6 de sus 7 notas</b>. La menor armónica y melódica alteran notas y pueden variar esa cuenta; modular un paso es generalmente una de las transiciones más suaves.</li>\n<li><b>El movimiento de acordes por quintas se siente inevitable y natural</b> — la cadencia V → I, el ii–V–I de jazz y las eternas progresiones por quintas recorren esta rueda.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Progresión circular: vi–ii–V–I</button></div>\n<p class=\"learn-note\">El círculo interactivo está disponible en <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Explorar › Círculo de quintas</a>: pulsa cualquier tonalidad para escuchar su escala o acorde, ver la digitación para ambas manos y activar el contexto en números romanos.</p>"
    },
    "fr": {
      "t": "Le cycle des quintes",
      "b": "\n<p>Disposez les 12 tonalités de manière à ce que chaque pas soit une <b>quinte juste</b> et elles se bouclent en un cercle : do → sol → ré → la… jusqu’à revenir à do. C’est le <b>cycle des quintes</b> — le plan de métro de l’harmonie.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">Do → Sol → Ré → La</button></div>\n<div data-widget=\"cof\"></div>\n<p>Pourquoi il est fondamental :</p>\n<ul>\n<li><b>Armures :</b> chaque pas dans le sens horaire ajoute un dièse (sol en a 1, ré en a 2…) ; chaque pas dans le sens antihoraire ajoute un bémol.</li>\n<li><b>Les gammes diatoniques voisines (majeures ou mineures naturelles) partagent 6 de leurs 7 notes</b>. Les mineures harmonique et mélodique modifient certaines notes ; changer de tonalité d’un pas est généralement l’une des modulations les plus douces.</li>\n<li><b>Le mouvement harmonique par quintes semble irrésistible et naturel</b> — la cadence V → I, le ii–V–I de jazz et les progressions circulaires parcourent toutes cette roue.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Progression par quintes : vi–ii–V–I</button></div>\n<p class=\"learn-note\">Le cycle interactif est accessible dans <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Explorer › Cycle des quintes</a> — touchez n’importe quelle tonalité pour entendre sa gamme ou son accord, afficher le doigté des deux mains et choisir le contexte en chiffres romains.</p>"
    },
    "de": {
      "t": "Der Quintenzirkel",
      "b": "\n<p>Ordnet man die 12 Tonarten so an, dass jeder Schritt einer <b>reinen Quinte</b> entspricht, schließen sie sich zu einem Kreis: C → G → D → A … bis zurück nach C. Das ist der <b>Quintenzirkel</b> — der U-Bahn-Plan der Harmonielehre.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">C → G → D → A</button></div>\n<div data-widget=\"cof\"></div>\n<p>Warum er unverzichtbar ist:</p>\n<ul>\n<li><b>Vorzeichen:</b> Kreuze kommen im Uhrzeigersinn in Quinten hinzu (Fis Cis Gis Dis Ais Eis His), Be gegen den Uhrzeigersinn in umgekehrter Reihenfolge (B Es As Des Ges Ces Fes). Mit den drei enharmonischen Überschneidungen unten (H/Ces, Fis/Ges, Cis/Des) ergeben sich alle 15 Vorzeichnungen, also 30 Tonarten (15 Dur und 15 Moll). Faustregel: Bei Kreuztonarten benennt das letzte Kreuz plus 1 Halbton die Dur-Tonika, bei Be-Tonarten das vorletzte Be (1 Be = F). Drei Halbtöne abwärts ergeben die Mollparallele.</li>\n<li><b>Benachbarte diatonische Tonleitern (Dur oder natürliches Moll) teilen 6 von 7 Tönen</b>. Harmonisches und melodisches Moll verändern Töne und können diese Zahl ändern; ein Schritt auf dem Kreis ist in der Regel eine der sanftesten Modulationen.</li>\n<li><b>Akkordfortschreitungen in Quinten wirken zwangsläufig</b> — die Kadenz V → I, das Jazz-Muster ii–V–I und die endlosen Quintfallsequenzen laufen alle über dieses Rad.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Quintenzirkel-Akkordfolge: vi–ii–V–I</button></div>\n<p class=\"learn-note\">Der interaktive Zirkel steht dir unter <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Entdecken › Quintenzirkel</a> zur Verfügung – klicke auf eine Tonart, um Tonleiter oder Akkord anzuhören, den Fingersatz für beide Hände zu sehen und den Kontext der römischen Stufenzahlen festzulegen.</p>"
    },
    "it": {
      "t": "Il circolo delle quinte",
      "b": "\n<p>Disponi le 12 tonalità in modo che ogni passo sia una  <b>quinta giusta</b>  e si chiudano in un cerchio perfetto: Do → Sol → Re → La… fino a tornare a Do. Questo è il  <b>circolo delle quinte</b>  — la mappa della metropolitana dell'armonia.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">C → G → D → A</button></div>\n<div data-widget=\"cof\"></div>\n<p>Perché è fondamentale:</p>\n<ul>\n<li><b>Armature di chiave:</b>  ogni passo in senso orario aggiunge un diesis (Sol ne ha 1, Re ne ha 2…); ogni passo in senso antiorario aggiunge un bemolle.</li>\n<li><b>Scale diatoniche vicine (maggiori o minori naturali) condividono 6 note su 7</b>. Le minori armoniche e melodiche alterano alcune note e possono variare questo conteggio; muoversi di un passo è in generale uno dei cambi di tonalità più fluidi.</li>\n<li><b>Il movimento degli accordi per quinte sembra inevitabile</b>  — la cadenza V → I, il ii–V–I jazz e le infinite progressioni circolari percorrono tutte questa ruota.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Progressione circolare: vi–ii–V–I</button></div>\n<p class=\"learn-note\">Il circolo interattivo si trova in  <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Esplora › Circolo delle quinte</a>  — clicca su qualsiasi tonalità per ascoltarne la scala o l'accordo, visualizzare la diteggiatura per entrambe le mani e impostare il contesto con i numeri romani.</p>"
    },
    "pt-BR": {
      "t": "O círculo de quintas",
      "b": "\n<p>Organize as 12 tonalidades de modo que cada passo seja uma <b>quinta justa</b> e elas se fecharão num círculo: C → G → D → A… até voltar a C. Este é o <b>círculo de quintas</b>: o mapa do metrô da harmonia.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:48.55.62.69\">C → G → D → A</button></div>\n<div data-widget=\"cof\"></div>\n<p>Por que ele é tão importante:</p>\n<ul>\n<li><b>Armaduras de clave:</b> cada passo no sentido horário adiciona um sustenido (G tem 1, D tem 2…); cada passo no sentido anti-horário adiciona um bemol. Os sustenidos entram na ordem F C G D A E B e os bemóis na ordem inversa, B E A D G C F. Com as três sobreposições enarmônicas (B/C♭, F♯/G♭, C♯/D♭), são 15 armaduras e 30 tonalidades (15 maiores + 15 menores). Truque de leitura: nas tonalidades com sustenidos, o último sustenido + 1 semitom dá a tônica maior; nas tonalidades com bemóis, o penúltimo bemol é a tônica maior (1♭ = F). Desça 3 semitons para achar a relativa menor.</li>\n<li><b>Escalas diatônicas vizinhas (maiores ou menores naturais) compartilham 6 de suas 7 notas</b>. As escalas menores harmônica e melódica alteram notas e podem variar essa contagem; modular um passo geralmente é a transição mais suave.</li>\n<li><b>O movimento de acordes por quintas soa inevitável</b> — a cadência V → I, o ii–V–I do jazz e as intermináveis progressões «em círculo» percorrem esta roda.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:Circle of 5ths vi–ii–V–I\">Progressão circular: vi–ii–V–I</button></div>\n<p class=\"learn-note\">O círculo interativo está disponível em <a href=\"#\" data-go=\"explore\" data-extab=\"circle\">Explorar › Círculo de quintas</a>: toque em qualquer tonalidade para ouvir sua escala ou acorde, ver o dedilhado para ambas as mãos e ativar o contexto em numerais romanos.</p>"
    }
  },
  {
    "id": "modes",
    "icon": "♭",
    "en": {
      "t": "The modes",
      "b": "\n<p>Start the major-scale pattern from a different rung and you get a <b>mode</b> — the same notes with a different home, and a completely different colour. Two you already know: <b>Ionian</b> is the major scale, <b>Aeolian</b> the natural minor.</p>\n<ul>\n<li><b>Dorian</b> — minor with a bright 6th; folk and jazz, “Scarborough Fair”.</li>\n<li><b>Phrygian</b> — minor with a dark ♭2; flamenco, film villains, metal.</li>\n<li><b>Lydian</b> — major with a floating ♯4; dreams and film scores.</li>\n<li><b>Mixolydian</b> — major with a relaxed ♭7; rock, blues, bagpipes.</li>\n<li><b>Locrian</b> — built on a ♭5, unstable; rare and spiky.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">C Dorian</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">C Phrygian</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">C Lydian</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">C Mixolydian</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">C Locrian</button></div>\n<p>Hear them from the same root and the colours pop: Mixolydian vs. major — only the 7th changes. Dorian vs. minor — only the 6th.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">C major (Ionian)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">C minor (Aeolian)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Drill the modes by ear →</a></p>"
    },
    "ro": {
      "t": "Modurile",
      "b": "\n<p>Pornește tiparul gamei majore de pe altă treaptă și obții un <b>mod</b> — aceleași note cu altă „casă” și o culoare complet diferită. Pe două le știi deja: <b>ionianul</b> e gama majoră, <b>eolianul</b> e minorul natural.</p>\n<ul>\n<li><b>Doric</b> — minor cu sexta luminoasă; folk și jazz, „Scarborough Fair”.</li>\n<li><b>Frigic</b> — minor cu ♭2 întunecat; flamenco, muzica personajelor negative din filme, metal.</li>\n<li><b>Lidic</b> — major cu ♯4 plutitor; vise și coloane sonore.</li>\n<li><b>Mixolidic</b> — major cu ♭7 relaxat; rock, blues, cimpoi.</li>\n<li><b>Locric</b> — construit pe ♭5, instabil; rar și colțuros.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">Do doric</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">Do frigic</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">Do lidic</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">Do mixolidic</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">Do locric</button></div>\n<p>Ascultă-le de pe aceeași fundamentală și culorile ies în evidență: mixolidic vs. major — doar treapta a 7-a diferă. Doric vs. minor — doar a 6-a.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do major (ionian)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">Do minor (eolian)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Exersează modurile după ureche →</a></p>"
    },
    "es": {
      "t": "Los modos",
      "b": "\n<p>Comienza el patrón de la escala mayor desde un peldaño diferente y obtendrás un <b>modo</b>: las mismas notas con un centro de reposo distinto y un color emocional completamente diferente. Dos de ellos ya los conoces: el <b>jónico</b> es la escala mayor y el <b>eólico</b> es la escala menor natural.</p>\n<ul>\n<li><b>Dórico</b> — menor con un 6.º grado brillante; folk y jazz, «Scarborough Fair».</li>\n<li><b>Frigio</b> — menor con un 2.º grado oscuro (♭2); flamenco, villanos de cine, metal.</li>\n<li><b>Lidio</b> — mayor con un 4.º grado flotante (♯4); ensoñaciones y bandas sonoras.</li>\n<li><b>Mixolidio</b> — mayor con un 7.º grado relajado (♭7); rock, blues, gaitas tradicionales.</li>\n<li><b>Locrio</b> — construido sobre una ♭5, muy inestable; raro y punzante.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">Do dórico</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">Do frigio</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">Do lidio</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">Do mixolidio</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">Do locrio</button></div>\n<p>Escúchalos sobre la misma fundamental y los colores cobrarán vida: mixolidio frente a mayor: solo cambia la 7.ª. Dórico frente a menor: solo cambia la 6.ª.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do mayor (jónico)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">Do menor (eólico)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Entrenar los modos de oído →</a></p>"
    },
    "fr": {
      "t": "Les modes",
      "b": "\n<p>Commencez la formule de la gamme majeure sur un autre échelon et vous obtenez un <b>mode</b> — les mêmes notes avec un centre de repos différent et une couleur émotionnelle inédite. Deux vous sont déjà familiers : le <b>mode ionien</b> est la gamme majeure, et le <b>mode éolien</b> la gamme mineure naturelle.</p>\n<ul>\n<li><b>Dorien</b> — mineur avec une 6te majeure brillante ; folk et jazz, « Scarborough Fair ».</li>\n<li><b>Phrygien</b> — mineur avec une 2nde mineure sombre (♭2) ; flamenco, ambiances de cinéma, métal.</li>\n<li><b>Lydien</b> — majeur avec une 4te augmentée aérienne (♯4) ; rêve et musiques de film.</li>\n<li><b>Mixolydien</b> — majeur avec une 7e mineure détendue (♭7) ; rock classique, blues, cornemuse.</li>\n<li><b>Locrien</b> — bâti sur une 5te diminuée (♭5), très instable ; rare et piquant.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">Do dorien</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">Do phrygien</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">Do lydien</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">Do mixolydien</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">Do locrien</button></div>\n<p>Écoutez-les sur la même tonique et les couleurs s’affirment : mixolydien contre majeur — seule la 7e change. Dorien contre mineur — seule la 6te change.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do majeur (ionien)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">Do mineur (éolien)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Travailler les modes à l’oreille →</a></p>"
    },
    "de": {
      "t": "Die Kirchentonarten (Modi)",
      "b": "\n<p>Beginne das Muster der Dur-Tonleiter auf einer anderen Stufe, und du erhältst einen <b>Modus (Kirchentonart)</b> — dieselben Töne mit einem anderen tonalen Zentrum und einer völlig neuen Klangfarbe. Zwei kennst du bereits: <b>Ionisch</b> ist die Dur-Tonleiter, <b>Äolisch</b> das natürliche Moll.</p>\n<ul>\n<li><b>Dorisch</b> — Moll mit einer hellen 6. Stufe; Folk und Jazz, z. B. „Scarborough Fair“.</li>\n<li><b>Phrygisch</b> — Moll mit einer dunklen ♭2; Flamenco, Filmmusik-Bösewichte, Metal.</li>\n<li><b>Lydisch</b> — Dur mit einer schwebenden ♯4; verträumte Filmsoundtracks.</li>\n<li><b>Mixolydisch</b> — Dur mit einer entspannten ♭7; Rock, Blues, Dudelsack.</li>\n<li><b>Lokrisch</b> — aufgebaut auf einer ♭5, instabil; selten und herb.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">C Dorisch</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">C Phrygisch</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">C Lydisch</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">C Mixolydisch</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">C Lokrisch</button></div>\n<p>Höre sie vom selben Grundton, und die Klangfarben treten hervor: Mixolydisch im Vergleich zu Dur – nur die 7. Stufe ändert sich. Dorisch im Vergleich zu Moll – nur die 6. Stufe.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">C-Dur (Ionisch)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">C-Moll (Äolisch)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Modi nach Gehör üben →</a></p>"
    },
    "it": {
      "t": "I modi",
      "b": "\n<p>Inizia lo schema della scala maggiore da un gradino diverso e otterrai un  <b>modo</b>  — le stesse note con un centro tonale diverso e un colore del tutto nuovo. Due li conosci già: lo  <b>Ionico</b>  è la scala maggiore, l' <b>Eolio</b>  la scala minore naturale.</p>\n<ul>\n<li><b>Dorico</b>  — minore con una sesta maggiore luminosa; folk e jazz, «Scarborough Fair».</li>\n<li><b>Frigio</b>  — minore con una scura 2ª bemolle; flamenco, colonne sonore, metal.</li>\n<li><b>Lidio</b>  — maggiore con una sognante 4ª aumentata; colonne sonore e atmosfere eteree.</li>\n<li><b>Misolidio</b>  — maggiore con una rilassata 7ª minore; rock, blues, cornamuse.</li>\n<li><b>Locrio</b>  — costruito su una 5ª diminuita, instabile; raro e spigoloso.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">Do Dorico</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">Do Frigio</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">Do Lidio</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">Do Misolidio</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">Do Locrio</button></div>\n<p>Ascoltali dalla stessa fondamentale per cogliere il contrasto: Misolidio rispetto a maggiore — cambia solo la settima. Dorico rispetto a minore — cambia solo la sesta.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Do maggiore (Ionico)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">Do minore (Eolio)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Esercitati sui modi a orecchio →</a></p>"
    },
    "pt-BR": {
      "t": "Os modos",
      "b": "\n<p>Comece o padrão da escala maior a partir de um degrau diferente e você terá um <b>modo</b>: as mesmas notas com um centro de repouso distinto e uma cor emocional completamente diferente. Dois deles você já conhece: o <b>jônio</b> é a escala maior e o <b>eólio</b> é a escala menor natural.</p>\n<ul>\n<li><b>Dórico</b> — menor com um 6º grau brilhante; folk e jazz, «Scarborough Fair».</li>\n<li><b>Frígio</b> — menor com um 2º grau sombrio (♭2); flamenco, vilões de cinema, metal.</li>\n<li><b>Lídio</b> — maior com um 4º grau flutuante (♯4); atmosferas oníricas e trilhas de cinema.</li>\n<li><b>Mixolídio</b> — maior com um 7º grau relaxado (♭7); rock, blues, gaitas de fole.</li>\n<li><b>Lócrio</b> — construído sobre uma ♭5, extremamente instável; raro e tenso.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Dorian\">Dó dórico</button><button class=\"demo\" data-demo=\"sc:60:Phrygian\">Dó frígio</button><button class=\"demo\" data-demo=\"sc:60:Lydian\">Dó lídio</button><button class=\"demo\" data-demo=\"sc:60:Mixolydian\">Dó mixolídio</button><button class=\"demo\" data-demo=\"sc:60:Locrian\">Dó lócrio</button></div>\n<p>Ouça-os sobre a mesma nota fundamental e as cores ganharão vida: mixolídio versus maior: só muda a 7ª. Dórico versus menor: só muda a 6ª.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"sc:60:Major (Ionian)\">Dó maior (jônio)</button><button class=\"demo\" data-demo=\"sc:60:Aeolian (Natural minor)\">Dó menor (eólio)</button></div>\n<p class=\"learn-note\"><a href=\"#\" data-go=\"practice\" data-cat=\"scale\">Treinar modos de ouvido →</a></p>"
    }
  },
  {
    "id": "ch",
    "icon": "♯",
    "en": {
      "t": "Chords",
      "b": "\n<p>A <b>chord</b> is three or more notes sounding together. The basic unit is the <b>triad</b>: a root, a third and a fifth — built by skipping every other scale note. Its two building blocks are just intervals stacked:</p>\n<ul>\n<li><b>Major</b> — 4 + 3 half steps · bright, resolved</li>\n<li><b>Minor</b> — 3 + 4 · darker, melancholy</li>\n<li><b>Diminished</b> — 3 + 3 · tense, unstable</li>\n<li><b>Augmented</b> — 4 + 4 · dreamlike</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">C major</button><button class=\"demo\" data-demo=\"ch:60:m\">C minor</button><button class=\"demo\" data-demo=\"ch:60:dim\">C dim</button><button class=\"demo\" data-demo=\"ch:60:aug\">C aug</button></div>\n<h4>Beyond the triad</h4>\n<p>Add one more third and you get <b>7th chords</b> — the sound of jazz, soul and gospel. Swap the third for its neighbour and you get floating <b>sus</b> chords.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button></div>\n<h4>Inversions</h4>\n<p>The same notes in a different order are still the same chord. Put E or G at the bottom of C major and you have an <b>inversion</b> — smoother to reach, same identity. On the staff, each shape stands out cleanly: <b>root position</b> stacks two 3rds (3+3, figured bass <i>5/3</i>); <b>1st inversion</b> puts the wider 4th on top (3+4, figure <i>6</i>); <b>2nd inversion</b> puts the 4th on the bottom (4+3, figure <i>6/4</i>).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">C — root position</button><button class=\"demo\" data-demo=\"ms:64.67.72\">C/E — 1st inversion</button><button class=\"demo\" data-demo=\"ms:67.72.76\">C/G — 2nd inversion</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Hold any chord in <a href=\"#\" data-go=\"explore\">Explore</a> and Étude names it live — inversions included. <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Drill chords →</a></p>"
    },
    "ro": {
      "t": "Acordurile",
      "b": "\n<p>Un <b>acord</b> înseamnă trei sau mai multe note cântate împreună. Unitatea de bază e <b>trisonul</b>: fundamentală, terță și cvintă — construit sărind câte o notă din gamă. Cărămizile lui sunt două intervale suprapuse:</p>\n<ul>\n<li><b>Major</b> — 4 + 3 semitonuri · luminos, stabil</li>\n<li><b>Minor</b> — 3 + 4 · mai întunecat, melancolic</li>\n<li><b>Micșorat</b> — 3 + 3 · tensionat, instabil</li>\n<li><b>Mărit</b> — 4 + 4 · oniric</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">Do major</button><button class=\"demo\" data-demo=\"ch:60:m\">Do minor</button><button class=\"demo\" data-demo=\"ch:60:dim\">Do micșorat</button><button class=\"demo\" data-demo=\"ch:60:aug\">Do mărit</button></div>\n<h4>Dincolo de trison</h4>\n<p>Mai adaugă o terță și obții <b>acordurile de septimă</b> — sunetul jazzului, soulului și gospelului. Înlocuiește terța cu vecina ei și obții acordurile plutitoare <b>sus</b>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Domaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">Do7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Dom7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Dosus4</button></div>\n<h4>Răsturnări</h4>\n<p>Aceleași note în altă ordine rămân același acord. Pune Mi sau Sol la bas în Do major și ai o <b>răsturnare</b> — mai comod de cântat, aceeași identitate. Pe portativ se recunosc după siluetă: <b>poziția fundamentală</b> suprapune două terțe (3+3, cifraj clasic <i>5/3</i>); <b>prima răsturnare</b> are cvarta sus (3+4, <i>6</i>); <b>a doua răsturnare</b> are cvarta jos (4+3, <i>6/4</i>).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">Do — poziția fundamentală</button><button class=\"demo\" data-demo=\"ms:64.67.72\">Do/Mi — prima răsturnare</button><button class=\"demo\" data-demo=\"ms:67.72.76\">Do/Sol — a doua răsturnare</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Ține apăsat orice acord în <a href=\"#\" data-go=\"explore\">Explorează</a> și Étude îl numește pe loc — inclusiv răsturnările. <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Exersează acordurile →</a></p>"
    },
    "es": {
      "t": "Los acordes",
      "b": "\n<p>Un <b>acorde</b> está formado por tres o más notas que suenan simultáneamente. La unidad básica es la <b>tríada</b>: fundamental, tercera y quinta, construida saltando notas alternas de la escala. Sus dos bloques constructivos son simplemente intervalos apilados:</p>\n<ul>\n<li><b>Mayor</b> — 4 + 3 semitonos · brillante, resuelto</li>\n<li><b>Menor</b> — 3 + 4 · más oscuro, melancólico</li>\n<li><b>Disminuido</b> — 3 + 3 · tenso, inestable</li>\n<li><b>Aumentado</b> — 4 + 4 · onírico, flotante</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">Do mayor (C)</button><button class=\"demo\" data-demo=\"ch:60:m\">Do menor (Cm)</button><button class=\"demo\" data-demo=\"ch:60:dim\">Do disminuido (Cdim)</button><button class=\"demo\" data-demo=\"ch:60:aug\">Do aumentado (Caug)</button></div>\n<h4>Más allá de la tríada</h4>\n<p>Añade una tercera más y obtendrás los <b>acordes de 7.ª</b> — el sonido del jazz, del soul y del gospel. Cambia la tercera por su vecina y obtendrás los acordes suspendidos <b>sus</b>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button></div>\n<h4>Inversiones</h4>\n<p>Las mismas notas en diferente orden siguen formando el mismo acorde. Coloca E o G en la nota más grave de Do mayor y tendrás una <b>inversión</b>: más cómoda de enlazar, misma identidad armónica.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">C — estado fundamental</button><button class=\"demo\" data-demo=\"ms:64.67.72\">C/E — 1.ª inversión</button><button class=\"demo\" data-demo=\"ms:67.72.76\">C/G — 2.ª inversión</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Mantén pulsado cualquier acorde en <a href=\"#\" data-go=\"explore\">Explorar</a> y Étude lo identificará en tiempo real, inversiones incluidas. <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Practicar acordes →</a></p>"
    },
    "fr": {
      "t": "Les accords",
      "b": "\n<p>Un <b>accord</b> est l’émission simultanée de trois notes ou plus. L’élément de base est la <b>triade</b> (accord parfait) : fondamentale, tierce et quinte, formée en sautant une note sur deux de la gamme. Ses deux piliers sont simplement des tierces superposées :</p>\n<ul>\n<li><b>Majeur</b> — 4 + 3 demi-tons · lumineux, résolu</li>\n<li><b>Mineur</b> — 3 + 4 · plus sombre, mélancolique</li>\n<li><b>Diminué</b> — 3 + 3 · tendu, instable</li>\n<li><b>Augmenté</b> — 4 + 4 · onirique, suspendu</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">Do majeur</button><button class=\"demo\" data-demo=\"ch:60:m\">Do mineur</button><button class=\"demo\" data-demo=\"ch:60:dim\">Do diminué</button><button class=\"demo\" data-demo=\"ch:60:aug\">Do augmenté</button></div>\n<h4>Au-delà de la triade</h4>\n<p>Ajoutez une tierce supplémentaire et vous obtenez les <b>accords de 7e</b> — la couleur du jazz, de la soul et du gospel. Remplacez la tierce par sa voisine et vous obtenez les accords flottants <b>sus</b>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button></div>\n<h4>Renversements</h4>\n<p>Les mêmes notes disposées dans un autre ordre forment toujours le même accord. Mettez mi ou sol à la basse de do majeur et vous obtenez un <b>renversement</b> — des enchaînements plus fluides, une identité harmonique préservée.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">C — état fondamental</button><button class=\"demo\" data-demo=\"ms:64.67.72\">C/E — 1er renversement</button><button class=\"demo\" data-demo=\"ms:67.72.76\">C/G — 2e renversement</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Maintenez n’importe quel accord dans <a href=\"#\" data-go=\"explore\">Explorer</a> et Étude l’identifie instantanément — renversements compris. <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Exercer les accords →</a></p>"
    },
    "de": {
      "t": "Akkorde",
      "b": "\n<p>Ein <b>Akkord</b> besteht aus drei oder mehr gleichzeitig erklingenden Tönen. Der Grundbaustein ist der <b>Dreiklang</b>: Grundton, Terz und Quinte – gebildet durch Überspringen jeder zweiten Tonleiterstufe. Seine beiden Schichten sind schlicht aufeinandergestapelte Terzen:</p>\n<ul>\n<li><b>Dur</b> — 4 + 3 Halbtöne · hell, aufgelöst</li>\n<li><b>Moll</b> — 3 + 4 · dunkler, melancholisch</li>\n<li><b>Vermindert</b> — 3 + 3 · gespannt, instabil</li>\n<li><b>Übermäßig</b> — 4 + 4 · traumhaft</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">C-Dur</button><button class=\"demo\" data-demo=\"ch:60:m\">C-Moll</button><button class=\"demo\" data-demo=\"ch:60:dim\">C verm.</button><button class=\"demo\" data-demo=\"ch:60:aug\">C überm.</button></div>\n<h4>Über den Dreiklang hinaus</h4>\n<p>Fügst du eine weitere Terz hinzu, entstehen <b>Septakkorde</b> — das Klangbild von Jazz, Soul und Gospel. Tauschst du die Terz gegen den Nachbarton, erhältst du schwebende <b>Sus-</b> Akkorde.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button></div>\n<h4>Umkehrungen</h4>\n<p>Dieselben Töne in anderer Reihenfolge bilden nach wie vor denselben Akkord. Liegt E oder G zuunterst in C-Dur, hast du eine <b>Umkehrung</b> — bequemer zu greifen, mit identischer klanglicher Identität.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">C — Grundstellung</button><button class=\"demo\" data-demo=\"ms:64.67.72\">C/E — 1. Umkehrung</button><button class=\"demo\" data-demo=\"ms:67.72.76\">C/G — 2. Umkehrung</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Halte einen beliebigen Akkord im Bereich <a href=\"#\" data-go=\"explore\">Entdecken</a>, und Étude benennt ihn in Echtzeit – inklusive aller Umkehrungen. <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Akkorde üben →</a></p>"
    },
    "it": {
      "t": "Gli accordi",
      "b": "\n<p>Un  <b>accordo</b>  è l'emissione simultanea di tre o più note. L'unità fondamentale è la  <b>triade</b>: fondamentale, terza e quinta — costruita saltando una nota della scala sì e una no. I suoi due elementi costitutivi sono semplici intervalli sovrapposti:</p>\n<ul>\n<li><b>Maggiore</b>  — 4 + 3 semitoni · brillante, risolto</li>\n<li><b>Minore</b>  — 3 + 4 · più scuro, malinconico</li>\n<li><b>Diminuito</b>  — 3 + 3 · teso, instabile</li>\n<li><b>Aumentato</b>  — 4 + 4 · onirico, sospeso</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">Do maggiore</button><button class=\"demo\" data-demo=\"ch:60:m\">Do minore</button><button class=\"demo\" data-demo=\"ch:60:dim\">Do dim</button><button class=\"demo\" data-demo=\"ch:60:aug\">Do aug</button></div>\n<h4>Oltre la triade</h4>\n<p>Aggiungi un'ulteriore terza e otterrai gli  <b>accordi di settima</b>  — il suono di jazz, soul e gospel. Sostituisci la terza con la nota vicina e otterrai gli accordi sospesi  <b>sus</b> .</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button></div>\n<h4>I rivolti</h4>\n<p>Le stesse note in un ordine diverso formano comunque lo stesso accordo. Metti Mi o Sol al basso di Do maggiore e avrai un  <b>rivolto</b>  — più comodo da raggiungere con le mani, stessa identità armonica.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">Do — stato fondamentale</button><button class=\"demo\" data-demo=\"ms:64.67.72\">C/E — 1° rivolto</button><button class=\"demo\" data-demo=\"ms:67.72.76\">C/G — 2° rivolto</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Tieni premuto qualsiasi accordo in  <a href=\"#\" data-go=\"explore\">Esplora</a>  ed Étude lo riconoscerà in tempo reale — inclusi i rivolti.  <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Esercitati sugli accordi →</a></p>"
    },
    "pt-BR": {
      "t": "Os acordes",
      "b": "\n<p>Um <b>acorde</b> é formado por três ou mais notas que soam juntas. A unidade básica é a <b>tríade</b>: fundamental, terça e quinta, construída pulando notas alternadas da escala. Seus dois blocos fundamentais são simplesmente intervalos sobrepostos:</p>\n<ul>\n<li><b>Maior</b> — 4 + 3 semitons · brilhante, resolvida</li>\n<li><b>Menor</b> — 3 + 4 · mais escura, melancólica</li>\n<li><b>Diminuta</b> — 3 + 3 · tensa, instável</li>\n<li><b>Aumentada</b> — 4 + 4 · misteriosa, flutuante</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj\">Dó maior (C)</button><button class=\"demo\" data-demo=\"ch:60:m\">Dó menor (Cm)</button><button class=\"demo\" data-demo=\"ch:60:dim\">Dó diminuto (Cdim)</button><button class=\"demo\" data-demo=\"ch:60:aug\">Dó aumentado (Caug)</button></div>\n<h4>Além da tríade</h4>\n<p>Adicione mais uma terça e você terá os <b>acordes de 7ª</b> — o som do jazz, do soul e do gospel. Troque a terça por sua vizinha e obtenha os acordes suspensos <b>sus</b>.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button></div>\n<h4>Inversões</h4>\n<p>As mesmas notas em ordem diferente continuam formando o mesmo acorde. Coloque Mi ou Sol na nota mais grave de Dó maior e você terá uma <b>inversão</b>: mais fácil de dedilhar, com a mesma identidade harmônica. Na pauta, cada forma se distingue com clareza: o posição fundamental empilha duas terças (3+3, baixo cifrado 5/3); a 1ª inversão coloca a quarta, mais larga, no topo (3+4, cifra 6); a 2ª inversão coloca a quarta na base (4+3, cifra 6/4).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ms:60.64.67\">C — posição fundamental</button><button class=\"demo\" data-demo=\"ms:64.67.72\">C/E — 1ª inversão</button><button class=\"demo\" data-demo=\"ms:67.72.76\">C/G — 2ª inversão</button></div>\n<div data-staff=\"ch_inv\"></div>\n<div data-widget=\"chord\"></div>\n<p class=\"learn-note\">Mantenha pressionado qualquer acorde em <a href=\"#\" data-go=\"explore\">Explorar</a> e o Étude o identificará em tempo real, incluindo inversões. <a href=\"#\" data-go=\"practice\" data-cat=\"chord\">Praticar acordes →</a></p>"
    }
  },
  {
    "id": "ch7",
    "icon": "⁷",
    "en": {
      "t": "Seventh chords, colour chords & slash chords",
      "b": "\n<p>Stack a fourth note — a 7th above the root — and the chord gains colour and direction. Five seventh chords cover almost all music:</p>\n<ul>\n<li><b>maj7</b> (major triad + major 7th) — soft, lush: the I and IV chords in jazz and bossa.</li>\n<li><b>7</b> (major triad + minor 7th) — the <b>dominant seventh</b>, tension that wants to resolve: V7.</li>\n<li><b>m7</b> (minor triad + minor 7th) — mellow: ii7, vi7.</li>\n<li><b>m7♭5</b> (diminished triad + minor 7th), “half-diminished” ø — the ii of a minor key.</li>\n<li><b>dim7</b> (diminished triad + diminished 7th) — all minor 3rds, maximum suspense: vii°7 in minor.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Cm7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Bdim7</button></div>\n<h4>Colour chords</h4>\n<p><b>sus2 / sus4</b> replace the 3rd with the 2nd or 4th — neither major nor minor, open and floating. <b>6</b> adds the 6th to a major triad (a warm, old-fashioned ending). <b>add9</b> adds the 9th <i>without</i> the 7th — the sparkle of countless pop ballads.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Csus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button><button class=\"demo\" data-demo=\"ch:60:6\">C6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Cadd9</button></div>\n<h4>Slash chords</h4>\n<p><b>C/E</b> means “C chord over an E bass”. It may be an inversion (E is in the chord) or a different bass entirely, like <b>C/B♭</b> or <b>F/G</b> (a soft dominant). Slash chords let the bass walk smoothly: C – C/B – Am – Am/G – F.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">C – C/B – Am – Am/G – F</button></div>\n<p><b>Classical figured bass for 7th inversions:</b> root position = <b>7</b> (C7), 1st inversion = <b>6/5</b> (C7/E), 2nd inversion = <b>4/3</b> (C7/G), 3rd inversion = <b>2</b> (C7/B♭, 7th in the bass resolving down by step).</p>\n<p class=\"learn-note\">Try every quality and slash bass with the chord builder in <i>Chords</i>. Lead sheets write exactly these symbols over the melody.</p>"
    },
    "ro": {
      "t": "Acorduri de septimă, acorduri „de culoare” și acorduri cu bas specificat",
      "b": "\n<p>Suprapune o a patra notă — o septimă peste fundamentală — și acordul capătă culoare și direcție. Cinci acorduri de septimă acoperă aproape toată muzica:</p>\n<ul>\n<li><b>maj7</b> (trison major + septimă mare) — moale, bogat: acordurile I și IV în jazz și bossa.</li>\n<li><b>7</b> (trison major + septimă mică) — <b>septima de dominantă</b>, tensiune care cere rezolvare: V7.</li>\n<li><b>m7</b> (trison minor + septimă mică) — catifelat: ii7, vi7.</li>\n<li><b>m7♭5</b> (trison micșorat + septimă mică), „semimicșorat” ø — treapta ii în minor.</li>\n<li><b>dim7</b> (trison micșorat + septimă micșorată) — numai terțe mici, suspans maxim: vii°7 în minor.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Domaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">Do7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Dom7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Dom7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Sidim7</button></div>\n<h4>Acorduri „de culoare”</h4>\n<p><b>sus2 / sus4</b> înlocuiesc terța cu secunda sau cvarta — nici majore, nici minore, deschise și plutitoare. <b>6</b> adaugă sexta la un trison major (un final cald, de modă veche). <b>add9</b> adaugă nona <i>fără</i> septimă — sclipirea din nenumărate balade pop.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Dosus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Dosus4</button><button class=\"demo\" data-demo=\"ch:60:6\">Do6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Doadd9</button></div>\n<h4>Acorduri cu bas specificat</h4>\n<p><b>Do/Mi</b> înseamnă „acordul Do peste basul Mi”. Poate fi o răsturnare (Mi e în acord) sau un bas cu totul diferit, ca <b>Do/Si♭</b> sau <b>Fa/Sol</b> (o dominantă moale). Ele permit basului să se miște lin: Do – Do/Si – Lam – Lam/Sol – Fa.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">Do – Do/Si – Lam – Lam/Sol – Fa</button></div>\n<p><b>Cifrajul clasic pentru răsturnările acordului de septimă:</b> poziția fundamentală = <b>7</b> (Do7), prima răsturnare = <b>6/5</b> (Do7/Mi), a doua răsturnare = <b>4/3</b> (Do7/Sol), a treia răsturnare = <b>2</b> (Do7/Si♭, septima din bas rezolvă coborând cu o treaptă).</p>\n<p class=\"learn-note\">Încearcă fiecare calitate și fiecare bas cu constructorul de acorduri din <i>Acordurile</i>. Partiturile de tip lead sheet scriu exact aceste simboluri deasupra melodiei.</p>"
    },
    "es": {
      "t": "Acordes de 7.ª, acordes con color y acordes con barra",
      "b": "\n<p>Apila una cuarta nota (una 7.ª por encima de la fundamental) y el acorde ganará color y dirección armónica. Cinco acordes de séptima cubren casi toda la música:</p>\n<ul>\n<li><b>maj7</b> (tríada mayor + séptima mayor): aterciopelado y elegante; los acordes I y IV en el jazz y bossa nova.</li>\n<li><b>7</b> (tríada mayor + séptima menor): la <b>séptima de dominante</b>, cargada de tensión que busca resolver: V7.</li>\n<li><b>m7</b> (tríada menor + séptima menor): suave y cálido: ii7, vi7.</li>\n<li><b>m7♭5</b> (tríada disminuida + séptima menor), «semidisminuido» ø: el acorde ii natural en tonalidades menores.</li>\n<li><b>dim7</b> (tríada disminuida + séptima disminuida): formado exclusivamente por terceras menores, máxima tensión dramática: vii°7 en tonalidades menores.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Cm7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Bdim7</button></div>\n<h4>Acordes con color</h4>\n<p><b>sus2 / sus4</b> sustituyen la tercera por la 2.ª o la 4.ª: ni mayores ni menores, abiertos y flotantes. <b>6</b> añade la sexta a una tríada mayor (un final cálido y clásico). <b>add9</b> añade la novena <i>sin</i> incluir la séptima: el brillo característico de innumerables baladas pop.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Csus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button><button class=\"demo\" data-demo=\"ch:60:6\">C6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Cadd9</button></div>\n<h4>Slash chords (acordes con barra)</h4>\n<p><b>C/E</b> significa «acorde de Do con Mi en el bajo». Puede ser una inversión (Mi forma parte del acorde) o un bajo completamente diferente, como <b>C/B♭</b> o <b>F/G</b> (una dominante suave). Los slash chords permiten que el bajo camine con fluidez: C – C/B – Am – Am/G – F.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">C – C/B – Am – Am/G – F</button></div>\n<p class=\"learn-note\">Prueba cada cualidad y nota de bajo con el constructor de acordes en <i>Acordes</i>. Las partituras y lead sheets escriben exactamente estos símbolos sobre la melodía.</p>"
    },
    "fr": {
      "t": "Accords de 7e, accords enrichis et accords sur basse",
      "b": "\n<p>Empilez une quatrième note — une 7e au-dessus de la fondamentale — et l’accord gagne en relief et en dynamisme. Cinq accords de septième couvrent l’essentiel du répertoire :</p>\n<ul>\n<li><b>maj7</b> (triade majeure + 7e majeure) — doux, chaleureux : les accords I et IV du jazz et de la bossa nova.</li>\n<li><b>7</b> (triade majeure + 7e mineure) — la <b>septième de dominante</b>, chargée d’une tension prête à résoudre : V7.</li>\n<li><b>m7</b> (triade mineure + 7e mineure) — feutré et sobre : ii7, vi7.</li>\n<li><b>m7♭5</b> (triade diminuée + 7e mineure), « demi-diminué » ø — le degré ii naturel des tonalités mineures.</li>\n<li><b>dim7</b> (triade diminuée + 7e diminuée) — un empilement régulier de tierces mineures, suspense maximal : vii°7 en mineur.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Cm7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Bdim7</button></div>\n<h4>Accords enrichis et suspensions</h4>\n<p><b>sus2 / sus4</b> remplacent la tierce par la seconde ou la quarte — ni majeurs ni mineurs, ouverts et flottants. <b>6</b> ajoute la sixte à une triade majeure (une conclusion chaleureuse à l’ancienne). <b>add9</b> ajoute la neuvième <i>sans</i> inclure la septième — la signature brillante d’innombrables ballades pop.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Csus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button><button class=\"demo\" data-demo=\"ch:60:6\">C6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Cadd9</button></div>\n<h4>Accords sur basse (slash chords)</h4>\n<p><b>C/E</b> signifie « accord de do avec mi à la basse ». Il peut s’agir d’un renversement (mi fait partie de l’accord) ou d’une basse extérieure comme <b>C/B♭</b> ou <b>F/G</b> (une dominante adoucie). Ces accords permettent à la ligne de basse d’avancer par mouvement conjoint : C – C/B – Am – Am/G – F.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">C – C/B – Am – Am/G – F</button></div>\n<p class=\"learn-note\">Expérimentez chaque couleur et chaque basse avec le constructeur d’accords dans <i>Accords</i>. Les grilles de morceaux (lead sheets) utilisent exactement ces symboles au-dessus de la mélodie.</p>"
    },
    "de": {
      "t": "Septakkorde, Klangfarben-Akkorde & Slash-Akkorde",
      "b": "\n<p>Schichte einen vierten Ton auf – eine Septime über dem Grundton – und der Akkord gewinnt Farbe und Zielstrebigkeit. Fünf Septakkorde decken fast die gesamte Musik ab:</p>\n<ul>\n<li><b>maj7</b> (Dur-Dreiklang + große Septime) — weich, schwelgerisch: die I- und IV-Akkorde im Jazz und Bossa Nova.</li>\n<li><b>7</b> (Dur-Dreiklang + kleine Septime) — der <b>Dominantseptakkord</b>, Spannung, die nach Auflösung drängt: V7.</li>\n<li><b>m7</b> (Moll-Dreiklang + kleine Septime) — sanft, geschmeidig: ii7, vi7.</li>\n<li><b>m7♭5</b> (verminderter Dreiklang + kleine Septime), „halbvermindert“ ø — die ii-Stufe in Moll.</li>\n<li><b>dim7</b> (verminderter Dreiklang + verminderte Septime) — lauter kleine Terzen, maximale Hochspannung: vii°7 in Moll.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Cm7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Hdim7</button></div>\n<h4>Klangfarben-Akkorde</h4>\n<p><b>sus2 / sus4</b> ersetzen die Terz durch die 2. oder 4. Stufe – weder Dur noch Moll, schwebend und offen. <b>6</b> ergänzt die 6. Stufe zum Dur-Dreiklang (ein warmer, klassischer Schlussklang). <b>add9</b> ergänzt die None <i>ohne</i> die Septime – der Glanz zahlloser moderner Popballaden.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Csus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button><button class=\"demo\" data-demo=\"ch:60:6\">C6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Cadd9</button></div>\n<h4>Slash-Akkorde (Bruchakkorde)</h4>\n<p><b>C/E</b> bedeutet „C-Dur-Akkord über E im Bass“. Es kann eine Umkehrung sein (E liegt im Akkord) oder ein völlig anderer Basston wie <b>C/B</b> oder <b>F/G</b> (eine sanfte Dominante). Slash-Akkorde lassen den Bass flüssig stufenweise wandern: C – C/H – Am – Am/G – F.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">C – C/H – Am – Am/G – F</button></div>\n<p class=\"learn-note\">Erprobe jede Qualität und jeden Slash-Bass mit dem Akkord-Baukasten in <i>Akkorde</i>. Lead Sheets notieren genau diese Symbole über der Melodie.</p>"
    },
    "it": {
      "t": "Accordi di settima, estensioni e accordi slash",
      "b": "\n<p>Sovrapponi una quarta nota — a distanza di settima dalla fondamentale — e l'accordo acquista colore e direzione. Cinque accordi di settima coprono quasi tutta la musica:</p>\n<ul>\n<li><b>maj7</b>  (triade maggiore + 7ª maggiore) — morbido, vellutato: gli accordi I e IV nel jazz e nella bossa nova.</li>\n<li><b>7</b>  (triade maggiore + 7ª minore) — la  <b>settima di dominante</b>, tensione che chiede di risolvere: V7.</li>\n<li><b>m7</b>  (triade minore + 7ª minore) — caldo e disteso: ii7, vi7.</li>\n<li><b>m7♭5</b>  (triade diminuita + 7ª minore), «semidiminuito» ø — il ii grado in tonalità minore.</li>\n<li><b>dim7</b>  (triade diminuita + 7ª diminuita) — solo terze minori sovrapposte, massima suspense: vii°7 in minore.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Cm7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Bdim7</button></div>\n<h4>Accordi di colore</h4>\n<p><b>sus2 / sus4</b>  sostituiscono la terza con la seconda o la quarta — né maggiori né minori, aperti e fluttuanti.  <b>6</b>  aggiunge la sesta a una triade maggiore (una conclusione calda e classica).  <b>add9</b>  aggiunge la nona  <i>senza</i>  la settima — la brillantezza di innumerevoli ballate pop.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Csus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button><button class=\"demo\" data-demo=\"ch:60:6\">C6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Cadd9</button></div>\n<h4>Accordi slash (con basso specificato)</h4>\n<p><b>C/E</b>  significa «accordo di Do maggiore con Mi al basso». Può trattarsi di un rivolto (Mi appartiene all'accordo) o di una nota di basso completamente diversa, come  <b>C/B♭</b>  o  <b>F/G</b>  (una dominante morbida). Gli accordi slash permettono al basso di camminare fluidamente: C – C/B – Am – Am/G – F.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">C – C/B – Am – Am/G – F</button></div>\n<p class=\"learn-note\">Prova ogni qualità di accordo e ogni basso alternativo con il costruttore di accordi in  <i>Accordi</i>. I lead sheet riportano esattamente queste sigle sopra la melodia.</p>"
    },
    "pt-BR": {
      "t": "Acordes de 7ª, acordes com cor e acordes com barra",
      "b": "\n<p>Adicione uma quarta nota (uma 7ª acima da fundamental) e o acorde ganhará cor e direção harmônica. Cinco acordes de sétima cobrem quase toda a música:</p>\n<ul>\n<li><b>maj7 (7M)</b> (tríade maior + sétima maior): aveludado e sofisticado; os acordes I e IV no jazz e na bossa nova.</li>\n<li><b>7</b> (tríade maior + sétima menor): a <b>sétima da dominante</b>, carregada de tensão buscando resolver: V7.</li>\n<li><b>m7</b> (tríade menor + sétima menor): suave e aconchegante: ii7, vi7.</li>\n<li><b>m7♭5</b> (tríade diminuta + sétima menor), «meio-diminuto» ø: o ii de uma tonalidade menor.</li>\n<li><b>dim7</b> (tríade diminuta + sétima diminuta): composto apenas por terças menores, máxima tensão dramática: vii°7 em tonalidades menores.</li>\n</ul>\n<div data-staff=\"ch7a\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:maj7\">Cmaj7</button><button class=\"demo\" data-demo=\"ch:60:7\">C7</button><button class=\"demo\" data-demo=\"ch:60:m7\">Cm7</button><button class=\"demo\" data-demo=\"ch:60:m7♭5\">Cm7♭5</button><button class=\"demo\" data-demo=\"ch:59:dim7\">Bdim7</button></div>\n<h4>Acordes com cor</h4>\n<p><b>sus2 / sus4</b> substituem a terça pela 2ª ou 4ª: nem maiores nem menores, abertos e flutuantes. <b>6</b> adiciona a sexta a uma tríade maior (um final clássico e acolhedor). <b>add9</b> adiciona a nona <i>sem</i> a sétima: o brilho característico de inúmeras baladas pop.</p>\n<div data-staff=\"ch7b\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"ch:60:sus2\">Csus2</button><button class=\"demo\" data-demo=\"ch:60:sus4\">Csus4</button><button class=\"demo\" data-demo=\"ch:60:6\">C6</button><button class=\"demo\" data-demo=\"ch:60:add9\">Cadd9</button></div>\n<h4>Slash chords (acordes com barra)</h4>\n<p><b>C/E</b> significa «acorde de Dó com Mi no baixo». Pode ser uma inversão (Mi faz parte do acorde) ou um baixo diferente, como <b>C/B♭</b> ou <b>F/G</b> (uma dominante suave). Acordes com barra deixam a linha do baixo caminhar suavemente: C – C/B – Am – Am/G – F. No baixo cifrado clássico, as inversões de acordes de 7ª são: posição fundamental = 7 (C7), 1ª inversão = 6/5 (C7/E), 2ª inversão = 4/3 (C7/G) e 3ª inversão = 2 (C7/B♭, com a 7ª no baixo resolvendo para baixo por grau conjunto).</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|47.64.67.72|45.64.69.72|43.64.69.72|41.65.69.72\">C – C/B – Am – Am/G – F</button></div>\n<p class=\"learn-note\">Experimente cada qualidade e nota do baixo no construtor de acordes em <i>Acordes</i>. Partituras e lead sheets escrevem exatamente essas cifras sobre a melodia.</p>"
    }
  },
  {
    "id": "pr",
    "icon": "Ⅴ",
    "en": {
      "t": "Progressions & Roman numerals",
      "b": "\n<p>Build a triad on each degree of the major scale, using only that scale’s notes, and you get the <b>diatonic chords</b> — the palette of a key. We label them with Roman numerals so the pattern works in every key: uppercase = major, lowercase = minor, ° = diminished.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Chords have jobs</h4>\n<ul>\n<li><b>Home (tonic):</b> I and vi — rest, arrival.</li>\n<li><b>Away (subdominant):</b> IV and ii — motion, lift.</li>\n<li><b>Tension (dominant):</b> V and vii° — they pull hard back to I. The V→I move is the <b>cadence</b>, music’s full stop.</li>\n</ul>\n<p>Notice the <b>fifth symmetry around the tonic</b>: <b>IV</b> sits one 5th <i>below</i> I (F←C), while <b>V</b> sits one 5th <i>above</i> I (C→G). Meanwhile <b>I</b> shares two common tones with its 3rd-relatives <b>vi</b> and <b>iii</b> — which is why <i>vi</i> sounds natural as a softer tonic or deceptive cadence target (V→vi).</p>\n<p>A <b>progression</b> is a loop through those jobs. A handful of them power most songs you know:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (jazz)</button><button class=\"demo\" data-demo=\"blues:0\">12-bar blues</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Loop any of these with left-hand patterns in <a href=\"#\" data-go=\"accompany\">Accompany</a>, or <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">drill them →</a></p>"
    },
    "ro": {
      "t": "Progresii și cifrajul roman",
      "b": "\n<p>Construiește un trison pe fiecare treaptă a gamei majore, doar cu notele gamei, și obții <b>acordurile diatonice</b> — paleta unei tonalități. Le notăm cu cifre romane ca tiparul să meargă în orice tonalitate: majusculele = major, minusculele = minor, ° = micșorat.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Acordurile au roluri</h4>\n<ul>\n<li><b>Acasă (tonică):</b> I și vi — odihnă, sosire.</li>\n<li><b>Plecare (subdominantă):</b> IV și ii — mișcare, elan.</li>\n<li><b>Tensiune (dominantă):</b> V și vii° — trag puternic înapoi spre I. Mișcarea V→I e <b>cadența</b>, punctul de la finalul frazei muzicale.</li>\n</ul>\n<p>Observă <b>simetria de cvintă față de tonică</b>: <b>IV</b> stă o cvintă <i>sub</i> I (Fa←Do), iar <b>V</b> stă o cvintă <i>deasupra</i> lui I (Do→Sol). În plus, <b>I</b> are două note comune cu acordurile aflate la terță de el, <b>vi</b> și <b>iii</b> — de aceea <i>vi</i> funcționează firesc ca tonică blândă sau țintă a cadenței întrerupte (V→vi).</p>\n<p>O <b>progresie</b> e o buclă prin aceste roluri. Câteva dintre ele stau la baza majorității pieselor pe care le știi:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (jazz)</button><button class=\"demo\" data-demo=\"blues:0\">Blues de 12 măsuri</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Cântă-le în buclă cu tipare pentru mâna stângă în <a href=\"#\" data-go=\"accompany\">Acompaniază</a>, sau <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">exersează-le →</a></p>"
    },
    "es": {
      "t": "Progresiones y números romanos",
      "b": "\n<p>Construye una tríada sobre cada grado de la escala mayor, usando solo notas de esa escala, y obtendrás los <b>acordes diatónicos</b>: la paleta tonal de una tonalidad. Los identificamos con números romanos para que el patrón sirva en cualquier tono: mayúsculas = mayor, minúsculas = menor, ° = disminuido.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Los acordes cumplen funciones</h4>\n<ul>\n<li><b>Reposo (tónica):</b> I y vi — descanso, llegada.</li>\n<li><b>Movimiento (subdominante):</b> IV y ii — impulso, despegue.</li>\n<li><b>Tensión (dominante):</b> V y vii° — empujan con fuerza de regreso a I. El movimiento V→I es la <b>cadencia</b>, el punto final de la frase musical.</li>\n</ul>\n<p>Una <b>progresión</b> es una secuencia a través de estas funciones. Un puñado de ellas impulsa la mayoría de canciones que conoces:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (jazz)</button><button class=\"demo\" data-demo=\"blues:0\">Blues de 12 compases</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Repite cualquiera de estas progresiones con patrones para la mano izquierda en <a href=\"#\" data-go=\"accompany\">Acompañar</a>, o <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">practícalas →</a></p>"
    },
    "fr": {
      "t": "Progressions et chiffres romains",
      "b": "\n<p>Construisez une triade sur chaque degré de la gamme majeure, en n’utilisant que les notes de cette gamme, et vous obtenez les <b>accords diatoniques</b> — la palette harmonique d’une tonalité. On les note en chiffres romains pour que la formule fonctionne partout : majuscules = majeur, minuscules = mineur, ° = diminué.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Chaque accord a une fonction</h4>\n<ul>\n<li><b>Repos (tonique) :</b> I et vi — stabilité, arrivée.</li>\n<li><b>Mouvement (sous-dominante) :</b> IV et ii — départ, impulsion.</li>\n<li><b>Tension (dominante) :</b> V et vii° — ils appellent puissamment le retour vers I. L’enchaînement V→I est la <b>cadence</b>, le point final de la phrase musicale.</li>\n</ul>\n<p>Une <b>progression</b> est un voyage à travers ces fonctions. Une poignée d’entre elles soutient la majorité des morceaux connus :</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (jazz)</button><button class=\"demo\" data-demo=\"blues:0\">Blues en 12 mesures</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Bouclez l’une de ces progressions avec des motifs de main gauche dans <a href=\"#\" data-go=\"accompany\">Accompagner</a>, ou <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">entraînez-vous →</a></p>"
    },
    "de": {
      "t": "Akkordfolgen & Stufentheorie",
      "b": "\n<p>Bildest du auf jeder Stufe der Dur-Tonleiter einen Dreiklang ausschließlich aus deren leitereigenen Tönen, erhältst du die <b>diatonischen Stufenakkorde</b> — die Palette einer Tonart. Wir kennzeichnen sie mit römischen Ziffern: Großbuchstaben = Dur, Kleinbuchstaben = Moll, ° = vermindert.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Akkorde erfüllen Aufgaben</h4>\n<ul>\n<li><b>Zuhause (Tonika):</b> I und vi — Ruhe, Ankunft.</li>\n<li><b>Aufbruch (Subdominante):</b> IV und ii — Bewegung, Öffnung.</li>\n<li><b>Spannung (Dominante):</b> V und vii° — sie drängen kraftvoll zurück zur I. Die Bewegung V→I ist die <b>Kadenz</b>, der musikalische Schlusspunkt.</li>\n</ul>\n<p>Eine <b>Akkordfolge</b> ist ein Rundgang durch diese Funktionen. Eine Handvoll solcher Folgen bildet das Gerüst zahlloser bekannter Lieder:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (Pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (Jazz)</button><button class=\"demo\" data-demo=\"blues:0\">12-Takt-Blues</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Übe jede dieser Folgen mit Begleitmustern für die linke Hand in <a href=\"#\" data-go=\"accompany\">Begleiten</a>, oder <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">trainiere sie gezielt →</a></p>"
    },
    "it": {
      "t": "Progressioni e numeri romani",
      "b": "\n<p>Costruisci una triade su ciascun grado della scala maggiore, usando solo le note di quella scala, e otterrai gli  <b>accordi diatonici</b>  — la tavolozza di una tonalità. Li indichiamo con numeri romani affinché lo schema valga in ogni tonalità: maiuscolo = maggiore, minuscolo = minore, ° = diminuito.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Gli accordi hanno un ruolo</h4>\n<ul>\n<li><b>Casa (tonica):</b>  I e vi — riposo, arrivo.</li>\n<li><b>Partenza (sottodominante):</b>  IV e ii — movimento, slancio.</li>\n<li><b>Tensione (dominante):</b>  V e vii° — attraggono con forza verso I. Il passaggio V→I è la  <b>cadenza</b>, il punto fermo della musica.</li>\n</ul>\n<p>Una  <b>progressione</b>  è un percorso attraverso questi ruoli. Poche formule muovono la maggior parte delle canzoni che conosci:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (jazz)</button><button class=\"demo\" data-demo=\"blues:0\">Blues a 12 battute</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Esegui in loop ciascuna di queste formule con gli schemi per la mano sinistra in  <a href=\"#\" data-go=\"accompany\">Accompagna</a>, oppure  <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">esercitati →</a></p>"
    },
    "pt-BR": {
      "t": "Progressões e numerais romanos",
      "b": "\n<p>Construa uma tríade sobre cada grau da escala maior, usando apenas notas da escala, e você terá os <b>acordes diatônicos</b>: a paleta harmônica de uma tonalidade. Usamos numerais romanos para que o padrão funcione em qualquer tom: maiúsculas = maior, minúsculas = menor, ° = diminuto.</p>\n<p><span class=\"fm\">I</span><span class=\"fm\">ii</span><span class=\"fm\">iii</span><span class=\"fm\">IV</span><span class=\"fm\">V</span><span class=\"fm\">vi</span><span class=\"fm\">vii°</span></p>\n<h4>Os acordes têm funções</h4>\n<ul>\n<li><b>Repouso (tônica):</b> I e vi — descanso, chegada.</li>\n<li><b>Movimento (subdominante):</b> IV e ii — impulso, partida.</li>\n<li><b>Tensão (dominante):</b> V e vii° — puxam com força de volta para I. O movimento V→I é a <b>cadência</b>, o ponto final da frase musical.</li>\n</ul>\n<p>Observe a simetria de quintas em torno da tônica: o IV fica uma 5ª abaixo do I (F←C), enquanto o V fica uma 5ª acima do I (C→G). Além disso, o I tem duas notas em comum com seus parentes de terça, vi e iii, e por isso o vi soa natural como uma tônica mais suave ou como destino da cadência de engano (V→vi). Uma <b>progressão</b> é um percurso encadeando essas funções. Um punhado delas sustenta a maioria das músicas que você conhece:</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"pr:0:I–IV–V\">I–IV–V</button><button class=\"demo\" data-demo=\"pr:0:I–V–vi–IV (pop)\">I–V–vi–IV (pop)</button><button class=\"demo\" data-demo=\"pr:0:ii–V–I (jazz)\">ii–V–I (jazz)</button><button class=\"demo\" data-demo=\"blues:0\">Blues de 12 compassos</button></div>\n<div data-bars=\"blues\"></div>\n<div data-staff=\"pr1\"></div>\n<p class=\"learn-note\">Repita qualquer uma dessas progressões com padrões de mão esquerda em <a href=\"#\" data-go=\"accompany\">Acompanhar</a>, ou <a href=\"#\" data-go=\"practice\" data-cat=\"prog\">pratique-as →</a></p>"
    }
  },
  {
    "id": "cad",
    "icon": "⌒",
    "en": {
      "t": "Cadences — musical punctuation",
      "b": "\n<p>A <b>cadence</b> is the chord move that ends a phrase. Like punctuation, some end the sentence and some leave it hanging:</p>\n<ul>\n<li><b>Perfect authentic (PAC)</b> — V(7) → I, both in root position, melody ending on the tonic. A full stop.</li>\n<li><b>Imperfect authentic (IAC)</b> — V → I but weaker: an inversion, or the melody ends on 3 or 5. A semicolon.</li>\n<li><b>Half cadence (HC)</b> — any chord → V. A comma or question mark: “to be continued”.</li>\n<li><b>Plagal (PC)</b> — IV → I, the “Amen” ending of hymns.</li>\n<li><b>Deceptive (DC)</b> — V → vi. You expect home and get a surprise; the phrase must go on.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">PAC: V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">HC: I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagal: IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">Deceptive: V → vi</button></div>\n<h4>Find them in real music</h4>\n<p>The opening of the Minuet in G stops on a half cadence in bar 8 — open Pieces to see the Roman numerals under each bar. In the complete minuet, the next eight bars answer it with a PAC.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">See it in Pieces: Minuet in G →</button></div>\n<p class=\"learn-note\">Listen for cadences in any song: hum the last chord of each line. Does it feel finished (authentic), hanging (half) or surprised (deceptive)?</p>"
    },
    "ro": {
      "t": "Cadențe — punctuația muzicală",
      "b": "\n<p>O <b>cadență</b> e mișcarea de acorduri care încheie o frază. La fel ca semnele de punctuație, unele închid propoziția, altele o lasă suspendată:</p>\n<ul>\n<li><b>Autentică perfectă (CAP)</b> — V(7) → I, ambele în poziție fundamentală, melodia pe tonică. Punct.</li>\n<li><b>Autentică imperfectă (CAI)</b> — V → I, dar mai slabă: o răsturnare, sau melodia se oprește pe 3 ori 5. Punct și virgulă.</li>\n<li><b>Semicadența (SC)</b> — orice acord → V. Virgulă sau semn de întrebare: „va urma”.</li>\n<li><b>Plagală (CP)</b> — IV → I, finalul „Amin” din imnuri.</li>\n<li><b>Întreruptă / evitată (CI)</b> — V → vi. Aștepți „acasă” și primești o surpriză; fraza trebuie să continue.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">CAP: V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">SC: I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagală: IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">Întreruptă: V → vi</button></div>\n<h4>Găsește-le în muzica reală</h4>\n<p>Începutul Menuetului în Sol se oprește pe o semicadență în măsura 8 — deschide Piese ca să vezi cifrajul roman sub fiecare măsură. În menuetul complet, următoarele opt măsuri îi răspund cu o cadență autentică perfectă.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Vezi în Piese: Menuet în Sol →</button></div>\n<p class=\"learn-note\">Urmărește cadențele în orice cântec: fredonează ultimul acord al fiecărui vers. Sună încheiat (autentică), suspendat (semicadență) sau surprinzător (întreruptă)?</p>"
    },
    "es": {
      "t": "Cadencias: puntuación musical",
      "b": "\n<p>Una <b>cadencia</b> es el movimiento de acordes que cierra una frase. Al igual que los signos de puntuación, algunas concluyen la oración y otras la dejan en suspenso:</p>\n<ul>\n<li><b>Auténtica perfecta (CAP)</b>: V(7) → I, ambos en estado fundamental y con la melodía reposando en la tónica. Un punto final rotundo.</li>\n<li><b>Auténtica imperfecta (CAI)</b>: V → I pero más suave: con inversiones, o con la melodía terminando en la 3.ª o 5.ª. Un punto y coma.</li>\n<li><b>Semicadencia (SC)</b>: cualquier acorde → V. Una coma o signo de interrogación: continuará.</li>\n<li><b>Plagal (CP)</b>: IV → I, el tradicional final «Amén» de los himnos.</li>\n<li><b>Rota o engañosa (CR)</b>: V → vi. Esperas llegar a casa y recibes una sorpresa menor; la frase debe continuar.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">CAP: V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">SC: I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagal: IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">Rota: V → vi</button></div>\n<h4>Encuéntralas en obras reales</h4>\n<p>El comienzo del Minueto en Sol se detiene en una semicadencia en el compás 8: abre Piezas para ver los números romanos bajo cada compás. En el minueto completo, los ocho compases siguientes le responden con una cadencia auténtica perfecta.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Verlo en Piezas: Minueto en Sol →</button></div>\n<p class=\"learn-note\">Presta atención a las cadencias en cualquier canción: tararea el último acorde de cada línea. ¿Se siente concluido (auténtica), en suspenso (semicadencia) o sorprendido (rota)?</p>"
    },
    "fr": {
      "t": "Cadences : la ponctuation musicale",
      "b": "\n<p>Une <b>cadence</b> est l’enchaînement d’accords qui vient clore une phrase musicale. Telle une ponctuation, certaines finissent la phrase et d’autres la laissent en suspens :</p>\n<ul>\n<li><b>Cadence parfaite (authentique)</b> — V(7) → I, tous deux à l’état fondamental, la mélodie finissant sur la tonique. Un point final sans appel.</li>\n<li><b>Cadence imparfaite</b> — V → I mais affaiblie : par un renversement, ou une mélodie finissant sur la tierce ou la quinte. Un point-virgule.</li>\n<li><b>Demi-cadence</b> — n’importe quel accord → V. Une virgule ou un point d’interrogation : « à suivre ».</li>\n<li><b>Cadence plagale</b> — IV → I, la conclusion solennelle du « Amen » des hymnes.</li>\n<li><b>Cadence rompue (évitée)</b> — V → vi. On attend le repos en I et l’on est surpris par un accord mineur ; le discours doit repartir.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">Cadence parfaite : V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">Demi-cadence : I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagale : IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">Rompue : V → vi</button></div>\n<h4>Repérez-les dans des œuvres réelles</h4>\n<p>Le début du Menuet en sol s’arrête sur une demi-cadence à la mesure 8 — ouvrez Morceaux pour observer les chiffres romains sous chaque mesure. Dans le menuet complet, les huit mesures suivantes lui répondent par une cadence parfaite.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Voir dans Morceaux : Menuet en sol →</button></div>\n<p class=\"learn-note\">Écoutez les cadences dans vos chansons préférées : fredonnez l’accord final de chaque phrase. Donne-t-il une impression d’aboutissement (parfaite), d’attente (demi-cadence) ou de surprise (rompue) ?</p>"
    },
    "de": {
      "t": "Kadenzen — musikalische Zeichensetzung",
      "b": "\n<p>Eine <b>Kadenz</b> ist die Akkordfortschreitung, die eine Phrase abschließt. Wie Satzzeichen beenden manche den Satz vollständig, während andere ihn in der Schwebe lassen:</p>\n<ul>\n<li><b>Vollkommener Ganzschluss (PAC)</b> — V(7) → I, beide in Grundstellung, Melodie endet auf dem Grundton. Ein echter Schlusspunkt.</li>\n<li><b>Unvollkommener Ganzschluss (IAC)</b> — V → I, aber klanglich schwächer: eine Umkehrung oder die Melodie endet auf der Terz oder Quinte. Ein Semikolon.</li>\n<li><b>Halbschluss (HC)</b> — beliebiger Akkord → V. Ein Komma oder Fragezeichen: „Fortsetzung folgt“.</li>\n<li><b>Plagalschluss (PC)</b> — IV → I, die feierliche „Amen“-Wendung aus Kirchenliedern.</li>\n<li><b>Trugschluss (DC)</b> — V → vi. Man erwartet die heimatliche I und wird überrascht; die Musik muss weitergehen.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">PAC: V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">HC: I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagal: IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">Trugschluss: V → vi</button></div>\n<h4>Entdecke sie in echten Meisterwerken</h4>\n<p>Der Anfang des Menuetts in G hält in Takt 8 auf einem Halbschluss inne – öffne Stücke, um die Stufenziffern unter jedem Takt zu sehen. Im vollständigen Menuett antworten die nächsten acht Takte mit einem vollkommenen Ganzschluss.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Ansehen in „Stücke“: Menuett in G →</button></div>\n<p class=\"learn-note\">Achte beim Hören beliebiger Lieder auf Kadenzen: Summe den letzten Akkord jeder Zeile mit. Fühlt er sich abgeschlossen an (Ganzschluss), schwebend (Halbschluss) oder überraschend (Trugschluss)?</p>"
    },
    "it": {
      "t": "Le cadenze: la punteggiatura musicale",
      "b": "\n<p>Una  <b>cadenza</b>  è la successione di accordi che conclude una frase musicale. Come la punteggiatura nel testo, alcune chiudono il discorso e altre lo lasciano in sospeso:</p>\n<ul>\n<li><b>Perfetta autentica (PAC)</b>  — V(7) → I, entrambi allo stato fondamentale, melodia che termina sulla tonica. Un punto fermo.</li>\n<li><b>Imperfetta autentica (IAC)</b>  — V → I ma più debole: un rivolto, oppure la melodia termina sulla terza o sulla quinta. Un punto e virgola.</li>\n<li><b>Sospesa (semicadenza HC)</b>  — qualsiasi accordo → V. Una virgola o un punto interrogativo: «continua».</li>\n<li><b>Plagale (PC)</b>  — IV → I, la conclusione dell'«Amen» negli inni sacri.</li>\n<li><b>D'inganno (DC)</b>  — V → vi. Ti aspetti il ritorno a casa e ricevi una sorpresa; la frase deve proseguire.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">PAC: V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">HC: I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagale: IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">D'inganno: V → vi</button></div>\n<h4>Trovale nella musica reale</h4>\n<p>L'inizio del Minuetto in Sol si ferma su una semicadenza alla battuta 8 — apri Brani per vedere i numeri romani sotto ogni battuta. Nel minuetto completo, le otto battute successive rispondono con una cadenza perfetta.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Guarda in Brani: Minuetto in Sol →</button></div>\n<p class=\"learn-note\">Ascolta le cadenze in qualsiasi brano: canticchia l'ultimo accordo di ogni verso. Suona concluso (autentica), in sospeso (semicadenza) o a sorpresa (d'inganno)?</p>"
    },
    "pt-BR": {
      "t": "Cadências: pontuação musical",
      "b": "\n<p>Uma <b>cadência</b> é o movimento harmônico que encerra uma frase. Assim como sinais de pontuação, algumas concluem a frase e outras a deixam em suspenso:</p>\n<ul>\n<li><b>Autêntica perfeita (CAP)</b>: V(7) → I, ambos em posição fundamental com a melodia repousando na tônica. Um ponto final definitivo.</li>\n<li><b>Autêntica imperfeita (CAI)</b>: V → I, mas mais fraca: com uma inversão, ou com a melodia terminando na 3ª ou 5ª. Um ponto e vírgula.</li>\n<li><b>Meia cadência (MC)</b>: qualquer acorde → V. Uma vírgula ou ponto de interrogação: a frase continua.</li>\n<li><b>Plagal (CP)</b>: IV → I, o tradicional fechamento «Amém» dos hinos.</li>\n<li><b>Deceptiva ou de engano (CD)</b>: V → vi. Você espera chegar em casa e recebe uma surpresa; a frase precisa prosseguir.</li>\n</ul>\n<div data-staff=\"cad1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:43.62.67.71|48.64.67.72\">CAP: V → I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|43.62.67.71\">MC: I → V</button><button class=\"demo\" data-demo=\"vc:41.65.69.72|48.64.67.72\">Plagal: IV → I</button><button class=\"demo\" data-demo=\"vc:43.62.67.71|45.60.64.72\">Engano: V → vi</button></div>\n<h4>Encontre-as em obras reais</h4>\n<p>O início do Minueto em Sol para em uma meia cadência no compasso 8: abra Peças para ver os numerais romanos sob cada compasso. No minueto completo, os oito compassos seguintes respondem com uma cadência autêntica perfeita.</p>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Ver em Peças: Minueto em Sol →</button></div>\n<p class=\"learn-note\">Fique atento às cadências em qualquer canção: cantarole o último acorde de cada verso. Ele parece concluído (autêntica), em suspenso (meia cadência) ou surpreendente (engano)?</p>"
    }
  },
  {
    "id": "minorh",
    "icon": "ⅰ",
    "en": {
      "t": "Harmony in minor keys",
      "b": "\n<p>Build triads on natural minor and you get <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. But a minor <b>v</b> has no leading tone, so composers almost always borrow the raised 7th from <b>harmonic minor</b> — the dominant becomes major: <b>V</b> (E major in A minor), and vii° gets its pull back.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Common minor progressions</h4>\n<ul>\n<li><b>i – iv – V – i</b> — the classical backbone.</li>\n<li><b>i – VI – III – VII</b> — the epic pop/film loop (Am – F – C – G).</li>\n<li><b>i – VII – VI – V</b> — the “Andalusian cadence”, a stepwise descent heard from flamenco to rock.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andalusian: i – VII – VI – V</button></div>\n<h4>Für Elise</h4>\n<p>Beethoven’s famous opening is pure A minor: the right hand swings between <b>i</b> (A–C–E) and <b>V</b> (E–G♯–B) — listen for the G♯, the borrowed leading tone.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">See it in Pieces: Für Elise →</button></div>\n<p class=\"learn-note\">Write Roman numerals in minor with lowercase for minor chords (i, iv) and uppercase for major (III, V, VI, VII) — the case tells you the chord quality at a glance.</p>"
    },
    "ro": {
      "t": "Armonia în tonalitățile minore",
      "b": "\n<p>Construiește trisonuri pe treptele minorului natural și obții <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. Dar acordul <b>v</b> minor nu are sensibilă, așa că aproape mereu se împrumută treapta a 7-a ridicată din <b>minorul armonic</b> — dominanta devine majoră: <b>V</b> (Mi major în La minor), iar vii° își recapătă atracția.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Progresii minore frecvente</h4>\n<ul>\n<li><b>i – iv – V – i</b> — coloana vertebrală clasică.</li>\n<li><b>i – VI – III – VII</b> — bucla epică din pop și film (Lam – Fa – Do – Sol).</li>\n<li><b>i – VII – VI – V</b> — „cadența andaluză”, o coborâre treaptă cu treaptă, auzită de la flamenco la rock.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andaluză: i – VII – VI – V</button></div>\n<h4>Für Elise</h4>\n<p>Începutul celebru al lui Beethoven e scris în întregime în La minor: mâna dreaptă oscilează între <b>i</b> (La–Do–Mi) și <b>V</b> (Mi–Sol♯–Si) — ascultă Sol♯, sensibila împrumutată.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Vezi în Piese: Für Elise →</button></div>\n<p class=\"learn-note\">În minor scrie cifrele romane cu minuscule pentru acordurile minore (i, iv) și majuscule pentru cele majore (III, V, VI, VII) — mărimea literei îți arată pe loc notele împrumutate.</p>"
    },
    "es": {
      "t": "Armonía en tonalidades menores",
      "b": "\n<p>Construye tríadas sobre la escala menor natural y obtendrás <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. Pero un acorde menor <b>v</b> carece de sensible, por lo que los compositores toman prestado casi siempre el 7.º grado elevado de la <b>menor armónica</b>: la dominante pasa a ser mayor: <b>V</b> (Mi mayor en La menor), y vii° recupera su fuerza resolutiva hacia la tónica.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Progresiones habituales en modo menor</h4>\n<ul>\n<li><b>i – iv – V – i</b>: la columna vertebral clásica.</li>\n<li><b>i – VI – III – VII</b>: el épico bucle del pop y del cine (Am – F – C – G).</li>\n<li><b>i – VII – VI – V</b>: la «cadencia andaluza», un descenso escalonado que resuena desde el flamenco hasta el rock.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andaluza: i – VII – VI – V</button></div>\n<h4>Para Elisa (Für Elise)</h4>\n<p>El célebre inicio de Beethoven es puro La menor: la mano derecha bascula entre <b>i</b> (A–C–E) y <b>V</b> (E–G♯–B): escucha con atención el Sol♯, la sensible prestada.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Verlo en Piezas: Para Elisa →</button></div>\n<p class=\"learn-note\">Escribe los números romanos en menor con minúsculas para acordes menores (i, iv) y mayúsculas para mayores (III, V, VI, VII): la tipografía revela las notas prestadas a primera vista.</p>"
    },
    "fr": {
      "t": "Harmonie en mode mineur",
      "b": "\n<p>Construisez des triades sur la gamme mineure naturelle et vous obtenez <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. Mais un accord mineur <b>v</b> est dépourvu de sensible ; aussi les compositeurs empruntent-ils presque toujours le 7e degré haussé de la <b>mineure harmonique</b> — la dominante devient majeure : <b>V</b> (mi majeur en la mineur), et vii° retrouve sa force d’attraction vers la tonique.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Progressions mineures classiques</h4>\n<ul>\n<li><b>i – iv – V – i</b> — la charpente de l’époque classique.</li>\n<li><b>i – VI – III – VII</b> — la boucle épique de la pop et des musiques de film (Am – F – C – G).</li>\n<li><b>i – VII – VI – V</b> — la « cadence andalouse », une descente conjointe emblématique du flamenco au rock.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andalouse : i – VII – VI – V</button></div>\n<h4>Lettre à Élise (Für Elise)</h4>\n<p>Le célèbre début de Beethoven est en la mineur pur : la main droite oscille entre <b>i</b> (A–C–E) et <b>V</b> (E–G♯–B) — écoutez le sol♯, la sensible empruntée.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Voir dans Morceaux : Lettre à Élise →</button></div>\n<p class=\"learn-note\">Notez les chiffres romains en mineur avec des minuscules pour les accords mineurs (i, iv) et des majuscules pour les majeurs (III, V, VI, VII) : la typographie indique instantanément les altérations empruntées.</p>"
    },
    "de": {
      "t": "Harmonielehre in Moll",
      "b": "\n<p>Bilde Dreiklänge auf der natürlichen Molltonleiter und du erhältst <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. Doch eine Moll-Stufe <b>v</b> besitzt keinen Leitton. Deshalb borgen Komponisten fast immer die erhöhte 7. Stufe aus dem <b>harmonischen Moll</b> — die Dominante wird zu Dur: <b>V</b> (E-Dur in a-Moll), und vii° gewinnt seinen Zug zur Tonika zurück.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Häufige Moll-Akkordfolgen</h4>\n<ul>\n<li><b>i – iv – V – i</b> — das klassische Rückgrat.</li>\n<li><b>i – VI – III – VII</b> — die epische Pop- und Film-Endlosschleife (Am – F – C – G).</li>\n<li><b>i – VII – VI – V</b> — die „andalusische Kadenz“, ein stufenweiser Abstieg von Flamenco bis Rockmusik.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andalusisch: i – VII – VI – V</button></div>\n<h4>Für Elise</h4>\n<p>Beethovens berühmter Beginn steht rein in a-Moll: Die rechte Hand pendelt zwischen <b>i</b> (A–C–E) und <b>V</b> (E–Gis–H) — achte auf das Gis, den entliehenen Leitton.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Ansehen in „Stücke“: Für Elise →</button></div>\n<p class=\"learn-note\">Schreibe römische Ziffern in Moll klein für Moll-Akkorde (i, iv) und groß für Dur (III, V, VI, VII) – die Groß-/Kleinschreibung verrät die harmonische Funktion auf einen Blick.</p>"
    },
    "it": {
      "t": "Armonia in tonalità minore",
      "b": "\n<p>Costruisci triadi sulla minore naturale e otterrai  <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. Ma un accordo minore  <b>v</b>  non possiede la sensibile; per questo i compositori prendono quasi sempre in prestito il 7° grado alzato dalla  <b>minore armonica</b>  — la dominante diventa maggiore:  <b>V</b>  (Mi maggiore in La minore), e il vii° ritrova la sua forza attrattiva.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Progressioni comuni in minore</h4>\n<ul>\n<li><b>i – iv – V – i</b>  — la spina dorsale classica.</li>\n<li><b>i – VI – III – VII</b>  — l'epico giro pop/colonne sonore (Am – F – C – G).</li>\n<li><b>i – VII – VI – V</b>  — la «cadenza andalusa», una discesa a gradi congiunti dal flamenco al rock.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andalusa: i – VII – VI – V</button></div>\n<h4>Per Elisa</h4>\n<p>Il celebre inizio di Beethoven è puro La minore: la mano destra oscilla tra  <b>i</b>  (La–Do–Mi) e  <b>V</b>  (Mi–Sol♯–Si) — ascolta il Sol♯, la sensibile presa in prestito.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Guarda in Brani: Per Elisa →</button></div>\n<p class=\"learn-note\">Scrivi i numeri romani in minore con il minuscolo per gli accordi minori (i, iv) e il maiuscolo per i maggiori (III, V, VI, VII) — la grafia rivela le note alterate a colpo d'occhio.</p>"
    },
    "pt-BR": {
      "t": "Harmonia em tonalidades menores",
      "b": "\n<p>Construa tríades sobre a escala menor natural e você terá <span class=\"fm\">i</span><span class=\"fm\">ii°</span><span class=\"fm\">III</span><span class=\"fm\">iv</span><span class=\"fm\">v</span><span class=\"fm\">VI</span><span class=\"fm\">VII</span>. Mas um acorde menor <b>v</b> não tem sensível, por isso compositores quase sempre emprestam o 7º grau elevado da <b>menor harmônica</b>: a dominante torna-se maior: <b>V</b> (Mi maior em Lá menor), e o vii° recupera sua força resolutiva em direção à tônica.</p>\n<div data-staff=\"minh1\"></div>\n<h4>Progressões comuns em tonalidade menor</h4>\n<ul>\n<li><b>i – iv – V – i</b>: a espinha dorsal clássica.</li>\n<li><b>i – VI – III – VII</b>: o ciclo épico do pop e do cinema (Am – F – C – G).</li>\n<li><b>i – VII – VI – V</b>: a «cadência andaluza», uma descida por graus conjuntos que ecoa do flamenco ao rock.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:45.60.64.69|50.62.65.69|52.59.64.68|45.60.64.69\">i – iv – V – i</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|41.60.65.69|48.60.64.67|43.59.62.67\">i – VI – III – VII</button><button class=\"demo\" data-demo=\"vc:45.60.64.69|43.59.62.67|41.57.60.65|40.56.59.64\">Andaluza: i – VII – VI – V</button></div>\n<h4>Para Elisa (Für Elise)</h4>\n<p>O famoso início de Beethoven é puro Lá menor: a mão direita oscila entre <b>i</b> (A–C–E) e <b>V</b> (E–G♯–B): ouça com atenção o Sol♯, a sensível emprestada.</p>\n<div data-staff=\"elise1\"></div>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Ver em Peças: Para Elisa →</button></div>\n<p class=\"learn-note\">Escreva numerais romanos em menor usando minúsculas para acordes menores (i, iv) e maiúsculas para maiores (III, V, VI, VII): a escolha entre maiúscula e minúscula mostra de imediato a qualidade de cada acorde.</p>"
    }
  },
  {
    "id": "nct",
    "icon": "✧",
    "en": {
      "t": "Non-chord tones",
      "b": "\n<p>Melodies don’t only use chord notes. Notes that clash with the harmony for a moment — <b>non-chord tones</b> — create motion and expression. They are named by how they’re approached and left:</p>\n<ul>\n<li><b>Passing tone (P)</b> — fills the gap between two chord tones by step, in one direction.</li>\n<li><b>Neighbour tone (N)</b> — steps away from a chord tone and back to the same note.</li>\n<li><b>Suspension (S)</b> — a chord tone is held (tied) into the next chord, clashes, then resolves down by step: the classic 4–3.</li>\n<li><b>Appoggiatura (App)</b> — leaps onto a dissonance on a strong beat, then resolves by step. The “sigh”.</li>\n<li><b>Anticipation (A)</b> — arrives early: the next chord’s note sounds just before that chord.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>In Für Elise</h4>\n<p>The opening <b>E–D♯–E</b> is a lower neighbour figure: D♯ is not in the harmony, it just decorates E. Look for P and N labels in the analysis view.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">E–D♯–E neighbour</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">See it in Pieces: Für Elise →</button></div>\n<p class=\"learn-note\">To analyse a melody note: is it in the chord? If not, check its neighbours — how did it arrive (step or leap) and where does it go?</p>"
    },
    "ro": {
      "t": "Note străine de acord",
      "b": "\n<p>Melodiile nu folosesc doar note din acord. Notele care se ciocnesc o clipă cu armonia — <b>notele străine</b> — creează mișcare și expresie. Își primesc numele după felul în care se ajunge la ele și cum sunt părăsite:</p>\n<ul>\n<li><b>Notă de trecere (T)</b> — umple golul dintre două note ale acordului prin mers treptat, într-o singură direcție.</li>\n<li><b>Broderie (B)</b> — pleacă cu o treaptă de pe o notă a acordului și revine pe aceeași notă.</li>\n<li><b>Întârziere (Î)</b> — o notă a acordului e ținută (legată) în acordul următor, se ciocnește, apoi rezolvă coborând cu o treaptă: clasicul 4–3.</li>\n<li><b>Apogiatură (Ap)</b> — sare pe o disonanță pe timp tare, apoi rezolvă prin mers treptat. „Suspinul”.</li>\n<li><b>Anticipație (A)</b> — sosește devreme: nota acordului următor sună chiar înaintea lui.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>În Für Elise</h4>\n<p>Începutul <b>Mi–Re♯–Mi</b> e o broderie inferioară: Re♯ nu e în armonie, doar îl ornează pe Mi. Caută etichetele de note străine în modul de analiză.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">Broderia Mi–Re♯–Mi</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Vezi în Piese: Für Elise →</button></div>\n<p class=\"learn-note\">Ca să analizezi o notă din melodie: e în acord? Dacă nu, uită-te la notele vecine — cum s-a ajuns la ea (prin treaptă sau prin salt) și unde merge mai departe?</p>"
    },
    "es": {
      "t": "Notas extrañas a la armonía",
      "b": "\n<p>Las melodías no utilizan únicamente las notas del acorde. Las notas que chocan con la armonía durante un instante (las <b>notas extrañas a la armonía</b>) generan movimiento y expresividad. Se clasifican según cómo se llega a ellas y cómo se resuelven:</p>\n<ul>\n<li><b>Nota de paso (P)</b>: llena el espacio entre dos notas del acorde por grados conjuntos, en una misma dirección.</li>\n<li><b>Bordadura o floreo (N)</b>: da un paso fuera de la nota del acorde y regresa inmediatamente a la misma nota.</li>\n<li><b>Retardo o suspensión (S)</b>: una nota del acorde previo se mantiene sobre el siguiente acorde generando tensión, y luego resuelve descendentemente por grado: el clásico 4–3.</li>\n<li><b>Apoyatura (App)</b>: alcanza una disonancia mediante un salto sobre un pulso fuerte y luego resuelve por grado conjunto: el «suspiro» expresivo.</li>\n<li><b>Anticipación (A)</b>: llega antes de tiempo: la nota del siguiente acorde suena una fracción antes del cambio armónico.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>En Para Elisa (Für Elise)</h4>\n<p>El inicio <b>E–D♯–E (Mi–Re♯–Mi)</b> es una figura de bordadura inferior: Re♯ no pertenece a la armonía básica, simplemente adorna a Mi. Busca las etiquetas P y N en la vista de análisis.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">Bordadura E–D♯–E</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Verlo en Piezas: Para Elisa →</button></div>\n<p class=\"learn-note\">Para analizar una nota melódica: ¿forma parte del acorde? Si no es así, examina su entorno: ¿cómo llegó (por paso o por salto) y hacia dónde resuelve?</p>"
    },
    "fr": {
      "t": "Notes étrangères",
      "b": "\n<p>Les mélodies n’utilisent pas uniquement les notes des accords. Des notes qui créent une friction passagère avec l’harmonie — les <b>notes étrangères</b> — apportent mouvement et expressivité. On les classe selon leur approche et leur résolution :</p>\n<ul>\n<li><b>Note de passage (P)</b> — comble par mouvement conjoint l’intervalle entre deux notes réelles, dans la même direction.</li>\n<li><b>Broderie (N)</b> — s’éloigne d’un degré de la note réelle puis y revient aussitôt.</li>\n<li><b>Retard (S)</b> — une note de l’accord précédent est prolongée (liée) sur l’accord suivant créant une dissonance, puis résout en descendant par degré : le classique 4–3.</li>\n<li><b>Appoggiature (App)</b> — aborde une dissonance expressive par un saut sur un temps fort, puis résout par degré conjoint en sens inverse : le « soupir » musical.</li>\n<li><b>Anticipation (A)</b> — arrive avant l’heure : la note de l’accord suivant se fait entendre une fraction de temps avant son apparition.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>Dans la Lettre à Élise</h4>\n<p>Le motif d’ouverture <b>mi–ré♯–mi</b> est une broderie inférieure : ré♯ n’appartient pas à l’accord de base, il vient seulement orner mi. Repérez les annotations P et N dans la vue d’analyse.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">Broderie mi–ré♯–mi</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Voir dans Morceaux : Lettre à Élise →</button></div>\n<p class=\"learn-note\">Pour analyser une note mélodique : appartient-elle à l’accord ? Si non, observez son contexte — comment est-elle apparue (par degré ou par saut) et vers où résout-elle ?</p>"
    },
    "de": {
      "t": "Akkordfremde Töne",
      "b": "\n<p>Melodien bestehen nicht nur aus Akkordtönen. Töne, die sich kurzzeitig mit der Harmonie reiben – <b>akkordfremde Töne</b> — schaffen Bewegung und lebendigen Ausdruck. Sie werden danach benannt, wie sie erreicht und verlassen werden:</p>\n<ul>\n<li><b>Durchgangston (P)</b> — füllt die Lücke zwischen zwei Akkordtönen stufenweise in einer Richtung.</li>\n<li><b>Wechselnote (N)</b> — weicht stufenweise von einem Akkordton ab und kehrt zum selben Ton zurück.</li>\n<li><b>Vorhalt (S)</b> — ein Akkordton wird in den nächsten Akkord hinübergebunden, reibt sich dort und löst sich stufenweise nach unten auf: der klassische 4–3-Vorhalt.</li>\n<li><b>Appoggiatura (App)</b> — springt auf einen betonten Taktteil in eine Dissonanz und löst sich stufenweise auf. Der klassische „Seufzer“.</li>\n<li><b>Antizipation (A)</b> — trifft vorzeitig ein: Der Ton des nächsten Akkords erklingt bereits kurz vor dem eigentlichen Akkordwechsel.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>In Für Elise</h4>\n<p>Die berühmte Eröffnung <b>E–Dis–E</b> ist eine untere Wechselfigur: Das Dis gehört nicht zur Harmonie, es umspielt lediglich das E. Achte in der Analyse-Ansicht auf die Markierungen P und N.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">E–Dis–E Wechselnote</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Ansehen in „Stücke“: Für Elise →</button></div>\n<p class=\"learn-note\">So analysierst du eine Melodienote: Liegt sie im Akkord? Wenn nicht, prüfe ihre Nachbarn – wie wurde sie erreicht (Schritt oder Sprung) und wohin löst sie sich auf?</p>"
    },
    "it": {
      "t": "Note estranee all'accordo",
      "b": "\n<p>Le melodie non usano solo le note dell'accordo. Note che contrastano per un momento con l'armonia —  <b>note estranee all'accordo</b>  — creano movimento ed espressività. Si classificano in base a come vengono raggiunte e lasciate:</p>\n<ul>\n<li><b>Nota di passaggio (P)</b>  — colma per grado congiunto la distanza tra due note reali dell'accordo, muovendosi in un'unica direzione.</li>\n<li><b>Nota di volta (N)</b>  — si muove di un passo sopra o sotto una nota reale e torna subito alla stessa nota.</li>\n<li><b>Ritardo (S)</b>  — una nota reale viene prolungata (legata) nell'accordo successivo, crea dissonanza e risolve scendendo di grado: il classico 4–3.</li>\n<li><b>Appoggiatura (App)</b>  — salta su una dissonanza in battere, poi risolve per grado congiunto. Il «sospiro».</li>\n<li><b>Anticipazione (A)</b>  — arriva in anticipo: la nota dell'accordo successivo risuona un istante prima del cambio armonico.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>In Per Elisa</h4>\n<p>L'inizio  <b>E–D♯–E</b>  è una figura di volta inferiore: D♯ non appartiene all'armonia, semplicemente decora E. Cerca le etichette P e N nella vista di analisi.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">Volta E–D♯–E</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Guarda in Brani: Per Elisa →</button></div>\n<p class=\"learn-note\">Per analizzare una nota melodica: appartiene all'accordo? Se no, osserva i suoi vicini — come ci è arrivata (passo o salto) e dove risolve?</p>"
    },
    "pt-BR": {
      "t": "Notas estranhas à harmonia",
      "b": "\n<p>As melodias não usam apenas as notas dos acordes. Notas que entram em conflito momentâneo com a harmonia (as <b>notas estranhas à harmonia</b>) criam movimento e expressividade. Elas são classificadas por como são alcançadas e resolvidas:</p>\n<ul>\n<li><b>Nota de passagem (P)</b>: preenche o espaço entre duas notas do acorde por graus conjuntos na mesma direção.</li>\n<li><b>Bordadura (N)</b>: afasta-se um grau da nota do acorde e volta imediatamente à mesma nota.</li>\n<li><b>Suspensão (S)</b>: uma nota do acorde anterior é mantida sobre o novo acorde criando tensão, e resolve descendo um grau: o clássico 4–3.</li>\n<li><b>Apojatura (App)</b>: atinge uma dissonância por salto num tempo forte e resolve por grau conjunto: o «suspiro» expressivo.</li>\n<li><b>Antecipação (A)</b>: chega antes da hora: a nota do acorde seguinte soa uma fração antes da mudança harmônica.</li>\n</ul>\n<div data-staff=\"nct1\"></div>\n<h4>Em Para Elisa (Für Elise)</h4>\n<p>O início <b>E–D♯–E (Mi–Ré♯–Mi)</b> é uma bordadura inferior: o Ré♯ não pertence à harmonia básica, apenas enfeita o Mi. Procure pelos rótulos P e N na visualização de análise.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"run:76.75.76.75.76\">Bordadura E–D♯–E</button><button type=\"button\" class=\"btn ghost sm\" data-an=\"elise\">Ver em Peças: Para Elisa →</button></div>\n<p class=\"learn-note\">Para analisar uma nota melódica: ela faz parte do acorde? Se não fizer, observe o contexto: como ela chegou (por passo ou por salto) e para onde resolveu?</p>"
    }
  },
  {
    "id": "secdom",
    "icon": "↗",
    "en": {
      "t": "Secondary dominants, modulation & voice leading",
      "b": "\n<p>Any major or minor chord in a key can get its <b>own dominant</b>. In C major, the V of G is D major (D–F♯–A): we write it <b>V/V</b>, “five of five”. The borrowed F♯ acts as a temporary leading tone pulling to G — a moment of colour without leaving the key.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulation</h4>\n<p>When the new tonic sticks — confirmed by a cadence in the new key — you’ve <b>modulated</b>. The smoothest route is through a <b>pivot chord</b> that belongs to both keys: Am is vi in C and ii in G, so C – Am – D7 – G slides into G major. Most classical pieces modulate to the dominant (major) or the relative major (minor) and come home at the end.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">C → G via pivot Am</button></div>\n<h4>Voice leading</h4>\n<p>Think of each chord as 3–4 singers. Good voice leading moves each singer as little as possible:</p>\n<ul>\n<li>Keep <b>common tones</b> in the same voice; move the others by step.</li>\n<li>Resolve tendency tones: the leading tone (7) goes <b>up</b> to 1; the 7th of a chord goes <b>down</b> by step.</li>\n<li>Avoid <b>parallel 5ths and octaves</b> between two voices — they make the voices merge into one.</li>\n<li>The bass may leap; the upper voices prefer steps.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Smooth: I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">Jumpy: same chords, all root position</button></div>\n<p class=\"learn-note\">On the piano, voice leading is also a technique tip: inversions keep your hand in one place. Compare the two demos above — same chords, very different effort.</p>"
    },
    "ro": {
      "t": "Dominante secundare, modulație și conducerea vocilor",
      "b": "\n<p>Orice acord major sau minor dintr-o tonalitate poate avea <b>propria dominantă</b>. În Do major, dominanta lui Sol e Re major (Re–Fa♯–La): scriem <b>V/V</b>, „dominanta dominantei”. Fa♯ împrumutat funcționează ca sensibilă temporară care tinde spre Sol — un moment de culoare fără să părăsești tonalitatea.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulația</h4>\n<p>Când noua tonică se instalează — confirmată de o cadență în noua tonalitate — ai <b>modulat</b>. Drumul cel mai lin trece printr-un <b>acord-pivot</b> comun ambelor tonalități: Lam e vi în Do și ii în Sol, deci Do – Lam – Re7 – Sol alunecă în Sol major. Majoritatea pieselor clasice în major modulează la dominantă, iar cele în minor la relativa majoră, și revin acasă la final.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">Do → Sol prin pivotul Lam</button></div>\n<h4>Conducerea vocilor</h4>\n<p>Gândește-te la fiecare acord ca la 3–4 cântăreți. O conducere bună a vocilor mișcă fiecare voce cât mai puțin:</p>\n<ul>\n<li>Păstrează <b>notele comune</b> în aceeași voce; mută-le pe celelalte prin mers treptat.</li>\n<li>Rezolvă notele cu tendință de rezolvare: sensibila (7) urcă la 1; septima acordului coboară cu o treaptă.</li>\n<li>Evită <b>cvintele și octavele paralele</b> între două voci — fac vocile să se contopească.</li>\n<li>Basul poate sări; vocile de sus preferă treptele.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Lin: I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">Cu salturi: aceleași acorduri, toate în poziție fundamentală</button></div>\n<p class=\"learn-note\">La pian, conducerea vocilor e și un sfat de tehnică: răsturnările îți țin mâna pe loc. Compară cele două demonstrații — aceleași acorduri, efort foarte diferit.</p>"
    },
    "es": {
      "t": "Dominantes secundarias, modulación y conducción de voces",
      "b": "\n<p>Cualquier acorde mayor o menor de una tonalidad puede recibir su <b>propia dominante</b>. En Do mayor, el acorde V de Sol es Re mayor (D–F♯–A): lo escribimos como <b>V/V</b>, «cinco de cinco». El Fa♯ prestado actúa como una sensible temporal que atrae hacia Sol: una pincelada de color sin abandonar la tonalidad.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulación</h4>\n<p>Cuando el nuevo centro tonal se asienta (confirmado por una cadencia en la nueva tonalidad), has <b>modulado</b>. La vía más natural es a través de un <b>acorde pivote</b> que pertenece a ambas tonalidades: Am es vi en Do y ii en Sol, por lo que C – Am – D7 – G transita con perfecta fluidez hacia Sol mayor. La mayoría de piezas clásicas modulan a la dominante (en modo mayor) o a la relativa mayor (en modo menor) y regresan al final.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">C → G mediante el pivote Am</button></div>\n<h4>Conducción de voces</h4>\n<p>Imagina cada acorde como un grupo de 3–4 cantantes. Una buena conducción de voces mueve a cada cantante lo menos posible:</p>\n<ul>\n<li>Mantén las <b>notas comunes</b> en la misma voz; mueve las demás por grados conjuntos.</li>\n<li>Resuelve las notas con tendencia: la sensible (7) asciende <b>a la tónica</b> (1); la 7.ª de un acorde desciende <b>por grado conjunto</b>.</li>\n<li>Evita las <b>quintas y octavas paralelas</b> consecutivas entre dos voces: hacen que las voces se fundan perdiendo su independencia.</li>\n<li>El bajo puede dar saltos; las voces superiores prefieren pasos conjuntos.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Fluido: I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">Brusco: mismos acordes, todos en estado fundamental</button></div>\n<p class=\"learn-note\">En el piano, la conducción de voces es también un valioso consejo técnico: las inversiones mantienen la mano en una posición estable. Compara los dos ejemplos anteriores: mismos acordes, pero con un esfuerzo motriz muy diferente.</p>"
    },
    "fr": {
      "t": "Dominantes secondaires, modulation et conduite des voix",
      "b": "\n<p>N’importe quel accord majeur ou mineur d’une tonalité peut recevoir sa <b>propre dominante</b>. En do majeur, le V de sol est ré majeur (D–F♯–A) : on l’écrit <b>V/V</b>, « cinq de cinq ». Le fa♯ emprunté agit comme une sensible transitoire menant vers sol — une touche de couleur sans quitter la tonalité.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulation</h4>\n<p>Lorsque la nouvelle tonique s’installe durablement — confirmée par une cadence — vous avez <b>modulé</b>. La transition la plus fluide passe par un <b>accord pivot</b> commun aux deux tonalités : Am est vi en do et ii en sol, si bien que C – Am – D7 – G glisse naturellement vers sol majeur. La plupart des œuvres classiques modulent vers la dominante (en mode majeur) ou vers la relative majeure (en mode mineur) avant de revenir au port d’attache.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">Do → Sol par le pivot Am</button></div>\n<h4>Conduite des voix</h4>\n<p>Considérez chaque accord comme un chœur de 3 à 4 chanteurs. Une bonne conduite des voix déplace chaque voix le moins possible :</p>\n<ul>\n<li>Gardez les <b>notes communes</b> dans la même voix ; déplacez les autres par mouvements conjoints.</li>\n<li>Résolvez les notes à attraction forte : la sensible (7) monte <b>vers la tonique</b> (1) ; la 7e d’un accord <b>descend</b> par degré conjoint.</li>\n<li>Évitez les <b>quintes et octaves parallèles</b> consécutives entre deux voix — elles font perdre aux voix leur indépendance.</li>\n<li>La basse peut faire des sauts ; les voix supérieures préfèrent les petits pas.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Fluide : I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">Haché : mêmes accords, tous à l’état fondamental</button></div>\n<p class=\"learn-note\">Au piano, la conduite des voix est aussi un conseil technique capital : les renversements maintiennent votre main au même endroit. Comparez les deux démonstrations ci-dessus : mêmes accords, mais un confort de jeu sans comparaison.</p>"
    },
    "de": {
      "t": "Zwischendominanten, Modulation & Stimmführung",
      "b": "\n<p>Jeder Dur- oder Moll-Akkord einer Tonart kann seine <b>eigene Dominante</b> erhalten. In C-Dur ist die Dominante V von G der D-Dur-Akkord (D–Fis–A): Wir schreiben ihn als <b>V/V</b>, „Fünf von Fünf“. Das geliehene Fis fungiert als vorübergehender Leitton, der nach G strebt – ein Moment frischer Klangfarbe, ohne die Tonart ganz zu verlassen.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulation</h4>\n<p>Wenn die neue Tonika dauerhaft Fuß fasst – bestätigt durch eine Kadenz in der neuen Tonart –, hast du <b>moduliert</b>. Der geschmeidigste Weg führt über einen <b>Pivotakkord (Umdeutungsakkord)</b>, der beiden Tonarten angehört: Am ist vi in C-Dur und ii in G-Dur, sodass C – Am – D7 – G nahtlos nach G-Dur gleitet. Die meisten klassischen Stücke modulieren zur Dominante (Dur) oder Parallele (Moll) und kehren am Ende zurück.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">C → G über den Pivotakkord Am</button></div>\n<h4>Stimmführung</h4>\n<p>Stelle dir jeden Akkord als Gruppe von 3–4 Sängern vor. Gute Stimmführung bewegt jeden Sänger so sparsam wie möglich:</p>\n<ul>\n<li>Behalte <b>gemeinsame Töne</b> in derselben Stimme; bewege die übrigen stufenweise.</li>\n<li>Löse Strebetöne auf: Der Leitton (7) strebt <b>nach oben</b> zur 1; die Septime eines Akkords strebt <b>nach unten</b> im Schritt.</li>\n<li>Vermeide <b>parallele Quinten und Oktaven</b> zwischen zwei Stimmen – sie lassen die Stimmen zu einer verschmelzen.</li>\n<li>Der Bass darf springen; die oberen Stimmen bevorzugen Schritte.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Geschmeidig: I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">Sprunghaft: dieselben Akkorde, alle in Grundstellung</button></div>\n<p class=\"learn-note\">Auf dem Klavier ist Stimmführung zugleich ein Spieltechnik-Tipp: Umkehrungen lassen die Hand ruhig an einem Ort verweilen. Vergleiche die beiden Demos oben – dieselben Akkorde, völlig anderer Kraftaufwand.</p>"
    },
    "it": {
      "t": "Dominanti secondarie, modulazione e condotta delle voci",
      "b": "\n<p>Qualsiasi accordo maggiore o minore di una tonalità può ricevere la  <b>propria dominante</b>. In Do maggiore, la dominante di Sol è Re maggiore (D–F♯–A): la scriviamo  <b>V/V</b>, «cinque del cinque». Il Fa♯ preso in prestito funge da sensibile temporanea attirata verso Sol — un tocco di colore senza uscire dalla tonalità.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulazione</h4>\n<p>Quando la nuova tonica si stabilizza — confermata da una cadenza nella nuova tonalità — hai  <b>modulato</b>. La strada più fluida passa attraverso un  <b>accordo perno (pivot)</b>  che appartiene a entrambe le tonalità: Am è vi in Do e ii in Sol, quindi C – Am – D7 – G scivola naturalmente in Sol maggiore. La maggior parte dei brani classici modula alla dominante (maggiore) o alla relativa maggiore (minore) e torna alla tonica iniziale alla fine.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">Do → Sol via perno Am</button></div>\n<h4>Condotta delle voci</h4>\n<p>Pensa a ogni accordo come a 3–4 cantanti. Una buona condotta delle voci muove ciascun cantante il meno possibile:</p>\n<ul>\n<li>Tieni le  <b>note comuni</b>  nella stessa voce; muovi le altre per gradi congiunti.</li>\n<li>Risolvi le note di tendenza: la sensibile (7) sale  <b>in alto</b>  a 1; la settima dell'accordo scende  <b>in basso</b>  per grado congiunto.</li>\n<li>Evita  <b>quinte e ottave parallele</b>  tra due voci — fanno fondere le parti indipendenti in una sola.</li>\n<li>Il basso può saltare; le voci superiori preferiscono muoversi per gradi congiunti.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Fluido: I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">A salti: stessi accordi, tutti allo stato fondamentale</button></div>\n<p class=\"learn-note\">Al pianoforte, la condotta delle voci è anche una questione tecnica: i rivolti mantengono la mano ferma nella stessa posizione. Confronta i due esempi sopra — stessi accordi, sforzo completamente diverso.</p>"
    },
    "pt-BR": {
      "t": "Dominantes secundárias, modulação e condução de vozes",
      "b": "\n<p>Qualquer acorde maior ou menor de uma tonalidade pode receber sua <b>própria dominante</b>. Em Dó maior, o acorde V de Sol é Ré maior (D–F♯–A): escrevemos como <b>V/V</b>, «cinco do cinco». O Fá♯ emprestado atua como uma sensível passageira que puxa em direção a Sol: uma pincelada de cor sem sair da tonalidade.</p>\n<div data-staff=\"sd1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|50.66.69.72|43.62.67.71|48.64.67.72\">I – V/V – V – I</button><button class=\"demo\" data-demo=\"vc:48.64.67.72|52.64.68.71|45.64.69.72|41.65.69.72\">I – V/vi – vi – IV</button></div>\n<h4>Modulação</h4>\n<p>Quando o novo centro tonal se estabelece (confirmado por uma cadência na nova tonalidade), ocorreu uma <b>modulação</b>. A forma mais natural é através de um <b>acorde pivô</b> que pertence a ambas as tonalidades: Am é vi em Dó e ii em Sol, de modo que C – Am – D7 – G conduz perfeitamente até Sol maior. A maioria das peças clássicas modula para a dominante (em tom maior) ou para a relativa maior (em tom menor) e retorna no final.</p>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.64.67.72|45.64.69.72|50.66.69.72|43.62.67.71|38.66.69.72|43.62.67.71\">C → G através do pivô Am</button></div>\n<h4>Condução de vozes</h4>\n<p>Pense em cada acorde como um coro de 3 a 4 cantores. Uma boa condução de vozes move cada cantor o mínimo possível:</p>\n<ul>\n<li>Mantenha as <b>notas comuns</b> na mesma voz; mova as outras por graus conjuntos.</li>\n<li>Resolva as notas de tendência: a sensível (7) <b>sobe</b> para a tônica (1); a 7ª do acorde <b>desce</b> por grau conjunto.</li>\n<li>Evite <b>quintas e oitavas paralelas</b> consecutivas entre duas vozes: elas fazem as vozes se fundirem, perdendo independência.</li>\n<li>O baixo pode dar saltos; as vozes superiores preferem movimentos por graus conjuntos.</li>\n</ul>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"vc:48.60.64.67|41.60.65.69|43.59.62.67|48.60.64.67\">Fluido: I–IV–V–I</button><button class=\"demo\" data-demo=\"vc:48.60.64.67|53.65.69.72|55.67.71.74|48.60.64.67\">Saltitante: mesmos acordes, todos em posição fundamental</button></div>\n<p class=\"learn-note\">No piano, a condução de vozes também é uma dica técnica valiosa: inversões mantêm sua mão numa posição estável. Compare os dois exemplos acima: mesmos acordes, esforço muscular bem diferente.</p>"
    }
  },
  {
    "id": "form",
    "icon": "▦",
    "en": {
      "t": "Form: motifs, phrases & sections",
      "b": "\n<p>Music is built like language: small ideas combine into sentences, sentences into paragraphs.</p>\n<ul>\n<li><b>Motif</b> — the smallest recognisable idea, a few notes (Beethoven’s Fifth: short-short-short-long). It returns, transposed and varied.</li>\n<li><b>Phrase</b> — a musical sentence, usually 4 bars, ending in a cadence.</li>\n<li><b>Period</b> — two phrases as question and answer: the <b>antecedent</b> ends open (half cadence), the <b>consequent</b> starts the same way and ends closed (authentic cadence).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Larger forms</h4>\n<p>Label sections with letters; a repeated section keeps its letter, a varied one gets a prime (A′).</p>\n<ul>\n<li><b>Binary (AB)</b> — two halves, each often repeated. Typical of Baroque dances like the Minuet in G.</li>\n<li><b>Ternary (ABA)</b> — statement, contrast, return. Minuet + Trio + Minuet; many songs and nocturnes.</li>\n<li><b>Rondo (ABACA…)</b> — a refrain that keeps coming back between episodes; Für Elise is a small rondo (A B A C A).</li>\n<li><b>Verse–chorus</b> — pop’s version of the same idea, often with an intro, bridge and outro.</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">See it in Pieces: Minuet in G →</button></div>\n<p class=\"learn-note\">When learning a piece, mark its sections first. Knowing that bars 9–16 are just A again can halve your practice time.</p>"
    },
    "ro": {
      "t": "Forma: motive, fraze și secțiuni",
      "b": "\n<p>Muzica se construiește ca limbajul: ideile mici formează propoziții, propozițiile formează paragrafe.</p>\n<ul>\n<li><b>Motivul</b> — cea mai mică idee recognoscibilă, câteva note (Simfonia a 5-a de Beethoven: scurt-scurt-scurt-lung). Revine transpus și variat.</li>\n<li><b>Fraza</b> — o propoziție muzicală, de obicei 4 măsuri, încheiată cu o cadență.</li>\n<li><b>Perioada</b> — două fraze ca întrebare și răspuns: <b>antecedentul</b> rămâne deschis (semicadență), <b>consecventul</b> începe la fel și se încheie concluziv (cadență autentică).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Forme mai mari</h4>\n<p>Notează secțiunile cu litere; o secțiune repetată își păstrează litera, una variată primește un apostrof (A′).</p>\n<ul>\n<li><b>Bipartită (AB)</b> — două jumătăți, adesea repetate. Tipică dansurilor baroce, ca Menuetul în Sol.</li>\n<li><b>Tripartită (ABA)</b> — expunere, contrast, revenire. Menuet + Trio + Menuet; multe cântece și nocturne.</li>\n<li><b>Rondo (ABACA…)</b> — un refren care revine între episoade; Für Elise e un mic rondo (A B A C A).</li>\n<li><b>Strofă–refren</b> — versiunea pop a aceleiași idei, adesea cu intro, punte și final.</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Vezi în Piese: Menuet în Sol →</button></div>\n<p class=\"learn-note\">Când înveți o piesă, marchează mai întâi secțiunile. Dacă știi că măsurile 9–16 repetă doar secțiunea A, îți poți înjumătăți timpul de studiu.</p>"
    },
    "es": {
      "t": "Forma: motivos, frases y secciones",
      "b": "\n<p>La música se organiza de forma similar al lenguaje: pequeñas ideas se combinan en frases, y las frases en párrafos completos.</p>\n<ul>\n<li><b>Motivo</b>: la idea reconocible más pequeña, apenas unas pocas notas (como el inicio de la Quinta de Beethoven: corto-corto-corto-largo). Regresa, se transporta y evoluciona.</li>\n<li><b>Frase</b>: una oración musical con sentido completo, habitualmente de 4 compases, que culmina en una cadencia.</li>\n<li><b>Período</b>: dos frases que dialogan como pregunta y respuesta: el <b>antecedente</b> termina abierto (semicadencia); el <b>consecuente</b> comienza de forma similar y concluye cerrado (cadencia auténtica).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Estructuras formales mayores</h4>\n<p>Identifica las secciones con letras; una sección repetida conserva su letra y una con variaciones recibe una prima (A′).</p>\n<ul>\n<li><b>Forma binaria (AB)</b>: dos mitades, frecuentemente repetidas. Típica de danzas barrocas como el Minueto en Sol.</li>\n<li><b>Forma ternaria (ABA)</b>: exposición, contraste y retorno. Minueto + Trío + Minueto; incontables canciones y nocturnos.</li>\n<li><b>Rondó (ABACA…)</b>: un estribillo principal que regresa entre diferentes episodios; Para Elisa es un pequeño rondó (A B A C A).</li>\n<li><b>Estrofa–estribillo</b>: la versión moderna del pop para esta misma idea, a menudo complementada con introducción, puente y outro.</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Verlo en Piezas: Minueto en Sol →</button></div>\n<p class=\"learn-note\">Al estudiar una pieza, delimita primero sus secciones. Saber que los compases 9–16 son simplemente A de nuevo puede reducir tu tiempo de estudio a la mitad.</p>"
    },
    "fr": {
      "t": "Forme : motifs, phrases et sections",
      "b": "\n<p>La musique est bâtie comme un discours : de petites cellules s’assemblent en phrases, et les phrases en paragraphes structurés.</p>\n<ul>\n<li><b>Motif</b> — la plus petite idée identifiable, quelques notes (la 5e de Beethoven : court-court-court-long). Il revient, transposé et varié au fil du morceau.</li>\n<li><b>Phrase</b> — un énoncé musical complet, généralement de 4 mesures, aboutissant à une cadence.</li>\n<li><b>Période</b> — deux phrases dialoguant comme question et réponse : l’<b>antécédent</b> se termine sur une cadence suspensive (demi-cadence), le <b>conséquent</b> reprend de façon similaire et se conclut par une cadence conclusive (parfaite).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Formes plus étendues</h4>\n<p>Désignez chaque section par une lettre ; une section répétée garde sa lettre, une section variée reçoit un prime (A′).</p>\n<ul>\n<li><b>Forme binaire (AB)</b> — deux moitiés contrastantes ou complémentaires, souvent répétées. Typique des danses baroques comme le Menuet en sol.</li>\n<li><b>Forme ternaire (ABA)</b> — exposition, contraste, réexposition. Menuet + Trio + Menuet ; la structure de nombreuses chansons et nocturnes.</li>\n<li><b>Rondo (ABACA…)</b> — un refrain qui revient régulièrement entre des couplets contrastés ; la Lettre à Élise est un petit rondo (A B A C A).</li>\n<li><b>Couplet–refrain</b> — la version pop de cette même alternance, enrichie d’une intro, d’un pont et d’une outro.</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Voir dans Morceaux : Menuet en sol →</button></div>\n<p class=\"learn-note\">Avant d’étudier une pièce, repérez d’abord ses grandes sections. Savoir que les mesures 9 à 16 ne sont que la reprise de A peut diviser votre temps de travail par deux.</p>"
    },
    "de": {
      "t": "Formlehre: Motive, Phrasen & Abschnitte",
      "b": "\n<p>Musik ist aufgebaut wie Sprache: Kleine Gedanken verbinden sich zu Sätzen, Sätze zu Absätzen.</p>\n<ul>\n<li><b>Motiv</b> — der kleinste wiedererkennbare Gedanke aus wenigen Noten (Beethovens Fünfte: kurz-kurz-kurz-lang). Es kehrt wieder, transponiert und variiert.</li>\n<li><b>Phrase</b> — ein musikalischer Satz von meist 4 Takten, der in einer Kadenz endet.</li>\n<li><b>Periode</b> — zwei Phrasen als Frage und Antwort: Der <b>Vordersatz</b> endet offen (Halbschluss), der <b>Nachsatz</b> beginnt auf dieselbe Weise und schließt vollgültig ab (Ganzschluss).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Größere Formen</h4>\n<p>Kennzeichne Formteile mit Buchstaben; ein wiederholter Teil behält seinen Buchstaben, ein variierter erhält einen Strich (A′).</p>\n<ul>\n<li><b>Zweiteilig (AB)</b> — zwei Hälften, oft je wiederholt. Typisch für barocke Tänze wie das Menuett in G.</li>\n<li><b>Dreiteilig (ABA)</b> — Thema, Kontrast, Rückkehr. Menuett + Trio + Menuett; viele Lieder und Nocturnes.</li>\n<li><b>Rondo (ABACA …)</b> — ein Refrain, der zwischen wechselnden Episoden stets wiederkehrt; Für Elise ist ein kleines Rondo (A B A C A).</li>\n<li><b>Strophe–Refrain (Verse–Chorus)</b> — die Pop-Variante desselben Grundgedankens, oft ergänzt um Intro, Bridge und Outro.</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Ansehen in „Stücke“: Menuett in G →</button></div>\n<p class=\"learn-note\">Wenn du ein neues Stück einstudierst, markiere zuerst seine Formteile. Zu wissen, dass die Takte 9–16 nur wieder A sind, kann deine Übezeit halbieren.</p>"
    },
    "it": {
      "t": "Forma musicale: motivi, frasi e sezioni",
      "b": "\n<p>La musica è costruita come il linguaggio: piccole idee si combinano in frasi, le frasi in periodi e paragrafi.</p>\n<ul>\n<li><b>Motivo</b>  — la più piccola cellula riconoscibile, poche note (la Quinta di Beethoven: breve-breve-breve-lunga). Ritorna trasposta e variata.</li>\n<li><b>Frase</b>  — un'unità di senso compiuta, di solito di circa 4 battute, che si conclude con una cadenza.</li>\n<li><b>Periodo</b>  — due frasi in rapporto di domanda e risposta: l' <b>antecedente (proposta)</b>  termina aperta (semicadenza), il  <b>conseguente (risposta)</b>  inizia in modo simile e termina chiusa (cadenza perfetta).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Forme più ampie</h4>\n<p>Indica le sezioni con le lettere; una sezione ripetuta mantiene la sua lettera, una variata riceve un apice (A′).</p>\n<ul>\n<li><b>Forma binaria (AB)</b>  — due metà, ciascuna spesso con ritornello. Tipica delle danze barocche come il Minuetto in Sol.</li>\n<li><b>Forma ternaria (ABA)</b>  — esposizione, contrasto, ritorno. Minuetto + Trio + Minuetto; comune in canti e notturni.</li>\n<li><b>Rondò (ABACA…)</b>  — un ritornello che ritorna ciclicamente tra episodi contrastanti; Per Elisa è un piccolo rondò (A B A C A).</li>\n<li><b>Strofa–ritornello</b>  — la versione pop della stessa idea, spesso arricchita da introduzione, ponte (bridge) e finale (outro).</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Guarda in Brani: Minuetto in Sol →</button></div>\n<p class=\"learn-note\">Quando studi un brano, individua prima le sezioni. Sapere che le battute 9–16 sono semplicemente la riproposizione di A può dimezzare il tuo tempo di studio.</p>"
    },
    "pt-BR": {
      "t": "Forma: motivos, frases e seções",
      "b": "\n<p>A música se organiza de forma semelhante à linguagem: pequenas ideias se combinam em frases, e frases formam parágrafos inteiros.</p>\n<ul>\n<li><b>Motivo</b>: a menor ideia reconhecível, apenas algumas notas (como o início da Quinta de Beethoven: curto-curto-curto-longo). Ele retorna, é transposto e se desenvolve.</li>\n<li><b>Frase</b>: uma oração musical com sentido completo, habitualmente de 4 compassos, terminando numa cadência.</li>\n<li><b>Período</b>: duas frases em diálogo de pergunta e resposta: o <b>antecedente</b> termina aberto (meia cadência); o <b>consequente</b> começa de forma parecida e termina fechado (cadência autêntica).</li>\n</ul>\n<div data-staff=\"form1\"></div>\n<h4>Estruturas formais maiores</h4>\n<p>Identificamos seções com letras; uma seção repetida mantém a letra e uma com variações recebe uma linha (A′).</p>\n<ul>\n<li><b>Forma binária (AB)</b>: duas metades, frequentemente repetidas. Típica de danças barrocas como o Minueto em Sol.</li>\n<li><b>Forma ternária (ABA)</b>: exposição, contraste e retorno. Minueto + Trio + Minueto; incontáveis canções e noturnos.</li>\n<li><b>Rondó (ABACA…)</b>: um tema principal que retorna entre diferentes episódios; Para Elisa é um pequeno rondó (A B A C A).</li>\n<li><b>Verso–refrão</b>: a versão moderna da música pop para essa mesma ideia, frequentemente com introdução, ponte e finalização (outro).</li>\n</ul>\n<div class=\"demo-row\"><button type=\"button\" class=\"btn ghost sm\" data-an=\"minuet\">Ver em Peças: Minueto em Sol →</button></div>\n<p class=\"learn-note\">Ao estudar uma peça nova, mapeie suas seções primeiro. Saber que os compassos 9–16 são apenas o tema A novamente pode reduzir seu tempo de estudo pela metade.</p>"
    }
  },
  {
    "id": "accomp",
    "icon": "♫",
    "en": {
      "t": "Accompaniment patterns & lead sheets",
      "b": "\n<p>A <b>lead sheet</b> gives you only the melody and chord symbols (C, Am7, G/B…). Turning it into piano music means choosing a <b>left-hand pattern</b> — the same chords can sound like a waltz, a ballad or a march.</p>\n<ul>\n<li><b>Block chords</b> — the whole chord on the beat; simplest, strongest.</li>\n<li><b>Broken chord / arpeggio</b> — the chord notes one after another; flowing.</li>\n<li><b>Alberti bass</b> — low–high–middle–high (C–G–E–G): the sound of Mozart and Clementi.</li>\n<li><b>Waltz</b> — bass on 1, chord on 2 and 3. <b>Boom-chick</b> — bass on 1 and 3, chord on 2 and 4 (ragtime, stride, country).</li>\n<li><b>Pop ballad</b> — bass + a slowly unfolding chord, with the sustain pedal changed on each chord.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Alberti</button><button class=\"demo\" data-demo=\"acc:waltz\">Waltz</button><button class=\"demo\" data-demo=\"acc:boomchick\">Boom-chick</button><button class=\"demo\" data-demo=\"acc:ballad\">Ballad</button><button class=\"demo\" data-demo=\"acc:arp\">Arpeggio</button></div>\n<h4>From lead sheet to piano</h4>\n<ol>\n<li>Play the chord roots in the left hand while you sing or play the melody.</li>\n<li>Add full chords in the left hand, using inversions to stay close (voice leading!).</li>\n<li>Choose a pattern that suits the style and metre; keep the melody on top in the right hand.</li>\n<li>Read slash chords literally: the note after “/” goes in the bass.</li>\n</ol>\n<p class=\"learn-note\">All these patterns — with any progression and tempo — loop in <a href=\"#\" data-go=\"accompany\">Accompany</a>.</p>"
    },
    "ro": {
      "t": "Tipare de acompaniament și lead sheet-uri",
      "b": "\n<p>Un <b>lead sheet</b> îți dă doar melodia și simbolurile acordurilor (Do, Lam7, Sol/Si…). Ca să devină muzică de pian, alegi un <b>tipar pentru mâna stângă</b> — aceleași acorduri pot suna a vals, a baladă sau a marș.</p>\n<ul>\n<li><b>Acorduri bloc</b> — tot acordul pe timp; cel mai simplu, cel mai puternic.</li>\n<li><b>Acord frânt / arpegiu</b> — notele acordului una după alta; curgător.</li>\n<li><b>Basul Alberti</b> — jos–sus–mijloc–sus (Do–Sol–Mi–Sol): sonoritatea lui Mozart și Clementi.</li>\n<li><b>Vals</b> — bas pe 1, acord pe 2 și 3. <b>Boom-chick</b> — bas pe 1 și 3, acord pe 2 și 4 (ragtime, stride, country).</li>\n<li><b>Baladă pop</b> — bas + un acord care se desfășoară lent, cu pedala schimbată la fiecare acord.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Alberti</button><button class=\"demo\" data-demo=\"acc:waltz\">Vals</button><button class=\"demo\" data-demo=\"acc:boomchick\">Boom-chick</button><button class=\"demo\" data-demo=\"acc:ballad\">Baladă</button><button class=\"demo\" data-demo=\"acc:arp\">Arpegiu</button></div>\n<h4>De la lead sheet la pian</h4>\n<ol>\n<li>Cântă fundamentalele acordurilor cu mâna stângă, iar melodia o cânți cu vocea sau cu mâna dreaptă.</li>\n<li>Adaugă acorduri întregi în stânga, folosind răsturnări ca acordurile să rămână apropiate (conducerea vocilor!).</li>\n<li>Alege un tipar potrivit stilului și măsurii; păstrează melodia sus, la mâna dreaptă.</li>\n<li>Citește ad litteram acordurile cu bas (slash): nota de după „/” merge la bas.</li>\n</ol>\n<p class=\"learn-note\">Toate aceste tipare — cu orice progresie și tempo — rulează în buclă în <a href=\"#\" data-go=\"accompany\">Acompaniază</a>.</p>"
    },
    "es": {
      "t": "Patrones de acompañamiento y lead sheets (partitura guía)",
      "b": "\n<p>Un <b>lead sheet</b> te proporciona únicamente la melodía y los símbolos de cifrado armónico (C, Am7, G/B…). Convertirlo en música de piano significa elegir un <b>patrón para la mano izquierda</b>: los mismos acordes pueden sonar como un vals, una balada o una marcha.</p>\n<ul>\n<li><b>Acordes en bloque</b>: el acorde completo pulsado en el tiempo: directo y contundente.</li>\n<li><b>Acorde quebrado / arpegio</b>: las notas del acorde tocadas una tras otra: fluido y cantante.</li>\n<li><b>Bajo Alberti</b>: grave–agudo–medio–agudo (C–G–E–G): el sonido inconfundible de Mozart y Clementi.</li>\n<li><b>Vals</b>: bajo en el pulso 1, acorde en los pulsos 2 y 3. <b>Pum-cha (Boom-chick)</b>: bajo en 1 y 3, acorde en 2 y 4 (ragtime, stride, country).</li>\n<li><b>Balada pop</b>: bajo más un acorde que se despliega lentamente, con el pedal de resonancia renovado en cada cambio de armonía.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Alberti</button><button class=\"demo\" data-demo=\"acc:waltz\">Vals</button><button class=\"demo\" data-demo=\"acc:boomchick\">Pum-cha</button><button class=\"demo\" data-demo=\"acc:ballad\">Balada</button><button class=\"demo\" data-demo=\"acc:arp\">Arpegio</button></div>\n<h4>Del lead sheet al piano</h4>\n<ol>\n<li>Toca las fundamentales de los acordes con la mano izquierda mientras cantas o tocas la melodía.</li>\n<li>Añade acordes completos en la mano izquierda, usando inversiones para mantener las notas cercanas (¡conducción de voces!).</li>\n<li>Elige un patrón rítmico que encaje con el estilo y el compás; mantén la melodía destacada en la mano derecha.</li>\n<li>Lee los acordes con barra literalmente: la nota tras la barra «/» va en el bajo.</li>\n</ol>\n<p class=\"learn-note\">Todos estos patrones (con cualquier progresión y tempo) se pueden reproducir en bucle en <a href=\"#\" data-go=\"accompany\">Acompañar</a>.</p>"
    },
    "fr": {
      "t": "Motifs d’accompagnement et grilles (lead sheets)",
      "b": "\n<p>Une <b>grille d’accords (lead sheet)</b> ne vous donne que la mélodie et les chiffrages d’accords (C, Am7, G/B…). En faire une interprétation au piano suppose de choisir un <b>motif de main gauche</b> — les mêmes accords peuvent sonner comme une valse, une ballade ou une marche rythmée.</p>\n<ul>\n<li><b>Accords plaqués</b> — l’accord complet frappé sur le temps ; direct et vigoureux.</li>\n<li><b>Accord brisé / arpège</b> — les notes de l’accord égrenées l’une après l’autre ; fluide et chantant.</li>\n<li><b>Basse d’Alberti</b> — grave–aigu–médium–aigu (do–sol–mi–sol) : la signature de Mozart et Clementi.</li>\n<li><b>Valse</b> — basse sur le 1er temps, accord sur les temps 2 et 3. <b>Poum-tcha (stride)</b> — basse sur 1 et 3, accord sur 2 et 4 (ragtime, jazz stride, country).</li>\n<li><b>Ballade pop</b> — basse suivie d’un accord déployé lentement, avec un renouvellement de pédale forte à chaque accord.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Alberti</button><button class=\"demo\" data-demo=\"acc:waltz\">Valse</button><button class=\"demo\" data-demo=\"acc:boomchick\">Poum-tcha</button><button class=\"demo\" data-demo=\"acc:ballad\">Ballade</button><button class=\"demo\" data-demo=\"acc:arp\">Arpège</button></div>\n<h4>De la grille au clavier</h4>\n<ol>\n<li>Jouez les fondamentales à la main gauche pendant que vous chantez ou jouez la mélodie.</li>\n<li>Ajoutez les accords complets à la main gauche, en utilisant les renversements pour limiter les déplacements (conduite des voix !).</li>\n<li>Choisissez un motif rythmique adapté au style et à la mesure ; conservez la mélodie bien en relief à la main droite.</li>\n<li>Lisez les accords sur basse à la lettre : la note après le « / » se joue obligatoirement à la basse.</li>\n</ol>\n<p class=\"learn-note\">Tous ces motifs — avec n’importe quelle progression et tempo — peuvent être bouclés dans <a href=\"#\" data-go=\"accompany\">Accompagner</a>.</p>"
    },
    "de": {
      "t": "Begleitmuster & Lead Sheets",
      "b": "\n<p>Ein <b>Lead Sheet</b> liefert dir nur die Melodielinie und Akkordsymbole (C, Am7, G/H …). Es in Klaviermusik zu verwandeln bedeutet, ein passendes <b>Begleitmuster für die linke Hand</b> zu wählen – dieselben Akkorde können wie ein Walzer, eine Ballade oder ein Marsch klingen.</p>\n<ul>\n<li><b>Blockakkorde</b> — der ganze Akkord erklingt auf den Schlag; schlicht und kraftvoll.</li>\n<li><b>Gebrochener Akkord / Arpeggio</b> — die Akkordnoten nacheinander; fließend.</li>\n<li><b>Alberti-Bass</b> — tief–hoch–mittel–hoch (C–G–E–G): der unverwechselbare Klang von Mozart und Clementi.</li>\n<li><b>Walzer</b> — Bass auf 1, Akkord auf 2 und 3 im 3/4-Takt. <b>Boom-Chick</b> — Bass auf 1 und 3, Akkord auf 2 und 4 (Ragtime, Stride, Country).</li>\n<li><b>Pop-Ballade</b> — Bass plus sanft entfalteter Akkord, mit Pedalwechsel bei jedem Akkord.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Alberti</button><button class=\"demo\" data-demo=\"acc:waltz\">Walzer</button><button class=\"demo\" data-demo=\"acc:boomchick\">Boom-Chick</button><button class=\"demo\" data-demo=\"acc:ballad\">Ballade</button><button class=\"demo\" data-demo=\"acc:arp\">Arpeggio</button></div>\n<h4>Vom Lead Sheet zum Klavierspiel</h4>\n<ol>\n<li>Spiele die Grundtöne im Bass mit links, während du die Melodie singst oder mit rechts spielst.</li>\n<li>Ergänze volle Akkorde mit links, und nutze Umkehrungen für kurze Wege (Stimmführung!).</li>\n<li>Wähle ein Muster, das zu Stil und Taktart passt; halte die Melodie oben in der rechten Hand stets klanglich führend.</li>\n<li>Lies Slash-Akkorde wörtlich: Die Note nach dem „/“ gehört in den Bass.</li>\n</ol>\n<p class=\"learn-note\">All diese Muster – zu beliebigen Akkordfolgen und Tempi – laufen in Endlosschleife in <a href=\"#\" data-go=\"accompany\">Begleiten</a>.</p>"
    },
    "it": {
      "t": "Accompagnamento e lead sheet",
      "b": "\n<p>Un  <b>lead sheet</b>  fornisce soltanto la melodia e le sigle degli accordi (C, Am7, G/B…). Trasformarlo in musica per pianoforte significa scegliere uno  <b>schema per la mano sinistra</b>  — gli stessi accordi possono suonare come un valzer, una ballata o una marcia.</p>\n<ul>\n<li><b>Accordi pieni (block chords)</b>  — l'intero accordo sul battito; il modo più semplice e potente.</li>\n<li><b>Accordo spezzato / arpeggio</b>  — le note dell'accordo suonate una dopo l'altra; fluido e scorrevole.</li>\n<li><b>Basso albertino</b>  — basso–acuto–medio–acuto (C–G–E–G): il suono di Mozart e Clementi.</li>\n<li><b>Valzer</b>  — basso sul battito 1, accordo leggero sui battiti 2 e 3.  <b>Boom-chick</b>  — basso sui battiti 1 e 3, accordo sui battiti 2 e 4 (ragtime, stride, country).</li>\n<li><b>Ballata pop</b>  — basso seguito da un accordo che si apre lentamente, con il pedale cambiato a ogni accordo.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Basso albertino</button><button class=\"demo\" data-demo=\"acc:waltz\">Valzer</button><button class=\"demo\" data-demo=\"acc:boomchick\">Boom-chick</button><button class=\"demo\" data-demo=\"acc:ballad\">Ballata</button><button class=\"demo\" data-demo=\"acc:arp\">Arpeggio</button></div>\n<h4>Dal lead sheet al pianoforte</h4>\n<ol>\n<li>Suona la fondamentale degli accordi con la mano sinistra mentre canti o suoni la melodia.</li>\n<li>Aggiungi accordi completi con la mano sinistra, usando i rivolti per rimanere vicini (condotta delle voci!).</li>\n<li>Scegli uno schema ritmico adatto allo stile e al metro; mantieni la melodia in primo piano con la mano destra.</li>\n<li>Leggi gli accordi slash alla lettera: la nota dopo «/» va sempre posizionata al basso.</li>\n</ol>\n<p class=\"learn-note\">Tutti questi schemi — con qualsiasi progressione e tempo — scorrono in loop in  <a href=\"#\" data-go=\"accompany\">Accompagna</a>.</p>"
    },
    "pt-BR": {
      "t": "Padrões de acompanhamento e lead sheets",
      "b": "\n<p>Uma <b>lead sheet (folha de cifras)</b> fornece apenas a melodia e as cifras dos acordes (C, Am7, G/B…). Transformá-la em música de piano significa escolher um <b>padrão para a mão esquerda</b>: os mesmos acordes podem soar como uma valsa, uma balada ou uma marcha.</p>\n<ul>\n<li><b>Acordes em bloco</b>: o acorde inteiro tocado de uma vez: direto e firme.</li>\n<li><b>Acorde quebrado / arpejo</b>: as notas do acorde tocadas em sequência: fluido e cantábile.</li>\n<li><b>Baixo Alberti</b>: grave–agudo–médio–agudo (C–G–E–G): o som inconfundível de Mozart e Clementi.</li>\n<li><b>Valsa</b>: baixo no tempo 1, acorde nos tempos 2 e 3. <b>Pum-tchá (Boom-chick)</b>: baixo em 1 e 3, acorde em 2 e 4 (ragtime, stride, sertanejo/country).</li>\n<li><b>Balada pop</b>: baixo seguido de acorde arpejado suavemente, com o pedal de sustentação trocado a cada acorde.</li>\n</ul>\n<div data-staff=\"acc1\"></div>\n<div class=\"demo-row\"><button class=\"demo\" data-demo=\"acc:alberti\">Alberti</button><button class=\"demo\" data-demo=\"acc:waltz\">Valsa</button><button class=\"demo\" data-demo=\"acc:boomchick\">Pum-tchá</button><button class=\"demo\" data-demo=\"acc:ballad\">Balada</button><button class=\"demo\" data-demo=\"acc:arp\">Arpejo</button></div>\n<h4>Da lead sheet ao piano</h4>\n<ol>\n<li>Toque as fundamentais dos acordes com a mão esquerda enquanto canta ou toca a melodia.</li>\n<li>Acrescente acordes completos na mão esquerda, usando inversões para manter as notas próximas (condução de vozes!).</li>\n<li>Escolha um padrão rítmico adequado ao estilo e ao compasso; mantenha a melodia destacada na mão direita.</li>\n<li>Leia os acordes com barra ao pé da letra: a nota após a barra «/» vai no baixo.</li>\n</ol>\n<p class=\"learn-note\">Todos esses padrões (em qualquer progressão e andamento) podem ser tocados em loop em <a href=\"#\" data-go=\"accompany\">Acompanhar</a>.</p>"
    }
  }
];

/* Generated from the frozen Step 3 app data. Keep locale data static and synchronously importable. */
export const LEARN_UNITS: LearnUnit[] = [
  {
    "id": "fund",
    "icon": "🎹",
    "en": "Fundamentals",
    "ro": "Fundamente",
    "ls": [
      "keys",
      "how"
    ],
    "rd": [
      "tr"
    ],
    "es": "Fundamentos",
    "fr": "Fondamentaux",
    "de": "Grundlagen",
    "it": "Fondamenti",
    "pt-BR": "Fundamentos"
  },
  {
    "id": "read",
    "icon": "𝄞",
    "en": "Reading",
    "ro": "Citire",
    "ls": [
      "notation",
      "symbols",
      "dyn"
    ],
    "rd": [
      "tr",
      "ba",
      "gr",
      "ac",
      "cc"
    ],
    "es": "Lectura",
    "fr": "Lecture",
    "de": "Notenlesen",
    "it": "Lettura",
    "pt-BR": "Leitura"
  },
  {
    "id": "rhythm",
    "icon": "♩",
    "en": "Rhythm",
    "ro": "Ritm",
    "ls": [
      "rh",
      "rh2"
    ],
    "rd": [
      "rh"
    ],
    "es": "Ritmo",
    "fr": "Rythme",
    "de": "Rhythmus",
    "it": "Ritmo",
    "pt-BR": "Ritmo"
  },
  {
    "id": "ivs",
    "icon": "↕",
    "en": "Intervals",
    "ro": "Intervale",
    "ls": [
      "iv",
      "iv2"
    ],
    "rd": [
      "iv"
    ],
    "es": "Intervalos",
    "fr": "Intervalles",
    "de": "Intervalle",
    "it": "Intervalli",
    "pt-BR": "Intervalos"
  },
  {
    "id": "scales",
    "icon": "🪜",
    "en": "Scales & keys",
    "ro": "Game și tonalități",
    "ls": [
      "sc",
      "minor",
      "cof",
      "modes"
    ],
    "rd": [
      "ks"
    ],
    "es": "Escalas y tonalidades",
    "fr": "Gammes et tonalités",
    "de": "Tonleitern & Tonarten",
    "it": "Scale e tonalità",
    "pt-BR": "Escalas e tonalidades"
  },
  {
    "id": "chords",
    "icon": "🎼",
    "en": "Chords",
    "ro": "Acorduri",
    "ls": [
      "ch",
      "ch7"
    ],
    "rd": [
      "ch"
    ],
    "es": "Acordes",
    "fr": "Accords",
    "de": "Akkorde",
    "it": "Accordi",
    "pt-BR": "Acordes"
  },
  {
    "id": "harmony",
    "icon": "🔗",
    "en": "Harmony",
    "ro": "Armonie",
    "ls": [
      "pr",
      "cad",
      "minorh",
      "nct",
      "secdom"
    ],
    "rd": [
      "sr"
    ],
    "es": "Armonía",
    "fr": "Harmonie",
    "de": "Harmonielehre",
    "it": "Armonia",
    "pt-BR": "Harmonia"
  },
  {
    "id": "form",
    "icon": "🏛",
    "en": "Form & style",
    "ro": "Formă și stil",
    "ls": [
      "form",
      "accomp"
    ],
    "rd": [
      "sr"
    ],
    "es": "Forma y estilo",
    "fr": "Forme et style",
    "de": "Form & Stil",
    "it": "Forma e stile",
    "pt-BR": "Forma e estilo"
  }
];

/* Generated from the frozen Step 3 app data. Keep locale data static and synchronously importable. */
export const LQZ: Record<string, LearnQuizSpec[]> = {
  "keys": [
    {
      "q": [
        "Which white key sits just left of the group of two black keys?",
        "Ce clapă albă stă imediat la stânga grupului de două clape negre?"
      ],
      "o": [
        [
          "C",
          "Do"
        ],
        [
          "F",
          "Fa"
        ],
        [
          "D",
          "Re"
        ],
        [
          "B",
          "Si"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Which white key sits just left of the group of two black keys?",
          "o": [
            "C",
            "F",
            "D",
            "B"
          ],
          "why": "The pattern of 2 then 3 black keys repeats every octave, with C (Do) always just left of the 2 black keys."
        },
        "ro": {
          "q": "Ce clapă albă stă imediat la stânga grupului de două clape negre?",
          "o": [
            "Do",
            "Fa",
            "Re",
            "Si"
          ],
          "why": "Gruparea de 2 și 3 clape negre se repetă la fiecare octavă, iar Do stă mereu imediat la stânga grupului de două."
        },
        "es": {
          "q": "¿Qué tecla blanca está situada inmediatamente a la izquierda del grupo de dos teclas negras?",
          "o": [
            "Do (C)",
            "Fa (F)",
            "Re (D)",
            "Si (B)"
          ],
          "why": "El patrón de 2 y 3 teclas negras se repite en cada octava, con Do (C) siempre a la izquierda del grupo de dos."
        },
        "fr": {
          "q": "Quelle touche blanche se situe juste à gauche du groupe de deux touches noires ?",
          "o": [
            "Do (C)",
            "Fa (F)",
            "Ré (D)",
            "Si (B)"
          ],
          "why": "Le motif de 2 puis 3 touches noires se répète à chaque octave, avec Do (C) juste à gauche des deux touches noires."
        },
        "de": {
          "q": "Welche weiße Taste liegt unmittelbar links neben der Zweiergruppe schwarzer Tasten?",
          "o": [
            "C",
            "F",
            "D",
            "H"
          ],
          "why": "Das Muster aus 2 und 3 schwarzen Tasten wiederholt sich jede Oktave; C liegt immer links neben der Zweiergruppe."
        },
        "it": {
          "q": "Quale tasto bianco si trova subito a sinistra del gruppo di due tasti neri?",
          "o": [
            "C",
            "F",
            "D",
            "B"
          ],
          "why": "Lo schema di 2 e 3 tasti neri si ripete ogni ottava, con Do (C) sempre subito a sinistra dei due tasti neri."
        },
        "pt-BR": {
          "q": "Qual tecla branca fica imediatamente à esquerda do grupo de duas teclas pretas?",
          "o": [
            "Dó (C)",
            "Fá (F)",
            "Ré (D)",
            "Si (B)"
          ],
          "why": "O padrão de 2 e 3 teclas pretas se repete a cada oitava, com Dó (C) sempre logo à esquerda das duas pretas."
        }
      },
      "why": [
        "The pattern of 2 then 3 black keys repeats every octave, with C (Do) always just left of the 2 black keys.",
        "Gruparea de 2 și 3 clape negre se repetă la fiecare octavă, iar Do stă mereu imediat la stânga grupului de două."
      ]
    },
    {
      "q": [
        "How many semitones are in an octave?",
        "Câte semitonuri are o octavă?"
      ],
      "o": [
        "12",
        "8",
        "7",
        "10"
      ],
      "i18n": {
        "en": {
          "q": "How many semitones are in an octave?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "An octave spans 7 white keys plus 5 black keys — 12 chromatic semitones in total."
        },
        "ro": {
          "q": "Câte semitonuri are o octavă?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "O octavă cuprinde 7 clape albe și 5 clape negre — 12 semitonuri cromatice în total."
        },
        "es": {
          "q": "¿Cuántos semitonos hay en una octava?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "Una octava abarca 7 teclas blancas más 5 teclas negras: 12 semitonos cromáticos en total."
        },
        "fr": {
          "q": "Combien de demi-tons compte une octave ?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "Une octave réunit 7 touches blanches et 5 touches noires, soit 12 demi-tons chromatiques au total."
        },
        "de": {
          "q": "Wie viele Halbtöne umfasst eine Oktave?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "Eine Oktave umfasst 7 weiße und 5 schwarze Tasten — insgesamt 12 chromatische Halbtöne."
        },
        "it": {
          "q": "Quanti semitoni comprende un'ottava?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "Un’ottava comprende 7 tasti bianchi e 5 tasti neri: 12 semitoni cromatici in totale."
        },
        "pt-BR": {
          "q": "Quantos semitons há em uma oitava?",
          "o": [
            "12",
            "8",
            "7",
            "10"
          ],
          "why": "Uma oitava abrange 7 teclas brancas mais 5 teclas pretas — 12 semitons cromáticos no total."
        }
      },
      "why": [
        "An octave spans 7 white keys plus 5 black keys — 12 chromatic semitones in total.",
        "O octavă cuprinde 7 clape albe și 5 clape negre — 12 semitonuri cromatice în total."
      ]
    },
    {
      "q": [
        "Which pair is a semitone with no black key between?",
        "Care pereche formează un semiton fără clapă neagră între note?"
      ],
      "o": [
        [
          "E–F",
          "Mi–Fa"
        ],
        [
          "C–D",
          "Do–Re"
        ],
        [
          "F–G",
          "Fa–Sol"
        ],
        [
          "A–B",
          "La–Si"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Which pair is a semitone with no black key between?",
          "o": [
            "E–F",
            "C–D",
            "F–G",
            "A–B"
          ],
          "why": "Only E–F and B–C have no black key between them, making both natural semitones."
        },
        "ro": {
          "q": "Care pereche formează un semiton fără clapă neagră între note?",
          "o": [
            "Mi–Fa",
            "Do–Re",
            "Fa–Sol",
            "La–Si"
          ],
          "why": "Doar între Mi–Fa și Si–Do nu există clapă neagră, ambele formând semitonuri naturale."
        },
        "es": {
          "q": "¿Qué par es un semitono natural sin tecla negra intermedia?",
          "o": [
            "Mi–Fa (E–F)",
            "Do–Re (C–D)",
            "Fa–Sol (F–G)",
            "La–Si (A–B)"
          ],
          "why": "Solo Mi–Fa y Si–Do carecen de tecla negra intermedia; ambos pares son semitonos naturales."
        },
        "fr": {
          "q": "Quelle paire forme un demi-ton naturel sans touche noire entre elles ?",
          "o": [
            "Mi–Fa (E–F)",
            "Do–Ré (C–D)",
            "Fa–Sol (F–G)",
            "La–Si (A–B)"
          ],
          "why": "Seules les paires Mi–Fa et Si–Do n’ont pas de touche noire entre elles : ce sont deux demi-tons naturels."
        },
        "de": {
          "q": "Welches Tastenpaar bildet einen natürlichen Halbtonschritt ohne schwarze Taste dazwischen?",
          "o": [
            "E–F",
            "C–D",
            "F–G",
            "A–H"
          ],
          "why": "Nur zwischen E–F und H–C fehlt eine schwarze Taste — beide Paare sind natürliche Halbtonschritte."
        },
        "it": {
          "q": "Quale coppia di tasti forma un semitono naturale senza alcun tasto nero intermedio?",
          "o": [
            "E–F",
            "C–D",
            "F–G",
            "A–B"
          ],
          "why": "Solo Mi–Fa e Si–Do non hanno tasti neri in mezzo: entrambi sono semitoni naturali."
        },
        "pt-BR": {
          "q": "Qual par forma um semitom natural sem tecla preta intermediária?",
          "o": [
            "Mi–Fá (E–F)",
            "Dó–Ré (C–D)",
            "Fá–Sol (F–G)",
            "Lá–Si (A–B)"
          ],
          "why": "Apenas Mi–Fá e Si–Dó não têm tecla preta no meio, formando dois semitons naturais."
        }
      },
      "why": [
        "Only E–F and B–C have no black key between them, making both natural semitones.",
        "Doar între Mi–Fa și Si–Do nu există clapă neagră, ambele formând semitonuri naturale."
      ]
    },
    {
      "q": [
        "Play middle C (C4).",
        "Cântă Do central (Do4)."
      ],
      "seq": [
        0
      ],
      "exactMidi": [
        60
      ],
      "i18n": {
        "en": {
          "q": "Play middle C (C4).",
          "o": null,
          "why": "Middle C (C4, MIDI 60) sits near the center of the keyboard just left of the central two black keys."
        },
        "ro": {
          "q": "Cântă Do central (Do4).",
          "o": null,
          "why": "Do central (Do4, MIDI 60) se află aproape de centrul claviaturii, imediat la stânga grupului central de două clape negre."
        },
        "es": {
          "q": "Toca el do central (C4).",
          "why": "El Do central (Do4, MIDI 60) está cerca del centro del teclado, justo a la izquierda de las dos teclas negras centrales."
        },
        "fr": {
          "q": "Jouez le do central (C4).",
          "why": "Le Do central (Do4, MIDI 60) se trouve au milieu du clavier, juste à gauche des deux touches noires centrales."
        },
        "de": {
          "q": "Spiele das mittlere C (C4).",
          "why": "Das eingestrichene c’ (C4, MIDI 60) liegt in der Mitte der Klaviatur direkt links der mittleren Zweiergruppe."
        },
        "it": {
          "q": "Suona il do centrale (C4).",
          "why": "Il Do centrale (Do4, MIDI 60) si trova al centro della tastiera, subito a sinistra dei due tasti neri centrali."
        },
        "pt-BR": {
          "q": "Toque o Dó central (C4).",
          "why": "O Dó central (Dó4, MIDI 60) fica no centro do teclado, logo à esquerda do grupo central de duas teclas pretas."
        }
      },
      "why": [
        "Middle C (C4, MIDI 60) sits near the center of the keyboard just left of the central two black keys.",
        "Do central (Do4, MIDI 60) se află aproape de centrul claviaturii, imediat la stânga grupului central de două clape negre."
      ]
    },
    {
      "q": [
        "Play E then F — the natural semitone.",
        "Cântă Mi apoi Fa — semitonul natural."
      ],
      "seq": [
        4,
        5
      ],
      "stepDiff": [
        1
      ],
      "i18n": {
        "en": {
          "q": "Play E then F — the natural semitone.",
          "o": null,
          "why": "E sits right after the two black keys and F sits right before the three black keys, a single semitone apart."
        },
        "ro": {
          "q": "Cântă Mi apoi Fa — semitonul natural.",
          "o": null,
          "why": "Mi stă imediat după cele două clape negre, iar Fa imediat înaintea celor trei clape negre, la distanță de un singur semiton."
        },
        "es": {
          "q": "Toca Mi (E) y luego Fa (F): el semitono natural.",
          "why": "Mi está justo después de las dos teclas negras y Fa justo antes de las tres, separados por un solo semitono."
        },
        "fr": {
          "q": "Jouez mi puis fa — le demi-ton naturel.",
          "why": "Mi se place juste après les deux touches noires et Fa juste avant les trois, séparés d’un seul demi-ton."
        },
        "de": {
          "q": "Spiele E und danach F – den natürlichen Halbtonschritt.",
          "why": "E liegt rechts der Zweiergruppe und F links der Dreiergruppe — genau einen Halbton auseinander."
        },
        "it": {
          "q": "Suona E e poi F: il semitono naturale.",
          "why": "Mi segue i due tasti neri e Fa precede i tre: tra loro c’è un solo semitono."
        },
        "pt-BR": {
          "q": "Toque Mi (E) e depois Fá (F) — o semitom natural.",
          "why": "Mi fica logo após as duas teclas pretas e Fá logo antes das três, separados por um único semitom."
        }
      },
      "why": [
        "E sits right after the two black keys and F sits right before the three black keys, a single semitone apart.",
        "Mi stă imediat după cele două clape negre, iar Fa imediat înaintea celor trei clape negre, la distanță de un singur semiton."
      ]
    }
  ],
  "how": [
    {
      "q": [
        "What works best for long-term memory?",
        "Ce funcționează cel mai bine pentru memoria pe termen lung?"
      ],
      "o": [
        [
          "Short daily sessions with spaced review",
          "Sesiuni zilnice scurte, cu recapitulări la intervale"
        ],
        [
          "One long session a week",
          "O sesiune lungă pe săptămână"
        ],
        [
          "Re-reading until it feels familiar",
          "Recitirea până când ți se pare cunoscut"
        ],
        [
          "Only listening",
          "Doar ascultarea"
        ]
      ],
      "i18n": {
        "en": {
          "q": "What works best for long-term memory?",
          "o": [
            "Short daily sessions with spaced review",
            "One long session a week",
            "Re-reading until it feels familiar",
            "Only listening"
          ],
          "why": "Spaced review re-triggers recall just before forgetting, building durable memory with far less total time."
        },
        "ro": {
          "q": "Ce funcționează cel mai bine pentru memoria pe termen lung?",
          "o": [
            "Sesiuni zilnice scurte, cu recapitulări la intervale",
            "O sesiune lungă pe săptămână",
            "Recitirea până când ți se pare cunoscut",
            "Doar ascultarea"
          ],
          "why": "Recapitularea la intervale te face să-ți amintești chiar înainte să uiți și fixează informația durabil, în mult mai puțin timp."
        },
        "es": {
          "q": "¿Qué método funciona mejor para fijar la memoria a largo plazo?",
          "o": [
            "Sesiones diarias breves con repaso espaciado",
            "Una sesión larga una vez por semana",
            "Releer hasta que el tema parezca familiar",
            "Solo escuchar pasivamente"
          ],
          "why": "El repaso espaciado activa el recuerdo justo antes de olvidar, consolidando la memoria con mucho menos tiempo total."
        },
        "fr": {
          "q": "Quelle méthode est la plus efficace pour la mémorisation à long terme ?",
          "o": [
            "De courtes séances quotidiennes avec répétition espacée",
            "Une seule longue séance par semaine",
            "Relire jusqu’à ce que cela semble familier",
            "Écouter seulement sans pratiquer"
          ],
          "why": "La révision espacée réactive le rappel juste avant l’oubli, ancrant durablement les notions en peu de temps."
        },
        "de": {
          "q": "Was fördert das langfristige Behalten am meisten?",
          "o": [
            "Kurze tägliche Einheiten mit verteilter Wiederholung",
            "Eine einzige lange Lerneinheit pro Woche",
            "Wiederholtes Durchlesen, bis es vertraut wirkt",
            "Reines passives Zuhören"
          ],
          "why": "Zeitlich verteiltes Wiederholen löst den Abruf kurz vor dem Vergessen aus und festigt das Gedächtnis dauerhaft bei deutlich weniger Gesamtaufwand."
        },
        "it": {
          "q": "Cosa favorisce maggiormente la memorizzazione duratura?",
          "o": [
            "Brevi sessioni quotidiane con ripetizione spaziata",
            "Una singola lunga sessione settimanale",
            "Rileggere passivamente finché non sembra familiare",
            "Il solo ascolto passivo"
          ],
          "why": "Il ripasso spaziato stimola il richiamo prima dell’oblio, costruendo memoria duratura in meno tempo complessivo."
        },
        "pt-BR": {
          "q": "O que funciona melhor para a retenção na memória de longo prazo?",
          "o": [
            "Sessões curtas diárias com revisão espaçada",
            "Uma única sessão longa por semana",
            "Reler o material até parecer familiar",
            "Apenas ouvir sem praticar"
          ],
          "why": "A revisão espaçada reativa a lembrança pouco antes do esquecimento, criando memória duradoura em menos tempo."
        }
      },
      "why": [
        "Spaced review re-triggers recall just before forgetting, building durable memory with far less total time.",
        "Recapitularea la intervale te face să-ți amintești chiar înainte să uiți și fixează informația durabil, în mult mai puțin timp."
      ]
    },
    {
      "q": [
        "Why mix different drill types in one session?",
        "De ce să amesteci tipuri diferite de exerciții în aceeași sesiune?"
      ],
      "o": [
        [
          "Interleaving makes you choose the strategy — it sticks better",
          "Intercalarea te obligă să alegi strategia — se reține mai bine"
        ],
        [
          "It is faster",
          "E mai rapid"
        ],
        [
          "It avoids mistakes",
          "Evită greșelile"
        ],
        [
          "It has no effect",
          "Nu are niciun efect"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Why mix different drill types in one session?",
          "o": [
            "Interleaving makes you choose the strategy — it sticks better",
            "It is faster",
            "It avoids mistakes",
            "It has no effect"
          ],
          "why": "Switching between topics forces your brain to diagnose each question rather than coasting on one habit."
        },
        "ro": {
          "q": "De ce să amesteci tipuri diferite de exerciții în aceeași sesiune?",
          "o": [
            "Intercalarea te obligă să alegi strategia — se reține mai bine",
            "E mai rapid",
            "Evită greșelile",
            "Nu are niciun efect"
          ],
          "why": "Alternarea subiectelor obligă creierul să identifice fiecare problemă în loc să răspundă mecanic din inerție."
        },
        "es": {
          "q": "¿Por qué conviene alternar diferentes tipos de ejercicios en una sesión?",
          "o": [
            "Intercalar obliga a elegir la estrategia adecuada: se consolida mejor",
            "Es un método más rápido",
            "Evita cualquier error",
            "No produce ningún efecto"
          ],
          "why": "Alternar temas obliga al cerebro a identificar cada problema en lugar de responder por inercia."
        },
        "fr": {
          "q": "Pourquoi mélanger différents types d’exercices au sein d’une même séance ?",
          "o": [
            "L’entrelacement oblige à choisir la bonne stratégie : on retient mieux",
            "C’est plus rapide",
            "Cela évite de faire des erreurs",
            "Cela n’a aucun effet"
          ],
          "why": "Mélanger les sujets oblige le cerveau à reconnaître chaque cas au lieu d’appliquer mécaniquement la même règle."
        },
        "de": {
          "q": "Warum lohnt es sich, verschiedene Übungstypen in einer Einheit zu mischen?",
          "o": [
            "Der Wechsel zwingt dazu, die Strategie selbst zu wählen – das Gelernte haftet besser",
            "Es spart Zeit",
            "Fehler werden vollständig vermieden",
            "Es hat keinen nachweisbaren Einfluss"
          ],
          "why": "Abwechslung zwingt das Gehirn, jede Aufgabe neu zu erkennen statt automatisch das eben Geübte zu wiederholen."
        },
        "it": {
          "q": "Perché è utile alternare diversi tipi di esercizio in una stessa sessione?",
          "o": [
            "Il cambio continuo costringe a scegliere la strategia giusta, fissando il ricordo più a fondo",
            "Fa solo risparmiare tempo",
            "Evita qualsiasi tipo di errore",
            "Non ha alcun effetto comprovato"
          ],
          "why": "Alternare gli argomenti costringe a riconoscere ogni caso invece di ripetere meccanicamente la stessa risposta."
        },
        "pt-BR": {
          "q": "Por que misturar diferentes tipos de exercícios em uma mesma sessão?",
          "o": [
            "Intercalar exige escolher a estratégia correta: a fixação é maior",
            "É um método mais rápido",
            "Evita cometer qualquer erro",
            "Não produz nenhum efeito"
          ],
          "why": "Alternar tópicos obriga o cérebro a identificar cada problema em vez de repetir mecanicamente o hábito anterior."
        }
      },
      "why": [
        "Switching between topics forces your brain to diagnose each question rather than coasting on one habit.",
        "Alternarea subiectelor obligă creierul să identifice fiecare problemă în loc să răspundă mecanic din inerție."
      ]
    },
    {
      "q": [
        "Getting an answer wrong, then seeing the fix, is…",
        "Să greșești un răspuns, apoi să vezi varianta corectă, e…"
      ],
      "o": [
        [
          "useful — retrieval plus feedback",
          "util — reamintire plus feedback"
        ],
        [
          "a waste of time",
          "timp pierdut"
        ],
        [
          "harmful to memory",
          "dăunător memoriei"
        ],
        [
          "only for beginners",
          "doar pentru începători"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Getting an answer wrong, then seeing the fix, is…",
          "o": [
            "useful — retrieval plus feedback",
            "a waste of time",
            "harmful to memory",
            "only for beginners"
          ],
          "why": "Attempting retrieval and immediately hearing the correction rewires predictions faster than passive review."
        },
        "ro": {
          "q": "Să greșești un răspuns, apoi să vezi varianta corectă, e…",
          "o": [
            "util — reamintire plus feedback",
            "timp pierdut",
            "dăunător memoriei",
            "doar pentru începători"
          ],
          "why": "Încercarea de a-ți aminti, urmată imediat de corectare, îți ajustează așteptările mai repede decât recapitularea pasivă."
        },
        "es": {
          "q": "Fallar una respuesta y comprobar inmediatamente la corrección es…",
          "o": [
            "muy útil: evocación activa más retroalimentación",
            "una pérdida de tiempo",
            "perjudicial para la memoria",
            "útil solo para principiantes"
          ],
          "why": "Intentar recordar y escuchar enseguida la corrección corrige el mapa auditivo mucho más rápido que leer sin probar."
        },
        "fr": {
          "q": "Donner une mauvaise réponse puis voir immédiatement la correction est…",
          "o": [
            "très utile : rappel actif et retour immédiat",
            "une perte de temps",
            "néfaste pour la mémoire",
            "bon uniquement pour les débutants"
          ],
          "why": "Tenter un rappel puis entendre aussitôt la correction ajuste l’oreille bien plus vite qu’une simple relecture."
        },
        "de": {
          "q": "Ein Fehler beim Beantworten mit anschließender Korrektur ist …",
          "o": [
            "äußerst wertvoll – aktiver Abruf gepaart mit Rückmeldung",
            "reine Zeitverschwendung",
            "schädlich für das Gedächtnis",
            "nur für Anfänger geeignet"
          ],
          "why": "Wer abzurufen versucht und sofort die Korrektur hört, passt seine Erwartungen schneller an als beim passiven Nachlesen."
        },
        "it": {
          "q": "Commettere un errore durante il richiamo attivo seguito da immediata correzione è…",
          "o": [
            "estremamente prezioso per consolidare l'apprendimento",
            "una perdita di tempo",
            "dannoso per la memoria",
            "utile solo per i principianti"
          ],
          "why": "Provare a richiamare la risposta e ricevere subito la correzione riorganizza le previsioni del cervello più in fretta della lettura passiva."
        },
        "pt-BR": {
          "q": "Errar uma resposta e ver a correção logo em seguida é…",
          "o": [
            "muito útil: evocação ativa acompanhada de feedback",
            "perda de tempo",
            "prejudicial à memória",
            "útil apenas para iniciantes"
          ],
          "why": "Tentar lembrar e ouvir imediatamente a correção ajusta o ouvido e a memória muito mais rápido que ler passivamente."
        }
      },
      "why": [
        "Attempting retrieval and immediately hearing the correction rewires predictions faster than passive review.",
        "Încercarea de a-ți aminti, urmată imediat de corectare, îți ajustează așteptările mai repede decât recapitularea pasivă."
      ]
    }
  ],
  "notation": [
    {
      "q": [
        "On the treble clef, the bottom line is…",
        "În cheia Sol, linia de jos este…"
      ],
      "o": [
        [
          "E4",
          "Mi4"
        ],
        [
          "G4",
          "Sol4"
        ],
        [
          "F4",
          "Fa4"
        ],
        [
          "C4",
          "Do4"
        ]
      ],
      "why": [
        "Lines: E G B D F.",
        "Liniile: Mi Sol Si Re Fa."
      ],
      "i18n": {
        "en": {
          "q": "On the treble clef, the bottom line is…",
          "why": "Lines: E G B D F.",
          "o": [
            "E4",
            "G4",
            "F4",
            "C4"
          ]
        },
        "ro": {
          "q": "În cheia Sol, linia de jos este…",
          "why": "Liniile: Mi Sol Si Re Fa.",
          "o": [
            "Mi4",
            "Sol4",
            "Fa4",
            "Do4"
          ]
        },
        "es": {
          "q": "En la clave de sol, la primera línea inferior es…",
          "why": "Líneas de la clave de sol: Mi Sol Si Re Fa (E G B D F).",
          "o": [
            "Mi4 (E4)",
            "Sol4 (G4)",
            "Fa4 (F4)",
            "Do4 (C4)"
          ]
        },
        "fr": {
          "q": "En clé de sol, la première ligne du bas est…",
          "why": "Lignes de la clé de sol : Mi Sol Si Ré Fa (E G B D F).",
          "o": [
            "Mi4 (E4)",
            "Sol4 (G4)",
            "Fa4 (F4)",
            "Do4 (C4)"
          ]
        },
        "de": {
          "q": "Welcher Ton liegt im Violinschlüssel auf der untersten Linie?",
          "why": "Linien im Violinschlüssel von unten nach oben: E G H D F (international E G B D F).",
          "o": [
            "E4",
            "G4",
            "F4",
            "C4"
          ]
        },
        "it": {
          "q": "Quale nota si trova sulla prima linea dal basso in chiave di violino?",
          "why": "Le linee in chiave di violino dal basso sono: E G B D F (Mi Sol Si Re Fa).",
          "o": [
            "E4",
            "G4",
            "F4",
            "C4"
          ]
        },
        "pt-BR": {
          "q": "Na clave de sol, a primeira linha de baixo é…",
          "why": "Linhas da clave de sol: Mi Sol Si Ré Fá (E G B D F).",
          "o": [
            "Mi4 (E4)",
            "Sol4 (G4)",
            "Fá4 (F4)",
            "Dó4 (C4)"
          ]
        }
      }
    },
    {
      "q": [
        "On the bass clef, the top line is…",
        "În cheia Fa, linia de sus este…"
      ],
      "o": [
        [
          "A3",
          "La3"
        ],
        [
          "G3",
          "Sol3"
        ],
        [
          "F3",
          "Fa3"
        ],
        [
          "C4",
          "Do4"
        ]
      ],
      "why": [
        "Bass lines: G B D F A.",
        "Liniile în cheia Fa: Sol Si Re Fa La."
      ],
      "i18n": {
        "en": {
          "q": "On the bass clef, the top line is…",
          "why": "Bass lines: G B D F A.",
          "o": [
            "A3",
            "G3",
            "F3",
            "C4"
          ]
        },
        "ro": {
          "q": "În cheia Fa, linia de sus este…",
          "why": "Liniile în cheia Fa: Sol Si Re Fa La.",
          "o": [
            "La3",
            "Sol3",
            "Fa3",
            "Do4"
          ]
        },
        "es": {
          "q": "En la clave de fa, la línea superior es…",
          "why": "Líneas de la clave de fa: Sol Si Re Fa La (G B D F A).",
          "o": [
            "La3 (A3)",
            "Sol3 (G3)",
            "Fa3 (F3)",
            "Do4 (C4)"
          ]
        },
        "fr": {
          "q": "En clé de fa, la ligne du haut est…",
          "why": "Lignes de la clé de fa : Sol Si Ré Fa La (G B D F A).",
          "o": [
            "La3 (A3)",
            "Sol3 (G3)",
            "Fa3 (F3)",
            "Do4 (C4)"
          ]
        },
        "de": {
          "q": "Welcher Ton liegt im Bassschlüssel auf der obersten Linie?",
          "why": "Linien im Bassschlüssel von unten nach oben: G H D F A (international G B D F A).",
          "o": [
            "A3",
            "G3",
            "F3",
            "C4"
          ]
        },
        "it": {
          "q": "Quale nota si trova sull'ultima linea in alto in chiave di basso?",
          "why": "Le linee in chiave di basso dal basso verso l'alto sono: G B D F A (Sol Si Re Fa La).",
          "o": [
            "A3",
            "G3",
            "F3",
            "C4"
          ]
        },
        "pt-BR": {
          "q": "Na clave de fá, a linha superior é…",
          "why": "Linhas da clave de fá: Sol Si Ré Fá Lá (G B D F A).",
          "o": [
            "Lá3 (A3)",
            "Sol3 (G3)",
            "Fá3 (F3)",
            "Dó4 (C4)"
          ]
        }
      }
    },
    {
      "q": [
        "A sharp (♯) placed before a note…",
        "Un diez (♯) pus înaintea unei note…"
      ],
      "o": [
        [
          "raises it a semitone",
          "o urcă cu un semiton"
        ],
        [
          "lowers it a semitone",
          "o coboară cu un semiton"
        ],
        [
          "cancels a flat only",
          "anulează doar un bemol"
        ],
        [
          "makes it louder",
          "o face mai tare"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A sharp (♯) placed before a note…",
          "o": [
            "raises it a semitone",
            "lowers it a semitone",
            "cancels a flat only",
            "makes it louder"
          ],
          "why": "A sharp (♯) raises the written pitch by 1 semitone; a flat (♭) lowers it by 1 semitone."
        },
        "ro": {
          "q": "Un diez (♯) pus înaintea unei note…",
          "o": [
            "o urcă cu un semiton",
            "o coboară cu un semiton",
            "anulează doar un bemol",
            "o face mai tare"
          ],
          "why": "Diezul (♯) urcă înălțimea notei cu un semiton; bemolul (♭) o coboară cu un semiton."
        },
        "es": {
          "q": "Un sostenido (♯) situado delante de una nota…",
          "o": [
            "la sube un semitono",
            "la baja un semitono",
            "solo cancela un bemol",
            "hace que suene más fuerte"
          ],
          "why": "El sostenido (♯) sube la nota escrita un semitono; el bemol (♭) la baja un semitono."
        },
        "fr": {
          "q": "Un dièse (♯) placé devant une note…",
          "o": [
            "la hausse d’un demi-ton",
            "la baisse d’un demi-ton",
            "annule seulement un bémol",
            "la rend plus forte"
          ],
          "why": "Le dièse (♯) hausse la note écrite d’un demi-ton ; le bémol (♭) l’abaisse d’un demi-ton."
        },
        "de": {
          "q": "Ein Kreuz (♯) vor einer Note bewirkt Folgendes:",
          "o": [
            "Es erhöht den Ton um einen Halbtonschritt",
            "Es erniedrigt den Ton um einen Halbtonschritt",
            "Es löst ausschließlich ein Be auf",
            "Es macht den Ton lauter"
          ],
          "why": "Ein Kreuz (♯) erhöht den Stammton um einen Halbton; ein Be (♭) erniedrigt ihn um einen Halbton."
        },
        "it": {
          "q": "Un diesis (♯) posto davanti a una nota…",
          "o": [
            "alza la nota di un semitono",
            "abbassa la nota di un semitono",
            "annulla solo i bemolli",
            "aumenta il volume della nota"
          ],
          "why": "Il diesis (♯) alza la nota scritta di un semitono; il bemolle (♭) la abbassa di un semitono."
        },
        "pt-BR": {
          "q": "Um sustenido (♯) colocado antes de uma nota…",
          "o": [
            "eleva a nota em um semitom",
            "abaixa a nota em um semitom",
            "apenas anula um bemol",
            "aumenta o volume do som"
          ],
          "why": "O sustenido (♯) sobe a nota escrita em um semitom; o bemol (♭) a desce em um semitom."
        }
      },
      "why": [
        "A sharp (♯) raises the written pitch by 1 semitone; a flat (♭) lowers it by 1 semitone.",
        "Diezul (♯) urcă înălțimea notei cu un semiton; bemolul (♭) o coboară cu un semiton."
      ]
    },
    {
      "q": [
        "How long does an accidental last?",
        "Cât ține o alterație accidentală?"
      ],
      "o": [
        [
          "Until the end of the bar",
          "Până la sfârșitul măsurii"
        ],
        [
          "One note only",
          "Doar o notă"
        ],
        [
          "The whole piece",
          "Toată piesa"
        ],
        [
          "Until the next line",
          "Până la rândul următor"
        ]
      ],
      "i18n": {
        "en": {
          "q": "How long does an accidental last?",
          "o": [
            "Until the end of the bar",
            "One note only",
            "The whole piece",
            "Until the next line"
          ],
          "why": "An accidental applies to that pitch in the same octave until the next barline or a natural sign cancels it."
        },
        "ro": {
          "q": "Cât ține o alterație accidentală?",
          "o": [
            "Până la sfârșitul măsurii",
            "Doar o notă",
            "Toată piesa",
            "Până la rândul următor"
          ],
          "why": "Alterația accidentală rămâne valabilă pentru acea notă, în aceeași octavă, până la următoarea bară de măsură sau până când o anulează un becar (♮)."
        },
        "es": {
          "q": "¿Cuánto dura el efecto de una alteración accidental?",
          "o": [
            "Hasta el final del compás",
            "Solo para esa nota",
            "Durante toda la obra",
            "Hasta la siguiente línea"
          ],
          "why": "Una alteración accidental rige en esa octava hasta la barra de compás siguiente o hasta un becuadro (♮)."
        },
        "fr": {
          "q": "Combien de temps l’effet d’une altération accidentelle dure-t-il ?",
          "o": [
            "Jusqu’à la fin de la mesure",
            "Pour cette seule note",
            "Pendant tout le morceau",
            "Jusqu’à la ligne suivante"
          ],
          "why": "Une altération accidentelle reste valable dans la même octave jusqu’à la barre de mesure ou un bécarre (♮)."
        },
        "de": {
          "q": "Wie lange gilt ein Versetzungszeichen vor einer Note?",
          "o": [
            "Bis zum Ende des aktuellen Takts",
            "Nur für diese einzelne Note",
            "Für das gesamte restliche Musikstück",
            "Bis zur nächsten Notenzeile"
          ],
          "why": "Ein Versetzungszeichen gilt in derselben Oktave bis zum nächsten Taktstrich oder bis zu einem Auflösungszeichen (♮)."
        },
        "it": {
          "q": "Fino a quando rimane valida un'alterazione transitoria?",
          "o": [
            "Fino al termine della misura corrente",
            "Solo per la singola nota",
            "Per l'intero brano musicale",
            "Fino al rigo successivo"
          ],
          "why": "Un’alterazione transitoria vale nella stessa ottava fino alla stanghetta di battuta o a un bequadro (♮)."
        },
        "pt-BR": {
          "q": "Até quando dura o efeito de um acidente ocorrente?",
          "o": [
            "Até o fim do compasso",
            "Apenas para aquela nota",
            "Por toda a peça musical",
            "Até a linha seguinte"
          ],
          "why": "Um acidente vale na mesma oitava até a barra de compasso seguinte ou até ser cancelado por um bequadro (♮)."
        }
      },
      "why": [
        "An accidental applies to that pitch in the same octave until the next barline or a natural sign cancels it.",
        "Alterația accidentală rămâne valabilă pentru acea notă, în aceeași octavă, până la următoarea bară de măsură sau până când o anulează un becar (♮)."
      ]
    },
    {
      "q": [
        "Play the note on the treble-clef second line (G4).",
        "Cântă nota de pe linia a doua a portativului în cheia Sol (Sol4)."
      ],
      "seq": [
        7
      ],
      "exactMidi": [
        67
      ],
      "i18n": {
        "en": {
          "q": "Play the note on the treble-clef second line (G4).",
          "o": null,
          "why": "The treble (G) clef curls around the second line from the bottom, fixing that line on G4."
        },
        "ro": {
          "q": "Cântă nota de pe linia a doua a portativului în cheia Sol (Sol4).",
          "o": null,
          "why": "Cheia Sol se înfășoară în jurul liniei a doua de jos în sus și fixează pe acea linie nota Sol4."
        },
        "es": {
          "q": "Toca la nota situada en la segunda línea de la clave de sol: Sol4 (G4).",
          "why": "La clave de sol rodea la segunda línea desde abajo, fijando allí la nota Sol4 (G4)."
        },
        "fr": {
          "q": "Jouez la note située sur la deuxième ligne de la clé de sol (Sol4 / G4).",
          "why": "La clé de sol s’enroule autour de la deuxième ligne du bas et y fixe le Sol4 (G4)."
        },
        "de": {
          "q": "Spiele den Ton auf der zweiten Linie im Violinschlüssel (G4).",
          "why": "Der Violinschlüssel (G-Schlüssel) umschließt die zweite Linie von unten und legt dort das g’ (G4) fest."
        },
        "it": {
          "q": "Suona la nota sulla seconda linea in chiave di violino (Sol4).",
          "why": "La chiave di violino (di Sol) si avvolge sulla seconda linea dal basso fissandovi il Sol4 (G4)."
        },
        "pt-BR": {
          "q": "Toque a nota situada na segunda linha da clave de sol: Sol4 (G4).",
          "why": "A clave de sol envolve a segunda linha de baixo para cima, fixando ali o Sol4 (G4)."
        }
      },
      "why": [
        "The treble (G) clef curls around the second line from the bottom, fixing that line on G4.",
        "Cheia Sol se înfășoară în jurul liniei a doua de jos în sus și fixează pe acea linie nota Sol4."
      ]
    }
  ],
  "symbols": [
    {
      "q": [
        "What does D.C. al Fine mean?",
        "Ce înseamnă D.C. al Fine?"
      ],
      "o": [
        [
          "Go back to the beginning and stop at Fine",
          "Întoarce-te la început și oprește-te la Fine"
        ],
        [
          "Jump to the coda",
          "Sari la coda"
        ],
        [
          "Repeat the last bar",
          "Repetă ultima măsură"
        ],
        [
          "Play louder to the end",
          "Cântă mai tare până la final"
        ]
      ],
      "i18n": {
        "en": {
          "q": "What does D.C. al Fine mean?",
          "o": [
            "Go back to the beginning and stop at Fine",
            "Jump to the coda",
            "Repeat the last bar",
            "Play louder to the end"
          ],
          "why": "D.C. (Da Capo) returns to the start of the piece, and “al Fine” tells you to stop where Fine is marked."
        },
        "ro": {
          "q": "Ce înseamnă D.C. al Fine?",
          "o": [
            "Întoarce-te la început și oprește-te la Fine",
            "Sari la coda",
            "Repetă ultima măsură",
            "Cântă mai tare până la final"
          ],
          "why": "D.C. (Da Capo) trimite la începutul piesei, iar „al Fine” indică oprirea la cuvântul Fine."
        },
        "es": {
          "q": "¿Qué significa D.C. al Fine?",
          "o": [
            "Volver al principio y terminar en la palabra Fine",
            "Saltar directamente a la coda",
            "Repetir el último compás",
            "Tocar más fuerte hasta el final"
          ],
          "why": "D.C. (Da Capo) vuelve al inicio de la obra y “al Fine” indica detenerse al llegar a Fine."
        },
        "fr": {
          "q": "Que signifie l’indication D.C. al Fine ?",
          "o": [
            "Reprendre depuis le début et s’arrêter au mot Fine",
            "Sauter directement à la coda",
            "Répéter la dernière mesure",
            "Jouer plus fort jusqu’au bout"
          ],
          "why": "D.C. (Da Capo) renvoie au début du morceau et « al Fine » indique de s’arrêter à la mention Fine."
        },
        "de": {
          "q": "Was bedeutet die Spielanweisung D.C. al Fine?",
          "o": [
            "Von vorne beginnen (Da Capo) und beim Wort Fine aufhören",
            "Direkt zur Coda springen",
            "Den letzten Takt wiederholen",
            "Bis zum Ende immer lauter spielen"
          ],
          "why": "D.C. (Da Capo) springt zurück zum Anfang, und „al Fine“ beendet das Stück bei Fine."
        },
        "it": {
          "q": "Cosa indica l'abbreviazione «D.C.» (Da Capo)?",
          "o": [
            "Ripetere dall'inizio del brano",
            "Terminare immediatamente il brano",
            "Saltare alla sezione Coda",
            "Suonare il doppio più veloce"
          ],
          "why": "D.C. (Da Capo) riporta all’inizio del brano e “al Fine” indica di fermarsi alla scritta Fine."
        },
        "pt-BR": {
          "q": "O que significa a indicação D.C. al Fine?",
          "o": [
            "Voltar ao início e parar na indicação Fine",
            "Saltar diretamente para a coda",
            "Repetir o último compasso",
            "Tocar mais forte até o final"
          ],
          "why": "D.C. (Da Capo) volta ao início da peça e “al Fine” indica para parar onde está escrito Fine."
        }
      },
      "why": [
        "D.C. (Da Capo) returns to the start of the piece, and “al Fine” tells you to stop where Fine is marked.",
        "D.C. (Da Capo) trimite la începutul piesei, iar „al Fine” indică oprirea la cuvântul Fine."
      ]
    },
    {
      "q": [
        "A curved line joining two notes of the same pitch is a…",
        "O linie curbă care leagă două note de aceeași înălțime este un…"
      ],
      "o": [
        [
          "tie",
          "legato de prelungire"
        ],
        [
          "slur",
          "legato de expresie"
        ],
        [
          "crescendo",
          "crescendo"
        ],
        [
          "fermata",
          "coroană (fermata)"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A curved line joining two notes of the same pitch is a…",
          "o": [
            "tie",
            "slur",
            "crescendo",
            "fermata"
          ],
          "why": "Unlike a phrase slur, a tie joins two adjacent notes of the same pitch into one combined duration."
        },
        "ro": {
          "q": "O linie curbă care leagă două note de aceeași înălțime este un…",
          "o": [
            "legato de prelungire",
            "legato de expresie",
            "crescendo",
            "coroană (fermata)"
          ],
          "why": "Spre deosebire de legato-ul de expresie, legato-ul de prelungire unește două note alăturate de aceeași înălțime într-o singură durată."
        },
        "es": {
          "q": "Una línea curva que une dos notas de la misma altura es una…",
          "o": [
            "ligadura de prolongación (unión)",
            "ligadura de expresión",
            "indicación de crescendo",
            "calderón"
          ],
          "why": "A diferencia de la ligadura de expresión, la ligadura de prolongación suma las duraciones de dos notas de igual altura."
        },
        "fr": {
          "q": "Une ligne courbe reliant deux notes de même hauteur est une…",
          "o": [
            "liaison de prolongation (tenue)",
            "liaison d’expression",
            "indication de crescendo",
            "point d’orgue (fermata)"
          ],
          "why": "Contrairement à la liaison d’expression, la liaison de prolongation unit deux notes de même hauteur en une seule durée."
        },
        "de": {
          "q": "Eine gebogene Linie, die zwei Noten derselben Tonhöhe verbindet, heißt …",
          "o": [
            "Haltebogen",
            "Bindebogen (Legato)",
            "Crescendo-Gabel",
            "Fermate"
          ],
          "why": "Anders als der Phrasierungsbogen verbindet der Haltebogen zwei gleiche Tonhöhen zu einem einzigen ausgehaltenen Ton."
        },
        "it": {
          "q": "Una linea curva che unisce due note della stessa altezza è una…",
          "o": [
            "legatura di valore",
            "legatura di portamento",
            "crescendo",
            "corona (fermata)"
          ],
          "why": "A differenza della legatura di portamento, la legatura di valore unisce due note uguali sommandone la durata."
        },
        "pt-BR": {
          "q": "Uma linha curva que une duas notas da mesma altura é uma…",
          "o": [
            "ligadura de valor (prolongamento)",
            "ligadura de expressão (fraseado)",
            "indicação de crescendo",
            "fermata"
          ],
          "why": "Ao contrário da ligadura de expressão, a ligadura de valor soma as durações de duas notas da mesma altura."
        }
      },
      "why": [
        "Unlike a phrase slur, a tie joins two adjacent notes of the same pitch into one combined duration.",
        "Spre deosebire de legato-ul de expresie, legato-ul de prelungire unește două note alăturate de aceeași înălțime într-o singură durată."
      ]
    },
    {
      "q": [
        "A dot above a note (staccato) means…",
        "Un punct deasupra notei (staccato) înseamnă…"
      ],
      "o": [
        [
          "short and detached",
          "scurt și detașat"
        ],
        [
          "held longer",
          "ținut mai mult"
        ],
        [
          "louder",
          "mai tare"
        ],
        [
          "play an octave higher",
          "cântă cu o octavă mai sus"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A dot above a note (staccato) means…",
          "o": [
            "short and detached",
            "held longer",
            "louder",
            "play an octave higher"
          ],
          "why": "Staccato shortens the written note so a crisp silence separates it from the next note."
        },
        "ro": {
          "q": "Un punct deasupra notei (staccato) înseamnă…",
          "o": [
            "scurt și detașat",
            "ținut mai mult",
            "mai tare",
            "cântă cu o octavă mai sus"
          ],
          "why": "Staccato scurtează sunetul scris lăsând o mică pauză de detașare până la nota următoare."
        },
        "es": {
          "q": "Un punto sobre o bajo una nota (staccato) indica…",
          "o": [
            "sonido corto y articulado",
            "mantener la nota más tiempo",
            "tocar con mayor volumen",
            "tocar una octava más aguda"
          ],
          "why": "El staccato acorta la nota escrita dejándola suelta y separada de la siguiente."
        },
        "fr": {
          "q": "Un point placé au-dessus d’une note (staccato) signifie…",
          "o": [
            "brève et détachée",
            "tenue plus longtemps",
            "plus forte",
            "jouée une octave plus haut"
          ],
          "why": "Le staccato raccourcit la note écrite pour la détacher nettement de la suivante."
        },
        "de": {
          "q": "Ein Punkt direkt über oder unter einem Notenkopf (Staccato) bedeutet:",
          "o": [
            "kurz und abgesetzt spielen",
            "den Ton länger aushalten",
            "den Ton lauter anschlagen",
            "eine Oktave höher spielen"
          ],
          "why": "Staccato verkürzt den notierten Ton und trennt ihn kurz und abgestoßen vom nächsten."
        },
        "it": {
          "q": "Un punto sopra una nota (staccato) significa…",
          "o": [
            "breve e staccata",
            "tenuta più a lungo",
            "più forte",
            "da suonare un’ottava sopra"
          ],
          "why": "Lo staccato abbrevia la nota scritta rendendola breve e ben separata dalla successiva."
        },
        "pt-BR": {
          "q": "Um ponto acima ou abaixo de uma nota (staccato) indica…",
          "o": [
            "som curto e destacado",
            "sustentar a nota por mais tempo",
            "tocar com maior volume",
            "tocar uma oitava acima"
          ],
          "why": "O staccato encurta a nota escrita para deixá-la curta e bem destacada da seguinte."
        }
      },
      "why": [
        "Staccato shortens the written note so a crisp silence separates it from the next note.",
        "Staccato scurtează sunetul scris lăsând o mică pauză de detașare până la nota următoare."
      ]
    },
    {
      "q": [
        "“Ped.” followed by ✱ marks…",
        "„Ped.” urmat de ✱ marchează…"
      ],
      "o": [
        [
          "press and release the sustain pedal",
          "apăsarea și ridicarea pedalei de rezonanță"
        ],
        [
          "a pause",
          "o pauză"
        ],
        [
          "a repeat",
          "o repetiție"
        ],
        [
          "the finger to use",
          "degetul folosit"
        ]
      ],
      "i18n": {
        "en": {
          "q": "“Ped.” followed by ✱ marks…",
          "o": [
            "press and release the sustain pedal",
            "a pause",
            "a repeat",
            "the finger to use"
          ],
          "why": "“Ped.” depresses the right damper pedal to let strings ring together, and the asterisk (✱) marks the release."
        },
        "ro": {
          "q": "„Ped.” urmat de ✱ marchează…",
          "o": [
            "apăsarea și ridicarea pedalei de rezonanță",
            "o pauză",
            "o repetiție",
            "degetul folosit"
          ],
          "why": "„Ped.” indică apăsarea pedalei drepte (de rezonanță), iar asteriscul (✱) arată ridicarea ei."
        },
        "es": {
          "q": "La indicación «Ped.» seguida de ✱ señala…",
          "o": [
            "pisar y soltar el pedal de resonancia",
            "una pausa prolongada",
            "una barra de repetición",
            "el dedo con el que pulsar"
          ],
          "why": "“Ped.” indica pisar el pedal de resonancia y el asterisco (✱) marca el momento de soltarlo."
        },
        "fr": {
          "q": "L’indication « Ped. » suivie de ✱ signale…",
          "o": [
            "enfoncer puis relâcher la pédale forte",
            "une pause prolongée",
            "une reprise",
            "le doigt à utiliser"
          ],
          "why": "« Ped. » demande d’enfoncer la pédale forte et l’étoile (✱) indique le moment de la relâcher."
        },
        "de": {
          "q": "Die Bezeichnung „Ped.“ gefolgt von ✱ zeigt Folgendes an:",
          "o": [
            "das Haltepedal treten und an der Markierung loslassen",
            "eine Pause einlegen",
            "eine Wiederholung beginnen",
            "den zu verwendenden Finger"
          ],
          "why": "„Ped.“ bedeutet Haltepedal treten; der Stern (✱) zeigt genau, wann es wieder losgelassen wird."
        },
        "it": {
          "q": "«Ped.» seguito da ✱ indica…",
          "o": [
            "abbassare e rilasciare il pedale di risonanza",
            "una pausa",
            "un ritornello",
            "il dito da usare"
          ],
          "why": "“Ped.” indica di abbassare il pedale di risonanza e l’asterisco (✱) segnala il rilascio."
        },
        "pt-BR": {
          "q": "A indicação “Ped.” seguida de ✱ orienta…",
          "o": [
            "abaixar e soltar o pedal de sustentação",
            "fazer uma pausa prolongada",
            "uma repetição de trecho",
            "o dedo a ser utilizado"
          ],
          "why": "“Ped.” indica pisar no pedal de sustentação e o asterisco (✱) marca o momento de soltá-lo."
        }
      },
      "why": [
        "“Ped.” depresses the right damper pedal to let strings ring together, and the asterisk (✱) marks the release.",
        "„Ped.” indică apăsarea pedalei drepte (de rezonanță), iar asteriscul (✱) arată ridicarea ei."
      ]
    },
    {
      "q": [
        "Finger number 1 is the…",
        "Degetul 1 este…"
      ],
      "o": [
        [
          "thumb",
          "degetul mare"
        ],
        [
          "index",
          "arătătorul"
        ],
        [
          "little finger",
          "degetul mic"
        ],
        [
          "middle finger",
          "degetul mijlociu"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Finger number 1 is the…",
          "o": [
            "thumb",
            "index",
            "little finger",
            "middle finger"
          ],
          "why": "In standard piano fingering for both hands, numbers count outward from 1 (thumb) to 5 (little finger)."
        },
        "ro": {
          "q": "Degetul 1 este…",
          "o": [
            "degetul mare",
            "arătătorul",
            "degetul mic",
            "degetul mijlociu"
          ],
          "why": "În digitația standard, la ambele mâini, degetele se numerotează de la 1 (degetul mare) la 5 (degetul mic)."
        },
        "es": {
          "q": "El dedo número 1 corresponde al…",
          "o": [
            "pulgar",
            "índice",
            "meñique",
            "corazón"
          ],
          "why": "En la digitación pianística de ambas manos, los números van del 1 (pulgar) al 5 (meñique)."
        },
        "fr": {
          "q": "Le doigt numéro 1 désigne le…",
          "o": [
            "pouce",
            "index",
            "auriculaire",
            "majeur"
          ],
          "why": "Dans le doigté pianistique des deux mains, on numérote du pouce (1) jusqu’à l’auriculaire (5)."
        },
        "de": {
          "q": "Die Fingerbezeichnung 1 steht für den …",
          "o": [
            "Daumen",
            "Zeigefinger",
            "kleinen Finger",
            "Mittelfinger"
          ],
          "why": "Beim Klavierfingersatz zählen beide Hände von innen nach außen: 1 ist der Daumen, 5 der kleine Finger."
        },
        "it": {
          "q": "Il dito numero 1 è…",
          "o": [
            "il pollice",
            "l’indice",
            "il mignolo",
            "il medio"
          ],
          "why": "Nella diteggiatura pianistica per entrambe le mani si numera dall’interno all’esterno: 1 è il pollice, 5 il mignolo."
        },
        "pt-BR": {
          "q": "O dedo número 1 corresponde ao…",
          "o": [
            "polegar",
            "indicador",
            "mínimo",
            "médio"
          ],
          "why": "Na dedilhação pianística das duas mãos, os números vão do 1 (polegar) ao 5 (dedo mínimo)."
        }
      },
      "why": [
        "In standard piano fingering for both hands, numbers count outward from 1 (thumb) to 5 (little finger).",
        "În digitația standard, la ambele mâini, degetele se numerotează de la 1 (degetul mare) la 5 (degetul mic)."
      ]
    }
  ],
  "dyn": [
    {
      "q": [
        "Order these from softest to loudest.",
        "Ordonează de la cel mai încet la cel mai tare."
      ],
      "o": [
        "pp · p · mp · mf · f · ff",
        "p · pp · mf · mp · f · ff",
        "mp · p · pp · f · mf · ff",
        "pp · mp · p · f · mf · ff"
      ],
      "i18n": {
        "en": {
          "q": "Order these from softest to loudest.",
          "o": [
            "pp · p · mp · mf · f · ff",
            "p · pp · mf · mp · f · ff",
            "mp · p · pp · f · mf · ff",
            "pp · mp · p · f · mf · ff"
          ],
          "why": "Dynamics rise from soft p (piano) through mezzo (m) to loud f (forte): pp < p < mp < mf < f < ff."
        },
        "ro": {
          "q": "Ordonează de la cel mai încet la cel mai tare.",
          "o": [
            "pp · p · mp · mf · f · ff",
            "p · pp · mf · mp · f · ff",
            "mp · p · pp · f · mf · ff",
            "pp · mp · p · f · mf · ff"
          ],
          "why": "Nuanțele cresc progresiv de la piano (încet) spre mezzo (moderat) și forte (tare): pp < p < mp < mf < f < ff."
        },
        "es": {
          "q": "Ordena estos términos de menor a mayor intensidad sonora.",
          "o": [
            "pp · p · mp · mf · f · ff",
            "p · pp · mf · mp · f · ff",
            "mp · p · pp · f · mf · ff",
            "pp · mp · p · f · mf · ff"
          ],
          "why": "Las dinámicas ordenadas de menor a mayor intensidad siguen la escala pp < p < mp < mf < f < ff."
        },
        "fr": {
          "q": "Classez ces nuances de la plus douce à la plus forte.",
          "o": [
            "pp · p · mp · mf · f · ff",
            "p · pp · mf · mp · f · ff",
            "mp · p · pp · f · mf · ff",
            "pp · mp · p · f · mf · ff"
          ],
          "why": "Les nuances progressent de pianissimo à fortissimo selon l’ordre pp < p < mp < mf < f < ff."
        },
        "de": {
          "q": "Bringe diese Dynamikstufen in die richtige Reihenfolge von leisester zu lautester:",
          "o": [
            "pp · p · mp · mf · f · ff",
            "p · pp · mf · mp · f · ff",
            "mp · p · pp · f · mf · ff",
            "pp · mp · p · f · mf · ff"
          ],
          "why": "Die Dynamikstufen steigen vom leisesten zum lautesten an: pp < p < mp < mf < f < ff."
        },
        "it": {
          "q": "Qual è l'ordine corretto delle dinamiche dal più piano al più forte?",
          "o": [
            "pp < p < mp < mf < f < ff",
            "p < pp < mf < mp < ff < f",
            "mp < p < pp < mf < f < ff",
            "pp < mp < p < mf < ff < f"
          ],
          "why": "Le indicazioni dinamiche crescono dal più piano al più forte secondo l’ordine pp < p < mp < mf < f < ff."
        },
        "pt-BR": {
          "q": "Ordene estas dinâmicas da mais suave para a mais forte.",
          "o": [
            "pp · p · mp · mf · f · ff",
            "p · pp · mf · mp · f · ff",
            "mp · p · pp · f · mf · ff",
            "pp · mp · p · f · mf · ff"
          ],
          "why": "As dinâmicas crescem do mais suave ao mais forte na ordem pp < p < mp < mf < f < ff."
        }
      },
      "why": [
        "Dynamics rise from soft p (piano) through mezzo (m) to loud f (forte): pp < p < mp < mf < f < ff.",
        "Nuanțele cresc progresiv de la piano (încet) spre mezzo (moderat) și forte (tare): pp < p < mp < mf < f < ff."
      ]
    },
    {
      "q": [
        "“Crescendo” means…",
        "„Crescendo” înseamnă…"
      ],
      "o": [
        [
          "gradually louder",
          "din ce în ce mai tare"
        ],
        [
          "gradually softer",
          "din ce în ce mai încet"
        ],
        [
          "gradually faster",
          "din ce în ce mai repede"
        ],
        [
          "suddenly loud",
          "brusc tare"
        ]
      ],
      "i18n": {
        "en": {
          "q": "“Crescendo” means…",
          "o": [
            "gradually louder",
            "gradually softer",
            "gradually faster",
            "suddenly loud"
          ],
          "why": "Crescendo comes from the Italian “crescere” (to grow), meaning a steady rise in volume."
        },
        "ro": {
          "q": "„Crescendo” înseamnă…",
          "o": [
            "din ce în ce mai tare",
            "din ce în ce mai încet",
            "din ce în ce mai repede",
            "brusc tare"
          ],
          "why": "Crescendo provine din cuvântul italian „crescere” (a crește) și cere o amplificare treptată a volumului."
        },
        "es": {
          "q": "«Crescendo» significa…",
          "o": [
            "gradualmente más fuerte",
            "gradualmente más suave",
            "gradualmente más rápido",
            "súbitamente fuerte"
          ],
          "why": "Crescendo deriva del italiano “crescere” (crecer) y pide aumentar gradualmente el volumen."
        },
        "fr": {
          "q": "« Crescendo » signifie…",
          "o": [
            "de plus en plus fort",
            "de plus en plus doux",
            "de plus en plus rapide",
            "brusquement fort"
          ],
          "why": "Crescendo vient de l’italien « crescere » (grandir) et demande d’augmenter progressivement le volume."
        },
        "de": {
          "q": "Was bedeutet der Begriff „Crescendo“?",
          "o": [
            "allmählich lauter werdend",
            "allmählich leiser werdend",
            "allmählich schneller werdend",
            "plötzlich laut"
          ],
          "why": "Crescendo heißt wörtlich „wachsend“ und verlangt ein allmähliches Lauterwerden."
        },
        "it": {
          "q": "Cosa significa il termine «crescendo» (<)?",
          "o": [
            "Aumentare gradualmente il volume del suono",
            "Diminuire gradualmente il volume",
            "Accelerare il tempo",
            "Rallentare il battito"
          ],
          "why": "Crescendo significa aumentare progressivamente l’intensità sonora."
        },
        "pt-BR": {
          "q": "“Crescendo” significa…",
          "o": [
            "gradualmente mais forte",
            "gradualmente mais suave",
            "gradualmente mais rápido",
            "subitamente forte"
          ],
          "why": "Crescendo vem do italiano (crescer) e indica aumento gradual de volume."
        }
      },
      "why": [
        "Crescendo comes from the Italian “crescere” (to grow), meaning a steady rise in volume.",
        "Crescendo provine din cuvântul italian „crescere” (a crește) și cere o amplificare treptată a volumului."
      ]
    },
    {
      "q": [
        "“sfz” (sforzando) means…",
        "„sfz” (sforzando) înseamnă…"
      ],
      "o": [
        [
          "a sudden strong accent",
          "un accent brusc și puternic"
        ],
        [
          "very soft",
          "foarte încet"
        ],
        [
          "slow down",
          "încetinește"
        ],
        [
          "hold the note",
          "ține nota"
        ]
      ],
      "i18n": {
        "en": {
          "q": "“sfz” (sforzando) means…",
          "o": [
            "a sudden strong accent",
            "very soft",
            "slow down",
            "hold the note"
          ],
          "why": "Sforzando (sfz) marks one note or chord with a sharp, sudden burst of force."
        },
        "ro": {
          "q": "„sfz” (sforzando) înseamnă…",
          "o": [
            "un accent brusc și puternic",
            "foarte încet",
            "încetinește",
            "ține nota"
          ],
          "why": "Sforzando (sfz) cere un accent brusc și energic pe o singură notă sau pe un acord."
        },
        "es": {
          "q": "«sfz» (sforzando) indica…",
          "o": [
            "un acento repentino y enérgico",
            "muy suave",
            "frenar el tempo",
            "mantener la nota"
          ],
          "why": "Sforzando (sfz) marca un acento súbito e intenso sobre una nota o acorde concreto."
        },
        "fr": {
          "q": "« sfz » (sforzando) indique…",
          "o": [
            "un accent soudain et énergique",
            "très doux",
            "ralentir le tempo",
            "tenir la note"
          ],
          "why": "Sforzando (sfz) demande un accent fort et soudain sur une seule note ou un accord."
        },
        "de": {
          "q": "Was bedeutet die Bezeichnung „sfz“ (Sforzando)?",
          "o": [
            "ein plötzlicher, kräftiger Akzent",
            "sehr leise spielen",
            "das Tempo verlangsamen",
            "den Ton lange halten"
          ],
          "why": "Sforzando (sfz) bedeutet „mit plötzlicher Betonung“ auf genau diesem Ton oder Akkord."
        },
        "it": {
          "q": "Cosa indica l'abbreviazione «sfz» (sforzando)?",
          "o": [
            "Un accento improvviso e marcato su una singola nota",
            "Una sfumatura graduale nel silenzio",
            "Un rallentamento del tempo",
            "Una pausa prolungata"
          ],
          "why": "Sforzando (sfz) richiede un accento forte e improvviso su una singola nota o accordo."
        },
        "pt-BR": {
          "q": "“sfz” (sforzando) indica…",
          "o": [
            "um acento súbito e vigoroso",
            "muito suave",
            "reduzir o andamento",
            "sustentar a nota"
          ],
          "why": "Sforzando (sfz) pede um acento súbito e intenso em uma única nota ou acorde."
        }
      },
      "why": [
        "Sforzando (sfz) marks one note or chord with a sharp, sudden burst of force.",
        "Sforzando (sfz) cere un accent brusc și energic pe o singură notă sau pe un acord."
      ]
    },
    {
      "q": [
        "“mf” stands for…",
        "„mf” înseamnă…"
      ],
      "o": [
        [
          "mezzo forte — moderately loud",
          "mezzo forte — moderat de tare"
        ],
        [
          "molto forte — very loud",
          "molto forte — foarte tare"
        ],
        [
          "meno forte — less loud",
          "meno forte — mai puțin tare"
        ],
        [
          "moderately fast",
          "moderat de repede"
        ]
      ],
      "i18n": {
        "en": {
          "q": "“mf” stands for…",
          "o": [
            "mezzo forte — moderately loud",
            "molto forte — very loud",
            "meno forte — less loud",
            "moderately fast"
          ],
          "why": "“Mezzo” means half or moderately, so mezzo forte (mf) sits just louder than mezzo piano and softer than forte."
        },
        "ro": {
          "q": "„mf” înseamnă…",
          "o": [
            "mezzo forte — moderat de tare",
            "molto forte — foarte tare",
            "meno forte — mai puțin tare",
            "moderat de repede"
          ],
          "why": "„Mezzo” înseamnă pe jumătate / moderat, deci mezzo forte (mf) e puțin mai tare decât mezzo piano și mai încet decât forte."
        },
        "es": {
          "q": "«mf» corresponde a…",
          "o": [
            "mezzo forte: moderadamente fuerte",
            "molto forte: muy fuerte",
            "meno forte: menos fuerte",
            "tempo moderadamente rápido"
          ],
          "why": "“Mezzo” significa medio: mezzo forte (mf) es moderadamente fuerte, por debajo de forte."
        },
        "fr": {
          "q": "« mf » correspond à…",
          "o": [
            "mezzo forte — modérément fort",
            "molto forte — très fort",
            "meno forte — moins fort",
            "tempo modérément rapide"
          ],
          "why": "« Mezzo » signifie moyennement : mezzo forte (mf) est modérément fort, juste sous forte."
        },
        "de": {
          "q": "Wofür steht die Abkürzung „mf“?",
          "o": [
            "mezzoforte — mittellaut",
            "molto forte — sehr laut",
            "meno forte — weniger laut",
            "mäßig schnell"
          ],
          "why": "„Mezzo“ heißt „halb“ oder „mittel“: Mezzoforte (mf) ist etwas lauter als mezzopiano und leiser als forte."
        },
        "it": {
          "q": "Cosa prescrive l'indicazione «mezzo forte» (mf)?",
          "o": [
            "Moderatamente forte",
            "Il massimo volume possibile",
            "Estremamente piano",
            "Esattamente come il piano"
          ],
          "why": "“Mezzo” significa moderatamente: mezzo forte (mf) indica un suono moderatamente forte."
        },
        "pt-BR": {
          "q": "“mf” significa…",
          "o": [
            "mezzo forte — moderadamente forte",
            "molto forte — muito forte",
            "meno forte — menos forte",
            "andamento moderadamente rápido"
          ],
          "why": "“Mezzo” significa moderadamente: mezzo forte (mf) é moderadamente forte, logo abaixo de forte."
        }
      },
      "why": [
        "“Mezzo” means half or moderately, so mezzo forte (mf) sits just louder than mezzo piano and softer than forte.",
        "„Mezzo” înseamnă pe jumătate / moderat, deci mezzo forte (mf) e puțin mai tare decât mezzo piano și mai încet decât forte."
      ]
    }
  ],
  "rh": [
    {
      "q": [
        "How many quarter notes fill a 4/4 bar?",
        "Câte pătrimi umplu o măsură de 4/4?"
      ],
      "o": [
        "4",
        "2",
        "3",
        "8"
      ],
      "i18n": {
        "en": {
          "q": "How many quarter notes fill a 4/4 bar?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "In 4/4 time, the top 4 gives the number of beats per bar and the bottom 4 sets the quarter note as one beat."
        },
        "ro": {
          "q": "Câte pătrimi umplu o măsură de 4/4?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "În măsura 4/4, cifra de sus (4) arată numărul de timpi din măsură, iar cea de jos (4) stabilește pătrimea ca unitate de timp."
        },
        "es": {
          "q": "¿Cuántas negras completan un compás de 4/4?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "En el compás de 4/4, el numerador indica 4 pulsos por compás y el denominador 4 asigna la negra a cada tiempo."
        },
        "fr": {
          "q": "Combien de noires remplissent une mesure à 4/4 ?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "En 4/4, le chiffre du haut compte 4 temps par mesure et le 4 du bas fixe la noire comme unité de temps."
        },
        "de": {
          "q": "Wie viele Viertelnoten füllen einen vollen 4/4-Takt?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "Im 4/4-Takt gibt die obere 4 die Anzahl der Schläge pro Takt an und die untere 4 die Viertelnote als Zählzeit."
        },
        "it": {
          "q": "Quante semiminime riempiono una battuta di 4/4?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "Nel tempo 4/4 il numeratore indica 4 battiti per battuta e il 4 inferiore sceglie la semiminima come unità di battito."
        },
        "pt-BR": {
          "q": "Quantas semínimas preenchem um compasso 4/4?",
          "o": [
            "4",
            "2",
            "3",
            "8"
          ],
          "why": "No compasso 4/4, o 4 superior indica 4 tempos por compasso e o 4 inferior define a semínima como pulso."
        }
      },
      "why": [
        "In 4/4 time, the top 4 gives the number of beats per bar and the bottom 4 sets the quarter note as one beat.",
        "În măsura 4/4, cifra de sus (4) arată numărul de timpi din măsură, iar cea de jos (4) stabilește pătrimea ca unitate de timp."
      ]
    },
    {
      "q": [
        "A dotted half note lasts…",
        "O doime cu punct durează…"
      ],
      "o": [
        [
          "3 beats",
          "3 timpi"
        ],
        [
          "2 beats",
          "2 timpi"
        ],
        [
          "2½ beats",
          "2½ timpi"
        ],
        [
          "4 beats",
          "4 timpi"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A dotted half note lasts…",
          "o": [
            "3 beats",
            "2 beats",
            "2½ beats",
            "4 beats"
          ],
          "why": "A dot adds half of a note’s value: a half note (2 beats) + half of 2 (1) = 3 beats."
        },
        "ro": {
          "q": "O doime cu punct durează…",
          "o": [
            "3 timpi",
            "2 timpi",
            "2½ timpi",
            "4 timpi"
          ],
          "why": "Punctul mărește durata cu jumătate: doimea (2 timpi) + jumătatea ei (1 timp) = 3 timpi."
        },
        "es": {
          "q": "Una blanca con puntillo dura…",
          "o": [
            "3 pulsos",
            "2 pulsos",
            "2½ pulsos",
            "4 pulsos"
          ],
          "why": "El puntillo añade la mitad del valor: blanca (2 pulsos) + su mitad (1) = 3 pulsos."
        },
        "fr": {
          "q": "Une blanche pointée dure…",
          "o": [
            "3 temps",
            "2 temps",
            "2½ temps",
            "4 temps"
          ],
          "why": "Le point prolonge la note de la moitié de sa valeur : blanche (2 temps) + 1 = 3 temps."
        },
        "de": {
          "q": "Wie viele Schläge dauert eine punktierte halbe Note im 4/4-Takt?",
          "o": [
            "3 Schläge",
            "2 Schläge",
            "2½ Schläge",
            "4 Schläge"
          ],
          "why": "Ein Punkt verlängert die Note um die Hälfte: Halbe Note (2 Schläge) + 1 Schlag = 3 Schläge."
        },
        "it": {
          "q": "Una minima col punto dura…",
          "o": [
            "3 battiti",
            "2 battiti",
            "2½ battiti",
            "4 battiti"
          ],
          "why": "Il punto aggiunge metà valore alla nota: minima (2 battiti) + la sua metà (1) = 3 battiti."
        },
        "pt-BR": {
          "q": "Uma mínima pontuada dura…",
          "o": [
            "3 tempos",
            "2 tempos",
            "2½ tempos",
            "4 tempos"
          ],
          "why": "O ponto aumenta metade do valor da figura: mínima (2 tempos) + metade (1) = 3 tempos."
        }
      },
      "why": [
        "A dot adds half of a note’s value: a half note (2 beats) + half of 2 (1) = 3 beats.",
        "Punctul mărește durata cu jumătate: doimea (2 timpi) + jumătatea ei (1 timp) = 3 timpi."
      ]
    },
    {
      "q": [
        "Listen: which metre is this?",
        "Ascultă: ce măsură este?"
      ],
      "hear": "beat:3",
      "o": [
        [
          "3/4 (waltz)",
          "3/4 (vals)"
        ],
        [
          "4/4",
          "4/4"
        ],
        [
          "2/4",
          "2/4"
        ],
        [
          "6/8",
          "6/8"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: which metre is this?",
          "o": [
            "3/4 (waltz)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "3/4 groups beats into “ONE-two-three”, giving waltzes their asymmetric lilting sway."
        },
        "ro": {
          "q": "Ascultă: ce măsură este?",
          "o": [
            "3/4 (vals)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "Măsura de 3/4 grupează timpii în „UNU-doi-trei”, creând balansul caracteristic valsului."
        },
        "es": {
          "q": "Escucha atentamente: ¿qué compás es?",
          "o": [
            "3/4 (vals)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "El compás de 3/4 agrupa los pulsos en “UN-dos-tres”, dando el balanceo típico del vals."
        },
        "fr": {
          "q": "Écoutez attentivement : de quelle mesure s’agit-il ?",
          "o": [
            "3/4 (valse)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "Le 3/4 regroupe la pulsation par trois (« UN-deux-trois »), typique de l’élan de la valse."
        },
        "de": {
          "q": "Höre genau hin: Welche Taktart erklingt hier?",
          "o": [
            "3/4 (Walzer)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "Der 3/4-Takt bündelt drei Schläge („EINS-zwei-drei“) zum typischen Walzerschwung."
        },
        "it": {
          "q": "Ascolta: qual è la misura?",
          "o": [
            "3/4 (valzer)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "Il 3/4 raggruppa gli accenti in “UNO-due-tre”, generando l’andamento danzante del valzer."
        },
        "pt-BR": {
          "q": "Ouça com atenção: qual é a fórmula de compasso?",
          "o": [
            "3/4 (valsa)",
            "4/4",
            "2/4",
            "6/8"
          ],
          "why": "O compasso 3/4 agrupa os tempos em “UM-dois-três”, criando o balanço característico da valsa."
        }
      },
      "why": [
        "3/4 groups beats into “ONE-two-three”, giving waltzes their asymmetric lilting sway.",
        "Măsura de 3/4 grupează timpii în „UNU-doi-trei”, creând balansul caracteristic valsului."
      ]
    },
    {
      "q": [
        "In 4/4, which beats are usually strongest?",
        "În 4/4, care timpi sunt de obicei cei mai tari?"
      ],
      "o": [
        [
          "1 (and 3)",
          "1 (și 3)"
        ],
        [
          "2 and 4",
          "2 și 4"
        ],
        [
          "only 4",
          "doar 4"
        ],
        [
          "all equal",
          "toți la fel"
        ]
      ],
      "i18n": {
        "en": {
          "q": "In 4/4, which beats are usually strongest?",
          "o": [
            "1 (and 3)",
            "2 and 4",
            "only 4",
            "all equal"
          ],
          "why": "Beat 1 carries the primary metric weight and beat 3 carries a secondary stress, leaving beats 2 and 4 weaker."
        },
        "ro": {
          "q": "În 4/4, care timpi sunt de obicei cei mai tari?",
          "o": [
            "1 (și 3)",
            "2 și 4",
            "doar 4",
            "toți la fel"
          ],
          "why": "Timpul 1 poartă accentul principal, iar timpul 3 un accent secundar; timpii 2 și 4 rămân slabi."
        },
        "es": {
          "q": "En el compás de 4/4, ¿qué pulsos suelen ser los más fuertes?",
          "o": [
            "1 (y 3)",
            "2 y 4",
            "únicamente el 4",
            "todos por igual"
          ],
          "why": "El pulso 1 lleva el acento fuerte principal y el 3 un acento semifuerte, mientras 2 y 4 son débiles."
        },
        "fr": {
          "q": "En 4/4, quels temps sont généralement les plus forts ?",
          "o": [
            "1 (et 3)",
            "2 et 4",
            "uniquement le 4",
            "tous égaux"
          ],
          "why": "Le temps 1 porte l’appui principal et le temps 3 un appui secondaire ; les temps 2 et 4 sont faibles."
        },
        "de": {
          "q": "Welche Zählzeiten sind im 4/4-Takt üblicherweise am stärksten betont?",
          "o": [
            "1 (und etwas schwächer 3)",
            "2 und 4",
            "ausschließlich 4",
            "alle Schläge vollkommen gleich"
          ],
          "why": "Zählzeit 1 ist die Hauptbetonung und Zählzeit 3 die Nebenbetonung; 2 und 4 bleiben unbetont."
        },
        "it": {
          "q": "In 4/4, quali battiti sono di solito i più forti?",
          "o": [
            "1 (e 3)",
            "2 e 4",
            "solo il 4",
            "tutti uguali"
          ],
          "why": "Il primo battito porta l’accento principale e il terzo un accento secondario; il 2 e il 4 restano più deboli."
        },
        "pt-BR": {
          "q": "Em 4/4, quais tempos costumam ser os mais fortes?",
          "o": [
            "1 (e 3)",
            "2 e 4",
            "apenas o 4",
            "todos iguais"
          ],
          "why": "O tempo 1 recebe o acento principal e o tempo 3 um acento secundário, deixando 2 e 4 fracos."
        }
      },
      "why": [
        "Beat 1 carries the primary metric weight and beat 3 carries a secondary stress, leaving beats 2 and 4 weaker.",
        "Timpul 1 poartă accentul principal, iar timpul 3 un accent secundar; timpii 2 și 4 rămân slabi."
      ]
    }
  ],
  "rh2": [
    {
      "q": [
        "A triplet fits three notes into the time of…",
        "Un triolet cuprinde trei note în durata a…"
      ],
      "o": [
        [
          "two of the same value",
          "două de aceeași valoare"
        ],
        [
          "four",
          "patru"
        ],
        [
          "one dotted",
          "una cu punct"
        ],
        [
          "three",
          "trei"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A triplet fits three notes into the time of…",
          "o": [
            "two of the same value",
            "four",
            "one dotted",
            "three"
          ],
          "why": "A triplet divides a beat or two-note span equally into 3 instead of the usual 2."
        },
        "ro": {
          "q": "Un triolet cuprinde trei note în durata a…",
          "o": [
            "două de aceeași valoare",
            "patru",
            "una cu punct",
            "trei"
          ],
          "why": "Trioletul împarte în 3 părți egale o durată care se divizează normal în 2."
        },
        "es": {
          "q": "Un tresillo introduce tres notas en el tiempo equivalente a…",
          "o": [
            "dos notas del mismo valor",
            "cuatro notas",
            "una nota con puntillo",
            "tres notas"
          ],
          "why": "El tresillo reparte tres notas iguales donde normalmente caben dos del mismo valor."
        },
        "fr": {
          "q": "Un triolet fait entrer trois notes dans la durée de…",
          "o": [
            "deux notes de même valeur",
            "quatre",
            "une note pointée",
            "trois"
          ],
          "why": "Le triolet place trois notes égales dans la durée normale de deux figures identiques."
        },
        "de": {
          "q": "Eine Triole verteilt drei Noten auf die Zeitdauer von …",
          "o": [
            "zwei Noten desselben Wertes",
            "vier Noten",
            "einer punktierten Note",
            "drei Noten"
          ],
          "why": "Eine Triole teilt eine Zeitspanne gleichmäßig in 3 statt regulär in 2 gleiche Notenwerte."
        },
        "it": {
          "q": "Una terzina inserisce tre note nel tempo di…",
          "o": [
            "due dello stesso valore",
            "quattro",
            "una col punto",
            "tre"
          ],
          "why": "La terzina inserisce tre note uguali nella durata normalmente occupata da due dello stesso valore."
        },
        "pt-BR": {
          "q": "Uma tercina acomoda três notas no tempo equivalente a…",
          "o": [
            "duas figuras de mesmo valor",
            "quatro",
            "uma figura pontuada",
            "três"
          ],
          "why": "A tercina divide em 3 notas iguais o tempo em que normalmente caberiam 2 da mesma figura."
        }
      },
      "why": [
        "A triplet divides a beat or two-note span equally into 3 instead of the usual 2.",
        "Trioletul împarte în 3 părți egale o durată care se divizează normal în 2."
      ]
    },
    {
      "q": [
        "6/8 is usually felt in…",
        "6/8 se simte de obicei în…"
      ],
      "o": [
        [
          "2 dotted-quarter beats",
          "2 timpi de pătrime cu punct"
        ],
        [
          "6 equal quarter beats",
          "6 timpi de pătrime"
        ],
        [
          "3 beats",
          "3 timpi"
        ],
        [
          "4 beats",
          "4 timpi"
        ]
      ],
      "i18n": {
        "en": {
          "q": "6/8 is usually felt in…",
          "o": [
            "2 dotted-quarter beats",
            "6 equal quarter beats",
            "3 beats",
            "4 beats"
          ],
          "why": "6/8 is a compound duple metre: six eighths group into 2 main pulses of a dotted quarter note each."
        },
        "ro": {
          "q": "6/8 se simte de obicei în…",
          "o": [
            "2 timpi de pătrime cu punct",
            "6 timpi de pătrime",
            "3 timpi",
            "4 timpi"
          ],
          "why": "6/8 este o măsură compusă binară: șase optimi se grupează în 2 timpi principali de pătrime cu punct."
        },
        "es": {
          "q": "El compás de 6/8 se percibe habitualmente con…",
          "o": [
            "2 pulsos de negra con puntillo",
            "6 pulsos iguales de negra",
            "3 pulsos",
            "4 pulsos"
          ],
          "why": "6/8 es un compás binario compuesto: seis corcheas se sienten en 2 pulsos principales de negra con puntillo."
        },
        "fr": {
          "q": "La mesure à 6/8 est habituellement ressentie à…",
          "o": [
            "2 pulsations de noire pointée",
            "6 pulsations égales de noire",
            "3 temps",
            "4 temps"
          ],
          "why": "Le 6/8 est une mesure binaire composée : six croches s’organisent en 2 temps principaux à la noire pointée."
        },
        "de": {
          "q": "Ein 6/8-Takt wird im Regelfall empfunden als …",
          "o": [
            "2 Schläge zu je einer punktierten Viertel",
            "6 gleichförmige Viertelschläge",
            "3 Schläge",
            "4 Schläge"
          ],
          "why": "Der 6/8-Takt ist zusammengesetzt zweizeitig: Sechs Achtel gruppieren sich zu 2 Hauptschlägen von je einer punktierten Viertelnote."
        },
        "it": {
          "q": "Il 6/8 si sente di solito in…",
          "o": [
            "2 battiti di semiminima col punto",
            "6 battiti uguali di semiminima",
            "3 battiti",
            "4 battiti"
          ],
          "why": "Il 6/8 è un tempo binario composto: sei crome si raggruppano in 2 battiti principali di semiminima col punto."
        },
        "pt-BR": {
          "q": "O compasso 6/8 é normalmente sentido em…",
          "o": [
            "2 pulsos de semínima pontuada",
            "6 pulsos iguais de semínima",
            "3 tempos",
            "4 tempos"
          ],
          "why": "O 6/8 é um compasso binário composto: seis colcheias se agrupam em 2 pulsos de semínima pontuada."
        }
      },
      "why": [
        "6/8 is a compound duple metre: six eighths group into 2 main pulses of a dotted quarter note each.",
        "6/8 este o măsură compusă binară: șase optimi se grupează în 2 timpi principali de pătrime cu punct."
      ]
    },
    {
      "q": [
        "Syncopation means…",
        "Sincopa înseamnă…"
      ],
      "o": [
        [
          "accenting a weak beat or off-beat",
          "accentuarea unui timp slab sau a contratimpului"
        ],
        [
          "playing faster",
          "a cânta mai repede"
        ],
        [
          "a long rest",
          "o pauză lungă"
        ],
        [
          "a key change",
          "o schimbare de tonalitate"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Syncopation means…",
          "o": [
            "accenting a weak beat or off-beat",
            "playing faster",
            "a long rest",
            "a key change"
          ],
          "why": "Syncopation shifts stress away from the expected downbeat onto weak beats or between beats."
        },
        "ro": {
          "q": "Sincopa înseamnă…",
          "o": [
            "accentuarea unui timp slab sau a contratimpului",
            "a cânta mai repede",
            "o pauză lungă",
            "o schimbare de tonalitate"
          ],
          "why": "Sincopa mută accentul ritmic de pe timpii tari pe timpi slabi sau contratimpi."
        },
        "es": {
          "q": "Una síncopa consiste en…",
          "o": [
            "acentuar un pulso débil o a contratiempo",
            "acelerar el tempo",
            "un silencio prolongado",
            "un cambio de tonalidad"
          ],
          "why": "La síncopa desplaza el énfasis rítmico desde los pulsos fuertes hacia partes débiles o contratiempos."
        },
        "fr": {
          "q": "Une syncope consiste à…",
          "o": [
            "accentuer un temps faible ou un contretemps",
            "jouer plus vite",
            "observer un long silence",
            "changer de tonalité"
          ],
          "why": "La syncope déplace l’accent rythmique des temps forts vers des temps faibles ou contretemps."
        },
        "de": {
          "q": "Was versteht man unter einer Synkope?",
          "o": [
            "die Betonung eines schwachen Taktteils oder Offbeats",
            "ein rasches Beschleunigen",
            "eine ausgedehnte Generalpause",
            "einen Tonartwechsel"
          ],
          "why": "Eine Synkope verlagert die Betonung von den erwarteten schweren Zählzeiten auf leichte Taktteile."
        },
        "it": {
          "q": "La sincope significa…",
          "o": [
            "accentare un tempo debole o un levare",
            "suonare più veloce",
            "una lunga pausa",
            "un cambio di tonalità"
          ],
          "why": "La sincope sposta l’accento ritmico dai battiti forti attesi verso tempi deboli o in levare."
        },
        "pt-BR": {
          "q": "Síncope significa…",
          "o": [
            "acentuar um tempo fraco ou contratempo",
            "tocar mais rápido",
            "uma pausa longa",
            "mudança de tonalidade"
          ],
          "why": "A síncope desloca o acento rítmico dos tempos fortes esperados para tempos fracos ou contratempos."
        }
      },
      "why": [
        "Syncopation shifts stress away from the expected downbeat onto weak beats or between beats.",
        "Sincopa mută accentul ritmic de pe timpii tari pe timpi slabi sau contratimpi."
      ]
    },
    {
      "q": [
        "Which tempo is slowest?",
        "Care tempo e cel mai lent?"
      ],
      "o": [
        "Largo",
        "Andante",
        "Allegro",
        "Presto"
      ],
      "i18n": {
        "en": {
          "q": "Which tempo is slowest?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo (“broad”) marks a very slow tempo; Andante walks comfortably, and Allegro/Presto are fast."
        },
        "ro": {
          "q": "Care tempo e cel mai lent?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo („larg”) indică un tempo foarte lent; Andante este moderat, iar Allegro și Presto sunt repezi."
        },
        "es": {
          "q": "¿Cuál de estos tempos es el más lento?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo (“amplio”) indica un tempo muy lento; Andante es moderado, mientras Allegro y Presto son rápidos."
        },
        "fr": {
          "q": "Quel tempo est le plus lent ?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo (« large ») désigne un tempo très lent ; Andante marche modérément, et Allegro/Presto sont vifs."
        },
        "de": {
          "q": "Welche dieser Tempoangaben bezeichnet das langsamste Tempo?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo („breit“) steht für ein sehr langsames Tempo; Andante geht ruhig, Allegro und Presto sind schnell."
        },
        "it": {
          "q": "Quale andamento è il più lento?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo indica un tempo molto lento; Andante è moderato, mentre Allegro e Presto sono veloci."
        },
        "pt-BR": {
          "q": "Qual destes andamentos é o mais lento?",
          "o": [
            "Largo",
            "Andante",
            "Allegro",
            "Presto"
          ],
          "why": "Largo (“amplo”) marca um andamento muito lento; Andante é moderado e Allegro/Presto são rápidos."
        }
      },
      "why": [
        "Largo (“broad”) marks a very slow tempo; Andante walks comfortably, and Allegro/Presto are fast.",
        "Largo („larg”) indică un tempo foarte lent; Andante este moderat, iar Allegro și Presto sunt repezi."
      ]
    },
    {
      "q": [
        "“Ritardando” means…",
        "„Ritardando” înseamnă…"
      ],
      "o": [
        [
          "gradually slower",
          "din ce în ce mai rar"
        ],
        [
          "gradually faster",
          "din ce în ce mai repede"
        ],
        [
          "back to the first tempo",
          "revino la tempoul inițial"
        ],
        [
          "very fast",
          "foarte repede"
        ]
      ],
      "i18n": {
        "en": {
          "q": "“Ritardando” means…",
          "o": [
            "gradually slower",
            "gradually faster",
            "back to the first tempo",
            "very fast"
          ],
          "why": "Ritardando (rit.) signals a gradual slowing down, often before a cadence or ending."
        },
        "ro": {
          "q": "„Ritardando” înseamnă…",
          "o": [
            "din ce în ce mai rar",
            "din ce în ce mai repede",
            "revino la tempoul inițial",
            "foarte repede"
          ],
          "why": "Ritardando (rit.) cere o rărire treptată a tempoului, frecvent la sfârșit de frază sau cadență."
        },
        "es": {
          "q": "«Ritardando» significa…",
          "o": [
            "frenar gradualmente la velocidad",
            "acelerar gradualmente",
            "regresar al tempo inicial",
            "muy rápido"
          ],
          "why": "Ritardando (rit.) indica disminuir el tempo progresivamente, a menudo al cerrar una frase."
        },
        "fr": {
          "q": "« Ritardando » signifie…",
          "o": [
            "ralentir progressivement le tempo",
            "accélérer progressivement",
            "revenir au premier tempo",
            "très rapide"
          ],
          "why": "Ritardando (rit.) demande de ralentir graduellement le tempo, souvent avant une cadence."
        },
        "de": {
          "q": "Was bedeutet die Angabe „Ritardando“?",
          "o": [
            "allmählich langsamer werdend",
            "allmählich schneller werdend",
            "zurück zum Anfangstempo",
            "sehr rasch"
          ],
          "why": "Ritardando (rit.) bedeutet schrittweises Langsamerwerden, meist vor Phrasenenden oder Kadenzen."
        },
        "it": {
          "q": "«Ritardando» significa…",
          "o": [
            "rallentando gradualmente",
            "accelerando gradualmente",
            "tornare al primo tempo",
            "velocissimo"
          ],
          "why": "Ritardando (rit.) prescrive un rallentamento graduale, spesso in prossimità di una cadenza."
        },
        "pt-BR": {
          "q": "“Ritardando” significa…",
          "o": [
            "reduzir gradualmente a velocidade",
            "acelerar gradualmente",
            "retornar ao andamento inicial",
            "muito rápido"
          ],
          "why": "Ritardando (rit.) pede uma desaceleração gradual, comum antes de cadências ou finais de frase."
        }
      },
      "why": [
        "Ritardando (rit.) signals a gradual slowing down, often before a cadence or ending.",
        "Ritardando (rit.) cere o rărire treptată a tempoului, frecvent la sfârșit de frază sau cadență."
      ]
    }
  ],
  "iv": [
    {
      "q": [
        "Listen: name the interval.",
        "Ascultă: numește intervalul."
      ],
      "hear": "iv:60:7",
      "o": [
        [
          "Perfect 5th",
          "Cvintă perfectă"
        ],
        [
          "Major 3rd",
          "Terță mare"
        ],
        [
          "Perfect 4th",
          "Cvartă perfectă"
        ],
        [
          "Octave",
          "Octavă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: name the interval.",
          "o": [
            "Perfect 5th",
            "Major 3rd",
            "Perfect 4th",
            "Octave"
          ],
          "why": "A perfect 5th spans 7 semitones and sounds wide, hollow, and rock-steady (think Star Wars opening)."
        },
        "ro": {
          "q": "Ascultă: numește intervalul.",
          "o": [
            "Cvintă perfectă",
            "Terță mare",
            "Cvartă perfectă",
            "Octavă"
          ],
          "why": "Cvinta perfectă are 7 semitonuri și sună deschis, pur și stabil (ca începutul temei Star Wars)."
        },
        "es": {
          "q": "Escucha atentamente: identifica el intervalo.",
          "o": [
            "Quinta justa",
            "Tercera mayor",
            "Cuarta justa",
            "Octava"
          ],
          "why": "La quinta justa abarca 7 semitonos y suena abierta y muy estable (como el inicio de Star Wars)."
        },
        "fr": {
          "q": "Écoutez attentivement : nommez cet intervalle.",
          "o": [
            "Quinte juste",
            "Tierce majeure",
            "Quarte juste",
            "Octave"
          ],
          "why": "La quinte juste couvre 7 demi-tons et sonne ouverte, pure et stable (comme l’ouverture de Star Wars)."
        },
        "de": {
          "q": "Höre hin: Welches Intervall erklingt?",
          "o": [
            "Reine Quinte",
            "Große Terz",
            "Reine Quarte",
            "Oktave"
          ],
          "why": "Die reine Quinte umfasst 7 Halbtöne und klingt offen, klar und stabil (wie der Beginn von Star Wars)."
        },
        "it": {
          "q": "Ascolta: riconosci l'intervallo.",
          "o": [
            "Quinta giusta",
            "Terza maggiore",
            "Quarta giusta",
            "Ottava"
          ],
          "why": "La quinta giusta copre 7 semitoni e suona aperta, vuota e molto stabile (come l’inizio di Star Wars)."
        },
        "pt-BR": {
          "q": "Ouça com atenção: identifique o intervalo.",
          "o": [
            "Quinta justa",
            "Terça maior",
            "Quarta justa",
            "Oitava"
          ],
          "why": "A quinta justa tem 7 semitons e soa aberta e muito estável (como a abertura de Star Wars)."
        }
      },
      "why": [
        "A perfect 5th spans 7 semitones and sounds wide, hollow, and rock-steady (think Star Wars opening).",
        "Cvinta perfectă are 7 semitonuri și sună deschis, pur și stabil (ca începutul temei Star Wars)."
      ]
    },
    {
      "q": [
        "How many semitones in a major 3rd?",
        "Câte semitonuri are o terță mare?"
      ],
      "o": [
        "4",
        "3",
        "5",
        "2"
      ],
      "i18n": {
        "en": {
          "q": "How many semitones in a major 3rd?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "Count half steps from bottom to top: a minor 3rd is 3 semitones and a major 3rd is 4 semitones (C → E)."
        },
        "ro": {
          "q": "Câte semitonuri are o terță mare?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "De la sunetul grav la cel acut sunt 4 semitonuri pentru terța mare (Do → Mi), față de 3 pentru terța mică."
        },
        "es": {
          "q": "¿Cuántos semitonos contiene una tercera mayor?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "De la nota grave a la aguda hay 4 semitonos en la tercera mayor (Do → Mi), frente a 3 en la menor."
        },
        "fr": {
          "q": "Combien de demi-tons compte une tierce majeure ?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "Entre les deux notes, une tierce majeure compte 4 demi-tons (Do → Mi), contre 3 pour une tierce mineure."
        },
        "de": {
          "q": "Wie viele Halbtöne umfasst eine große Terz?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "Eine große Terz umfasst 4 Halbtöne (z. B. C → E), eine kleine Terz 3 Halbtöne."
        },
        "it": {
          "q": "Quanti semitoni ha una terza maggiore?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "Una terza maggiore misura 4 semitoni (es. Do → Mi), mentre una terza minore ne misura 3."
        },
        "pt-BR": {
          "q": "Quantos semitons existem em uma terça maior?",
          "o": [
            "4",
            "3",
            "5",
            "2"
          ],
          "why": "Uma terça maior tem 4 semitons (Dó → Mi), contra 3 semitons da terça menor."
        }
      },
      "why": [
        "Count half steps from bottom to top: a minor 3rd is 3 semitones and a major 3rd is 4 semitones (C → E).",
        "De la sunetul grav la cel acut sunt 4 semitonuri pentru terța mare (Do → Mi), față de 3 pentru terța mică."
      ]
    },
    {
      "q": [
        "C up to A is a…",
        "De la Do în sus la La este o…"
      ],
      "o": [
        [
          "major 6th",
          "sextă mare"
        ],
        [
          "minor 6th",
          "sextă mică"
        ],
        [
          "perfect 5th",
          "cvintă perfectă"
        ],
        [
          "major 7th",
          "septimă mare"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C up to A is a…",
          "o": [
            "major 6th",
            "minor 6th",
            "perfect 5th",
            "major 7th"
          ],
          "why": "Counting letters C–D–E–F–G–A gives a 6th, and 9 semitones confirms a major 6th."
        },
        "ro": {
          "q": "De la Do în sus la La este o…",
          "o": [
            "sextă mare",
            "sextă mică",
            "cvintă perfectă",
            "septimă mare"
          ],
          "why": "Numărând treptele Do–Re–Mi–Fa–Sol–La obținem o sextă, iar cele 9 semitonuri confirmă sexta mare."
        },
        "es": {
          "q": "De Do (C) hacia arriba hasta La (A) hay una…",
          "o": [
            "sexta mayor",
            "sexta menor",
            "quinta justa",
            "séptima mayor"
          ],
          "why": "Contando las notas Do–Re–Mi–Fa–Sol–La resulta una sexta, y 9 semitonos confirman la sexta mayor."
        },
        "fr": {
          "q": "De do en montant jusqu’à la, il s’agit d’une…",
          "o": [
            "sixte majeure",
            "sixte mineure",
            "quinte juste",
            "septième majeure"
          ],
          "why": "En comptant six degrés (Do à La) sur 9 demi-tons, on obtient une sixte majeure."
        },
        "de": {
          "q": "Der Abstand von C aufwärts nach A ist eine …",
          "o": [
            "große Sexte",
            "kleine Sexte",
            "reine Quinte",
            "große Septime"
          ],
          "why": "Sechs Tonstufen von C bis A ergeben eine Sexte; 9 Halbtöne bestimmen sie als große Sexte."
        },
        "it": {
          "q": "Da Do a La c’è una…",
          "o": [
            "sesta maggiore",
            "sesta minore",
            "quinta giusta",
            "settima maggiore"
          ],
          "why": "Contando sei gradi da Do a La e misurando 9 semitoni si ottiene una sesta maggiore."
        },
        "pt-BR": {
          "q": "De Dó (C) subindo até Lá (A) temos uma…",
          "o": [
            "sexta maior",
            "sexta menor",
            "quinta justa",
            "sétima maior"
          ],
          "why": "Contando seis graus de Dó a Lá em 9 semitons, temos uma sexta maior."
        }
      },
      "why": [
        "Counting letters C–D–E–F–G–A gives a 6th, and 9 semitones confirms a major 6th.",
        "Numărând treptele Do–Re–Mi–Fa–Sol–La obținem o sextă, iar cele 9 semitonuri confirmă sexta mare."
      ]
    },
    {
      "q": [
        "Listen: name the interval.",
        "Ascultă: numește intervalul."
      ],
      "hear": "iv:60:3",
      "o": [
        [
          "Minor 3rd",
          "Terță mică"
        ],
        [
          "Major 3rd",
          "Terță mare"
        ],
        [
          "Major 2nd",
          "Secundă mare"
        ],
        [
          "Perfect 4th",
          "Cvartă perfectă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: name the interval.",
          "o": [
            "Minor 3rd",
            "Major 3rd",
            "Major 2nd",
            "Perfect 4th"
          ],
          "why": "At 3 semitones wide, a minor 3rd brings an immediate darker, lyrical color compared to a major 3rd."
        },
        "ro": {
          "q": "Ascultă: numește intervalul.",
          "o": [
            "Terță mică",
            "Terță mare",
            "Secundă mare",
            "Cvartă perfectă"
          ],
          "why": "Cu 3 semitonuri, terța mică are o culoare mai umbrită și lirică față de terța mare."
        },
        "es": {
          "q": "Escucha atentamente: identifica el intervalo.",
          "o": [
            "Tercera menor",
            "Tercera mayor",
            "Segunda mayor",
            "Cuarta justa"
          ],
          "why": "Con 3 semitonos, la tercera menor aporta un color más oscuro y lírico frente a la tercera mayor."
        },
        "fr": {
          "q": "Écoutez attentivement : nommez cet intervalle.",
          "o": [
            "Tierce mineure",
            "Tierce majeure",
            "Seconde majeure",
            "Quarte juste"
          ],
          "why": "Large de 3 demi-tons, la tierce mineure sonne plus sombre et mélancolique que la tierce majeure."
        },
        "de": {
          "q": "Höre hin: Welches Intervall erklingt?",
          "o": [
            "Kleine Terz",
            "Große Terz",
            "Große Sekunde",
            "Reine Quarte"
          ],
          "why": "Mit 3 Halbtönen klingt die kleine Terz merklich dunkler und wehmütiger als die große Terz."
        },
        "it": {
          "q": "Ascolta: riconosci l'intervallo.",
          "o": [
            "Terza minore",
            "Terza maggiore",
            "Seconda maggiore",
            "Quarta giusta"
          ],
          "why": "Ampia 3 semitoni, la terza minore porta subito una tinta più scura e raccolta rispetto alla maggiore."
        },
        "pt-BR": {
          "q": "Ouça com atenção: identifique o intervalo.",
          "o": [
            "Terça menor",
            "Terça maior",
            "Segunda maior",
            "Quarta justa"
          ],
          "why": "Com 3 semitons, a terça menor traz imediatamente uma cor mais sombria e lírica que a terça maior."
        }
      },
      "why": [
        "At 3 semitones wide, a minor 3rd brings an immediate darker, lyrical color compared to a major 3rd.",
        "Cu 3 semitonuri, terța mică are o culoare mai umbrită și lirică față de terța mare."
      ]
    },
    {
      "q": [
        "Play a perfect 5th up from D (D then A).",
        "Cântă o cvintă perfectă de la Re în sus (Re apoi La)."
      ],
      "seq": [
        2,
        9
      ],
      "stepDiff": [
        7
      ],
      "i18n": {
        "en": {
          "q": "Play a perfect 5th up from D (D then A).",
          "o": null,
          "why": "D up to A covers 5 letters (D–E–F–G–A) and 7 semitones — a perfect 5th."
        },
        "ro": {
          "q": "Cântă o cvintă perfectă de la Re în sus (Re apoi La).",
          "o": null,
          "why": "De la Re la La sunt 5 trepte (Re–Mi–Fa–Sol–La) și 7 semitonuri — o cvintă perfectă."
        },
        "es": {
          "q": "Toca una quinta justa ascendente desde Re (D): Re y luego La (D y luego A).",
          "why": "De Re a La hay 5 grados (Re–Mi–Fa–Sol–La) y 7 semitonos: una quinta justa."
        },
        "fr": {
          "q": "Jouez une quinte juste ascendante à partir de ré : ré puis la.",
          "why": "De Ré à La, on compte 5 degrés (Ré–Mi–Fa–Sol–La) et 7 demi-tons : une quinte juste."
        },
        "de": {
          "q": "Spiele eine reine Quinte aufwärts von D (zuerst D, dann A).",
          "why": "Von D nach A sind es 5 Stufen und 7 Halbtöne — eine reine Quinte."
        },
        "it": {
          "q": "Suona una quinta giusta ascendente a partire da Re (prima Re, poi La).",
          "why": "Da Re a La ci sono 5 gradi (Re–Mi–Fa–Sol–La) e 7 semitoni: una quinta giusta."
        },
        "pt-BR": {
          "q": "Toque uma quinta justa ascendente a partir de Ré (D): Ré e depois Lá.",
          "why": "De Ré a Lá são 5 graus (Ré–Mi–Fá–Sol–Lá) e 7 semitons — uma quinta justa."
        }
      },
      "why": [
        "D up to A covers 5 letters (D–E–F–G–A) and 7 semitones — a perfect 5th.",
        "De la Re la La sunt 5 trepte (Re–Mi–Fa–Sol–La) și 7 semitonuri — o cvintă perfectă."
      ]
    }
  ],
  "iv2": [
    {
      "q": [
        "C to F♯ (6 semitones) is an…",
        "De la Do la Fa♯ (6 semitonuri) este o…"
      ],
      "o": [
        [
          "augmented 4th (tritone)",
          "cvartă mărită (triton)"
        ],
        [
          "perfect 4th",
          "cvartă perfectă"
        ],
        [
          "minor 6th",
          "sextă mică"
        ],
        [
          "major 3rd",
          "terță mare"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C to F♯ (6 semitones) is an…",
          "o": [
            "augmented 4th (tritone)",
            "perfect 4th",
            "minor 6th",
            "major 3rd"
          ],
          "why": "C–D–E–F is a 4th, and raising F to F♯ widens it by one semitone from perfect 4th (5) to augmented 4th (6)."
        },
        "ro": {
          "q": "De la Do la Fa♯ (6 semitonuri) este o…",
          "o": [
            "cvartă mărită (triton)",
            "cvartă perfectă",
            "sextă mică",
            "terță mare"
          ],
          "why": "Do–Fa este o cvartă perfectă (5 semitonuri); ridicarea lui Fa la Fa♯ o lărgește la 6 semitonuri (cvartă mărită / triton)."
        },
        "es": {
          "q": "De Do a Fa♯ (6 semitonos) hay una…",
          "o": [
            "cuarta aumentada (tritono)",
            "cuarta justa",
            "sexta menor",
            "tercera mayor"
          ],
          "why": "Do–Fa es una cuarta justa (5 semitonos); al subir Fa a Fa♯ pasa a 6 semitonos (cuarta aumentada o tritono)."
        },
        "fr": {
          "q": "De do à fa♯ (6 demi-tons), il s’agit d’une…",
          "o": [
            "quarte augmentée (triton)",
            "quarte juste",
            "sixte mineure",
            "tierce majeure"
          ],
          "why": "Do–Fa est une quarte juste (5 demi-tons) ; en haussant Fa à Fa♯ on obtient 6 demi-tons (quarte augmentée / triton)."
        },
        "de": {
          "q": "C bis F♯ (6 Halbtöne) ist eine …",
          "o": [
            "übermäßige Quarte (Tritonus)",
            "reine Quarte",
            "kleine Sexte",
            "große Terz"
          ],
          "why": "C–F ist eine reine Quarte (5 Halbtöne); durch Erhöhung zu Fis entstehen 6 Halbtöne (übermäßige Quarte / Tritonus)."
        },
        "it": {
          "q": "Da Do a Fa♯ (6 semitoni) c’è una…",
          "o": [
            "quarta aumentata (tritono)",
            "quarta giusta",
            "sesta minore",
            "terza maggiore"
          ],
          "why": "Do–Fa è una quarta giusta (5 semitoni); alterando Fa in Fa♯ si allarga a 6 semitoni (quarta aumentata / tritono)."
        },
        "pt-BR": {
          "q": "De Dó a Fá♯ (6 semitons) temos uma…",
          "o": [
            "quarta aumentada (trítono)",
            "quarta justa",
            "sexta menor",
            "terça maior"
          ],
          "why": "Dó–Fá é uma quarta justa (5 semitons); elevar Fá para Fá♯ amplia para 6 semitons (quarta aumentada / trítono)."
        }
      },
      "why": [
        "C–D–E–F is a 4th, and raising F to F♯ widens it by one semitone from perfect 4th (5) to augmented 4th (6).",
        "Do–Fa este o cvartă perfectă (5 semitonuri); ridicarea lui Fa la Fa♯ o lărgește la 6 semitonuri (cvartă mărită / triton)."
      ]
    },
    {
      "q": [
        "Invert a major 3rd and you get a…",
        "Dacă răstorni o terță mare, obții o…"
      ],
      "o": [
        [
          "minor 6th",
          "sextă mică"
        ],
        [
          "major 6th",
          "sextă mare"
        ],
        [
          "perfect 5th",
          "cvintă perfectă"
        ],
        [
          "minor 3rd",
          "terță mică"
        ]
      ],
      "why": [
        "Numbers add to 9; major ↔ minor.",
        "Cifrele intervalelor însumează 9; mare ↔ mică."
      ],
      "i18n": {
        "en": {
          "q": "Invert a major 3rd and you get a…",
          "why": "Numbers add to 9; major ↔ minor.",
          "o": [
            "minor 6th",
            "major 6th",
            "perfect 5th",
            "minor 3rd"
          ]
        },
        "ro": {
          "q": "Dacă răstorni o terță mare, obții o…",
          "why": "Cifrele intervalelor însumează 9; mare ↔ mică.",
          "o": [
            "sextă mică",
            "sextă mare",
            "cvintă perfectă",
            "terță mică"
          ]
        },
        "es": {
          "q": "Al invertir una tercera mayor se obtiene una…",
          "why": "Los números suman 9; mayor ↔ menor.",
          "o": [
            "sexta menor",
            "sexta mayor",
            "quinta justa",
            "tercera menor"
          ]
        },
        "fr": {
          "q": "En renversant une tierce majeure, on obtient une…",
          "why": "La somme des chiffres donne 9 ; majeur ↔ mineur.",
          "o": [
            "sixte mineure",
            "sixte majeure",
            "quinte juste",
            "tierce mineure"
          ]
        },
        "de": {
          "q": "Wird eine große Terz umgekehrt, entsteht eine …",
          "why": "Ziffernsumme ergibt 9 (3 + 6 = 9); aus groß wird klein.",
          "o": [
            "kleine Sexte",
            "große Sexte",
            "reine Quinte",
            "kleine Terz"
          ]
        },
        "it": {
          "q": "Rivoltando una terza maggiore, quale intervallo si ottiene?",
          "why": "La regola del 9: 9 − 3 = 6; un intervallo maggiore diventa minore nel rivolto.",
          "o": [
            "Sesta minore",
            "Sesta maggiore",
            "Quarta giusta",
            "Quinta diminuita"
          ]
        },
        "pt-BR": {
          "q": "Ao inverter uma terça maior obtemos uma…",
          "why": "A soma dos números é 9; maior ↔ menor.",
          "o": [
            "sexta menor",
            "sexta maior",
            "quinta justa",
            "terça menor"
          ]
        }
      }
    },
    {
      "q": [
        "C4 up to D5 is a…",
        "De la Do4 în sus la Re5 este o…"
      ],
      "o": [
        [
          "major 9th",
          "nonă mare"
        ],
        [
          "major 2nd",
          "secundă mare"
        ],
        [
          "minor 9th",
          "nonă mică"
        ],
        [
          "major 10th",
          "decimă mare"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C4 up to D5 is a…",
          "o": [
            "major 9th",
            "major 2nd",
            "minor 9th",
            "major 10th"
          ],
          "why": "C4 to D4 is a major 2nd; adding an octave (7 scale steps + 2 = 9) turns it into a compound major 9th."
        },
        "ro": {
          "q": "De la Do4 în sus la Re5 este o…",
          "o": [
            "nonă mare",
            "secundă mare",
            "nonă mică",
            "decimă mare"
          ],
          "why": "Do4–Re4 este o secundă mare; adăugarea unei octave o transformă în interval compus: nonă mare."
        },
        "es": {
          "q": "De Do4 (C4) hacia arriba hasta Re5 (D5) hay una…",
          "o": [
            "novena mayor",
            "segunda mayor",
            "novena menor",
            "décima mayor"
          ],
          "why": "Do4–Re4 es segunda mayor; al sumarle una octava se convierte en un intervalo compuesto de novena mayor."
        },
        "fr": {
          "q": "De Do4 en montant jusqu’à Ré5, il s’agit d’une…",
          "o": [
            "neuvième majeure",
            "seconde majeure",
            "neuvième mineure",
            "dixième majeure"
          ],
          "why": "Do4–Ré4 est une seconde majeure ; en ajoutant une octave on obtient son redoublement, la neuvième majeure."
        },
        "de": {
          "q": "Von C4 aufwärts bis D5 ist eine …",
          "o": [
            "große None",
            "große Sekunde",
            "kleine None",
            "große Dezime"
          ],
          "why": "C4–D4 ist eine große Sekunde; um eine Oktave erweitert wird sie zur großen None."
        },
        "it": {
          "q": "Da Do4 a Re5 c’è una…",
          "o": [
            "nona maggiore",
            "seconda maggiore",
            "nona minore",
            "decima maggiore"
          ],
          "why": "Do4–Re4 è una seconda maggiore; aggiungendo un’ottava diventa l’intervallo composto di nona maggiore."
        },
        "pt-BR": {
          "q": "De Dó4 subindo até Ré5 temos uma…",
          "o": [
            "nona maior",
            "segunda maior",
            "nona menor",
            "décima maior"
          ],
          "why": "Dó4–Ré4 é uma segunda maior; somando uma oitava torna-se o intervalo composto de nona maior."
        }
      },
      "why": [
        "C4 to D4 is a major 2nd; adding an octave (7 scale steps + 2 = 9) turns it into a compound major 9th.",
        "Do4–Re4 este o secundă mare; adăugarea unei octave o transformă în interval compus: nonă mare."
      ]
    },
    {
      "q": [
        "C to E♭ vs C to D♯ — same keys, but they are…",
        "Do–Mi♭ și Do–Re♯ — aceleași clape, dar sunt…"
      ],
      "o": [
        [
          "minor 3rd vs augmented 2nd",
          "terță mică vs secundă mărită"
        ],
        [
          "the same interval",
          "același interval"
        ],
        [
          "major 3rd vs minor 3rd",
          "terță mare vs terță mică"
        ],
        [
          "4th vs 5th",
          "cvartă vs cvintă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C to E♭ vs C to D♯ — same keys, but they are…",
          "o": [
            "minor 3rd vs augmented 2nd",
            "the same interval",
            "major 3rd vs minor 3rd",
            "4th vs 5th"
          ],
          "why": "Letter count decides the interval number: C–D–E is a 3rd (minor 3rd C–E♭), while C–D is a 2nd (augmented 2nd C–D♯)."
        },
        "ro": {
          "q": "Do–Mi♭ și Do–Re♯ — aceleași clape, dar sunt…",
          "o": [
            "terță mică vs secundă mărită",
            "același interval",
            "terță mare vs terță mică",
            "cvartă vs cvintă"
          ],
          "why": "Numele notelor decid cifra intervalului: Do–Re–Mi♭ înseamnă trei trepte (terță mică), în timp ce Do–Re♯ numără doar două trepte (secundă mărită)."
        },
        "es": {
          "q": "Do–Mi♭ frente a Do–Re♯: son las mismas teclas, pero se trata de…",
          "o": [
            "una tercera menor frente a una segunda aumentada",
            "el mismo intervalo con otro nombre",
            "tercera mayor frente a tercera menor",
            "cuarta frente a quinta"
          ],
          "why": "El nombre de las notas determina el número del intervalo: Do–Mi♭ abarca 3 grados (3.ª menor) y Do–Re♯ solo 2 (2.ª aumentada)."
        },
        "fr": {
          "q": "Do–Mi♭ comparé à Do–Ré♯ : mêmes touches au piano, mais ce sont…",
          "o": [
            "une tierce mineure et une seconde augmentée",
            "exactement le même intervalle",
            "une tierce majeure et une tierce mineure",
            "une quarte et une quinte"
          ],
          "why": "Le nom des notes fixe le degré : Do–Mi♭ couvre 3 degrés (tierce mineure) tandis que Do–Ré♯ n’en couvre que 2 (seconde augmentée)."
        },
        "de": {
          "q": "C–Es und C–Dis: dieselben Tasten, aber sie sind …",
          "o": [
            "kleine Terz bzw. übermäßige Sekunde",
            "dasselbe Intervall",
            "große Terz bzw. kleine Terz",
            "Quarte bzw. Quinte"
          ],
          "why": "Die Notennamen bestimmen das Intervall: C–Es umfasst 3 Stufen (kleine Terz), C–Dis nur 2 (übermäßige Sekunde)."
        },
        "it": {
          "q": "Do–Mi♭ e Do–Re♯: stessi tasti, ma sono…",
          "o": [
            "terza minore e seconda aumentata",
            "lo stesso intervallo",
            "terza maggiore e terza minore",
            "quarta e quinta"
          ],
          "why": "Il conteggio delle lettere fissa l’intervallo: Do–Mi♭ è una terza minore (3 gradi), Do–Re♯ è una seconda aumentata (2 gradi)."
        },
        "pt-BR": {
          "q": "Dó–Mi♭ em relação a Dó–Ré♯: mesmas teclas no piano, porém são…",
          "o": [
            "terça menor vs segunda aumentada",
            "exatamente o mesmo intervalo",
            "terça maior vs terça menor",
            "quarta vs quinta"
          ],
          "why": "A contagem das notas define o intervalo: Dó–Mi♭ abrange 3 graus (3ª menor), enquanto Dó–Ré♯ abrange 2 (2ª aumentada)."
        }
      },
      "why": [
        "Letter count decides the interval number: C–D–E is a 3rd (minor 3rd C–E♭), while C–D is a 2nd (augmented 2nd C–D♯).",
        "Numele notelor decid cifra intervalului: Do–Re–Mi♭ înseamnă trei trepte (terță mică), în timp ce Do–Re♯ numără doar două trepte (secundă mărită)."
      ]
    },
    {
      "q": [
        "Play a tritone: F then B.",
        "Cântă un triton: Fa apoi Si."
      ],
      "seq": [
        5,
        11
      ],
      "i18n": {
        "en": {
          "q": "Play a tritone: F then B.",
          "o": null,
          "why": "F to B spans three consecutive whole steps (F–G–A–B = 6 semitones), the signature sound of a tritone."
        },
        "ro": {
          "q": "Cântă un triton: Fa apoi Si.",
          "o": null,
          "why": "Între Fa și Si sunt trei tonuri întregi consecutive (Fa–Sol–La–Si = 6 semitonuri), formând tritonul natural."
        },
        "es": {
          "q": "Toca un tritono: Fa y luego Si (F y luego B).",
          "why": "Entre Fa y Si hay tres tonos enteros seguidos (Fa–Sol–La–Si = 6 semitonos), el sonido característico del tritono."
        },
        "fr": {
          "q": "Jouez un triton : fa puis si.",
          "why": "Entre Fa et Si se trouvent trois tons entiers consécutifs (Fa–Sol–La–Si = 6 demi-tons) : le triton naturel."
        },
        "de": {
          "q": "Spiele einen Tritonus: erst F, dann H (international B).",
          "why": "Zwischen F und H liegen drei ganze Töne (F–G–A–H = 6 Halbtöne) — genau ein Tritonus."
        },
        "it": {
          "q": "Suona un tritono: prima Fa, poi Si.",
          "why": "Tra Fa e Si si susseguono tre toni interi (Fa–Sol–La–Si = 6 semitoni): il tritono naturale."
        },
        "pt-BR": {
          "q": "Toque um trítono: Fá e depois Si (F e depois B).",
          "why": "Entre Fá e Si há três tons inteiros seguidos (Fá–Sol–Lá–Si = 6 semitons), o som característico do trítono."
        }
      },
      "why": [
        "F to B spans three consecutive whole steps (F–G–A–B = 6 semitones), the signature sound of a tritone.",
        "Între Fa și Si sunt trei tonuri întregi consecutive (Fa–Sol–La–Si = 6 semitonuri), formând tritonul natural."
      ]
    }
  ],
  "sc": [
    {
      "q": [
        "The major-scale step pattern is…",
        "Formula gamei majore este…"
      ],
      "o": [
        [
          "W W H W W W H",
          "T T S T T T S"
        ],
        [
          "W H W W H W W",
          "T S T T S T T"
        ],
        [
          "W W W H W W H",
          "T T T S T T S"
        ],
        [
          "H W W W H W W",
          "S T T T S T T"
        ]
      ],
      "i18n": {
        "en": {
          "q": "The major-scale step pattern is…",
          "o": [
            "W W H W W W H",
            "W H W W H W W",
            "W W W H W W H",
            "H W W W H W W"
          ],
          "why": "Major scales place half steps strictly between degrees 3–4 and 7–8, leaving whole steps everywhere else (W-W-H-W-W-W-H)."
        },
        "ro": {
          "q": "Formula gamei majore este…",
          "o": [
            "T T S T T T S",
            "T S T T S T T",
            "T T T S T T S",
            "S T T T S T T"
          ],
          "why": "Gama majoră are semitonuri exclusiv între treptele III–IV și VII–VIII, restul fiind tonuri (T-T-S-T-T-T-S)."
        },
        "es": {
          "q": "El patrón de pasos de la escala mayor es…",
          "o": [
            "T T S T T T S",
            "T S T T S T T",
            "T T T S T T S",
            "S T T T S T T"
          ],
          "why": "Toda escala mayor sitúa los semitonos entre los grados 3–4 y 7–8, y tonos en los demás pasos (T-T-S-T-T-T-S)."
        },
        "fr": {
          "q": "La structure par tons et demi-tons de la gamme majeure est…",
          "o": [
            "T T S T T T S",
            "T S T T S T T",
            "T T T S T T S",
            "S T T T S T T"
          ],
          "why": "La gamme majeure place ses demi-tons entre les degrés 3–4 et 7–8 uniquement (T-T-S-T-T-T-S)."
        },
        "de": {
          "q": "Aus welcher Schrittfolge setzt sich eine Dur-Tonleiter zusammen?",
          "o": [
            "GT GT HT GT GT GT HT",
            "GT HT GT GT HT GT GT",
            "GT GT GT HT GT GT HT",
            "HT GT GT GT HT GT GT"
          ],
          "why": "In jeder Durtonleiter liegen die Halbtonschritte ausschließlich zwischen der 3.–4. und 7.–8. Stufe (GT-GT-HT-GT-GT-GT-HT)."
        },
        "it": {
          "q": "Qual è la sequenza esatta di toni (T) e semitoni (S) nella scala maggiore?",
          "o": [
            "T–T–S–T–T–T–S",
            "T–S–T–T–S–T–T",
            "T–T–T–S–T–T–S",
            "S–T–T–S–T–T–T"
          ],
          "why": "La scala maggiore colloca i semitoni tra i gradi 3–4 e 7–8, con toni interi altrove (T-T-S-T-T-T-S)."
        },
        "pt-BR": {
          "q": "O padrão de passos da escala maior é…",
          "o": [
            "T T S T T T S",
            "T S T T S T T",
            "T T T S T T S",
            "S T T T S T T"
          ],
          "why": "A escala maior coloca semitons apenas entre os graus 3–4 e 7–8, com tons nos demais passos (T-T-S-T-T-T-S)."
        }
      },
      "why": [
        "Major scales place half steps strictly between degrees 3–4 and 7–8, leaving whole steps everywhere else (W-W-H-W-W-W-H).",
        "Gama majoră are semitonuri exclusiv între treptele III–IV și VII–VIII, restul fiind tonuri (T-T-S-T-T-T-S)."
      ]
    },
    {
      "q": [
        "How many sharps in G major?",
        "Câți diezi are Sol major?"
      ],
      "o": [
        "1",
        "0",
        "2",
        "3"
      ],
      "i18n": {
        "en": {
          "q": "How many sharps in G major?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "Moving up a fifth from C major to G major adds the first sharp (F♯) so step 7–8 stays a half step."
        },
        "ro": {
          "q": "Câți diezi are Sol major?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "De la Do major la Sol major (o cvintă ascendentă) apare primul diez (Fa♯) pentru ca treapta VII să rămână sensibilă."
        },
        "es": {
          "q": "¿Cuántos sostenidos tiene la tonalidad de Sol mayor (G)?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "Al subir una quinta de Do mayor a Sol mayor se añade un sostenido (Fa♯) para mantener el semitono 7–8."
        },
        "fr": {
          "q": "Combien de dièses compte la gamme de sol majeur ?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "En montant d’une quinte de Do à Sol majeur, on ajoute un dièse (Fa♯) pour conserver le demi-ton entre 7 et 8."
        },
        "de": {
          "q": "Wie viele Kreuze hat G-Dur?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "Eine Quinte aufwärts von C-Dur nach G-Dur kommt das erste Kreuz (Fis) hinzu, damit zwischen der 7. und 8. Stufe ein Halbton bleibt."
        },
        "it": {
          "q": "Quanti diesis ha Sol maggiore?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "Salendo di una quinta da Do a Sol maggiore serve un diesis (Fa♯) per mantenere il semitono fra VII e VIII grado."
        },
        "pt-BR": {
          "q": "Quantos sustenidos tem a escala de Sol maior (G)?",
          "o": [
            "1",
            "0",
            "2",
            "3"
          ],
          "why": "Subindo uma quinta de Dó maior para Sol maior entra o primeiro sustenido (Fá♯) mantendo o semitom entre 7 e 8."
        }
      },
      "why": [
        "Moving up a fifth from C major to G major adds the first sharp (F♯) so step 7–8 stays a half step.",
        "De la Do major la Sol major (o cvintă ascendentă) apare primul diez (Fa♯) pentru ca treapta VII să rămână sensibilă."
      ]
    },
    {
      "q": [
        "Which note is the leading tone in C major?",
        "Care e sensibila în Do major?"
      ],
      "o": [
        [
          "B",
          "Si"
        ],
        [
          "G",
          "Sol"
        ],
        [
          "F",
          "Fa"
        ],
        [
          "D",
          "Re"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Which note is the leading tone in C major?",
          "o": [
            "B",
            "G",
            "F",
            "D"
          ],
          "why": "Scale degree 7 (B in C major) sits just a semitone below the tonic C and pulls urgently upward to resolve."
        },
        "ro": {
          "q": "Care e sensibila în Do major?",
          "o": [
            "Si",
            "Sol",
            "Fa",
            "Re"
          ],
          "why": "Treapta a VII-a (Si în Do major) stă la un semiton sub tonică și cere rezolvare ascendentă spre Do."
        },
        "es": {
          "q": "¿Qué nota es la sensible en la escala de Do mayor?",
          "o": [
            "Si (B)",
            "Sol (G)",
            "Fa (F)",
            "Re (D)"
          ],
          "why": "El 7.º grado (Si en Do mayor) está un semitono por debajo de la tónica y tiende a resolver hacia Do."
        },
        "fr": {
          "q": "Quelle note est la sensible en do majeur ?",
          "o": [
            "Si",
            "Sol",
            "Fa",
            "Ré"
          ],
          "why": "Le 7e degré (Si en Do majeur), situé un demi-ton sous la tonique, attire irrésistiblement vers Do : c’est la sensible."
        },
        "de": {
          "q": "Welcher Ton ist der Leitton in C-Dur?",
          "o": [
            "H",
            "G",
            "F",
            "D"
          ],
          "why": "Die 7. Stufe (H in C-Dur) liegt einen Halbton unter dem Grundton und zieht als Leitton stark zum C."
        },
        "it": {
          "q": "Qual è la sensibile in Do maggiore?",
          "o": [
            "Si",
            "Sol",
            "Fa",
            "Re"
          ],
          "why": "Il VII grado (Si in Do maggiore) dista un solo semitono dalla tonica Do e tende a risolvere verso l’alto."
        },
        "pt-BR": {
          "q": "Qual nota é a sensível em Dó maior?",
          "o": [
            "Si (B)",
            "Sol (G)",
            "Fá (F)",
            "Ré (D)"
          ],
          "why": "O 7º grau (Si em Dó maior) fica um semitom abaixo da tônica Dó, puxando para cima como sensível."
        }
      },
      "why": [
        "Scale degree 7 (B in C major) sits just a semitone below the tonic C and pulls urgently upward to resolve.",
        "Treapta a VII-a (Si în Do major) stă la un semiton sub tonică și cere rezolvare ascendentă spre Do."
      ]
    },
    {
      "q": [
        "Listen: major or minor?",
        "Ascultă: major sau minor?"
      ],
      "hear": "sc:57:Aeolian (Natural minor)",
      "o": [
        [
          "Minor",
          "Minor"
        ],
        [
          "Major",
          "Major"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: major or minor?",
          "o": [
            "Minor",
            "Major"
          ],
          "why": "Listen for the lowered 3rd degree right near the start — it immediately marks the minor mode."
        },
        "ro": {
          "q": "Ascultă: major sau minor?",
          "o": [
            "Minor",
            "Major"
          ],
          "why": "Ascultă treapta a III-a coborâtă chiar la început — ea imprimă imediat caracterul minor."
        },
        "es": {
          "q": "Escucha atentamente: ¿es mayor o menor?",
          "o": [
            "Menor",
            "Mayor"
          ],
          "why": "Fíjate en el 3.º grado rebajado al comienzo: distingue de inmediato la escala menor."
        },
        "fr": {
          "q": "Écoutez attentivement : est-ce majeur ou mineur ?",
          "o": [
            "Mineur",
            "Majeur"
          ],
          "why": "Écoutez la tierce mineure dès les premières notes : elle signe immédiatement le mode mineur."
        },
        "de": {
          "q": "Höre hin: Dur oder Moll?",
          "o": [
            "Moll",
            "Dur"
          ],
          "why": "Achte auf die kleine Terz (3. Stufe) am Anfang — sie gibt der Tonleiter sofort ihren Moll-Charakter."
        },
        "it": {
          "q": "Ascolta: maggiore o minore?",
          "o": [
            "Minore",
            "Maggiore"
          ],
          "why": "Ascolta la terza minore abbassata subito all’inizio: caratterizza immediatamente il modo minore."
        },
        "pt-BR": {
          "q": "Ouça com atenção: é maior ou menor?",
          "o": [
            "Menor",
            "Maior"
          ],
          "why": "Repare na terça menor logo no início da subida: ela define imediatamente o caráter menor."
        }
      },
      "why": [
        "Listen for the lowered 3rd degree right near the start — it immediately marks the minor mode.",
        "Ascultă treapta a III-a coborâtă chiar la început — ea imprimă imediat caracterul minor."
      ]
    },
    {
      "q": [
        "Play degrees 1, 3 and 5 of G major (G, B, D).",
        "Cântă treptele 1, 3 și 5 din Sol major (Sol, Si, Re)."
      ],
      "pcs": [
        7,
        11,
        2
      ],
      "i18n": {
        "en": {
          "q": "Play degrees 1, 3 and 5 of G major (G, B, D).",
          "o": null,
          "why": "In G major, degrees 1, 3, and 5 are G–B–D, the G major tonic triad."
        },
        "ro": {
          "q": "Cântă treptele 1, 3 și 5 din Sol major (Sol, Si, Re).",
          "o": null,
          "why": "În Sol major, treptele 1, 3 și 5 sunt Sol–Si–Re, adică acordul tonicii Sol major."
        },
        "es": {
          "q": "Toca los grados 1, 3 y 5 de Sol mayor: Sol, Si y Re (G, B, D).",
          "why": "En Sol mayor, los grados 1, 3 y 5 forman Sol–Si–Re, la tríada de tónica."
        },
        "fr": {
          "q": "Jouez les degrés 1, 3 et 5 de sol majeur (sol, si, ré).",
          "why": "En Sol majeur, les degrés 1, 3 et 5 donnent Sol–Si–Ré, l’accord parfait de tonique."
        },
        "de": {
          "q": "Spiele die Stufen 1, 3 und 5 von G-Dur (G, H, D).",
          "why": "In G-Dur bilden die Stufen 1, 3 und 5 den Tonikadreiklang G–H–D."
        },
        "it": {
          "q": "Suona il primo, il terzo e il quinto grado di Sol maggiore (Sol, Si, Re).",
          "why": "In Sol maggiore i gradi 1, 3 e 5 corrispondono a Sol–Si–Re, la triade di tonica."
        },
        "pt-BR": {
          "q": "Toque os graus 1, 3 e 5 de Sol maior: Sol, Si e Ré (G, B, D).",
          "why": "Em Sol maior, os graus 1, 3 e 5 são Sol–Si–Ré, formando a tríade de tônica."
        }
      },
      "why": [
        "In G major, degrees 1, 3, and 5 are G–B–D, the G major tonic triad.",
        "În Sol major, treptele 1, 3 și 5 sunt Sol–Si–Re, adică acordul tonicii Sol major."
      ]
    }
  ],
  "minor": [
    {
      "q": [
        "Harmonic minor raises which degree?",
        "Ce treaptă ridică minorul armonic?"
      ],
      "o": [
        [
          "the 7th",
          "treapta a 7-a"
        ],
        [
          "the 6th",
          "treapta a 6-a"
        ],
        [
          "the 3rd",
          "treapta a 3-a"
        ],
        [
          "the 2nd",
          "treapta a 2-a"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Harmonic minor raises which degree?",
          "o": [
            "the 7th",
            "the 6th",
            "the 3rd",
            "the 2nd"
          ],
          "why": "Raising the 7th degree creates a true leading tone (half step to the tonic) and makes V major."
        },
        "ro": {
          "q": "Ce treaptă ridică minorul armonic?",
          "o": [
            "treapta a 7-a",
            "treapta a 6-a",
            "treapta a 3-a",
            "treapta a 2-a"
          ],
          "why": "Ridicarea treptei a VII-a creează sensibila la un semiton sub tonică și transformă dominanta V în acord major."
        },
        "es": {
          "q": "¿Qué grado eleva la escala menor armónica?",
          "o": [
            "el 7.º grado",
            "el 6.º grado",
            "el 3.er grado",
            "el 2.º grado"
          ],
          "why": "Alterar ascendentemente el 7.º grado crea una sensible a un semitono de la tónica y vuelve mayor el acorde V."
        },
        "fr": {
          "q": "Quel degré la gamme mineure harmonique hausse-t-elle ?",
          "o": [
            "le 7e degré",
            "le 6e degré",
            "le 3e degré",
            "le 2e degré"
          ],
          "why": "Hausser le 7e degré crée une véritable sensible à un demi-ton de la tonique et rend l’accord de V majeur."
        },
        "de": {
          "q": "Welche Stufe erhöht harmonisches Moll?",
          "o": [
            "die 7. Stufe",
            "die 6. Stufe",
            "die 3. Stufe",
            "die 2. Stufe"
          ],
          "why": "Die Erhöhung der 7. Stufe schafft einen Leitton im Halbtonabstand zum Grundton und macht die V. Stufe zu Dur."
        },
        "it": {
          "q": "La scala minore armonica alza quale grado?",
          "o": [
            "il 7°",
            "il 6°",
            "il 3°",
            "il 2°"
          ],
          "why": "Innalzare il VII grado crea una vera sensibile a un semitono dalla tonica e rende maggiore l’accordo di V."
        },
        "pt-BR": {
          "q": "Qual grau é elevado na escala menor harmônica?",
          "o": [
            "o 7º grau",
            "o 6º grau",
            "o 3º grau",
            "o 2º grau"
          ],
          "why": "Elevar o 7º grau cria uma sensível a um semitom da tônica e torna o acorde de V grau maior."
        }
      },
      "why": [
        "Raising the 7th degree creates a true leading tone (half step to the tonic) and makes V major.",
        "Ridicarea treptei a VII-a creează sensibila la un semiton sub tonică și transformă dominanta V în acord major."
      ]
    },
    {
      "q": [
        "A melodic minor ascending is…",
        "La minor melodic ascendent este…"
      ],
      "o": [
        [
          "A B C D E F♯ G♯ A",
          "La Si Do Re Mi Fa♯ Sol♯ La"
        ],
        [
          "A B C D E F G A",
          "La Si Do Re Mi Fa Sol La"
        ],
        [
          "A B C D E F G♯ A",
          "La Si Do Re Mi Fa Sol♯ La"
        ],
        [
          "A B C♯ D E F♯ G♯ A",
          "La Si Do♯ Re Mi Fa♯ Sol♯ La"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A melodic minor ascending is…",
          "o": [
            "A B C D E F♯ G♯ A",
            "A B C D E F G A",
            "A B C D E F G♯ A",
            "A B C♯ D E F♯ G♯ A"
          ],
          "why": "Ascending melodic minor raises both the 6th (F♯) and 7th (G♯) to smooth out the augmented 2nd leap."
        },
        "ro": {
          "q": "La minor melodic ascendent este…",
          "o": [
            "La Si Do Re Mi Fa♯ Sol♯ La",
            "La Si Do Re Mi Fa Sol La",
            "La Si Do Re Mi Fa Sol♯ La",
            "La Si Do♯ Re Mi Fa♯ Sol♯ La"
          ],
          "why": "Minorul melodic ascendent ridică atât treapta a VI-a (Fa♯), cât și a VII-a (Sol♯), eliminând secunda mărită."
        },
        "es": {
          "q": "La escala de La menor melódica ascendente es…",
          "o": [
            "La Si Do Re Mi Fa♯ Sol♯ La",
            "La Si Do Re Mi Fa Sol La",
            "La Si Do Re Mi Fa Sol♯ La",
            "La Si Do♯ Re Mi Fa♯ Sol♯ La"
          ],
          "why": "La escala menor melódica ascendente sube tanto el 6.º (Fa♯) como el 7.º grado (Sol♯) para suavizar la 2.ª aumentada."
        },
        "fr": {
          "q": "La gamme de la mineur mélodique ascendante est…",
          "o": [
            "La Si Do Ré Mi Fa♯ Sol♯ La",
            "La Si Do Ré Mi Fa Sol La",
            "La Si Do Ré Mi Fa Sol♯ La",
            "La Si Do♯ Ré Mi Fa♯ Sol♯ La"
          ],
          "why": "Le mineur mélodique ascendant hausse à la fois la 6e (Fa♯) et la 7e (Sol♯) pour éviter la seconde augmentée."
        },
        "de": {
          "q": "Melodisches a-Moll aufwärts lautet …",
          "o": [
            "A H C D E Fis Gis A",
            "A H C D E F G A",
            "A H C D E F Gis A",
            "A H Cis D E Fis Gis A"
          ],
          "why": "Melodisches Moll erhöht aufwärts die 6. (Fis) und 7. Stufe (Gis), um die übermäßige Sekunde zu glätten."
        },
        "it": {
          "q": "La scala di La minore melodica ascendente è…",
          "o": [
            "La Si Do Re Mi Fa♯ Sol♯ La",
            "La Si Do Re Mi Fa Sol La",
            "La Si Do Re Mi Fa Sol♯ La",
            "La Si Do♯ Re Mi Fa♯ Sol♯ La"
          ],
          "why": "La scala minore melodica ascendente innalza sia il 6° (Fa♯) che il 7° grado (Sol♯) evitando la 2ª aumentata."
        },
        "pt-BR": {
          "q": "A escala de Lá menor melódica ascendente é…",
          "o": [
            "Lá Si Dó Ré Mi Fá♯ Sol♯ Lá",
            "Lá Si Dó Ré Mi Fá Sol Lá",
            "Lá Si Dó Ré Mi Fá Sol♯ Lá",
            "Lá Si Dó♯ Ré Mi Fá♯ Sol♯ Lá"
          ],
          "why": "A menor melódica ascendente eleva o 6º (Fá♯) e o 7º graus (Sol♯) para suavizar a segunda aumentada."
        }
      },
      "why": [
        "Ascending melodic minor raises both the 6th (F♯) and 7th (G♯) to smooth out the augmented 2nd leap.",
        "Minorul melodic ascendent ridică atât treapta a VI-a (Fa♯), cât și a VII-a (Sol♯), eliminând secunda mărită."
      ]
    },
    {
      "q": [
        "Scale degree 5 is called the…",
        "Treapta a 5-a se numește…"
      ],
      "o": [
        [
          "dominant",
          "dominanta"
        ],
        [
          "subdominant",
          "subdominantă"
        ],
        [
          "mediant",
          "mediantă"
        ],
        [
          "tonic",
          "tonică"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Scale degree 5 is called the…",
          "o": [
            "dominant",
            "subdominant",
            "mediant",
            "tonic"
          ],
          "why": "Degree 5 is the dominant — the primary tension chord that pulls home toward degree 1 (tonic)."
        },
        "ro": {
          "q": "Treapta a 5-a se numește…",
          "o": [
            "dominanta",
            "subdominantă",
            "mediantă",
            "tonică"
          ],
          "why": "Treapta a V-a se numește dominantă — polul principal de tensiune care cere rezolvare spre tonică."
        },
        "es": {
          "q": "El 5.º grado de una escala se denomina…",
          "o": [
            "dominante",
            "subdominante",
            "mediante",
            "tónica"
          ],
          "why": "El grado 5 es la dominante: la función de mayor tensión que resuelve hacia el grado 1 (tónica)."
        },
        "fr": {
          "q": "Le 5e degré d’une gamme est appelé la…",
          "o": [
            "dominante",
            "sous-dominante",
            "médiante",
            "tonique"
          ],
          "why": "Le 5e degré est la dominante, pôle de tension qui ramène vers le 1er degré (tonique)."
        },
        "de": {
          "q": "Welche Bezeichnung trägt die 5. Stufe einer Tonleiter?",
          "o": [
            "Dominante",
            "Subdominante",
            "Mediante",
            "Tonika"
          ],
          "why": "Die 5. Stufe heißt Dominante — das Spannungszentrum, das zurück zum Grundton (Tonika) strebt."
        },
        "it": {
          "q": "Il 5° grado della scala si chiama…",
          "o": [
            "dominante",
            "sottodominante",
            "mediante",
            "tonica"
          ],
          "why": "Il V grado è la dominante, il centro di tensione armonica che tende alla tonica."
        },
        "pt-BR": {
          "q": "O 5º grau de uma escala é chamado de…",
          "o": [
            "dominante",
            "subdominante",
            "mediante",
            "tônica"
          ],
          "why": "O 5º grau é a dominante — o centro de tensão que resolve de volta na tônica (1º grau)."
        }
      },
      "why": [
        "Degree 5 is the dominant — the primary tension chord that pulls home toward degree 1 (tonic).",
        "Treapta a V-a se numește dominantă — polul principal de tensiune care cere rezolvare spre tonică."
      ]
    },
    {
      "q": [
        "The order of sharps begins…",
        "Ordinea diezilor începe cu…"
      ],
      "o": [
        [
          "F C G D",
          "Fa Do Sol Re"
        ],
        [
          "B E A D",
          "Si Mi La Re"
        ],
        [
          "C G D A",
          "Do Sol Re La"
        ],
        [
          "F B E A",
          "Fa Si Mi La"
        ]
      ],
      "i18n": {
        "en": {
          "q": "The order of sharps begins…",
          "o": [
            "F C G D",
            "B E A D",
            "C G D A",
            "F B E A"
          ],
          "why": "Key signatures add sharps in ascending fifths: F–C–G–D–A–E–B."
        },
        "ro": {
          "q": "Ordinea diezilor începe cu…",
          "o": [
            "Fa Do Sol Re",
            "Si Mi La Re",
            "Do Sol Re La",
            "Fa Si Mi La"
          ],
          "why": "Ordinea diezilor la armură urcă din cvintă în cvintă: Fa–Do–Sol–Re–La–Mi–Si."
        },
        "es": {
          "q": "El orden de los sostenidos comienza por…",
          "o": [
            "Fa Do Sol Re (F C G D)",
            "Si Mi La Re (B E A D)",
            "Do Sol Re La (C G D A)",
            "Fa Si Mi La (F B E A)"
          ],
          "why": "Las armaduras añaden sostenidos por quintas ascendentes: Fa–Do–Sol–Re–La–Mi–Si."
        },
        "fr": {
          "q": "L’ordre des dièses commence par…",
          "o": [
            "Fa Do Sol Ré",
            "Si Mi La Ré",
            "Do Sol Ré La",
            "Fa Si Mi La"
          ],
          "why": "Les dièses s’ajoutent à l’armure par quintes ascendantes : Fa–Do–Sol–Ré–La–Mi–Si."
        },
        "de": {
          "q": "Die Reihenfolge der Kreuze beginnt mit …",
          "o": [
            "F C G D",
            "B Es As Des",
            "C G D A",
            "F H E A"
          ],
          "why": "Die Kreuze kommen in Quinten aufwärts hinzu: F–C–G–D–A–E–H."
        },
        "it": {
          "q": "L’ordine dei diesis comincia con…",
          "o": [
            "Fa Do Sol Re",
            "Si Mi La Re",
            "Do Sol Re La",
            "Fa Si Mi La"
          ],
          "why": "I diesis in armatura di chiave si susseguono per quinte ascendenti: Fa–Do–Sol–Re–La–Mi–Si."
        },
        "pt-BR": {
          "q": "A ordem dos sustenidos começa com…",
          "o": [
            "Fá Dó Sol Ré (F C G D)",
            "Si Mi Lá Ré (B E A D)",
            "Dó Sol Ré Lá (C G D A)",
            "Fá Si Mi Lá (F B E A)"
          ],
          "why": "Os sustenidos da armadura de clave entram por quintas ascendentes: Fá–Dó–Sol–Ré–Lá–Mi–Si."
        }
      },
      "why": [
        "Key signatures add sharps in ascending fifths: F–C–G–D–A–E–B.",
        "Ordinea diezilor la armură urcă din cvintă în cvintă: Fa–Do–Sol–Re–La–Mi–Si."
      ]
    },
    {
      "q": [
        "Listen: which minor is it?",
        "Ascultă: ce fel de minor e?"
      ],
      "hear": "sc:57:Harmonic minor",
      "o": [
        [
          "Harmonic minor",
          "Minor armonic"
        ],
        [
          "Natural minor",
          "Minor natural"
        ],
        [
          "Melodic minor",
          "Minor melodic"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: which minor is it?",
          "o": [
            "Harmonic minor",
            "Natural minor",
            "Melodic minor"
          ],
          "why": "The wide 3-semitone gap between degrees 6 and 7 near the top is the unmistakable hallmark of harmonic minor."
        },
        "ro": {
          "q": "Ascultă: ce fel de minor e?",
          "o": [
            "Minor armonic",
            "Minor natural",
            "Minor melodic"
          ],
          "why": "Saltul de 3 semitonuri dintre treptele VI și VII, în partea de sus a gamei, este semnul inconfundabil al minorului armonic."
        },
        "es": {
          "q": "Escucha atentamente: ¿qué tipo de escala menor suena?",
          "o": [
            "Menor armónica",
            "Menor natural",
            "Menor melódica"
          ],
          "why": "El salto de 3 semitonos entre los grados 6 y 7 en la parte alta delata de inmediato la menor armónica."
        },
        "fr": {
          "q": "Écoutez attentivement : quel type de gamme mineure entendez-vous ?",
          "o": [
            "Mineure harmonique",
            "Mineure naturelle",
            "Mineure mélodique"
          ],
          "why": "L’intervalle expressif de 3 demi-tons entre les 6e et 7e degrés signe immédiatement le mineur harmonique."
        },
        "de": {
          "q": "Höre hin: Welches Moll ist es?",
          "o": [
            "Harmonisches Moll",
            "Natürliches Moll",
            "Melodisches Moll"
          ],
          "why": "Der markante Schritt von 3 Halbtönen zwischen der 6. und 7. Stufe verrät sofort harmonisches Moll."
        },
        "it": {
          "q": "Ascolta: quale scala minore è?",
          "o": [
            "Minore armonica",
            "Minore naturale",
            "Minore melodica"
          ],
          "why": "Il salto di 3 semitoni fra VI e VII grado rivela subito il carattere della minore armonica."
        },
        "pt-BR": {
          "q": "Ouça com atenção: qual tipo de escala menor é?",
          "o": [
            "Menor harmônica",
            "Menor natural",
            "Menor melódica"
          ],
          "why": "O salto de 3 semitons entre os graus 6 e 7 revela imediatamente a escala menor harmônica."
        }
      },
      "why": [
        "The wide 3-semitone gap between degrees 6 and 7 near the top is the unmistakable hallmark of harmonic minor.",
        "Saltul de 3 semitonuri dintre treptele VI și VII, în partea de sus a gamei, este semnul inconfundabil al minorului armonic."
      ]
    },
    {
      "q": [
        "Play the A minor triad (A, C, E).",
        "Cântă trisonul La minor (La, Do, Mi)."
      ],
      "pcs": [
        9,
        0,
        4
      ],
      "i18n": {
        "en": {
          "q": "Play the A minor triad (A, C, E).",
          "o": null,
          "why": "A–C–E builds a minor 3rd (A–C) plus a major 3rd (C–E) — the tonic triad of A minor."
        },
        "ro": {
          "q": "Cântă trisonul La minor (La, Do, Mi).",
          "o": null,
          "why": "La–Do–Mi combină o terță mică (La–Do) cu o terță mare (Do–Mi), formând acordul tonicii La minor."
        },
        "es": {
          "q": "Toca la tríada de La menor: La, Do y Mi (A, C, E).",
          "why": "La–Do–Mi combina una 3.ª menor (La–Do) y una 3.ª mayor (Do–Mi): la tríada de La menor."
        },
        "fr": {
          "q": "Jouez la triade de la mineur (la, do, mi).",
          "why": "La–Do–Mi réunit une tierce mineure (La–Do) et une tierce majeure (Do–Mi) : la triade de La mineur."
        },
        "de": {
          "q": "Spiele den a-Moll-Dreiklang (A, C, E).",
          "why": "A–C–E schichtet eine kleine Terz (A–C) und eine große Terz (C–E) zum a-Moll-Dreiklang."
        },
        "it": {
          "q": "Suona la triade di La minore (La, Do, Mi).",
          "why": "La–Do–Mi unisce una terza minore (La–Do) a una terza maggiore (Do–Mi): la triade di La minore."
        },
        "pt-BR": {
          "q": "Toque a tríade de Lá menor: Lá, Dó e Mi (A, C, E).",
          "why": "Lá–Dó–Mi junta uma 3ª menor (Lá–Dó) e uma 3ª maior (Dó–Mi), formando a tríade de Lá menor."
        }
      },
      "why": [
        "A–C–E builds a minor 3rd (A–C) plus a major 3rd (C–E) — the tonic triad of A minor.",
        "La–Do–Mi combină o terță mică (La–Do) cu o terță mare (Do–Mi), formând acordul tonicii La minor."
      ]
    }
  ],
  "cof": [
    {
      "q": [
        "Going clockwise around the circle, each step adds one…",
        "Mergând pe cerc în sensul acelor de ceasornic, fiecare pas adaugă un…"
      ],
      "o": [
        [
          "sharp",
          "diez"
        ],
        [
          "flat",
          "bemol"
        ],
        [
          "octave",
          "octavă"
        ],
        [
          "beat",
          "timp"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Going clockwise around the circle, each step adds one…",
          "o": [
            "sharp",
            "flat",
            "octave",
            "beat"
          ],
          "why": "Every clockwise step goes up a fifth, raising the 4th degree of the old key to add one more sharp."
        },
        "ro": {
          "q": "Mergând pe cerc în sensul acelor de ceasornic, fiecare pas adaugă un…",
          "o": [
            "diez",
            "bemol",
            "octavă",
            "timp"
          ],
          "why": "Fiecare pas în sensul acelor de ceasornic urcă o cvintă și ridică treapta a IV-a a vechii tonalități, adăugând încă un diez la armură."
        },
        "es": {
          "q": "Al avanzar en el sentido de las agujas del reloj por el círculo de quintas, en cada paso se añade…",
          "o": [
            "un sostenido",
            "un bemol",
            "una octava",
            "un pulso"
          ],
          "why": "Cada paso en sentido horario sube una quinta y añade un sostenido nuevo en la armadura."
        },
        "fr": {
          "q": "En tournant dans le sens horaire sur le cycle des quintes, chaque pas ajoute…",
          "o": [
            "un dièse",
            "un bémol",
            "une octave",
            "un temps"
          ],
          "why": "Chaque pas horaire monte d’une quinte et ajoute un dièse supplémentaire à l’armure."
        },
        "de": {
          "q": "Jeder Schritt im Uhrzeigersinn auf dem Quintenzirkel ergänzt …",
          "o": [
            "ein Kreuz (♯)",
            "ein Be (♭)",
            "ein Auflösungszeichen",
            "zwei Kreuze"
          ],
          "why": "Jeder Schritt im Uhrzeigersinn geht eine Quinte aufwärts und fügt ein weiteres Kreuz hinzu."
        },
        "it": {
          "q": "Cosa accade procedendo di un passo in senso orario sul circolo delle quinte?",
          "o": [
            "Si sale di una quinta giusta e si aggiunge un diesis (♯)",
            "Si scende di una quarta e si aggiunge un bemolle",
            "La tonalità diventa minore",
            "Si raddoppia il tempo"
          ],
          "why": "Ogni passo in senso orario sale di una quinta aggiungendo un nuovo diesis in chiave."
        },
        "pt-BR": {
          "q": "No sentido horário do círculo das quintas, cada passo acrescenta um…",
          "o": [
            "sustenido",
            "bemol",
            "oitava",
            "tempo"
          ],
          "why": "Cada passo no sentido horário sobe uma quinta e acrescenta mais um sustenido à armadura."
        }
      },
      "why": [
        "Every clockwise step goes up a fifth, raising the 4th degree of the old key to add one more sharp.",
        "Fiecare pas în sensul acelor de ceasornic urcă o cvintă și ridică treapta a IV-a a vechii tonalități, adăugând încă un diez la armură."
      ]
    },
    {
      "q": [
        "Which key has 3 flats?",
        "Ce tonalitate are 3 bemoli?"
      ],
      "o": [
        [
          "E♭ major",
          "Mi♭ major"
        ],
        [
          "A♭ major",
          "La♭ major"
        ],
        [
          "B♭ major",
          "Si♭ major"
        ],
        [
          "A major",
          "La major"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Which key has 3 flats?",
          "o": [
            "E♭ major",
            "A♭ major",
            "B♭ major",
            "A major"
          ],
          "why": "Three flats in order are B♭, E♭, and A♭ — and the second-to-last flat (E♭) always names the major key."
        },
        "ro": {
          "q": "Ce tonalitate are 3 bemoli?",
          "o": [
            "Mi♭ major",
            "La♭ major",
            "Si♭ major",
            "La major"
          ],
          "why": "În ordine, cei trei bemoli sunt Si♭, Mi♭, La♭, iar penultimul bemol (Mi♭) dă mereu numele tonalității majore."
        },
        "es": {
          "q": "¿Qué tonalidad mayor tiene 3 bemoles?",
          "o": [
            "Mi♭ mayor (E♭)",
            "La♭ mayor (A♭)",
            "Si♭ mayor (B♭)",
            "La mayor (A)"
          ],
          "why": "Tres bemoles son Si♭, Mi♭, La♭, y el penúltimo bemol (Mi♭) indica siempre la tonalidad mayor."
        },
        "fr": {
          "q": "Quelle tonalité majeure comporte 3 bémols à l’armure ?",
          "o": [
            "Mi♭ majeur",
            "La♭ majeur",
            "Si♭ majeur",
            "La majeur"
          ],
          "why": "Trois bémols donnent Si♭, Mi♭, La♭ ; l’avant-dernier bémol (Mi♭) nomme toujours la tonalité majeure."
        },
        "de": {
          "q": "Welche Tonart hat 3 Be?",
          "o": [
            "Es-Dur",
            "As-Dur",
            "B-Dur",
            "A-Dur"
          ],
          "why": "Drei Be sind B, Es und As — das vorletzte Be (Es) benennt die Durtonart Es-Dur."
        },
        "it": {
          "q": "Quale tonalità ha 3 bemolli?",
          "o": [
            "Mi♭ maggiore",
            "La♭ maggiore",
            "Si♭ maggiore",
            "La maggiore"
          ],
          "why": "Tre bemolli sono Si♭, Mi♭, La♭: il penultimo bemolle (Mi♭) indica la tonalità maggiore."
        },
        "pt-BR": {
          "q": "Qual tonalidade maior possui 3 bemóis na armadura?",
          "o": [
            "Mi♭ maior (E♭)",
            "Lá♭ maior (A♭)",
            "Si♭ maior (B♭)",
            "Lá maior (A)"
          ],
          "why": "Três bemóis são Si♭, Mi♭ e Lá♭ — e o penúltimo bemol (Mi♭) sempre dá o nome ao tom maior."
        }
      },
      "why": [
        "Three flats in order are B♭, E♭, and A♭ — and the second-to-last flat (E♭) always names the major key.",
        "În ordine, cei trei bemoli sunt Si♭, Mi♭, La♭, iar penultimul bemol (Mi♭) dă mereu numele tonalității majore."
      ]
    },
    {
      "q": [
        "The relative minor of F major is…",
        "Relativa minoră a lui Fa major este…"
      ],
      "o": [
        [
          "D minor",
          "Re minor"
        ],
        [
          "A minor",
          "La minor"
        ],
        [
          "F minor",
          "Fa minor"
        ],
        [
          "G minor",
          "Sol minor"
        ]
      ],
      "i18n": {
        "en": {
          "q": "The relative minor of F major is…",
          "o": [
            "D minor",
            "A minor",
            "F minor",
            "G minor"
          ],
          "why": "The relative minor shares the same key signature and starts 3 semitones (minor 3rd) below the major tonic (F → D)."
        },
        "ro": {
          "q": "Relativa minoră a lui Fa major este…",
          "o": [
            "Re minor",
            "La minor",
            "Fa minor",
            "Sol minor"
          ],
          "why": "Relativa minoră are aceeași armură și începe cu o terță mică (3 semitonuri) sub tonica majoră (Fa → Re minor)."
        },
        "es": {
          "q": "¿Cuál es la relativa menor de Fa mayor (F)?",
          "o": [
            "Re menor (Dm)",
            "La menor (Am)",
            "Fa menor (Fm)",
            "Sol menor (Gm)"
          ],
          "why": "La relativa menor comparte armadura y empieza una 3.ª menor por debajo de la tónica mayor (Fa → Re menor)."
        },
        "fr": {
          "q": "Quelle est la relative mineure de fa majeur ?",
          "o": [
            "Ré mineur",
            "La mineur",
            "Fa mineur",
            "Sol mineur"
          ],
          "why": "La relative mineure garde la même armure et part une tierce mineure sous la tonique majeure (Fa → Ré mineur)."
        },
        "de": {
          "q": "Die Mollparallele von F-Dur ist …",
          "o": [
            "d-Moll",
            "a-Moll",
            "f-Moll",
            "g-Moll"
          ],
          "why": "Die Mollparallele teilt die Vorzeichen und liegt eine kleine Terz unter dem Dur-Grundton (F → d-Moll)."
        },
        "it": {
          "q": "La relativa minore di Fa maggiore è…",
          "o": [
            "Re minore",
            "La minore",
            "Fa minore",
            "Sol minore"
          ],
          "why": "La relativa minore condivide l’armatura e parte una terza minore sotto la tonica maggiore (Fa → Re minore)."
        },
        "pt-BR": {
          "q": "Qual é a relativa menor de Fá maior (F)?",
          "o": [
            "Ré menor (Dm)",
            "Lá menor (Am)",
            "Fá menor (Fm)",
            "Sol menor (Gm)"
          ],
          "why": "A relativa menor usa a mesma armadura e começa uma 3ª menor abaixo da tônica maior (Fá → Ré menor)."
        }
      },
      "why": [
        "The relative minor shares the same key signature and starts 3 semitones (minor 3rd) below the major tonic (F → D).",
        "Relativa minoră are aceeași armură și începe cu o terță mică (3 semitonuri) sub tonica majoră (Fa → Re minor)."
      ]
    },
    {
      "q": [
        "The last sharp in a key signature is a semitone below…",
        "Ultimul diez din armură e cu un semiton sub…"
      ],
      "o": [
        [
          "the major tonic",
          "tonica majoră"
        ],
        [
          "the dominant",
          "dominanta"
        ],
        [
          "the relative minor",
          "relativa minoră"
        ],
        [
          "the 4th",
          "treapta a 4-a"
        ]
      ],
      "i18n": {
        "en": {
          "q": "The last sharp in a key signature is a semitone below…",
          "o": [
            "the major tonic",
            "the dominant",
            "the relative minor",
            "the 4th"
          ],
          "why": "The last sharp in a signature is always the 7th degree (leading tone), just one half step under the major tonic."
        },
        "ro": {
          "q": "Ultimul diez din armură e cu un semiton sub…",
          "o": [
            "tonica majoră",
            "dominanta",
            "relativa minoră",
            "treapta a 4-a"
          ],
          "why": "Ultimul diez de la armură este întotdeauna treapta a VII-a (sensibila), la un semiton sub tonica majoră."
        },
        "es": {
          "q": "El último sostenido de la armadura está siempre un semitono por debajo de…",
          "o": [
            "la tónica mayor",
            "la dominante",
            "la relativa menor",
            "el 4.º grado"
          ],
          "why": "El último sostenido de la armadura es siempre la sensible (7.º grado), un semitono debajo de la tónica mayor."
        },
        "fr": {
          "q": "Le dernier dièse à l’armure est toujours un demi-ton en dessous de…",
          "o": [
            "la tonique majeure",
            "la dominante",
            "la relative mineure",
            "le 4e degré"
          ],
          "why": "Le dernier dièse à l’armure est toujours la sensible, placée un demi-ton sous la tonique majeure."
        },
        "de": {
          "q": "Das letzte Kreuz der Vorzeichen liegt einen Halbton unter …",
          "o": [
            "dem Dur-Grundton",
            "der Dominante",
            "der Mollparallele",
            "der 4. Stufe"
          ],
          "why": "Das letzte Kreuz ist stets der Leitton (7. Stufe) und liegt einen Halbton unter dem Dur-Grundton."
        },
        "it": {
          "q": "L’ultimo diesis in armatura di chiave dista un semitono sotto…",
          "o": [
            "la tonica maggiore",
            "la dominante",
            "la relativa minore",
            "il 4° grado"
          ],
          "why": "L’ultimo diesis in chiave è sempre la sensibile, un semitono sotto la tonica maggiore."
        },
        "pt-BR": {
          "q": "O último sustenido da armadura fica sempre um semitom abaixo de…",
          "o": [
            "a tônica maior",
            "a dominante",
            "a relativa menor",
            "o 4º grau"
          ],
          "why": "O último sustenido na armadura é sempre a sensível (7º grau), um semitom abaixo da tônica maior."
        }
      },
      "why": [
        "The last sharp in a signature is always the 7th degree (leading tone), just one half step under the major tonic.",
        "Ultimul diez de la armură este întotdeauna treapta a VII-a (sensibila), la un semiton sub tonica majoră."
      ]
    },
    {
      "q": [
        "Play the tonic triad of D major (D, F♯, A).",
        "Cântă trisonul tonicii din Re major (Re, Fa♯, La)."
      ],
      "pcs": [
        2,
        6,
        9
      ],
      "i18n": {
        "en": {
          "q": "Play the tonic triad of D major (D, F♯, A).",
          "o": null,
          "why": "D major has two sharps (F♯ and C♯), so its tonic triad is D–F♯–A."
        },
        "ro": {
          "q": "Cântă trisonul tonicii din Re major (Re, Fa♯, La).",
          "o": null,
          "why": "Re major are doi diezi (Fa♯ și Do♯), așadar acordul tonicii sale este Re–Fa♯–La."
        },
        "es": {
          "q": "Toca la tríada de tónica de Re mayor: Re, Fa♯ y La (D, F♯, A).",
          "why": "Re mayor lleva dos sostenidos (Fa♯ y Do♯), por lo que su tríada de tónica es Re–Fa♯–La."
        },
        "fr": {
          "q": "Jouez la triade de tonique de ré majeur (ré, fa♯, la).",
          "why": "Ré majeur comporte deux dièses (Fa♯ et Do♯) ; sa triade de tonique est donc Ré–Fa♯–La."
        },
        "de": {
          "q": "Spiele den Tonika-Dreiklang von D-Dur (D, Fis, A).",
          "why": "D-Dur besitzt zwei Kreuze (Fis und Cis); sein Tonikadreiklang lautet D–Fis–A."
        },
        "it": {
          "q": "Suona la triade di tonica di Re maggiore (Re, Fa♯, La).",
          "why": "Re maggiore ha due diesis (Fa♯ e Do♯), quindi la triade di tonica è Re–Fa♯–La."
        },
        "pt-BR": {
          "q": "Toque a tríade da tônica de Ré maior: Ré, Fá♯ e Lá (D, F♯, A).",
          "why": "Ré maior tem dois sustenidos (Fá♯ e Dó♯), logo sua tríade de tônica é Ré–Fá♯–Lá."
        }
      },
      "why": [
        "D major has two sharps (F♯ and C♯), so its tonic triad is D–F♯–A.",
        "Re major are doi diezi (Fa♯ și Do♯), așadar acordul tonicii sale este Re–Fa♯–La."
      ]
    }
  ],
  "modes": [
    {
      "q": [
        "Dorian is a minor scale with a raised…",
        "Modul doric e o gamă minoră în care e ridicată treapta…"
      ],
      "o": [
        [
          "6th",
          "a 6-a"
        ],
        [
          "7th",
          "a 7-a"
        ],
        [
          "2nd",
          "a 2-a"
        ],
        [
          "4th",
          "a 4-a"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Dorian is a minor scale with a raised…",
          "o": [
            "6th",
            "7th",
            "2nd",
            "4th"
          ],
          "why": "Compared with natural minor (1 2 ♭3 4 5 ♭6 ♭7), Dorian raises the 6th degree to major (♮6)."
        },
        "ro": {
          "q": "Modul doric e o gamă minoră în care e ridicată treapta…",
          "o": [
            "a 6-a",
            "a 7-a",
            "a 2-a",
            "a 4-a"
          ],
          "why": "Față de minorul natural (1 2 ♭3 4 5 ♭6 ♭7), modul doric urcă treapta a VI-a la sextă mare (♮6)."
        },
        "es": {
          "q": "El modo dórico es una escala menor con el grado elevado…",
          "o": [
            "6.º",
            "7.º",
            "2.º",
            "4.º"
          ],
          "why": "Respecto a la escala menor natural, el modo dórico eleva el 6.º grado a sexta mayor."
        },
        "fr": {
          "q": "Le mode dorien est une gamme mineure avec un degré haussé :",
          "o": [
            "le 6e",
            "le 7e",
            "le 2e",
            "le 4e"
          ],
          "why": "Par rapport au mineur naturel, le mode dorien hausse le 6e degré d’un demi-ton (sixte majeure)."
        },
        "de": {
          "q": "Dorisch ist eine Molltonleiter mit erhöhter …",
          "o": [
            "6. Stufe",
            "7. Stufe",
            "2. Stufe",
            "4. Stufe"
          ],
          "why": "Im Vergleich zu natürlichem Moll (1 2 ♭3 4 5 ♭6 ♭7) besitzt Dorisch eine große Sexte (erhöhte 6. Stufe, ♮6)."
        },
        "it": {
          "q": "Il Dorico è una scala minore con la… alzata",
          "o": [
            "6ª",
            "7ª",
            "2ª",
            "4ª"
          ],
          "why": "Rispetto alla minore naturale, il modo dorico innalza il VI grado a sesta maggiore."
        },
        "pt-BR": {
          "q": "O modo dórico é uma escala menor com o grau elevado…",
          "o": [
            "6º",
            "7º",
            "2º",
            "4º"
          ],
          "why": "Em relação à menor natural, o modo dórico eleva o 6º grau para sexta maior."
        }
      },
      "why": [
        "Compared with natural minor (1 2 ♭3 4 5 ♭6 ♭7), Dorian raises the 6th degree to major (♮6).",
        "Față de minorul natural (1 2 ♭3 4 5 ♭6 ♭7), modul doric urcă treapta a VI-a la sextă mare (♮6)."
      ]
    },
    {
      "q": [
        "Which mode is a major scale with a ♭7?",
        "Ce mod e o gamă majoră cu ♭7?"
      ],
      "o": [
        "Mixolydian",
        "Lydian",
        "Phrygian",
        "Locrian"
      ],
      "i18n": {
        "en": {
          "q": "Which mode is a major scale with a ♭7?",
          "o": [
            "Mixolydian",
            "Lydian",
            "Phrygian",
            "Locrian"
          ],
          "why": "Mixolydian matches the major scale except for a lowered 7th (♭7), the sound of ♭VII–IV–I rock and blues."
        },
        "ro": {
          "q": "Ce mod e o gamă majoră cu ♭7?",
          "o": [
            "Mixolidic",
            "Lidic",
            "Frigic",
            "Locric"
          ],
          "why": "Modul mixolidic este o gamă majoră cu treapta a VII-a coborâtă (♭7), sonoritatea progresiei ♭VII–IV–I din rock și blues."
        },
        "es": {
          "q": "¿Qué modo es una escala mayor con el 7.º grado rebajado (♭7)?",
          "o": [
            "Mixolidio",
            "Lidio",
            "Frigio",
            "Locrio"
          ],
          "why": "Mixolidio coincide con la escala mayor salvo por su 7.º grado rebajado (♭7)."
        },
        "fr": {
          "q": "Quel mode correspond à une gamme majeure avec un ♭7 ?",
          "o": [
            "Mixolydien",
            "Lydien",
            "Phrygien",
            "Locrien"
          ],
          "why": "Le mode mixolydien est une gamme majeure avec un 7e degré abaissé (♭7)."
        },
        "de": {
          "q": "Welche Kirchentonart ist eine Dur-Tonleiter mit ♭7?",
          "o": [
            "Mixolydisch",
            "Lydisch",
            "Phrygisch",
            "Lokrisch"
          ],
          "why": "Mixolydisch gleicht der Dur-Tonleiter bis auf die erniedrigte 7. Stufe (♭7) — der Klang von ♭VII–IV–I in Rock und Blues."
        },
        "it": {
          "q": "Quale modo è una scala maggiore con la 7ª minore (♭7)?",
          "o": [
            "Misolidio",
            "Lidio",
            "Frigio",
            "Locrio"
          ],
          "why": "Il modo misolidio è uguale alla scala maggiore tranne per la settima minore (♭7)."
        },
        "pt-BR": {
          "q": "Qual modo é uma escala maior com o 7º grau rebaixado (♭7)?",
          "o": [
            "Mixolídio",
            "Lídio",
            "Frígio",
            "Lócrio"
          ],
          "why": "O modo mixolídio é uma escala maior com o 7º grau abaixado (♭7), clássico do rock e do blues."
        }
      },
      "why": [
        "Mixolydian matches the major scale except for a lowered 7th (♭7), the sound of ♭VII–IV–I rock and blues.",
        "Modul mixolidic este o gamă majoră cu treapta a VII-a coborâtă (♭7), sonoritatea progresiei ♭VII–IV–I din rock și blues."
      ]
    },
    {
      "q": [
        "Lydian’s signature note is…",
        "Nota caracteristică a modului lidic este…"
      ],
      "o": [
        [
          "♯4",
          "♯4"
        ],
        [
          "♭2",
          "♭2"
        ],
        [
          "♭7",
          "♭7"
        ],
        [
          "♭3",
          "♭3"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Lydian’s signature note is…",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "Lydian keeps everything major while raising degree 4 by a semitone (♯4), giving it a bright lifted float."
        },
        "ro": {
          "q": "Nota caracteristică a modului lidic este…",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "Modul lidic păstrează structura majoră, dar ridică treapta a IV-a cu un semiton (♯4), ceea ce îi dă o sonoritate luminoasă, plutitoare."
        },
        "es": {
          "q": "La nota característica del modo lidio es…",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "Lidio conserva la escala mayor con el 4.º grado ascendido (♯4), creando un color luminoso y flotante."
        },
        "fr": {
          "q": "La note caractéristique du mode lydien est…",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "Le mode lydien élève la 4e note (♯4) de la gamme majeure, apportant une couleur lumineuse et suspendue."
        },
        "de": {
          "q": "Der charakteristische Ton von Lydisch ist …",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "Lydisch erhöht die 4. Stufe der Durtonleiter zur übermäßigen Quarte (♯4)."
        },
        "it": {
          "q": "La nota caratteristica del Lidio è…",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "Il modo lidio innalza di un semitono il IV grado (♯4) della scala maggiore, conferendo luminosità."
        },
        "pt-BR": {
          "q": "A nota característica do modo lídio é…",
          "o": [
            "♯4",
            "♭2",
            "♭7",
            "♭3"
          ],
          "why": "O modo lídio eleva o 4º grau (♯4) da escala maior, trazendo um brilho aberto e flutuante."
        }
      },
      "why": [
        "Lydian keeps everything major while raising degree 4 by a semitone (♯4), giving it a bright lifted float.",
        "Modul lidic păstrează structura majoră, dar ridică treapta a IV-a cu un semiton (♯4), ceea ce îi dă o sonoritate luminoasă, plutitoare."
      ]
    },
    {
      "q": [
        "D Dorian uses the white keys from…",
        "Re doric folosește clapele albe de la…"
      ],
      "o": [
        [
          "D to D",
          "Re la Re"
        ],
        [
          "C to C",
          "Do la Do"
        ],
        [
          "E to E",
          "Mi la Mi"
        ],
        [
          "A to A",
          "La la La"
        ]
      ],
      "i18n": {
        "en": {
          "q": "D Dorian uses the white keys from…",
          "o": [
            "D to D",
            "C to C",
            "E to E",
            "A to A"
          ],
          "why": "Playing all white keys from D to D yields the steps W–H–W–W–W–H–W — the exact Dorian pattern."
        },
        "ro": {
          "q": "Re doric folosește clapele albe de la…",
          "o": [
            "Re la Re",
            "Do la Do",
            "Mi la Mi",
            "La la La"
          ],
          "why": "Clapele albe de la Re la Re produc exact structura T–S–T–T–T–S–T a modului doric."
        },
        "es": {
          "q": "El modo Re dórico utiliza las teclas blancas de…",
          "o": [
            "Re a Re (D a D)",
            "Do a Do (C a C)",
            "Mi a Mi (E a E)",
            "La a La (A a A)"
          ],
          "why": "Las teclas blancas de Re a Re generan automáticamente el patrón dórico (T–S–T–T–T–S–T)."
        },
        "fr": {
          "q": "Ré dorien utilise les touches blanches de…",
          "o": [
            "ré à ré",
            "do à do",
            "mi à mi",
            "la à la"
          ],
          "why": "Les touches blanches de Ré à Ré suivent exactement l’ordre T–S–T–T–T–S–T du mode dorien."
        },
        "de": {
          "q": "D-Dorisch verwendet die weißen Tasten von …",
          "o": [
            "D bis D",
            "C bis C",
            "E bis E",
            "A bis A"
          ],
          "why": "Auf den weißen Tasten von D nach D entsteht exakt die dorische Intervallfolge mit großer Sexte und kleiner Septime."
        },
        "it": {
          "q": "Re Dorico usa i tasti bianchi da…",
          "o": [
            "Re a Re",
            "Do a Do",
            "Mi a Mi",
            "La a La"
          ],
          "why": "I tasti bianchi da Re a Re producono esattamente gli intervalli T–S–T–T–T–S–T del modo dorico."
        },
        "pt-BR": {
          "q": "Ré dórico utiliza as teclas brancas de…",
          "o": [
            "Ré a Ré (D a D)",
            "Dó a Dó (C a C)",
            "Mi a Mi (E a E)",
            "Lá a Lá (A a A)"
          ],
          "why": "As teclas brancas de Ré a Ré formam exatamente a sequência T–S–T–T–T–S–T do modo dórico."
        }
      },
      "why": [
        "Playing all white keys from D to D yields the steps W–H–W–W–W–H–W — the exact Dorian pattern.",
        "Clapele albe de la Re la Re produc exact structura T–S–T–T–T–S–T a modului doric."
      ]
    }
  ],
  "ch": [
    {
      "q": [
        "A major triad is…",
        "Un trison major este…"
      ],
      "o": [
        [
          "major 3rd + minor 3rd",
          "terță mare + terță mică"
        ],
        [
          "minor 3rd + major 3rd",
          "terță mică + terță mare"
        ],
        [
          "two major 3rds",
          "două terțe mari"
        ],
        [
          "two minor 3rds",
          "două terțe mici"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A major triad is…",
          "o": [
            "major 3rd + minor 3rd",
            "minor 3rd + major 3rd",
            "two major 3rds",
            "two minor 3rds"
          ],
          "why": "In root position, a major triad stacks a major 3rd (4 semitones) on the bottom and a minor 3rd (3) on top."
        },
        "ro": {
          "q": "Un trison major este…",
          "o": [
            "terță mare + terță mică",
            "terță mică + terță mare",
            "două terțe mari",
            "două terțe mici"
          ],
          "why": "În poziție fundamentală, trisonul major suprapune o terță mare (4 semitonuri) jos și o terță mică (3) sus."
        },
        "es": {
          "q": "Una tríada mayor está formada por…",
          "o": [
            "tercera mayor + tercera menor",
            "tercera menor + tercera mayor",
            "dos terceras mayores",
            "dos terceras menores"
          ],
          "why": "En estado fundamental, la tríada mayor apila una 3.ª mayor (4 semitonos) debajo y una 3.ª menor (3) encima."
        },
        "fr": {
          "q": "Un accord parfait majeur est constitué de…",
          "o": [
            "tierce majeure + tierce mineure",
            "tierce mineure + tierce majeure",
            "deux tierces majeures",
            "deux tierces mineures"
          ],
          "why": "À l’état fondamental, l’accord parfait majeur empile une tierce majeure (4 demi-tons) puis une tierce mineure (3)."
        },
        "de": {
          "q": "Ein Dur-Dreiklang besteht aus …",
          "o": [
            "große Terz + kleine Terz",
            "kleine Terz + große Terz",
            "zwei große Terzen",
            "zwei kleine Terzen"
          ],
          "why": "In Grundstellung schichtet der Durdreiklang zuerst eine große Terz (4 HT) und darüber eine kleine Terz (3 HT)."
        },
        "it": {
          "q": "Da quali intervalli sopra la fondamentale è costituita una triade maggiore?",
          "o": [
            "Terza maggiore (4 semitoni) e quinta giusta (7 semitoni)",
            "Terza minore (3 semitoni) e quinta giusta (7 semitoni)",
            "Terza maggiore e quinta aumentata",
            "Due terze minori sovrapposte"
          ],
          "why": "Allo stato fondamentale la triade maggiore sovrappone una terza maggiore (4 semitoni) e una terza minore (3)."
        },
        "pt-BR": {
          "q": "Uma tríade maior é formada por…",
          "o": [
            "terça maior + terça menor",
            "terça menor + terça maior",
            "duas terças maiores",
            "duas terças menores"
          ],
          "why": "Em posição fundamental, a tríade maior empilha uma 3ª maior (4 semitons) embaixo e uma 3ª menor (3) em cima."
        }
      },
      "why": [
        "In root position, a major triad stacks a major 3rd (4 semitones) on the bottom and a minor 3rd (3) on top.",
        "În poziție fundamentală, trisonul major suprapune o terță mare (4 semitonuri) jos și o terță mică (3) sus."
      ]
    },
    {
      "q": [
        "Listen: which chord quality?",
        "Ascultă: ce tip de acord?"
      ],
      "hear": "ch:60:m",
      "o": [
        [
          "Minor",
          "Minor"
        ],
        [
          "Major",
          "Major"
        ],
        [
          "Diminished",
          "Micșorat"
        ],
        [
          "Augmented",
          "Mărit"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: which chord quality?",
          "o": [
            "Minor",
            "Major",
            "Diminished",
            "Augmented"
          ],
          "why": "A minor triad reverses the two 3rds (minor bottom + major top), softening the brightness into a darker warmth."
        },
        "ro": {
          "q": "Ascultă: ce tip de acord?",
          "o": [
            "Minor",
            "Major",
            "Micșorat",
            "Mărit"
          ],
          "why": "Trisonul minor inversează ordinea celor două terțe (mică jos + mare sus), aducând o culoare mai umbrită și caldă."
        },
        "es": {
          "q": "Escucha atentamente: ¿qué cualidad tiene este acorde?",
          "o": [
            "Menor",
            "Mayor",
            "Disminuido",
            "Aumentado"
          ],
          "why": "La tríada menor invierte las terceras (menor abajo + mayor arriba), dando un matiz más sombrío y recogido."
        },
        "fr": {
          "q": "Écoutez attentivement : quelle est la qualité de cet accord ?",
          "o": [
            "Mineur",
            "Majeur",
            "Diminué",
            "Augmenté"
          ],
          "why": "La triade mineure inverse les deux tierces (mineure en bas + majeure en haut), créant une couleur plus intime."
        },
        "de": {
          "q": "Höre hin: Welche Akkordqualität erklingt?",
          "o": [
            "Moll",
            "Dur",
            "Vermindert",
            "Übermäßig"
          ],
          "why": "Der Molldreiklang dreht die Terzen um (kleine unten, große oben) und klingt dadurch wehmütiger."
        },
        "it": {
          "q": "Ascolta: qual è la qualità dell'accordo?",
          "o": [
            "Minore",
            "Maggiore",
            "Diminuito",
            "Aumentato"
          ],
          "why": "La triade minore inverte le terze (minore sotto + maggiore sopra), creando un timbro più scuro."
        },
        "pt-BR": {
          "q": "Ouça com atenção: qual é a qualidade deste acorde?",
          "o": [
            "Menor",
            "Maior",
            "Diminuto",
            "Aumentado"
          ],
          "why": "A tríade menor inverte as terças (menor embaixo + maior em cima), trazendo sonoridade mais introspectiva."
        }
      },
      "why": [
        "A minor triad reverses the two 3rds (minor bottom + major top), softening the brightness into a darker warmth.",
        "Trisonul minor inversează ordinea celor două terțe (mică jos + mare sus), aducând o culoare mai umbrită și caldă."
      ]
    },
    {
      "q": [
        "E–G–C is C major in…",
        "Mi–Sol–Do este Do major în…"
      ],
      "o": [
        [
          "1st inversion",
          "răsturnarea I"
        ],
        [
          "root position",
          "poziție fundamentală"
        ],
        [
          "2nd inversion",
          "răsturnarea a II-a"
        ],
        [
          "a different key",
          "altă tonalitate"
        ]
      ],
      "i18n": {
        "en": {
          "q": "E–G–C is C major in…",
          "o": [
            "1st inversion",
            "root position",
            "2nd inversion",
            "a different key"
          ],
          "why": "Putting the chord’s 3rd (E) in the bass produces the 1st inversion (C/E, figured bass ⁶)."
        },
        "ro": {
          "q": "Mi–Sol–Do este Do major în…",
          "o": [
            "răsturnarea I",
            "poziție fundamentală",
            "răsturnarea a II-a",
            "altă tonalitate"
          ],
          "why": "Așezarea terței acordului (Mi) în bas formează răsturnarea întâi (acord de sextă, C/E)."
        },
        "es": {
          "q": "Las notas Mi–Sol–Do corresponden al acorde de Do mayor en…",
          "o": [
            "primera inversión",
            "estado fundamental",
            "segunda inversión",
            "otra tonalidad"
          ],
          "why": "Colocar la tercera del acorde (Mi) en el bajo produce la 1.ª inversión (C/E)."
        },
        "fr": {
          "q": "Mi–Sol–Do correspond à l’accord de do majeur en…",
          "o": [
            "1er renversement",
            "état fondamental",
            "2e renversement",
            "une autre tonalité"
          ],
          "why": "Mettre la tierce de l’accord (Mi) à la basse donne le 1er renversement (C/E, accord de sixte)."
        },
        "de": {
          "q": "Liegt die Terz des Akkords im Bass, handelt es sich um die …",
          "o": [
            "1. Umkehrung (Sextakkord)",
            "Grundstellung",
            "2. Umkehrung (Quartsextakkord)",
            "3. Umkehrung"
          ],
          "why": "Liegt die Terz (E) im Bass, steht der Dreiklang in der 1. Umkehrung (Sextakkord C/E)."
        },
        "it": {
          "q": "Mi–Sol–Do è Do maggiore in…",
          "o": [
            "primo rivolto",
            "stato fondamentale",
            "secondo rivolto",
            "un’altra tonalità"
          ],
          "why": "Porre la terza dell’accordo (Mi) al basso genera il 1° rivolto (C/E)."
        },
        "pt-BR": {
          "q": "As notas Mi–Sol–Dó formam o acorde de Dó maior em…",
          "o": [
            "1ª inversão",
            "posição fundamental",
            "2ª inversão",
            "outra tonalidade"
          ],
          "why": "Colocar a terça do acorde (Mi) no baixo gera a 1ª inversão (C/E)."
        }
      },
      "why": [
        "Putting the chord’s 3rd (E) in the bass produces the 1st inversion (C/E, figured bass ⁶).",
        "Așezarea terței acordului (Mi) în bas formează răsturnarea întâi (acord de sextă, C/E)."
      ]
    },
    {
      "q": [
        "Play A minor (A, C, E) — any octave or inversion.",
        "Cântă La minor (La, Do, Mi) — orice octavă sau răsturnare."
      ],
      "pcs": [
        9,
        0,
        4
      ],
      "i18n": {
        "en": {
          "q": "Play A minor (A, C, E) — any octave or inversion.",
          "o": null,
          "why": "A minor combines root A, minor 3rd C (+3 semitones), and perfect 5th E (+7 semitones)."
        },
        "ro": {
          "q": "Cântă La minor (La, Do, Mi) — orice octavă sau răsturnare.",
          "o": null,
          "why": "La minor reunește fundamentala La, terța mică Do (+3 semitonuri) și cvinta perfectă Mi (+7 semitonuri)."
        },
        "es": {
          "q": "Toca el acorde de La menor: La, Do y Mi (A, C, E) en cualquier octava o inversión.",
          "why": "La menor combina fundamental La, 3.ª menor Do y 5.ª justa Mi."
        },
        "fr": {
          "q": "Jouez la mineur (la, do, mi) — n’importe quelle octave ou renversement.",
          "why": "La mineur réunit la fondamentale La, la tierce mineure Do et la quinte juste Mi."
        },
        "de": {
          "q": "Spiele a-Moll (A, C, E) — in beliebiger Oktave oder Umkehrung.",
          "why": "a-Moll besteht aus Grundton A, kleiner Terz C und reiner Quinte E."
        },
        "it": {
          "q": "Suona La minore (La, Do, Mi), in qualsiasi ottava o rivolto.",
          "why": "La minore unisce fondamentale La, terza minore Do e quinta giusta Mi."
        },
        "pt-BR": {
          "q": "Toque o acorde de Lá menor (Lá, Dó, Mi) — em qualquer oitava ou inversão.",
          "why": "Lá menor reúne fundamental Lá, 3ª menor Dó e 5ª justa Mi."
        }
      },
      "why": [
        "A minor combines root A, minor 3rd C (+3 semitones), and perfect 5th E (+7 semitones).",
        "La minor reunește fundamentala La, terța mică Do (+3 semitonuri) și cvinta perfectă Mi (+7 semitonuri)."
      ]
    },
    {
      "q": [
        "Play F major (F, A, C).",
        "Cântă Fa major (Fa, La, Do)."
      ],
      "pcs": [
        5,
        9,
        0
      ],
      "i18n": {
        "en": {
          "q": "Play F major (F, A, C).",
          "o": null,
          "why": "F major uses only white keys: root F, major 3rd A (+4 semitones), and perfect 5th C (+7 semitones)."
        },
        "ro": {
          "q": "Cântă Fa major (Fa, La, Do).",
          "o": null,
          "why": "Fa major folosește doar clape albe: Fa (fundamentală), La (+4 semitonuri) și Do (+7 semitonuri)."
        },
        "es": {
          "q": "Toca el acorde de Fa mayor: Fa, La y Do (F, A, C).",
          "why": "Fa mayor usa solo teclas blancas: Fa (fundamental), La (3.ª mayor) y Do (5.ª justa)."
        },
        "fr": {
          "q": "Jouez fa majeur (fa, la, do).",
          "why": "Fa majeur n’utilise que des touches blanches : Fa, La et Do."
        },
        "de": {
          "q": "Spiele den F-Dur-Dreiklang (F, A, C).",
          "why": "F-Dur nutzt nur weiße Tasten: Grundton F, große Terz A und reine Quinte C."
        },
        "it": {
          "q": "Suona Fa maggiore (Fa, La, Do).",
          "why": "Fa maggiore usa solo tasti bianchi: Fa, La e Do."
        },
        "pt-BR": {
          "q": "Toque o acorde de Fá maior (Fá, Lá, Dó).",
          "why": "Fá maior usa apenas teclas brancas: Fá, Lá e Dó."
        }
      },
      "why": [
        "F major uses only white keys: root F, major 3rd A (+4 semitones), and perfect 5th C (+7 semitones).",
        "Fa major folosește doar clape albe: Fa (fundamentală), La (+4 semitonuri) și Do (+7 semitonuri)."
      ]
    }
  ],
  "ch7": [
    {
      "q": [
        "C7 contains…",
        "Do7 conține…"
      ],
      "o": [
        [
          "C E G B♭",
          "Do Mi Sol Si♭"
        ],
        [
          "C E G B",
          "Do Mi Sol Si"
        ],
        [
          "C E♭ G B♭",
          "Do Mi♭ Sol Si♭"
        ],
        [
          "C E♭ G♭ A",
          "Do Mi♭ Sol♭ La"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C7 contains…",
          "o": [
            "C E G B♭",
            "C E G B",
            "C E♭ G B♭",
            "C E♭ G♭ A"
          ],
          "why": "A dominant 7th symbol like C7 adds a minor 7th (B♭, 10 semitones above root) to the major triad C–E–G."
        },
        "ro": {
          "q": "Do7 conține…",
          "o": [
            "Do Mi Sol Si♭",
            "Do Mi Sol Si",
            "Do Mi♭ Sol Si♭",
            "Do Mi♭ Sol♭ La"
          ],
          "why": "Notația C7 desemnează acordul de septimă de dominantă: trisonul major Do–Mi–Sol plus septima mică Si♭ (10 semitonuri peste fundamentală)."
        },
        "es": {
          "q": "El acorde C7 (Do séptima de dominante) contiene las notas…",
          "o": [
            "Do Mi Sol Si♭ (C E G B♭)",
            "Do Mi Sol Si (C E G B)",
            "Do Mi♭ Sol Si♭ (C E♭ G B♭)",
            "Do Mi♭ Sol♭ La (C E♭ G♭ A)"
          ],
          "why": "El cifrado C7 indica séptima de dominante: tríada mayor Do–Mi–Sol más séptima menor Si♭."
        },
        "fr": {
          "q": "L’accord C7 (do 7e de dominante) est composé de…",
          "o": [
            "Do Mi Sol Si♭ (C E G B♭)",
            "Do Mi Sol Si (C E G B)",
            "Do Mi♭ Sol Si♭ (C E♭ G B♭)",
            "Do Mi♭ Sol♭ La (C E♭ G♭ A)"
          ],
          "why": "Le symbole C7 ajoute une septième mineure (Si♭) à la triade majeure Do–Mi–Sol."
        },
        "de": {
          "q": "C7 enthält …",
          "o": [
            "C E G B",
            "C E G H",
            "C Es G B",
            "C Es Ges A"
          ],
          "why": "Das Symbol C7 steht für den Dominantseptakkord: Durdreiklang C–E–G plus kleine Septime B (Bb)."
        },
        "it": {
          "q": "Quale formula descrive l'accordo di settima di dominante (7)?",
          "o": [
            "Triade maggiore + 7ª minore (1 3 5 ♭7)",
            "Triade maggiore + 7ª maggiore (1 3 5 7)",
            "Triade minore + 7ª minore (1 ♭3 5 ♭7)",
            "Triade diminuita + 7ª minore"
          ],
          "why": "La sigla C7 indica l’accordo di settima di dominante: triade maggiore Do–Mi–Sol più settima minore Si♭."
        },
        "pt-BR": {
          "q": "O acorde C7 (Dó com sétima da dominante) contém as notas…",
          "o": [
            "Dó Mi Sol Si♭ (C E G B♭)",
            "Dó Mi Sol Si (C E G B)",
            "Dó Mi♭ Sol Si♭ (C E♭ G B♭)",
            "Dó Mi♭ Sol♭ Lá (C E♭ G♭ A)"
          ],
          "why": "A cifra C7 significa sétima da dominante: tríade maior Dó–Mi–Sol com sétima menor Si♭."
        }
      },
      "why": [
        "A dominant 7th symbol like C7 adds a minor 7th (B♭, 10 semitones above root) to the major triad C–E–G.",
        "Notația C7 desemnează acordul de septimă de dominantă: trisonul major Do–Mi–Sol plus septima mică Si♭ (10 semitonuri peste fundamentală)."
      ]
    },
    {
      "q": [
        "Listen: which seventh chord?",
        "Ascultă: ce acord de septimă?"
      ],
      "hear": "ch:60:maj7",
      "o": [
        [
          "Major 7th (maj7)",
          "Septimă mare (maj7)"
        ],
        [
          "Dominant 7th (7)",
          "Septimă de dominantă (7)"
        ],
        [
          "Minor 7th (m7)",
          "Septimă mică (m7)"
        ],
        [
          "Diminished 7th (dim7)",
          "Septimă micșorată (dim7)"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: which seventh chord?",
          "o": [
            "Major 7th (maj7)",
            "Dominant 7th (7)",
            "Minor 7th (m7)",
            "Diminished 7th (dim7)"
          ],
          "why": "Major 7th (maj7) combines a major triad with a sweet, luminous major 7th (11 semitones above the root)."
        },
        "ro": {
          "q": "Ascultă: ce acord de septimă?",
          "o": [
            "Septimă mare (maj7)",
            "Septimă de dominantă (7)",
            "Septimă mică (m7)",
            "Septimă micșorată (dim7)"
          ],
          "why": "Acordul maj7 adaugă o septimă mare (11 semitonuri) peste trisonul major, dând un caracter cald și luminos."
        },
        "es": {
          "q": "Escucha atentamente: ¿qué acorde de séptima suena?",
          "o": [
            "Séptima mayor (maj7)",
            "Séptima de dominante (7)",
            "Séptima menor (m7)",
            "Séptima disminuida (dim7)"
          ],
          "why": "Maj7 suma una séptima mayor (11 semitonos) a la tríada mayor, creando una sonoridad cálida y luminosa."
        },
        "fr": {
          "q": "Écoutez attentivement : quel accord de septième entendez-vous ?",
          "o": [
            "Septième majeure (maj7)",
            "Septième de dominante (7)",
            "Septième mineure (m7)",
            "Septième diminuée (dim7)"
          ],
          "why": "L’accord maj7 ajoute une septième majeure (11 demi-tons) à la triade majeure, d’où sa couleur veloutée."
        },
        "de": {
          "q": "Welcher Akkord erklingt hier?",
          "o": [
            "Großer Septakkord (maj7)",
            "Dominantseptakkord (7)",
            "Moll-Septakkord (m7)",
            "Verminderter Septakkord (dim7)"
          ],
          "why": "Maj7 fügt dem Durdreiklang die große Septime (11 HT) hinzu und klingt schwebend und warm."
        },
        "it": {
          "q": "Ascolta: quale accordo di settima è?",
          "o": [
            "Settima maggiore (maj7)",
            "Settima di dominante (7)",
            "Settima minore (m7)",
            "Settima diminuita (dim7)"
          ],
          "why": "L’accordo maj7 aggiunge una settima maggiore (11 semitoni) alla triade maggiore, risultando morbido e luminoso."
        },
        "pt-BR": {
          "q": "Ouça com atenção: qual acorde de sétima está soando?",
          "o": [
            "Sétima maior (maj7)",
            "Sétima dominante (7)",
            "Sétima menor (m7)",
            "Sétima diminuta (dim7)"
          ],
          "why": "O acorde maj7 soma uma 7ª maior (11 semitons) à tríade maior, produzindo um som suave e luminoso."
        }
      },
      "why": [
        "Major 7th (maj7) combines a major triad with a sweet, luminous major 7th (11 semitones above the root).",
        "Acordul maj7 adaugă o septimă mare (11 semitonuri) peste trisonul major, dând un caracter cald și luminos."
      ]
    },
    {
      "q": [
        "Bm7♭5 (half-diminished) is the chord on which degree of C major?",
        "Pe ce treaptă din Do major se formează Sim7♭5 (semimicșorat)?"
      ],
      "o": [
        "vii",
        "ii",
        "V",
        "iii"
      ],
      "i18n": {
        "en": {
          "q": "Bm7♭5 (half-diminished) is the chord on which degree of C major?",
          "o": [
            "vii",
            "ii",
            "V",
            "iii"
          ],
          "why": "Stacking C major white keys from the 7th note B gives B–D–F–A: diminished triad + minor 7th (half-diminished viiø7)."
        },
        "ro": {
          "q": "Pe ce treaptă din Do major se formează Sim7♭5 (semimicșorat)?",
          "o": [
            "vii",
            "ii",
            "V",
            "iii"
          ],
          "why": "Suprapunând în terțe clapele albe din Do major, de la treapta a VII-a (Si), obținem Si–Re–Fa–La: trison micșorat + septimă mică (acord semimicșorat viiø7)."
        },
        "es": {
          "q": "Bm7♭5 (Si semidisminuido) ¿sobre qué grado de Do mayor se construye?",
          "o": [
            "vii°",
            "ii",
            "V",
            "iii"
          ],
          "why": "Al apilar por terceras las notas de Do mayor desde el 7.º grado (Si) resulta Si–Re–Fa–La (viiø7)."
        },
        "fr": {
          "q": "Bm7♭5 (si demi-diminué) est l’accord bâti sur quel degré de do majeur ?",
          "o": [
            "vii°",
            "ii",
            "V",
            "iii"
          ],
          "why": "En empilant les notes de Do majeur depuis le 7e degré Si, on obtient Si–Ré–Fa–La (septième demi-diminuée viiø7)."
        },
        "de": {
          "q": "Auf welcher Stufe von C-Dur bildet sich der halbverminderte Akkord (m7♭5)?",
          "o": [
            "vii",
            "ii",
            "V",
            "iii"
          ],
          "why": "Schichtet man die leitereigenen Töne von C-Dur ab dem 7. Ton H, entsteht H–D–F–A (halbvermindert viiø7)."
        },
        "it": {
          "q": "Bm7♭5 (semidiminuito) è l’accordo su quale grado di Do maggiore?",
          "o": [
            "vii",
            "ii",
            "V",
            "iii"
          ],
          "why": "Sovrapponendo i gradi di Do maggiore dal VII grado Si nasce Si–Re–Fa–La (semidiminuito viiø7)."
        },
        "pt-BR": {
          "q": "Bm7♭5 (Si meio-diminuto) é o acorde sobre qual grau de Dó maior?",
          "o": [
            "vii°",
            "ii",
            "V",
            "iii"
          ],
          "why": "Empilhando as terças da escala de Dó maior a partir do 7º grau Si surge Si–Ré–Fá–Lá (meio-diminuto viiø7)."
        }
      },
      "why": [
        "Stacking C major white keys from the 7th note B gives B–D–F–A: diminished triad + minor 7th (half-diminished viiø7).",
        "Suprapunând în terțe clapele albe din Do major, de la treapta a VII-a (Si), obținem Si–Re–Fa–La: trison micșorat + septimă mică (acord semimicșorat viiø7)."
      ]
    },
    {
      "q": [
        "C/E means…",
        "Do/Mi înseamnă…"
      ],
      "o": [
        [
          "a C chord with E in the bass",
          "acord de Do cu Mi în bas"
        ],
        [
          "C then E",
          "Do apoi Mi"
        ],
        [
          "C or E major",
          "Do sau Mi major"
        ],
        [
          "C minor",
          "Do minor"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C/E means…",
          "o": [
            "a C chord with E in the bass",
            "C then E",
            "C or E major",
            "C minor"
          ],
          "why": "In slash chord notation X/Y, the note left of the slash is the chord and the note right of the slash is the bass."
        },
        "ro": {
          "q": "Do/Mi înseamnă…",
          "o": [
            "acord de Do cu Mi în bas",
            "Do apoi Mi",
            "Do sau Mi major",
            "Do minor"
          ],
          "why": "În notația X/Y, stânga barei indică acordul (Do major), iar dreapta, nota din bas (Mi)."
        },
        "es": {
          "q": "La indicación C/E significa…",
          "o": [
            "un acorde de Do con Mi en el bajo",
            "tocar Do y luego Mi",
            "acorde de Do o Mi mayor",
            "un acorde de Do menor"
          ],
          "why": "En el cifrado con barra X/Y, la izquierda nombra el acorde y la derecha fija la nota del bajo."
        },
        "fr": {
          "q": "La notation C/E désigne…",
          "o": [
            "un accord de do avec mi à la basse",
            "do puis mi successivement",
            "do majeur ou mi majeur",
            "un accord de do mineur"
          ],
          "why": "Dans la notation X/Y, la gauche indique l’accord et la droite impose la note la plus grave (la basse)."
        },
        "de": {
          "q": "Was bedeutet das Akkordsymbol C/E?",
          "o": [
            "Ein C-Dur-Akkord mit dem Ton E im Bass",
            "C gefolgt von E",
            "C-Dur oder E-Dur wahlweise",
            "C-Moll"
          ],
          "why": "Beim Slash-Akkord X/Y bezeichnet links den Akkord (C) und rechts den tiefsten Basston (E)."
        },
        "it": {
          "q": "Cosa significa una sigla di accordo con barra obliqua come C/E?",
          "o": [
            "Accordo di Do maggiore con Mi al basso (primo rivolto)",
            "Suonare due accordi insieme",
            "L'accordo è opzionale",
            "Il tempo è in levare"
          ],
          "why": "Nella notazione X/Y la parte a sinistra indica l’accordo e quella a destra il basso effettivo."
        },
        "pt-BR": {
          "q": "A cifra C/E significa…",
          "o": [
            "um acorde de Dó com Mi no baixo",
            "tocar Dó e depois Mi",
            "acorde de Dó ou Mi maior",
            "acorde de Dó menor"
          ],
          "why": "Na cifra com barra X/Y, à esquerda fica o acorde e à direita a nota mais grave (baixo)."
        }
      },
      "why": [
        "In slash chord notation X/Y, the note left of the slash is the chord and the note right of the slash is the bass.",
        "În notația X/Y, stânga barei indică acordul (Do major), iar dreapta, nota din bas (Mi)."
      ]
    },
    {
      "q": [
        "Csus4 replaces the 3rd with…",
        "Do sus4 înlocuiește terța cu…"
      ],
      "o": [
        [
          "the 4th (F)",
          "cvarta (Fa)"
        ],
        [
          "the 2nd (D)",
          "secunda (Re)"
        ],
        [
          "the 6th (A)",
          "sexta (La)"
        ],
        [
          "the 7th (B♭)",
          "septima (Si♭)"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Csus4 replaces the 3rd with…",
          "o": [
            "the 4th (F)",
            "the 2nd (D)",
            "the 6th (A)",
            "the 7th (B♭)"
          ],
          "why": "“Sus4” removes the 3rd (neither major nor minor) and suspends the 4th (F in C) waiting to resolve down to E."
        },
        "ro": {
          "q": "Do sus4 înlocuiește terța cu…",
          "o": [
            "cvarta (Fa)",
            "secunda (Re)",
            "sexta (La)",
            "septima (Si♭)"
          ],
          "why": "„Sus4” elimină terța (acordul nu mai e nici major, nici minor) și o înlocuiește cu cvarta (Fa în Do), care tinde să rezolve descendent pe Mi."
        },
        "es": {
          "q": "El acorde Csus4 sustituye la tercera por…",
          "o": [
            "la cuarta (Fa / F)",
            "la segunda (Re / D)",
            "la sexta (La / A)",
            "la séptima (Si♭ / B♭)"
          ],
          "why": "“Sus4” sustituye la tercera por la cuarta (Fa en Do), creando una suspensión abierta."
        },
        "fr": {
          "q": "L’accord Csus4 remplace la tierce par…",
          "o": [
            "la quarte (fa)",
            "la seconde (ré)",
            "la sixte (la)",
            "la septième (si♭)"
          ],
          "why": "« Sus4 » remplace la tierce par la quarte (Fa en Do), créant une suspension ouverte."
        },
        "de": {
          "q": "Ein Csus4-Akkord ersetzt die Terz durch …",
          "o": [
            "die Quarte (F)",
            "die Sekunde (D)",
            "die Sexte (A)",
            "die Septime (B)"
          ],
          "why": "„Sus4“ ersetzt die Terz durch die Quarte (F statt E), wodurch der Akkord schwebend offen bleibt."
        },
        "it": {
          "q": "Quali note compongono un accordo sospeso sus4?",
          "o": [
            "Fondamentale, quarta giusta e quinta giusta (la 3ª è sostituita dalla 4ª)",
            "Fondamentale, terza e quinta",
            "Fondamentale, seconda e quarta",
            "Solo note alterate"
          ],
          "why": "“Sus4” sostituisce la terza con la quarta (Fa in Do), lasciando il colore sospeso prima della risoluzione."
        },
        "pt-BR": {
          "q": "O acorde Csus4 substitui a terça por…",
          "o": [
            "a quarta (Fá / F)",
            "a segunda (Ré / D)",
            "a sexta (Lá / A)",
            "a sétima (Si♭ / B♭)"
          ],
          "why": "“Sus4” troca a terça pela quarta (Fá em Dó), criando uma suspensão aberta sem definição maior/menor."
        }
      },
      "why": [
        "“Sus4” removes the 3rd (neither major nor minor) and suspends the 4th (F in C) waiting to resolve down to E.",
        "„Sus4” elimină terța (acordul nu mai e nici major, nici minor) și o înlocuiește cu cvarta (Fa în Do), care tinde să rezolve descendent pe Mi."
      ]
    },
    {
      "q": [
        "Play G7 (G, B, D, F).",
        "Cântă Sol7 (Sol, Si, Re, Fa)."
      ],
      "pcs": [
        7,
        11,
        2,
        5
      ],
      "i18n": {
        "en": {
          "q": "Play G7 (G, B, D, F).",
          "o": null,
          "why": "G7 builds the dominant 7th of C: G (root), B (major 3rd), D (5th), and F (minor 7th)."
        },
        "ro": {
          "q": "Cântă Sol7 (Sol, Si, Re, Fa).",
          "o": null,
          "why": "Sol7 este acordul de septimă de dominantă din Do major: Sol (fundamentală), Si (terță mare), Re (cvintă) și Fa (septimă mică)."
        },
        "es": {
          "q": "Toca G7: Sol, Si, Re y Fa (G, B, D, F).",
          "why": "G7 es la dominante de Do: Sol (fundamental), Si (3.ª mayor), Re (5.ª) y Fa (7.ª menor)."
        },
        "fr": {
          "q": "Jouez G7 (sol, si, ré, fa).",
          "why": "G7 est l’accord de septième de dominante de Do : Sol, Si, Ré et Fa."
        },
        "de": {
          "q": "Spiele G7 (G, H, D, F).",
          "why": "G7 ist der Dominantseptakkord von C-Dur aus den weißen Tasten G–H–D–F."
        },
        "it": {
          "q": "Suona Sol7 (Sol, Si, Re, Fa).",
          "why": "G7 è l’accordo di settima di dominante di Do: Sol, Si, Re e Fa."
        },
        "pt-BR": {
          "q": "Toque G7: Sol, Si, Ré e Fá (G, B, D, F).",
          "why": "G7 é a dominante com sétima de Dó: Sol (fundamental), Si (3ª maior), Ré (5ª) e Fá (7ª menor)."
        }
      },
      "why": [
        "G7 builds the dominant 7th of C: G (root), B (major 3rd), D (5th), and F (minor 7th).",
        "Sol7 este acordul de septimă de dominantă din Do major: Sol (fundamentală), Si (terță mare), Re (cvintă) și Fa (septimă mică)."
      ]
    }
  ],
  "pr": [
    {
      "q": [
        "In C major, the V chord is…",
        "În Do major, acordul V este…"
      ],
      "o": [
        [
          "G major",
          "Sol major"
        ],
        [
          "F major",
          "Fa major"
        ],
        [
          "A minor",
          "La minor"
        ],
        [
          "E minor",
          "Mi minor"
        ]
      ],
      "i18n": {
        "en": {
          "q": "In C major, the V chord is…",
          "o": [
            "G major",
            "F major",
            "A minor",
            "E minor"
          ],
          "why": "Count five letters up from C (C–D–E–F–G): degree 5 in C major builds the major triad G–B–D."
        },
        "ro": {
          "q": "În Do major, acordul V este…",
          "o": [
            "Sol major",
            "Fa major",
            "La minor",
            "Mi minor"
          ],
          "why": "Numărând 5 trepte de la Do (Do–Re–Mi–Fa–Sol), acordul de treapta a V-a este Sol major."
        },
        "es": {
          "q": "En la tonalidad de Do mayor, el acorde V es…",
          "o": [
            "Sol mayor (G)",
            "Fa mayor (F)",
            "La menor (Am)",
            "Mi menor (Em)"
          ],
          "why": "Contando 5 grados desde Do (Do–Re–Mi–Fa–Sol), la tríada sobre el V grado es Sol mayor."
        },
        "fr": {
          "q": "En do majeur, l’accord V est…",
          "o": [
            "Sol majeur",
            "Fa majeur",
            "La mineur",
            "Mi mineur"
          ],
          "why": "Cinq degrés au-dessus de Do mènent à Sol : le Ve degré de Do majeur est Sol majeur."
        },
        "de": {
          "q": "Welcher Akkord ist die Dominante (V) in C-Dur?",
          "o": [
            "G-Dur",
            "F-Dur",
            "a-Moll",
            "e-Moll"
          ],
          "why": "Fünf Stufen über C liegt G — die V. Stufe in C-Dur ist der G-Dur-Dreiklang (G–H–D)."
        },
        "it": {
          "q": "In Do maggiore, l’accordo di V grado è…",
          "o": [
            "Sol maggiore",
            "Fa maggiore",
            "La minore",
            "Mi minore"
          ],
          "why": "Salendo di 5 gradi da Do si raggiunge Sol: il V grado di Do maggiore è Sol maggiore."
        },
        "pt-BR": {
          "q": "Em Dó maior, o acorde V é…",
          "o": [
            "Sol maior (G)",
            "Fá maior (F)",
            "Lá menor (Am)",
            "Mi menor (Em)"
          ],
          "why": "Cinco graus acima de Dó está Sol — o acorde de V grau em Dó maior é Sol maior."
        }
      },
      "why": [
        "Count five letters up from C (C–D–E–F–G): degree 5 in C major builds the major triad G–B–D.",
        "Numărând 5 trepte de la Do (Do–Re–Mi–Fa–Sol), acordul de treapta a V-a este Sol major."
      ]
    },
    {
      "q": [
        "Which chords are minor in a major key?",
        "Care acorduri sunt minore într-o tonalitate majoră?"
      ],
      "o": [
        "ii, iii, vi",
        "I, IV, V",
        "ii, V, vii°",
        "iii, IV, vi"
      ],
      "i18n": {
        "en": {
          "q": "Which chords are minor in a major key?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "In any major key, I, IV, and V are major, vii° is diminished, and degrees ii, iii, and vi are minor."
        },
        "ro": {
          "q": "Care acorduri sunt minore într-o tonalitate majoră?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "În orice tonalitate majoră, I, IV și V sunt majore, vii° este micșorat, iar treptele ii, iii și vi sunt minore."
        },
        "es": {
          "q": "¿Qué acordes son menores en una tonalidad mayor?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "En modo mayor, I, IV y V son mayores, vii° es disminuido y los grados ii, iii y vi son menores."
        },
        "fr": {
          "q": "Quels accords sont mineurs dans une tonalité majeure ?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "En mode majeur, I, IV et V sont majeurs, vii° est diminué, et les degrés ii, iii et vi sont mineurs."
        },
        "de": {
          "q": "Welche Stufenakkorde sind in einer Dur-Tonart Moll-Akkorde?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "In Dur sind I, IV und V Durdreiklänge, vii° vermindert, und die Stufen ii, iii und vi sind Moll."
        },
        "it": {
          "q": "Quali accordi sono minori in una tonalità maggiore?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "Nel modo maggiore I, IV e V sono maggiori, vii° è diminuito e ii, iii, vi sono accordi minori."
        },
        "pt-BR": {
          "q": "Quais acordes são menores em uma tonalidade maior?",
          "o": [
            "ii, iii, vi",
            "I, IV, V",
            "ii, V, vii°",
            "iii, IV, vi"
          ],
          "why": "No tom maior, I, IV e V são maiores, vii° é diminuto e os graus ii, iii e vi são menores."
        }
      },
      "why": [
        "In any major key, I, IV, and V are major, vii° is diminished, and degrees ii, iii, and vi are minor.",
        "În orice tonalitate majoră, I, IV și V sunt majore, vii° este micșorat, iar treptele ii, iii și vi sunt minore."
      ]
    },
    {
      "q": [
        "How many bars in a standard blues form?",
        "Câte măsuri are forma standard de blues?"
      ],
      "o": [
        "12",
        "8",
        "16",
        "4"
      ],
      "i18n": {
        "en": {
          "q": "How many bars in a standard blues form?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "The standard chorus splits 12 bars into three 4-bar lines: 4 bars around I, 4 starting on IV → I, and 4 on V → IV → I."
        },
        "ro": {
          "q": "Câte măsuri are forma standard de blues?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "Forma clasică de blues are 12 măsuri împărțite în trei fraze de câte 4 măsuri (I / IV–I / V–IV–I)."
        },
        "es": {
          "q": "¿Cuántos compases tiene una rueda de blues estándar?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "El blues estándar abarca 12 compases organizados en tres frases de 4 compases cada una."
        },
        "fr": {
          "q": "Combien de mesures comporte une grille de blues standard ?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "Le blues classique dure 12 mesures découpées en trois phrases carrées de 4 mesures."
        },
        "de": {
          "q": "Wie viele Takte umfasst das klassische Blues-Schema?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "Das Standard-Bluesschema umfasst 12 Takte in drei viertaktigen Phrasen."
        },
        "it": {
          "q": "Quante battute ha un blues classico?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "Il blues classico è strutturato in 12 battute suddivise in tre frasi da 4 battute."
        },
        "pt-BR": {
          "q": "Quantos compassos tem uma forma padrão de blues?",
          "o": [
            "12",
            "8",
            "16",
            "4"
          ],
          "why": "O blues clássico tem 12 compassos organizados em três frases de 4 compassos."
        }
      },
      "why": [
        "The standard chorus splits 12 bars into three 4-bar lines: 4 bars around I, 4 starting on IV → I, and 4 on V → IV → I.",
        "Forma clasică de blues are 12 măsuri împărțite în trei fraze de câte 4 măsuri (I / IV–I / V–IV–I)."
      ]
    },
    {
      "q": [
        "In a 12-bar blues, bar 5 goes to…",
        "Într-un blues pe 12 măsuri, măsura 5 merge pe…"
      ],
      "o": [
        "IV",
        "V",
        "I",
        "vi"
      ],
      "i18n": {
        "en": {
          "q": "In a 12-bar blues, bar 5 goes to…",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "After four bars on the tonic I, bars 5–6 brighten the harmony by moving up to the subdominant IV."
        },
        "ro": {
          "q": "Într-un blues pe 12 măsuri, măsura 5 merge pe…",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "După primele 4 măsuri pe tonică (I), măsurile 5–6 luminează armonia urcând pe subdominantă (IV)."
        },
        "es": {
          "q": "En un blues de 12 compases, el compás 5 pasa a…",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "Tras cuatro compases en tónica (I), el compás 5 sube al acorde de subdominante (IV)."
        },
        "fr": {
          "q": "Dans un blues en 12 mesures, la mesure 5 va sur…",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "Après quatre mesures sur la tonique (I), la 5e mesure ouvre la phrase suivante sur la sous-dominante (IV)."
        },
        "de": {
          "q": "Zu welcher Stufe wechselt das 12-Takt-Blues-Schema typischerweise in Takt 5?",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "Nach vier Takten Tonika (I) wechselt Takt 5 typischerweise zur Subdominante (IV)."
        },
        "it": {
          "q": "In un blues a 12 battute, la battuta 5 va su…",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "Dopo quattro battute di tonica (I), la battuta 5 sposta l’armonia sulla sottodominante (IV)."
        },
        "pt-BR": {
          "q": "Em um blues de 12 compassos, o compasso 5 vai para…",
          "o": [
            "IV",
            "V",
            "I",
            "vi"
          ],
          "why": "Após quatro compassos na tônica (I), o compasso 5 vai para a subdominante (IV)."
        }
      },
      "why": [
        "After four bars on the tonic I, bars 5–6 brighten the harmony by moving up to the subdominant IV.",
        "După primele 4 măsuri pe tonică (I), măsurile 5–6 luminează armonia urcând pe subdominantă (IV)."
      ]
    },
    {
      "q": [
        "Play the IV chord in C (F, A, C).",
        "Cântă acordul IV din Do (Fa, La, Do)."
      ],
      "pcs": [
        5,
        9,
        0
      ],
      "i18n": {
        "en": {
          "q": "Play the IV chord in C (F, A, C).",
          "o": null,
          "why": "Degree 4 of C major is F, so the IV triad is F–A–C."
        },
        "ro": {
          "q": "Cântă acordul IV din Do (Fa, La, Do).",
          "o": null,
          "why": "Treapta a IV-a în Do major este Fa, astfel că acordul IV este Fa–La–Do."
        },
        "es": {
          "q": "Toca el acorde IV en Do: Fa, La y Do (F, A, C).",
          "why": "El 4.º grado de Do mayor es Fa, por lo que el acorde IV es Fa–La–Do."
        },
        "fr": {
          "q": "Jouez l’accord IV en do (fa, la, do).",
          "why": "Le 4e degré de Do majeur est Fa : l’accord de IV est donc Fa–La–Do."
        },
        "de": {
          "q": "Spiele die Subdominante (IV) in C-Dur (F, A, C).",
          "why": "Die 4. Stufe von C-Dur ist F; der IV-Dreiklang lautet somit F–A–C."
        },
        "it": {
          "q": "Suona l'accordo IV in Do maggiore (Fa, La, Do).",
          "why": "Il IV grado di Do maggiore è Fa, per cui la triade di IV è Fa–La–Do."
        },
        "pt-BR": {
          "q": "Toque o acorde IV em Dó: Fá, Lá e Dó (F, A, C).",
          "why": "O 4º grau de Dó maior é Fá; logo a tríade IV é Fá–Lá–Dó."
        }
      },
      "why": [
        "Degree 4 of C major is F, so the IV triad is F–A–C.",
        "Treapta a IV-a în Do major este Fa, astfel că acordul IV este Fa–La–Do."
      ]
    }
  ],
  "cad": [
    {
      "q": [
        "V → I is a…",
        "V → I este o…"
      ],
      "o": [
        [
          "perfect (authentic) cadence",
          "cadență perfectă (autentică)"
        ],
        [
          "plagal cadence",
          "cadență plagală"
        ],
        [
          "half cadence",
          "semicadență"
        ],
        [
          "deceptive cadence",
          "cadență întreruptă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "V → I is a…",
          "o": [
            "perfect (authentic) cadence",
            "plagal cadence",
            "half cadence",
            "deceptive cadence"
          ],
          "why": "Moving from dominant V directly onto a root-position tonic I releases all leading-tone tension for a complete close."
        },
        "ro": {
          "q": "V → I este o…",
          "o": [
            "cadență perfectă (autentică)",
            "cadență plagală",
            "semicadență",
            "cadență întreruptă"
          ],
          "why": "Rezolvarea dominantei V direct pe tonica I în poziție fundamentală închide fraza cu o senzație deplină de repaus."
        },
        "es": {
          "q": "La progresión V → I es una cadencia…",
          "o": [
            "auténtica (perfecta)",
            "plagal",
            "semicadencia",
            "rota o engañosa"
          ],
          "why": "Ir de la dominante V a la tónica I en estado fundamental resuelve toda la tensión con cierre conclusivo."
        },
        "fr": {
          "q": "L’enchaînement V → I forme une cadence…",
          "o": [
            "parfaite (authentique)",
            "plagale",
            "demi-cadence",
            "rompue (évitée)"
          ],
          "why": "Aller de la dominante V à la tonique I à l’état fondamental résout la sensible et conclut la phrase."
        },
        "de": {
          "q": "Die Akkordfolge V → I bezeichnet man als …",
          "o": [
            "Ganzschluss (authentische Kadenz)",
            "Plagalschluss",
            "Halbschluss",
            "Trugschluss"
          ],
          "why": "Der Schritt von der Dominante V zur Tonika I in Grundstellung löst alle Spannung und schließt vollständig ab."
        },
        "it": {
          "q": "Quale passaggio armonico definisce la cadenza perfetta (autentica)?",
          "o": [
            "V → I",
            "IV → I",
            "V → vi",
            "ii → V"
          ],
          "why": "Il passaggio dalla dominante V alla tonica I allo stato fondamentale conclude il discorso musicale."
        },
        "pt-BR": {
          "q": "A progressão V → I é uma cadência…",
          "o": [
            "autêntica (perfeita)",
            "plagal",
            "meia cadência",
            "de engano (interrompida)"
          ],
          "why": "Ir da dominante V para a tônica I em posição fundamental resolve toda a tensão com conclusão total."
        }
      },
      "why": [
        "Moving from dominant V directly onto a root-position tonic I releases all leading-tone tension for a complete close.",
        "Rezolvarea dominantei V direct pe tonica I în poziție fundamentală închide fraza cu o senzație deplină de repaus."
      ]
    },
    {
      "q": [
        "A phrase that ends on V is a…",
        "O frază care se termină pe V este o…"
      ],
      "o": [
        [
          "half cadence",
          "semicadență"
        ],
        [
          "perfect cadence",
          "cadență perfectă"
        ],
        [
          "plagal cadence",
          "cadență plagală"
        ],
        [
          "deceptive cadence",
          "cadență întreruptă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A phrase that ends on V is a…",
          "o": [
            "half cadence",
            "perfect cadence",
            "plagal cadence",
            "deceptive cadence"
          ],
          "why": "Stopping a phrase on V pauses mid-thought like a musical comma, asking for an answering phrase."
        },
        "ro": {
          "q": "O frază care se termină pe V este o…",
          "o": [
            "semicadență",
            "cadență perfectă",
            "cadență plagală",
            "cadență întreruptă"
          ],
          "why": "Oprirea pe dominanta V lasă fraza suspendată ca o virgulă muzicală ce cere un răspuns."
        },
        "es": {
          "q": "Una frase musical que concluye sobre el acorde V es una…",
          "o": [
            "semicadencia",
            "cadencia perfecta",
            "cadencia plagal",
            "cadencia rota"
          ],
          "why": "Detener la frase sobre V deja la armonía en suspenso, como una coma musical que espera respuesta."
        },
        "fr": {
          "q": "Une phrase musicale qui s’achève sur l’accord V forme une…",
          "o": [
            "demi-cadence",
            "cadence parfaite",
            "cadence plagale",
            "cadence rompue"
          ],
          "why": "S’arrêter sur V suspend le discours comme une virgule musicale appelant une réponse."
        },
        "de": {
          "q": "Eine Phrase, die auf der Dominante (V) abbricht bzw. endet, bildet einen …",
          "o": [
            "Halbschluss",
            "Ganzschluss",
            "Plagalschluss",
            "Trugschluss"
          ],
          "why": "Ein Schluss auf der Dominante V hält die Musik wie ein Komma offen und fordert eine Antwortphrase."
        },
        "it": {
          "q": "Una frase che termina sul V è una…",
          "o": [
            "semicadenza",
            "cadenza perfetta",
            "cadenza plagale",
            "cadenza d’inganno"
          ],
          "why": "Fermarsi sul V grado lascia la frase sospesa come una virgola in attesa di risposta."
        },
        "pt-BR": {
          "q": "Uma frase que repousa sobre o acorde V é uma…",
          "o": [
            "meia cadência",
            "cadência perfeita",
            "cadência plagal",
            "cadência de engano"
          ],
          "why": "Terminar a frase no V grau deixa a música suspensa como uma vírgula pedindo continuação."
        }
      },
      "why": [
        "Stopping a phrase on V pauses mid-thought like a musical comma, asking for an answering phrase.",
        "Oprirea pe dominanta V lasă fraza suspendată ca o virgulă muzicală ce cere un răspuns."
      ]
    },
    {
      "q": [
        "Listen: which cadence?",
        "Ascultă: ce cadență?"
      ],
      "hear": "vc:43.62.67.71|45.60.64.72",
      "o": [
        [
          "Deceptive (V → vi)",
          "Întreruptă (V → vi)"
        ],
        [
          "Perfect (V → I)",
          "Perfectă (V → I)"
        ],
        [
          "Plagal (IV → I)",
          "Plagală (IV → I)"
        ],
        [
          "Half (I → V)",
          "Semicadență (I → V)"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: which cadence?",
          "o": [
            "Deceptive (V → vi)",
            "Perfect (V → I)",
            "Plagal (IV → I)",
            "Half (I → V)"
          ],
          "why": "A deceptive cadence sets up V expecting I, then surprises the ear by landing on submediant vi instead."
        },
        "ro": {
          "q": "Ascultă: ce cadență?",
          "o": [
            "Întreruptă (V → vi)",
            "Perfectă (V → I)",
            "Plagală (IV → I)",
            "Semicadență (I → V)"
          ],
          "why": "Cadența întreruptă pregătește V → I, dar surprinde urechea rezolvând în schimb pe treapta a VI-a."
        },
        "es": {
          "q": "Escucha atentamente: ¿qué cadencia suena?",
          "o": [
            "Rota (V → vi)",
            "Perfecta (V → I)",
            "Plagal (IV → I)",
            "Semicadencia (I → V)"
          ],
          "why": "La cadencia rota prepara la dominante V esperando I, pero desvía la resolución hacia el VI grado."
        },
        "fr": {
          "q": "Écoutez attentivement : de quelle cadence s’agit-il ?",
          "o": [
            "Rompue (V → vi)",
            "Parfaite (V → I)",
            "Plagale (IV → I)",
            "Demi-cadence (I → V)"
          ],
          "why": "La cadence rompue prépare la résolution attendue vers I, puis bifurque par surprise sur le VIe degré."
        },
        "de": {
          "q": "Höre hin: Welche Kadenzart erklingt?",
          "o": [
            "Trugschluss (V → vi)",
            "Ganzschluss (V → I)",
            "Plagalschluss (IV → I)",
            "Halbschluss (I → V)"
          ],
          "why": "Der Trugschluss bereitet den Schluss nach I auf der Dominante V vor, weicht aber überraschend nach vi aus."
        },
        "it": {
          "q": "Ascolta: quale cadenza è?",
          "o": [
            "D'inganno (V → vi)",
            "Perfetta (V → I)",
            "Plagale (IV → I)",
            "Semicadenza (I → V)"
          ],
          "why": "La cadenza d’inganno prepara V aspettandosi I, ma sorprende l’orecchio cadendo sul vi grado."
        },
        "pt-BR": {
          "q": "Ouça com atenção: qual cadência está soando?",
          "o": [
            "De engano (V → vi)",
            "Perfeita (V → I)",
            "Plagal (IV → I)",
            "Meia cadência (I → V)"
          ],
          "why": "A cadência de engano prepara o retorno para I após V, mas surpreende ao cair no VI grau."
        }
      },
      "why": [
        "A deceptive cadence sets up V expecting I, then surprises the ear by landing on submediant vi instead.",
        "Cadența întreruptă pregătește V → I, dar surprinde urechea rezolvând în schimb pe treapta a VI-a."
      ]
    },
    {
      "q": [
        "The “Amen” cadence is…",
        "Cadența „Amin” este…"
      ],
      "o": [
        [
          "IV → I (plagal)",
          "IV → I (plagală)"
        ],
        [
          "V → I",
          "V → I"
        ],
        [
          "I → V",
          "I → V"
        ],
        [
          "V → vi",
          "V → vi"
        ]
      ],
      "i18n": {
        "en": {
          "q": "The “Amen” cadence is…",
          "o": [
            "IV → I (plagal)",
            "V → I",
            "I → V",
            "V → vi"
          ],
          "why": "The gentler IV → I cadence avoids the V leading tone and is traditionally sung on “Amen” at the close of hymns."
        },
        "ro": {
          "q": "Cadența „Amin” este…",
          "o": [
            "IV → I (plagală)",
            "V → I",
            "I → V",
            "V → vi"
          ],
          "why": "Cadența plagală IV → I ocolește sensibila dominantei, dând o încheiere liniștită de tip „Amin”."
        },
        "es": {
          "q": "La conocida cadencia «Amén» corresponde a…",
          "o": [
            "IV → I (plagal)",
            "V → I",
            "I → V",
            "V → vi"
          ],
          "why": "La cadencia plagal IV → I evita la tensión de la dominante y da el cierre sereno típico del “Amén”."
        },
        "fr": {
          "q": "La cadence traditionnellement associée au mot « Amen » est…",
          "o": [
            "IV → I (plagale)",
            "V → I",
            "I → V",
            "V → vi"
          ],
          "why": "La cadence plagale IV → I évite la sensible pour offrir la conclusion apaisée du traditionnel « Amen »."
        },
        "de": {
          "q": "Die sogenannte „Amen-Kadenz“ ist ein …",
          "o": [
            "Plagalschluss (IV → I)",
            "Ganzschluss (V → I)",
            "Halbschluss (I → V)",
            "Trugschluss (V → vi)"
          ],
          "why": "Der plagale Schluss IV → I umgeht den Leitton der Dominante und klingt ruhig wie das traditionelle „Amen“."
        },
        "it": {
          "q": "La cadenza dell’«Amen» è…",
          "o": [
            "IV → I (plagale)",
            "V → I",
            "I → V",
            "V → vi"
          ],
          "why": "La cadenza plagale IV → I evita la tensione della dominante offrendo la chiusura serena del tradizionale “Amen”."
        },
        "pt-BR": {
          "q": "A clássica cadência do “Amém” corresponde a…",
          "o": [
            "IV → I (plagal)",
            "V → I",
            "I → V",
            "V → vi"
          ],
          "why": "A cadência plagal IV → I evita a tensão da dominante, gerando o encerramento sereno do tradicional “Amém”."
        }
      },
      "why": [
        "The gentler IV → I cadence avoids the V leading tone and is traditionally sung on “Amen” at the close of hymns.",
        "Cadența plagală IV → I ocolește sensibila dominantei, dând o încheiere liniștită de tip „Amin”."
      ]
    }
  ],
  "minorh": [
    {
      "q": [
        "In A minor, V becomes major because of…",
        "În La minor, V devine major datorită…"
      ],
      "o": [
        [
          "the raised 7th (G♯)",
          "treptei a 7-a urcate (Sol♯)"
        ],
        [
          "the raised 6th",
          "treptei a 6-a urcate"
        ],
        [
          "the lowered 3rd",
          "terței coborâte"
        ],
        [
          "a key change",
          "unei modulații"
        ]
      ],
      "i18n": {
        "en": {
          "q": "In A minor, V becomes major because of…",
          "o": [
            "the raised 7th (G♯)",
            "the raised 6th",
            "the lowered 3rd",
            "a key change"
          ],
          "why": "Natural minor has G♮ (making Em, a weak dominant); raising the 7th to G♯ turns V into E major with strong pull to Am."
        },
        "ro": {
          "q": "În La minor, V devine major datorită…",
          "o": [
            "treptei a 7-a urcate (Sol♯)",
            "treptei a 6-a urcate",
            "terței coborâte",
            "unei modulații"
          ],
          "why": "Minorul natural are Sol♮ (dominanta e Mi minor, slabă); ridicarea la Sol♯ face din V un Mi major, cu atracție puternică spre La minor."
        },
        "es": {
          "q": "En La menor, el acorde V se convierte en mayor gracias a…",
          "o": [
            "la elevación del 7.º grado (Sol♯)",
            "la elevación del 6.º grado",
            "el descenso de la tercera",
            "una modulación"
          ],
          "why": "El modo menor natural da Mi menor; alterar el 7.º grado a Sol♯ convierte V en Mi mayor con atracción hacia La menor."
        },
        "fr": {
          "q": "En la mineur, le degré V devient un accord majeur en raison de…",
          "o": [
            "la sensible haussée (sol♯)",
            "le 6e degré haussé",
            "la tierce abaissée",
            "une modulation"
          ],
          "why": "Le mineur naturel donnerait Mi mineur ; hausser Sol à Sol♯ transforme V en Mi majeur avec sensible vers La mineur."
        },
        "de": {
          "q": "Warum wird der Dominantakkord (V) in a-Moll zu einem Dur-Akkord?",
          "o": [
            "Wegen des künstlich erhöhten Leittons (Gis im harmonischen Moll)",
            "Weil die 6. Stufe erhöht wird",
            "Wegen der erniedrigten Terz",
            "Wegen eines dauerhaften Tonartwechsels"
          ],
          "why": "Ohne Erhöhung wäre die V. Stufe e-Moll; erst das erhöhte Gis (Leitton) macht V zu E-Dur."
        },
        "it": {
          "q": "In La minore, il V diventa maggiore per effetto…",
          "o": [
            "del 7° grado alzato (Sol♯)",
            "del 6° grado alzato",
            "del 3° grado abbassato",
            "di un cambio di tonalità"
          ],
          "why": "Senza alterazione il V sarebbe Mi minore; innalzando Sol a Sol♯ diventa Mi maggiore con forte spinta verso La minore."
        },
        "pt-BR": {
          "q": "Em Lá menor, o acorde V se torna maior devido a…",
          "o": [
            "a elevação do 7º grau (Sol♯)",
            "a elevação do 6º grau",
            "o rebaixamento da terça",
            "uma modulação tonal"
          ],
          "why": "Sem alteração o V grau seria Mi menor; elevar Sol para Sol♯ transforma o V em Mi maior puxando para Lá menor."
        }
      },
      "why": [
        "Natural minor has G♮ (making Em, a weak dominant); raising the 7th to G♯ turns V into E major with strong pull to Am.",
        "Minorul natural are Sol♮ (dominanta e Mi minor, slabă); ridicarea la Sol♯ face din V un Mi major, cu atracție puternică spre La minor."
      ]
    },
    {
      "q": [
        "In A minor, i – iv – V – i is…",
        "În La minor, i – iv – V – i este…"
      ],
      "o": [
        [
          "Am – Dm – E – Am",
          "Lam – Rem – Mi – Lam"
        ],
        [
          "Am – D – Em – Am",
          "Lam – Re – Mim – Lam"
        ],
        [
          "A – D – E – A",
          "La – Re – Mi – La"
        ],
        [
          "Am – F – G – Am",
          "Lam – Fa – Sol – Lam"
        ]
      ],
      "i18n": {
        "en": {
          "q": "In A minor, i – iv – V – i is…",
          "o": [
            "Am – Dm – E – Am",
            "Am – D – Em – Am",
            "A – D – E – A",
            "Am – F – G – Am"
          ],
          "why": "In A minor, i is Am, iv is Dm, and V borrows the raised 7th (G♯) to form E major."
        },
        "ro": {
          "q": "În La minor, i – iv – V – i este…",
          "o": [
            "Lam – Rem – Mi – Lam",
            "Lam – Re – Mim – Lam",
            "La – Re – Mi – La",
            "Lam – Fa – Sol – Lam"
          ],
          "why": "În La minor, i = Am, iv = Dm, iar V împrumută sensibila Sol♯ și devine Mi major."
        },
        "es": {
          "q": "En La menor, la progresión i – iv – V – i se traduce en…",
          "o": [
            "Am – Dm – E – Am",
            "Am – D – Em – Am",
            "A – D – E – A",
            "Am – F – G – Am"
          ],
          "why": "En La menor, i es Am, iv es Dm y V emplea la sensible Sol♯ para formar Mi mayor."
        },
        "fr": {
          "q": "En la mineur, la progression i – iv – V – i correspond à…",
          "o": [
            "Lam – Rém – Mi – Lam",
            "Lam – Ré – Mim – Lam",
            "La – Ré – Mi – La",
            "Lam – Fa – Sol – Lam"
          ],
          "why": "En La mineur, i est Am, iv est Dm, et V prend le Sol♯ sensible pour former Mi majeur."
        },
        "de": {
          "q": "Wie lautet die Stufenfolge i – iv – V – i in a-Moll?",
          "o": [
            "Am – Dm – E – Am",
            "Am – D – Em – Am",
            "A – D – E – A",
            "Am – F – G – Am"
          ],
          "why": "In a-Moll ist i = a-Moll, iv = d-Moll und V durch den Leitton Gis = E-Dur."
        },
        "it": {
          "q": "In La minore, i – iv – V – i è…",
          "o": [
            "Am – Dm – E – Am",
            "Am – D – Em – Am",
            "A – D – E – A",
            "Am – F – G – Am"
          ],
          "why": "In La minore, i è Am, iv è Dm e V diventa E maggiore grazie al Sol♯ sensibile."
        },
        "pt-BR": {
          "q": "Em Lá menor, a progressão i – iv – V – i é…",
          "o": [
            "Am – Dm – E – Am",
            "Am – D – Em – Am",
            "A – D – E – A",
            "Am – F – G – Am"
          ],
          "why": "Em Lá menor, i é Am, iv é Dm e V usa o Sol♯ sensível para formar Mi maior (E)."
        }
      },
      "why": [
        "In A minor, i is Am, iv is Dm, and V borrows the raised 7th (G♯) to form E major.",
        "În La minor, i = Am, iv = Dm, iar V împrumută sensibila Sol♯ și devine Mi major."
      ]
    },
    {
      "q": [
        "Roman numerals in minor: lower case means…",
        "Cifre romane în minor: literele mici înseamnă…"
      ],
      "o": [
        [
          "a minor (or diminished) chord",
          "un acord minor (sau micșorat)"
        ],
        [
          "a quiet chord",
          "un acord cântat încet"
        ],
        [
          "an inversion",
          "o răsturnare"
        ],
        [
          "a seventh chord",
          "un acord de septimă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Roman numerals in minor: lower case means…",
          "o": [
            "a minor (or diminished) chord",
            "a quiet chord",
            "an inversion",
            "a seventh chord"
          ],
          "why": "Standard Roman-numeral analysis uses uppercase (I, IV, V) for major chords and lowercase (i, ii°, iv) for minor or diminished chords."
        },
        "ro": {
          "q": "Cifre romane în minor: literele mici înseamnă…",
          "o": [
            "un acord minor (sau micșorat)",
            "un acord cântat încet",
            "o răsturnare",
            "un acord de septimă"
          ],
          "why": "Notația cu cifre romane folosește majuscule (I, V) pentru acorduri majore și minuscule (i, iv, ii°) pentru minore sau micșorate."
        },
        "es": {
          "q": "En el cifrado con números romanos en modo menor, las minúsculas indican…",
          "o": [
            "un acorde menor (o disminuido)",
            "un acorde de intensidad suave",
            "una inversión de acorde",
            "un acorde con séptima"
          ],
          "why": "Los números romanos usan mayúsculas (I, IV, V) para acordes mayores y minúsculas (i, iv, ii°) para menores o disminuidos."
        },
        "fr": {
          "q": "Dans le chiffrage romain en mineur, les minuscules désignent…",
          "o": [
            "un accord mineur (ou diminué)",
            "un accord joué doucement",
            "un renversement",
            "un accord de septième"
          ],
          "why": "En analyse, les chiffres romains en majuscules notent les accords majeurs et les minuscules les accords mineurs ou diminués."
        },
        "de": {
          "q": "Was signalisieren Kleinbuchstaben bei römischen Stufenziffern in Moll?",
          "o": [
            "einen Moll- oder verminderten Akkord",
            "einen leise zu spielenden Akkord",
            "eine Umkehrung",
            "einen Septakkord"
          ],
          "why": "Bei römischen Stufenzahlen stehen Großbuchstaben (I, IV, V) für Dur und Kleinbuchstaben (i, iv, ii°) für Moll oder vermindert."
        },
        "it": {
          "q": "Numeri romani in minore: la minuscola indica…",
          "o": [
            "un accordo minore (o diminuito)",
            "un accordo da suonare piano",
            "un rivolto",
            "un accordo di settima"
          ],
          "why": "Nell’analisi con numeri romani le maiuscole indicano accordi maggiori e le minuscole accordi minori o diminuiti."
        },
        "pt-BR": {
          "q": "Nos numerais romanos em modo menor, letras minúsculas indicam…",
          "o": [
            "acorde menor (ou diminuto)",
            "acorde tocado suavemente",
            "uma inversão",
            "acorde de sétima"
          ],
          "why": "Na análise por numerais romanos, maiúsculas indicam acordes maiores e minúsculas indicam menores ou diminutos."
        }
      },
      "why": [
        "Standard Roman-numeral analysis uses uppercase (I, IV, V) for major chords and lowercase (i, ii°, iv) for minor or diminished chords.",
        "Notația cu cifre romane folosește majuscule (I, V) pentru acorduri majore și minuscule (i, iv, ii°) pentru minore sau micșorate."
      ]
    },
    {
      "q": [
        "Play E major — the V of A minor (E, G♯, B).",
        "Cântă Mi major — V din La minor (Mi, Sol♯, Si)."
      ],
      "pcs": [
        4,
        8,
        11
      ],
      "i18n": {
        "en": {
          "q": "Play E major — the V of A minor (E, G♯, B).",
          "o": null,
          "why": "E–G♯–B supplies the leading tone G♯ that resolves up by half step straight into the tonic A."
        },
        "ro": {
          "q": "Cântă Mi major — V din La minor (Mi, Sol♯, Si).",
          "o": null,
          "why": "Mi–Sol♯–Si conține sensibila Sol♯ care rezolvă cu un semiton ascendent direct în tonica La."
        },
        "es": {
          "q": "Toca Mi mayor: el V de La menor (Mi, Sol♯, Si / E, G♯, B).",
          "why": "Mi–Sol♯–Si aporta la sensible Sol♯, que resuelve medio tono arriba sobre La."
        },
        "fr": {
          "q": "Jouez mi majeur — le V de la mineur (mi, sol♯, si).",
          "why": "Mi–Sol♯–Si fournit la sensible Sol♯ qui se résout d’un demi-ton ascendant sur La."
        },
        "de": {
          "q": "Spiele E-Dur — die Dominante V von a-Moll (E, Gis, H).",
          "why": "E–Gis–H enthält den Leitton Gis, der einen Halbton aufwärts nach A zieht."
        },
        "it": {
          "q": "Suona Mi maggiore — il V di La minore (Mi, Sol♯, Si).",
          "why": "Mi–Sol♯–Si contiene la sensibile Sol♯, che risolve di un semitono verso La."
        },
        "pt-BR": {
          "q": "Toque Mi maior — o V de Lá menor (Mi, Sol♯, Si / E, G♯, B).",
          "why": "Mi–Sol♯–Si fornece a sensível Sol♯, que resolve um semitom acima em Lá."
        }
      },
      "why": [
        "E–G♯–B supplies the leading tone G♯ that resolves up by half step straight into the tonic A.",
        "Mi–Sol♯–Si conține sensibila Sol♯ care rezolvă cu un semiton ascendent direct în tonica La."
      ]
    }
  ],
  "nct": [
    {
      "q": [
        "A passing tone moves…",
        "O notă de trecere se mișcă…"
      ],
      "o": [
        [
          "by step between two chord tones",
          "prin mers treptat între două note ale acordului"
        ],
        [
          "by leap away from the chord",
          "prin salt departe de acord"
        ],
        [
          "and stays on one note",
          "și rămâne pe o notă"
        ],
        [
          "only in the bass",
          "doar în bas"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A passing tone moves…",
          "o": [
            "by step between two chord tones",
            "by leap away from the chord",
            "and stays on one note",
            "only in the bass"
          ],
          "why": "A passing tone fills in a 3rd melodically, walking stepwise in one direction between two chord tones."
        },
        "ro": {
          "q": "O notă de trecere se mișcă…",
          "o": [
            "prin mers treptat între două note ale acordului",
            "prin salt departe de acord",
            "și rămâne pe o notă",
            "doar în bas"
          ],
          "why": "Nota de trecere umple o terță printr-un mers treptat într-un singur sens între două note ale acordului."
        },
        "es": {
          "q": "Una nota de paso se mueve…",
          "o": [
            "por grado conjunto entre dos notas del acorde",
            "mediante un salto fuera del acorde",
            "manteniéndose en una sola nota",
            "únicamente en la línea del bajo"
          ],
          "why": "La nota de paso rellena un salto de tercera moviéndose por grado conjunto en la misma dirección entre dos notas reales."
        },
        "fr": {
          "q": "Une note de passage se déplace…",
          "o": [
            "par mouvement conjoint entre deux notes réelles",
            "par saut à l’écart de l’accord",
            "en restant sur la même note",
            "uniquement à la basse"
          ],
          "why": "La note de passage relie par degrés conjoints, dans une même direction, deux notes réelles de l’accord."
        },
        "de": {
          "q": "Wie bewegt sich ein Durchgangston (Passing Tone)?",
          "o": [
            "stufenweise in gleichbleibender Richtung zwischen zwei Akkordtönen",
            "durch einen Sprung weg vom Akkord",
            "er verharrt auf demselben Ton",
            "nur in der Bassstimme"
          ],
          "why": "Ein Durchgangston verbindet zwei Akkordtöne schrittweise in derselben Richtung."
        },
        "it": {
          "q": "Come si muove una tipica nota di passaggio?",
          "o": [
            "Per grado congiunto nella stessa direzione tra due note dell'accordo",
            "Con un salto di quinta",
            "Rimanendo ferma",
            "Cambiando ottava"
          ],
          "why": "La nota di passaggio collega per grado congiunto nella stessa direzione due note reali dell’accordo."
        },
        "pt-BR": {
          "q": "Uma nota de passagem se move…",
          "o": [
            "por grau conjunto entre duas notas do acorde",
            "por salto afastando-se do acorde",
            "sustentando a mesma nota",
            "apenas na voz do baixo"
          ],
          "why": "A nota de passagem liga duas notas do acorde por grau conjunto na mesma direção."
        }
      },
      "why": [
        "A passing tone fills in a 3rd melodically, walking stepwise in one direction between two chord tones.",
        "Nota de trecere umple o terță printr-un mers treptat într-un singur sens între două note ale acordului."
      ]
    },
    {
      "q": [
        "A neighbour tone…",
        "O broderie (notă vecină)…"
      ],
      "o": [
        [
          "steps away and returns to the same note",
          "se îndepărtează cu o treaptă și revine la aceeași notă"
        ],
        [
          "leaps an octave",
          "sare o octavă"
        ],
        [
          "is always a chord tone",
          "e mereu notă a acordului"
        ],
        [
          "is a rest",
          "e o pauză"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A neighbour tone…",
          "o": [
            "steps away and returns to the same note",
            "leaps an octave",
            "is always a chord tone",
            "is a rest"
          ],
          "why": "A neighbour tone leaves a chord tone by step (up or down) and returns by step to the same starting note."
        },
        "ro": {
          "q": "O broderie (notă vecină)…",
          "o": [
            "se îndepărtează cu o treaptă și revine la aceeași notă",
            "sare o octavă",
            "e mereu notă a acordului",
            "e o pauză"
          ],
          "why": "Broderia pleacă de la o notă a acordului cu o treaptă (în sus sau în jos) și revine tot cu o treaptă la aceeași notă."
        },
        "es": {
          "q": "Una nota vecina (floreo o bordadura)…",
          "o": [
            "se aleja un grado conjunto y regresa a la misma nota",
            "salta una octava completa",
            "es siempre una nota del acorde",
            "equivale a un silencio"
          ],
          "why": "La bordadura se aparta por grado conjunto de una nota real y regresa enseguida a la misma altura."
        },
        "fr": {
          "q": "Une broderie…",
          "o": [
            "s’éloigne d’un degré puis revient sur la même note",
            "saute d’une octave",
            "fait toujours partie de l’accord",
            "désigne un silence"
          ],
          "why": "La broderie quitte une note réelle par degré conjoint et revient aussitôt sur la même note."
        },
        "de": {
          "q": "Eine Wechselnote (Neighbour Tone) …",
          "o": [
            "weicht stufenweise ab und kehrt zum Ausgangston zurück",
            "springt eine Oktave weit",
            "ist stets ein echter Akkordton",
            "ist eine kurze Pause"
          ],
          "why": "Eine Wechselnote verlässt einen Akkordton stufenweise und kehrt direkt zu ihm zurück."
        },
        "it": {
          "q": "Cosa caratterizza una nota di volta (ausiliare)?",
          "o": [
            "Parte da una nota reale, fa un passo sopra o sotto e torna alla nota di partenza",
            "Salta di un'ottava",
            "Viene tenuta attraverso il cambio di accordo",
            "Non risolve mai"
          ],
          "why": "La nota di volta si allontana per grado congiunto da una nota reale e vi fa ritorno."
        },
        "pt-BR": {
          "q": "Uma bordadura (nota vizinha)…",
          "o": [
            "se afasta por grau e retorna à mesma nota",
            "salta uma oitava inteira",
            "é sempre nota do acorde",
            "equivale a uma pausa"
          ],
          "why": "A bordadura sai de uma nota do acorde por grau conjunto e retorna logo em seguida à mesma nota."
        }
      },
      "why": [
        "A neighbour tone leaves a chord tone by step (up or down) and returns by step to the same starting note.",
        "Broderia pleacă de la o notă a acordului cu o treaptă (în sus sau în jos) și revine tot cu o treaptă la aceeași notă."
      ]
    },
    {
      "q": [
        "A suspension resolves…",
        "O întârziere se rezolvă…"
      ],
      "o": [
        [
          "down by step",
          "cu o treaptă în jos"
        ],
        [
          "up by leap",
          "prin salt în sus"
        ],
        [
          "never",
          "niciodată"
        ],
        [
          "to the bass note",
          "pe nota din bas"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A suspension resolves…",
          "o": [
            "down by step",
            "up by leap",
            "never",
            "to the bass note"
          ],
          "why": "A suspension holds a tone from the previous harmony onto a new chord beat and then resolves downward by step."
        },
        "ro": {
          "q": "O întârziere se rezolvă…",
          "o": [
            "cu o treaptă în jos",
            "prin salt în sus",
            "niciodată",
            "pe nota din bas"
          ],
          "why": "Întârzierea prelungește o notă din acordul anterior pe timpul noii armonii, rezolvându-se apoi descendent cu o treaptă."
        },
        "es": {
          "q": "Un retardo resuelve habitualmente…",
          "o": [
            "descendiendo por grado conjunto",
            "ascendiendo mediante un salto",
            "nunca resuelve",
            "hacia la nota del bajo"
          ],
          "why": "El retardo prolonga una nota de la armonía previa sobre el pulso del nuevo acorde y resuelve luego bajando por grado."
        },
        "fr": {
          "q": "Un retard se résout habituellement…",
          "o": [
            "en descendant par degré conjoint",
            "en montant par saut",
            "jamais",
            "sur la note de basse"
          ],
          "why": "Le retard prolonge une note de l’accord précédent sur le temps fort suivant avant de se résoudre par degré descendant."
        },
        "de": {
          "q": "Ein Vorhalt (Suspension) löst sich typischerweise …",
          "o": [
            "stufenweise nach unten",
            "sprunghaft nach oben",
            "gar nicht",
            "immer in den Basston"
          ],
          "why": "Ein Vorhalt hält einen Ton aus dem vorigen Akkord über den Taktwechsel hinaus und löst sich schrittweise abwärts auf."
        },
        "it": {
          "q": "Che cos'è un ritardo nell'armonia?",
          "o": [
            "Una nota dell'accordo precedente tenuta legata che crea dissonanza e risolve scendendo di grado",
            "Suonare fuori tempo con il metronomo",
            "Un arpeggio suonato lentamente",
            "Una pausa inaspettata"
          ],
          "why": "Il ritardo trattiene una nota dell’armonia precedente sul nuovo accordo e risolve poi scendendo di grado."
        },
        "pt-BR": {
          "q": "Uma suspensão resolve normalmente…",
          "o": [
            "descendo por grau conjunto",
            "subindo por salto",
            "nunca resolve",
            "na nota do baixo"
          ],
          "why": "A suspensão sustenta uma nota do acorde anterior sobre o novo acorde e depois resolve descendo um grau."
        }
      },
      "why": [
        "A suspension holds a tone from the previous harmony onto a new chord beat and then resolves downward by step.",
        "Întârzierea prelungește o notă din acordul anterior pe timpul noii armonii, rezolvându-se apoi descendent cu o treaptă."
      ]
    },
    {
      "q": [
        "An appoggiatura is…",
        "O apogiatură este…"
      ],
      "o": [
        [
          "an accented dissonance approached by leap, resolved by step",
          "o disonanță accentuată, atinsă prin salt, rezolvată prin mers treptat"
        ],
        [
          "a quiet chord tone",
          "o notă a acordului cântată încet"
        ],
        [
          "a kind of rest",
          "un fel de pauză"
        ],
        [
          "a repeated note",
          "o notă repetată"
        ]
      ],
      "i18n": {
        "en": {
          "q": "An appoggiatura is…",
          "o": [
            "an accented dissonance approached by leap, resolved by step",
            "a quiet chord tone",
            "a kind of rest",
            "a repeated note"
          ],
          "why": "Unlike a suspension (prepared as a tie), an appoggiatura arrives unprepared via melodic leap before resolving by step."
        },
        "ro": {
          "q": "O apogiatură este…",
          "o": [
            "o disonanță accentuată, atinsă prin salt, rezolvată prin mers treptat",
            "o notă a acordului cântată încet",
            "un fel de pauză",
            "o notă repetată"
          ],
          "why": "Spre deosebire de întârziere (pregătită printr-un legato de prelungire), apogiatura vine nepregătită, prin salt melodic, și se rezolvă prin mers treptat."
        },
        "es": {
          "q": "Una apoyatura es…",
          "o": [
            "una disonancia acentuada alcanzada por salto que resuelve por grado",
            "una nota suave del acorde",
            "un tipo de silencio musical",
            "una nota repetida con insistencia"
          ],
          "why": "A diferencia del retardo, la apoyatura entra por salto en parte acentuada y resuelve por grado."
        },
        "fr": {
          "q": "Une appoggiature est…",
          "o": [
            "une dissonance accentuée abordée par saut et résolue conjointement",
            "une note réelle jouée doucement",
            "une variété de silence",
            "une note répétée"
          ],
          "why": "Contrairement au retard, l’appoggiature est abordée par saut sur un temps accentué puis résolue par degré."
        },
        "de": {
          "q": "Was versteht man unter einer Appoggiatura (unvorbereiteter Vorhalt)?",
          "o": [
            "eine betonte Dissonanz: mit Sprung erreicht, stufenweise aufgelöst",
            "einen leisen Begleitton",
            "eine besondere Notenpause",
            "einen wiederholten Ton"
          ],
          "why": "Anders als der gebundene Vorhalt wird der freie Vorhalt (Appoggiatura) unvorbereitet angesprungen und stufenweise aufgelöst."
        },
        "it": {
          "q": "Che cos'è un'appoggiatura?",
          "o": [
            "Una nota estranea accentata su tempo forte che risolve per grado congiunto su una nota dell'accordo",
            "Una nota di passaggio rapida",
            "Un accordo arpeggiato",
            "Una legatura di valore"
          ],
          "why": "A differenza del ritardo, l’appoggiatura giunge per salto su un accento e risolve per grado congiunto."
        },
        "pt-BR": {
          "q": "Uma apojatura é…",
          "o": [
            "uma dissonância acentuada atingida por salto e resolvida por grau",
            "uma nota suave do acorde",
            "um tipo de pausa musical",
            "uma nota repetida"
          ],
          "why": "Ao contrário da suspensão, a apojatura chega por salto em tempo forte e resolve por grau conjunto."
        }
      },
      "why": [
        "Unlike a suspension (prepared as a tie), an appoggiatura arrives unprepared via melodic leap before resolving by step.",
        "Spre deosebire de întârziere (pregătită printr-un legato de prelungire), apogiatura vine nepregătită, prin salt melodic, și se rezolvă prin mers treptat."
      ]
    }
  ],
  "secdom": [
    {
      "q": [
        "V/V in C major is…",
        "V/V în Do major este…"
      ],
      "o": [
        [
          "D major (D7)",
          "Re major (Re7)"
        ],
        [
          "G major",
          "Sol major"
        ],
        [
          "A minor",
          "La minor"
        ],
        [
          "F major",
          "Fa major"
        ]
      ],
      "i18n": {
        "en": {
          "q": "V/V in C major is…",
          "o": [
            "D major (D7)",
            "G major",
            "A minor",
            "F major"
          ],
          "why": "In C major, V is G; a 5th above G is D, so V/V is D major (or D7, with F♯ acting as leading tone to G)."
        },
        "ro": {
          "q": "V/V în Do major este…",
          "o": [
            "Re major (Re7)",
            "Sol major",
            "La minor",
            "Fa major"
          ],
          "why": "În Do major, V este Sol; la o cvintă deasupra lui Sol este Re, deci V/V este Re major (sau D7, cu Fa♯ ca sensibilă spre Sol)."
        },
        "es": {
          "q": "En Do mayor, el acorde V/V es…",
          "o": [
            "Re mayor (D7 / Re7)",
            "Sol mayor (G)",
            "La menor (Am)",
            "Fa mayor (F)"
          ],
          "why": "En Do mayor, V es Sol; una quinta sobre Sol está Re, así que V/V es Re mayor (o D7)."
        },
        "fr": {
          "q": "En do majeur, l’accord V/V est…",
          "o": [
            "Ré majeur (D7 / Ré7)",
            "Sol majeur",
            "La mineur",
            "Fa majeur"
          ],
          "why": "En Do majeur, V est Sol ; sa propre dominante à la quinte supérieure est Ré majeur (ou D7 avec Fa♯)."
        },
        "de": {
          "q": "Welcher Akkord ist die Zwischendominante V/V in C-Dur?",
          "o": [
            "D-Dur (D7)",
            "G-Dur",
            "a-Moll",
            "F-Dur"
          ],
          "why": "In C-Dur ist V = G; die Quinte über G ist D, also ist V/V D-Dur (bzw. D7 mit Fis als Leitton zu G)."
        },
        "it": {
          "q": "In Do maggiore, V/V è…",
          "o": [
            "Re maggiore (D7)",
            "Sol maggiore",
            "La minore",
            "Fa maggiore"
          ],
          "why": "In Do maggiore V è Sol; una quinta sopra Sol sta Re, dunque V/V è Re maggiore (o D7)."
        },
        "pt-BR": {
          "q": "Em Dó maior, o acorde V/V é…",
          "o": [
            "Ré maior (D7 / Ré7)",
            "Sol maior (G)",
            "Lá menor (Am)",
            "Fá maior (F)"
          ],
          "why": "Em Dó maior, V é Sol; uma quinta acima de Sol está Ré, portanto V/V é Ré maior (ou D7)."
        }
      },
      "why": [
        "In C major, V is G; a 5th above G is D, so V/V is D major (or D7, with F♯ acting as leading tone to G).",
        "În Do major, V este Sol; la o cvintă deasupra lui Sol este Re, deci V/V este Re major (sau D7, cu Fa♯ ca sensibilă spre Sol)."
      ]
    },
    {
      "q": [
        "A secondary dominant is…",
        "O dominantă secundară este…"
      ],
      "o": [
        [
          "the V of a chord other than I",
          "dominanta unui acord care nu e I"
        ],
        [
          "any minor chord",
          "orice acord minor"
        ],
        [
          "the second chord of a piece",
          "al doilea acord dintr-o piesă"
        ],
        [
          "a chord with no 3rd",
          "un acord fără terță"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A secondary dominant is…",
          "o": [
            "the V of a chord other than I",
            "any minor chord",
            "the second chord of a piece",
            "a chord with no 3rd"
          ],
          "why": "Borrowing the dominant (V) of another diatonic chord temporarily turns that chord into a mini-tonic."
        },
        "ro": {
          "q": "O dominantă secundară este…",
          "o": [
            "dominanta unui acord care nu e I",
            "orice acord minor",
            "al doilea acord dintr-o piesă",
            "un acord fără terță"
          ],
          "why": "Împrumutul dominantei (V) unui alt acord diatonic face temporar din acel acord o mică tonică."
        },
        "es": {
          "q": "Una dominante secundaria es…",
          "o": [
            "el acorde V de un acorde distinto de I",
            "cualquier acorde menor",
            "el segundo acorde de una obra",
            "un acorde desprovisto de tercera"
          ],
          "why": "Tomar prestada la dominante de otro acorde diatónico toniciza brevemente ese acorde destino."
        },
        "fr": {
          "q": "Une dominante secondaire est…",
          "o": [
            "le V d’un autre degré que le I",
            "n’importe quel accord mineur",
            "le deuxième accord d’un morceau",
            "un accord privé de tierce"
          ],
          "why": "Emprunter la dominante d’un autre accord diatonique en fait brièvement une mini-tonique locale."
        },
        "de": {
          "q": "Was ist eine Zwischendominante?",
          "o": [
            "die Dominante (V) zu einer anderen Stufe als der Tonika (I)",
            "jeder beliebige Moll-Akkord",
            "der zweite Akkord eines Werkes",
            "ein Akkord ohne Terz"
          ],
          "why": "Die Dominante (V) eines anderen leitereigenen Akkords macht diesen Akkord vorübergehend zu einer Mini-Tonika."
        },
        "it": {
          "q": "Una dominante secondaria è…",
          "o": [
            "il V di un accordo diverso da I",
            "un qualsiasi accordo minore",
            "il secondo accordo di un brano",
            "un accordo senza terza"
          ],
          "why": "Una dominante secondaria prende in prestito il V di un altro accordo diatonico, trasformandolo temporaneamente in una piccola tonica."
        },
        "pt-BR": {
          "q": "Uma dominante secundária é…",
          "o": [
            "o V de um acorde diferente de I",
            "qualquer acorde menor",
            "o segundo acorde de uma peça",
            "um acorde sem terça"
          ],
          "why": "Tomar emprestada a dominante de outro acorde diatônico cria uma pequena atração momentânea para ele."
        }
      },
      "why": [
        "Borrowing the dominant (V) of another diatonic chord temporarily turns that chord into a mini-tonic.",
        "Împrumutul dominantei (V) unui alt acord diatonic face temporar din acel acord o mică tonică."
      ]
    },
    {
      "q": [
        "C major → G major: the new key is the…",
        "Do major → Sol major: noua tonalitate este…"
      ],
      "o": [
        [
          "dominant key",
          "tonalitatea dominantei"
        ],
        [
          "relative minor",
          "relativa minoră"
        ],
        [
          "subdominant key",
          "tonalitatea subdominantei"
        ],
        [
          "parallel minor",
          "omonima minoră"
        ]
      ],
      "i18n": {
        "en": {
          "q": "C major → G major: the new key is the…",
          "o": [
            "dominant key",
            "relative minor",
            "subdominant key",
            "parallel minor"
          ],
          "why": "Since G is the 5th degree of C, modulating from C to G moves to the dominant key (adding F♯)."
        },
        "ro": {
          "q": "Do major → Sol major: noua tonalitate este…",
          "o": [
            "tonalitatea dominantei",
            "relativa minoră",
            "tonalitatea subdominantei",
            "omonima minoră"
          ],
          "why": "Întrucât Sol este treapta a V-a a lui Do, modulația de la Do la Sol trece în tonalitatea dominantei (se adaugă Fa♯)."
        },
        "es": {
          "q": "De Do mayor a Sol mayor: la nueva tonalidad es la…",
          "o": [
            "tonalidad de la dominante",
            "relativa menor",
            "tonalidad de la subdominante",
            "homónima menor"
          ],
          "why": "Como Sol es el 5.º grado de Do, modular de Do a Sol lleva a la tonalidad de la dominante."
        },
        "fr": {
          "q": "De do majeur à sol majeur : la nouvelle tonalité est la…",
          "o": [
            "tonalité de la dominante",
            "relative mineure",
            "tonalité de la sous-dominante",
            "homonyme mineure"
          ],
          "why": "Puisque Sol est le 5e degré de Do, moduler vers Sol fait entrer dans le ton de la dominante."
        },
        "de": {
          "q": "Bei der Modulation von C-Dur nach G-Dur ist das Ziel die …",
          "o": [
            "Dominanttonart",
            "parallele Molltonart",
            "Subdominanttonart",
            "gleichnamige Molltonart"
          ],
          "why": "Da G die 5. Stufe von C ist, führt die Modulation nach G-Dur in die Dominanttonart."
        },
        "it": {
          "q": "Do maggiore → Sol maggiore: la nuova tonalità è quella…",
          "o": [
            "della dominante",
            "della relativa minore",
            "della sottodominante",
            "della minore omonima"
          ],
          "why": "Poiché Sol è il V grado di Do, modulare da Do a Sol porta alla tonalità della dominante."
        },
        "pt-BR": {
          "q": "De Dó maior para Sol maior: a nova tonalidade é a…",
          "o": [
            "tonalidade da dominante",
            "relativa menor",
            "tonalidade da subdominante",
            "homônima menor"
          ],
          "why": "Como Sol é o 5º grau de Dó, modular de Dó para Sol vai para a tonalidade da dominante."
        }
      },
      "why": [
        "Since G is the 5th degree of C, modulating from C to G moves to the dominant key (adding F♯).",
        "Întrucât Sol este treapta a V-a a lui Do, modulația de la Do la Sol trece în tonalitatea dominantei (se adaugă Fa♯)."
      ]
    },
    {
      "q": [
        "Good voice leading prefers…",
        "Conducerea bună a vocilor preferă…"
      ],
      "o": [
        [
          "common tones held and small steps",
          "note comune ținute și pași mici"
        ],
        [
          "all voices leaping",
          "toate vocile prin salt"
        ],
        [
          "parallel fifths",
          "cvinte paralele"
        ],
        [
          "doubling the leading tone",
          "dublarea sensibilei"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Good voice leading prefers…",
          "o": [
            "common tones held and small steps",
            "all voices leaping",
            "parallel fifths",
            "doubling the leading tone"
          ],
          "why": "Holding common tones and stepping each remaining voice smoothly connects chords without awkward leaps."
        },
        "ro": {
          "q": "Conducerea bună a vocilor preferă…",
          "o": [
            "note comune ținute și pași mici",
            "toate vocile prin salt",
            "cvinte paralele",
            "dublarea sensibilei"
          ],
          "why": "Păstrarea notelor comune și mersul treptat al celorlalte voci leagă acordurile cursiv, fără salturi bruște."
        },
        "es": {
          "q": "Una conducción de voces armónica prioriza…",
          "o": [
            "mantener notas comunes y avanzar por pasos cortos",
            "que todas las voces salten a la vez",
            "quintas paralelas consecutivas",
            "duplicar la sensible"
          ],
          "why": "Conservar notas comunes y mover las demás voces por grados pequeños enlaza los acordes con naturalidad."
        },
        "fr": {
          "q": "Une bonne conduite des voix privilégie…",
          "o": [
            "les notes communes tenues et les petits intervalles",
            "le déplacement de toutes les voix par grands sauts",
            "les quintes parallèles consécutives",
            "le redoublement de la sensible"
          ],
          "why": "Garder les notes communes et déplacer les autres voix par petits intervalles assure une conduite fluide."
        },
        "de": {
          "q": "Was zeichnet eine vorbildliche Stimmführung aus?",
          "o": [
            "gemeinsame Liegetöne beibehalten und enge Schritte bevorzugen",
            "alle Stimmen sprunghaft führen",
            "parallele Quinten und Oktaven",
            "Verdopplung des Leittons"
          ],
          "why": "Liegenbleibende gemeinsame Töne und kleine Stimmführungsschritte verbinden Akkorde geschmeidig."
        },
        "it": {
          "q": "Una buona condotta delle voci predilige…",
          "o": [
            "note comuni tenute e movimenti per grado congiunto",
            "tutte le voci che saltano",
            "quinte parallele",
            "il raddoppio della sensibile"
          ],
          "why": "Mantenere le note comuni e muovere le altre per grado congiunto rende fluido il passaggio armonico."
        },
        "pt-BR": {
          "q": "Uma boa condução de vozes prioriza…",
          "o": [
            "manter notas comuns e avançar por graus conjuntos",
            "todas as vozes saltando simultaneamente",
            "quintas paralelas consecutivas",
            "dobrar a sensível"
          ],
          "why": "Manter notas comuns e mover as demais vozes por passos curtos conecta os acordes com fluidez."
        }
      },
      "why": [
        "Holding common tones and stepping each remaining voice smoothly connects chords without awkward leaps.",
        "Păstrarea notelor comune și mersul treptat al celorlalte voci leagă acordurile cursiv, fără salturi bruște."
      ]
    },
    {
      "q": [
        "Play A7 — V/ii in C (A, C♯, E, G).",
        "Cântă La7 — V/ii în Do (La, Do♯, Mi, Sol)."
      ],
      "pcs": [
        9,
        1,
        4,
        7
      ],
      "i18n": {
        "en": {
          "q": "Play A7 — V/ii in C (A, C♯, E, G).",
          "o": null,
          "why": "Degree ii in C is Dm; a 5th above D is A, so A–C♯–E–G (A7) serves as V⁷/ii."
        },
        "ro": {
          "q": "Cântă La7 — V/ii în Do (La, Do♯, Mi, Sol).",
          "o": null,
          "why": "Treapta ii în Do este Dm; o cvintă deasupra lui Re stă La, deci La–Do♯–Mi–Sol (A7) este V⁷/ii."
        },
        "es": {
          "q": "Toca A7: V/ii en Do (La, Do♯, Mi, Sol / A, C♯, E, G).",
          "why": "El grado ii de Do es Dm; una quinta sobre Re es La, luego La–Do♯–Mi–Sol (A7) actúa como V⁷/ii."
        },
        "fr": {
          "q": "Jouez A7 : V/ii en do (la, do♯, mi, sol).",
          "why": "Le IIe degré de Do est Ré mineur ; une quinte au-dessus donne La7 (La–Do♯–Mi–Sol), soit V⁷/ii."
        },
        "de": {
          "q": "Spiele A7 — die Zwischendominante V/ii in C-Dur (A, Cis, E, G).",
          "why": "Die ii. Stufe von C-Dur ist d-Moll; die Quinte über D ist A, also ist A–Cis–E–G (A7) V⁷/ii."
        },
        "it": {
          "q": "Suona La7 — V/ii in Do maggiore (La, Do♯, Mi, Sol).",
          "why": "Il II grado di Do è Re minore; una quinta sopra Re è La, per cui La–Do♯–Mi–Sol (A7) è V⁷/ii."
        },
        "pt-BR": {
          "q": "Toque A7: V/ii em Dó (Lá, Dó♯, Mi, Sol / A, C♯, E, G).",
          "why": "O II grau de Dó é Ré menor; uma quinta acima de Ré está Lá, logo Lá–Dó♯–Mi–Sol (A7) é V⁷/ii."
        }
      },
      "why": [
        "Degree ii in C is Dm; a 5th above D is A, so A–C♯–E–G (A7) serves as V⁷/ii.",
        "Treapta ii în Do este Dm; o cvintă deasupra lui Re stă La, deci La–Do♯–Mi–Sol (A7) este V⁷/ii."
      ]
    }
  ],
  "form": [
    {
      "q": [
        "A short musical idea that is repeated and developed is a…",
        "O idee muzicală scurtă, repetată și dezvoltată este un…"
      ],
      "o": [
        [
          "motif",
          "motiv"
        ],
        [
          "cadence",
          "cadență"
        ],
        [
          "coda",
          "coda"
        ],
        [
          "metre",
          "măsură"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A short musical idea that is repeated and developed is a…",
          "o": [
            "motif",
            "cadence",
            "coda",
            "metre"
          ],
          "why": "A motif is the smallest recognizable melodic/rhythmic cell used to build phrases and themes."
        },
        "ro": {
          "q": "O idee muzicală scurtă, repetată și dezvoltată este un…",
          "o": [
            "motiv",
            "cadență",
            "coda",
            "măsură"
          ],
          "why": "Motivul este cea mai mică celulă melodică sau ritmică recognoscibilă din care se construiesc frazele."
        },
        "es": {
          "q": "Una idea musical concisa que se repite y desarrolla es un…",
          "o": [
            "motivo",
            "cadencia",
            "coda",
            "compás"
          ],
          "why": "Un motivo es la célula melódica o rítmica breve a partir de la cual se desarrollan frases enteras."
        },
        "fr": {
          "q": "Une courte idée musicale répétée et développée est un…",
          "o": [
            "motif",
            "cadence",
            "coda",
            "mesure"
          ],
          "why": "Un motif est la plus petite cellule mélodique ou rythmique réutilisée pour construire la forme."
        },
        "de": {
          "q": "Ein prägnanter, kurzer musikalischer Leitgedanke heißt …",
          "o": [
            "Motiv",
            "Kadenz",
            "Coda",
            "Taktart"
          ],
          "why": "Ein Motiv ist die kleinste prägnante melodisch-rhythmische Keimzelle eines Musikstücks."
        },
        "it": {
          "q": "Una breve idea musicale ripetuta e sviluppata è un…",
          "o": [
            "motivo",
            "cadenza",
            "coda",
            "metro"
          ],
          "why": "Un motivo è la più piccola cellula melodico-ritmica riconoscibile da cui si sviluppa un tema."
        },
        "pt-BR": {
          "q": "Uma ideia musical curta que é repetida e desenvolvida é um…",
          "o": [
            "motivo",
            "cadência",
            "coda",
            "compasso"
          ],
          "why": "Um motivo é a menor célula melódica ou rítmica reconhecível usada para construir frases."
        }
      },
      "why": [
        "A motif is the smallest recognizable melodic/rhythmic cell used to build phrases and themes.",
        "Motivul este cea mai mică celulă melodică sau ritmică recognoscibilă din care se construiesc frazele."
      ]
    },
    {
      "q": [
        "A–B–A–C–A is…",
        "A–B–A–C–A este…"
      ],
      "o": [
        [
          "rondo",
          "rondo"
        ],
        [
          "binary form",
          "formă bipartită"
        ],
        [
          "ternary form",
          "formă tripartită"
        ],
        [
          "a period",
          "o perioadă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A–B–A–C–A is…",
          "o": [
            "rondo",
            "binary form",
            "ternary form",
            "a period"
          ],
          "why": "In rondo form, a main refrain (A) keeps returning between contrasting episodes (B, C…)."
        },
        "ro": {
          "q": "A–B–A–C–A este…",
          "o": [
            "rondo",
            "formă bipartită",
            "formă tripartită",
            "o perioadă"
          ],
          "why": "Forma de rondo alternează mereu refrenul principal (A) cu cuplete/episoade contrastante (B, C…)."
        },
        "es": {
          "q": "La estructura A–B–A–C–A corresponde a la forma…",
          "o": [
            "rondó",
            "forma binaria",
            "forma ternaria",
            "un período"
          ],
          "why": "En la forma rondó, un estribillo principal (A) reaparece alternado con episodios contrastantes (B, C…)."
        },
        "fr": {
          "q": "La structure A–B–A–C–A correspond à…",
          "o": [
            "un rondo",
            "une forme binaire",
            "une forme ternaire",
            "une période"
          ],
          "why": "La forme rondo fait revenir un refrain principal (A) entre plusieurs couplets contrastants (B, C…)."
        },
        "de": {
          "q": "Welche Form hat das Schema A–B–A–C–A?",
          "o": [
            "Rondo",
            "zweiteilige Form (AB)",
            "dreiteilige Form (ABA)",
            "Periode"
          ],
          "why": "Beim Rondo kehrt ein Hauptthema (A) regelmäßig zwischen kontrastierenden Zwischenspielen (B, C …) wieder."
        },
        "it": {
          "q": "A–B–A–C–A è…",
          "o": [
            "un rondò",
            "la forma binaria",
            "la forma ternaria",
            "un periodo"
          ],
          "why": "Nella forma rondò un tema principale o ritornello (A) ritorna più volte alternato a episodi diversi (B, C…)."
        },
        "pt-BR": {
          "q": "A–B–A–C–A corresponde à forma…",
          "o": [
            "rondó",
            "forma binária",
            "forma ternária",
            "um período"
          ],
          "why": "Na forma rondó, um refrão principal (A) retorna continuamente entre seções contrastantes (B, C…)."
        }
      },
      "why": [
        "In rondo form, a main refrain (A) keeps returning between contrasting episodes (B, C…).",
        "Forma de rondo alternează mereu refrenul principal (A) cu cuplete/episoade contrastante (B, C…)."
      ]
    },
    {
      "q": [
        "A period is…",
        "O perioadă este…"
      ],
      "o": [
        [
          "antecedent + consequent phrases",
          "frază antecedentă + frază consecventă"
        ],
        [
          "one bar",
          "o măsură"
        ],
        [
          "a full sonata",
          "o sonată întreagă"
        ],
        [
          "a repeat sign",
          "un semn de repetiție"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A period is…",
          "o": [
            "antecedent + consequent phrases",
            "one bar",
            "a full sonata",
            "a repeat sign"
          ],
          "why": "A classical period pairs an open-ended antecedent phrase with a stronger, resolving consequent phrase."
        },
        "ro": {
          "q": "O perioadă este…",
          "o": [
            "frază antecedentă + frază consecventă",
            "o măsură",
            "o sonată întreagă",
            "un semn de repetiție"
          ],
          "why": "Perioada clasică împerechează o frază antecedentă (întrebare) cu o frază consecventă (răspuns conclusiv)."
        },
        "es": {
          "q": "Un período musical está compuesto por…",
          "o": [
            "frases antecedente y consecuente",
            "un solo compás",
            "una sonata completa",
            "un signo de repetición"
          ],
          "why": "Un período clásico empareja un antecedente abierto (pregunta) con un consecuente conclusivo (respuesta)."
        },
        "fr": {
          "q": "Une période musicale est formée…",
          "o": [
            "d’une phrase antécédente et d’une phrase conséquente",
            "d’une seule mesure",
            "d’une sonate entière",
            "d’une barre de reprise"
          ],
          "why": "La période classique associe une phrase antécédente ouverte (question) à une phrase conséquente conclusive (réponse)."
        },
        "de": {
          "q": "Eine klassische musikalische Periode besteht aus …",
          "o": [
            "Vordersatz und Nachsatz",
            "einem einzelnen Takt",
            "einer gesamten Klaviersonate",
            "einem Wiederholungszeichen"
          ],
          "why": "Eine musikalische Periode verbindet einen fragenden Vordersatz mit einem abschließenden Nachsatz."
        },
        "it": {
          "q": "Un periodo è…",
          "o": [
            "una frase antecedente più una conseguente",
            "una sola battuta",
            "una sonata completa",
            "un segno di ritornello"
          ],
          "why": "Il periodo musicale accoppia una frase antecedente aperta (domanda) a una frase conseguente conclusiva (risposta)."
        },
        "pt-BR": {
          "q": "Um período musical é formado por…",
          "o": [
            "frases antecedente e consequente",
            "um único compasso",
            "uma sonata completa",
            "uma barra de repetição"
          ],
          "why": "Um período clássico combina uma frase antecedente aberta (pergunta) com uma consequente conclusiva (resposta)."
        }
      },
      "why": [
        "A classical period pairs an open-ended antecedent phrase with a stronger, resolving consequent phrase.",
        "Perioada clasică împerechează o frază antecedentă (întrebare) cu o frază consecventă (răspuns conclusiv)."
      ]
    },
    {
      "q": [
        "The antecedent phrase usually ends with a…",
        "Fraza antecedentă se termină de obicei cu o…"
      ],
      "o": [
        [
          "half cadence",
          "semicadență"
        ],
        [
          "perfect cadence",
          "cadență perfectă"
        ],
        [
          "modulation",
          "modulație"
        ],
        [
          "fermata",
          "coroană"
        ]
      ],
      "i18n": {
        "en": {
          "q": "The antecedent phrase usually ends with a…",
          "o": [
            "half cadence",
            "perfect cadence",
            "modulation",
            "fermata"
          ],
          "why": "Ending the antecedent phrase with a half cadence (on V) creates tension that only the consequent’s V → I resolves."
        },
        "ro": {
          "q": "Fraza antecedentă se termină de obicei cu o…",
          "o": [
            "semicadență",
            "cadență perfectă",
            "modulație",
            "coroană"
          ],
          "why": "Semicadența (oprire pe V) de la finalul antecedentului creează o tensiune pe care o rezolvă doar cadența V → I a consecventului."
        },
        "es": {
          "q": "La frase antecedente concluye habitualmente con una…",
          "o": [
            "semicadencia",
            "cadencia perfecta",
            "modulación tonal",
            "calderón"
          ],
          "why": "La semicadencia sobre V deja la pregunta abierta para que el consecuente la cierre en la tónica."
        },
        "fr": {
          "q": "La phrase antécédente se termine le plus souvent par une…",
          "o": [
            "demi-cadence",
            "cadence parfaite",
            "modulation",
            "point d’orgue"
          ],
          "why": "La demi-cadence sur V laisse l’antécédent en suspens pour que le conséquent apporte la conclusion sur I."
        },
        "de": {
          "q": "Der Vordersatz einer Periode endet typischerweise mit …",
          "o": [
            "einem Halbschluss (auf V)",
            "einem Ganzschluss (auf I)",
            "einem Tonartwechsel",
            "einer Fermate"
          ],
          "why": "Der Halbschluss auf V öffnet den Vordersatz, damit erst der Nachsatz mit einem Ganzschluss auflöst."
        },
        "it": {
          "q": "La frase antecedente termina di solito con una…",
          "o": [
            "semicadenza",
            "cadenza perfetta",
            "modulazione",
            "corona (fermata)"
          ],
          "why": "La semicadenza su V chiude l’antecedente in sospensione, chiedendo al conseguente di concludere alla tonica."
        },
        "pt-BR": {
          "q": "A frase antecedente conclui normalmente com uma…",
          "o": [
            "meia cadência",
            "cadência perfeita",
            "modulação",
            "fermata"
          ],
          "why": "A meia cadência em V mantém o antecedente aberto para que o consequente traga a conclusão em I."
        }
      },
      "why": [
        "Ending the antecedent phrase with a half cadence (on V) creates tension that only the consequent’s V → I resolves.",
        "Semicadența (oprire pe V) de la finalul antecedentului creează o tensiune pe care o rezolvă doar cadența V → I a consecventului."
      ]
    }
  ],
  "accomp": [
    {
      "q": [
        "Alberti bass plays the chord notes in the order…",
        "Basul Alberti cântă notele acordului în ordinea…"
      ],
      "o": [
        [
          "low – high – middle – high",
          "jos – sus – mijloc – sus"
        ],
        [
          "low – middle – high",
          "jos – mijloc – sus"
        ],
        [
          "all together",
          "toate odată"
        ],
        [
          "high – low",
          "sus – jos"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Alberti bass plays the chord notes in the order…",
          "o": [
            "low – high – middle – high",
            "low – middle – high",
            "all together",
            "high – low"
          ],
          "why": "Alberti bass breaks a 3-note chord into an even rolling wave: bottom – top – middle – top (1–5–3–5)."
        },
        "ro": {
          "q": "Basul Alberti cântă notele acordului în ordinea…",
          "o": [
            "jos – sus – mijloc – sus",
            "jos – mijloc – sus",
            "toate odată",
            "sus – jos"
          ],
          "why": "Basul Alberti desface trisonul într-o figură fluidă jos – sus – mijloc – sus (1–5–3–5)."
        },
        "es": {
          "q": "El bajo Alberti interpreta las notas del acorde en el orden…",
          "o": [
            "grave – agudo – medio – agudo",
            "grave – medio – agudo",
            "todas simultáneamente en bloque",
            "agudo – grave"
          ],
          "why": "El bajo Alberti despliega la tríada en un arpegio regular: grave – agudo – medio – agudo (1–5–3–5)."
        },
        "fr": {
          "q": "La basse d’Alberti joue les notes de l’accord dans l’ordre…",
          "o": [
            "grave – aigu – médium – aigu",
            "grave – médium – aigu",
            "toutes ensemble en plaqué",
            "aigu – grave"
          ],
          "why": "La basse d’Alberti déploie l’accord en quatre notes régulières : grave – aigu – médium – aigu (1–5–3–5)."
        },
        "de": {
          "q": "In welcher Reihenfolge schlägt ein Alberti-Bass die Töne des Dreiklangs an?",
          "o": [
            "tief – hoch – mittel – hoch",
            "tief – mittel – hoch",
            "alle Noten gleichzeitig",
            "hoch – tief"
          ],
          "why": "Der Alberti-Bass zerlegt den Dreiklang gleichmäßig in tief – hoch – mittel – hoch (1–5–3–5)."
        },
        "it": {
          "q": "In cosa consiste il celebre accompagnamento a «Basso albertino»?",
          "o": [
            "Un arpeggio a quattro note nello schema: basso – acuto – medio – acuto (1-5-3-5)",
            "Accordi ribattuti a mani unite",
            "Una scala rapida discendente",
            "Soltanto note lunghe al basso"
          ],
          "why": "Il basso albertino spezza la triade in un moto ondulato regolare: basso – acuto – medio – acuto (1–5–3–5)."
        },
        "pt-BR": {
          "q": "O baixo de Alberti toca as notas do acorde na ordem…",
          "o": [
            "grave – aguda – média – aguda",
            "grave – média – aguda",
            "todas juntas em bloco",
            "aguda – grave"
          ],
          "why": "O baixo de Alberti quebra o acorde num padrão regular: grave – agudo – médio – agudo (1–5–3–5)."
        }
      },
      "why": [
        "Alberti bass breaks a 3-note chord into an even rolling wave: bottom – top – middle – top (1–5–3–5).",
        "Basul Alberti desface trisonul într-o figură fluidă jos – sus – mijloc – sus (1–5–3–5)."
      ]
    },
    {
      "q": [
        "Listen: which pattern?",
        "Ascultă: ce tipar?"
      ],
      "hear": "acc:waltz",
      "o": [
        [
          "Waltz (bass – chord – chord)",
          "Vals (bas – acord – acord)"
        ],
        [
          "Alberti",
          "Alberti"
        ],
        [
          "Block chords",
          "Acorduri bloc"
        ],
        [
          "Ballad arpeggio",
          "Arpegiu de baladă"
        ]
      ],
      "i18n": {
        "en": {
          "q": "Listen: which pattern?",
          "o": [
            "Waltz (bass – chord – chord)",
            "Alberti",
            "Block chords",
            "Ballad arpeggio"
          ],
          "why": "In 3/4 waltz accompaniment, beat 1 lands on a low bass root followed by lighter upper chords on beats 2 and 3."
        },
        "ro": {
          "q": "Ascultă: ce tipar?",
          "o": [
            "Vals (bas – acord – acord)",
            "Alberti",
            "Acorduri bloc",
            "Arpegiu de baladă"
          ],
          "why": "În acompaniamentul de vals (3/4), timpul 1 atacă basul grav, urmat de două acorduri ușoare pe timpii 2 și 3."
        },
        "es": {
          "q": "Escucha atentamente: ¿qué patrón de acompañamiento suena?",
          "o": [
            "Vals (bajo – acorde – acorde)",
            "Alberti",
            "Acordes en bloque",
            "Arpegio de balada"
          ],
          "why": "En el acompañamiento de vals (3/4), el pulso 1 marca el bajo grave y los pulsos 2 y 3 responden con acordes ligeros."
        },
        "fr": {
          "q": "Écoutez attentivement : quel motif d’accompagnement entendez-vous ?",
          "o": [
            "Valse (basse – accord – accord)",
            "Alberti",
            "Accords plaqués",
            "Arpège de ballade"
          ],
          "why": "En valse (3/4), le temps 1 pose la basse grave, suivie de deux accords plus légers sur les temps 2 et 3."
        },
        "de": {
          "q": "Höre hin: Welches Begleitmuster erklingt?",
          "o": [
            "Walzer (Bass – Akkord – Akkord)",
            "Alberti-Bass",
            "Blockakkorde",
            "Balladen-Arpeggio"
          ],
          "why": "Im Walzer (3/4) liegt auf Zählzeit 1 ein tiefer Basston, gefolgt von zwei leichteren Nachschlägen auf 2 und 3."
        },
        "it": {
          "q": "Ascolta: quale accompagnamento è?",
          "o": [
            "Valzer (basso – accordo – accordo)",
            "Basso albertino",
            "Accordi in blocco",
            "Arpeggio di ballata"
          ],
          "why": "Nel valzer (3/4) il basso profondo cade sull’uno seguito da due accordi leggeri su 2 e 3."
        },
        "pt-BR": {
          "q": "Ouça com atenção: qual padrão de acompanhamento está soando?",
          "o": [
            "Valsa (baixo – acorde – acorde)",
            "Alberti",
            "Acordes em bloco",
            "Arpejo de balada"
          ],
          "why": "Na valsa (3/4), o tempo 1 traz o baixo grave seguido de dois acordes leves nos tempos 2 e 3."
        }
      },
      "why": [
        "In 3/4 waltz accompaniment, beat 1 lands on a low bass root followed by lighter upper chords on beats 2 and 3.",
        "În acompaniamentul de vals (3/4), timpul 1 atacă basul grav, urmat de două acorduri ușoare pe timpii 2 și 3."
      ]
    },
    {
      "q": [
        "A lead sheet gives you…",
        "Un lead sheet îți oferă…"
      ],
      "o": [
        [
          "the melody plus chord symbols",
          "melodia plus simbolurile acordurilor"
        ],
        [
          "every note for both hands",
          "fiecare notă pentru ambele mâini"
        ],
        [
          "only lyrics",
          "doar versurile"
        ],
        [
          "only rhythm",
          "doar ritmul"
        ]
      ],
      "i18n": {
        "en": {
          "q": "A lead sheet gives you…",
          "o": [
            "the melody plus chord symbols",
            "every note for both hands",
            "only lyrics",
            "only rhythm"
          ],
          "why": "A lead sheet leaves out full piano notation, giving just the written melody above chord symbols for the player to voice."
        },
        "ro": {
          "q": "Un lead sheet îți oferă…",
          "o": [
            "melodia plus simbolurile acordurilor",
            "fiecare notă pentru ambele mâini",
            "doar versurile",
            "doar ritmul"
          ],
          "why": "Un lead sheet conține doar linia melodică și simbolurile de acorduri, lăsând acompaniamentul la latitudinea pianistului."
        },
        "es": {
          "q": "Un lead sheet (partitura guía) proporciona…",
          "o": [
            "la melodía escrita junto con el cifrado de acordes",
            "cada una de las notas para ambas manos",
            "únicamente la letra de la canción",
            "solo el patrón rítmico"
          ],
          "why": "Una partitura guía (lead sheet) muestra solo la melodía y los símbolos de acorde para acompañar libremente."
        },
        "fr": {
          "q": "Une grille d’accords (lead sheet) fournit…",
          "o": [
            "la mélodie avec les chiffrages d’accords",
            "toutes les notes écrites pour les deux mains",
            "uniquement les paroles",
            "seulement le rythme"
          ],
          "why": "Une grille d’accords (lead sheet) indique seulement la mélodie et le chiffrage des accords à réaliser."
        },
        "de": {
          "q": "Was enthält ein klassisches Lead Sheet?",
          "o": [
            "die notierte Melodie nebst Akkordsymbolen",
            "jede einzelne Note für beide Hände",
            "ausschließlich Liedtext",
            "nur Rhythmusangaben"
          ],
          "why": "Ein Lead Sheet notiert nur die Melodie und darüber die Akkordsymbole für eine freie Begleitung."
        },
        "it": {
          "q": "Che cos'è un «lead sheet»?",
          "o": [
            "Uno spartito che riporta la sola linea melodica accompagnata dalle sigle degli accordi",
            "La parte stampata per il direttore",
            "Un testo poetico senza note",
            "Un manuale di sola teoria"
          ],
          "why": "Un lead sheet riporta solo la linea melodica e le sigle degli accordi sopra il rigo."
        },
        "pt-BR": {
          "q": "Uma lead sheet (partitura guia) traz…",
          "o": [
            "a melodia acompanhada das cifras de acordes",
            "cada nota escrita para ambas as mãos",
            "apenas a letra da canção",
            "somente o ritmo"
          ],
          "why": "Uma lead sheet traz apenas a melodia escrita com as cifras dos acordes acima para o músico acompanhar."
        }
      },
      "why": [
        "A lead sheet leaves out full piano notation, giving just the written melody above chord symbols for the player to voice.",
        "Un lead sheet conține doar linia melodică și simbolurile de acorduri, lăsând acompaniamentul la latitudinea pianistului."
      ]
    },
    {
      "q": [
        "For a lead sheet, the left hand usually plays…",
        "Când citești un lead sheet, mâna stângă cântă de obicei…"
      ],
      "o": [
        [
          "the chord root / a pattern from the symbol",
          "fundamentala acordului / un tipar după simbol"
        ],
        [
          "the melody",
          "melodia"
        ],
        [
          "nothing",
          "nimic"
        ],
        [
          "random notes",
          "note la întâmplare"
        ]
      ],
      "i18n": {
        "en": {
          "q": "For a lead sheet, the left hand usually plays…",
          "o": [
            "the chord root / a pattern from the symbol",
            "the melody",
            "nothing",
            "random notes"
          ],
          "why": "While the right hand plays the tune, the left hand reads the chord symbol — anchoring the bass root or adding a rhythmic pattern."
        },
        "ro": {
          "q": "Când citești un lead sheet, mâna stângă cântă de obicei…",
          "o": [
            "fundamentala acordului / un tipar după simbol",
            "melodia",
            "nimic",
            "note la întâmplare"
          ],
          "why": "În timp ce mâna dreaptă cântă melodia, mâna stângă citește simbolul acordului și ține fundamentala în bas sau adaugă un tipar ritmic."
        },
        "es": {
          "q": "En un lead sheet, la mano izquierda interpreta por lo general…",
          "o": [
            "la fundamental del acorde o un patrón derivado del cifrado",
            "la línea melódica",
            "nada en absoluto",
            "notas aleatorias"
          ],
          "why": "Mientras la mano derecha toca la melodía, la izquierda lee el símbolo del acorde para dar la fundamental o un patrón rítmico."
        },
        "fr": {
          "q": "Sur une grille d’accords, la main gauche joue généralement…",
          "o": [
            "la fondamentale ou un motif guidé par le chiffrage",
            "la mélodie principale",
            "rien",
            "des notes au hasard"
          ],
          "why": "Pendant que la main droite joue le chant, la main gauche lit le chiffrage pour poser la fondamentale ou un motif."
        },
        "de": {
          "q": "Was spielt die linke Hand beim Begleiten nach einem Lead Sheet in der Regel?",
          "o": [
            "den Basston bzw. ein passendes Begleitmuster zum Akkordsymbol",
            "die Melodielinie unisono",
            "gar nichts",
            "zufällige Töne"
          ],
          "why": "Während die rechte Hand die Melodie spielt, übernimmt links anhand des Akkordsymbols Bassgrundton und Rhythmus."
        },
        "it": {
          "q": "In un lead sheet, la mano sinistra di solito suona…",
          "o": [
            "la fondamentale o uno schema ricavato dalla sigla",
            "la melodia",
            "niente",
            "note a caso"
          ],
          "why": "Mentre la mano destra esegue la melodia, la sinistra legge la sigla per suonare il basso o un ritmo d’accompagnamento."
        },
        "pt-BR": {
          "q": "Na lead sheet, a mão esquerda normalmente toca…",
          "o": [
            "a fundamental do acorde ou um padrão a partir da cifra",
            "a melodia principal",
            "nada",
            "notas aleatórias"
          ],
          "why": "Enquanto a mão direita toca a melodia, a esquerda lê a cifra para apoiar o baixo ou criar um padrão rítmico."
        }
      },
      "why": [
        "While the right hand plays the tune, the left hand reads the chord symbol — anchoring the bass root or adding a rhythmic pattern.",
        "În timp ce mâna dreaptă cântă melodia, mâna stângă citește simbolul acordului și ține fundamentala în bas sau adaugă un tipar ritmic."
      ]
    }
  ]
};

/* Generated from the frozen Step 3 app data. Keep locale data static and synchronously importable. */
export const LSUM: Record<string, LearnSummaryRow[]> = {
  "keys": [
    [
      [
        "Octave",
        "Octavă"
      ],
      [
        "12 semitones; pattern of 2 + 3 black keys repeats",
        "12 semitonuri; tiparul 2 + 3 clape negre se repetă"
      ]
    ],
    [
      [
        "C / Do",
        "Do"
      ],
      [
        "left of the 2 black keys; middle C = C4",
        "la stânga celor 2 clape negre; Do central = Do4"
      ]
    ],
    [
      [
        "Natural semitones",
        "Semitonuri naturale"
      ],
      [
        "E–F and B–C",
        "Mi–Fa și Si–Do"
      ]
    ],
    [
      [
        "Whole tone",
        "Ton"
      ],
      [
        "2 semitones (skip one key)",
        "2 semitonuri (sari o clapă)"
      ]
    ]
  ],
  "how": [
    [
      [
        "Daily",
        "Zilnic"
      ],
      [
        "10–20 min beats one long session",
        "10–20 min pe zi sunt mai utile decât o sesiune lungă"
      ]
    ],
    [
      [
        "Spacing",
        "Recapitulare la intervale"
      ],
      [
        "review after 3, 7, 16, 35 days",
        "recapitulează după 3, 7, 16, 35 de zile"
      ]
    ],
    [
      [
        "Interleave",
        "Intercalează"
      ],
      [
        "mix reading, ear, theory",
        "amestecă citire, auz, teorie"
      ]
    ],
    [
      [
        "Retrieve",
        "Reamintește-ți"
      ],
      [
        "test yourself, then check",
        "testează-te, apoi verifică"
      ]
    ]
  ],
  "notation": [
    [
      [
        "Treble lines",
        "Liniile în cheia Sol"
      ],
      [
        "E G B D F",
        "Mi Sol Si Re Fa"
      ]
    ],
    [
      [
        "Treble spaces",
        "Spațiile în cheia Sol"
      ],
      [
        "F A C E",
        "Fa La Do Mi"
      ]
    ],
    [
      [
        "Bass lines",
        "Liniile în cheia Fa"
      ],
      [
        "G B D F A",
        "Sol Si Re Fa La"
      ]
    ],
    [
      [
        "Bass spaces",
        "Spațiile în cheia Fa"
      ],
      [
        "A C E G",
        "La Do Mi Sol"
      ]
    ],
    [
      [
        "Accidentals",
        "Alterații"
      ],
      [
        "♯ +1 · ♭ −1 · ♮ cancels; last to the barline",
        "♯ +1 · ♭ −1 · ♮ anulează; valabile până la bara de măsură"
      ]
    ]
  ],
  "symbols": [
    [
      [
        "Repeats",
        "Semne de repetiție"
      ],
      [
        "𝄆 … 𝄇 · 1st/2nd endings",
        "𝄆 … 𝄇 · volte 1/2"
      ]
    ],
    [
      "D.C. / D.S.",
      [
        "from the start / from 𝄋",
        "de la început / de la 𝄋"
      ]
    ],
    [
      [
        "Fine · Coda",
        "Fine · Coda"
      ],
      [
        "stop here · jump to 𝄌",
        "oprește-te aici · sari la 𝄌"
      ]
    ],
    [
      [
        "Articulation",
        "Articulație"
      ],
      [
        "staccato · tenuto > accent · 𝄐 fermata",
        "staccato · tenuto > accent · 𝄐 coroană"
      ]
    ],
    [
      [
        "Tie vs slur",
        "Legato de prelungire vs. de frazare"
      ],
      [
        "same pitch = add lengths · different = smooth",
        "aceeași notă = aduni duratele · note diferite = legat"
      ]
    ],
    [
      [
        "Fingers",
        "Degete"
      ],
      [
        "1 thumb … 5 little finger",
        "1 degetul mare … 5 degetul mic"
      ]
    ],
    [
      [
        "Pedal",
        "Pedală"
      ],
      [
        "Ped. … ✱",
        "Ped. … ✱"
      ]
    ]
  ],
  "dyn": [
    [
      [
        "Soft → loud",
        "Încet → tare"
      ],
      [
        "pp p mp mf f ff",
        "pp p mp mf f ff"
      ]
    ],
    [
      [
        "Gradual",
        "Treptat"
      ],
      [
        "cresc. < · dim./decresc. >",
        "cresc. < · dim./decresc. >"
      ]
    ],
    [
      [
        "Sudden",
        "Brusc"
      ],
      [
        "sfz · fp · subito",
        "sfz · fp · subito"
      ]
    ]
  ],
  "rh": [
    [
      [
        "Values (4/4)",
        "Valori (4/4)"
      ],
      [
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼",
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼"
      ]
    ],
    [
      [
        "Dot",
        "Punct"
      ],
      [
        "adds half the value",
        "adaugă jumătate din valoare"
      ]
    ],
    [
      [
        "Time signature",
        "Măsura"
      ],
      [
        "top = beats per bar · bottom = beat unit",
        "sus = timpi pe măsură · jos = unitatea de timp"
      ]
    ],
    [
      [
        "Strong beats",
        "Timpi tari"
      ],
      [
        "4/4: 1 (3) · 3/4: 1 · 6/8: 1 and 4",
        "4/4: 1 (3) · 3/4: 1 · 6/8: 1 și 4"
      ]
    ]
  ],
  "rh2": [
    [
      [
        "Rests",
        "Pauze"
      ],
      [
        "same values as notes",
        "aceleași valori ca notele"
      ]
    ],
    [
      [
        "Triplet",
        "Triolet"
      ],
      [
        "3 in the time of 2",
        "3 în timpul a 2"
      ]
    ],
    [
      [
        "Compound",
        "Măsuri compuse"
      ],
      [
        "6/8, 9/8, 12/8 — beat = dotted ♩",
        "6/8, 9/8, 12/8 — timp = ♩ cu punct"
      ]
    ],
    [
      [
        "Syncopation",
        "Sincopă"
      ],
      [
        "accent off the beat",
        "accent în contratimp"
      ]
    ],
    [
      [
        "Tempo",
        "Tempo"
      ],
      [
        "Largo < Adagio < Andante < Moderato < Allegro < Presto",
        "Largo < Adagio < Andante < Moderato < Allegro < Presto"
      ]
    ],
    [
      [
        "Changes",
        "Schimbări"
      ],
      [
        "rit./rall. slower · accel. faster · a tempo",
        "rit./rall. mai rar · accel. mai repede · a tempo"
      ]
    ]
  ],
  "iv": [
    [
      [
        "Semitones",
        "Semitonuri"
      ],
      [
        "m2 1 · M2 2 · m3 3 · M3 4 · P4 5 · TT 6",
        "2m 1 · 2M 2 · 3m 3 · 3M 4 · 4P 5 · TT 6"
      ]
    ],
    [
      "",
      [
        "P5 7 · m6 8 · M6 9 · m7 10 · M7 11 · P8 12",
        "5P 7 · 6m 8 · 6M 9 · 7m 10 · 7M 11 · 8P 12"
      ]
    ],
    [
      [
        "Count",
        "Numărare"
      ],
      [
        "count letter names incl. both ends",
        "numără notele, inclusiv cele de la capete"
      ]
    ]
  ],
  "iv2": [
    [
      [
        "Qualities",
        "Calificative"
      ],
      [
        "dim < minor < MAJOR · dim < PERFECT < aug",
        "micșorat < mic < MARE · micșorat < PERFECT < mărit"
      ]
    ],
    [
      [
        "Inversion",
        "Răsturnare"
      ],
      [
        "numbers add to 9 · M↔m · aug↔dim · P stays P",
        "cifrele însumează 9 · M↔m · mărit↔micșorat · P rămâne P"
      ]
    ],
    [
      [
        "Compound",
        "Compuse"
      ],
      [
        "9th = 2nd + octave · 10th = 3rd + octave",
        "nona = secunda + octava · decima = terța + octava"
      ]
    ],
    [
      [
        "Enharmonic",
        "Enarmonic"
      ],
      [
        "same keys, different spelling",
        "aceleași clape, altă scriere"
      ]
    ]
  ],
  "sc": [
    [
      [
        "Major",
        "Major"
      ],
      [
        "W W H W W W H",
        "T T S T T T S"
      ]
    ],
    [
      [
        "Natural minor",
        "Minor natural"
      ],
      [
        "W H W W H W W",
        "T S T T S T T"
      ]
    ],
    [
      [
        "Pentatonic",
        "Pentatonică"
      ],
      [
        "major scale minus 4 and 7",
        "gama majoră fără treptele 4 și 7"
      ]
    ],
    [
      [
        "Relative",
        "Relativă"
      ],
      [
        "minor tonic = 6th degree of major",
        "tonica minoră = treapta a 6-a din major"
      ]
    ]
  ],
  "minor": [
    [
      [
        "Natural",
        "Natural"
      ],
      [
        "1 2 ♭3 4 5 ♭6 ♭7",
        "1 2 ♭3 4 5 ♭6 ♭7"
      ]
    ],
    [
      [
        "Harmonic",
        "Armonic"
      ],
      [
        "1 2 ♭3 4 5 ♭6 7",
        "1 2 ♭3 4 5 ♭6 7"
      ]
    ],
    [
      [
        "Melodic ↑",
        "Melodic ↑"
      ],
      [
        "1 2 ♭3 4 5 6 7 (↓ = natural)",
        "1 2 ♭3 4 5 6 7 (↓ = natural)"
      ]
    ],
    [
      [
        "Degrees",
        "Trepte"
      ],
      [
        "tonic · supertonic · mediant · subdominant · dominant · submediant · leading tone",
        "tonică · supertonică · mediantă · subdominantă · dominantă · submediantă · sensibilă"
      ]
    ],
    [
      [
        "Sharps",
        "Diezi"
      ],
      [
        "F C G D A E B",
        "Fa Do Sol Re La Mi Si"
      ]
    ],
    [
      [
        "Flats",
        "Bemoli"
      ],
      [
        "B E A D G C F",
        "Si Mi La Re Sol Do Fa"
      ]
    ]
  ],
  "cof": [
    [
      [
        "Clockwise",
        "Sens orar"
      ],
      [
        "+1 ♯ each step (up a 5th)",
        "+1 ♯ la fiecare pas (cvintă în sus)"
      ]
    ],
    [
      [
        "Anticlockwise",
        "Sens antiorar"
      ],
      [
        "+1 ♭ each step (up a 4th)",
        "+1 ♭ la fiecare pas (cvartă în sus)"
      ]
    ],
    [
      [
        "Sharp keys",
        "Tonalități cu diezi"
      ],
      [
        "G D A E B F♯ C♯",
        "Sol Re La Mi Si Fa♯ Do♯"
      ]
    ],
    [
      [
        "Flat keys",
        "Tonalități cu bemoli"
      ],
      [
        "F B♭ E♭ A♭ D♭ G♭ C♭",
        "Fa Si♭ Mi♭ La♭ Re♭ Sol♭ Do♭"
      ]
    ],
    [
      [
        "Order of ♯ / ♭",
        "Ordinea ♯ / ♭"
      ],
      [
        "♯: F C G D A E B · ♭: B E A D G C F",
        "♯: Fa Do Sol Re La Mi Si · ♭: Si Mi La Re Sol Do Fa"
      ]
    ],
    [
      [
        "Trick",
        "Truc"
      ],
      [
        "last ♯ + semitone = tonic · 2nd-last ♭ = tonic",
        "ultimul ♯ + semiton = tonica · penultimul ♭ = tonica"
      ]
    ]
  ],
  "modes": [
    [
      [
        "Ionian",
        "Ionic"
      ],
      [
        "major",
        "major"
      ]
    ],
    [
      [
        "Dorian",
        "Doric"
      ],
      [
        "minor, ♮6",
        "minor, ♮6"
      ]
    ],
    [
      [
        "Phrygian",
        "Frigic"
      ],
      [
        "minor, ♭2",
        "minor, ♭2"
      ]
    ],
    [
      [
        "Lydian",
        "Lidic"
      ],
      [
        "major, ♯4",
        "major, ♯4"
      ]
    ],
    [
      [
        "Mixolydian",
        "Mixolidic"
      ],
      [
        "major, ♭7",
        "major, ♭7"
      ]
    ],
    [
      [
        "Aeolian · Locrian",
        "Eolic · Locric"
      ],
      [
        "natural minor · ♭2 ♭5",
        "minor natural · ♭2 ♭5"
      ]
    ]
  ],
  "ch": [
    [
      [
        "Major",
        "Major"
      ],
      [
        "1 3 5 (M3 + m3)",
        "1 3 5 (3M + 3m)"
      ]
    ],
    [
      [
        "Minor",
        "Minor"
      ],
      [
        "1 ♭3 5 (m3 + M3)",
        "1 ♭3 5 (3m + 3M)"
      ]
    ],
    [
      [
        "Diminished",
        "Micșorat"
      ],
      [
        "1 ♭3 ♭5",
        "1 ♭3 ♭5"
      ]
    ],
    [
      [
        "Augmented",
        "Mărit"
      ],
      [
        "1 3 ♯5",
        "1 3 ♯5"
      ]
    ],
    [
      [
        "Inversions",
        "Răsturnări"
      ],
      [
        "root · 1st (3rd in bass) · 2nd (5th in bass)",
        "poziție fundamentală · răsturnarea I (terța în bas) · răsturnarea a II-a (cvinta în bas)"
      ]
    ]
  ],
  "ch7": [
    [
      "maj7",
      [
        "1 3 5 7",
        "1 3 5 7"
      ]
    ],
    [
      "7",
      [
        "1 3 5 ♭7 (dominant)",
        "1 3 5 ♭7 (de dominantă)"
      ]
    ],
    [
      "m7",
      [
        "1 ♭3 5 ♭7",
        "1 ♭3 5 ♭7"
      ]
    ],
    [
      "m7♭5 ø",
      [
        "1 ♭3 ♭5 ♭7",
        "1 ♭3 ♭5 ♭7"
      ]
    ],
    [
      "dim7 °7",
      [
        "1 ♭3 ♭5 𝄫7",
        "1 ♭3 ♭5 𝄫7"
      ]
    ],
    [
      "sus2 · sus4",
      [
        "1 2 5 · 1 4 5",
        "1 2 5 · 1 4 5"
      ]
    ],
    [
      "6 · add9",
      [
        "1 3 5 6 · 1 3 5 9",
        "1 3 5 6 · 1 3 5 9"
      ]
    ],
    [
      [
        "Slash",
        "Acorduri cu bas"
      ],
      [
        "C/E = C chord, E bass",
        "Do/Mi = acord Do, bas Mi"
      ]
    ]
  ],
  "pr": [
    [
      [
        "Major key",
        "Tonalitate majoră"
      ],
      [
        "I ii iii IV V vi vii°",
        "I ii iii IV V vi vii°"
      ]
    ],
    [
      [
        "Common",
        "Uzuale"
      ],
      [
        "I–V–vi–IV · ii–V–I · I–vi–IV–V",
        "I–V–vi–IV · ii–V–I · I–vi–IV–V"
      ]
    ],
    [
      [
        "12-bar blues",
        "Blues pe 12 măsuri"
      ],
      [
        "I I I I | IV IV I I | V IV I V",
        "I I I I | IV IV I I | V IV I V"
      ]
    ]
  ],
  "cad": [
    [
      [
        "Perfect",
        "Perfectă"
      ],
      [
        "V → I",
        "V → I"
      ]
    ],
    [
      [
        "Plagal",
        "Plagală"
      ],
      [
        "IV → I",
        "IV → I"
      ]
    ],
    [
      [
        "Half",
        "Semicadență"
      ],
      [
        "… → V",
        "… → V"
      ]
    ],
    [
      [
        "Deceptive",
        "Întreruptă"
      ],
      [
        "V → vi",
        "V → vi"
      ]
    ]
  ],
  "minorh": [
    [
      [
        "Minor key",
        "Tonalitate minoră"
      ],
      [
        "i ii° III iv V VI vii°",
        "i ii° III iv V VI vii°"
      ]
    ],
    [
      [
        "Why V?",
        "De ce V?"
      ],
      [
        "harmonic minor raises 7 → major V",
        "minorul armonic urcă treapta 7 → V major"
      ]
    ],
    [
      [
        "Common",
        "Uzuale"
      ],
      [
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V",
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V"
      ]
    ]
  ],
  "nct": [
    [
      [
        "Passing",
        "De trecere"
      ],
      [
        "step–step, same direction",
        "pas–pas, aceeași direcție"
      ]
    ],
    [
      [
        "Neighbour",
        "Broderie"
      ],
      [
        "step away, step back",
        "pas în afară, pas înapoi"
      ]
    ],
    [
      [
        "Suspension",
        "Întârziere"
      ],
      [
        "held over, resolves down",
        "ținută, se rezolvă în jos"
      ]
    ],
    [
      [
        "Appoggiatura",
        "Apogiatură"
      ],
      [
        "leap in, accented, step out",
        "intră prin salt, accentuată, iese prin mers treptat"
      ]
    ]
  ],
  "secdom": [
    [
      [
        "V/x",
        "V/x"
      ],
      [
        "major (7) chord a 5th above x",
        "acord major (7) la o cvintă deasupra lui x"
      ]
    ],
    [
      [
        "In C",
        "În Do"
      ],
      [
        "V/ii A7 · V/iii B7 · V/IV C7 · V/V D7 · V/vi E7",
        "V/ii La7 · V/iii Si7 · V/IV Do7 · V/V Re7 · V/vi Mi7"
      ]
    ],
    [
      [
        "Modulation",
        "Modulație"
      ],
      [
        "pivot chord → new V–I",
        "acord pivot → noul V–I"
      ]
    ],
    [
      [
        "Voice leading",
        "Conducerea vocilor"
      ],
      [
        "keep common tones · move by step · no parallel 5ths/8ves",
        "păstrează notele comune · mers treptat · fără cvinte/octave paralele"
      ]
    ]
  ],
  "form": [
    [
      [
        "Motif → phrase",
        "Motiv → frază"
      ],
      [
        "2–4 notes → ~4 bars",
        "2–4 note → ~4 măsuri"
      ]
    ],
    [
      [
        "Period",
        "Perioadă"
      ],
      [
        "antecedent (half cad.) + consequent (perfect cad.)",
        "antecedent (semicadență) + consecvent (cadență perfectă)"
      ]
    ],
    [
      [
        "Forms",
        "Forme"
      ],
      [
        "AB binary · ABA ternary · ABACA rondo",
        "AB bipartită · ABA tripartită · ABACA rondo"
      ]
    ]
  ],
  "accomp": [
    [
      [
        "Block",
        "Bloc"
      ],
      [
        "whole chord on the beat",
        "tot acordul pe timp"
      ]
    ],
    [
      "Alberti",
      [
        "1-5-3-5",
        "1-5-3-5"
      ]
    ],
    [
      [
        "Waltz",
        "Vals"
      ],
      [
        "bass – chord – chord (3/4)",
        "bas – acord – acord (3/4)"
      ]
    ],
    [
      [
        "Ballad",
        "Baladă"
      ],
      [
        "1-5-8-10 broken",
        "1-5-8-10 desfăcut"
      ]
    ],
    [
      [
        "Lead sheet",
        "Lead sheet"
      ],
      [
        "RH melody · LH from chord symbols",
        "MD melodia · MS după simbolurile acordurilor"
      ]
    ]
  ]
};

/* Generated from the frozen Step 3 app data. Keep locale data static and synchronously importable. */
export const GLOSS: GlossaryEntry[] = [
  {
    "l": "keys",
    "en": [
      "Semitone (half step)",
      "The smallest distance on the piano: one key to the very next, black or white."
    ],
    "ro": [
      "Semiton",
      "Cea mai mică distanță la pian: de la o clapă la imediat următoarea, albă sau neagră."
    ],
    "es": [
      "Semitono",
      "La distancia más pequeña en el piano: de una tecla a la inmediatamente siguiente, blanca o negra."
    ],
    "fr": [
      "Demi-ton",
      "Le plus petit intervalle au piano : d’une touche à la voisine immédiate, noire ou blanche."
    ],
    "de": [
      "Halbton (Halbtonschritt)",
      "Der kleinste Abstand auf dem Klavier: von einer Taste zur unmittelbar nächsten, egal ob schwarz oder weiß."
    ],
    "it": [
      "Semitono",
      "La distanza più piccola sul pianoforte: da un tasto a quello immediatamente successivo, bianco o nero."
    ],
    "pt-BR": [
      "Semitom",
      "A menor distância no piano: de uma tecla para a imediatamente vizinha, preta ou branca."
    ]
  },
  {
    "l": "keys",
    "en": [
      "Whole tone (whole step)",
      "Two semitones, e.g. C–D."
    ],
    "ro": [
      "Ton",
      "Două semitonuri, de ex. Do–Re."
    ],
    "es": [
      "Tono",
      "Dos semitonos, p. ej. C–D (Do–Re)."
    ],
    "fr": [
      "Ton",
      "Deux demi-tons, par ex. do–ré."
    ],
    "de": [
      "Ganzton (Ganztonschritt)",
      "Zwei Halbtöne, z. B. C–D."
    ],
    "it": [
      "Tono",
      "Due semitoni, ad esempio da C a D."
    ],
    "pt-BR": [
      "Tom",
      "Dois semitons, por ex. C–D (Dó–Ré)."
    ]
  },
  {
    "l": "keys",
    "en": [
      "Octave",
      "Same letter name 12 semitones higher or lower; frequency doubles."
    ],
    "ro": [
      "Octavă",
      "Aceeași notă cu 12 semitonuri mai sus sau mai jos; frecvența se dublează."
    ],
    "es": [
      "Octava",
      "El mismo nombre de nota 12 semitonos más aguda o más grave; la frecuencia se duplica."
    ],
    "fr": [
      "Octave",
      "Même nom de note 12 demi-tons plus haut ou plus bas ; la fréquence est doublée."
    ],
    "de": [
      "Oktave",
      "Gleicher Notenname 12 Halbtöne höher oder tiefer; die Frequenz verdoppelt sich."
    ],
    "it": [
      "Ottava",
      "Lo stesso nome di nota 12 semitoni più in alto o più in basso; la frequenza raddoppia."
    ],
    "pt-BR": [
      "Oitava",
      "O mesmo nome de nota 12 semitons acima ou abaixo; a frequência dobra."
    ]
  },
  {
    "l": "keys",
    "en": [
      "Enharmonic",
      "Two names for the same key, e.g. F♯ = G♭."
    ],
    "ro": [
      "Enarmonic",
      "Două nume pentru aceeași clapă, de ex. Fa♯ = Sol♭."
    ],
    "es": [
      "Enarmonía",
      "Dos nombres para la misma tecla, p. ej. F♯ = G♭ (Fa♯ = Sol♭)."
    ],
    "fr": [
      "Enharmonie",
      "Deux noms pour une même touche, par ex. fa♯ = sol♭."
    ],
    "de": [
      "Enharmonische Verwechslung",
      "Zwei verschiedene Namen für dieselbe Taste, z. B. F♯ = G♭ (Fis = Ges)."
    ],
    "it": [
      "Enarmonia",
      "Due nomi diversi per lo stesso tasto, ad esempio F♯ = G♭."
    ],
    "pt-BR": [
      "Enarmonia",
      "Dois nomes para a mesma tecla, por ex. F♯ = G♭ (Fá♯ = Sol♭)."
    ]
  },
  {
    "l": "notation",
    "en": [
      "Grand staff",
      "Treble and bass staves joined by a brace; middle C sits between them."
    ],
    "ro": [
      "Portativ dublu",
      "Portativele în cheia Sol și în cheia Fa, unite printr-o acoladă; Do central se află între ele."
    ],
    "es": [
      "Gran pentagrama",
      "Pentagramas en clave de sol y clave de fa unidos por una llave; el do central queda entre ellos."
    ],
    "fr": [
      "Portée double (système)",
      "Portées en clé de sol et clé de fa réunies par une accolade ; le do central se place entre les deux."
    ],
    "de": [
      "Akkolade (Klaviersystem)",
      "Violin- und Bass-System, durch eine Klammer verbunden; das mittlere C liegt dazwischen."
    ],
    "it": [
      "Doppio pentagramma",
      "Pentagramma in chiave di violino e di basso uniti da una graffa; il do centrale si trova nel mezzo."
    ],
    "pt-BR": [
      "Pauta dupla (sistema)",
      "Pautas nas claves de sol e fá unidas por uma chave; o Dó central fica entre elas."
    ]
  },
  {
    "l": "notation",
    "en": [
      "Clef",
      "Sign that fixes which line is which note (treble = G, bass = F)."
    ],
    "ro": [
      "Cheie",
      "Semnul care stabilește ce notă corespunde fiecărei linii (cheia Sol = Sol, cheia Fa = Fa)."
    ],
    "es": [
      "Clave",
      "Signo que determina qué nota corresponde a cada línea (clave de sol = Sol, clave de fa = Fa)."
    ],
    "fr": [
      "Clé",
      "Signe fixant le nom des notes sur chaque ligne (clé de sol = sol, clé de fa = fa)."
    ],
    "de": [
      "Notenschlüssel",
      "Zeichen am Zeilenanfang, das festlegt, welche Linie welchem Ton entspricht (Violinschlüssel = G, Bassschlüssel = F)."
    ],
    "it": [
      "Chiave",
      "Il segno all'inizio del pentagramma che fissa l'altezza delle note sulle linee (chiave di violino = Sol, chiave di basso = Fa)."
    ],
    "pt-BR": [
      "Clave",
      "Sinal que define qual nota fica em cada linha (clave de sol = Sol, clave de fá = Fá)."
    ]
  },
  {
    "l": "notation",
    "en": [
      "Ledger line",
      "Short extra line for notes above or below the staff."
    ],
    "ro": [
      "Linie suplimentară",
      "Linie scurtă pentru notele de deasupra sau de sub portativ."
    ],
    "es": [
      "Línea adicional",
      "Línea corta para notas situadas por encima o por debajo del pentagrama."
    ],
    "fr": [
      "Ligne supplémentaire",
      "Petite ligne d’appoint pour les notes situées au-dessus ou au-dessous de la portée."
    ],
    "de": [
      "Hilfslinie",
      "Kurze Zusatzlinie für Noten über oder unter dem Notensystem."
    ],
    "it": [
      "Taglio addizionale",
      "Breve linea aggiuntiva per le note che superano i limiti superiori o inferiori del pentagramma."
    ],
    "pt-BR": [
      "Linha suplementar",
      "Linha curta adicional para notas acima ou abaixo da pauta."
    ]
  },
  {
    "l": "notation",
    "en": [
      "Accidental",
      "♯, ♭ or ♮ placed before a note; lasts until the barline."
    ],
    "ro": [
      "Alterație",
      "♯, ♭ sau ♮ pus înaintea notei; ține până la bara de măsură."
    ],
    "es": [
      "Alteración",
      "♯, ♭ o ♮ situado delante de una nota; tiene efecto hasta la barra de compás."
    ],
    "fr": [
      "Altération",
      "♯, ♭ ou ♮ placé devant une note ; son effet dure jusqu’à la barre de mesure."
    ],
    "de": [
      "Versetzungszeichen",
      "♯, ♭ oder ♮ vor einer Note; gilt bis zum nächsten Taktstrich."
    ],
    "it": [
      "Alterazione",
      "♯, ♭ o ♮ posto davanti a una nota; ha valore fino alla stanghetta successiva."
    ],
    "pt-BR": [
      "Acidente",
      "♯, ♭ ou ♮ colocado antes de uma nota; tem efeito até a barra de compasso."
    ]
  },
  {
    "l": "cof",
    "en": [
      "Key signature",
      "Sharps or flats at the start of each line that apply all piece long."
    ],
    "ro": [
      "Armură",
      "Diezii sau bemolii de la începutul fiecărui rând, valabili în toată piesa."
    ],
    "es": [
      "Armadura de clave",
      "Sostenidos o bemoles al principio de cada pentagrama que se aplican a toda la obra."
    ],
    "fr": [
      "Armure (armature)",
      "Dièses ou bémols placés au début de chaque portée, valables pour tout le morceau."
    ],
    "de": [
      "Vorzeichnung (Tonartvorzeichen)",
      "Kreuze oder Be-Zeichen am Anfang jeder Zeile, die für das gesamte Stück gelten."
    ],
    "it": [
      "Armatura di chiave",
      "Diesis o bemolli all'inizio di ogni rigo che valgono per l'intero brano."
    ],
    "pt-BR": [
      "Armadura de clave",
      "Sustenidos ou bemóis no início de cada linha, válidos por toda a peça."
    ]
  },
  {
    "l": "rh",
    "en": [
      "Time signature",
      "Top number = beats per bar; bottom = which note gets the beat."
    ],
    "ro": [
      "Indicația de măsură",
      "Cifra de sus = timpi pe măsură; cea de jos = ce valoare de notă reprezintă un timp."
    ],
    "es": [
      "Indicación de compás",
      "Número superior = pulsos por compás; inferior = figura que recibe el pulso."
    ],
    "fr": [
      "Chiffrage de la mesure",
      "Chiffre du haut = nombre de temps par mesure ; chiffre du bas = unité de temps."
    ],
    "de": [
      "Taktart",
      "Obere Zahl = Schläge pro Takt; untere Zahl = Notenwert, der den Grundschlag bildet."
    ],
    "it": [
      "Indicazione di tempo (metro)",
      "Numero superiore = battiti per misura; numero inferiore = valore della nota che forma il battito."
    ],
    "pt-BR": [
      "Fórmula de compasso",
      "Número superior = tempos por compasso; inferior = figura que vale um tempo."
    ]
  },
  {
    "l": "rh",
    "en": [
      "Dotted note",
      "A dot adds half the note's value: dotted half = 3 beats."
    ],
    "ro": [
      "Notă cu punct",
      "Punctul adaugă jumătate din valoare: doimea cu punct = 3 timpi."
    ],
    "es": [
      "Nota con puntillo",
      "El puntillo añade la mitad del valor de la figura: una blanca con puntillo = 3 pulsos."
    ],
    "fr": [
      "Note pointée",
      "Le point prolonge la note de la moitié de sa durée : une blanche pointée = 3 temps."
    ],
    "de": [
      "Punktierte Note",
      "Ein Punkt verlängert die Note um die Hälfte ihres Wertes: punktierte Halbe = 3 Schläge."
    ],
    "it": [
      "Punto di valore",
      "Allunga la durata della nota della metà del suo valore: minima col punto = 3 battiti."
    ],
    "pt-BR": [
      "Nota pontuada",
      "O ponto acrescenta metade do valor da nota: mínima pontuada = 3 tempos."
    ]
  },
  {
    "l": "rh2",
    "en": [
      "Tie",
      "Curved line joining two equal pitches: hold, don't replay."
    ],
    "ro": [
      "Legato de prelungire",
      "Arc între două note de aceeași înălțime: ții sunetul, nu-l repeți."
    ],
    "es": [
      "Ligadura de prolongación",
      "Línea curva que une dos notas de la misma altura: se mantiene el sonido sin volver a pulsar."
    ],
    "fr": [
      "Liaison de prolongation",
      "Ligne courbe reliant deux notes de même hauteur : on tient le son sans rejouer."
    ],
    "de": [
      "Haltebogen",
      "Gebogene Linie, die zwei Noten gleicher Tonhöhe verbindet: Ton halten, nicht erneut anschlagen."
    ],
    "it": [
      "Legatura di valore",
      "Linea curva che unisce due note della stessa altezza: si suona una sola volta e si tiene per entrambe le durate."
    ],
    "pt-BR": [
      "Ligadura de valor",
      "Linha curva unindo duas notas da mesma altura: sustente o som sem repetir o ataque."
    ]
  },
  {
    "l": "rh2",
    "en": [
      "Triplet",
      "Three notes in the time of two, marked with a 3."
    ],
    "ro": [
      "Triolet",
      "Trei note în timpul a două, marcate cu 3."
    ],
    "es": [
      "Tresillo",
      "Tres notas en el tiempo de dos, indicado con un 3."
    ],
    "fr": [
      "Triolet",
      "Trois notes jouées dans le temps de deux, signalé par un 3."
    ],
    "de": [
      "Triole",
      "Drei Noten in der Zeit von zwei gewöhnlichen desselben Wertes, gekennzeichnet durch eine 3."
    ],
    "it": [
      "Terzina",
      "Tre note eseguite nel tempo normalmente occupato da due dello stesso valore, indicate con un 3."
    ],
    "pt-BR": [
      "Tercina",
      "Três notas no tempo de duas, indicada pelo número 3."
    ]
  },
  {
    "l": "rh2",
    "en": [
      "Syncopation",
      "Accent on a weak beat or off-beat."
    ],
    "ro": [
      "Sincopă",
      "Accent pe un timp slab sau între timpi."
    ],
    "es": [
      "Síncopa",
      "Acento en un pulso débil o a contratiempo."
    ],
    "fr": [
      "Syncope",
      "Accent placé sur un temps faible ou un contretemps."
    ],
    "de": [
      "Synkope",
      "Betonung auf einem unbetonten Taktteil oder zwischen den Zählzeiten (Offbeat)."
    ],
    "it": [
      "Sincope",
      "Accento ritmico spostato su un tempo debole o su una frazione debole del battito (levare)."
    ],
    "pt-BR": [
      "Síncope",
      "Acento em um tempo fraco ou contratempo."
    ]
  },
  {
    "l": "rh2",
    "en": [
      "Compound metre",
      "Beats divide in three (6/8, 9/8, 12/8)."
    ],
    "ro": [
      "Măsură compusă",
      "Timpii se împart în trei (6/8, 9/8, 12/8)."
    ],
    "es": [
      "Compás compuesto",
      "Los pulsos se subdividen en tres partes (6/8, 9/8, 12/8)."
    ],
    "fr": [
      "Mesure composée",
      "Les temps se divisent en trois (6/8, 9/8, 12/8)."
    ],
    "de": [
      "Zusammengesetzte Taktart",
      "Die Grundschläge unterteilen sich in Dreiergruppen (z. B. 6/8, 9/8, 12/8)."
    ],
    "it": [
      "Metro composto",
      "I battiti principali si suddividono in gruppi ternari (ad es. 6/8, 9/8, 12/8)."
    ],
    "pt-BR": [
      "Compasso composto",
      "Tempos subdivididos em três partes (6/8, 9/8, 12/8)."
    ]
  },
  {
    "l": "rh2",
    "en": [
      "Tempo",
      "Speed of the beat, in BPM or Italian terms (Adagio, Allegro…)."
    ],
    "ro": [
      "Tempo",
      "Viteza pulsului, în BPM sau prin termeni italieni (Adagio, Allegro…)."
    ],
    "es": [
      "Tempo",
      "Velocidad del pulso, expresada en BPM o mediante términos italianos (Adagio, Allegro…)."
    ],
    "fr": [
      "Tempo",
      "Vitesse de la pulsation, exprimée en BPM ou par des termes italiens (Adagio, Allegro…)."
    ],
    "de": [
      "Tempo",
      "Geschwindigkeit des Grundschlags in BPM oder mit italienischen Begriffen (Adagio, Allegro …)."
    ],
    "it": [
      "Tempo",
      "La velocità del battito in BPM o indicata con termini italiani (Adagio, Allegro …)."
    ],
    "pt-BR": [
      "Andamento",
      "Velocidade da pulsação, em BPM ou termos italianos (Adagio, Allegro…)."
    ]
  },
  {
    "l": "dyn",
    "en": [
      "Dynamics",
      "Loudness marks: pp, p, mp, mf, f, ff."
    ],
    "ro": [
      "Nuanțe",
      "Semne de intensitate: pp, p, mp, mf, f, ff."
    ],
    "es": [
      "Dinámica",
      "Indicaciones de volumen: pp, p, mp, mf, f, ff."
    ],
    "fr": [
      "Nuances",
      "Indications d’intensité : pp, p, mp, mf, f, ff."
    ],
    "de": [
      "Dynamik",
      "Lautstärkeangaben in der Partitur: pp, p, mp, mf, f, ff."
    ],
    "it": [
      "Dinamica",
      "Indicazioni di volume sulla partitura: pp, p, mp, mf, f, ff."
    ],
    "pt-BR": [
      "Dinâmica",
      "Indicações de intensidade: pp, p, mp, mf, f, ff."
    ]
  },
  {
    "l": "dyn",
    "en": [
      "Crescendo / diminuendo",
      "Gradually louder / gradually softer (hairpins)."
    ],
    "ro": [
      "Crescendo / diminuendo",
      "Treptat mai tare / treptat mai încet („furculițe”)."
    ],
    "es": [
      "Crescendo / diminuendo",
      "Gradualmente más fuerte / gradualmente más suave (reguladores)."
    ],
    "fr": [
      "Crescendo / diminuendo",
      "De plus en plus fort / de plus en plus doux (soufflets)."
    ],
    "de": [
      "Crescendo / Diminuendo",
      "Allmählich lauter / allmählich leiser werdend (Gabeln)."
    ],
    "it": [
      "Crescendo / Diminuendo",
      "Gradualmente più forte / gradualmente più piano (forcelle)."
    ],
    "pt-BR": [
      "Crescendo / diminuendo",
      "Gradualmente mais forte / gradualmente mais suave (reguladores)."
    ]
  },
  {
    "l": "dyn",
    "en": [
      "Staccato",
      "Dot above/below: short, detached."
    ],
    "ro": [
      "Staccato",
      "Punct deasupra/dedesubt: scurt, detașat."
    ],
    "es": [
      "Staccato",
      "Punto sobre o bajo la nota: corta y separada."
    ],
    "fr": [
      "Staccato",
      "Point placé au-dessus ou au-dessous : note brève et détachée."
    ],
    "de": [
      "Staccato",
      "Punkt über oder unter der Note: kurz und abgesetzt gespielt."
    ],
    "it": [
      "Staccato",
      "Punto sopra o sotto la nota: suonata breve e staccata."
    ],
    "pt-BR": [
      "Staccato",
      "Ponto acima ou abaixo da nota: som curto e destacado."
    ]
  },
  {
    "l": "dyn",
    "en": [
      "Legato",
      "Smooth and connected, shown by a slur."
    ],
    "ro": [
      "Legato",
      "Legat și cursiv, notat cu un arc de legato."
    ],
    "es": [
      "Legato",
      "Sonido suave y continuo, indicado con una ligadura de expresión."
    ],
    "fr": [
      "Legato",
      "Jeu lié et fluide, indiqué par une liaison d’expression."
    ],
    "de": [
      "Legato",
      "Gebunden und nahtlos verbunden gespielt, angezeigt durch einen Bindebogen."
    ],
    "it": [
      "Legato",
      "Legatura di portamento: note eseguite fluidamente collegate, senza pause intermedie."
    ],
    "pt-BR": [
      "Legato",
      "Toque suave e conectado, indicado por uma ligadura de expressão."
    ]
  },
  {
    "l": "symbols",
    "en": [
      "Repeat sign",
      "Double bar with dots: play the section again."
    ],
    "ro": [
      "Semn de repetiție",
      "Bară dublă cu puncte: repeți secțiunea."
    ],
    "es": [
      "Signo de repetición",
      "Doble barra con dos puntos: se vuelve a tocar la sección."
    ],
    "fr": [
      "Barre de reprise",
      "Double barre munie de points : répéter la section."
    ],
    "de": [
      "Wiederholungszeichen",
      "Doppelter Taktstrich mit zwei Punkten: den eingeschlossenen Abschnitt wiederholen."
    ],
    "it": [
      "Segno di ritornello",
      "Doppia stanghetta con punti: ripeti la sezione."
    ],
    "pt-BR": [
      "Ritornelo (barra de repetição)",
      "Barra dupla com pontos: a seção é tocada de novo."
    ]
  },
  {
    "l": "symbols",
    "en": [
      "D.C. al Fine",
      "Go back to the beginning and stop at Fine."
    ],
    "ro": [
      "D.C. al Fine",
      "Te întorci la început și te oprești la Fine."
    ],
    "es": [
      "D.C. al Fine",
      "Volver al principio y terminar en la palabra Fine."
    ],
    "fr": [
      "D.C. al Fine",
      "Reprendre depuis le début et s’arrêter au mot Fine."
    ],
    "de": [
      "D.C. al Fine",
      "Vom Anfang wiederholen (Da Capo) und beim Wort Fine aufhören."
    ],
    "it": [
      "D.C. al Fine",
      "Torna all'inizio (Da Capo) e fermati all'indicazione Fine."
    ],
    "pt-BR": [
      "D.C. al Fine",
      "Voltar ao início e parar na indicação Fine."
    ]
  },
  {
    "l": "symbols",
    "en": [
      "D.S. al Coda",
      "Go back to the sign 𝄋, then jump to the coda 𝄌 when told."
    ],
    "ro": [
      "D.S. al Coda",
      "Te întorci la semnul 𝄋, apoi sari la coda 𝄌 când ți se indică."
    ],
    "es": [
      "D.S. al Coda",
      "Volver al signo 𝄋 y saltar a la coda 𝄌 al llegar a la indicación."
    ],
    "fr": [
      "D.S. al Coda",
      "Revenir au signe 𝄋, puis sauter à la coda 𝄌 dès l’indication."
    ],
    "de": [
      "D.S. al Coda",
      "Zum Zeichen 𝄋 zurückspringen (Dal Segno) und beim Coda-Zeichen 𝄌 zur Coda springen."
    ],
    "it": [
      "D.S. al Coda",
      "Torna al segno 𝄋, poi salta alla coda 𝄌 quando indicato."
    ],
    "pt-BR": [
      "D.S. al Coda",
      "Voltar ao sinal 𝄋 e saltar para a coda 𝄌 quando indicado."
    ]
  },
  {
    "l": "symbols",
    "en": [
      "Fermata",
      "𝄐 Hold the note longer than written."
    ],
    "ro": [
      "Coroană (fermata)",
      "𝄐 Ții nota mai mult decât e scris."
    ],
    "es": [
      "Calderón",
      "𝄐 Mantener la nota más tiempo del valor escrito."
    ],
    "fr": [
      "Point d’orgue",
      "𝄐 Prolonger la note au-delà de sa valeur écrite."
    ],
    "de": [
      "Fermate",
      "𝄐 Den Ton oder die Pause länger aushalten als notiert."
    ],
    "it": [
      "Corona (fermata)",
      "𝄐 Prolunga la nota più a lungo del valore scritto."
    ],
    "pt-BR": [
      "Fermata",
      "𝄐 Sustentar a nota por mais tempo do que a duração escrita."
    ]
  },
  {
    "l": "symbols",
    "en": [
      "Sustain pedal",
      "Ped. … ✱: right pedal down, then up."
    ],
    "ro": [
      "Pedală de rezonanță",
      "Ped. … ✱: apeși pedala dreaptă, apoi o ridici."
    ],
    "es": [
      "Pedal de resonancia",
      "Ped. … ✱: pisar el pedal derecho y luego soltarlo."
    ],
    "fr": [
      "Pédale forte",
      "Ped. … ✱ : enfoncer la pédale droite, puis la relâcher."
    ],
    "de": [
      "Haltepedal (Sustain)",
      "Ped. … ✱: rechtes Klavierpedal niedertreten, dann loslassen."
    ],
    "it": [
      "Pedale di risonanza",
      "Ped. … ✱: abbassa il pedale destro, poi rilascialo."
    ],
    "pt-BR": [
      "Pedal de sustentação",
      "Ped. … ✱: abaixar o pedal direito e depois soltar."
    ]
  },
  {
    "l": "symbols",
    "en": [
      "Ornament",
      "Decoration such as trill (tr), mordent or grace note."
    ],
    "ro": [
      "Ornament",
      "Element decorativ, cum ar fi trilul (tr), mordentul sau apogiatura."
    ],
    "es": [
      "Ornamento",
      "Decoración musical como el trino (tr), mordente o nota de adorno."
    ],
    "fr": [
      "Ornement",
      "Décoration telle que le trille (tr), le mordant ou l’appoggiature."
    ],
    "de": [
      "Verzierung (Ornament)",
      "Melodische Ausschmückung wie Triller (tr), Mordent oder Vorschlag."
    ],
    "it": [
      "Abbellimento",
      "Decorazione melodica come trillo (tr), mordente o appoggiatura."
    ],
    "pt-BR": [
      "Ornamento",
      "Elemento decorativo como trinado (tr), mordente ou apojatura."
    ]
  },
  {
    "l": "iv",
    "en": [
      "Interval",
      "Distance between two notes, counted in letter steps and semitones."
    ],
    "ro": [
      "Interval",
      "Distanța dintre două note, numărată în trepte și semitonuri."
    ],
    "es": [
      "Intervalo",
      "Distancia entre dos notas, medida en grados y semitonos."
    ],
    "fr": [
      "Intervalle",
      "Distance entre deux notes, mesurée en degrés et demi-tons."
    ],
    "de": [
      "Intervall",
      "Abstand zwischen zwei Tönen, gemessen in Tonleiterstufen und Halbtönen."
    ],
    "it": [
      "Intervallo",
      "Distanza tra due note, misurata in gradi e semitoni."
    ],
    "pt-BR": [
      "Intervalo",
      "Distância entre duas notas, medida em graus e semitons."
    ]
  },
  {
    "l": "iv",
    "en": [
      "Perfect fifth",
      "7 semitones (C–G); the most stable interval after the octave."
    ],
    "ro": [
      "Cvintă perfectă",
      "7 semitonuri (Do–Sol); cel mai stabil interval după octavă."
    ],
    "es": [
      "Quinta justa",
      "7 semitonos (C–G); el intervalo más estable después de la octava."
    ],
    "fr": [
      "Quinte juste",
      "7 demi-tons (do–sol) ; l’intervalle le plus stable après l’octave."
    ],
    "de": [
      "Reine Quinte",
      "7 Halbtöne (C–G); das stabilste Intervall nach der Oktave."
    ],
    "it": [
      "Quinta giusta",
      "7 semitoni (Do–Sol); l'intervallo più stabile dopo l'ottava."
    ],
    "pt-BR": [
      "Quinta justa",
      "7 semitons (C–G); o intervalo mais estável depois da oitava."
    ]
  },
  {
    "l": "iv2",
    "en": [
      "Tritone",
      "6 semitones: augmented 4th / diminished 5th (C–F♯)."
    ],
    "ro": [
      "Triton",
      "6 semitonuri: cvartă mărită / cvintă micșorată (Do–Fa♯)."
    ],
    "es": [
      "Tritono",
      "6 semitonos: cuarta aumentada o quinta disminuida (C–F♯)."
    ],
    "fr": [
      "Triton",
      "6 demi-tons : quarte augmentée / quinte diminuée (do–fa♯)."
    ],
    "de": [
      "Tritonus",
      "6 Halbtöne: übermäßige Quarte oder verminderte Quinte (C–F♯)."
    ],
    "it": [
      "Tritono",
      "6 semitoni: quarta aumentata / quinta diminuita (Do–Fa♯)."
    ],
    "pt-BR": [
      "Trítono",
      "6 semitons: quarta aumentada ou quinta diminuta (C–F♯)."
    ]
  },
  {
    "l": "iv2",
    "en": [
      "Inversion (interval)",
      "Flip the lower note up an octave; numbers add to 9, major↔minor."
    ],
    "ro": [
      "Răsturnarea intervalului",
      "Muți nota de jos cu o octavă mai sus; cifrele însumează 9, mare↔mică."
    ],
    "es": [
      "Inversión (intervalo)",
      "Mover la nota inferior una octava arriba; los números suman 9 y mayor cambia a menor."
    ],
    "fr": [
      "Renversement (intervalle)",
      "Transposer la note grave à l’octave supérieure ; la somme des chiffres donne 9, majeur devient mineur."
    ],
    "de": [
      "Intervallumkehrung",
      "Den unteren Ton um eine Oktave nach oben versetzen; Ziffernsumme ergibt 9, Dur↔Moll."
    ],
    "it": [
      "Rivolto (intervallo)",
      "Porta la nota grave all'ottava superiore; i numeri sommano a 9, maggiore↔minore."
    ],
    "pt-BR": [
      "Inversão (intervalo)",
      "Subir a nota mais grave uma oitava; a soma dos números é 9, maior torna-se menor."
    ]
  },
  {
    "l": "iv2",
    "en": [
      "Compound interval",
      "Larger than an octave: 9th = 2nd + octave."
    ],
    "ro": [
      "Interval compus",
      "Mai mare de o octavă: nona = secunda + octava."
    ],
    "es": [
      "Intervalo compuesto",
      "Mayor que una octava: la novena = segunda + octava."
    ],
    "fr": [
      "Intervalle redoublé",
      "Supérieur à l’octave : la neuvième = seconde + octave."
    ],
    "de": [
      "Zusammengesetztes Intervall",
      "Intervall größer als eine Oktave: None = Sekunde + Oktave."
    ],
    "it": [
      "Intervallo composto",
      "Più ampio di un'ottava: nona = seconda + ottava."
    ],
    "pt-BR": [
      "Intervalo composto",
      "Maior que uma oitava: nona = segunda + oitava."
    ]
  },
  {
    "l": "sc",
    "en": [
      "Major scale",
      "Steps W W H W W W H."
    ],
    "ro": [
      "Gama majoră",
      "Succesiunea T T S T T T S."
    ],
    "es": [
      "Escala mayor",
      "Estructura de tonos y semitonos: T T S T T T S."
    ],
    "fr": [
      "Gamme majeure",
      "Succession d’intervalles : T T S T T T S."
    ],
    "de": [
      "Dur-Tonleiter",
      "Schrittfolge: Ganzton Ganzton Halbton Ganzton Ganzton Ganzton Halbton."
    ],
    "it": [
      "Scala maggiore",
      "Successione di intervalli: T–T–S–T–T–T–S."
    ],
    "pt-BR": [
      "Escala maior",
      "Padrão de tons e semitons: T T S T T T S."
    ]
  },
  {
    "l": "sc",
    "en": [
      "Scale degree",
      "Position in the scale: tonic, supertonic, mediant, subdominant, dominant, submediant, leading tone."
    ],
    "ro": [
      "Treaptă",
      "Locul în gamă: tonică, supertonică, mediantă, subdominantă, dominantă, submediantă, sensibilă."
    ],
    "es": [
      "Grado de la escala",
      "Posición en la escala: tónica, supertónica, mediante, subdominante, dominante, submediante, sensible."
    ],
    "fr": [
      "Degré de la gamme",
      "Position dans la gamme : tonique, sus-tonique, médiante, sous-dominante, dominante, sus-dominante, sensible."
    ],
    "de": [
      "Tonleiterstufe",
      "Stellung in der Tonleiter: Tonika, Supertonika, Mediante, Subdominante, Dominante, Submediante, Leitton."
    ],
    "it": [
      "Grado della scala",
      "Posizione di una nota nella scala: Tonica, Sopratonica, Mediante, Sottodominante, Dominante, Sopradominante, Sensibile."
    ],
    "pt-BR": [
      "Grau da escala",
      "Posição na escala: tônica, supertônica, mediante, subdominante, dominante, superdominante, sensível."
    ]
  },
  {
    "l": "minor",
    "en": [
      "Relative minor",
      "Minor key sharing a key signature, a minor 3rd below (C → A minor)."
    ],
    "ro": [
      "Relativa minoră",
      "Tonalitatea minoră cu aceeași armură, o terță mică mai jos (Do → La minor)."
    ],
    "es": [
      "Relativa menor",
      "Escala menor que comparte la misma armadura, situada una tercera menor por debajo (C → A menor)."
    ],
    "fr": [
      "Relative mineure",
      "Tonalité mineure partageant la même armure, située une tierce mineure plus bas (do → la mineur)."
    ],
    "de": [
      "Parallele Molltonart",
      "Molltonart mit denselben Vorzeichen, eine kleine Terz tiefer (C-Dur → a-Moll)."
    ],
    "it": [
      "Relativa minore",
      "Tonalità minore con la stessa armatura di chiave, una terza minore sotto la maggiore (C maggiore → A minore)."
    ],
    "pt-BR": [
      "Relativa menor",
      "Escala menor com a mesma armadura de clave, uma terça menor abaixo (C → A menor)."
    ]
  },
  {
    "l": "minor",
    "en": [
      "Harmonic minor",
      "Natural minor with a raised 7th (leading tone)."
    ],
    "ro": [
      "Minor armonic",
      "Minorul natural cu treapta a 7-a urcată (sensibilă)."
    ],
    "es": [
      "Menor armónica",
      "Menor natural con el 7.º grado elevado (sensible)."
    ],
    "fr": [
      "Mineure harmonique",
      "Mineure naturelle avec un 7e degré haussé (sensible)."
    ],
    "de": [
      "Harmonisches Moll",
      "Natürliches Moll mit erhöhter 7. Stufe (Leitton)."
    ],
    "it": [
      "Minore armonica",
      "Scala minore naturale con 7° grado alzato (sensibile)."
    ],
    "pt-BR": [
      "Menor harmônica",
      "Menor natural com o 7º grau elevado (sensível)."
    ]
  },
  {
    "l": "minor",
    "en": [
      "Melodic minor",
      "Raised 6th and 7th going up; natural minor coming down (classical)."
    ],
    "ro": [
      "Minor melodic",
      "Treptele 6 și 7 ridicate la urcare; minor natural la coborâre (varianta clasică)."
    ],
    "es": [
      "Menor melódica",
      "6.º y 7.º grados elevados al ascender; menor natural al descender (forma clásica)."
    ],
    "fr": [
      "Mineure mélodique",
      "6e et 7e degrés haussés en montant ; mineure naturelle en descendant (tradition classique)."
    ],
    "de": [
      "Melodisches Moll",
      "Aufwärts erhöhte 6. und 7. Stufe; abwärts wie natürliches Moll gespielt (klassisch)."
    ],
    "it": [
      "Minore melodica",
      "6° e 7° grado alzati salendo; scala minore naturale scendendo."
    ],
    "pt-BR": [
      "Menor melódica",
      "6º e 7º graus elevados na subida; menor natural na descida (forma clássica)."
    ]
  },
  {
    "l": "cof",
    "en": [
      "Circle of fifths",
      "Keys arranged by fifths; clockwise adds one sharp (up a P5), counterclockwise adds one flat (up a P4)."
    ],
    "ro": [
      "Cercul cvintelor",
      "Tonalitățile așezate din cvintă în cvintă; în sens orar se adaugă un diez (+5P), în sens antiorar, un bemol (+4P)."
    ],
    "es": [
      "Círculo de quintas",
      "Tonalidades ordenadas por quintas justas; cada paso añade un sostenido o un bemol."
    ],
    "fr": [
      "Cycle des quintes",
      "Tonalités ordonnées par quintes justes ; chaque pas ajoute un dièse ou un bémol."
    ],
    "de": [
      "Quintenzirkel",
      "Kreisförmige Anordnung der Tonarten in reinen Quinten; jeder Schritt ergänzt ein Kreuz oder Be."
    ],
    "it": [
      "Circolo delle quinte",
      "Disposizione circolare delle 12 tonalità per quinte giuste; ogni passo aggiunge un diesis o un bemolle."
    ],
    "pt-BR": [
      "Círculo das quintas",
      "Tonalidades dispostas por quintas justas; cada passo acrescenta um sustenido ou bemol."
    ]
  },
  {
    "l": "modes",
    "en": [
      "Mode",
      "Scale built by starting the major pattern on another degree (Dorian, Lydian…)."
    ],
    "ro": [
      "Mod",
      "Gamă obținută pornind tiparul majorului de pe altă treaptă (doric, lidic…)."
    ],
    "es": [
      "Modo",
      "Escala construida comenzando el patrón mayor en otro grado (dórico, frigio…)."
    ],
    "fr": [
      "Mode",
      "Gamme obtenue en démarrant la structure majeure sur un autre degré (dorien, lydien…)."
    ],
    "de": [
      "Kirchentonart (Modus)",
      "Tonleiter, die entsteht, wenn das Dur-Muster auf einer anderen Stufe beginnt."
    ],
    "it": [
      "Modo",
      "Scala che si ottiene iniziando lo schema della scala maggiore su un grado differente."
    ],
    "pt-BR": [
      "Modo",
      "Escala construída iniciando o padrão maior a partir de outro grau (dórico, frígio…)."
    ]
  },
  {
    "l": "ch",
    "en": [
      "Triad",
      "Three-note chord stacked in thirds: root, 3rd, 5th."
    ],
    "ro": [
      "Trison",
      "Acord de trei note suprapuse în terțe: fundamentală, terță, cvintă."
    ],
    "es": [
      "Tríada",
      "Acorde de tres notas superpuestas por terceras: fundamental, tercera y quinta."
    ],
    "fr": [
      "Triade (accord parfait)",
      "Accord de trois notes empilées par tierces : fondamentale, tierce, quinte."
    ],
    "de": [
      "Dreiklang",
      "Dreistimmiger Akkord in Terzschichtung: Grundton, Terz, Quinte."
    ],
    "it": [
      "Triade",
      "Accordo a tre voci per terze: fondamentale, terza, quinta."
    ],
    "pt-BR": [
      "Tríade",
      "Acorde de três notas sobrepostas em terças: fundamental, terça e quinta."
    ]
  },
  {
    "l": "ch",
    "en": [
      "Chord inversion",
      "A chord with a note other than the root in the bass."
    ],
    "ro": [
      "Răsturnarea acordului",
      "Acord cu altă notă decât fundamentala în bas."
    ],
    "es": [
      "Inversión de acorde",
      "Acorde con una nota distinta de la fundamental en el bajo."
    ],
    "fr": [
      "Renversement d’accord",
      "Accord dont la note la plus grave n’est pas la fondamentale."
    ],
    "de": [
      "Akkordumkehrung",
      "Ein Akkord, bei dem ein anderer Ton als der Grundton die tiefste Stimme (Bass) bildet."
    ],
    "it": [
      "Rivolto di accordo",
      "Un accordo in cui una voce diversa dalla fondamentale costituisce il basso."
    ],
    "pt-BR": [
      "Inversão de acorde",
      "Acorde com uma nota diferente da fundamental no baixo."
    ]
  },
  {
    "l": "ch7",
    "en": [
      "Seventh chord",
      "Triad plus a 7th: maj7, 7, m7, m7♭5, dim7."
    ],
    "ro": [
      "Acord de septimă",
      "Trison plus septimă: maj7, 7, m7, m7♭5, dim7."
    ],
    "es": [
      "Acorde de séptima",
      "Tríada más una séptima: maj7, 7, m7, m7♭5, dim7."
    ],
    "fr": [
      "Accord de septième",
      "Accord de trois sons enrichi d’une septième : maj7, 7, m7, m7♭5, dim7."
    ],
    "de": [
      "Septakkord",
      "Dreiklang mit hinzugefügter Septime: maj7, 7, m7, m7♭5, dim7."
    ],
    "it": [
      "Accordo di settima",
      "Triade con aggiunta della settima: maj7, 7, m7, m7♭5, dim7."
    ],
    "pt-BR": [
      "Acorde de sétima",
      "Tríade acompanhada de uma sétima: maj7, 7, m7, m7♭5, dim7."
    ]
  },
  {
    "l": "ch7",
    "en": [
      "Slash chord",
      "Chord/bass note, e.g. C/E = C chord with E in the bass."
    ],
    "ro": [
      "Acord cu bas (slash)",
      "Acord/notă în bas, de ex. Do/Mi = Do major cu Mi în bas."
    ],
    "es": [
      "Acorde con barra",
      "Acorde/nota en el bajo, p. ej. C/E = acorde de C con E en el bajo."
    ],
    "fr": [
      "Accord sur basse (slash chord)",
      "Accord/note de basse, par ex. C/E = accord de do avec mi à la basse."
    ],
    "de": [
      "Slash-Akkord (Bruchakkord)",
      "Akkord über Basston, z. B. C/E = C-Dur-Akkord mit E im Bass."
    ],
    "it": [
      "Accordo slash (con basso specificato)",
      "Accordo con basso specifico, ad es. C/E = accordo di Do maggiore con Mi al basso."
    ],
    "pt-BR": [
      "Acorde com barra",
      "Acorde/nota no baixo, por ex. C/E = acorde de C com E no baixo."
    ]
  },
  {
    "l": "ch7",
    "en": [
      "Suspended chord",
      "The 3rd is replaced by a 2nd (sus2) or 4th (sus4)."
    ],
    "ro": [
      "Acord suspendat",
      "Terța e înlocuită cu secunda (sus2) sau cvarta (sus4)."
    ],
    "es": [
      "Acorde suspendido",
      "La tercera se sustituye por una segunda (sus2) o una cuarta (sus4)."
    ],
    "fr": [
      "Accord suspendu",
      "La tierce est remplacée par une seconde (sus2) ou une quarte (sus4)."
    ],
    "de": [
      "Vorhaltsakkord (Sus)",
      "Die Terz wird durch eine Sekunde (sus2) oder Quarte (sus4) ersetzt."
    ],
    "it": [
      "Accordo sospeso (sus)",
      "La terza è sostituita da una seconda (sus2) o da una quarta (sus4)."
    ],
    "pt-BR": [
      "Acorde suspenso",
      "A terça é substituída por uma segunda (sus2) ou quarta (sus4)."
    ]
  },
  {
    "l": "pr",
    "en": [
      "Roman numerals",
      "Chords named by scale degree: I, ii, iii, IV, V, vi, vii°."
    ],
    "ro": [
      "Cifre romane",
      "Acorduri numite după treaptă: I, ii, iii, IV, V, vi, vii°."
    ],
    "es": [
      "Números romanos",
      "Acordes identificados por el grado de la escala: I, ii, iii, IV, V, vi, vii°."
    ],
    "fr": [
      "Chiffres romains",
      "Accords désignés par leur degré dans la gamme : I, ii, iii, IV, V, vi, vii°."
    ],
    "de": [
      "Römische Stufenziffern",
      "Akkordbezeichnung nach Tonleiterstufen: I, ii, iii, IV, V, vi, vii°."
    ],
    "it": [
      "Numeri romani",
      "Notazione degli accordi secondo i gradi della scala: I, ii, iii, IV, V, vi, vii°."
    ],
    "pt-BR": [
      "Numerais romanos",
      "Acordes nomeados pelo grau da escala: I, ii, iii, IV, V, vi, vii°."
    ]
  },
  {
    "l": "pr",
    "en": [
      "12-bar blues",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, usually with 7th chords."
    ],
    "ro": [
      "Blues pe 12 măsuri",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, de obicei cu acorduri de septimă."
    ],
    "es": [
      "Blues de 12 compases",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, habitualmente con acordes de séptima."
    ],
    "fr": [
      "Blues en 12 mesures",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, généralement avec des accords de 7e."
    ],
    "de": [
      "12-Takt-Blues",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, typischerweise mit Dominantseptakkorden gespielt."
    ],
    "it": [
      "Blues a 12 battute",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, tipicamente con accordi di settima di dominante."
    ],
    "pt-BR": [
      "Blues de 12 compassos",
      "I-I-I-I / IV-IV-I-I / V-IV-I-V, geralmente com acordes de sétima."
    ]
  },
  {
    "l": "cad",
    "en": [
      "Cadence",
      "Chord pair that ends a phrase: authentic, plagal, half, deceptive."
    ],
    "ro": [
      "Cadență",
      "Pereche de acorduri care încheie o frază: autentică, plagală, semicadență, întreruptă."
    ],
    "es": [
      "Cadencia",
      "Pareja de acordes que cierra una frase: auténtica, plagal, semicadencia, rota o engañosa."
    ],
    "fr": [
      "Cadence",
      "Enchaînement de deux accords clôturant une phrase : parfaite, plagale, demi-cadence, rompue."
    ],
    "de": [
      "Kadenz",
      "Akkordfolge am Ende einer musikalischen Phrase: ganzschlüssig, plagal, Halbschluss, Trugschluss."
    ],
    "it": [
      "Cadenza",
      "Successione armonica a conclusione di una frase: perfetta (V-I), plagale (IV-I), sospesa (…-V), d'inganno (V-vi)."
    ],
    "pt-BR": [
      "Cadência",
      "Par de acordes que conclui uma frase: autêntica, plagal, meia cadência, de engano."
    ]
  },
  {
    "l": "cad",
    "en": [
      "Voice leading",
      "Moving each voice smoothly, by step or common tone."
    ],
    "ro": [
      "Conducerea vocilor",
      "Fiecare voce se mișcă lin, prin mers treptat sau prin note comune."
    ],
    "es": [
      "Conducción de voces",
      "Movimiento suave de cada voz, por grados conjuntos o manteniendo notas comunes."
    ],
    "fr": [
      "Conduite des voix",
      "Mouvement fluide de chaque voix, par degré conjoint ou note commune."
    ],
    "de": [
      "Stimmführung",
      "Geschmeidige Stimmbewegung: möglichst stufenweise oder mit Liegetönen."
    ],
    "it": [
      "Condotta delle voci",
      "Movimento melodico fluido delle singole parti, preferibilmente per gradi congiunti o note comuni."
    ],
    "pt-BR": [
      "Condução de vozes",
      "Movimento suave de cada voz, por graus conjuntos ou notas comuns mantidas."
    ]
  },
  {
    "l": "nct",
    "en": [
      "Non-chord tone",
      "Melody note outside the chord: passing, neighbour, suspension, appoggiatura."
    ],
    "ro": [
      "Notă străină",
      "Notă a melodiei care nu face parte din acord: de trecere, broderie, întârziere, apogiatură."
    ],
    "es": [
      "Nota extraña a la armonía",
      "Nota melódica que no forma parte del acorde: nota de paso, floreo o bordadura, retardo, apoyatura."
    ],
    "fr": [
      "Note étrangère",
      "Note mélodique extérieure à l’accord : note de passage, broderie, retard, appoggiature."
    ],
    "de": [
      "Akkordfremder Ton",
      "Melodieton außerhalb des aktuellen Akkords: Durchgang, Wechselnote, Vorhalt."
    ],
    "it": [
      "Nota estranea all'accordo",
      "Nota melodica che non fa parte dell'accordo armonico: nota di passaggio, volta, ritardo."
    ],
    "pt-BR": [
      "Nota estranha ao acorde",
      "Nota melódica que não pertence ao acorde: nota de passagem, bordadura, suspensão, apojatura."
    ]
  },
  {
    "l": "secdom",
    "en": [
      "Secondary dominant",
      "V of a chord other than I, e.g. V/V (D7 in C)."
    ],
    "ro": [
      "Dominantă secundară",
      "Dominanta (V) a altui acord decât I, de ex. V/V (Re7 în Do)."
    ],
    "es": [
      "Dominante secundaria",
      "V de un acorde distinto de I, p. ej. V/V (D7 en C)."
    ],
    "fr": [
      "Dominante secondaire",
      "V d’un autre degré que le I, par ex. V/V (ré7 en do)."
    ],
    "de": [
      "Zwischendominante",
      "Dominante zu einer anderen Stufe als der Tonika (I), z. B. V/V (D7 in C-Dur)."
    ],
    "it": [
      "Dominante secondaria",
      "Accordo di dominante che introduce un grado diverso dalla tonica (ad es. V/V)."
    ],
    "pt-BR": [
      "Dominante secundária",
      "V de um acorde diferente de I, por ex. V/V (D7 em C)."
    ]
  },
  {
    "l": "secdom",
    "en": [
      "Modulation",
      "Moving to a new key and establishing it with a cadence."
    ],
    "ro": [
      "Modulație",
      "Trecerea într-o tonalitate nouă, confirmată printr-o cadență."
    ],
    "es": [
      "Modulación",
      "Transición a una nueva tonalidad que se afianza con una cadencia."
    ],
    "fr": [
      "Modulation",
      "Changement de tonalité confirmé par une cadence."
    ],
    "de": [
      "Modulation",
      "Übergang in eine neue Tonart, gefestigt durch eine Kadenz."
    ],
    "it": [
      "Modulazione",
      "Passaggio da una tonalità a un'altra, consolidato da una cadenza."
    ],
    "pt-BR": [
      "Modulação",
      "Transição para uma nova tonalidade confirmada por uma cadência."
    ]
  },
  {
    "l": "form",
    "en": [
      "Motif",
      "Short musical idea that is repeated and varied."
    ],
    "ro": [
      "Motiv",
      "Idee muzicală scurtă, repetată și variată."
    ],
    "es": [
      "Motivo",
      "Idea musical breve que se repite y varía."
    ],
    "fr": [
      "Motif",
      "Courte idée musicale reprise et variée au fil du morceau."
    ],
    "de": [
      "Motiv",
      "Kürzester musikalischer Baustein, der wiederholt und variiert wird."
    ],
    "it": [
      "Motivo",
      "La più piccola cellula musicale significativa, suscettibile di sviluppo e variazione."
    ],
    "pt-BR": [
      "Motivo",
      "Ideia musical curta repetida e variada."
    ]
  },
  {
    "l": "form",
    "en": [
      "Phrase / period",
      "Phrase = musical sentence ending in a cadence; period = question + answer phrases."
    ],
    "ro": [
      "Frază / perioadă",
      "Fraza = propoziție muzicală încheiată cu o cadență; perioada = întrebare + răspuns."
    ],
    "es": [
      "Frase / período",
      "Frase = oración musical que termina en una cadencia; período = dos frases, pregunta y respuesta."
    ],
    "fr": [
      "Phrase / période",
      "Phrase = énoncé musical aboutissant à une cadence ; période = ensemble antécédent et conséquent."
    ],
    "de": [
      "Phrase / Periode",
      "Phrase = musikalischer Gedanke mit Kadenzschluss; Periode = Vordersatz (Frage) + Nachsatz (Antwort)."
    ],
    "it": [
      "Frase / Periodo",
      "Frase = idea musicale conclusa da una cadenza; Periodo = proposta (domanda) + risposta."
    ],
    "pt-BR": [
      "Frase / período",
      "Frase = oração musical terminada em cadência; período = par de frases pergunta e resposta."
    ]
  },
  {
    "l": "form",
    "en": [
      "Binary / ternary / rondo",
      "AB, ABA and ABACA forms."
    ],
    "ro": [
      "Formă bipartită / tripartită / rondo",
      "Formele AB, ABA și ABACA."
    ],
    "es": [
      "Binaria / ternaria / rondó",
      "Estructuras formales AB, ABA y ABACA."
    ],
    "fr": [
      "Forme binaire / ternaire / rondo",
      "Structures AB, ABA et ABACA."
    ],
    "de": [
      "Zweiteilig / Dreiteilig / Rondo",
      "Musikalische Formmodelle: AB, ABA und ABACA."
    ],
    "it": [
      "Forma binaria / ternaria / rondò",
      "Modelli formali classici: AB, ABA e ABACA."
    ],
    "pt-BR": [
      "Forma binária / ternária / rondó",
      "Estruturas AB, ABA e ABACA."
    ]
  },
  {
    "l": "accomp",
    "en": [
      "Alberti bass",
      "Broken chord low–high–middle–high."
    ],
    "ro": [
      "Bas Alberti",
      "Acord desfăcut jos–sus–mijloc–sus."
    ],
    "es": [
      "Bajo Alberti",
      "Acorde arpegiado con el patrón grave–agudo–medio–agudo."
    ],
    "fr": [
      "Basse d’Alberti",
      "Accord arpégé selon la formule basse–aigu–médium–aigu."
    ],
    "de": [
      "Alberti-Bass",
      "Zerlegtes Begleitmuster: tief–hoch–mittel–hoch."
    ],
    "it": [
      "Basso albertino",
      "Schema di accompagnamento arpeggiato: basso–acuto–medio–acuto."
    ],
    "pt-BR": [
      "Baixo de Alberti",
      "Arpejo no padrão grave–agudo–médio–agudo."
    ]
  },
  {
    "l": "accomp",
    "en": [
      "Lead sheet",
      "Melody plus chord symbols; you improvise the accompaniment."
    ],
    "ro": [
      "Lead sheet",
      "Melodie plus simboluri de acorduri; acompaniamentul îl improvizezi."
    ],
    "es": [
      "Lead sheet",
      "Melodía con cifrado armónico; el intérprete improvisa el acompañamiento."
    ],
    "fr": [
      "Lead sheet",
      "Partition résumée avec mélodie et chiffrage d’accords ; l’accompagnement est improvisé."
    ],
    "de": [
      "Lead Sheet",
      "Notierte Melodie mit Akkordsymbolen; die Begleitung wird frei improvisiert."
    ],
    "it": [
      "Lead sheet",
      "Spartito sintetico con melodia notata e sigle degli accordi."
    ],
    "pt-BR": [
      "Lead sheet",
      "Melodia acompanhada de cifras de acordes; o acompanhamento é improvisado."
    ]
  }
];

/** Translated cheat-sheet rows per language and lesson, index-aligned with LSUM. English and Romanian come from LSUM itself. */
export const LSUM_I18N: LearnSummaryTranslations = {
  "es": {
    "keys": [
      [
        "Octava",
        "12 semitonos; el patrón de 2 + 3 teclas negras se repite"
      ],
      [
        "Do / C",
        "a la izquierda de las 2 teclas negras; do central = C4"
      ],
      [
        "Semitonos naturales",
        "Mi–Fa (E–F) y Si–Do (B–C)"
      ],
      [
        "Tono",
        "2 semitonos (salta una tecla)"
      ]
    ],
    "how": [
      [
        "A diario",
        "10–20 min superan una sola sesión larga"
      ],
      [
        "Espaciado",
        "repasar tras 3, 7, 16 y 35 días"
      ],
      [
        "Intercalar",
        "mezclar lectura, oído y teoría"
      ],
      [
        "Evocar",
        "ponte a prueba y luego comprueba"
      ]
    ],
    "notation": [
      [
        "Líneas en clave de sol",
        "Mi Sol Si Re Fa (E G B D F)"
      ],
      [
        "Espacios en clave de sol",
        "Fa La Do Mi (F A C E)"
      ],
      [
        "Líneas en clave de fa",
        "Sol Si Re Fa La (G B D F A)"
      ],
      [
        "Espacios en clave de fa",
        "La Do Mi Sol (A C E G)"
      ],
      [
        "Alteraciones",
        "♯ +1 · ♭ −1 · ♮ anula; duran hasta la barra de compás"
      ]
    ],
    "symbols": [
      [
        "Repeticiones",
        "𝄆 … 𝄇 · 1.ª y 2.ª casilla"
      ],
      [
        "D.C. / D.S.",
        "desde el principio / desde 𝄋"
      ],
      [
        "Fine · Coda",
        "terminar aquí · saltar a 𝄌"
      ],
      [
        "Articulación",
        "staccato · tenuto > acento · 𝄐 calderón"
      ],
      [
        "Ligadura de prolongación vs expresión",
        "misma altura = suma duraciones · distinta = ligado continuo"
      ],
      [
        "Dedos",
        "1 pulgar … 5 meñique"
      ],
      [
        "Pedal",
        "Ped. … ✱"
      ]
    ],
    "dyn": [
      [
        "Suave → fuerte",
        "pp p mp mf f ff"
      ],
      [
        "Gradual",
        "cresc. < · dim./decresc. >"
      ],
      [
        "Súbito",
        "sfz · fp · subito"
      ]
    ],
    "rh": [
      [
        "Valores (4/4)",
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼"
      ],
      [
        "Puntillo",
        "añade la mitad de su valor"
      ],
      [
        "Indicación de compás",
        "arriba = pulsos por compás · abajo = figura del pulso"
      ],
      [
        "Pulsos fuertes",
        "4/4: 1 (3) · 3/4: 1 · 6/8: 1 y 4"
      ]
    ],
    "rh2": [
      [
        "Silencios",
        "mismos valores que las notas"
      ],
      [
        "Tresillo",
        "3 figuras en el tiempo de 2"
      ],
      [
        "Compuesto",
        "6/8, 9/8, 12/8 — pulso = ♩ con puntillo"
      ],
      [
        "Síncopa",
        "acento fuera del pulso"
      ],
      [
        "Tempo",
        "Largo < Adagio < Andante < Moderato < Allegro < Presto"
      ],
      [
        "Cambios",
        "rit./rall. más lento · accel. más rápido · a tempo"
      ]
    ],
    "iv": [
      [
        "Semitonos",
        "2.ªm 1 · 2.ªM 2 · 3.ªm 3 · 3.ªM 4 · 4.ªJ 5 · TT 6"
      ],
      [
        "",
        "5.ªJ 7 · 6.ªm 8 · 6.ªM 9 · 7.ªm 10 · 7.ªM 11 · 8.ªJ 12"
      ],
      [
        "Conteo",
        "cuenta los nombres de notas incluyendo ambos extremos"
      ]
    ],
    "iv2": [
      [
        "Cualidades",
        "dism. < menor < MAYOR · dism. < JUSTA < aum."
      ],
      [
        "Inversión",
        "los números suman 9 · M↔m · aum.↔dism. · J se mantiene J"
      ],
      [
        "Compuestos",
        "9.ª = 2.ª + octava · 10.ª = 3.ª + octava"
      ],
      [
        "Enarmonía",
        "mismas teclas, distinta escritura"
      ]
    ],
    "sc": [
      [
        "Mayor",
        "T T S T T T S"
      ],
      [
        "Menor natural",
        "T S T T S T T"
      ],
      [
        "Pentatónica",
        "escala mayor sin los grados 4 y 7"
      ],
      [
        "Relativa",
        "tónica menor = 6.º grado de la mayor"
      ]
    ],
    "minor": [
      [
        "Natural",
        "1 2 ♭3 4 5 ♭6 ♭7"
      ],
      [
        "Armónica",
        "1 2 ♭3 4 5 ♭6 7"
      ],
      [
        "Melódica ↑",
        "1 2 ♭3 4 5 6 7 (↓ = natural)"
      ],
      [
        "Grados",
        "tónica · supertónica · mediante · subdominante · dominante · submediante · sensible"
      ],
      [
        "Sostenidos",
        "Fa Do Sol Re La Mi Si (F C G D A E B)"
      ],
      [
        "Bemoles",
        "Si Mi La Re Sol Do Fa (B E A D G C F)"
      ]
    ],
    "cof": [
      [
        "Horario",
        "+1 ♯ a cada paso (quinta arriba)"
      ],
      [
        "Antihorario",
        "+1 ♭ a cada paso (cuarta arriba)"
      ],
      [
        "Tonalidades con sostenidos",
        "Sol Re La Mi Si Fa♯ Do♯ (G D A E B F♯ C♯)"
      ],
      [
        "Tonalidades con bemoles",
        "Fa Si♭ Mi♭ La♭ Re♭ Sol♭ Do♭ (F B♭ E♭ A♭ D♭ G♭ C♭)"
      ],
      [
        "Orden de ♯ / ♭",
        "♯: Fa Do Sol Re La Mi Si · ♭: Si Mi La Re Sol Do Fa"
      ],
      [
        "Truco",
        "último ♯ + semitono = tónica · penúltimo ♭ = tónica"
      ]
    ],
    "modes": [
      [
        "Jónico",
        "mayor"
      ],
      [
        "Dórico",
        "menor, ♮6"
      ],
      [
        "Frigio",
        "menor, ♭2"
      ],
      [
        "Lidio",
        "mayor, ♯4"
      ],
      [
        "Mixolidio",
        "mayor, ♭7"
      ],
      [
        "Eólico · Locrio",
        "menor natural · ♭2 ♭5"
      ]
    ],
    "ch": [
      [
        "Mayor",
        "1 3 5 (3.ªM + 3.ªm)"
      ],
      [
        "Menor",
        "1 ♭3 5 (3.ªm + 3.ªM)"
      ],
      [
        "Disminuido",
        "1 ♭3 ♭5"
      ],
      [
        "Aumentado",
        "1 3 ♯5"
      ],
      [
        "Inversiones",
        "fundamental · 1.ª (3.ª en el bajo) · 2.ª (5.ª en el bajo)"
      ]
    ],
    "ch7": [
      [
        "maj7",
        "1 3 5 7"
      ],
      [
        "7",
        "1 3 5 ♭7 (de dominante)"
      ],
      [
        "m7",
        "1 ♭3 5 ♭7"
      ],
      [
        "m7♭5 ø",
        "1 ♭3 ♭5 ♭7"
      ],
      [
        "dim7 °7",
        "1 ♭3 ♭5 𝄫7"
      ],
      [
        "sus2 · sus4",
        "1 2 5 · 1 4 5"
      ],
      [
        "6 · add9",
        "1 3 5 6 · 1 3 5 9"
      ],
      [
        "Acorde con barra",
        "C/E = acorde de C, E en el bajo"
      ]
    ],
    "pr": [
      [
        "Tonalidad mayor",
        "I ii iii IV V vi vii°"
      ],
      [
        "Habituales",
        "I–V–vi–IV · ii–V–I · I–vi–IV–V"
      ],
      [
        "Blues de 12 compases",
        "I I I I | IV IV I I | V IV I V"
      ]
    ],
    "cad": [
      [
        "Auténtica",
        "V → I"
      ],
      [
        "Plagal",
        "IV → I"
      ],
      [
        "Semicadencia",
        "… → V"
      ],
      [
        "Rota / engañosa",
        "V → vi"
      ]
    ],
    "minorh": [
      [
        "Tonalidad menor",
        "i ii° III iv V VI vii°"
      ],
      [
        "¿Por qué V?",
        "la menor armónica sube el 7.º grado → V mayor"
      ],
      [
        "Habituales",
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V"
      ]
    ],
    "nct": [
      [
        "Nota de paso",
        "grado a grado, misma dirección"
      ],
      [
        "Floreo / bordadura",
        "sale por grado, vuelve por grado"
      ],
      [
        "Retardo",
        "nota ligada que resuelve descendiendo"
      ],
      [
        "Apoyatura",
        "salto, acentuada, resuelve por grado"
      ]
    ],
    "secdom": [
      [
        "V/x",
        "acorde mayor (7) una quinta por encima de x"
      ],
      [
        "En C (Do)",
        "V/ii A7 · V/iii B7 · V/IV C7 · V/V D7 · V/vi E7"
      ],
      [
        "Modulación",
        "acorde pivote → nuevo V–I"
      ],
      [
        "Conducción de voces",
        "mantén notas comunes · muévete por grados · sin 5.ª ni 8.ª paralelas"
      ]
    ],
    "form": [
      [
        "Motivo → frase",
        "2–4 notas → ~4 compases"
      ],
      [
        "Período",
        "antecedente (semicadencia) + consecuente (cadencia perfecta)"
      ],
      [
        "Formas",
        "AB binaria · ABA ternaria · ABACA rondó"
      ]
    ],
    "accomp": [
      [
        "En bloque",
        "el acorde completo a la vez en el pulso"
      ],
      [
        "Alberti",
        "1-5-3-5"
      ],
      [
        "Vals",
        "bajo – acorde – acorde (3/4)"
      ],
      [
        "Balada",
        "1-5-8-10 arpegiado"
      ],
      [
        "Lead sheet",
        "MD melodía · MI a partir del cifrado de acordes"
      ]
    ]
  },
  "fr": {
    "keys": [
      [
        "Octave",
        "12 demi-tons ; le motif de 2 + 3 touches noires se répète"
      ],
      [
        "Do / C",
        "à gauche des 2 touches noires ; do central = C4"
      ],
      [
        "Demi-tons naturels",
        "Mi–Fa (E–F) et Si–Do (B–C)"
      ],
      [
        "Ton",
        "2 demi-tons (on saute une touche)"
      ]
    ],
    "how": [
      [
        "Chaque jour",
        "10–20 min valent mieux qu’une longue séance"
      ],
      [
        "Espacement",
        "réviser après 3, 7, 16 et 35 jours"
      ],
      [
        "Entrelacer",
        "alterner lecture, oreille et théorie"
      ],
      [
        "Récupération",
        "se tester soi-même, puis vérifier"
      ]
    ],
    "notation": [
      [
        "Lignes en clé de sol",
        "Mi Sol Si Ré Fa (E G B D F)"
      ],
      [
        "Interlignes en clé de sol",
        "Fa La Do Mi (F A C E)"
      ],
      [
        "Lignes en clé de fa",
        "Sol Si Ré Fa La (G B D F A)"
      ],
      [
        "Interlignes en clé de fa",
        "La Do Mi Sol (A C E G)"
      ],
      [
        "Altérations",
        "♯ +1 · ♭ −1 · ♮ annule ; effet jusqu’à la barre de mesure"
      ]
    ],
    "symbols": [
      [
        "Reprises",
        "𝄆 … 𝄇 · 1re / 2e fois"
      ],
      [
        "D.C. / D.S.",
        "depuis le début / depuis 𝄋"
      ],
      [
        "Fine · Coda",
        "s’arrêter ici · sauter à 𝄌"
      ],
      [
        "Articulation",
        "staccato · tenuto > accent · 𝄐 point d’orgue"
      ],
      [
        "Liaison de prolongation vs d’expression",
        "même note = additionne les durées · notes différentes = lié"
      ],
      [
        "Doigtés",
        "1 pouce … 5 auriculaire"
      ],
      [
        "Pédale",
        "Ped. … ✱"
      ]
    ],
    "dyn": [
      [
        "Doux → fort",
        "pp p mp mf f ff"
      ],
      [
        "Progressif",
        "cresc. < · dim./decresc. >"
      ],
      [
        "Soudain",
        "sfz · fp · subito"
      ]
    ],
    "rh": [
      [
        "Valeurs (4/4)",
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼"
      ],
      [
        "Point",
        "ajoute la moitié de la valeur"
      ],
      [
        "Chiffrage de mesure",
        "haut = temps par mesure · bas = unité de temps"
      ],
      [
        "Temps forts",
        "4/4 : 1 (3) · 3/4 : 1 · 6/8 : 1 et 4"
      ]
    ],
    "rh2": [
      [
        "Silences",
        "mêmes durées que les notes"
      ],
      [
        "Triolet",
        "3 notes dans le temps de 2"
      ],
      [
        "Composée",
        "6/8, 9/8, 12/8 — pulsation = ♩ pointée"
      ],
      [
        "Syncope",
        "accent sur un temps faible ou à contretemps"
      ],
      [
        "Tempo",
        "Largo < Adagio < Andante < Moderato < Allegro < Presto"
      ],
      [
        "Changements",
        "rit./rall. plus lent · accel. plus rapide · a tempo"
      ]
    ],
    "iv": [
      [
        "Demi-tons",
        "2nde m 1 · 2nde M 2 · 3ce m 3 · 3ce M 4 · 4te J 5 · TT 6"
      ],
      [
        "",
        "5te J 7 · 6te m 8 · 6te M 9 · 7e m 10 · 7e M 11 · 8ve J 12"
      ],
      [
        "Comptage",
        "compter les noms de notes en incluant les deux extrémités"
      ]
    ],
    "iv2": [
      [
        "Qualités",
        "dim. < mineur < MAJEUR · dim. < JUSTE < augm."
      ],
      [
        "Renversement",
        "la somme des chiffres fait 9 · M↔m · augm.↔dim. · J reste J"
      ],
      [
        "Redoublés",
        "9e = 2nde + octave · 10e = 3ce + octave"
      ],
      [
        "Enharmonie",
        "mêmes touches, écritures différentes"
      ]
    ],
    "sc": [
      [
        "Majeure",
        "T T S T T T S"
      ],
      [
        "Mineure naturelle",
        "T S T T S T T"
      ],
      [
        "Pentatonique",
        "gamme majeure privée des degrés 4 et 7"
      ],
      [
        "Relative",
        "tonique mineure = 6e degré de la gamme majeure"
      ]
    ],
    "minor": [
      [
        "Naturelle",
        "1 2 ♭3 4 5 ♭6 ♭7"
      ],
      [
        "Harmonique",
        "1 2 ♭3 4 5 ♭6 7"
      ],
      [
        "Mélodique ↑",
        "1 2 ♭3 4 5 6 7 (↓ = naturelle)"
      ],
      [
        "Degrés",
        "tonique · sus-tonique · médiante · sous-dominante · dominante · sus-dominante · sensible"
      ],
      [
        "Dièses",
        "Fa Do Sol Ré La Mi Si (F C G D A E B)"
      ],
      [
        "Bémols",
        "Si Mi La Ré Sol Do Fa (B E A D G C F)"
      ]
    ],
    "cof": [
      [
        "Sens horaire",
        "+1 ♯ à chaque pas (quinte vers le haut)"
      ],
      [
        "Sens antihoraire",
        "+1 ♭ à chaque pas (quarte vers le haut)"
      ],
      [
        "Tonalités avec dièses",
        "Sol Ré La Mi Si Fa♯ Do♯ (G D A E B F♯ C♯)"
      ],
      [
        "Tonalités avec bémols",
        "Fa Si♭ Mi♭ La♭ Ré♭ Sol♭ Do♭ (F B♭ E♭ A♭ D♭ G♭ C♭)"
      ],
      [
        "Ordre des ♯ / ♭",
        "♯ : Fa Do Sol Ré La Mi Si · ♭ : Si Mi La Ré Sol Do Fa"
      ],
      [
        "Astuce",
        "dernier ♯ + demi-ton = tonique · avant-dernier ♭ = tonique"
      ]
    ],
    "modes": [
      [
        "Ionien",
        "majeur"
      ],
      [
        "Dorien",
        "mineur, ♮6"
      ],
      [
        "Phrygien",
        "mineur, ♭2"
      ],
      [
        "Lydien",
        "majeur, ♯4"
      ],
      [
        "Mixolydien",
        "majeur, ♭7"
      ],
      [
        "Éolien · Locrien",
        "mineur naturel · ♭2 ♭5"
      ]
    ],
    "ch": [
      [
        "Majeur",
        "1 3 5 (3ce M + 3ce m)"
      ],
      [
        "Mineur",
        "1 ♭3 5 (3ce m + 3ce M)"
      ],
      [
        "Diminué",
        "1 ♭3 ♭5"
      ],
      [
        "Augmenté",
        "1 3 ♯5"
      ],
      [
        "Renversements",
        "état fondamental · 1er (3ce à la basse) · 2e (5te à la basse)"
      ]
    ],
    "ch7": [
      [
        "maj7",
        "1 3 5 7"
      ],
      [
        "7",
        "1 3 5 ♭7 (de dominante)"
      ],
      [
        "m7",
        "1 ♭3 5 ♭7"
      ],
      [
        "m7♭5 ø",
        "1 ♭3 ♭5 ♭7"
      ],
      [
        "dim7 °7",
        "1 ♭3 ♭5 𝄫7"
      ],
      [
        "sus2 · sus4",
        "1 2 5 · 1 4 5"
      ],
      [
        "6 · add9",
        "1 3 5 6 · 1 3 5 9"
      ],
      [
        "Accord sur basse",
        "C/E = accord de do, basse mi"
      ]
    ],
    "pr": [
      [
        "Tonalité majeure",
        "I ii iii IV V vi vii°"
      ],
      [
        "Courantes",
        "I–V–vi–IV · ii–V–I · I–vi–IV–V"
      ],
      [
        "Blues en 12 mesures",
        "I I I I | IV IV I I | V IV I V"
      ]
    ],
    "cad": [
      [
        "Parfaite",
        "V → I"
      ],
      [
        "Plagale",
        "IV → I"
      ],
      [
        "Demi-cadence",
        "… → V"
      ],
      [
        "Rompue",
        "V → vi"
      ]
    ],
    "minorh": [
      [
        "Tonalité mineure",
        "i ii° III iv V VI vii°"
      ],
      [
        "Pourquoi V ?",
        "le mineur harmonique hausse le degré 7 → V majeur"
      ],
      [
        "Courantes",
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V"
      ]
    ],
    "nct": [
      [
        "Note de passage",
        "conjoint, même direction"
      ],
      [
        "Broderie",
        "écart d’un degré, retour sur la note"
      ],
      [
        "Retard",
        "tenue sur l’accord, résout en descendant"
      ],
      [
        "Appoggiature",
        "saut, accentuée, résout conjointement"
      ]
    ],
    "secdom": [
      [
        "V/x",
        "accord majeur (7) situé une quinte au-dessus de x"
      ],
      [
        "En do",
        "V/ii La7 · V/iii Si7 · V/IV Do7 · V/V Ré7 · V/vi Mi7"
      ],
      [
        "Modulation",
        "accord pivot → nouveau V–I"
      ],
      [
        "Conduite des voix",
        "garder les notes communes · mouvement conjoint · pas de 5tes/8ves parallèles"
      ]
    ],
    "form": [
      [
        "Motif → phrase",
        "2–4 notes → ~4 mesures"
      ],
      [
        "Période",
        "antécédent (demi-cadence) + conséquent (cadence parfaite)"
      ],
      [
        "Formes",
        "AB binaire · ABA ternaire · ABACA rondo"
      ]
    ],
    "accomp": [
      [
        "Plaqué",
        "accord entier sur le temps"
      ],
      [
        "Alberti",
        "1-5-3-5"
      ],
      [
        "Valse",
        "basse – accord – accord (3/4)"
      ],
      [
        "Ballade",
        "1-5-8-10 arpégé"
      ],
      [
        "Lead sheet",
        "MD mélodie · MG selon les chiffrages d’accords"
      ]
    ]
  },
  "de": {
    "keys": [
      [
        "Oktave",
        "12 Halbtöne; Muster aus 2 + 3 schwarzen Tasten wiederholt sich"
      ],
      [
        "C / Do",
        "Links neben den 2 schwarzen Tasten; mittleres C = C4"
      ],
      [
        "Natürliche Halbtöne",
        "E–F und H–C (im Englischen B–C)"
      ],
      [
        "Ganzton",
        "2 Halbtöne (eine Taste überspringen)"
      ]
    ],
    "how": [
      [
        "Täglich",
        "10–20 Min. sind wirksamer als eine lange Einheit"
      ],
      [
        "Verteilte Wiederholung",
        "Wiederholen nach 3, 7, 16, 35 Tagen"
      ],
      [
        "Verschränken",
        "Notenlesen, Gehörbildung und Theorie abwechseln"
      ],
      [
        "Aktiver Abruf",
        "Erst selbst testen, dann die Lösung prüfen"
      ]
    ],
    "notation": [
      [
        "Linien im Violinschlüssel",
        "E G H D F (international: E G B D F)"
      ],
      [
        "Zwischenräume im Violinschlüssel",
        "F A C E"
      ],
      [
        "Linien im Bassschlüssel",
        "G H D F A (international: G B D F A)"
      ],
      [
        "Zwischenräume im Bassschlüssel",
        "A C E G"
      ],
      [
        "Versetzungszeichen",
        "♯ +1 · ♭ −1 · ♮ Auflösung; gelten bis zum Taktstrich"
      ]
    ],
    "symbols": [
      [
        "Wiederholungen",
        "𝄆 … 𝄇 · 1./2. Klammer (Volta)"
      ],
      [
        "D.C. / D.S.",
        "von Beginn an / ab dem Zeichen 𝄋"
      ],
      [
        "Fine · Coda",
        "hier aufhören · zum Coda-Zeichen 𝄌 springen"
      ],
      [
        "Artikulation",
        "Staccato · Tenuto > Akzent · 𝄐 Fermate"
      ],
      [
        "Haltebogen vs. Bindebogen",
        "gleiche Tonhöhe = Werte addieren · verschieden = legato"
      ],
      [
        "Fingersatz",
        "1 Daumen … 5 kleiner Finger"
      ],
      [
        "Pedal",
        "Ped. … ✱"
      ]
    ],
    "dyn": [
      [
        "Leise → laut",
        "pp p mp mf f ff"
      ],
      [
        "Allmählich",
        "cresc. < · dim./decresc. >"
      ],
      [
        "Plötzlich",
        "sfz · fp · subito"
      ]
    ],
    "rh": [
      [
        "Notenwerte (4/4)",
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼"
      ],
      [
        "Punkt",
        "verlängert um die Hälfte des Wertes"
      ],
      [
        "Taktart",
        "obere Zahl = Schläge · untere Zahl = Grundschlag"
      ],
      [
        "Betonte Zählzeiten",
        "4/4: 1 (3) · 3/4: 1 · 6/8: 1 und 4"
      ]
    ],
    "rh2": [
      [
        "Pausen",
        "entsprechen den Notenwerten"
      ],
      [
        "Triole",
        "3 Noten in der Zeit von 2"
      ],
      [
        "Zusammengesetzt",
        "6/8, 9/8, 12/8 — Grundschlag = punktierte ♩"
      ],
      [
        "Synkope",
        "Betonung gegen das Metrum (Offbeat)"
      ],
      [
        "Tempo",
        "Largo < Adagio < Andante < Moderato < Allegro < Presto"
      ],
      [
        "Tempoänderung",
        "rit./rall. langsamer · accel. schneller · a tempo"
      ]
    ],
    "iv": [
      [
        "Halbtöne",
        "k2 1 · g2 2 · k3 3 · g3 4 · r4 5 · TT 6"
      ],
      [
        "",
        "r5 7 · k6 8 · g6 9 · k7 10 · g7 11 · r8 12"
      ],
      [
        "Zählen",
        "Notennamen zählen, beide Endtöne eingeschlossen"
      ]
    ],
    "iv2": [
      [
        "Qualitäten",
        "verm < klein < GROSS · verm < REIN < überm"
      ],
      [
        "Umkehrung",
        "Ziffernsumme 9 · g↔k · überm↔verm · r bleibt r"
      ],
      [
        "Zusammengesetzt",
        "None = Sekunde + Oktave · Dezime = Terz + Oktave"
      ],
      [
        "Enharmonisch",
        "gleiche Tasten, verschiedene Notenschreibweise"
      ]
    ],
    "sc": [
      [
        "Dur",
        "GT GT HT GT GT GT HT"
      ],
      [
        "Natürliches Moll",
        "GT HT GT GT HT GT GT"
      ],
      [
        "Pentatonik",
        "Dur-Tonleiter ohne 4. und 7. Stufe"
      ],
      [
        "Parallele",
        "Moll-Grundton = 6. Stufe der Dur-Tonleiter"
      ]
    ],
    "minor": [
      [
        "Natürlich",
        "1 2 ♭3 4 5 ♭6 ♭7"
      ],
      [
        "Harmonisch",
        "1 2 ♭3 4 5 ♭6 7"
      ],
      [
        "Melodisch ↑",
        "1 2 ♭3 4 5 6 7 (↓ = natürlich)"
      ],
      [
        "Stufen",
        "Tonika · Supertonika · Mediante · Subdominante · Dominante · Submediante · Leitton"
      ],
      [
        "Kreuze (♯)",
        "Fis Cis Gis Dis Ais Eis His"
      ],
      [
        "Be (♭)",
        "B Es As Des Ges Ces Fes"
      ]
    ],
    "cof": [
      [
        "Im Uhrzeigersinn",
        "+1 ♯ pro Schritt (reine Quinte aufwärts)"
      ],
      [
        "Gegen Uhrzeigersinn",
        "+1 ♭ pro Schritt (reine Quarte aufwärts)"
      ],
      [
        "Kreuz-Tonarten",
        "G D A E H Fis Cis"
      ],
      [
        "Be-Tonarten",
        "F B Es As Des Ges Ces"
      ],
      [
        "Reihenfolge ♯ / ♭",
        "♯: F C G D A E H · ♭: B E A D G C F"
      ],
      [
        "Merkregel",
        "letztes ♯ + Halbton = Dur-Grundton · vorletztes ♭ = Dur-Grundton"
      ]
    ],
    "modes": [
      [
        "Ionisch",
        "Dur"
      ],
      [
        "Dorisch",
        "Moll, ♮6 (große Sexte)"
      ],
      [
        "Phrygisch",
        "Moll, ♭2 (kleine Sekunde)"
      ],
      [
        "Lydisch",
        "Dur, ♯4 (übermäßige Quarte)"
      ],
      [
        "Mixolydisch",
        "Dur, ♭7 (kleine Septime)"
      ],
      [
        "Äolisch · Lokrisch",
        "Natürliches Moll · ♭2 ♭5"
      ]
    ],
    "ch": [
      [
        "Dur",
        "1 3 5 (g3 + k3)"
      ],
      [
        "Moll",
        "1 ♭3 5 (k3 + g3)"
      ],
      [
        "Vermindert",
        "1 ♭3 ♭5"
      ],
      [
        "Übermäßig",
        "1 3 ♯5"
      ],
      [
        "Umkehrungen",
        "Grundstellung · 1. (Terz im Bass) · 2. (Quinte im Bass)"
      ]
    ],
    "ch7": [
      [
        "maj7",
        "1 3 5 7"
      ],
      [
        "7",
        "1 3 5 ♭7 (Dominante)"
      ],
      [
        "m7",
        "1 ♭3 5 ♭7"
      ],
      [
        "m7♭5 ø",
        "1 ♭3 ♭5 ♭7 (halbvermindert)"
      ],
      [
        "dim7 °7",
        "1 ♭3 ♭5 𝄫7 (ganzvermindert)"
      ],
      [
        "sus2 · sus4",
        "1 2 5 · 1 4 5"
      ],
      [
        "6 · add9",
        "1 3 5 6 · 1 3 5 9"
      ],
      [
        "Slash",
        "C/E = C-Dur-Akkord, E im Bass"
      ]
    ],
    "pr": [
      [
        "Dur-Tonart",
        "I ii iii IV V vi vii°"
      ],
      [
        "Typisch",
        "I–V–vi–IV · ii–V–I · I–vi–IV–V"
      ],
      [
        "12-Takt-Blues",
        "I I I I | IV IV I I | V IV I V"
      ]
    ],
    "cad": [
      [
        "Ganzschluss",
        "V → I (authentische Kadenz)"
      ],
      [
        "Plagalschluss",
        "IV → I"
      ],
      [
        "Halbschluss",
        "… → V"
      ],
      [
        "Trugschluss",
        "V → vi"
      ]
    ],
    "minorh": [
      [
        "Moll-Tonart",
        "i ii° III iv V VI vii°"
      ],
      [
        "Warum Dur-V?",
        "harmonisches Moll erhöht 7 → Dur-Dominante V"
      ],
      [
        "Typisch",
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V"
      ]
    ],
    "nct": [
      [
        "Durchgangston",
        "stufenweise in gleicher Richtung"
      ],
      [
        "Wechselnote",
        "Schritt weg, Schritt zurück"
      ],
      [
        "Vorhalt",
        "gehalten, löst sich stufenweise abwärts auf"
      ],
      [
        "Appoggiatura",
        "Sprung auf betonte Dissonanz, stufenweise Auflösung"
      ]
    ],
    "secdom": [
      [
        "V/x",
        "Dur-(Sept-)Akkord eine Quinte über x"
      ],
      [
        "In C-Dur",
        "V/ii A7 · V/iii H7 · V/IV C7 · V/V D7 · V/vi E7"
      ],
      [
        "Modulation",
        "Pivotakkord → neue Kadenz V–I"
      ],
      [
        "Stimmführung",
        "Liegetöne halten · stufenweise führen · keine Parallelen (5/8)"
      ]
    ],
    "form": [
      [
        "Motiv → Phrase",
        "2–4 Noten → ca. 4 Takte"
      ],
      [
        "Periode",
        "Vordersatz (Halbschluss) + Nachsatz (Ganzschluss)"
      ],
      [
        "Formen",
        "AB zweiteilig · ABA dreiteilig · ABACA Rondo"
      ]
    ],
    "accomp": [
      [
        "Blockakkorde",
        "voller Akkord auf den Schlag"
      ],
      [
        "Alberti-Bass",
        "1-5-3-5 Begleitmuster"
      ],
      [
        "Walzer",
        "Bass – Akkord – Akkord (3/4)"
      ],
      [
        "Ballade",
        "1-5-8-10 gebrochen"
      ],
      [
        "Lead Sheet",
        "RH Melodie · LH Akkordsymbole umsetzen"
      ]
    ]
  },
  "it": {
    "keys": [
      [
        "Ottava",
        "12 semitoni; lo schema di 2 + 3 tasti neri si ripete"
      ],
      [
        "C / Do",
        "a sinistra dei 2 tasti neri; do centrale = C4"
      ],
      [
        "Semitoni naturali",
        "E–F e B–C (Mi–Fa e Si–Do)"
      ],
      [
        "Tono",
        "2 semitoni (salta un tasto)"
      ]
    ],
    "how": [
      [
        "Quotidianamente",
        "10–20 min al giorno sono più efficaci di una maratona settimanale"
      ],
      [
        "Ripetizione spaziata",
        "Ripassa dopo 3, 7, 16, 35 giorni"
      ],
      [
        "Variare",
        "Alterna lettura, orecchio e teoria nella stessa sessione"
      ],
      [
        "Richiamo attivo",
        "Mettiti alla prova prima di controllare la soluzione"
      ]
    ],
    "notation": [
      [
        "Linee in chiave di violino",
        "E G B D F (Mi Sol Si Re Fa)"
      ],
      [
        "Spazi in chiave di violino",
        "F A C E (Fa La Do Mi)"
      ],
      [
        "Linee in chiave di basso",
        "G B D F A (Sol Si Re Fa La)"
      ],
      [
        "Spazi in chiave di basso",
        "A C E G (La Do Mi Sol)"
      ],
      [
        "Alterazioni",
        "♯ +1 · ♭ −1 · ♮ annulla; valgono fino alla stanghetta"
      ]
    ],
    "symbols": [
      [
        "Ritornelli",
        "𝄆 … 𝄇 · 1ª/2ª volta"
      ],
      [
        "D.C. / D.S.",
        "da capo / dal segno 𝄋"
      ],
      [
        "Fine · Coda",
        "termine qui · salta al segno di Coda 𝄌"
      ],
      [
        "Articolazione",
        "staccato · tenuto > accento · 𝄐 corona"
      ],
      [
        "Legatura di valore vs di portamento",
        "stessa altezza = somma valori · altezze diverse = legato"
      ],
      [
        "Diteggiatura",
        "1 pollice … 5 mignolo"
      ],
      [
        "Pedale",
        "Ped. … ✱"
      ]
    ],
    "dyn": [
      [
        "Piano → forte",
        "pp p mp mf f ff"
      ],
      [
        "Graduale",
        "cresc. < · dim./decresc. >"
      ],
      [
        "Improvviso",
        "sfz · fp · subito"
      ]
    ],
    "rh": [
      [
        "Valori (4/4)",
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼"
      ],
      [
        "Punto",
        "allunga del 50% il valore della nota"
      ],
      [
        "Metro",
        "numero superiore = battiti · numero inferiore = valore del battito"
      ],
      [
        "Accenti metrici",
        "4/4: 1 (3) · 3/4: 1 · 6/8: 1 e 4"
      ]
    ],
    "rh2": [
      [
        "Pause",
        "corrispondono esattamente ai valori delle note"
      ],
      [
        "Terzina",
        "3 note nel tempo normalmente occupato da 2"
      ],
      [
        "Tempi composti",
        "6/8, 9/8, 12/8 — pulsazione = semiminima col punto"
      ],
      [
        "Sincope",
        "accento spostato sul levare contro il metro"
      ],
      [
        "Tempo",
        "Largo < Adagio < Andante < Moderato < Allegro < Presto"
      ],
      [
        "Variazioni di tempo",
        "rit./rall. più lento · accel. più veloce · a tempo"
      ]
    ],
    "iv": [
      [
        "Semitoni",
        "2m 1 · 2M 2 · 3m 3 · 3M 4 · 4G 5 · TT 6"
      ],
      [
        "",
        "5G 7 · 6m 8 · 6M 9 · 7m 10 · 7M 11 · 8G 12"
      ],
      [
        "Conteggio",
        "conta tutti i gradi includendo entrambe le note estreme"
      ]
    ],
    "iv2": [
      [
        "Specie",
        "dim < min < MAGG · dim < GIUSTO < aum"
      ],
      [
        "Rivolto",
        "somma delle cifre 9 · M↔m · aum↔dim · giusto resta giusto"
      ],
      [
        "Composti",
        "nona = seconda + ottava · decima = terza + ottava"
      ],
      [
        "Enarmonia",
        "stesso tasto fisico, diversa scrittura sul pentagramma"
      ]
    ],
    "sc": [
      [
        "Maggiore",
        "T T S T T T S"
      ],
      [
        "Minore naturale",
        "T S T T S T T"
      ],
      [
        "Pentatonica",
        "scala maggiore senza il 4° e il 7° grado"
      ],
      [
        "Relativa",
        "la tonica minore è il 6° grado della scala maggiore"
      ]
    ],
    "minor": [
      [
        "Naturale",
        "1 2 ♭3 4 5 ♭6 ♭7"
      ],
      [
        "Armonica",
        "1 2 ♭3 4 5 ♭6 7"
      ],
      [
        "Melodica ↑",
        "1 2 ♭3 4 5 6 7 (↓ = naturale)"
      ],
      [
        "Gradi",
        "Tonica · Sopratonica · Mediante · Sottodominante · Dominante · Sopradominante · Sensibile"
      ],
      [
        "Diesis (♯)",
        "Fa Do Sol Re La Mi Si (F C G D A E B)"
      ],
      [
        "Bemolli (♭)",
        "Si Mi La Re Sol Do Fa (B E A D G C F)"
      ]
    ],
    "cof": [
      [
        "Senso orario",
        "+1 ♯ per passo (quinta giusta ascendente)"
      ],
      [
        "Senso antiorario",
        "+1 ♭ per passo (quarta giusta ascendente)"
      ],
      [
        "Tonalità con diesis",
        "G D A E B F♯ C♯ (Sol Re La Mi Si Fa♯ Do♯)"
      ],
      [
        "Tonalità con bemolli",
        "F B♭ E♭ A♭ D♭ G♭ C♭ (Fa Si♭ Mi♭ La♭ Re♭ Sol♭ Do♭)"
      ],
      [
        "Ordine di ♯ / ♭",
        "♯: Fa Do Sol Re La Mi Si · ♭: Si Mi La Re Sol Do Fa"
      ],
      [
        "Regola pratica",
        "ultimo ♯ + semitono = tonica maggiore · penultimo ♭ = tonica maggiore"
      ]
    ],
    "modes": [
      [
        "Ionico",
        "Maggiore"
      ],
      [
        "Dorico",
        "Minore con 6ª maggiore"
      ],
      [
        "Frigio",
        "Minore con 2ª minore"
      ],
      [
        "Lidio",
        "Maggiore con 4ª aumentata"
      ],
      [
        "Misolidio",
        "Maggiore con 7ª minore"
      ],
      [
        "Eolio / Locrio",
        "Minore naturale / Minore con ♭2 e ♭5"
      ]
    ],
    "ch": [
      [
        "Triade",
        "Fondamentale + 3ª + 5ª"
      ],
      [
        "Maggiore",
        "3ª magg + 3ª min (4 + 3 semitoni)"
      ],
      [
        "Minore",
        "3ª min + 3ª magg (3 + 4 semitoni)"
      ],
      [
        "Diminuito",
        "3ª min + 3ª min (3 + 3 semitoni)"
      ],
      [
        "Aumentato",
        "3ª magg + 3ª magg (4 + 4 semitoni)"
      ]
    ],
    "ch7": [
      [
        "Settima dominante (7)",
        "Maggiore + 7ª minore (1 3 5 ♭7)"
      ],
      [
        "Settima maggiore (maj7)",
        "Maggiore + 7ª maggiore (1 3 5 7)"
      ],
      [
        "Settima minore (m7)",
        "Minore + 7ª minore (1 ♭3 5 ♭7)"
      ],
      [
        "Semidiminuito (m7♭5)",
        "Diminuito + 7ª minore (1 ♭3 ♭5 ♭7)"
      ],
      [
        "Diminuito (dim7)",
        "Diminuito + 7ª diminuita (1 ♭3 ♭5 𝄫7)"
      ],
      [
        "sus2 · sus4",
        "1 2 5 · 1 4 5"
      ],
      [
        "6 · add9",
        "1 3 5 6 · 1 3 5 9"
      ],
      [
        "Slash",
        "C/E = accordo di Do maggiore con Mi al basso"
      ]
    ],
    "pr": [
      [
        "Tonalità maggiore",
        "I ii iii IV V vi vii°"
      ],
      [
        "Tipiche",
        "I–V–vi–IV · ii–V–I · I–vi–IV–V"
      ],
      [
        "Blues a 12 battute",
        "I I I I | IV IV I I | V IV I V"
      ]
    ],
    "cad": [
      [
        "Perfetta (autentica)",
        "V → I"
      ],
      [
        "Plagale",
        "IV → I"
      ],
      [
        "Sospesa",
        "… → V"
      ],
      [
        "D'inganno",
        "V → vi"
      ]
    ],
    "minorh": [
      [
        "Tonalità minore",
        "i ii° III iv V VI vii°"
      ],
      [
        "Perché V maggiore?",
        "la minore armonica alza il 7° grado → dominante V maggiore"
      ],
      [
        "Tipiche",
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V"
      ]
    ],
    "nct": [
      [
        "Nota di passaggio",
        "per grado congiunto nella stessa direzione"
      ],
      [
        "Volta",
        "passo in allontanamento, ritorno alla nota iniziale"
      ],
      [
        "Ritardo",
        "nota tenuta dall'accordo prima, risolve scendendo di grado"
      ],
      [
        "Appoggiatura",
        "salto su una dissonanza in battere, risoluzione per grado congiunto"
      ]
    ],
    "secdom": [
      [
        "V/x",
        "accordo maggiore (con settima) una quinta sopra x"
      ],
      [
        "In Do maggiore",
        "V/ii A7 · V/iii B7 · V/IV C7 · V/V D7 · V/vi E7"
      ],
      [
        "Modulazione",
        "accordo perno → nuova cadenza V–I"
      ],
      [
        "Condotta delle voci",
        "tieni le note comuni · muoviti per gradi congiunti · evita quinte e ottave parallele"
      ]
    ],
    "form": [
      [
        "Motivo → Frase",
        "2–4 note → circa 4 battute"
      ],
      [
        "Periodo",
        "proposta (cadenza sospesa) + risposta (cadenza perfetta)"
      ],
      [
        "Forme",
        "AB binaria · ABA ternaria · ABACA rondò"
      ]
    ],
    "accomp": [
      [
        "Accordi pieni",
        "accordo completo sul battito"
      ],
      [
        "Basso albertino",
        "schema di accompagnamento 1-5-3-5"
      ],
      [
        "Valzer",
        "basso – accordo – accordo (3/4)"
      ],
      [
        "Ballata",
        "arpeggio 1-5-8-10"
      ],
      [
        "Lead sheet",
        "mano destra melodia · mano sinistra realizza le sigle degli accordi"
      ]
    ]
  },
  "pt-BR": {
    "keys": [
      [
        "Oitava",
        "12 semitons; o padrão de 2 + 3 teclas pretas se repete"
      ],
      [
        "Dó / C",
        "à esquerda das 2 teclas pretas; Dó central = C4"
      ],
      [
        "Semitons naturais",
        "E–F (Mi–Fá) e B–C (Si–Dó)"
      ],
      [
        "Tom",
        "2 semitons (pula uma tecla)"
      ]
    ],
    "how": [
      [
        "Diariamente",
        "10–20 min superam uma sessão longa isolada"
      ],
      [
        "Espaçamento",
        "revisar após 3, 7, 16 e 35 dias"
      ],
      [
        "Intercalar",
        "misturar leitura, percepção e teoria"
      ],
      [
        "Evocação",
        "teste a si mesmo e confira em seguida"
      ]
    ],
    "notation": [
      [
        "Linhas na clave de sol",
        "Mi Sol Si Ré Fá (E G B D F)"
      ],
      [
        "Espaços na clave de sol",
        "Fá Lá Dó Mi (F A C E)"
      ],
      [
        "Linhas na clave de fá",
        "Sol Si Ré Fá Lá (G B D F A)"
      ],
      [
        "Espaços na clave de fá",
        "Lá Dó Mi Sol (A C E G)"
      ],
      [
        "Acidentes",
        "♯ +1 · ♭ −1 · ♮ anula; duram até a barra de compasso"
      ]
    ],
    "symbols": [
      [
        "Repetições",
        "𝄆 … 𝄇 · 1ª e 2ª casas"
      ],
      [
        "D.C. / D.S.",
        "do início / a partir de 𝄋"
      ],
      [
        "Fine · Coda",
        "parar aqui · saltar para 𝄌"
      ],
      [
        "Articulação",
        "staccato · tenuto > acento · 𝄐 fermata"
      ],
      [
        "Ligadura de valor vs expressão",
        "mesma altura = soma durações · alturas diferentes = legato"
      ],
      [
        "Dedos",
        "1 polegar … 5 mínimo"
      ],
      [
        "Pedal",
        "Ped. … ✱"
      ]
    ],
    "dyn": [
      [
        "Suave → forte",
        "pp p mp mf f ff"
      ],
      [
        "Gradual",
        "cresc. < · dim./decresc. >"
      ],
      [
        "Súbito",
        "sfz · fp · subito"
      ]
    ],
    "rh": [
      [
        "Valores (4/4)",
        "𝅝 4 · 𝅗𝅥 2 · ♩ 1 · ♪ ½ · 𝅘𝅥𝅯 ¼"
      ],
      [
        "Ponto",
        "acrescenta metade do valor da figura"
      ],
      [
        "Fórmula de compasso",
        "superior = tempos por compasso · inferior = unidade de tempo"
      ],
      [
        "Tempos fortes",
        "4/4: 1 (3) · 3/4: 1 · 6/8: 1 e 4"
      ]
    ],
    "rh2": [
      [
        "Pausas",
        "mesmos valores de duração das notas"
      ],
      [
        "Tercina",
        "3 figuras no tempo de 2"
      ],
      [
        "Composto",
        "6/8, 9/8, 12/8 — pulso = ♩ pontuada"
      ],
      [
        "Síncope",
        "acento fora do pulso"
      ],
      [
        "Andamento",
        "Largo < Adagio < Andante < Moderato < Allegro < Presto"
      ],
      [
        "Mudanças",
        "rit./rall. mais lento · accel. mais rápido · a tempo"
      ]
    ],
    "iv": [
      [
        "Semitons",
        "2ªm 1 · 2ªM 2 · 3ªm 3 · 3ªM 4 · 4ªJ 5 · TT 6"
      ],
      [
        "",
        "5ªJ 7 · 6ªm 8 · 6ªM 9 · 7ªm 10 · 7ªM 11 · 8ªJ 12"
      ],
      [
        "Contagem",
        "conte as notas incluindo ambos os extremos"
      ]
    ],
    "iv2": [
      [
        "Qualidades",
        "dim. < menor < MAIOR · dim. < JUSTA < aum."
      ],
      [
        "Inversão",
        "números somam 9 · M↔m · aum.↔dim. · J permanece J"
      ],
      [
        "Compostos",
        "9ª = 2ª + oitava · 10ª = 3ª + oitava"
      ],
      [
        "Enarmonia",
        "mesmas teclas, grafias diferentes"
      ]
    ],
    "sc": [
      [
        "Maior",
        "T T S T T T S"
      ],
      [
        "Menor natural",
        "T S T T S T T"
      ],
      [
        "Pentatônica",
        "escala maior sem os graus 4 e 7"
      ],
      [
        "Relativa",
        "tônica menor = 6º grau da escala maior"
      ]
    ],
    "minor": [
      [
        "Natural",
        "1 2 ♭3 4 5 ♭6 ♭7"
      ],
      [
        "Harmônica",
        "1 2 ♭3 4 5 ♭6 7"
      ],
      [
        "Melódica ↑",
        "1 2 ♭3 4 5 6 7 (↓ = natural)"
      ],
      [
        "Graus",
        "tônica · supertônica · mediante · subdominante · dominante · superdominante · sensível"
      ],
      [
        "Sustenidos",
        "Fá Dó Sol Ré Lá Mi Si (F C G D A E B)"
      ],
      [
        "Bemóis",
        "Si Mi Lá Ré Sol Dó Fá (B E A D G C F)"
      ]
    ],
    "cof": [
      [
        "Sentido horário",
        "+1 ♯ a cada passo (quinta acima)"
      ],
      [
        "Sentido anti-horário",
        "+1 ♭ a cada passo (quarta acima)"
      ],
      [
        "Tonalidades com sustenidos",
        "Sol Ré Lá Mi Si Fá♯ Dó♯ (G D A E B F♯ C♯)"
      ],
      [
        "Tonalidades com bemóis",
        "Fá Si♭ Mi♭ Lá♭ Ré♭ Sol♭ Dó♭ (F B♭ E♭ A♭ D♭ G♭ C♭)"
      ],
      [
        "Ordem de ♯ / ♭",
        "♯: Fá Dó Sol Ré Lá Mi Si · ♭: Si Mi Lá Ré Sol Dó Fá"
      ],
      [
        "Dica",
        "último ♯ + semitom = tônica · penúltimo ♭ = tônica"
      ]
    ],
    "modes": [
      [
        "Jônico",
        "maior"
      ],
      [
        "Dórico",
        "menor, ♮6"
      ],
      [
        "Frígio",
        "menor, ♭2"
      ],
      [
        "Lídio",
        "maior, ♯4"
      ],
      [
        "Mixolídio",
        "maior, ♭7"
      ],
      [
        "Eólio · Lócrio",
        "menor natural · ♭2 ♭5"
      ]
    ],
    "ch": [
      [
        "Maior",
        "1 3 5 (3ªM + 3ªm)"
      ],
      [
        "Menor",
        "1 ♭3 5 (3ªm + 3ªM)"
      ],
      [
        "Diminuto",
        "1 ♭3 ♭5"
      ],
      [
        "Aumentado",
        "1 3 ♯5"
      ],
      [
        "Inversões",
        "fundamental · 1ª (3ª no baixo) · 2ª (5ª no baixo)"
      ]
    ],
    "ch7": [
      [
        "maj7",
        "1 3 5 7"
      ],
      [
        "7",
        "1 3 5 ♭7 (de dominante)"
      ],
      [
        "m7",
        "1 ♭3 5 ♭7"
      ],
      [
        "m7♭5 ø",
        "1 ♭3 ♭5 ♭7"
      ],
      [
        "dim7 °7",
        "1 ♭3 ♭5 𝄫7"
      ],
      [
        "sus2 · sus4",
        "1 2 5 · 1 4 5"
      ],
      [
        "6 · add9",
        "1 3 5 6 · 1 3 5 9"
      ],
      [
        "Acorde com barra",
        "C/E = acorde de C com E no baixo"
      ]
    ],
    "pr": [
      [
        "Tonalidade maior",
        "I ii iii IV V vi vii°"
      ],
      [
        "Comuns",
        "I–V–vi–IV · ii–V–I · I–vi–IV–V"
      ],
      [
        "Blues de 12 compassos",
        "I I I I | IV IV I I | V IV I V"
      ]
    ],
    "cad": [
      [
        "Autêntica",
        "V → I"
      ],
      [
        "Plagal",
        "IV → I"
      ],
      [
        "Meia cadência",
        "… → V"
      ],
      [
        "De engano",
        "V → vi"
      ]
    ],
    "minorh": [
      [
        "Tonalidade menor",
        "i ii° III iv V VI vii°"
      ],
      [
        "Por que V?",
        "a menor harmônica eleva o 7º grau → V maior"
      ],
      [
        "Comuns",
        "i–iv–V–i · i–VI–III–VII · i–VII–VI–V"
      ]
    ],
    "nct": [
      [
        "Nota de passagem",
        "passo a passo, mesma direção"
      ],
      [
        "Bordadura",
        "um passo ao lado, retorno à nota"
      ],
      [
        "Suspensão",
        "nota sustentada que resolve descendo"
      ],
      [
        "Apojatura",
        "salto, acentuada, resolução por grau"
      ]
    ],
    "secdom": [
      [
        "V/x",
        "acorde maior (7) uma quinta acima de x"
      ],
      [
        "Em C",
        "V/ii A7 · V/iii B7 · V/IV C7 · V/V D7 · V/vi E7"
      ],
      [
        "Modulação",
        "acorde pivô → novo V–I"
      ],
      [
        "Condução de vozes",
        "mantenha notas comuns · mova por grau conjunto · sem 5ªs/8ªs paralelas"
      ]
    ],
    "form": [
      [
        "Motivo → frase",
        "2–4 notas → ~4 compassos"
      ],
      [
        "Período",
        "antecedente (meia cadência) + consequente (cadência perfeita)"
      ],
      [
        "Formas",
        "AB binária · ABA ternária · ABACA rondó"
      ]
    ],
    "accomp": [
      [
        "Em bloco",
        "acorde inteiro tocado no tempo"
      ],
      [
        "Alberti",
        "1-5-3-5"
      ],
      [
        "Valsa",
        "baixo – acorde – acorde (3/4)"
      ],
      [
        "Balada",
        "1-5-8-10 arpejado"
      ],
      [
        "Lead sheet",
        "MD melodia · ME pelas cifras dos acordes"
      ]
    ]
  }
};

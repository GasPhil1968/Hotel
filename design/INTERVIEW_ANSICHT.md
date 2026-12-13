# Interview-Ansicht: Themen, Fragen, Sprechen und Zuhören

> **13.12.2026:** Die Zeile „Etwas anderes aus dem Notizbuch …“ gibt es nicht mehr; zu jeder Notiz mit Antwort steht ohnehin eine Frage da, der Rest gab nur „Weiß ich nicht“. Kapitel 4 (Sepp, Kiosk, Wimmer, Enzo, Friedhofsamt, Heim, Ana) zeigt seine Notizen jetzt auch als Themen. Siehe design/SYSTEME.md.

Stand: 6. Dezember 2026. Vorbild ist das Gespräch im Lieferwagen aus dem zweiten Vergleichsclip
(„Kathy Rain“, 0:24–3:57). Übertragen auf Marko und Mala, in Kohle und Tusche, ohne große Flächen
in Ocker. Beispiel im Spiel: Hajra in der Pension in Kovači (Kapitel 2).

Bilder: `design/interview/` – Desktop `desk_01_notizbuch.png` (Ansicht 1), `desk_02_setzdich.png`
(Inszenierung), `desk_03_fragen.png` (Ansicht 2), `desk_05_marko_fragt.png` und
`desk_06_hajra_antwortet.png` (Ansicht 3), `desk_07_folgefrage.png` (neue Frage nach der Antwort),
`desk_08_zurueck_notizbuch.png` („Zurück“); Telefon `tel_01_notizbuch.png`, `tel_03_fragenfeld.png`,
`tel_07_folgefrage.png`, `tel_09_laengste_frage.png`.
Aufnahmen aus dem spielbaren Build: `design/interview/aufnahme_desktop.mp4` (Maus) und
`design/interview/aufnahme_telefon.mp4` (Telefon quer, Fingertipps). Telefon und Tablet sind nur
im Browser emuliert, nicht auf echten Geräten geprüft.

## Was der Clip zeigt (Bild für Bild 1:31–1:38)

| Zeit | Im Clip | Bei uns |
|---|---|---|
| 0:31 | Notizbuch mit kurzen Themen (Personen, Orte) | Notizbuchseite mit kurzen Namen in zwei Spalten |
| 1:32 | beide Gesichter oben in den Ecken, kompaktes Feld unten mit drei Fragen und „Return“ | genauso: Marko oben links, das Gegenüber oben rechts, Feld mit Rauten und „Zurück“ |
| 1:34 | das Feld blendet aus, die Frage steht oben neben Kathys Gesicht | Feld blendet in 0,2 s aus, Markos Frage steht im Streifen neben seinem Brustbild |
| 1:37 | die Zeugin antwortet, ihr Gesicht rechts | Hajras Antwort rechts, Markos Gesicht verschwindet solange |
| 1:50–2:30 | eine lange Erklärung in mehreren Abschnitten, das Gesicht bleibt stehen | lange Antworten werden an Satzgrenzen geteilt, höchstens drei Zeilen je Abschnitt |
| 2:44 | nach einer Enthüllung steht eine neue Frage in der Liste | „Wie ist sie gestorben?“ erscheint unter „Wie war meine Großmutter?“, Raute in Bernstein |
| 3:42 | eine erledigte Bitte ist weg | einmalige Bitten (Telefon, Schlüssel, Schülerkarte) verschwinden, die anderen behalten ihre Reihenfolge |
| 3:57 | „Return“ führt zurück ins Notizbuch | „Zurück“ führt auf die Notizbuchseite, das Thema hat dort den Fokus |
| 0:24–0:33 | „Have a seat, love.“, Kathy setzt sich | „Setz dich hin. Über Ruža redet man nicht im Stehen.“, Hajra stellt das Tablett ab, Marko setzt sich auf die Šamlica |

## Die drei Ansichten

**1. Thema wählen (Notizbuch).** Kurze deutsche Namen für das, was Marko schon kennt: Personen
(Großmutter Ruža, Rade, Emina, Jakob Kabiljo, Professor Barać, Mačak), Orte (Sahat-kula, Kovači,
Alipašino, Großmutters Haus), Dinge (Die Džezva, Telefon) und Spuren. Ein Thema steht erst da, wenn
seine Bedingung erfüllt ist (dieselben `if` wie vorher: Notiz bekannt, Abschnitt, Gegenstand dabei).
Darunter „Etwas anderes aus dem Notizbuch …“ und der Abschied. Ein Strich wie mit Bleistift vor jedem
Namen, gedämpft, wenn alles darin gefragt ist; ein kleiner Punkt, wenn in einem schon besprochenen
Thema etwas Neues wartet.

**2. Frage wählen.** Hat ein Thema mehr als eine Frage, erscheint ein kompaktes Feld unten in der
Mitte: so breit wie die längste Frage, linksbündig, vor jeder Zeile eine kleine Raute, „Zurück“ als
letzte Zeile, etwas abgesetzt. Kein Kasten pro Antwort; der Fokus ist eine leicht hellere Zeile.
Gefüllte Raute: noch nicht gefragt. Hohle, gedämpfte Raute: schon gefragt, bleibt wählbar.
Raute in Bernstein: eben erst dazugekommen. Hat ein Thema nur eine Frage, gibt es keine Liste:
Marko stellt sie sofort. Danach erscheint die Liste nur, wenn dadurch eine neue Frage aufgegangen
ist, sonst geht es zurück ins Notizbuch.

**3. Sprechen und Zuhören.** Die Seiten stehen für das ganze Gespräch fest: wer gespielt wird oben
links, das Gegenüber oben rechts. Vorher richteten sie sich nach den Standorten und konnten mitten im
Gespräch wechseln. Marko sagt genau den Wortlaut der gewählten Frage; ein kurzes Thema wird zu einem
natürlichen Satz („Rade“ → „Rade sagt, er hat meine Großmutter gekannt.“). Lange Antworten laufen
in Abschnitten von höchstens drei Zeilen, getrennt an Satzgrenzen; zwischen den Abschnitten steht nie
eine Liste. Während gesprochen wird, bleibt die Leiste unten dunkel, statt bei jeder Zeile zwischen
Inventar und Liste zu wechseln.

## Inszenierung im Raum

Beim ersten Gespräch über Ruža holt Hajra Marko an das Tischchen. Ihr Satz „Setz dich hin. Über Ruža
redet man nicht im Stehen.“ beginnt, sie geht zum Tisch, stellt das Kupfertablett ab (die Džezva
steht dann auf dem Tisch), Marko geht los und setzt sich auf eine niedrige Šamlica aus Nussholz,
die neu neben dem Tischchen steht (ansehbar). Danach „So. Jetzt frag.“ und das Fragenfeld. Beide
Figuren stehen dann rechts in der Bildmitte; das Feld liegt in der Leiste (Desktop) oder links
daneben (Telefon), die Gesichter oben. Bei späteren Gesprächen reicht ein kurzes „Sjedi, sine.“
Am Ende steht Marko wieder auf.

## Folgefragen, Reihenfolge, Speichern

- `key:'…'` kennzeichnet eine Auskunft: Sie bleibt wählbar und wird nach dem Fragen gedämpft.
  `once:'…'` kennzeichnet eine Bitte: Sie verschwindet, sobald sie erfüllt ist.
- Neue Fragen erscheinen an ihrer festen Stelle; die anderen behalten ihre Reihenfolge.
- Was zählt, steht in `GS.seen` (gefragt, erledigt, letztes Thema) und übersteht Speichern und
  Laden. Alte Spielstände: Wer „Wie war meine Großmutter?“ schon gefragt hatte, sieht die Frage
  gedämpft und „Wie ist sie gestorben?“ direkt.
- Neu geschrieben sind nur: die Themennamen, Markos Sätze zu den Notizbuch-Themen, die Frage
  „Wie hat sie ihren Kaffee gekocht?“ (Hajra erklärt in vier Abschnitten, wie Ruža Kaffee kochte)
  und die Sätze zum Hinsetzen. Alle anderen Antworten sind unverändert.

## Telefon quer

- Die längste vorhandene deutsche Frage (90 Zeichen, K4: „Frau Delić. Ist Lana am neunzehnten
  April dreiundneunzig ohne Wasser nach Hause gekommen?“) und die längste Antwortzeile (114 Zeichen)
  brechen um; jede Zeile ist als Ganzes tippbar (ein Tipp in die rechte untere Ecke der
  zweizeiligen Zeile wählt sie), mindestens 44 CSS-Pixel hoch.
- Passt die Liste nicht, scrollt sie im Feld; die Szene bleibt stehen.
- Durchtipp-Schutz: Der Tipp, der Hajras letzten Satz beendet, wählt nie die Frage, die danach
  unter demselben Finger erscheint. Geprüft, indem genau auf die Stelle der ersten Zeile getippt
  wurde: Das Feld war offen, nichts gewählt, Marko hat nichts gesagt.
- Das Feld liegt neben den Gesprächsfiguren, nicht über ihnen (geprüft mit den Bildschirmrechtecken
  von Marko und Hajra).

## Andere Gespräche (ganzes Spiel)

Seit dem Nachtrag gilt die Ansicht in allen fünf Kapiteln. Rund 150 Gesprächsmenüs mit etwa 900 Fragen haben
kurze Themennamen bekommen (`topic:'…'`); nur `topic` ist dazugekommen, Fragetexte, Bedingungen und Antworten sind
unverändert. Die Namen folgen, wo es passt, den Gruppen im Notizbuch (Personen, Orte, Dinge), damit Fragen und Notizen im
selben Thema landen.

- **Notizbuch-Themen von selbst:** Weiß eine Figur etwas zu einer bekannten Notiz (`askOpt`-Tabelle), steht die Notiz als
  Frage „„…“ – was ist damit?“ im Thema ihrer Notizbuch-Gruppe, z. B. bei Nina „Abriss am Montag“ unter „Die Ledana“ neben
  „Ich war in der Ledana.“. Für alle anderen Notizen bleibt „Etwas anderes aus dem Notizbuch …“ unten auf der Seite. Im
  Notizbuch-Stil „selbst suchen“ bleibt es beim Suchen. Eine Tabelle kann einzelne Notizen einem anderen Thema zuordnen
  (4. Argument von `askOpt`, z. B. Sanjas Zettel unter „Der Zettel“).
- **Eigene Notizbuch-Zeilen** (Kapitel 4, Bar Sport, Ana) stehen mit `nbRow:true` ebenfalls unten auf der Seite.
- **Malas „Ich komme gerade nicht weiter.“** hat das Ersatzthema „Hinweise“ (`ivTopic`, gilt nur in dieser Ansicht).
- **Nicht umgestellt** sind Entscheidungen und Antworten auf eine Frage des Gegenübers (z. B. Malas Einsteigen in Skela,
  das Grab, „Erzählen Sie …“ bei Frau Kolar, Telefonate), Menüs aus Handlungen in Klammern (Briefe lesen, Formular,
  Botschaft an Vlado), Geräte ohne Gegenüber und Unterauswahlen innerhalb einer Frage. (Das Kreuzverhör der Probe in
  Kapitel 1 und die Themenleiste „wie bei Baphomet“ in Kapitel 3 gibt es seit 13.12.2026 nicht mehr, design/SYSTEME.md.)
- **Bewusste Zuordnungen:** Folgenschwere Sätze stehen nie allein in einem Thema, weil ein Thema mit nur einer Frage sofort
  gestellt wird („Herr Lechner. Ihre Frau ist gestorben.“ liegt unter „Die Wahrheit“). Themen verraten keine Namen, bevor
  Marko sie kennt („Die Eierfrau“, „Der Gepäckträger“).
- **Übersetzung:** Kapitel 1 hat eine bosnisch/kroatische Fassung; die neuen Themennamen dort sind übersetzt
  (`game/src/lang/bhs_topics_1.js`, `bhs_topics_2.js`). Die anderen Kapitel sind ohnehin nur deutsch.
- **Nebenbei behoben:** In Kapitel 2 teilten sich „(Zur Vijećnica hinuntersehen.)“ und Malas „Wie war Split für dich,
  damals?“ denselben Schlüssel; wer das eine wählte, verlor das andere.

Bilder je Kapitel: `design/interview/alle/` (Themenseite und Fragenfeld, aufgenommen mit `qa/ui/interview_alle.js`).

## Prüfung

- Durchläufe K1–K5 (VM): alle OK, keine JS-Fehler. Regression 42/42.
- UI-Phasen: 1: 33/33, 2: 90/90, 3: 52/52, 4: 92/92, 5: 32/32, 6: 26/26. (Ein Lauf von Phase 2
  unter Last parallel zu anderen Tests hatte einmal 89/90 beim Titelmenü; allein wiederholt 90/90.)
- Spielstand-Verträglichkeit (`qa/ui/savecompat.js`): 13/33, genau wie vor dieser Änderung. Die
  Fehlschläge betreffen alte K4-Stände, bei denen die Kanon-Migration Notizen entfernt; geladener
  und erwarteter Inhalt stimmen überein, der Test meldet sie trotzdem. Mit den Gesprächen hat das
  nichts zu tun, ist aber noch offen.
- Eigene Prüfungen: Desktop-Ablauf, Telefon quer (Feld neben den Figuren, Durchtipp-Schutz,
  längste Frage, Scrollen, ganze Zeile tippbar), Speichern und Laden (Folgefrage, gedämpfte Frage,
  erledigte Bitte, Fokus im Notizbuch). Skripte: `qa/ui/interview_tel.js`, `qa/ui/interview_save.js`,
  `qa/ui/interview_aufnahme.js` (nimmt die beiden Videos auf).
- Die Aufnahmen zeigen: Notizbuch → Thema „Großmutter Ruža“ → Hajra holt Marko an den Tisch →
  Fragenfeld → Marko fragt „Wie war meine Großmutter?“ → Hajra antwortet in drei Abschnitten →
  „Wie ist sie gestorben?“ ist neu da → „Zurück“ ins Notizbuch, Fokus auf dem Thema. Am Telefon
  landen die Tipps, die Hajras Sätze weiterschalten, absichtlich dort, wo danach das Feld steht.
  Das Gespräch zu beginnen ist im Skript ein Befehl (`TA.act`); alle Wahlen danach sind echte
  Mausklicks oder Fingertipps.

### Prüfung nach dem Nachtrag „ganzes Spiel“

- Musterlösungen K1–K5 (VM) zweimal: durch die Themenseiten (`MALA_IV=1`) und über die flache Liste. Alle zehn Läufe OK,
  keine JS-Fehler, keine Frage ohne Thema (das Spiel meldet so eine Frage in Testläufen als Fehler).
- Die Prüfwerkzeuge lesen die Antwortliste sonst als flache Liste (`M.ivFlat` in `qa/vmdriver.js`); `k4play.js` kann beides.
- Regression 42/42. UI-Phasen 1: 33/33, 2: 90/90, 3: 52/52, 4: 92/92, 5: 32/32, 6: 26/26 (Phase 6 prüft jetzt das gedämpfte
  Thema auf der Notizbuchseite statt der gedämpften Zeile in der alten Liste). Telefon quer, Speichern und Laden: OK.
- Bilder je Kapitel: `qa/ui/interview_alle.js` → `design/interview/alle/`.

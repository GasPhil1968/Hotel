# Ein Spiel, eine Bedienung: Systeme zusammengelegt

Stand 13.12.2026. Anlass: Playtest-Kritik an Kapitel 3 („zu viele Systeme nebeneinander“).

## Korrektur zur Kritik

Zwei Punkte aus der Kritik stimmten so nicht. Der Code zeigt es so:

- Der Knopf **„Zeigen“** in der Leiste war nicht „Gegenstand zeigen“. Er markierte alle anklickbaren Stellen. Das Problem war ein anderes: Ein Wort bedeutete zwei Dinge („Zeigen“ als Knopf und „Tanzfoto Bruno zeigen“ als Handlung).
- Wer Kapitel 3 normal spielte, hat **keine Notizen verbunden**. Vorgabe war der Modus „wie bei Baphomet“ mit Bilderleiste, Tagebuch und Mala-Knopf. Die Testläufe liefen dagegen immer im klassischen Modus (`navigator.webdriver`). Was Spieler zu sehen bekamen, war also kaum automatisch geprüft.

## Bestandsaufnahme vorher

| Bereich | K1 | K2 | K3 | K4 | K5 |
|---|---|---|---|---|---|
| Schlüsse ziehen | Kreuzverhör und Nachruf (Vorgabe); Verbinden gesperrt | Verbinden | der richtigen Person zeigen (Vorgabe) | Verbinden | Verbinden |
| Notizbuch heißt | Notizen | Notizen | Tagebuch (nur lesen) | Notizen | Notizen |
| Fragen im Gespräch | Themen | Themen | Bilderleiste | Themen, bei sieben Personen Suchen im Notizbuch | Themen |
| Hilfe | Mala, Menü | Mala, Menü | Mala, Menü, Mala-Knopf | Mala, Menü | Mala, Menü |

Dazu kamen:

- In jedem Gespräch die Zeile „Etwas anderes aus dem Notizbuch …“.
- Die Einstellung „Notizbuch: Liste/Nachdenken“, eine zweite Art zu verbinden und zu fragen, für das ganze Spiel.
- Drei Umschalter in den Einstellungen.

Folgen:

- Ein Spieler lernte die Regel, nach der in den Kapiteln 2, 4 und 5 Schlüsse entstehen (zwei Notizen verbinden), in Kapitel 1 nicht. Dort war Verbinden gesperrt: „Hier verbinde ich nichts mehr.“
- In Kapitel 3 galt eine dritte Regel, danach wieder die alte.

## Leitsatz

**Ein Verb pro Absicht, in jedem Kapitel gleich.**

| Absicht | Weg (einziger) |
|---|---|
| sich etwas ansehen, etwas tun, mit jemandem reden | in der Szene antippen |
| einen Gegenstand benutzen oder jemandem **zeigen** | Gegenstand aus der Leiste auf das Ziel ziehen |
| jemanden etwas fragen | Gespräch: Themen und Fragen (Interview-Ansicht) |
| selbst einen Schluss ziehen | Notizbuch, Reiter „Fragen“: Satz mit zwei Lücken (13 Stellen); alle anderen Schlüsse zieht Marko selbst (Nachtrag 14.12.2026, design/SCHLUESSE.md) |
| woanders hin | Karte |
| nicht weiterkommen | Mala fragen („Ich komme gerade nicht weiter.“), dieselben Stufen auch im Menü unter „Hinweis …“ |
| alles Anklickbare sehen | Knopf **„Umsehen“** (Taste U) |
| Figur wechseln | Mala-Knopf unten links (wo die Geschichte es erlaubt) |

## Entscheidungen

1. **„Wie bei Baphomet“ (Kapitel 3) entfernt.** Gemeint sind die Bilderleiste, das Tagebuch, Schlüsse durch Zeigen und der Mala-Knopf mit Hinweisen (`24_k3bf.js`, Einstellung „Gespräche in Kapitel 3“).
   - Kapitel 3 spricht jetzt wie alle anderen über Themen und verbindet im Notizbuch.
   - Die Schlüsse sind dieselben, mit denselben Notizen und Sätzen. Die Bilderleiste hatte dieselben Paare wie `M.DEDUCE`.
2. **Probe in Kapitel 1 entfernt.** Gemeint sind Kreuzverhör, Nachruf als Lückentext und die gesperrte Verbindung (`23_k1probe.js`, Einstellung „Rätsel in Kapitel 1“).
   - Kapitel 1 bringt wieder bei, was die Kapitel 2, 4 und 5 voraussetzen: zwei Notizen verbinden.
   - Ivkas Finale läuft wie im klassischen Weg: Runde 1 und 2 nennt man aus dem Notizbuch.
3. **Notizbuch-Ansicht „Nachdenken“ entfernt** (Einstellung und Menüpunkt). Es gibt ein Notizbuch, die Liste.
4. **„Etwas anderes aus dem Notizbuch …“ entfernt.**
   - Alle 76 Antworttabellen wurden durchgesehen. Ihre Antwort auf „etwas anderes“ war immer ein „Weiß ich nicht“ (Text, Liste oder Wiederholung).
   - Alles, wozu eine Person etwas weiß, steht ohnehin als Frage bei den Themen.
   - Hat eine Person zu keiner bekannten Notiz etwas, gibt es auch keine Zeile dafür.
5. **Kapitel 4 an den Rest angeglichen.** Sepp, Kiosk, Frau Wimmer, Enzo, das Friedhofsamt, das Heim (Frau Ertl, Gerda, Mama, Kraus, Alois) und Ana hatten noch „Nach etwas aus dem Notizbuch fragen …“ mit Suche im Notizbuch.
   - Sie haben jetzt Antworttabellen. Jede Notiz mit Antwort steht als Frage da.
   - Was Mala für sich behält (`k4NoteHidden`), bleibt im Gespräch verborgen wie vorher.
6. **„Zeigen“ heißt nur noch: einer Person etwas hinhalten.** Der Leistenknopf heißt „Umsehen“ (BHS „Pogled“), Taste U; Z und R gehen weiter.

Notizbuch-Auswahlen, die selbst das Rätsel sind, bleiben. Die Frage steht dann im Titel, z. B. Ivka „Was sage ich ihr?“ oder Dino „eine wahre Geschichte“. Ebenso bleiben die Bildrätsel (Peilung, Fotovergleich, Karte 1985). Sie sind keine Systeme, sondern einzelne Szenen.

## Was dabei verloren geht (Kandidaten für später, dann für alle Kapitel)

- **Nachruf als Abschluss eines Falls.** Er passt zum Thema des Spiels (Marko schreibt Nachrufe). Er kommt zurück, wenn er in allen Kapiteln trägt, nicht nur in einem.
- **Hilfe, die sich von selbst meldet** (der Mala-Knopf flimmerte nach vier Minuten ohne Fortschritt). Wenn, dann als Funke am Mala-Porträt in jedem Kapitel.
- **Schlüsse durch Zeigen statt Verbinden.** Das wäre die größere, bessere Umstellung. Dafür bräuchte es für rund 60 Schlüsse in den Kapiteln 2, 4 und 5 eine Person und eine Reaktion. Das ist eine eigene Aufgabe.

Der alte Code steht in der Versionsgeschichte (Commit vor diesem Umbau). Die alten Beschreibungen sind `K1_PROBE.md` und `K3_BAPHOMET.md`.

## Spielstände

- Die Schlüssel `mala.k1neu`, `mala.k3bf` und `mala.nbstyle` im Browser werden nicht mehr gelesen.
- Stände aus den Probemodi laufen weiter. Die Notizen sind dieselben, und was dort ein Kreuzverhör oder eine Leiste war, ist jetzt eine Verbindung im Notizbuch.

## Prüfung (13.12.2026)

- **Musterlösungen K1–K5 (VM):** je zweimal gelaufen, über die flache Liste und über die Themenseiten (`MALA_IV=1`). Alle zehn Läufe OK, keine JS-Fehler, keine Frage ohne Thema.
  - K4 über die Themenseiten blieb zuerst bei „Gerdas Entschluss“ stehen. Ursache war das Testwerkzeug (`k4play.js`): Es fragte Gerda zuerst nach dem Thema und hatte die Notiz danach für die Szene verbraucht. Jetzt geht wie in der flachen Liste eine passende Zeile vor.
- **Regression:** 40/40. Entfernt wurden `bug_035` (Probe K1) und `bug_036` (Baphomet K3); `bug_039` prüft die K3-Texte ohne die Leiste.
- **UI-Phasen:**
  - Phase 1: 33/33.
  - Phase 2: 90/90. Neu geprüft wird, dass die drei Umschalter fehlen.
  - Phase 3: 52/52.
  - Phase 4: 92/92.
  - Phase 5: 32/32. Dafür musste WebKit in `~/pwb` nachinstalliert werden, es fehlte im Container.
  - Phase 6: 26/26. Geprüft wird jetzt, dass auf der Themenseite keine Notizbuch-Zeile steht.
- **Spielstände (`savecompat`):** 13/33, gleich mit der Fassung vor dem Umbau (4cc822d). Die 20 Abweichungen sind älter und nicht Folge dieses Umbaus.
- **Bilder:** Themenseiten in allen Kapiteln (`qa/ui/interview_alle.js`), z. B. Vlado in K3 und Herr Obermaier in K4 ohne Notizbuch-Zeile.
  - Leiste mit „Umsehen“: Desktop Deutsch und Bosnisch, Telefon quer mit „Um-sehen“ in der Seitenleiste (Trennung nach dem Präfix).

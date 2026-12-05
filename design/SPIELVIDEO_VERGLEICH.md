# Spielvideo-Vergleich (Detektiv-Adventure, 8:39 min) ↔ „Die Stillen“

Stand: 5. Dezember 2026 · Probeszene: Hotel Palma, Lobby, Kapitel 1 nachts (Spielstand `qa/regress/fixtures/k1_55_bruno.json`)

Das zweite Video ist eine durchgehende Spielaufnahme, kein geschnittener Trailer. Die Heldin hat türkisfarbenes Haar und
fährt Motorrad. Die Figuren heißen Randy und Rachel, ein Notizbuchthema heißt „The Soothsayer“. *Vermutung:* Es handelt
sich um „Kathy Rain 2: Soothsayer“. Für die Analyse spielt das keine Rolle.

Bilder aus dem fremden Video liegen bewusst nicht im Repo, weil es öffentlich ist. Stellen im Video werden mit Zeitstempel
benannt. Alle Bilder unter `design/spielvideo_vergleich/` stammen aus unserem Spiel. Der Vergleich mit dem kurzen Trailer
vom selben Tag steht in `TRAILER_VERGLEICH.md`.

## 1. Material und Vorgehen

- **Video:** HEVC, 640×360, 25 Bilder/s, 519 s, **keine Tonspur**. Zu Spielton und Musik ist also keine Aussage möglich.
  Ausgewertet habe ich 519 Einzelbilder im Sekundenabstand und Bildfolgen in Viertelsekunden-Schritten an jedem Übergang
  (Zeiger über Objekt, Inventar öffnet sich, Gegenstand in der Hand, Antwortliste blendet ein und aus).
- **Unser Spiel:** Über den normalen Einstieg in der Palma-Lobby gespielt, mit derselben Abfolge auf beiden Seiten:
  1. Figur ansprechen, bis die Antwortliste steht.
  2. Gegenstand aus dem Inventar wählen.
  3. Auf ein Szenenobjekt anwenden.
  4. Rätselfolge prüfen.

  Desktop 1280×800 mit Maus, Telefon quer 844×390 mit Touch, jeweils vorher und nachher mit demselben Spielstand.

| Zeit | Inhalt | Art |
|---|---|---|
| 0:00–0:10 | Redaktionsbüro, Heldin spricht mit Kollegin, Inventarleiste unten offen | Spielszene |
| 0:10–0:12 | Abblende auf Schwarz | Übergang |
| 0:13–0:15 | Reisebildschirm: Heldin auf dem Motorrad, darüber Vorschaubilder der Orte | Reiseauswahl (Zwischenbild) |
| 0:15–1:50 | Blockhütte innen/außen: Gespräch Randy ↔ Polizist, Heldin versteckt sich, Hotspots, Inventar | Spielszene, 0:18–0:54 belauschtes Gespräch ohne Eingriff |
| 2:09–2:21 | Notizbuch mit drei Reitern (Themen, Telefonnummern, Aufgaben) | Spielszene |
| 2:27–3:15 | Dach mit Gedenkstelle, Untersuchungen | Spielszene |
| 3:18–8:39 | Hotelflur: Stimme hinter der Tür, Visitenkarte in den Briefschlitz, Tür öffnet sich, langes Gespräch mit Rachel | Spielszene. Das Öffnen der Tür bei 4:45–4:50 wirkt geskriptet (*Vermutung*) |

## 2. Analyse

### Schauplätze und Bildaufbau

- Die Kamera steht seitlich, etwa auf Augenhöhe. Der Horizont liegt im oberen Drittel, die Figuren nehmen ein Drittel
  (Flur) bis ein Viertel (Hütte außen) der Bildhöhe ein.
- Der Blick wird über Licht geführt:
  - Blockhütte innen (0:16): Lichtkeil aus dem Fenster auf das blutige Sofa
  - Flur (3:21): warme Wandleuchten auf dunkelgrünem Grund, die Türen mit den Hotspots stehen genau in diesen Lichtinseln
  - Dach (2:27): helle, flache Tagesfarben, dunkle Konturen nur an Figuren und Requisiten
- Ausgänge sind nicht eigens markiert. Man erkennt sie an Türen und Bildrändern und am Namen am Zeiger („Locked Door“, 1:43).
- **Kleiner Bildschirm:** Der Flur bleibt lesbar, weil es wenige, große Formen gibt und die Figur vor einer hellen Lichtinsel steht.
- Unsere Palma ist dichter und dunkler. Mit dem Randlicht aus dem Trailer-Vergleich steht Marko jetzt klar vor dem
  Hintergrund. Die Dichte bleibt Absicht.

### Figuren und Animation

- **Proportionen:** etwa 6 Köpfe hoch, kräftige Silhouetten, eine Signalfarbe pro Figur (türkises Haar, rotes Tuch).
- **Fußkontakt:** Schatten unter den Füßen; im Flur Überdeckung durch den Türrahmen (Rachel im Türspalt, 4:48–8:39).
- **Wer spricht:**
  - Im Gespräch steht das runde Porträt auf der Seite des Sprechers. Die Heldin ist immer links, das Gegenüber immer rechts.
  - Während der Antwortwahl stehen **beide** Porträts (5:07, 6:20, 7:28).
  - Bei Wechseln blendet das Porträt weich über (0:59,5; 6:12,4).
- **Bei uns:** Das Brustbild steht schon auf der Seite des Sprechers, bezogen auf das Gegenüber. Die Sprechermarke aus dem
  Trailer-Vergleich zeigt im Bild, wer spricht. Bei der Antwortwahl stand **nur das Gegenüber** oben. Man sah nicht, wer fragt.

### HUD, Zeiger und Hotspots

- **Dauerhaft sichtbar:** nur ein halbtransparentes Taschensymbol unten links (~6 % der Breite, 0:20).
- **Bei Bedarf:**
  - Inventarleiste, sobald der Zeiger an den unteren Rand fährt (1:00, 2:10)
  - Name des Objekts direkt am Zeiger („Sofa“, „Cupboard“, „Locked Door“)
  - Rauten über allen Hotspots (1:01; *Vermutung:* per Taste)
- **Ablauf einer Interaktion (4:17–4:19):**
  1. Visitenkarte in der Leiste wählen; der Name steht über dem Feld.
  2. Das Kartenbild hängt am Zeiger, und alle Stellen im Bild bekommen eine Raute.
  3. Über dem Briefschlitz steht „Use Eileen's Card on Mail Slot“ direkt über dem Ziel.
  4. Nach dem Klick kommentiert die Heldin, und eine Stimme hinter der Tür antwortet.
- **Bei uns vorher:**
  - Gegenstand anklicken, Menü „Benutze / Schau an“, dann „Benutze“.
  - Danach stand „Benutze Brunos Schlüsselring mit …“ nur unten in der Leiste.
  - Am Zeiger war nichts zu sehen: dasselbe Fadenkreuz wie ohne Gegenstand.
  - Über Ausgängen erschien sogar der Gehpfeil, obwohl der Klick den Gegenstand benutzt.
- **Touch:**
  - Kein Schweben. Die Information kommt über die Aktionsleiste: Ein Tipp auf den Gegenstand zeigt seine Aktionen.
  - Die Satzzeile zeigt nach dem Tipp den ganzen Satz.
  - Der Knopf „Zeigen“ markiert alle Stellen.
  - Die Rauten auf allen Zielen, sobald man einen Gegenstand hält, übernehme ich **nicht**. Touch-Konzept K13 legt fest:
    keine zusätzliche Hervorhebung bei Gegenstandswahl, die Szene bleibt pixelgleich. „Zeigen“ steht dafür jederzeit bereit.

### Inventar und Gegenstände

Was das Video zeigt:

- **Öffnen:** Zeiger an den unteren Rand oder auf die Tasche (1:00,3; 2:10,6). Die Leiste liegt über dem unteren ~13 %
  des Bildes, die Szene bleibt zu ~87 % sichtbar.
- **Anordnung:** 10 Felder mit Pfeilen links und rechts. Die Gegenstände sind fotorealistisch gemalt, etwa 30 px hoch
  bei 360 px Bildhöhe. Kein Rahmen um das einzelne Feld.
- **Auswahl:** Das Feld wird heller hinterlegt (3:52), der Name erscheint über dem Feld.
- **Untersuchen:** Die Heldin spricht mit Porträt („It's Eileen's business card …“, 3:52). Danach trägt sie eine
  Telefonnummer ins Notizbuch ein, unvollständig: „Eileen Office 555-“ (4:01).
- **Anwenden:** wie oben beschrieben (4:17–4:19).
- **Kombinieren:** Zwei Gegenstände miteinander zu benutzen, **zeigt das Video nicht**.

Bei uns:

- Die Leiste ist immer offen (Desktop unten ~28 %, Telefon eine Reihe). Das bleibt bewusst so (Touch-Konzept, viele
  Gegenstandsrätsel).
- Auswahl: Feld hinterlegt, Menü am Feld.
- Kombinieren: Gegenstand auf Gegenstand in der Leiste.

### Dialog und Text

- **Kasten:** dunkler, halbtransparenter Streifen oben, vom Porträt bis etwa 2/3 der Bildbreite, 1 bis 3 Zeilen,
  helle Pixelschrift ohne Rahmen.
- **Porträt:** rund, Durchmesser ~40 % der Bildhöhe, silberner Schmuckrahmen, ragt in die obere Szenenecke.
  Gesichter und Hände der Figuren im Bild bleiben frei, weil sie in der unteren Hälfte stehen.
- **Antworten:** kompakter Kasten unten rechts der Mitte, nahe bei den Figuren (~50 % × 25 % des Bildes), 4–5 Zeilen
  mit Rauten als Aufzählungszeichen, „Return“ als letzte Zeile.
  - Die gewählte Zeile blendet aus, während sie oben als Satz der Heldin erscheint (6:20,6 → 6:22).
- **Themen:** Das Notizbuch dient im Gespräch als Themenwahl (5:07), beide Porträts bleiben stehen.
- **Ohne Porträt:** Stimmen ohne sichtbare Figur stehen als kurzer Text über der Tür bzw. dem Kopf („Who is it?“, 3:31;
  „*Muffled voices*“, 0:16).
- **Weiterklicken:** im Video nicht erkennbar (*Vermutung:* Klick oder Zeitablauf).

Bei uns:

- Lange deutsche Sätze brauchen den breiten Kasten mit bis zu drei Zeilen. Das Notizbuch-Fragen gibt es schon
  („Nach etwas aus dem Notizbuch fragen …“).
- Auf dem Telefon quer bedeckt die HTML-Antwortliste (6 Zeilen à 44 CSS-px) rund 70 % der Szene (`vn2_wahl_phone.png`).
  Das ist der Preis großer Tippflächen. Das Video zeigt, wie viel ruhiger eine kompakte Liste wirkt.

### Atmosphäre und Rückmeldung

- **Bewegung:** Lichtkeile, Staub im Licht der Hütte, Abblenden auf Schwarz zwischen Orten (0:10–0:12, 3:15–3:18),
  weiche Überblendungen von Porträts, Inventar und Notizbuch (2:11,3; 6:12,4).
- **Spielerische Funktion:** Die Lichtinseln im Flur sind zugleich die Orte der Hotspots, das Licht ist Wegweiser.
  Das Notizbuch füllt sich sichtbar mit neuen Einträgen und zeigt so den Fortschritt.
- **Ton:** nicht beurteilbar, keine Tonspur.

## 3. Vergleichstabelle

| Zeitstempel und Beobachtung | Wirkung beim Spielen | Aktueller Stand in unserem Spiel | Konkrete Änderung | Betroffene Szene, Datei oder Asset |
|---|---|---|---|---|
| 4:17–4:18: Kartenbild hängt am Zeiger, „Use … on Mail Slot“ steht über dem Ziel | Man sieht, was man in der Hand hat, und liest die Handlung dort, wo man hinschaut | Fadenkreuz wie immer, Satz nur unten in der Leiste, über Ausgängen sogar Gehpfeil | **Umgesetzt:** Gegenstandsbild am Zeiger, ganzer Satz über dem Ziel, kein Gehpfeil mit Gegenstand (nur Maus; Touch nach K13 unverändert) | `game/src/06_ui.js` (`pendingOn`, `drawPending`, `drawCursor`); Palma: Schlüsselring → Treppe |
| 5:07, 6:20, 7:28: bei der Antwortwahl beide Porträts, Heldin links, Gegenüber rechts | Man sieht in jedem Moment, wer fragt und wer antwortet | Nur das Gegenüber oben | **Umgesetzt:** Brustbild der gespielten Figur auf der Gegenseite während der Antwortwahl (Desktop und Telefon) | `game/src/06_ui.js` (`drawConv`); alle Gespräche |
| 6:20–7:28: kompakte Antwortliste nahe den Figuren, gewählte Zeile blendet in den Satz über | Szene und Gesichter bleiben sichtbar | Telefon quer: Liste deckt ~70 % der Szene | **Vorschlag:** auf dem Telefon die Liste unten verankern, höchstens 4 Zeilen sichtbar, Rest blättern; Brustbilder bleiben frei | `game/src/07_subs.js` (HTML-Liste), Breitbild-Layout |
| 3:31, 3:37: Stimme hinter der Tür steht an der Tür | Man hört die Quelle im Bild | Stimmen ohne Figur oben mittig (`drawSpeechVoice`) | **Vorschlag:** Stimmen mit `opt.at` (Hotspot) über ihrer Quelle verankern, z. B. Telefon in der Palma, Klopfen an Ružas Tor (K5) | `06_ui.js`, Szenen mit Off-Stimmen |
| 2:13, 4:01: Notizbuch mit Reiter „Aufgaben“, Einträge füllen sich sichtbar | Man weiß jederzeit, was offen ist | Notizen nach Fällen gruppiert, Hinweise über Mala | **Vorschlag:** Reiter „Offen“ mit den aktuellen Aufgaben aus dem Hinweissystem, ohne Lösungen | `game/src/06_ui.js` (Notizbuch), `15_hints_*.js` |
| 4:17,6: Rauten auf allen Stellen, sobald ein Gegenstand gewählt ist | Touch-freundlich, aber zeigt auch ungefragt alle Stellen | „Zeigen“-Knopf markiert alle Stellen auf Wunsch | **Keine Änderung:** K13 (keine zusätzliche Hervorhebung bei Gegenstandswahl) | – |
| 1:00, 2:10: Inventar nur am unteren Rand | Mehr Bild | Leiste immer sichtbar | **Keine Änderung:** bewusste Abweichung (Touch, viele Gegenstandsrätsel) | – |
| 0:59,5; 6:12,4: Porträts blenden weich über | Ruhigere Sprecherwechsel | Harte Wechsel | **Vorschlag:** 150 ms Überblendung beim Brustbildwechsel, abschaltbar mit „Bewegung reduzieren“ | `06_ui.js` (`drawBust`) |

### Die fünf wertvollsten Änderungen, in dieser Reihenfolge

1. **Gegenstand am Zeiger und Satz am Ziel** (umgesetzt). Gegenstandsrätsel sind der Kern jedes Kapitels.
   Wer nicht sieht, was er hält, klickt ins Leere. Kostet nichts an Grafik und hebt nichts hervor.
2. **Beide Gesichter bei der Antwortwahl** (umgesetzt). Gespräche sind der größte Teil des Spiels. Die Antwortwahl ist der
   Moment, in dem der Spieler handelt, und dort fehlte bisher die eigene Figur.
3. **Kompaktere Antwortliste auf dem Telefon.** Großer sichtbarer Gewinn. Braucht aber Abwägung mit den Tippflächen und
   Tests auf mehreren Geräten, deshalb als Nächstes.
4. **Stimmen an ihrer Quelle.** Ein klarer Gewinn an wenigen Stellen, besonders in Kapitel 5 (Klopfen am Tor).
5. **Reiter „Offen“ im Notizbuch.** Hilft beim Wiedereinstieg, berührt aber die Hinweisbalance (Gilbert-Analyse).
   Darum zuletzt und sorgfältig.

Die Reihenfolge folgt dem Gedanken: Erst kommt, was in jeder Minute Spielzeit hilft und nichts an der Rätselbalance ändert,
dann Layoutfragen mit Geräteabwägung, zuletzt was die Hinweisbalance berührt.

## 4. Umsetzung in der Palma-Lobby

Ablauf, auf beiden Seiten gleich und über die echte Bedienung:

1. Bruno antippen bzw. anklicken, „Rede mit“, warten bis die Antwortliste steht.
2. Brunos Schlüsselring wählen (Desktop: Klick, Menü „Benutze“; Touch: ein Tipp).
3. Auf die „Treppe zum Salon“ zeigen bzw. tippen.
4. Marko geht in den Salon (Rätselschritt erfüllt).

| Bild | Inhalt |
|---|---|
| `spielvideo_vergleich/vn2_wahl_desk.png` | Antwortwahl Desktop: vorher nur Bruno, nachher Marko links und Bruno rechts |
| `spielvideo_vergleich/vn2_wahl_phone.png` | dasselbe auf dem Telefon quer (HTML-Liste) |
| `spielvideo_vergleich/vn2_hand_desk.png` | Schlüsselring in der Hand über der Treppe: vorher Gehpfeil ohne Gegenstand, nachher Schlüsselbild am Zeiger und „Benutze Brunos Schlüsselring mit Treppe zum Salon“ über dem Ziel |
| `spielvideo_vergleich/vn2_salon_desk.png` | Ergebnis: in beiden Fassungen im Salon |
| `spielvideo_vergleich/nachher_phone_hand.png` | Touch mit gewähltem Schlüsselring: Szene unverändert (K13), Aktionsleiste wie bisher |

## Testbericht

| Prüfung | Ergebnis |
|---|---|
| Ablauf oben, Desktop/Maus, vorher und nachher | Antwortliste erreicht, „Benutze“ über das Menü, Treppe → Salon, keine Skriptfehler |
| Ablauf oben, Telefon quer/Touch, vorher und nachher | „Welches?“ → Bruno → „Rede mit“, Antwortliste (HTML) erreicht, Schlüsselring mit einem Tipp gewählt, Tipp auf Treppe → Salon, keine Skriptfehler |
| Durchlauf Kapitel 1 (`game/tools/walkthrough.js`) | DURCHLAUF OK bis zum Abspann, keine JS-Fehler |
| Regression (`qa/regress/run.js`) | 42/42 OK |
| UI-Tests `qa/ui/phase1–5.js`, darunter K13 (Szene pixelgleich mit und ohne Gegenstandswahl auf Touch) | Phase 2–5: 90/90, 52/52, 92/92, 31/31 (K13 bestanden). Phase 1: 32/33 im ersten Lauf, der bekannte localStorage-Wackler beim Hochformat-Hinweis; Wiederholung 33/33 |

## Was sich für das ganze Spiel übernehmen lässt

- **Gegenstand am Zeiger, Satz am Ziel.** Gilt schon überall, in jedem Raum und Kapitel. Auf Touch bleibt es bei
  Aktionsleiste und „Zeigen“.
- **Beide Gesichter bei der Antwortwahl.** Gilt schon in allen Gesprächen. Wo die gespielte Figur kein Brustbild hat,
  bleibt es beim Gegenüber.
- **Regel für Hervorhebungen.** Alles, was das Video ungefragt markiert, bleibt bei uns auf den Knopf „Zeigen“ beschränkt (K13).
- **Gestaltungsmaß aus dem Video für weitere Arbeiten:**
  - Szene bleibt bei offenen Elementen zu mindestens 60 % sichtbar.
  - Gesichter im Bild werden nicht verdeckt.
  - Eine Stimme steht dort, wo sie herkommt.

# Redesign Inventar, Gespräche, Grafik nach dem Vorbild aus dem Spielvideo

Stand: 5. Dezember 2026. Referenz ist dasselbe Spielvideo wie in `SPIELVIDEO_VERGLEICH.md` (8:39 min, ohne Ton; *Vermutung:* „Kathy Rain 2“).
Fremde Videobilder liegen nicht im Repo. Stellen im Video stehen hier als Zeitstempel. Alle Bilder unter `design/redesign_kathy/`
stammen aus unserem Spiel.

Probeszene: Hotel Palma, Lobby, Kapitel 1 nachts, mit dem Spielstand `qa/regress/fixtures/k1_54_tanzfoto.json` (Tanzfoto hängt noch
an der Wand). Zweite Szene mit anderem Bildaufbau: Kafana, Kapitel 2, mit Lejla (`qa/ui/phase6.js`).

Unverändert geblieben sind Geschichte, Rätsellogik, Dialogzweige, deutsche Texte und das Spielstandformat. Es gibt keine neuen Felder
in `GS`, außer Schlüsseln in `GS.seen`, die ältere Stände einfach nicht haben. Touch-Konzept K13 gilt weiter: Hält man einen
Gegenstand, wird nichts zusätzlich markiert, und auf Touch bleibt die Szene pixelgleich (geprüft in `qa/ui/phase5.js`).

## 1. Ausgangslage

### Video: Spielszenen und Zwischenbilder

| Zeit | Inhalt | Art |
|---|---|---|
| 0:00–0:10 | Büro, Gespräch, Inventarleiste offen | Spielszene |
| 0:10–0:15 | Abblende, Reisebildschirm | Zwischenbild |
| 0:15–1:50 | Blockhütte: Hotspots, Inventar; 0:18–0:54 belauschtes Gespräch ohne Eingriff | Spielszene, teils ohne Eingriff |
| 2:09–2:21 | Notizbuch mit drei Reitern | Spielszene |
| 2:27–3:15 | Dach, Untersuchungen | Spielszene |
| 3:18–8:39 | Hotelflur: Karte in den Briefschlitz (4:17–4:19), Gespräch mit Rachel (5:07–8:39) | Spielszene; Tür öffnet 4:45–4:50 wohl geskriptet (*Vermutung*) |

### Im Video nicht gezeigt, also nicht überprüft

- Zwei Gegenstände miteinander kombinieren.
- Wie man im Gespräch weiterklickt (Klick oder Zeitablauf).
- Ob schon gefragte Themen markiert werden.
- Was nach einem Fehlversuch mit dem gehaltenen Gegenstand passiert.

Für diese Punkte ist unsere Lösung eigene Arbeit und keine Nachbildung.

### Vier Zustände, gleicher Spielstand, gleiche Auflösung

Desktop 1280×800 mit Maus, Telefon quer 844×390 mit Touch (iPhone 13 emuliert). Die Bögen mit Vorher und Nachher nebeneinander:

- Desktop: `redesign_kathy/vn_desktop.png`
- Telefon: `redesign_kathy/vn_telefon.png`
- Einzelbilder: `vorher_*` und `nachher_*`

| Zustand | Inhalt |
|---|---|
| 1 Erkunden | Lobby, Tanzfoto an der Wand |
| 2 Inventar | Tanzfoto in der Leiste gewählt |
| 3 Figur spricht | Bruno sagt „Danica.“, nachdem Marko ihm das Foto gezeigt hat |
| 4 Antwortwahl | Gespräch mit Bruno, sechs Antworten |

### Gemeinsame Bausteine

- **Leiste** (`06_ui.js` `drawInv`; Breitbild `WIDE`): Felder, Satzzeile, Knöpfe.
- **Gegenstand in der Hand:** `E.pending`, `pendingOn`, `drawPending`.
- **Menü am Feld bzw. Aktionsleiste:** `openPop`/`drawPop` auf dem Desktop, `07_bar.js` auf Touch.
- **Brustbild mit Satz:** `drawSpeechBust`.
- **Antwortliste:** auf dem Desktop `drawChoices` im Canvas, auf Touch die HTML-Liste in `07_subs.js`.
- **Licht:** `M.light`, `lightsFor`, `room.rims`.

Alle Änderungen sitzen in diesen Bausteinen und gelten deshalb in jedem Raum.

## 2. Klicks und Tipps, um einen Gegenstand zu benutzen

Gezählt im Abnahmeablauf (`flow.js`, bewusste Klicks und Tipps, ohne Laufen).

| Handlung | Desktop vorher | Desktop nachher | Telefon vorher | Telefon nachher |
|---|---|---|---|---|
| Foto nehmen (Szene, „Nimm“) | 2 | 2 | 2 | 2 |
| **Foto Bruno zeigen** | **3** (Feld, „Benutze“, Bruno) | **2** (Feld, Bruno) | **3** (Feld, Bruno, „Welches?“ Bruno) | **2** (Feld, Bruno) |
| Mit Bruno reden | 2 | 2 | 3 | 3 (das „Welches?“ beim Reden bleibt laut Touch-Konzept T01) |

Nach einem Fehlversuch braucht ein zweiter Versuch vorher wieder 3 Klicks. Nachher reicht 1, weil der Gegenstand in der Hand bleibt.

## 3. Was sich geändert hat

### Inventar

Der Ablauf: öffnen → erkennen → wählen → Ziel sehen → benutzen.

- **Ein Klick nimmt den Gegenstand in die Hand.** Es gibt kein Menü dazwischen und nichts zu schließen.
  - Auf dem Desktop stehen Name und die übrigen Handlungen („Schau an“, „Kombiniere“ usw.) als kleine Knöpfe in der Satzzeile der
    Leiste und nicht mehr über der Szene.
  - Ein Klick in die Szene benutzt den Gegenstand dort.
- **Sichtbar gehalten:** Das Bild hängt am Zeiger, der ganze Satz steht über dem Ziel. Auf Touch zeigt die Satzzeile den Satz, und das
  Feld bleibt hinterlegt.
- **Abbrechen:** Rechtsklick, Esc, derselbe Gegenstand noch einmal oder ein Klick ins Leere.
- **Rückmeldung und neuer Versuch:**
  - Hat ein Ziel keine Antwort auf genau diesen Gegenstand, bleibt er in der Hand. Feld und Zeigerbild wackeln 0,4 s; mit
    „Bewegung reduzieren“ entfällt das Wackeln.
  - Bei einem Treffer ist die Hand leer.
  - Beides gilt auch für Gegenstand auf Gegenstand.
- **Ansehen, Kombinieren, Benutzen und Zeigen** bleiben erhalten. Zeigen ist Benutzen an einer Figur.
- **Figur direkt getroffen:** Mit einem Gegenstand in der Hand fragt der Finger nicht mehr „Welches?“. Das gilt für jede Figur und
  jeden Gegenstand und verrät deshalb keine Lösung.
- **Volle Leiste:** Mit 6+ Gegenständen und Blättern geprüft (`phase6`: Kombinieren mit Schlüsselring und Kurbel). Die Knöpfe passen
  in die Satzzeile; sind sie zu lang, steht ein kleiner Kasten über dem Feld.

### Gespräche

NPC-Satz, Wahl und Übergang sind drei getrennte Momente.

- **Satz:**
  - Der Kasten hängt am Brustbild des Sprechers und ist so breit wie der Text. Er ist durchscheinend und hat eine Kante in der Farbe
    des Sprechers.
  - Der längste deutsche Satz in Palma passt mit 4 Zeilen neben das Brustbild (`phase6`, `p6_desk_lang.png`).
- **Beleg im Bild:** Zeigt Marko etwas, liegt das Bild während der Antwort unter dem Satz. Man sieht, worauf die Figur reagiert
  (`nachher_*_3_spricht.png`).
- **Wahl:**
  - Beide Brustbilder bleiben stehen.
  - Auf dem Telefon ist die Liste so breit wie die längste Antwort, höchstens 74 % der Szene. Sie steht auf der Seite gegenüber dem
    Gegenüber.
  - Höchstens 4½ Zeilen sind sichtbar; die halbe Zeile zeigt, dass es weitergeht. Zeilen sind ≥ 44 CSS-px hoch.
  - Geprüft mit der größten Antwortmenge, 9 Antworten (`p6_phone_liste9.png`).
- **Kein Durchklicken:** Die Sperre von 450 ms nach dem Erscheinen der Liste bleibt. Ein Klick, der den Satz beendet, kann keine
  Antwort wählen (`phase6`).
- **Themenzustand:**
  - *neu*: kleiner Bernsteinpunkt.
  - *gefragt*: gedämpft.
  - *wieder wichtig*: „Nach etwas aus dem Notizbuch fragen …“ mit Bernsteinpfeil, sobald seit dem letzten Fragen neue Notizen
    dazugekommen sind (`GS.seen['askN:<Figur>']`).
  - Gleiche Zeichen im Canvas und in der HTML-Liste (`p6_desk_themen.png`).
- **Rollen:**
  - Das **Inventar** enthält Dinge in der Hand: benutzen, zeigen, kombinieren, ansehen.
  - Das **Notizbuch** enthält, was Marko weiß. Im Gespräch fragt man darüber nach.
  - Die **Themen** sind die Antwortliste mit ihrem Zustand.
  - Ein Beweisstück zeigt man aus dem Inventar, ein Wissen fragt man aus dem Notizbuch ab.

### Grafik Palma (Lobby)

- **Blickpunkt und Licht:**
  - Die warme Tischlampe in der Mitte bleibt der Blickpunkt.
  - Das Tanzfoto bekommt eine eigene Bilderleuchte und eine Lichtinsel im sonst dunklen linken Drittel. Licht dient als Wegweiser
    wie im Flur bei 3:21.
- **Ausgänge** bleiben unverändert sichtbar: IZLAZ-Schild mit Tür, Treppe rechts, Rezeption.
- **Tiefe:** Vordergrundpalmen verdecken die Beine links; das ist gewollt.
- **Rätselobjekt:**
  - Rahmen aus Messing statt dunklem Holz.
  - Inventarbild und Wandbild kommen aus derselben Vorlage (`M.COUPLE_ROWS`): Hochformat, Messingrahmen, dunkler Anzug, helles Kleid.
  - Auf dem Telefon quer in echter Größe noch lesbar (`stilreferenz.png`, Felder 1–2).
- **Figuren:**
  - Ein dritter Randlichtpunkt an der Bilderleuchte gibt Marko im linken Drittel eine Kante.
  - Maßstab und Füße wurden in Einzelbildern beim Gehen geprüft (`figuren_gehen.png`): kein Schweben, Füße auf dem Boden.
  - Ob die Figur beim Gehen rutscht, lässt sich aus Standbildern nicht sicher sagen.
  - Stehen, Gehen, Drehen und Sprechen nutzen die vorhandenen Animationen aus `FIGUREN_LEBEN.md`.
- **Alles eigene Pixelkunst.**

### Stilreferenz

`redesign_kathy/stilreferenz.png` enthält fünf Felder mit Bildern aus unserem Spiel und je einer nachprüfbaren Regel:

1. Was man finden soll, bekommt eine Lichtquelle aus dem Raum, keine Raute. Messing ist die hellste Kante im Bilddrittel.
   Prüfmaß: lesbar auf dem Telefon quer in echter Größe.
2. Inventarbild = Szenenbild, nur größer: dieselbe Vorlage, Silhouette und zwei Merkmale.
3. Ein Klick nimmt den Gegenstand in die Hand. Die Szene bleibt frei, nach einem Fehlversuch bleibt die Hand voll, vorher wird nichts
   markiert.
4. Der Satz hängt am Gesicht, der Beleg liegt unter dem Satz.
5. Antwortliste: so breit wie nötig, höchstens ¾ der Szene, 4½ Zeilen, gegenüber dem Gegenüber, Themenzeichen.

### Orte, die davon am meisten hätten

Auswahl nach der Zahl der Gegenstände, die man im Raum aufnimmt (gezählt im Code). Die Bildprüfung je Ort steht noch aus.

| Ort | Datei | Aufnahmen im Code |
|---|---|---|
| Bahnhof | `rooms/stanica.js` | 5 |
| Skela links | `rooms/skela_l.js` | 5 |
| Terminal | `rooms/terminal.js` | 4 |
| Schutzraum | `rooms/skloniste.js` | 4 |
| Eishalle | `rooms/ledana.js` | 4 |
| Wohnung | `rooms/flat.js` | 4 |

Palma mit 9 Aufnahmen ist jetzt umgesetzt.

## 4. Verdeckte Szene je Zustand

Anteil an der Szenenfläche. HTML-Elemente sind gemessen (`getBoundingClientRect`, Schnitt mit der Szene). Canvas-Elemente sind aus
Pixelmaßen gerechnet (Szene 320×144 = 46 080 Spielpixel).

| Zustand | Desktop vorher | Desktop nachher | Telefon vorher | Telefon nachher | Was verdeckt wird |
|---|---|---|---|---|---|
| 1 Erkunden | 0 % | 0 % | 0 % | 0 % | – (Leiste unter bzw. neben der Szene) |
| 2 Inventar | 4,2 % Menü (gemessen) | 0 % (Knöpfe in der Leiste); Zeigerbild ≈ 0,6 % | 3,7 % Aktionsleiste (gemessen) | 3,7 % (gemessen) | vorher Boden vor der Rezeption; nachher nur, was unter dem Zeiger liegt |
| 3 Figur spricht | ≈ 9,8 % (Brustbild + Kasten, deckend) | ≈ 11,5 % (mit Belegkarte; Kasten durchscheinend) | wie Desktop | wie Desktop | oben rechts: Treppe, Fenster; nachher halb das IZLAZ-Schild, das man durch den Streifen sieht |
| 4 Antwortwahl | ≈ 15,6 % (zwei Brustbilder; Liste in der Leiste) | ≈ 15,6 % | 64,3 % Liste (gemessen) + Brustbilder | **24,3 %** Liste (gemessen) + Brustbilder | vorher Brunos Oberkörper und fast der ganze Raum; nachher linke Raummitte, beide Gesichter frei |

## 5. Zuordnung: Stelle im Video → Entscheidung

| Video | Beobachtung | Entscheidung bei uns | Umsetzung |
|---|---|---|---|
| 4:17–4:19 | Kartenbild am Zeiger, Satz über dem Ziel, ein Klick zum Benutzen | Ein Klick nimmt in die Hand, kein Menü dazwischen; Bild am Zeiger, Satz am Ziel | `06_ui.js` Feldklick, `openPop` (soft), `pendingOn` |
| 4:17,6 | Rauten auf allen Zielen beim Halten | **nicht übernommen** (K13); „Zeigen“-Knopf auf Wunsch | – |
| 3:52 | Feld hell, Name über dem Feld; Ansehen spricht mit Porträt | Name und „Schau an“ in der Satzzeile der Leiste | `openPop` soft, `drawPop` |
| 1:00, 2:10 | Leiste nur am unteren Rand | **bewusst abweichend:** Leiste bleibt stehen (Touch, viele Gegenstandsrätsel); dafür 0 % Szene im Zustand 2 | – |
| nicht gezeigt | Kombinieren, Fehlversuch | eigene Lösung: Gegenstand bleibt nach Fehlversuch in der Hand und wackelt | `useKeep`, `missDx`, `E.lastUse` |
| 5:07, 6:20, 7:28 | Bei der Wahl beide Porträts | beibehalten | `drawConv` |
| 6:20–7:28 | kompakte Liste nahe den Figuren, ~50 % × 25 % | Telefon: Breite nach Inhalt, ≤ 74 %, 4½ Zeilen, Gegenseite zum Gegenüber; 64 % → 24 % | `07_subs.js` `geo`/Layout |
| 6:20,6 → 6:22 | gewählte Zeile wird zum Satz der Heldin | vorhanden (Zeile wird Markos Satz); Sperre 450 ms gegen Durchklicken | `DLG_LOCK` |
| Gespräch allgemein | Porträt in der Ecke, Text daneben, 1–3 Zeilen, halbtransparent | Kasten am Brustbild, Breite nach Text, durchscheinend, Kante in Sprecherfarbe | `drawSpeechBust` |
| 5:07 | Notizbuch als Themenwahl im Gespräch | beibehalten („Nach etwas aus dem Notizbuch fragen …“) und mit Zeichen für „wieder wichtig“ ergänzt | `optState`, `shownNotes`, `menuLoop` |
| nicht gezeigt | Themenzustand gefragt/neu | eigene Lösung: Punkt / gedämpft / Pfeil | `drawChoices`, `07_subs.js` CSS |
| 4:20 ff. | Figur antwortet auf das Gezeigte | Belegkarte unter dem Satz, solange die Antwort läuft | `drawEvidence`, `E.evidence` |
| 3:21 | Lichtinseln = Orte der Hotspots | Bilderleuchte und Lichtinsel am Tanzfoto | `rooms/art/palma.js`, `rooms/palma.js` |
| Inventar 1:00 | Gegenstände gemalt, gut erkennbar | neues Tanzfoto-Bild aus derselben Vorlage wie das Wandbild | `10_items.js` (`photo2`, `M.COUPLE_ROWS`) |

## 6. Abnahmetest

Telefon quer 844×390, Touch, Hotspot-Hinweise aus (der Knopf „Zeigen“ wird nie gedrückt). Ablauf aus `flow.js`, mit Ergebnis
im Nachher-Build:

1. Tanzfoto in der Lichtinsel sehen (`nachher_phone_1_erkunden.png`) → antippen → „Nimm“: Foto im Inventar.
2. Foto in der Leiste antippen (in der Hand) → Bruno antippen: keine Nachfrage.
3. Bruno sagt **„Danica.“**. Sein Brustbild mit Gesicht steht rechts, das Foto liegt unter dem Satz (`nachher_phone_3_spricht.png`).
   Die Einsicht `c3.ins.danica` ist gesetzt.
4. Mit Bruno reden → Antwortliste mit 6 Antworten. Beide Gesichter sind frei, die Liste deckt 24 % (`nachher_phone_4_wahl.png`).
5. Keine JS-Fehler.

Auf dem Desktop läuft derselbe Ablauf. Vorher hat er ebenfalls funktioniert, aber mit mehr Klicks und ohne Beleg im Bild.

## 7. Prüfbericht

**Nur Browser-Emulation.** Es gab keinen Test auf einem echten Gerät. Telefon heißt Chromium mit dem Playwright-Profil „iPhone 13“ quer
(844×390, Touch, dpr 3); Desktop heißt Chromium 1280×800 mit Maus. Hover wird auf Touch nie gebraucht: Alle Touch-Prüfungen laufen
mit `tap`. Offen für echte Geräte: Daumenreichweite der Liste, Wackeln bei 120 Hz, Lesbarkeit der Belegkarte bei Sonnenlicht.

| Prüfung | Ergebnis |
|---|---|
| `node qa/regress/run.js` | 42/42 OK |
| `node qa/runwalk.js` (Musterlösung K1–K5) | DURCHLAUF OK, keine JS-Fehler (`node qa/runwalk.js game/tools/walkthrough.js`) |
| `qa/ui/phase1.js` … `phase5.js` | 33/33, 90/90, 52/52, 92/92, 32/32 |
| `qa/ui/phase6.js` (neu, Redesign) | 26/26 |
| Abnahmeablauf `flow.js`, vorher und nachher, Desktop und Telefon | alle Schritte erreicht, keine JS-Fehler |

`phase6.js` prüft:

- Desktop:
  - Gegenstand in der Hand, Knöpfe in der Leiste.
  - Fehlversuch an den Palmen: Gegenstand bleibt in der Hand.
  - Treffer bei Bruno: Beleg sichtbar, Satz rechts, Einsicht gesetzt.
  - Fehlversuch beim Kombinieren: Gegenstand bleibt in der Hand.
  - Rechtsklick bricht ab.
  - „Schau an“.
  - Längster Satz.
  - Sperre von 450 ms.
  - Themenzeichen.
- Telefon:
  - 2 Tipps zum Zeigen.
  - Kein „Welches?“ bei direktem Treffer auf eine Figur.
  - Beleg sichtbar.
  - Liste mit 9 Antworten: ≤ 74 % breit, ≤ 4½ Zeilen, Zeilen ≥ 44 px.
- Kafana mit Lejla als zweite Szene: Fehlversuch hält den Gegenstand, das Gespräch erreicht die Wahl.

## 8. Geänderte Dateien und Bilder

| Datei | Änderung |
|---|---|
| `game/src/05_engine.js` | `E.lastUse` (Treffer oder nicht) für Benutzen und Kombinieren, `E.evidence` beim Zeigen an Figuren, `shownNotes`, `askN`-Merker |
| `game/src/06_ui.js` | Feldklick → Hand, weiches Menü in der Satzzeile, Abbrechen, `useKeep`/`useOn`, Wackeln, kein „Welches?“ bei Figuren, Themenzustand, Satzkasten am Brustbild, Belegkarte |
| `game/src/07_subs.js` | Telefon-Antwortliste nach Inhalt, Gegenseite, 4½ Zeilen, Themenklassen |
| `game/src/10_items.js` | `M.COUPLE_ROWS`, neues Bild `photo2` (Tanzfoto) |
| `game/src/rooms/art/palma.js` | Messingrahmen, Bilderleuchte, Lichtinsel Tag und Nacht |
| `game/src/rooms/palma.js` | drittes Randlicht |
| `qa/ui/phase5.js` | Erwartung an den Feldklick mit der Maus angepasst |
| `qa/ui/phase6.js` | neu (Redesign-Prüfungen) |
| `qa/regress/fixtures/k1_54_tanzfoto.json` | neu (Stand vor dem Nehmen des Fotos) |
| `web/index.html`, `web/sw.js` | Build |
| `design/redesign_kathy/` | Stilreferenz, Vorher/Nachher-Bögen, 4 Zustände × 2 Geräte × vorher/nachher, Kafana, Figuren beim Gehen |

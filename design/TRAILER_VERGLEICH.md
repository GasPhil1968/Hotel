# Trailer-Vergleich „Lost Key – The Path of Illumination“ ↔ „Die Stillen“

Stand: 5. Dezember 2026 · Probeszene: Hotel Palma, Lobby (Kapitel 1, Nacht, Bruno an der Portiersloge)

Bilder aus dem fremden Trailer liegen bewusst nicht im Repo (das Repo ist öffentlich). Stellen im Trailer
werden über Zeitstempel benannt. Alle Bilder unter `design/trailer_vergleich/` stammen aus unserem Spiel.

## 1. Material

**Trailer** (~31 s, 1920×1080, ohne Tonspur). Ich habe alle 0,5 s ein Einzelbild herausgezogen und an den Schnitten
in voller Auflösung ausgeschnitten.

| Zeit | Inhalt | Art |
|---|---|---|
| 0–2,5 s | Titel/Logo | Montage |
| 3–8 s | Gespräch in einem Büro: Text in Figurenfarbe frei über dem Kopf des Sprechers, kein Kasten | Spielszene |
| 8–10 s | Held kniet an einer Leiche (eigene Interaktionsanimation) | Spielszene |
| 9,5 s | dunkle Vordergrundkante links (Wandstück) | Spielszene |
| 10–12 s | zweites Gespräch, Text wieder über dem jeweiligen Sprecher, Farbe wechselt mit dem Sprecher | Spielszene |
| 15,5 s | Überblendung zur nächsten Szene | Schnitt (Vermutung: auch im Spiel als Raumwechsel) |
| 16–17 s | Lampe als Vordergrundsilhouette, Gespräch über dem Sprecher | Spielszene |
| 17,5–19 s | Zeiger über einer Tür wird zum Pfeil „>“, unten erscheint der Name „door“ | Spielszene |
| 21,5 s | Überblendung in einen Keller | Schnitt |
| 22–29 s | Kamerafahrten, Logo, Plattformen | Montage |

Die Figuren sind etwa ein Fünftel der Bildhöhe groß. Der Held trägt immer eine kräftig blaue Jacke mit rotem
Schlips, hat einen dunklen Umriss und hebt sich in jedem Raum klar ab. **Inventar**: Im Trailer wird es nie
geöffnet. Am oberen Rand liegt eine schmale Lasche. *Vermutung:* Sie öffnet das Inventar. Belegt ist das nicht.
**Ton**: Der Trailer hat keine Tonspur. Zu Spielton und Trailermusik lässt sich also nichts sagen.

**Unser Spiel**: Ich habe dieselbe Szene in der Hotel-Palma-Lobby über `qa/regress/fixtures/k1_55_bruno.json` aufgenommen,
einmal mit dem Build vor der Änderung und einmal danach. Beide Male auf dem Desktop (1280×800, Maus) und auf dem
Telefon quer (844×390, Touch).

## 2. Analyse

**Schauplätze und Bildaufbau.** Der Trailer gliedert jeden Raum in drei Ebenen: dunkler Vordergrund (Lampe,
Wandkante), heller Spielraum in der Mitte, Hintergrund. Das gibt Tiefe, ohne dass der Spielraum kleiner wird. Unsere
Räume sind dichter und stimmungsvoller (Palma: Lampe, Schachbrettboden, Schnee im Fenster). Eine eigene
Vordergrundebene gibt es aber nur in einzelnen Mostar-Räumen.

**Figuren und Animation.** Der Trailer setzt auf Lesbarkeit: gesättigte Kleidung, klarer Umriss, eine eigene
Animation, wenn der Held mit etwas Tiefem umgeht (Knien). Bei uns hat Marko Lampenlicht nur in Mostar
(`M.k3LightsAt`). In der dunklen Palma-Lobby verschwindet er fast im Hintergrund (Bild `vn_marko.png`, links).

**HUD, Zeiger, Hotspots.** Der Trailer zeigt eine Art von Ziel schon am Zeiger: Über einem Ausgang wird er zum Pfeil.
Bei uns war es überall dasselbe Fadenkreuz. Ob ein Klick den Raum verlässt, sah man erst an der Beschriftung.
Touch hat kein Schweben. Dort zählen bei uns weiter die Tippmarke, die Aktionsleiste und die Beschriftung. Der
Pfeil ist ein Zusatz für die Maus, keine Voraussetzung.

**Inventar.** Der Trailer zeigt nur die Lasche oben und kein geöffnetes Inventar. Unseres liegt dauerhaft
sichtbar unten (Desktop) bzw. als Leiste (Telefon quer). Das bleibt eine bewusste Abweichung (UI_KONZEPT, TOUCH_UMSETZUNG):
Wir haben viele Gegenstände, Rätsel mit „Gegenstand auf …“ und Touch ohne Schweben. Ein verstecktes Inventar würde
bei uns mehr Tipps und schlechtere Auffindbarkeit bedeuten.

**Dialog und Text.** Im Trailer steht der Satz über dem Sprecher, sodass Blick und Ohr am selben Ort sind. Das funktioniert
dort mit kurzen englischen Zeilen. Unsere deutschen Sätze sind lang, und auf dem Telefon quer wäre Text über einer Figur am
Bildrand oft abgeschnitten oder zu klein. Deshalb behalten wir den Kasten oben links (gut lesbar) und das Porträt
(Gesicht, Stimmung). Was fehlte, ist die **Zuordnung im Bild**: In der Palma steht Bruno links, das Porträt ist
rechts. Die Lösung ist eine Sprechermarke über der sprechenden Figur.

**Atmosphäre und Rückmeldung.** Die Überblendungen (15,5 s, 21,5 s) machen Raumwechsel weich. Bei uns sind es harte
Schnitte bzw. die Kino-Blenden in den Filmszenen. Zum Ton lässt sich ohne Tonspur nichts vergleichen. Unser Spielton
(Raumklang, Schritte, Stimmen) bleibt unverändert.

## 3. Vergleichstabelle

| Zeitstempel und Beobachtung | Wirkung beim Spielen | Aktueller Stand in unserem Spiel | Konkrete Änderung | Betroffene Szene, Datei oder Asset |
|---|---|---|---|---|
| durchgehend: Held mit kräftiger Kleidung und dunklem Umriss, immer lesbar | Man findet die eigene Figur sofort und plant Wege ohne Suchen | Marko in dunklen Räumen (Palma nachts) kaum sichtbar | **umgesetzt:** allgemeines Randlicht `room.rims`; die Lampe zeichnet eine warme Kante auf Markos Lampenseite, das Fenster eine kühle | `game/src/06_ui.js`, `game/src/rooms/palma.js` |
| 3–8 s, 10–12 s, 16–17 s: Text über dem Sprecher in Figurenfarbe | Man weiß ohne Suchen, wer spricht | Kasten oben links, Porträt oben rechts, weit weg vom Sprecher | **umgesetzt:** blinkende Sprechermarke in Figurenfarbe über der sprechenden Figur; Kasten und Porträt bleiben (lange deutsche Sätze, Telefon quer) | `game/src/06_ui.js` (`speakerMark`, `drawSpeechBust`) |
| 17,5–19 s: Zeiger über der Tür wird zum Pfeil | Ausgänge erkennt man vor dem Klick; weniger versehentliche Raumwechsel | Überall dasselbe Fadenkreuz | **umgesetzt:** Pfeil in Gehrichtung über Ausgängen (Maus); Touch unverändert über Beschriftung und Aktionsleiste | `game/src/06_ui.js` (`drawCursor`, `exitDir`, `exitArrow`) |
| 8–10 s: Held kniet an der Leiche | Handlung wirkt körperlich, Objekt wirkt gewichtig | Marko greift im Stehen auch nach Dingen am Boden | **Vorschlag:** Pose „knien/bücken“ für Hotspots unterhalb der Hüfte (`hs.low`) | Rig `game/src/02_rig.js`, Hotspots in `rooms/*.js` |
| 9,5 s, 16 s: Vordergrundsilhouetten | Tiefe ohne kleineren Spielraum | Nur in einzelnen Mostar-Räumen | **Vorschlag:** `room.fg`-Ebene mit dunkler Silhouette (Palma: Säule und Pflanze links) | `rooms/*.js`, Zeichnung in `06_ui.js` |
| 15,5 s, 21,5 s: Überblendung | Ruhige Raumwechsel | Harte Schnitte zwischen Räumen | **Vorschlag:** 250 ms Kreuzblende beim Raumwechsel, abschaltbar | Engine Raumwechsel |
| 0–31 s: Inventar nie offen (*Vermutung:* Lasche oben) | Mehr Bild, aber Gegenstände versteckt | Dauerhaft sichtbare Leiste | **keine Änderung**, bewusste Abweichung (Touch, viele Gegenstandsrätsel) | – |

### Die fünf wertvollsten Änderungen, in dieser Reihenfolge

1. **Randlicht** (umgesetzt). Wer die eigene Figur nicht sieht, kann nichts anderes wahrnehmen. Das betrifft jede
   Nachtszene und kostet keine neuen Assets.
2. **Sprechermarke** (umgesetzt). Gespräche machen den größten Teil des Spiels aus. Die Marke löst das Zuordnungsproblem,
   ohne die gute Lesbarkeit des Kastens aufzugeben.
3. **Ausgangspfeil** (umgesetzt). Er spart Fehlklicks bei jeder Navigation. Er ist klein, aber man sieht ihn ständig.
4. **Knien und Bücken.** Das ist körperlicher und erzählt mehr, braucht aber neue Posen und Zuordnungen pro Hotspot,
   also mehr Arbeit.
5. **Vordergrund und Überblendung.** Das ist Feinschliff für die Stimmung und ändert die Bedienbarkeit nicht.
   Deshalb steht es am Schluss.

Die Reihenfolge folgt dem Gedanken: zuerst das, was in jeder Minute Spielzeit hilft und nichts Neues an Grafik
braucht, danach das, was mehr Arbeit macht und vor allem die Stimmung hebt.

## 4. Umsetzung in der Palma-Lobby

Gleiche Szene, gleicher Spielstand, gleiche Auflösung:

- `trailer_vergleich/vn_marko.png`: Marko vorher und nachher (warme Kante zur Lampe)
- `trailer_vergleich/vn_ausgang.png`: Zeiger über der „Eingangstür“, vorher Fadenkreuz, nachher Pfeil
- `trailer_vergleich/vn_gespraech.png`: Bruno spricht, nachher mit Marke über Bruno (Desktop)
- `trailer_vergleich/vorher_phone_3_gespraech.png` und `nachher_phone_3_gespraech.png`: dasselbe auf dem Telefon quer

Technik:

- **Randlicht.** `room.rims(S,gs,tod)` liefert Lichtquellen `{x,y,R,k,col}`. Bei uns stammt die Stärke aus dem
  Abstand zur Figur. Höchstens zwei Kanten werden über den vorhandenen `rimPass` gezeichnet. Bei Tageslicht
  liefert die Palma nichts.
- **Sprechermarke.** Sie erscheint nur in der Raumansicht, nicht in Nahaufnahmen oder Overlays, und nur,
  wenn die Figur sichtbar ist.
- **Pfeil.** Er erscheint nur über Ausgängen (`uiExit`), nicht mit einem Gegenstand in der Hand, nicht im
  Gespräch und nicht im Menü. Die Richtung kommt aus `hs.exitDir` oder wird aus der Lage geschätzt.

## Testbericht

| Prüfung | Ergebnis |
|---|---|
| Durchlauf Kapitel 1 über den normalen Einstieg (`game/tools/walkthrough.js`, geht durch die Palma) | DURCHLAUF OK, bis zum Abspann, keine JS-Fehler |
| Regression `qa/regress/run.js` | 42/42 OK |
| UI-Tests `qa/ui/phase1–5.js` (Desktop und Telefon/Touch) | Phase 2–5 bestanden. Phase 1 im ersten Lauf 32/33: der bekannte localStorage-Wackler beim Hochformat-Hinweis. Wiederholt 33/33 |
| Erreichbarkeit per Tippen `qa/uireach.js` (K1–K4, drei Varianten) | alle Kapitel ✓. 3 nicht antippbare Stellen in K2 (Kühlraum dunkel, Kafana Emina), im alten Build identisch, also nicht durch diese Änderung |
| Maus in der Palma | Pfeil über der Eingangstür, Fadenkreuz über Kasse und Schublade (Bildschirmfotos). Der Schlüssel aus dem Inventar lässt sich weiter anwenden |
| Touch quer (844×390) | Tippen auf Bruno → Gespräch, Marke sichtbar, Kasten lesbar, Antwortliste bedienbar. Inventarleiste unverändert |
| Rätselablauf Palma | Schlüssel, Schublade und Gespräch mit Bruno wie vorher (Durchlauf und Regression) |

## Was sich für das ganze Spiel übernehmen lässt

- **Randlicht pro Raum.** Jede dunkle Szene kann `rims` bekommen, ohne neue Assets. Gute Kandidaten sind Bahnhof
  und Herberge nachts, die Brauerei (K5) und das Treppenhaus in München (K4). Mostar behält sein eigenes Lichtsystem.
- **Sprechermarke.** Sie ist schon global aktiv, für jede Figur im Bild.
- **Ausgangspfeil.** Er ist schon global aktiv. Räume mit unklarer Richtung bekommen ein `exitDir` am Hotspot.
- **Grundsatz für Text.** Der Kasten bleibt der Ort für den Text, die Zuordnung zeigt das Bild. Text frei über der
  Figur nur, wenn wir später eine Option für kurze Sätze anbieten.
- **Inventar bleibt sichtbar.** Das ist die bewusste Abweichung vom Trailer.

# Redesign 2: Bildsprache, Inventar und Gespräche nach dem Vorbild des Spielvideos

Stand 5.12.2026 · Grundlage: das mitgeschickte Gameplay-Video (8:39, 640 × 360). Übertragen auf **Die Stillen** (Marko/Mala; Split, Sarajevo, Mostar, München).
Die Hinweise zum feudalen Japan (Palette, Materialien, keine übergroßen Ocker-/Cremeflächen) sind auf unsere Orte übertragen.

Geschichte, Figuren, Rätsel, deutsche Spielertexte und Spielstände bleiben erhalten. Alle Grafiken sind eigene Pixelgrafik aus dem Spiel. Im Repository liegt **kein Bild aus dem Video**: die Standbilder für die Analyse blieben im Arbeitsordner.

**Geräte:** Alle Telefon-Aufnahmen und -Prüfungen sind **Emulation** (Playwright/Chromium, iPhone-13-Profil quer 844 × 390, Touch-Ereignisse). Auf einem **echten Telefon wurde nichts geprüft**. Die Punkte, die ein echtes Gerät braucht, stehen in Abschnitt 9.

Bilder: `design/redesign_kathy2/` (Paare `*_vorher.png` / `*_nachher.png` in gleicher Auflösung). Stilfibel: `design/redesign_kathy2/stilfibel.png`.

---

## 1. Video-Analyse: fünf Einstellungen und was sie für uns heißen

| Stelle | Was man sieht | Was es leistet | Bei uns |
|---|---|---|---|
| **Büro 00:08** | Großraumbüro bei Tag. Kühles Fensterlicht, warme Schreibtischlampen, die Figur klein und deutlich vor dem hellen Boden. | Raum in drei Tiefen (Tische vorn, Gang, Fensterwand). Die Figur hebt sich durch Farbe ab (türkises Haar gegen Grau). | **Hafenbüro (K1)** und **Friedhofsverwaltung (K5)**: dieselbe Aufgabe (Amt, Schalter). Bei uns fehlen Tiefenstaffel und Lichtinseln: die Flächen sind hell und gleichmäßig (Audit Rang 1). |
| **Hütte außen 00:48–00:54** | Blockhaus im Wald, Gesprächspartner im Rollstuhl, großes rundes Porträt rechts oben, Zeile daneben. | Eigene Materialien (Rundholz, Moos, Blech) statt einer „Wand“-Textur. Das Porträt steht dort, wo es die Figur nicht verdeckt. | **Skela (K3)** und **Haus Zelenika** sind die Gegenstücke (Ortsrand, Holz/Stein). Das Porträt weicht jetzt auch bei uns der Figur aus (Seitentausch, Abschnitt 5). |
| **Hütte innen 00:55–01:29** | Dachbalken, Fenster mit Tageslicht als einzige starke Quelle. Ein roter Fleck auf dem Sofa ist das Wichtigste im Bild. Bei 1:20 hockt die Figur am Fleck. | Ein Hinweis wird über **Kontrast und Farbe** gefunden, nicht über einen Rahmen. Die Figur geht hin, geht in die Hocke, die Hand ist am Fleck. | **Palma (K1)**: das Tanzfoto hat eine eigene Bilderleuchte (heller Messingrahmen im dunklen Teil der Wand). Marko geht zum Standpunkt, schaut zum Bild, greift mit der Hand an den Rahmen, dreht sich, liest. Die Leuchte brennt weiter, wenn das Foto fehlt (Abschnitt 3). |
| **Dach 02:30–03:12** | Flachdach mit Stadtsilhouette, Gedenkstelle mit Kerzen. Die Figur hockt, steht auf, geht. Gesagtes steht mit Porträt oben links. | Großer Raum mit wenigen, gut lesbaren Dingen. Die Figur ist durch Pose und Bewegung lesbar, nicht durch Größe. | **Treppenhaus 7. Stock (K5)** und **Sustipan (K1)**. Bei uns sind die Figuren kleiner; deshalb wirken Haltung (Greifen, Lesen) und Randlicht stärker als mehr Pixel. |
| **Flur 03:24–04:55** | Dunkelgrüner Flur, Wandlampen, eine Wohnungstür. Die Figur klopft; **die Antwort kommt als Text an der Tür**, ohne Porträt. Dann öffnet sich die Tür einen Spalt, die Bewohnerin bekommt ihr Porträt, das Notizbuch liefert die Themen. | Die Tür erzählt die Beziehung: erst Abwehr (geschlossen), dann vorsichtig (Spalt), dann Gespräch. | **Palma, Tür „PRIVAT“ (K1-Finale).** Unten in der Loge sitzt der Vater (Bruno), hinter der Tür die Tochter (Ljerka). Neu: nach dem Klopfen spricht Ljerka **hinter der Tür** („Ja? … Moment.“), der Satz hängt an der Tür. Erst dann geht die Tür auf, und sie hat ihr Porträt. Bild `6_stimme_tuer_*`. |

**Vergleich der fünf Einstellungen.** Gleich ist überall das Licht: jede Einstellung hat eine Hauptquelle und eine Nebenquelle, und dazwischen ist Dunkel. Die Figur ist nie die hellste Stelle, aber immer die mit dem stärksten Farbkontrast. Hinweise (Fleck, Kerzen, Tür) sind die zweithellste Stelle oder haben eine Farbe, die sonst fehlt. Text liegt nur dort, wo die Figur nicht steht.

Übertragen auf uns:
- **Licht statt Rahmen.** Das ist zuerst eine Frage der Grafik, erst danach eine der Bedienung.
- **Figur durch Kontrast.** Lampenfarbe und Randlicht statt eines festen Nachtfilters.
- **Text weicht der Figur aus.**

Inventar im Video: eine Reihe am unteren Rand, die nur beim Hinzeigen erscheint (00:55, 04:00). Gegenstände sind dort dieselben Bilder wie in der Szene. Notizbuch: drei Reiter, die Einträge werden zu Fragen.

---

## 2. Grafik-Audit (ohne HUD), nach Priorität

Grundlage: eine Galerie aller Orte, je Tageszeit, aus einem verketteten Durchlauf K1→K5. Werkzeug: `design/tools/ortsgalerie.js`, 142 Bilder, ohne Leiste. Die zwölf schwächsten Orte: `design/redesign_kathy2/audit_orte_vorher.png`.

![Audit](redesign_kathy2/audit_orte_vorher.png)

| Rang | Befund | Orte | Ursache | Stand |
|---|---|---|---|---|
| 1 | **Flache Räume:** gleichmäßig helle Rückwand, kein Lichtabfall, keine Tiefenstaffel | flat, ivka, office, pansion, jhaus, heim_flur, friedamt, stiege5, stanb5, bmission, haustor, institut, zelenika_in, jwohnung | **Quelle** (Raumgrafik): Lichtfunktion fehlt oder ist zu weit gefasst | Palma neu; **Pension neu** (engerer Lichtkegel, Ecken fallen ab). Übrige: Abschnitt 8 |
| 2 | **Übergroße Creme-/Ockerflächen** (die Japan-Notiz trifft genau das) | pansion, office, zelenika_in, flat, friedamt | **Quelle**: Tapete/Putz in den zwei hellsten Stufen auf über 40 % der Szene | Pension gemildert. Regel in der Stilfibel: höchstens ein Drittel in den zwei hellsten Stufen |
| 3 | **Aufgeklebte Figuren:** fester Nachtfilter für die ganze Figur, gepunktetes Randlicht, nur eine Tiefenspur | alle Räume ohne lampenabhängigen Figurenfilter (33 Räume ohne `actorLut`); kafana schaltet hart zwischen zwei Filtern | **Laufzeit** (Renderer) | Randlicht im gemeinsamen Renderer geglättet (`rimPass`). Palma und Pension: Figuren nach Lampenabstand gefärbt, Untergrenze Stufe 2 |
| 4 | **Einheitlich dunkle Nächte** ohne Lichtinseln | skela, pivara, vijecnica | **Quelle**: nur der Nachtfilter, keine Lichtquellen | offen (Abschnitt 8) |
| 5 | **Hinweis geht unter / Deko lauter als Hinweis** | Palma vorher (dunkles Foto, helle Schilder); textlastige Schilder in Amt und Bahnhof | **Quelle** | Palma behoben. Schilder: offen |
| 6 | **Austauschbare Materialien** (Holz = Putz = Stoff, nur farblich verschieden) | heim_flur, stiege5, jhaus | **Quelle** | offen |
| 7 | **Ähnliche Silhouetten** | Nebenfiguren in K4 (Heim) mit gleicher Statur | **Quelle** (Figurenbau) | offen; Marko/Bruno/Ljerka sind gut unterscheidbar |
| 8 | **Einfarbige Geistersicht** (alles blau, Hinweise verschwinden) | alle Räume in Malas Sicht | **Laufzeit** (Geisterfilter) | offen; im Bericht zu Redesign 1 beschrieben |
| 9 | **Unscharf oder gestreckt** | keine Fundstelle in der Szene: alles wird ganzzahlig skaliert, ohne Glättung. Porträts 56 × 64 werden nur ganzzahlig vergrößert. | weder Quelle noch Export noch Laufzeit | kein Befund |
| 10 | **Greifen ins Leere:** Palma, die Hand traf den Rahmen nicht | palma | **Laufzeit** (Standpunkt, Greifhöhe) | behoben: Standpunkt `[16,101,'B']`, hohe Greifpose |

---

## 3. Eine Szene komplett: Palma bei Nacht (K1), dann ein zweiter Ort

| | vorher | nachher |
|---|---|---|
| 1 Szene ohne UI | ![](redesign_kathy2/1_szene_vorher.png) | ![](redesign_kathy2/1_szene_nachher.png) |
| 2 Marko und Bruno | ![](redesign_kathy2/2_figuren_vorher.png) | ![](redesign_kathy2/2_figuren_nachher.png) |
| 2 Porträts | ![](redesign_kathy2/2_portraets_vorher.png) | ![](redesign_kathy2/2_portraets_nachher.png) |
| 3 Handlung: Greifen | ![](redesign_kathy2/3_handlung_greifen_vorher.png) | ![](redesign_kathy2/3_handlung_greifen_nachher.png) |
| 3 Handlung: Lesen | ![](redesign_kathy2/3_handlung_lesen_vorher.png) | ![](redesign_kathy2/3_handlung_lesen_nachher.png) |

- **Hintergrund.** Lichter in der Nacht: Lampeninsel über dem Lesetisch, Bilderleuchte über dem Tanzfoto, Lampe in der Portierloge (brennt jetzt sichtbar, mit Glühpunkt und leichtem Schimmer). Die Garderobe tritt zurück (Schattenzone), der Grundton ist um eine Stufe dunkler. So sind die drei Lichtinseln die Orte, an denen etwas zu tun ist.
- **Marko eingebunden.** Seine Farbe richtet sich nach der Lampe, die ihm am nächsten ist (warm im Lampenlicht, nie unter Stufe 2 an der Wand). Randlicht kommt von den Quellen des Raums: warm von den Lampen, kalt vom Fenster rechts. Die Loge ist nicht mehr begehbar (er lief vorher durch sie hindurch).
- **NPC Bruno in der Szene und im Porträt.** Bruno sitzt hinter dem Glas der Loge. Wird ihm das Tanzfoto gezeigt, wird er unruhig (`agitate`), und sein Porträt wechselt in die **traurige Variante**: schwerere Lider, gesenkte Brauen, Mundwinkel. Die Variante wird über die Stimmung der Figur gewählt (`mood:'sad'` → `M.portraitMood`). Andere Porträts können sie genauso bekommen.
- **Wichtiger Gegenstand.** Das Tanzfoto hat einen Messingrahmen und eine eigene Bilderleuchte. Es ist die hellste Kante im linken Bilddrittel und im Inventar dasselbe Bild.
- **Handlung mit Bedeutung.** „Nimm Tanzfoto“: Marko geht zum Standpunkt und schaut zur Wand. Er hebt die Hand, die Hand liegt am Rahmen, und das Foto verschwindet aus der Szene. Marko dreht sich zur Kamera und liest die Rückseite („B. i D., nedjelja, 1960.“). Die Leuchte bleibt an der leeren Stelle. „Foto Bruno zeigen“: Marko dreht sich zu Bruno und reicht es hin (`give`). Bruno reagiert in der Szene und im Porträt und sagt „Danica.“.

**Zweiter Ort: Pension in Kovači (K2/K5), Nacht.** Anderes Licht als Palma: eine Deckenlampe mit Milchglasschale, ein großes Fenster über der Stadt, die Ofentür. Andere Architektur: ein enger Raum mit Cremetapete. Hier wurden dieselben gemeinsamen Bausteine angewendet:
- engerer Lichtkegel: die Rückwand fällt zu den Ecken ab;
- Figurenfilter mit Untergrenze Stufe 2;
- Randlicht von Lampe (warm), Fenster (kalt) und Ofen (warm).

Ergebnis: Marko bleibt an Ofen und rechter Wand lesbar, und die Cremefläche ist nur noch in der Lampenmitte hell. Links vorher, rechts nachher, Marko an vier Stellen: `7_zweiter_ort_pension_nacht.png`.

![Pension](redesign_kathy2/7_zweiter_ort_pension_nacht.png)

---

## 4. Inventar

**Entscheidung: die Reihe bleibt außerhalb der Szene, statt als Tasche über der Szene aufzuklappen.** Auf dem Desktop liegt sie unter der Szene, auf dem Telefon in der Leiste unter dem Bild bzw. in den Seitenschienen. Begründung:
- Im Video klappt die Reihe über das Bild, weil die Szene das ganze Bild füllt. Bei uns liegt die Szene schon über einem eigenen Streifen, also verdeckt die Reihe nie etwas.
- Eine Tasche zum Aufklappen würde **eine Eingabe mehr** kosten und am unteren Rand Ziele verdecken.
- Diskret ist sie trotzdem: dunkler Streifen, Dinge ohne Rahmen. Das gewählte Ding bekommt einen Bernsteinrand.

| | vorher | nachher |
|---|---|---|
| Desktop: Foto in der Hand, Zeiger auf Bruno | ![](redesign_kathy2/4_inventar_desktop_vorher.png) | ![](redesign_kathy2/4_inventar_desktop_nachher.png) |
| Telefon quer: Inventar | ![](redesign_kathy2/4_inventar_telefon_vorher.png) | ![](redesign_kathy2/4_inventar_telefon_nachher.png) |

- **Gleiches Bild in Welt und Inventar**: siehe Stilfibel, Abschnitt 3.
- **Natürliche Sätze.** Ein gemeinsamer Baustein (`useLabel`) für Zeigersatz, Leiste und Ziehen:
  - Figur als Ziel: „Tanzfoto Bruno zeigen“;
  - Ding als Ziel: „Tanzfoto mit Topfpalmen benutzen“;
  - Ding auf Ding: „Tanzfoto mit Schlüsselbund kombinieren“;
  - noch kein Ziel: „Tanzfoto mit … benutzen“.
- **Wechseln und Abbrechen.**
  - Abbrechen: das Ding in der Hand noch einmal antippen (Telefon) oder Rechtsklick (Desktop), je **1 Eingabe**.
  - Ein anderes Ding antippen ist eine **Kombination**; der Satz sagt das vorher an („… kombinieren“).
  - Wechseln heißt also abbrechen und neu wählen: 2 Eingaben.
- **Volles Inventar und Ziel am unteren Rand** (Prüfskript im Arbeitsordner, `invfull.js`): 14 Dinge auf drei Seiten.
  - Blättern zu Seite 2: 1 Eingabe. Foto in die Hand: 1. Abbrechen: 1.
  - Das tiefste Ziel der Szene (Topfpalmen, Unterkante bei Spielpixel 142 von 144) ist mit dem Foto in der Hand treffbar, auf dem Desktop und mit dem Finger. Marko antwortet („Damit erreiche ich nichts.“ / „So nicht.“).
  - Bilder: `4_inventar_voll_randziel_desktop.png`, `4_inventar_voll_inhand_telefon.png`.
- **Touch.**
  - Das gewählte Ding bleibt in der Reihe sichtbar markiert; der Satz „Tanzfoto mit … benutzen“ steht unten links in der Leiste, **nie unter dem Finger**.
  - Ein Tipp auf das Ziel führt die Handlung aus, **ohne Bestätigung**.
  - Die Trefferflächen der Reihe sind 44 CSS-Pixel oder mehr (Phase-3/5-Tests).
  - K13 bleibt: Ziele werden nicht hervorgehoben, wenn ein Ding gewählt ist; die Szene bleibt auf Touch pixelgleich.

---

## 5. Gespräche

| Situation | Umsetzung | Beleg |
|---|---|---|
| **Sprecher nicht zu sehen** | Ein kleiner Kasten (Textbreite höchstens 128 Spielpixel) über der Quelle, mit Spitze zur Quelle, in der Farbe der Figur, kurzes Zittern beim Einsetzen, **ohne Porträt** (`say(…,{from:'private'})`, `drawSpeechAt`). Die Quelle kann ein Hotspot oder ein Punkt sein. | `6_stimme_tuer_vorher/nachher.png`, `…_auftritt.png` |
| **Gewöhnlicher Wortwechsel** | Porträt plus flacher, durchscheinender Streifen. Kurze Zeilen („Danica.“) wie lange Zeilen bleiben einzeilig bzw. zweizeilig lesbar. Steht die Figur dort, wo das Porträt säße, wechselt das Porträt die Seite. | `5_telefon_3_spricht_*`, `5_telefon_6_antwort_*` |
| **Thema wählen** | „Nach etwas aus dem Notizbuch fragen …“ öffnet eine **Themenliste** (nur Notizen, zu denen die Figur etwas weiß), dazu „Etwas anderes aus dem Notizbuch …“ und „Zurück“. Nach der Wahl stellt Marko die Frage als ganzen Satz („„Sonntags Tanz im Salon“ – was ist damit?“). Notizen, die schon Zitate sind, bekommen keine zweiten Anführungszeichen. | `5_telefon_5_themen_*` |
| **Nachfragen** | Kompakte Liste mit „Zurück“. Während jemand spricht, ist keine Auswahl zu sehen. Zurück in der Liste steht die Auswahl **dort, wo man war** (je Raum und Gesprächspartner gemerkt, auch in der Themenliste). | `5_telefon_7_zurueck_*`: Auswahl auf Zeile 5 |
| **Beleg, Wissen und Frage in einer Folge** | Foto zeigen (Beleg) → Bruno: „Danica.“ (traurig) → Thema „Sonntags Tanz im Salon“ (Wissen aus dem Notizbuch) → Brunos Antwort „Nedjelja … ples … Danica …“ → Zurück in die Liste. | Abnahmetest, Abschnitt 9 |

**Befund im Vorher-Stand.** Das Thema „Sonntags Tanz“ stand im alten Notizbuch nicht auf der wählbaren Seite „Offen“; dort standen zwei andere Einträge, die Seiten „Erledigt“ und „Gehört“ sind nur zum Lesen. Bruno hatte eine Antwort darauf, aber mit der Hand war die Frage nicht zu stellen; der Test wählte sie direkt. Die Themenliste bietet alles an, was der Spieler gesehen oder gehört hat **und** wozu das Gegenüber etwas weiß.

---

## 6. Bildpaare im Überblick (gleiche Auflösung je Paar)

| Nr. | Inhalt | Dateien |
|---|---|---|
| 1 | Szene ohne UI (Palma, Nacht), 1280 × 576 | `1_szene_vorher/nachher.png` |
| 2 | Marko und NPC, dazu Porträts | `2_figuren_*`, `2_portraets_*` |
| 3 | Handlung im Gange (Greifen, Lesen) | `3_handlung_greifen_*`, `3_handlung_lesen_*` |
| 4 | Inventar offen, Ding wird benutzt (Desktop 1280 × 800; Telefon) | `4_inventar_desktop_*`, `4_inventar_telefon_*` |
| 5 | Gesagtes und Nachfragen auf dem Telefon quer (2532 × 1170) | `5_telefon_3_spricht_*`, `5_telefon_5_themen_*`, `5_telefon_6_antwort_*`, `5_telefon_7_zurueck_*` |
| + | Stimme hinter der Tür (3× Spielpixel) | `6_stimme_tuer_*` |
| + | Zweiter Ort | `7_zweiter_ort_pension_nacht.png` |

---

## 7. Eingaben vorher/nachher (gezählt im Browser, Abschnitt 9)

| Schritt | Desktop vorher | Desktop nachher | Telefon vorher | Telefon nachher |
|---|---|---|---|---|
| Tanzfoto nehmen (Ding, Verb) | 2 | 2 | 2 | 2 |
| Foto Bruno zeigen (Ding, Ziel) | 2 | 2 | 2 | 2 |
| Gespräch beginnen | 2 | 2 | 3 | 3 |
| Nach dem Tanz fragen | 3 + Notizbuchsuche¹ | 3 (blättern, Zeile, Thema) | 2 + Notizbuchsuche¹ | 2 (Zeile, Thema) |
| Ding wechseln | 2 | 2 | 2 | 2 |
| Abbrechen | 1 | 1 | 1 | 1 |

¹ Vorher war das Thema auf der wählbaren Seite nicht zu finden (Abschnitt 5). Die Zählung setzt dafür 1 an; in Wirklichkeit war es mit der Hand nicht erreichbar.

Die reine Zahl sinkt kaum, und das ist so gewollt: die Bedienung war schon in Redesign 1 auf 2 Eingaben je Benutzen gebracht worden. Gewonnen ist, dass die Suche wegfällt (Themenliste statt drei Notizbuch-Seiten) und dass man nach jeder Antwort an derselben Stelle weitermacht.

---

## 8. Stilfibel und Restarbeit je Ort

![Stilfibel](redesign_kathy2/stilfibel.png)

Gemeinsame Bausteine, die jeder Ort nutzen kann:
- `room.rims(S,GS,tod)`: Randlicht-Quellen, die stärksten zwei werden verwendet;
- `actorLut` nach Lampenabstand mit Untergrenze;
- `M.lf.pool` für Lichtinseln und Schattenzonen;
- `say(text,{from:hotspot})` für Stimmen ohne Figur;
- Porträt-Stimmungen (`moods`) und `useLabel`.

| Ort | Restarbeit (Priorität) |
|---|---|
| Hafenbüro, Friedhofsverwaltung | hoch: helle Flächen teilen (Schreibtischlampen als Inseln, Fensterlicht), `rims`, Figurenfilter |
| Markos Wohnung, Ivkas Wohnung, Haus Zelenika | hoch: Creme-/Tapetenflächen abdunkeln, eine Hauptquelle je Raum |
| Treppenhäuser (München, 7. Stock), Heim Wohnbereich 2 | mittel: Material trennen (Holz/Putz/Linoleum), Wandlampen als Inseln, Türen als Auftritte (wie PRIVAT) |
| Skela, An der Brauerei, Vijećnica (Nacht) | mittel: zwei Lichtinseln je Szene (Laterne, Fenster), kaltes Randlicht |
| Kafana | mittel: Figurenfilter stufenlos statt hart zwischen zwei Filtern |
| alle 33 Räume ohne `actorLut` | niedrig bis mittel: Standard-Figurenfilter nach Lampenabstand (Muster Palma/Pension) |
| Malas Sicht (alle Räume) | mittel: Hinweise in der Geistersicht farbig lassen |
| Porträts | niedrig: Stimmungsvarianten für die Hauptzeugen je Kapitel (Muster Bruno) |

---

## 9. Abnahmetest und Prüfung

**Abnahmetest** (Hotspot-Hinweise aus, d. h. „Zeigen“ nicht gedrückt; Palma, K1-Nacht; Desktop 1280 × 800 und Telefon-Emulation):

| Prüfpunkt | Ergebnis |
|---|---|
| Den Raum lesen | bestanden: drei Lichtinseln (Lesetisch, Loge, Foto); Treppe und Ausgang im kalten Licht. Bild 1 |
| Marko erkennen | bestanden: warm im Lampenlicht, mit Randlicht an der dunklen Wand, an keiner Stelle schwarz (auch in der Pension) |
| Merken, wohin man schauen soll | bestanden: die Bilderleuchte macht das Foto zur hellsten Kante links |
| Hinweis finden und benutzen | bestanden: Foto nehmen (Hand am Rahmen, Rückseite lesen), Bruno zeigen |
| Zeugen befragen | bestanden: Thema „Sonntags Tanz im Salon“ aus der Themenliste → Antwort → zurück an derselben Stelle |
| Marko handelt, Zeuge reagiert | bestanden: Marko dreht sich zu Bruno und reicht das Foto; Bruno wird unruhig, trauriges Porträt, „Danica.“ |
| Gespräch lesbar | bestanden: Telefon quer, Porträt und Streifen; die Liste verdeckt Brunos Gesicht nicht |

Geprüft hat das Skript plus meine Sichtprüfung der Bilder. **Mit Testspielern wurde nichts geprüft.**

**Auf einem echten Telefon noch zu prüfen:** Lesbarkeit der Stimme-ohne-Figur-Kästen bei Sonnenlicht; Größe der Inventarfelder auf kleinen Geräten (unter 6 Zoll); ob die gemerkte Listenposition beim Drehen des Geräts erhalten bleibt.

**Tests** (neuer Stand, falls nicht anders angegeben):
- Musterlösungen K1–K5: in Ordnung, keine Skriptfehler.
- Regression `qa/regress/run.js`: 42/42 in Ordnung.
- UI-Tests Phase 1–6:
  - Phase 1: 33/33; Phase 2: 90/90; Phase 4: 92/92; Phase 6: 26/26.
  - Phase 3: 52/52, nach Behebung eines Fehlers beim Ziehen eines Gegenstands (nicht deklarierte Variable, gefunden durch den Test).
  - Phase 5: 31/32. Der eine Fehler (Feinwahl „1 s halten wählt das Ding 40 CSS-px über dem Finger“) tritt **im Vorher-Build genauso** auf; er stammt nicht aus dieser Arbeit und ist noch offen.
- `qa/ui/savecompat.js`: 13/33 – **im Vorher-Build gleich** (13/33). Die Abweichungen sind Notizen und Merker, die die Kanon-Umbauten K2–K5 beim Laden mit Absicht entfernen. Die gespeicherten Vergleichsstände in `qa/results/browser/states.json` stammen aus der Zeit davor und müssen neu aufgenommen werden. Kein Spielstand bricht: alle laden im richtigen Kapitel und Raum.

---

## 10. Geänderte Dateien

- `game/src/02_rig.js`: Randlicht weicher (Abstufung statt Punkte).
- `game/src/05_engine.js`:
  - Themenliste (`askTopics`, `topicLabel`, `topicQ`);
  - gemerkte Listenposition (`keep`, `E.dlgKeep`, `E.topicKeep`);
  - Marko dreht sich zum NPC und reicht das Ding;
  - Testhilfe `TA.pickNote` über die Themenliste.
- `game/src/06_ui.js`:
  - `useLabel` (Sätze);
  - Stimme an der Quelle (`drawSpeechAt`);
  - Porträt-Stimmung und Seitentausch;
  - gemerkte Zeile;
  - Fehler in `drawDrag` behoben.
- `game/src/07_portraits.js`, `game/src/portraits/bruno.js`: Porträt-Stimmungen; Bruno traurig.
- `game/src/rooms/palma.js`, `game/src/rooms/art/palma.js`:
  - Nachtlicht, Logenlampe, Bilderleuchte;
  - Figurenfilter, Randlicht, Standpunkt, Greifen;
  - Ljerkas Stimme hinter der Tür.
- `game/src/rooms/pansion.js`, `game/src/rooms/art/pansion.js`: Lichtkegel, Figurenfilter, Randlicht (zweiter Ort).
- `qa/ui/phase3.js`, `qa/regress/bug_021_notizbuch_spueren.js`: an die neuen Sätze bzw. die Themenliste angepasst.
- `design/tools/ortsgalerie.js`: neu (Ortsgalerie für das Audit).
- `design/redesign_kathy2/`: Bilder; `design/REDESIGN_KATHY_2.md`: dieser Bericht.

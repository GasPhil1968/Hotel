# Kapitel 2 nach dem neuen Kanon: Umbauplan

Stand 29.11.2026. Grundlage: `design/KANON_MALA.md` (Weg B), `design/UMBAU_VERTRAG.md` (verbindlich), `design/K5_ENTHUELLUNG.md` §1 (nur zur Kontrolle, Kapitel 2 verrät davon nichts).

## 1. Was Kapitel 2 über Mala sagen darf, und was nicht

**Darf:** Sie war während der Belagerung in Sarajevo, sie hat Wasser geholt (allgemein), sie trägt eine Dose mit zwei Fahrscheinen der Linie 3, Rückseite „Za prvu trojku poslije rata. 12.11.93.“, einer davon ist für jemanden, den sie nicht mehr weiß. Ende November 1993 ist sie gegen ihren Willen mit einem Bus aus der Stadt gefahren, weil sie „einem, der nicht mehr fragen kann“, etwas versprochen hatte. Das ist **ihre** Schuld. Später ein Lastwagen, eine Brücke, die nicht mehr da war, Wasser; die Leine zeigt nach Südwesten.

**Darf nicht:** Name, Nachname, Nada, Bistrik, Haus oder Stockwerk, eine Kindheit mit Marko, Brauerei im Zusammenhang mit Mala, Flaschen, „Nemoj gledati“. Marko wird in Kapitel 2 von niemandem mehr „Mali“ genannt (sonst zeigte „Mali čeka“ in Kapitel 3 zu früh auf ihn).

**Markos eigener Strang bleibt:** Haus 7 ist sein Zuhause (siebter Stock), die Kellerschule (er war in der achten Klasse), Ružas Küche in Vratnik, der Vater („Frühjahr dreiundneunzig, Wasser holen, an der Brauerei“, Schalter `k2.i.father`).

## 2. Die neue Kette, Tag für Tag

| Tag | Schritt | Wer | Ergebnis |
|---|---|---|---|
| Sa (Prolog) | Mala an der Bank der Drei, Marko zeigt den entwerteten Fahrschein | Marko → Mala | Splitter `m2_f_star`: „In meiner Dose ist auch etwas mit einem Loch. Einem Stern.“ |
| So (Fall 1) | nach Tomaž, unter der Kula | Mala | Splitter `m2_f_midnight`: Sie hat einmal auf eine Abfahrt um Mitternacht gewartet und wollte, dass sie nie kommt |
| So | Jakobs Fotokiste: Haltestelle Alipašino 1987 (`photo_stop`, `m2_photo`), Mala sieht den Kiosk | Marko, Mala | Splitter `m2_f_kiosk`: Dort hat sie im Winter etwas gekauft, von weit her gelaufen |
| Mo (Fall 2) | Rade erkennt die Haltestelle und die Uhr: das Siebener (`m2_stop`, `m2_clocktower`) | Marko | **Schluss** `m2_photo + m2_clocktower` (oder `m2_stop + m2_clocktower`) → `m2_marko7` „Da habe ich gewohnt“ – **schaltet Alipašino Polje frei** (neuer Auslöser) |
| Mo | Alija, Geist an der alten Kioskstelle | Mala | `m2_alija`: zwei Fahrscheine, im November, als keine Bahn fuhr, mit seinem Stern gelocht, „für die erste Drei nach dem Krieg“; kein „vom Neunten“, kein „Mali“ |
| Mo | Mala öffnet die Dose einen Spalt | Mala | `m2_ticket`: ein Fahrschein, Rückseite gelesen; darunter „noch einer, der ist nicht meiner“ |
| Mo | Rade: im November 1993 fuhr keine Bahn | Marko | **Schluss** `m2_ticket + m2_notrams` → `m2_promise` |
| Mo | Mit Mala reden | Mala | Splitter `m2_f_promise`: „Ich habe es jemandem versprochen. Ich weiß nicht, wem. Ich weiß nur, dass ich es nicht gehalten habe.“ |
| Mo Nacht | Lateinerbrücke | Mala | `m2_f_snow` neu: ein schwarzes Blatt gefangen und aufgehoben (nicht verschenkt) |
| Mo spät (Zwischenspiel) | Vratnik: Mala bleibt einmal an Ružas Tor stehen, die Hand gehoben, und weiß nicht warum (Saat). Auf der Bastei: Vater, die Dose („Einer ist für jemanden“), der Karton | Marko, Mala | `k2.i.father`, `k2.i.gate` |
| Di (Fall 3) | Zoras Namensaufruf: Mala antwortet für ein totes Kind (Amina Begić), „jemand muss antworten“. Zora: Tote hängen nicht an Orten, sondern an dem, was sie versprochen haben | Mala | `m2_lore` neu (die Geisterregel von der Verabredung) |
| Mi (Finale) | Handy laden → SMS → Karton (Markos eigenes Foto, Pullover, Zeichnung, Blatt) | Marko | `photo_full` (ganz, keine Hälften), Notiz `f2_photo`: Großmutter hält seine Schülerkarte |
| Mi | **Bekirs Fall** am Busbahnhof | Mala + Marko | siehe 3. |
| Mi | Malas eigene Erinnerung an die Busnacht (letzte Reihe im Geisterbus spüren) | Mala | `f2_busnight`, dann öffnet sie die Dose ganz: `f2_tickets` |
| Mi | Hajra gibt Ružas Schlüssel, Mala spürt den Herd, Marko bricht mit Nedžads Stemmeisen das Wärmefach auf | Marko + Mala | `karta_m`: Markos Schülermonatskarte 1992, Linie 3, Rückseite in Papas Schrift „Ne gubi!“; Ruža: „Za poslije. Kad tramvaj opet krene.“ (`f2_oven`, `f2_karta`) |
| Mi | Mala wünscht sich, einmal die Drei zu fahren (nicht mit ihren Fahrscheinen: die gehören der ersten Drei) | Mala | Angebot der Nacht |
| Mi Nacht | Alipašino: Alija erkennt das Jahr; die letzte Drei; Marko zeigt Damir die alte Karte. Malas Geständnis der Busnacht, Marko hört zu | beide | `k2.f2.listen` (keine falsche Antwort) |
| Mi Nacht | Bank an der Baščaršija: Lastwagen, Brücke, Wasser; die Leine zeigt nach Südwesten | Mala | `f2_bridge` (bleibt, geht als `k3_c_bridge` nach Kapitel 3) |
| Do (Epilog) | Abschied bei Dragica in Haus 7 („Warum Mostar?“) → Fahrkarte → Bus nach Mostar | Marko | `k2.epi.dragica`, `k2.epi.whyMostar` |

## 3. Bekirs Fall (neuer Geist, Busbahnhof, nur im Finale)

Bekir Omerović fuhr in der Nacht zum 28. November 1993 einen Bus aus der Stadt nach Split. Er hat alle hingebracht. Auf der Rückfahrt ist er „unterwegs geblieben“. Sein Bus kam am 2. Dezember leer zurück, gefahren von einem Konvoi. Bekir steht seitdem am alten Bahnsteig, fährt in Gedanken die Rückfahrt und fragt: „Ist das schon Sarajevo?“ Er ist an seine Fahrt gebunden, nicht an den Ort (Spiegel: wer wegfuhr und etwas zurückließ).

1. **Mala** sieht ihn neben dem Bus (Geistersicht: ein alter Bus mit Pappe in den Fenstern). Sie klopft an die Bustür, zweimal kurz, einmal lang, ohne dass es etwas bedeutet. → `f2_bekir`.
2. **Mala** liest sein Fahrtenbuch (Geistergegenstand): Sarajevo ab 0:00, Split an 28.11., 19:40; Rückfahrt 29.11., 6:00; bei „Sarajevo an“ nichts. → `f2_log`.
3. **Mala** fragt nach den Fahrgästen: „Siebenundvierzig Namen. Achtundvierzig im Bus. Eine stand auf keiner Liste. Sie wollte nicht fahren. Sie hat gesagt, sie hat es einem versprochen, der nicht mehr fragen kann. Die Mutter hat sie hineingesetzt.“ Kein Name. → `f2_girl`.
4. **Marko** fragt Fadila nach den alten Büchern (erst mit `f2_log`): `knjiga`, das Ab- und Ankunftsbuch 1993. Lesen → `f2_book` (Bus zurück am 2.12., „Vozač: ostao na putu“).
5. **Schluss** `f2_log + f2_book` → `f2_home`: Der Bus kam an, Bekir nicht.
6. **Mala** sagt es ihm (`f2_home`). Er glaubt es nur, wenn es eingetragen ist: „Ankunft, Fahrgäste, Fahrer. Ordentlich.“ → `k2.f2.bekirAsk`.
7. **Marko** trägt mit dem Kugelschreiber ins Buch ein (Rätsel, vier Felder: 48 Fahrgäste, Ankunft Split 28.11., zurück 2.12.1993, Fahrer Bekir O.). Fadila stempelt „Primljeno“.
8. Bekir erkennt es (Erkenntnisszene), sieht Mala an, ohne sie zu kennen („Du sitzt auch so, als wolltest du aus dem hinteren Fenster sehen“), steigt ein, macht die Tür zu und fährt ins Licht. → `k2.f2.bekirDone`.
9. **Schluss** `f2_girl + m2_split_register` (oder `f2_log + m2_split_register`, wenn `f2_girl` bekannt): Ankunft Split 28.11.1993 = Ankunft im Register des Palma → `f2_bus` „Die Achtundvierzigste war Mala.“
10. **Mala** spürt die letzte Reihe des Geisterbusses → Erinnerung „Die Nacht des Busses“ aus **ihrer** Sicht → `f2_busnight`, danach `f2_tickets`.

## 4. Gegenstände

- `photo_full` (ID bleibt): „Das Foto“ – Ruža, Marko mit zehn, hinter ihnen die Drei, 1988. Kein Mädchen, keine Hälften. Der Abzug (Overlay) zeigt nur Ruža und den Jungen.
- entfallen: `photo_m`, `ticket_m`, `ticket_l`, `rcm`; neu: `knjiga` (Fadilas Buch), `karta_m` (Markos Schülerkarte).
- `drawing`: Markos eigene Drei, „Za baku. Marko, 3.b“; `ashpage`: ein Blatt, das er selbst im August 1992 vom Balkon gefangen hat (seine Erinnerung `k2_snow2` ohne Mädchen).
- Die Halbfoto-Mechanik (`A.halves`) wird in Kapitel 2 nicht mehr benutzt (die Engine bleibt unverändert).

## 5. Was wegfällt

Hausbuch-Eintrag Delić, Dragicas „Nada vom Neunten“ und Foto 1988, Klassenbuch „Pomoćnica: Lana Delić“, alle `m2_lana`-Schlüsse, Zoras „Delić, Lana“ und „der kleine Vuković“, Nadas Wohnung (Raum `stan` im Kapitel 2; die Kunst `rooms/art/stan.js` bleibt, Kapitel 5 benutzt sie), Postkarte, Rotkreuz-Nachricht, Nadas Epilog, die Splitter „Samstags. Wir.“, „zehn nach elf“, „Halt dich fest, Mali!“, „neunter Stock“, Rades zwei Kinder, Alijas „die Kleine vom Neunten“, Hajras und Anas Lana-Erinnerungen, die Bastei-Zeilen über Pullover und Ärmel, die Fotohälften und die Erinnerungsfolge, das Geständnis came/ruza/forgot als Markos Schuld, „Dieselbe Drei“ (Kreide in Split = Zoras Tafel).

## 6. Spielstände (Regelversion `k2.rules = 2`)

`M.MIGRATE` in `96_k2_story.js`: alte Notizen werden ersetzt oder gelöscht (`m2_f_saturday`→`m2_f_star`, `m2_f_clock`→`m2_f_midnight`, `m2_f_voice`→`m2_f_kiosk`, `m2_f_ninth`→`m2_f_promise`, `m2_building`→`m2_marko7` mit Alipašino; Lana-, Nada-, Postkarten- und Rotkreuz-Notizen weg), `photo_m`→`photo_full`, `ticket_m`/`ticket_l`/`rcm` weg (wer das Wärmefach schon offen hatte, bekommt `karta_m`), Position in `stan` → Hausflur, in der letzten Nacht und im Epilog gelten Bekirs Fall und die Dose als erledigt, `k2.epi.nada` → `k2.epi.dragica`.

## 7. Übergabe `mala.c2end`

Kapitel 2 schreibt im Abspann: `{ at, v:2, whyMostar, hajra, father, bekir, playMs }`. `confess` und `ana` entfallen. Kapitel 3 liest den Stand bisher nur, wenn `confess` gesetzt ist; die Leseprüfung wird minimal auf `v:2` erweitert (siehe Bericht).

## 8. Tests

Musterlösung `game/tools/walkthrough2.js` und QA-Kopie `qa/paths/walkthrough2.js`, neue Hinweise in vier Stufen (`15_hints_k2.js`), Regression `qa/regress/bug_038_k2_kanon.js` (Alipašino-Freigabe, Bekirs Fall, Dose, keine Lana/Nada-Zeilen im Sprechprotokoll, keine JS-Fehler); BUG-006, BUG-010 und BUG-014 prüfen jetzt die neuen Abläufe.

# Umbau Kanon Mala: Vertrag zwischen den Kapiteln

Stand 29.11.2026. Verbindlich für alle, die Kapitel 1–5 nach `design/KANON_MALA.md` (Weg B) und `design/K5_ENTHUELLUNG.md` (Fassung 2) umbauen. Hier steht, was zwischen den Kapiteln übergeben wird und wem welche gemeinsame Datei gehört. **Wer etwas davon ändern muss, schreibt es in seinen Bericht. Er ändert es nicht stillschweigend.**

## 1. Die Wahrheit in einem Absatz (nur für Autoren)

Lana Delić (geb. 3.3.1976, um 11:10) wohnte in **Bistrik**, unter der Brauerei, bei Nada und Esad. Mit Marko war sie nie befreundet, er wohnte in Alipašino, Haus 7, siebter Stock, bei Ruža in Vratnik ab 1992.

Am **19.4.1993** stand sie vorn in der Wasserschlange an der Brauerei, mit zwei Flaschen „DELIĆ“ (roter Filzstift). Zoran nahm ihr die Flaschen ab und schickte sie nach hinten zu seinem Sohn: „Pazi na njega.“ – „Nije moj.“ – „Sad jeste.“ Zoran starb an ihrem Platz, mit ihren Flaschen. Sie hielt Marko die Augen zu („Nemoj gledati, mali“), trug ihm einen Kanister nach Vratnik und klopfte für ihn an Ružas Tor, zweimal kurz, einmal lang. Er sagte „Hvala, mala“. Sie versprach ihm die erste Drei nach dem Krieg. Marko hat den Tag verschüttet.

Danach:
- **12.11.1993:** zwei Fahrscheine „Za prvu trojku poslije rata“.
- **Busnacht Ende November 1993:** gegen ihren Willen, Fahrer Bekir.
- **Split, Hotel Palma, 28.11.1993:** „…ić, L., 17“.
- **Januar 1994:** zurück nach Sarajevo über Mostar.
- **Skela:** Glocke, Seil, Zlata. „Sagt es keinem“, „Mali čeka“. Tod am Samstag, 15.1.1994.

Marko nennt sie seit Split „Mala“. Den Namen hat er ihr 1993 selbst gegeben, ohne es zu wissen.

## 2. Was jedes Kapitel über Mala verraten darf

| Kapitel | darf sagen | darf nicht sagen |
|---|---|---|
| 1 | „Mala“, Sarajevo, Linie 3, hat auf einen Bus gewartet, Register „…ić, L., 17“ | Name, Familie, Brauerei |
| 2 | war während der Belagerung in Sarajevo; Wasser holen allgemein; zwei Fahrscheine „für die erste Drei nach dem Krieg“; Busnacht gegen ihren Willen („versprochen, einem, der nicht mehr fragen kann“, Bekir); das Klopfen als Gewohnheit ohne Bedeutung | Name, Nachname, Nada, Bistrik, Haus/Stockwerk, Kindheit mit Marko, Brauerei, Flaschen, „Nemoj gledati“ |
| 3 | wie sie starb: Skela, Glocke, Seil, Zlata, Herd, „Sagt es keinem“, „Mali čeka“ (unerklärt); Grab „MALA · 15.1.1994“; Kolar: Exhumierung „NN, nannte sich Mala“, Probe im Abgleich | Name, Nada, warum sie dort war, wer „Mali“ ist |
| 4 | Brauerei, Zoran, „Ich war dabei“; „Ich kenne die Stimme“; Kolar: „Zuerst dachten wir, er heißt Delić. Bei ihm lagen zwei Flaschen mit diesem Namen.“; im Bild `k4_april` ein Mädchen mit zwei Flaschen vorn in der Schlange | dass „Delić“ Malas Name ist; Nada; alles aus Kapitel 5 |
| 5 | alles | – |

## 3. Gemeinsame Dateien und Eigentum

| Datei / ID | Eigentümer | Regel |
|---|---|---|
| `12_k2_items.js`, Gegenstand `photo_full` | **K2** | wird **Markos eigenes Foto**: „Ruža, ich mit zehn, hinter uns die Drei. 1988.“ Kein Mädchen, keine Hälften, kein „Mala i Mali“. Name „Das Foto“. ID bleibt `photo_full`. K3/K4/K5 passen nur ihre **Reaktionen** an (kein „das Madl daneben“, keine Ohren-Witze über zwei Kinder). |
| Malas Dose (Geistergegenstand, `tin`) | K2 (Inhalt), alle (Texte) | enthält **zwei Fahrscheine Linie 3**, Rückseite „Za prvu trojku poslije rata. 12.11.93.“ Die halbe Fotografie entfällt. In K3/K4 hält Mala die Dose; ihr Satz dazu bleibt offen („der, die sie braucht“ → „der, für den der zweite ist“). In K5 wird sie stofflich. |
| `mala.c2end` | geschrieben von **K2** (`96_k3_story.js:38-42` liest/schreibt? → K2 schreibt im K2-Abspann, K3 liest) | Felder: `hajra`, `father` bleiben; `confess` und `ana` **entfallen**; neu `bekir` (bool: Bekirs Fall gelöst). K3 und K4 lesen nur `hajra`, `father`, `bekir` und setzen Vorgaben, wenn sie fehlen. |
| Übernahmenotizen K3 (`k3_c_*` in `13_k3_notes.js`, geladen `96_k3_story.js:57`) | **K3** | `k3_c_name`, `k3_c_missing`, `k3_c_promise` entfallen oder werden neu: z. B. `k3_c_tickets` („Zwei Fahrscheine, für die erste Drei nach dem Krieg. Einer ist für jemanden.“), `k3_c_bus` („Sie wollte nicht wegfahren. Sie hatte es einem versprochen, der nicht mehr fragen kann.“). `k3_c_bridge` (Lastwagen, Brücke) bleibt. |
| `mala.c3end` | K3 | unverändert: `consent`, `promise`, `talk2`, `sample`, `asks`, `skips`. |
| Übernahmenotizen K4 (`k4_c_*`) | **K4** | `k4_c_lana` wird z. B. `k4_c_grab`: „Aus Mostar: Mala liegt unter dem Quittenbaum in Skela, bei Zlata. Auf dem Brett steht MALA. Frau Kolar lässt sie exhumieren; die Probe geht in den Abgleich.“ `k4_c_vater` bleibt. |
| `mala.c4end` | K4 | Felder bleiben (`sample`, `sample2`, `kurve`, `slippers`, `nada`, `davor` …). **`nada` bedeutet jetzt:** Jasna hat die Plätzchendose **voll zurückgegeben**. Die Dose ist von **Dragica** (Nachbarin aus Haus 7), nicht von Nada. K5 liest `nada` so. |
| Übernahmenotizen K5 (`k5_c_*`) | **K5** | `k5_c_mala` bleibt sinngemäß. |
| Geisterregeln, Engine (`05_engine.js`, `06_ui.js`), Hinweissystem | niemand | nicht ändern. Fehlt etwas, in den Bericht schreiben. |
| `web/index.html`, `web/sw.js`, `dist/*` | niemand | **nicht committen**, nur lokal bauen (`node game/build.js`). |
| `web/AENDERUNGEN.txt` | Zusammenführung | nicht ändern, Text für den Eintrag in den Bericht. |

## 4. Geister je Kapitel (müssen bleiben, siehe KANON §4a)

- **K2:** Tomaž, Professor Barać, Zora bleiben. **Neu Bekir** (Busfahrer der Busnacht, Busbahnhof `stanica`), kleiner Fall. Alija (Kiosk) bleibt als Verkäufer der zwei Fahrscheine, ohne „die Kleine vom Neunten mit dem Mali“.
- **K3:** Mate, Bato bleiben.
- **K4:** Hansi, Sepp, Gerda bleiben (nicht anfassen außer Querbezügen).
- **K5:** Hamdija bleibt (hält Marko nicht mehr fest). **Neu Senada Hodžić** (Kinderwagen, Augenzeugin des Tauschs).

## 5. Pflichten jedes Kapitels

1. **Code** nach KANON §5 bzw. K5_ENTHUELLUNG.md. Ton wie im Spiel: kurze Sätze, Bosnisch mit Markos Übersetzung, keine religiösen oder nationalen Zeichen.
2. **Notizen, Schlüsse, Hinweise** (vier Stufen) und Beinahe-Treffer anpassen; keine Sackgassen.
3. **Spielstände:** Regelversion des Kapitels erhöhen (`kN.rules`) und alte Notizen und Schalter migrieren, sodass ein alter Stand mitten im Kapitel weiterspielbar ist (alte Lana-Notizen entfernen oder umschreiben, Pflichtbedingungen erfüllbar).
4. **Musterlösung** `game/tools/walkthroughN.js` **und** die QA-Kopie `qa/paths/walkthroughN.js` (gleiche Schritte) anpassen. Grün laufen lassen.
5. **Regressionstests** in `qa/regress/` laufen lassen, die das Kapitel berühren, und anpassen, wo sie den alten Kanon prüfen. Neuer Test `qa/regress/bug_0xx_kN_kanon.js` mit den wichtigsten neuen Abläufen. Nummern: K2 = 038, K3 = 039, K4 = 040, K5 = 041.
6. **Doku:** `LOESUNGN.md`, Konzeptdatei des Kapitels mit einem Kopfvermerk „Kanon geändert 11/2026, siehe design/KANON_MALA.md“.
7. **Committen** in der eigenen Arbeitskopie, ohne Build-Ausgaben. Bericht: was geändert, was getestet (mit Ergebnis), was offen, Text für AENDERUNGEN.

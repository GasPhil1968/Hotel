# Kapitel 3 (Mostar): Umbau nach dem neuen Kanon

Stand 29.11.2026. Grundlage: `design/KANON_MALA.md` (Weg B, §4, §4a, §5 „Kapitel 3“, §8) und `design/UMBAU_VERTRAG.md`. Kapitel 3 zeigt, **wie** Mala starb. **Wer** sie war und **warum** sie unterwegs war, bleibt offen.

## 1. Was der Spieler jetzt erfährt

- Skela, die Glocke, das Seil, Zlata findet sie im Schilf, sie stirbt am Samstag, 15.1.1994, am Herd.
- „Sagt es keinem. Ich will selbst nach Hause kommen.“ und „Mali čeka.“ Zlata hält „Mali“ für einen kleinen Bruder, ein Kind. Niemand erklärt es.
- Das Brett: „MALA · 15.1.1994“. Kolar beantragt die Exhumierung von „NN, nannte sich Mala“. Die Probe geht in den Abgleich mit allen Suchenden.

Nicht mehr im Kapitel: Lana Delić, Nada, der neunte Stock, „Mali = Marko“, Markos Kindheitsschuld (Busnacht, „vier Wochen auf der Treppe“), Ružas Zettel im Ofen, das Skizzenbuch mit dem Jungen.

## 2. Ketten

| Kette | Stand |
|---|---|
| A Brücke | bleibt |
| B Peilung | bleibt (nur „Mali“ aus Malas Mund fällt weg) |
| C Leine/Eierfrau | bleibt. Statt „Kennen Sie Lana Delić?“ fragt Marko nach dem L. aus dem Register: „Ne.“ Erst „Mala“ lässt das Ei fallen. |
| D Zwei Namen | **neu**: *„Sie hat gesagt, sie heißt Mala“* oder *„Unterschrieben mit Mala“* + *„Mala reicht“* (Übernahme, `k3_c_mala`) → **Mala heißt Kleine** (`l3_onetrail`). Dann + *Unter dem Quittenbaum* (`a3_grave`) oder + *„Was hätte ich schreiben sollen?“* (`l3_abreise`) → **Ein Grab ohne Namen** (`l3_twosearches`): Wer sie unter ihrem Namen sucht, findet keine Mala; den Namen muss die Vermisstenstelle finden. Öffnet am Samstag die Frage „Kannten Sie eine Mala?“, am Sonntag den Bleistift. |
| E Vlado | bleibt. Ziel Sarajevo, der Grund offen. „Ihre Mutter sucht sie“ wird „Sie ist nie angekommen“. |
| F Skela-Nacht | bleibt. „Mali čeka“ unerklärt; Ofen-Erinnerung ohne „zu ihm“; Brett ohne „den du mir gegeben hast“. |
| G Vater | bleibt, wird Saat („Woher?“). `e3_avoid`: „einen Namen für eine Fremde“ statt „eine Vermisste für eine Mutter“. |

## 3. Übernahme aus Kapitel 2

- Notizen: `k3_c_bridge` bleibt; `k3_c_name`, `k3_c_missing`, `k3_c_promise` entfallen; neu `k3_c_mala` („Mala reicht“, das L. im Register), `k3_c_tickets` (zwei Fahrscheine, einer ist für jemanden), `k3_c_bus` (sie wollte nicht wegfahren, „einem, der nicht mehr fragen kann“).
- `mala.c2end`: gelesen werden nur `hajra`, `father`, `bekir` (Vorgaben `false`). `confess`, `ana` entfallen, `whyMostar` wird nicht mehr gebraucht.
- `mala.c3end`: unverändert.

## 4. Szenen

- **Ankunft:** Die SMS kommt von Hajra („Jesi li stigao??? H.“), nicht von Nada. Schalter `k3.p.sms` bleibt.
- **Gespräch 1** (Herberge): Marko hat sich einen Auftrag geschrieben („Herausfinden, wer sie war. Sie nach Hause bringen.“). Mala: „Bin ich der Auftrag oder die, die man fragt?“ Neu: ihre Angst, dass sie selbst jemanden hat warten lassen. Wahl `k3.p.promise` a/b/c bleibt.
- **Samstagabend:** Statt Nada ruft Ljerka an (oder, wenn sie nie zurückgerufen hat, Sanja): „Wissen Sie etwas?“ Schalter `k3.d2.call` (alt `k3.d2.nada`), „Mala fragen“ bleibt (`nada2`).
- **Gespräch 2** (Hof): Mala hat das Seil verschwiegen, weil sie sich schämt: Sie hat keine Nacht mehr gewartet, obwohl jemand auf sie wartete. Marko gibt zu, dass er nicht weiß, woher er wusste, dass sein Vater tot ist. Wahl `k3.d3.talk2v` bleibt. Malas Auftrag: „Wenn mich einer sucht, soll er alles wissen.“
- **Grab:** „Ich will wissen, wer ich war. Bevor einer über mein Grab entscheidet.“ Einwilligung a/b/c, „Den haben wir gemacht“ bleiben.
- **Epilog:** Morgens hat Marko niemanden, den er wegen ihr anrufen kann. Er ruft Frau Kolar an (Nummer von Maja). Brücke wie bisher, am Ende „Warum ich?“ – „Ich weiß es nicht.“ Mittags kommt Kolar mit dem Bus aus Sarajevo (`k3.e.kolar`, alt `k3.e.nada`). Mit Vlado nach Skela: Kolar am Grab, Zlata bricht ihr Versprechen ein zweites Mal, gibt ihren Brief von 1996 an das Rote Kreuz (zurück: „Ohne Familiennamen keine Suche“) und Marko das Skizzenbuch (Straßenbahnen, eine Fähre, eine Brücke, Dubrovnik 1991; kein Junge). Kolar schreibt: „NN, nannte sich Mala“. Vermisstenstelle: Antrag auf Exhumierung, Abgleich mit allen Suchenden, Feld „Beziehung“ („Ich kenne ihren Namen nicht. Ich kenne sie.“), „Und Sie?“, Markos Probe (`k3.e.sample` ja/nein), der Anruf in München, der Bus. Im Bus sitzt Mala vor Marko am Fenster.
- **`photo_full`** ist Markos eigenes Foto (Ruža, Marko mit zehn, die Drei). Alle Reaktionen ohne Mädchen.

## 5. Spielstände

`k3.rules` wird **3** (Regelversion 2 bleibt für den Pflichtweg gültig: `R2` heißt jetzt „≥ 2“). Migration beim Laden eines Stands mit `k3.rules` < 3:
- Notizen `k3_c_name/missing/promise` raus, `k3_c_mala/tickets/bus` rein. `l3_onetrail`, `l3_twosearches` behalten ihre IDs, die Texte sind neu.
- `k3.d2.nada` → `k3.d2.call`, `k3.e.nada` → `k3.e.kolar`.
- Epilog: Wer mitten in der alten Szene in Zlatas Küche stand (Nada), bekommt den neuen Ablauf ab dem Grab; Gegenstände `brief1996`/`skizzenbuch` bleiben gültig.

## 6. Tests

Musterlösung (klassisch und `MALA_K3BF=1`), QA-Kopie `qa/paths/walkthrough3.js`, `game/tools/k3tests.js`, Regression (alle K3-Tests), neuer Test `qa/regress/bug_039_k3_kanon.js`.

## 7. Was andere Kapitel wissen müssen

- Kapitel 2 schreibt `mala.c2end` mit `bekir` (bool). K3 liest `bekir`, nutzt es aber nur als Vorgabe (`k3.c2.bekir`); `M.storeC2End` steht noch in `96_k3_story.js` und schreibt `hajra`, `father`, `bekir`.
- Kapitel 4: `k4_c_lana` → `k4_c_grab` (Vertrag). Kolar kennt Marko aus Mostar und hat versprochen, ihn zuerst anzurufen.
- Kapitel 5: Zlatas Skizzenbuch hat Marko; der Bleistift hat Marko („für den, der sie sucht“) und kann ihn Nada geben.

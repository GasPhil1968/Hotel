# Schlüsse: wenige Fragen mit Lücken, den Rest zieht Marko selbst

Stand: 14. Dezember 2026. Ergänzt `design/SYSTEME.md` (eine Bedienung in allen Kapiteln).

## Das Problem

Bisher entstand jeder Schluss, indem man im Notizbuch zwei Notizen nacheinander antippte. Im Spiel gab es 50 solche Schlüsse, über 137 Paare.

Das sind die typischen Momente, in denen man erraten muss, was der Designer denkt. Sie scheitern auf zwei Arten:

- **Der Spieler hat die Idee längst**, findet aber das Paar nicht, das das Spiel hören will. Er steckt fest, obwohl er alles verstanden hat. Beispiel: „Nicht die Alte Brücke“ in Kapitel 3. Wer Malas Brücke im Wasser kennt und weiß, dass die Alte Brücke einen Bogen hat, weiß es schon.
- **Der Spieler probiert alle Paare durch**, bis eines passt, und hat nichts verstanden. Beispiel: die Ketten in der Samstagsrecherche in Kapitel 2 (A + B = C, C + D = E).

Bei vergleichbaren Spielen sind diese Momente der häufigste Grund, nach Hilfe zu suchen.

## Die Entscheidung

1. **Nur 13 Stellen bleiben Rätsel.** Bei ihnen ist der Schluss der eigentliche Aha-Moment eines Falls. Jede steht im Notizbuch unter dem neuen Reiter **„Fragen“**:
   - als Frage („Welche Brücke meint Mala?“),
   - darunter ein Satz mit **zwei sichtbaren Lücken**. Jede Lücke sagt, was hineingehört („[was Mala von ihrer Brücke weiß]“, „[was nicht dazu passt]“).

   Man tippt eine Lücke an, wählt eine Notiz und tippt auf „Prüfen“. Damit ist immer klar, **was** gesucht ist. Nur das **Welches** muss der Spieler selbst finden.
2. **Alle anderen 37 Schlüsse zieht Marko selbst.** Sobald er beide Notizen eines gültigen Paars hat, sagt er den Schluss im nächsten ruhigen Moment (nicht im Gespräch, nicht im Notizbuch, nicht während einer Szene). Oben erscheint dann „Schlussfolgerung: …“. Die Arbeit des Spielers ist das Finden: hinsehen, fragen, als Mala spüren. Das Kombinieren übernimmt Marko.
3. **Im Reiter „Offen“ wird nicht mehr kombiniert.** Notizen sind dort nur zum Lesen da.

## Die 13 Fragen

| Kap. | Frage | Satz (Lücken in Klammern) | Ergibt |
|---|---|---|---|
| 1 | Hatte Ivka wirklich niemanden? | Die Stadt sagt das eine: [was über Ivka gesagt wird]. Ivka selbst sagt etwas anderes: [was sie hinterlassen hat]. | Keine Familie heißt nicht: niemand (Einführung im Prolog) |
| 1 | Wie ist Tonći an dem Abend gekommen? | Verabredet war: [wie er kommen wollte]. Aber an dem Abend: [was dazwischenkam]. | Tonći kam mit der ANKICA |
| 1 | Wo war Nina an dem Abend? | Von Ninas Abend ist geblieben: [eine Spur von Nina]. Verabredet waren die beiden: [wo sie sich treffen wollten]. | Nina hat am Kiosk gewartet |
| 2 | Wie knapp haben sich die beiden verpasst? | Er ging: [wann er ging]. Sie kam: [wann sie kam]. | Elf Minuten |
| 2 | Warum hat er das Buch nie zurückgebracht? | Das Buch musste zurück: [was die Frist sagt]. Aber dann: [was mit der Bibliothek geschah]. | Er konnte es nicht zurückgeben |
| 3 | Welche Brücke meint Mala? | Malas Brücke: [was Mala von ihrer Brücke weiß]. Die Alte Brücke: [was nicht dazu passt]. | Nicht die Alte Brücke |
| 3 | Sucht die Leine einen Ort? | Die Spur führte zuerst: [wohin die Spur zuerst führte]. Heute aber: [wohin die Leine jetzt zeigt]. | Ein Mensch, kein Ort |
| 3 | Hat Bato in der Nacht geschlafen? | Gesagt wird: [was über Batos Nacht gesagt wird]. Dagegen spricht: [was nicht dazu passt]. | Bato war wach |
| 4 | Wie hieß der Sepp wirklich? | Für alle war er: [wer er für die anderen war]. Aber: [was seinen wahren Namen zeigt]. | Giuseppe Ruggiero |
| 4 | Was braucht Herr Lechner, um zu gehen? | Beim ersten Versuch: [wie der erste Versuch war]. Beim zweiten: [wie der zweite Versuch war]. | Gong und Nähe |
| 4 | Was hieß „Nije se vratio“? | In München: [was man dort daraus las]. In Sarajevo: [was man dort damit meinte]. | Derselbe Satz, zwei Städte |
| 5 | Wer hat mich festgehalten? | Was ich nicht mehr weiß: [die offene Frage]. Wo die Antwort liegt: [der Tag am Wasser]. | Eine kleine Hand |
| 5 | Was gehört auf Lanas Grab? | Beide wollen dasselbe: [warum beide den Namen schreiben]. Und doch ist es zweierlei: [eines der beiden Schilder]. | Zwei Hälften |

**Warum gerade diese 13:**
- Je Kapitel bleiben zwei bis drei Stellen.
- Jede ist der Kern eines Falls, also das, was Marko am Ende jemandem sagen muss.
- Bei jeder gibt es eine falsche, aber naheliegende Lesart, die das Spiel mit einem eigenen Satz beantwortet.
- Wo der Schluss nur ein Zwischenschritt war (Zeiten umrechnen, Orte auf der Karte, zwei Aussagen derselben Person), zieht ihn jetzt Marko selbst.

## Regeln im Einzelnen

**Fragen**
- Eine Frage steht im Notizbuch, sobald eine ihrer Notizen bekannt ist. Wenn noch etwas fehlt, sieht man das an der Frage. Die Antwort auf ein falsches Paar sagt es auch („Ich brauche etwas, das Ivka selbst geschrieben hat.“).
- Eine neue Frage hat einen roten Punkt. Das Notizbuch öffnet dann auf „Fragen“.
- Geprüft wird über dieselben Paare wie bisher (`M.DEDUCE`):
  - Jedes gültige Paar zählt, in jeder Reihenfolge.
  - Ein falsches Paar bekommt dieselbe Antwort wie früher beim Verbinden.
  - Ein Paar, das einen anderen Schluss ergäbe, bekommt „Das hängt vielleicht zusammen. Aber es beantwortet nicht diese Frage.“
- Zur Auswahl stehen die offenen Notizen und alle Notizen, die zu dieser Frage passen, die neuesten zuerst. Die Reihenfolge verrät also nichts.
- Eine gelöste Frage bleibt mit Haken in der Liste. Der Satz zeigt dann die beiden Notizen und den Schluss. Was Marko zum Schluss sagt, sagt er, sobald das Notizbuch zu ist.

**Automatische Schlüsse**
- Ein Schluss läuft nur, wenn nichts anderes läuft: kein Gespräch, kein offenes Fenster, keine Szene, kein Telefon, kein Szenenwechsel. Geprüft wird höchstens alle 0,4 Sekunden.
- Bedingungen der Paare gelten weiter. In Kapitel 4 zieht Marko also keinen Schluss aus dem, was Mala noch für sich behält.
- Antworten auf Fehlgriffe (Funktionen in `M.DEDUCE`) laufen nie von selbst.
- **Kapitel 3, die Nacht ordnen:** Das ist ein eigenes Rätsel am Küchentisch bei Zlata (Karten in die richtige Reihenfolge legen). Es startet nicht von selbst. Sobald Marko Vlados Zeiten und Malas Läuten kennt, sagt er einmal: „Das lässt sich ordnen. Am besten an Zlatas Küchentisch.“

**Für Testwerkzeuge**
- `M.TA.combine(a,b)` funktioniert weiter. Hat Marko den Schluss schon selbst gezogen, gilt der Aufruf als gelungen.
- `E.nbQuestion`, `E.nbQState`, `E.nbQTap` und `E.nbTapAt` öffnen und bedienen die Fragen-Seite.

## Dateien

- `game/src/13_zfragen.js`: die 13 Fragen und Hilfsfunktionen (`M.QUESTIONS`, `questionState`, `questionParts`).
- `game/src/05_engine.js`: `autoFind` und `autoDeduce` (automatische Schlüsse, im Spieltakt); `TA.combine`.
- `game/src/06_ui.js`:
  - Reiter „Fragen“ mit Lückensatz (`qPage`, `qTap`, `qFlow`);
  - „Offen“ nur zum Lesen;
  - Hilfetext.
- `game/src/07_shell.js`: Steuerung.
- `game/src/rooms/varos.js`: Prolog, Hinweis „Das gehört ins Notizbuch, unter „Fragen“.“
- `game/src/15_hints_k1.js` … `15_hints_k5.js`: Hinweise sprechen von Fragen und Lücken. Bei automatischen Schlüssen führen sie zur fehlenden Notiz statt zum Verbinden.
- `game/src/lang/bhs_ui.js`, `bhs_nav.js`: Übersetzungen (Kapitel 1 und Oberfläche).
- `qa/regress/bug_043_fragen.js`: Regressionstest.

## Geprüft (14.12.2026)

- Durchläufe Kapitel 1–5, jeweils mit Liste und mit Themenseiten: 10/10 OK, keine JS-Fehler.
- Regression 41/41, darunter der neue `bug_043_fragen.js` (13 Fragen, falsches/richtiges Paar, automatischer Schluss, Fragen nie automatisch, K3-Ordnen).
- Oberfläche Phase 1–6: 33/33, 90/90, 52/52, 92/92, 32/32, 26/26.
  - Phase 5 schwankt auch ohne diese Änderung (alter Stand: 31/32 mit anderem Fehler).
  - Neu dazu: Ein alter Stand mit zwei passenden Notizen lässt Marko gleich nach dem Laden den Schluss sagen. Der erste Tipp danach kann dabei verloren gehen, darum wartet `qa/ui/lib.js loadSlot` jetzt kurz.
- Angepasst:
  - `bug_006`: „Die Achtundvierzigste“ entsteht von selbst.
  - `bug_021`: Seite „Offen“ gezielt aufschlagen.
  - Die Notizbuchprüfung in den Durchläufen für Kapitel 1 (`game/tools/walkthrough.js`, `qa/paths/walkthrough.js`): Die Frage zu Ivka steht unter „Fragen“, und beide Notizen stehen für die Lücken zur Auswahl.
  - `qa/browser/uirun.js`, `qa/uireach.js`, `qa/hints/stufe4.js`.

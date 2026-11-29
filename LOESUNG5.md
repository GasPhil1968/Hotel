# Die Stillen – Kapitel 5: Sarajevo („Angekommen“) · Komplettlösung

Diese Lösung verrät alles, auch das Ende der Geschichte. Wer erst einmal nur einen Schubs braucht, findet im Spiel unter **Menü → Hinweis …** vier Stufen für jedes offene Problem.

**Kanon geändert 11/2026** (siehe `design/K5_ENTHUELLUNG.md`, Fassung 2): Lana Delić und Marko kannten sich als Kinder nicht. Am 19. April 1993 stand Lana vorn in der Wasserschlange an der Brauerei. Zoran nahm ihr die Flaschen ab und schickte sie zu seinem Sohn nach hinten („Pazi na njega.“ – „Nije moj.“ – „Sad jeste.“). Dort, wo sie gestanden hatte, schlug die Granate ein. Kapitel 5 erzählt das in fünf Schlägen: **Name** (Donnerstag, Bistrik), **Flaschen** (Freitag, Gerichtsmedizin), **Tausch** (Freitag, Brauerei), **Bruch** (Freitagnacht, Žuta tabija), **Versprechen** (Samstag, Ružas Tor).

Der Weg unten ist der Weg des automatischen Durchlaufs (`game/tools/walkthrough5.js`), ohne Stand aus Kapitel 4 (Zustimmung b, Versprechen a, Probe ja, Pantoffeln und Dragicas Dose aus München). Er braucht 67 Schritte. Die Variante (`MALA_K5VAR=1`, 63 Schritte) steht am Ende.

**Bedienung in Kürze**
- **[M]** heißt: als Marko spielen. **[G]** heißt: als Mala spielen. Gewechselt wird über das Porträt unten links oder mit Tab.
- Mala geht durch Wände, sieht, spürt und lauscht. Anfassen kann sie nichts. In Sarajevo geht sie mit Marko; allein reist sie nicht.
- Mala hat in Kapitel 5 das Verb **„Zeichne“**. Es erscheint nur, wo eine Scheibe von Markos Atem beschlagen ist.
- Marko sieht einen Geist erst, wenn Mala ihn gefunden hat oder wenn der Geist sich zeigt.
- „Verbinden“: im Notizbuch zwei Notizen nacheinander antippen.
- **Ein Abschnitt endet von selbst,** sobald seine Pflichtschritte erledigt sind. In der Donnerstagnacht geht man in der Pension ins **Bett**. Am hellen Tag sagt das Bett, was noch fehlt, aber nicht, wo.
- **Punkt ohne Rückkehr:** Am Ende der Freitagnacht legt das Spiel einen eigenen Stand an, „Vor dem Samstag“.
- Keine Sackgassen: falsche Antworten, falsches Klopfen und falsche Reihenfolgen bekommen eine eigene Antwort.
- **Alte Spielstände** (erste Fassung, mit „Wem gehören die Fahrscheine?“) werden beim Laden angepasst. Prolog, Donnerstag und Montag laufen weiter; ab Donnerstagnacht beginnt der Stand mit einem Hinweis am Anfang des laufenden Tages neu.

---

## Prolog – Ankunft (Donnerstag, 1. März 2012, früh)

**1. Busbahnhof**
- Kapitelkarte, das Bild „Im Bus nach Sarajevo“. Mala ist seit Januar in Sarajevo, seit sie aus Skela geholt wurde, und hat acht Wochen selbst gesucht, wer sie war.
- Am Bahnsteig steht Mala unter der Anzeigetafel: „Du siehst ausgeschlafen aus.“ – „Acht …“ – „Acht Grad.“
- **[M]** Mit Mala reden, während Mama daneben steht: „Mit wem redest du?“ – „Mit dem Kiosk.“ Dann „Später.“ (optional).
- **[M]** Am **Kiosk** einen Fahrschein für die Drei kaufen (optional; Mala: „Ich habe zwei. Seit achtzehn Jahren.“). Am Samstag gibt Marko ihn Mama.
- **[M]** Den **Taxistand** benutzen, „Kovači.“ wählen.

**2. Pension Hajra (Kovači)** – Hajra umarmt Mama: „Ružina snaha.“ Mačak starrt auf den leeren Stuhl. Hajra gibt den Schlüssel zu Ružas Haus und sagt, wo Zorans Kanister stehen.

**3. Vratnik: Tor und Garten**
- **[M]** Stadtplan → **Vratnik**. Am grünen Tor hebt Mala die Hand, als wollte sie klopfen: „Hier.“ – „Ich weiß es nicht. Später.“
- **[M]** **Garten** benutzen: nur Holz. **[G]** **Garten** spüren: „Unter der Plane ist etwas Blaues.“ **[M]** **Garten** benutzen: zwei blaue Kanister, VUKOVIĆ. Marko nimmt einen (**Blauer Kanister**).
- Malas Nachhall endet am Knall: „Eine Hand auf seinen Augen. Ein nasser Ärmel. Eine Stimme, jung, nicht viel älter als er: ‚Nemoj gledati, mali.‘“ – „Es ist, als hätte jemand den Deckel zugemacht. Von innen.“ → Notiz *Wer hat mich festgehalten?*
- Mama: „Er hat auf alles seinen Namen geschrieben.“ – „Ich will sehen, wo es war.“ → *„Wo es war“*. „Aber zuerst Haus sieben.“

**4. Haus 7 (Alipašino Polje), Mamas alter Ort**
- Stadtplan → **Alipašino Polje**: „Nicht die Drei. Noch nicht.“ → *Nicht die Drei*.
- **Hauseingang** → Halle: Dragica erkennt Mama. Mama gibt Dragica die Plätzchendose voll zurück („Puna!“). Šehić zeigt das Hausbuch von 1991.
- **Treppe** → siebter Stock: Mama an der alten Tür: „Zweiundneunzig, am Busbahnhof … Pazi na njega.“ → *„Pazi na njega“*. Eine Antwort wählen (alle drei gehen). Danach endet der Prolog.

## Erster Tag – Donnerstag (Schlag 1: Der Name)

**5. Frau Kolars Anruf** – Identifizierung morgen um neun. Und: Die Probe aus Skela hat eine Mutter gefunden, in Bistrik. „Ihren Namen sage ich Ihnen nicht. Das macht sie selbst.“ Der Stadtplan zeigt **Bistrik – Nada**. Andere Orte verweist Marko auf drei Uhr.

**6. Bistrik, dritter Stock**
- Stadtplan → **Bistrik – Nada**. Frau Kolar ist mitgekommen. Mala bleibt auf der Treppe: „Geh vor. Ich will nicht zuerst sehen, wie sie aussieht.“ Das Messingschild liest Marko nicht.
- **[M]** **Nadas Tür** benutzen (klopfen). Nada: „Vi ste je našli.“ – In der Küche die Mappe: „Sedamnaest godina pišem isto pismo.“ „Welcher Name?“ wählen; Nada legt den obersten Brief hin: DELIĆ, LANA, geb. 3. 3. 1976.
- Nada am Fenster: „Lana.“ Mala in der Küchentür: „…Ja.“ – „Sag weiter Mala. Das andere ist ihrs.“ → *Lana Delić*. Nada: Tafel bei Nedžad (*Nadas Tafel*), Begräbnis morgen um zwei, Lanas Zimmer steht offen.
- **[M]** In Lanas Zimmer das **Skizzenbuch** lesen: hinten fehlt eine Seite → *Die fehlende Seite*.
- **[M]** Den **Schreibtisch** lesen (die Mappe) → *Siebzehn Januare*. **[G]** Schreibtisch spüren → *Den Namen laut*.
- **[M]** Mit **Nada**: „Am dritten März ist ihr Geburtstag …“ – „Rodila se u jedanaest i deset …“ → *Zehn nach elf* (zweimal kurz, einmal lang; Mala hat in München so geklopft).

**7. Nedžad, Rade, Damir, die Brauerei**
- **Kazandžiluk** → Nedžad: „Nadas Tafel …“ → *Bis Freitag, zwölf*.
- **Baščaršija** (optional): Rade, „Haben Sie noch die alten Hefte?“ – am 19. April hat er Leute gezählt: hundertzwölf hin, hundertfünf zurück. „Gab es im Krieg Fahrscheine?“ Damir: „Morgen ist ein Begräbnis.“ (Er kommt in Uniform.)
- **Brauerei**: Kopfweh. **[G]** **Hahn** spüren: „Kanisteri u red!“ → *Kanister in die Reihe*. Der Donnerstag endet.

## Donnerstagabend und Nacht

**8. Bei Nada** – Zlata und Vlado bringen das Brett: „Kod mene se zvala Mala.“ → *Zlatas Brett*. **[G]** **Brett** spüren → *Die Lampennacht*.
- Verbinden: *Die Lampennacht* + *Den Namen laut* → **Damit man sie findet**; dann *Damit man sie findet* + *Zlatas Brett* (oder *Nadas Tafel*) → **Zwei Hälften**.
- **Wohnungstür** → „(Gute Nacht sagen …)“ → Pension.

**9. Pension, das kalte Fenster** – **[M]** **Fenster** benutzen: Mala zeichnet in Markos Atem eine Drei. „Versuch es auf dem Spiegel“, „Noch einmal“, „Acht Wochen kein Kopfweh.“ Die Dose: „Einer ist für mich. Der andere für einen, dem ich etwas versprochen habe. Ich weiß nicht mehr, wem.“ → *In meinem Atem*, *Zwei Fahrscheine*.

**10. Nachts an der Brauerei** – Den **Kanister** mit der **Mitte** (oder dem Brückenkopf) benutzen: Hamdija erscheint (*Der Mann am Hahn*). Mit ihm reden („Welches Jahr“, „Was ist in dem Kasten“). **[G]** **Blechkasten** ansehen → *Im Kasten* („Sedam.“). Pension → **Bett**.

## Zweiter Tag – Freitag (Schläge 2 und 3)

**11. Gerichtsmedizin, neun Uhr: Die Flaschen** – „Zdravo, Zorane.“ Der Rechenschieber Z. V. Dann ein zweiter Beutel: zwei Plastikflaschen, roter Filzstift: **DELIĆ**. „Zuerst dachten wir, er heißt so.“ Mala: „…Das sind meine.“ Schwarzblende. → *Zwei Flaschen DELIĆ*, *Drei ohne Namen*.

**12. Brauerei: Hamdija**
- **[G]** **Hahn**, **Mitte**, **Brücke** spüren: vorn eine mit zwei Flaschen, ein Mann in blauer Jacke geht zu ihr; in der Mitte nur ein Ton; hinten eine kleine Hand auf den Augen → *Der neunzehnte April*.
- Verbinden: *Wer hat mich festgehalten?* + *Der neunzehnte April* → **Eine kleine Hand**.
- **[M]** Hamdija: „Sie haben mir danach beide Kanister gefüllt …“ und „Den Rechenschieber …“ → „Ti si mali.“ – „Otvori.“ **Blechkasten** öffnen → **Hamdijas Liste** (Nr. 3 mit den Flaschen DELIĆ in den Händen, Nr. 5 die Frau mit dem Kinderwagen).
- Optional verbinden: *Zwei Flaschen DELIĆ* + *Sieben Zeilen* → **In den Händen**.
- Gerichtsmedizin: Frau Kolar die **Liste** geben. Zurück zu Hamdija: „Sie sind gefunden.“ **[G]** Hamdija **hinüberbringen**. Vorher: „Nisam te ja držao, mali. Ja sam bio naprijed.“ – „Pitaj nju.“

**13. Senada Hodžić, die Frau mit dem Kinderwagen**
- **[G]** Die leere Stelle neben dem Hahn **ansehen**: Mala findet sie. **[G]** Sie **spüren**: am Griff eingeritzt AMRA → *„Amra“*.
- Kovači: **Hajra** „Kannten Sie eine Amra?“ → *Die Mutter der kleinen Amra* (Senada, aus den Hochhäusern).
- Haus 7, Halle: **Dragica** „Eine Senada aus diesem Haus …“ (oder das **Hausbuch** lesen: 5. Stock, Hodžić) → *Senada Hodžić*.
- Brauerei: mit ihr reden. Falsche Anreden haben eigene Antworten („Ich bin nicht ‚die mit dem Kinderwagen‘.“, „Amra spava.“). **„Senada Hodžić.“** – Sie erzählt den Tausch: „Nije moj.“ – „Sad jeste.“ **[G]** Senada **hinüberbringen**: „Amra je budna.“

**14. Vorn: Der Tausch** – **[G]** Die **Mitte der Gasse** spüren. Erinnerungsbild „19. April, vorn“. „Er hat mich an deine Stelle geschickt. Und sich an meine gestellt.“ Eine Wahl („Du hast es gewusst“, „Er hat dich gerettet“, Weggehen) → *„Sad jeste“*.
- Optional: Frau Kolar „Nummer fünf heißt Senada Hodžić.“ (dann nennt ihre SMS am Montag drei Namen).

**15. Bistrik, kurz nach eins: Die Seite** – **Nadas Tür**: Mala wartet auf der Bank. Mit **Nada**: „Ist Lana am neunzehnten April dreiundneunzig ohne Wasser nach Hause gekommen?“ – „Bez vode. Bez boca.“ Die Seite aus dem Portemonnaie: „Pivara, 19. 4. 93. Mali. Pazi na njega.“ – „Das bin ich.“ → **Die Seite**, *„Pazi na njega“*. Draußen auf der Treppe Malas Satz dazu.

**16. Zwei Namen** – Bei Nada: Zlata „Siebzehn Briefe …“, Nada „In Skela hat sie selbst …“, dann „Ein Vorschlag“. Nedžad: „Wir haben den Text.“ – LANA DELIĆ · 3. 3. 1976 · keine dritte Zeile. Bei Nada: **Vlado** montiert. Danach beginnt das Begräbnis.

## Lanas Begräbnis (Freitag, 14 Uhr)
- Mama weiß es (auf dem Weg erzählt). „Jetzt passen sie zusammen.“ Der Quittenableger, „Schief.“ Eine Wahl am Grab, dann: die Seite ins Grab legen oder behalten. Als die Erde fällt, tritt Mama neben Nada.

## Freitagabend und Nacht (Schlag 4: Der Bruch)
- Totenmahl: Mama am einen Ende, Nada am anderen. **[M]** Mama „Mama?“; **[G]** Mama spüren (optional) → *Mamas Satz*; **[M]** Nada „Danke, Nada.“
- **Žuta tabija:** „Achtzehn Jahre.“ – „Du warst bei mir, weil er es dir gesagt hat.“ Eine Frage wählen; Malas Antworten: „Den Faden haben wir gemacht.“ → *Den Faden haben wir gemacht*. „Bist du wütend?“ (Ja / Nicht auf dich / Schweigen). Die Dose nehmen: zwei Fahrscheine, „Za prvu trojku poslije rata. 12. 11. 93.“ – „Einer für mich. Einer für dich.“ Morgengrauen: „Sretan rođendan.“ – „Sechsunddreißig.“ – „Siebzehn.“ – „Beides.“
- **Bank** benutzen → „(Den Samstag beginnen.)“ (Punkt ohne Rückkehr).

## Samstag – Zehn nach elf (Schlag 5: Das Versprechen)
- Frühstück. (Gibt Marko Mama die Dose: „Die sind für dich.“)
- Stadtplan → **Bistrik – Nada**. Mala: „Ich kann nicht klopfen. Du musst.“ **Nadas Tür** benutzen, warten, dann **„(Klopf. Klopf. Klooopf.)“** – zweimal kurz, einmal lang. Falscher Rhythmus: Nada öffnet an der Kette, Mala: „Das Lange zuletzt.“ Richtig: „…Tako je samo ona kucala.“
- **Balkontür** anhauchen, **[G]** zeichnen, anhauchen, **[G]** zeichnen, **[M]** die Räder: Nada: „Stigla si.“ – „Jesam, mama.“ → *„Stigla si.“*
- Die Drei um 11:44: Mama wartet an der Haltestelle („Jetzt.“). Marko entwertet beide Fahrscheine von 1993. Mala am Fenster, Marko daneben, Nada und Mama dahinter: „Vaš muž je uzeo njene boce.“ – „…Und Ihre Tochter hat meinen Sohn nach Hause gebracht.“
- Endstation: Hajra mit zwei Taschen, Rade: „Dva.“ Marko bekommt **Hajras Taschen**.
- **Gasse nach Vratnik** benutzen. Ružas Tor: **[M]** Tor benutzen: „Die Hände sind voll. Ich kann nicht klopfen.“ **[G]** **Ružas Tor** spüren: Mala klopft. Erinnerungsbild „Ružas Tor, 19. April 1993“: „Hvala, mala.“ – die erste Drei. → *Die erste Drei*.
- Im Licht sitzt Papa, blaue Jacke, Brille: „Er wartet doch. Darauf, dass ich sage, dass ich aufgepasst habe.“ „Kommst du?“ – „Nein.“ Die Mütze. „Drži se, mali.“ Hand nehmen, loslassen. „Jetzt bin ich fertig.“ Papa gibt ihr die Hand.
- Mittagessen unter Ružas Dach: **Mama** ansprechen; die Fahrscheine: „Njen.“ – „Vaš.“ – „Behalte ihn.“

## Epilog – Montag
- Brauerei: **Kanister** mit dem **Hahn** benutzen, nach **Vratnik** in Ružas Küche tragen.
- Zorans Begräbnis: „Poginuo.“ Nada stellt zwei leere Flaschen, frisch beschriftet VUKOVIĆ, an die Tafel: „Da ih ne izgubi.“
- Ružas Küche: Papas Zeichnung für Ana (1990, mit runden Rädern), Kolars SMS, Vesnas Artikel. **Fenster** benutzen: die Drei mit Rädern, zwei Gesichter im Fenster. „Dahinter ist die Stadt.“ Abspann.

## Variante (`MALA_K5VAR=1`)
Übernahme Zustimmung c, Probe aus dem Konsulat, Kurve, ohne Pantoffeln und Dose, Davor. Taxi nach Vratnik, kein Fahrschein, ohne Rade und Damir; am siebten Stock schweigen; Senadas Nachname aus dem Hausbuch; Kolar erfährt den Namen nicht (SMS: „Für Nummer fünf habe ich nichts“); vorn weggehen; die Seite „Sie gehört Ihnen.“ und ins Grab; auf der Bastei schweigen; einmal falsch klopfen; „Das ist …“ in der Küche („Šuti, sine.“); am Tor warten, „Noch nicht.“, Mütze gerade.

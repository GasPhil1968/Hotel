/* Bosnisch/Kroatisch – Kapitel 1: rooms/flat.js, Nachtrag (Dienstag: Seite 31 für den Kunden in Graz, Anrufbeantworter, Nachruf, Nacht;
   Mittwochabend: das Kennenlernen in der Wohnung; nach Ivka und Donnerstagmorgen; Hotspots der neuen Zustände)
   Sprachformen (STYLE_BHS.md): Marko = Standardkroatisch, an Mala { hr, bs } (bs = Sarajevo-Bosnisch), Selbstgespräche und
   Beschreibungen kroatisch; Mala und g:{…} = Sarajevo-Bosnisch; Vesna, Sanja = Standardkroatisch mit leichter Split-Färbung;
   Erzähler, Namen, Titel = Standardkroatisch. Dokumente: Brief und Mails des Grazer Kunden Standardkroatisch, Markos
   Übersetzungssätze als seine kroatische Wiedergabe; die italienische Anleitung bleibt italienisch (Einträge auf sich selbst).
   Abgestimmt mit bhs_k1_i.js und bhs_k1_j.js: lampica, kotao, tlak; „bez kontakata“; „Nema poznate rodbine.“; „Obično jutro“. */
(function(M){ 'use strict'; if (!M.trAdd) return;
M.trAdd('bhs', {
  // ---------------------------------------------------------------- Hotspots: neue Zustände (Seite 31, Glas, Gläser, Donnerstagmorgen)
  'Die Bura hat den Himmel blank geputzt. Unten liegt die Mole, leer, wie jeden Morgen.': 'Bura je očistila nebo do sjaja. Dolje leži mol, prazan, kao svakog jutra.',   // Marko (Donnerstagmorgen)
  'Der Laptop. Zwei neue Mails. Die Welt hat weitergemacht, während ich geschlafen habe.': 'Laptop. Dva nova maila. Svijet se vrtio dalje dok sam spavao.',   // Marko
  'Seite einunddreißig ist abgeschickt. Noch siebzehn. Die Maschine kann warten. Maschinen können das.': 'Trideset i prva stranica je poslana. Još sedamnaest. Aparat može čekati. Strojevi to znaju.',   // Marko
  'Ein Glas Wasser, voll. Ich habe es gestern Abend hingestellt. Für wen, weiß ich nicht mehr genau. Für mich, nehme ich an.': 'Čaša vode, puna. Sinoć sam je stavio ovdje. Za koga, više ne znam točno. Za sebe, pretpostavljam.',   // Marko
  'Das Glas, das ich ihr hingestellt habe. Voll. Sie hat es nicht genommen. Sie konnte es nicht.': 'Čaša koju sam joj stavio. Puna. Nije je uzela. Nije ni mogla.',   // Marko
  'Sein Glas für mich. Ich lasse es stehen. Etwas anderes kann ich damit ja nicht machen.': 'Njegova čaša za mene. Neka stoji. Ništa drugo s njom ionako ne mogu.',   // Mala (g)
  'Wassergläser': 'Čaše za vodu',   // Name
  'Zwei Wassergläser vom Markt. Sie passen nicht zusammen. Ich auch nicht zu ihnen.': 'Dvije čaše za vodu s tržnice. Ne pristaju jedna drugoj. Ni ja njima.',   // Marko
  'Ein Glas. Das macht man so, wenn jemand in der Wohnung steht. Auch wenn er nicht da sein dürfte.': 'Čaša. Tako se radi kad netko stoji u stanu. Čak i ako ne bi smio biti tu.',   // Marko (für sich)
  'Wasser trinke ich aus dem Hahn. Wie ein Student.': 'Vodu pijem iz slavine. Kao student.',   // Marko
  'Ich habe keinen Durst. Nur Kopfweh.': 'Nisam žedan. Samo me boli glava.',   // Marko
  'Gläser. Ich weiß noch, wie sich Glas anfühlt. Kalt und glatt.': 'Čaše. Još znam kakvo je staklo na dodir. Hladno i glatko.',   // Mala (g)
  '„Spia“: Leuchte, Kontrolllicht. Auch: Spion. Das Wörterbuch weiß, was das Wort heißt. Welche Leuchte gemeint ist, weiß es nicht.': '„Spia“: lampica, kontrolno svjetlo. Također: špijun. Rječnik zna što riječ znači. Na koju se lampicu misli, to ne zna.',   // Marko
  'Ich schlage nach, was ich schon weiß. Das beruhigt.': 'Tražim u rječniku ono što već znam. To smiruje.',   // Marko
  'Das war ich. Im Halbschlaf. Ich muss es gewesen sein.': 'To sam bio ja. U polusnu. Mora da sam to bio ja.',   // Marko (Donnerstagmorgen, allein)
  'Das Foto liegt mit dem Bild nach unten. Wie immer.': 'Fotografija leži licem prema dolje. Kao i uvijek.',   // Marko
  'Heute nicht. Heute will ich einen Kaffee, den jemand anders gemacht hat.': 'Danas ne. Danas hoću kavu koju je skuhao netko drugi.',   // Marko
  'Ich trinke aus der hohlen Hand. Kalt. Das hilft mehr als jeder Kaffee.': 'Pijem iz šake. Hladna. To pomaže više od ikakve kave.',   // Marko
  'Leitungswasser. Mehr habe ich nicht anzubieten.': 'Voda iz slavine. Više nemam što ponuditi.',   // Marko (wie das Glas in bhs_k1_j.js)
  'Das Glas ist schon voll.': 'Čaša je već puna.',   // Marko
  'Nicht noch einmal. Ich habe zum ersten Mal seit Tagen geschlafen. Das reicht für eine Woche.': 'Ne opet. Spavao sam prvi put nakon više dana. To mi je dosta za cijeli tjedan.',   // Marko
  'Seite einunddreißig liegt noch auf dem Schreibtisch. Der Kunde will sie heute, und er zahlt nach Seiten.': 'Trideset i prva stranica još leži na stolu. Klijent je želi danas, a plaća po stranici.',   // Marko
  'Ich gehe nicht, solange jemand in meiner Wohnung steht, den es nicht gibt.': 'Ne idem nikamo dok mi u stanu stoji netko tko ne postoji.',   // Marko (Wechselsatz 1)
  'Erst will ich wissen, wer da steht.': 'Najprije hoću znati tko to tu stoji.',   // Marko (Wechselsatz 2)
  // ---------------------------------------------------------------- Anrufbeantworter: Vesna und Sanja
  '„Von der Stadt habe ich eine Notiz: alleinstehend, keine Kontakte zur Nachbarschaft. Freitag räumen sie die Wohnung. Die Nachbarin, Gospođa Zdenka, hat den Schlüssel. Zweitausend Zeichen, bis morgen früh. Danke dir.“': '„Od Grada imam bilješku: živjela sama, bez kontakata sa susjedstvom. U petak prazne stan. Ključ ima susjeda, gospođa Zdenka. Dvije tisuće znakova, do sutra ujutro. Aj, hvala ti.“',   // Vesna (Telefon)
  '„Marko, Sanja. Der Brief aus Triest liegt immer noch bei mir. Du hast Dienstag gesagt. Heute ist Dienstag. Die rufen um vier wieder an.“': '„Marko, Sanja ovdje. Pismo iz Trsta još je kod mene. Rekao si da ćeš u utorak. Evo, danas je utorak. Opet zovu u četiri.“',   // Sanja (Telefon)
  'Sanja zuerst. Die Toten haben Zeit. Lieferanten nicht.': 'Prvo Sanja. Mrtvi imaju vremena. Dobavljači nemaju.',   // Marko
  // ---------------------------------------------------------------- Prolog, Dienstag: Seite 31 (Brief und Mails des Kunden: Standardkroatisch; die italienische Anleitung bleibt italienisch)
  'Kaffee Kovač GmbH · Graz': 'Kaffee Kovač GmbH · Graz',   // Titel (Firmenname, bleibt)
  'Sehr geehrter Herr Vuković,': 'Poštovani gospodine Vukoviću,',   // Dokument (Kunde)
  'anbei die Seiten 1–11 und 13–48 der Bedienungsanleitung.': 'u privitku su stranice 1–11 i 13–48 uputa za uporabu.',   // Dokument (Kunde)
  'Seite 12 (Zeichnungen) reichen wir nach.': 'Stranicu 12 (crteže) šaljemo naknadno.',   // Dokument (Kunde)
  'Wir bitten um Lieferung bis heute.': 'Molimo isporuku najkasnije danas.',   // Dokument (Kunde)
  'Mit freundlichen Grüßen': 'S poštovanjem',   // Dokument (Kunde; auch K2 stanica.js)
  'R. Kovač': 'R. Kovač',   // Dokument (Unterschrift)
  'Seite zwölf reichen sie nach. Seit drei Wochen.': 'Dvanaestu stranicu šalju naknadno. Već tri tjedna.',   // Marko
  'Der letzte Satz auf Seite 31': 'Zadnja rečenica na stranici 31',   // Option (Beschriftung)
  'Manuale d’uso · pagina 31': 'Manuale d’uso · pagina 31',   // Titel (italienisch, bleibt)
  '8.4  Pulizia della caldaia': '8.4  Pulizia della caldaia',   // Dokument (italienisch, bleibt)
  'Prima di svitare il tappo della caldaia,': 'Prima di svitare il tappo della caldaia,',   // Dokument (italienisch, bleibt)
  'attendere che la spia si spenga.': 'attendere che la spia si spenga.',   // Dokument (italienisch, bleibt)
  '„Bevor Sie den Kesseldeckel abschrauben, warten Sie, bis die Leuchte erlischt.“': '„Prije nego što odvrnete poklopac kotla, pričekajte da se lampica ugasi.“',   // Marko (seine Übersetzung)
  'So steht es da. Nur hat die Maschine zwei Leuchten. Eine grüne und eine rote.': 'Tako piše. Samo što aparat ima dvije lampice. Zelenu i crvenu.',   // Marko
  'Welche gemeint ist, zeigt die Zeichnung auf Seite zwölf. Seite zwölf hat mir der Kunde nicht geschickt.': 'Na koju se misli, pokazuje crtež na dvanaestoj stranici. Dvanaestu stranicu klijent mi nije poslao.',   // Marko
  'Weiter vorn nachlesen: Seite 30': 'Listati unatrag: stranica 30',   // Option (Beschriftung)
  'Seite 30 · meine Übersetzung von gestern': 'Stranica 30 · moj jučerašnji prijevod',   // Titel
  '8.2  Kontrollleuchten': '8.2  Kontrolne lampice',   // Dokument (Markos Übersetzung)
  'Grüne Leuchte (6): Die Maschine ist betriebsbereit.': 'Zelena lampica (6): aparat je spreman za rad.',   // Dokument (Markos Übersetzung)
  'Rote Leuchte (5): Im Kessel ist noch Druck.': 'Crvena lampica (5): u kotlu još ima tlaka.',   // Dokument (Markos Übersetzung)
  'Die rote Leuchte zeigt den Druck im Kessel. Und den Kesseldeckel schraubt man nur ohne Druck ab.': 'Crvena lampica pokazuje tlak u kotlu. A poklopac kotla odvrće se samo kad nema tlaka.',   // Marko
  'Den Satz fertig übersetzen und abschicken': 'Prevesti rečenicu do kraja i poslati',   // Option (Beschriftung)
  '„… warten Sie, bis die Leuchte erlischt.“ So steht es da. Abschicken.': '„… pričekajte da se lampica ugasi.“ Tako piše. Poslati.',   // Option (Beschriftung)
  '„… bis die rote Druckleuchte (5) erloschen ist.“ Dazu eine Notiz an den Kunden.': '„… da se crvena lampica tlaka (5) ugasi.“ Uz to napomena klijentu.',   // Option (Beschriftung)
  'Seite 31': 'Stranica 31',   // Titel
  'Rot oder grün? Ich rate nicht bei einem Kessel, der unter Druck steht. Erst nachsehen.': 'Crvena ili zelena? Kod kotla pod tlakom ne nagađam. Najprije provjeriti.',   // Marko
  'Und an den Kunden: „Seite 31 nennt nur ‚die Leuchte‘. Nach Seite 30 ist die rote Druckleuchte gemeint. Bitte prüfen. Seite 12 fehlt mir noch.“': 'A klijentu: „Stranica 31 spominje samo ‚lampicu‘. Prema stranici 30 misli se na crvenu lampicu tlaka. Molim, provjerite. Stranica 12 mi još nedostaje.“',   // Marko (Notiz an den Kunden)
  'Wörtlich ist auch richtig. Sagt man. Der Kunde will es heute.': 'I doslovno je točno. Tako kažu. Klijent to hoće danas.',   // Marko
  'Abgeschickt. Seite einunddreißig von achtundvierzig.': 'Poslano. Trideset i prva stranica od četrdeset i osam.',   // Marko (wie in bhs_k1_j.js)
  'Später weitermachen': 'Nastaviti kasnije',   // Option (Beschriftung)
  'Aufstehen, und der Boden gibt einen halben Schritt nach. Ich halte mich an der Tischkante fest.': 'Ustanem, a pod popusti za pola koraka. Uhvatim se za rub stola.',   // Marko
  'Das habe ich seit Sonntag. Der Jugo, sagt Vesna. In Split ist der Jugo an allem schuld.': 'To imam od nedjelje. Jugo, kaže Vesna. U Splitu je jugo kriv za sve.',   // Marko
  'Wenn es bis Freitag nicht weg ist, gehe ich zum Arzt. Das sage ich auch seit Sonntag.': 'Ako ne prođe do petka, idem doktoru. I to govorim od nedjelje.',   // Marko (wie in der Bar: „Ako ne prođe do petka.“)
  'In der Heizung klopft es. Zweimal kurz, einmal lang.': 'U radijatoru kucka. Dvaput kratko, jednom dugo.',   // Marko (Kanon 11/2026)
  'Ich halte die Luft an. Ich weiß nicht, warum.': 'Zadržim dah. Ne znam zašto.',   // Marko
  'Die Rohre. Im November klopfen sie immer.': 'Cijevi. U novembru uvijek kuckaju.',   // Marko
  // ---------------------------------------------------------------- Nachruf: sachlicher Satz oder genaues Detail (wie Zeitung und Auftragsnotiz)
  'Und die Menschen um sie herum? Die Stadt schreibt: keine Kontakte.': 'A ljudi oko nje? Grad piše: bez kontakata.',   // Marko
  '„Angehörige sind nicht bekannt.“ So steht es in der Notiz.': '„Nema poznate rodbine.“ Tako piše u bilješci.',   // Option (Beschriftung)
  '„Familie hatte sie keine mehr. Aber in Veli Varoš tragen die Kinder ihre Mützen.“': '„Obitelji više nije imala. Ali u Velom Varošu djeca nose njezine kape.“',   // Option (Beschriftung)
  'Ein Satz über die anderen': 'Rečenica o drugima',   // Titel
  'Das ist genauer als „keine Kontakte“. Und es stimmt. Zdenka hat es bestätigt.': 'To je točnije od „bez kontakata“. I istina je. Zdenka je to potvrdila.',   // Marko
  'Sachlich, wie die Stadt. Es ist nicht falsch. Es ist nur nicht alles.': 'Činjenično, kao Grad. Nije pogrešno. Samo nije sve.',   // Marko
  // ---------------------------------------------------------------- Nacht: „Marko.“ aus der Scheibe
  '(Zurück ins Bett. Nicht hinsehen.)': '(Natrag u krevet. Ne gledati.)',   // Option (Beschriftung)
  'Ich lege mich wieder hin. Mit dem Gesicht zur Wand.': 'Opet legnem. Licem prema zidu.',   // Marko
  // ---------------------------------------------------------------- Mittwochabend: das Kennenlernen in der Wohnung (Marko an Mala { hr, bs }, Mala bosnisch)
  'Ich will hinaus. Und dann zieht es. Nicht von der Tür her. Von hinten.': 'Hoću izaći. A onda vuče. Ne od vrata. Odostraga.',   // Marko (für sich)
  'Vor dem Bücherregal steht ein Mädchen. Jeansjacke, grauer Schal. Sie steht da, als stünde sie dort schon eine Weile.': 'Pred policom za knjige stoji djevojka. Traper jakna, sivi šal. Stoji kao da ondje stoji već neko vrijeme.',   // Erzähler
  'Wer bist du? Wie bist du hier hereingekommen?': 'Ko si ti? Kako si ušla ovamo?',   // Marko spricht sie direkt an (bs), bevor sie etwas gesagt hat
  'Durch die Tür.': 'Kroz vrata.',   // Mala
  'Die Tür ist zu.': { hr:'Vrata su zatvorena.', bs:'Vrata su zatvorena.' },   // Marko an Mala
  'Ich prüfe die Tür. Abgeschlossen. Zwei Schlösser und die Kette. Von innen.': 'Provjerim vrata. Zaključana. Dvije brave i lanac. Iznutra.',   // Marko
  'Ich sage doch: durch die Tür.': 'Pa kažem ti: kroz vrata.',   // Mala
  'Sie sitzt nicht und sie steht nicht richtig. Sie ist einfach da.': 'Ne sjedi, a ni ne stoji kako treba. Jednostavno je tu.',   // Marko (Ansehen)
  'Gegen die Lampe sieht man durch sie hindurch.': 'U protusvjetlu lampe vidi se kroz nju.',   // Marko (Ansehen)
  'Ich gehe um sie herum. Sie dreht sich nicht mit, nur die Augen.': 'Obiđem je. Ne okreće se za mnom, samo me prati očima.',   // Marko
  'Gegen die Lampe sieht man durch sie hindurch. Durch die Jacke, den Schal, die Hand.': 'U protusvjetlu lampe vidi se kroz nju. Kroz jaknu, šal, ruku.',   // Marko
  'Fertig?': 'Jesi gotov?',   // Mala
  'Gut. Dann steht da eben jemand. Und ich stehe hier wie ein schlechter Gastgeber.': { hr:'Dobro. Onda tu, eto, netko stoji. A ja stojim ovdje kao loš domaćin.', bs:'Dobro. Onda tu, eto, neko stoji. A ja stojim ovdje kao loš domaćin.' },   // Marko, halb zu sich, halb zu Mala
  'Willst du … ein Glas Wasser?': { hr:'Želiš li … čašu vode?', bs:'Hoćeš li … čašu vode?' },   // Marko an Mala
  'Wenn du willst.': 'Ako hoćeš.',   // Mala
  'Ich kann es nicht halten. Das weißt du jetzt.': 'Ne mogu je držati. Sad to znaš.',   // Mala
  'Sie streckt die Hand aus. Die Finger gehen durch das Glas hindurch. Das Wasser bewegt sich nicht einmal.': 'Ispruži ruku. Prsti prođu kroz čašu. Voda se ni ne pomakne.',   // Erzähler
  '…Entschuldige.': '…Izvini.',   // Mala
  'Ich stelle es hin. Auf den Schreibtisch. Irgendwohin muss es ja.': { hr:'Spustim je. Na pisaći stol. Negdje ipak mora stajati.', bs:'Spustim je. Na pisaći sto. Negdje ipak mora stajati.' },   // Marko, vor Mala
  'Der Boden steht still.': 'Pod miruje.',   // Marko (für sich)
  'Seit Sonntag schwankt er. Und jetzt steht er still.': 'Od nedjelje se ljulja. A sad miruje.',   // Marko (für sich)
  'Du siehst mich.': 'Vidiš me.',   // Mala
  'Und deshalb hört das auf?': { hr:'I zato to prestaje?', bs:'I zato to prestaje?' },   // Marko an Mala
  'Ich glaube, vorher hast du etwas gehört, ohne zu wissen, wen.': 'Mislim da si prije nešto čuo, a nisi znao koga.',   // Mala
  'Davon wird einem schwindlig. Mir wäre es auch schwindlig.': 'Od toga se čovjeku zavrti u glavi. I meni bi se zavrtjelo.',   // Mala
  'Bist du eine Einbrecherin?': { hr:'Jesi li ti provalnica?', bs:'Jesi ti provalnica?' },   // Marko an Mala (Option)
  'Was soll ich hier stehlen? Deine Tassen?': 'Šta da ovdje ukradem? Tvoje šolje?',   // Mala
  'Raus aus meiner Wohnung. Bitte.': { hr:'Van iz mog stana. Molim te.', bs:'Napolje iz mog stana. Molim te.' },   // Marko an Mala (Option)
  'Ich kann nicht weit weg. Ich habe es versucht.': 'Ne mogu daleko. Probala sam.',   // Mala
  'Ich warte. Das kann ich gut.': 'Čekam. To mi dobro ide.',   // Mala
  'Kann dich außer mir jemand sehen?': { hr:'Vidi li te itko osim mene?', bs:'Vidi li te iko osim mene?' },   // Marko an Mala (Option)
  'Katzen. Manchmal ein Kind, das zu lange hinsieht.': 'Mačke. Nekad dijete koje predugo gleda.',   // Mala
  'Vesna? Sanja?': { hr:'Vesna? Sanja?', bs:'Vesna? Sanja?' },   // Marko an Mala
  'Die sehen durch mich durch und ziehen die Schultern hoch, weil es zieht.': 'One gledaju kroz mene i naježe se. Misle da je propuh.',   // Mala
  'Warum redest du mit mir?': { hr:'Zašto razgovaraš sa mnom?', bs:'Zašto pričaš sa mnom?' },   // Marko an Mala (Option)
  'Weil du antwortest.': 'Zato što odgovaraš.',   // Mala
  'Das tue ich nicht.': { hr:'Ne odgovaram.', bs:'Ne odgovaram.' },   // Marko an Mala
  'Jetzt schon.': 'Sad odgovaraš.',   // Mala
  'Was kannst du? Und was nicht?': { hr:'Što ti možeš? A što ne?', bs:'Šta ti možeš? A šta ne?' },   // Marko an Mala (Option)
  'Ich gehe durch Türen. Ich höre, was an Dingen hängt, wenn sie lange bei jemandem waren.': 'Prolazim kroz vrata. Čujem šta ostane na stvarima kad su dugo bile kod nekoga.',   // Mala
  'Anfassen kann ich nichts. Das hast du gesehen.': 'Ništa ne mogu dotaći. To si vidio.',   // Mala
  'Und weit weg von dir kann ich nicht. Ein paar Straßen, dann zieht es.': 'I ne mogu daleko od tebe. Par ulica, i onda vuče.',   // Mala
  'Seit wann bist du hier?': { hr:'Otkad si ti ovdje?', bs:'Otkad si ti tu?' },   // Marko an Mala (Option)
  'Seit gestern. Seit der Kirchentreppe in Varoš.': 'Od juče. Od stepenica kod crkve u Varošu.',   // Mala
  'Da stand jemand. Ich dachte, ich hätte mich geirrt.': { hr:'Netko je ondje stajao. Mislio sam da sam se prevario.', bs:'Neko je tamo stajao. Mislio sam da sam se prevario.' },   // Marko an Mala
  'Hast du nicht.': 'Nisi.',   // Mala
  'Seit gestern. Seit du in Ivkas Gasse warst.': 'Od juče. Otkad si bio u Ivkinoj ulici.',   // Mala
  'Und letzte Nacht. Am Fenster.': { hr:'I sinoć. Kod prozora.', bs:'I sinoć. Kod prozora.' },   // Marko an Mala
  'Ich wollte nicht, dass du erschrickst. Es hat nicht geklappt.': 'Nisam htjela da se prepadneš. Nije uspjelo.',   // Mala
  'Warum fühle ich mich jetzt anders?': { hr:'Zašto se sad osjećam drukčije?', bs:'Zašto se sad osjećam drugačije?' },   // Marko an Mala (Option)
  'Vorher hast du an mir vorbeigehört. Ich glaube, davon wird einem schlecht.': 'Prije si me prečuo. Mislim da je od toga čovjeku muka.',   // Mala
  'Das ist keine Erklärung.': { hr:'To nije objašnjenje.', bs:'To nije objašnjenje.' },   // Marko an Mala
  'Nein. Es ist das, was ich weiß.': 'Nije. To je ono što znam.',   // Mala
  'Gut. Genug für heute.': { hr:'Dobro. Dosta je za danas.', bs:'Dobro. Dosta je za danas.' },   // Marko an Mala (Option)
  'Wann ist dir zum ersten Mal der Boden richtig weggekippt? Nicht das Kopfweh. Nicht der halbe Schritt beim Aufstehen. Ganz weg.': 'Kad ti je prvi put pod stvarno pobjegao ispod nogu? Ne glavobolja. Ne onih pola koraka kad ustaneš. Skroz.',   // Mala
  'An der Riva. Am letzten Poller.': { hr:'Na Rivi. Kod zadnje bitve.', bs:'Na Rivi. Kod zadnje bitve.' },   // Marko an Mala (Option)
  'In der Bar, bei Sanja.': { hr:'U baru, kod Sanje.', bs:'U baru, kod Sanje.' },   // Marko an Mala (Option)
  'Hier, am Schreibtisch.': { hr:'Ovdje, za pisaćim stolom.', bs:'Ovdje, za pisaćim stolom.' },   // Marko an Mala (Option)
  'In Ivkas Wohnung.': { hr:'U Ivkinu stanu.', bs:'U Ivkinom stanu.' },   // Marko an Mala (Option)
  'Ich weiß es nicht mehr.': { hr:'Više se ne sjećam.', bs:'Više se ne sjećam.' },   // Marko an Mala (Option)
  'Am Ende der Mole.': 'Na kraju mola.',   // Mala
  'Ich war hinter dir. Und vor dir war auch jemand. Du hast es nur nicht gesehen.': 'Bila sam iza tebe. I ispred tebe je bilo nekoga. Samo nisi vidio.',   // Mala (wie das Zitat in der Notiz m_first)
  'Da war niemand. Da war ein Poller.': { hr:'Ondje nije bilo nikoga. Ondje je bila bitva.', bs:'Tamo nije bilo nikoga. Tamo je bila bitva.' },   // Marko an Mala
  'Ja. Und jemand, der daneben wartet.': 'Jah. I neko ko čeka pored nje.',   // Mala
  'Bei Sanja? War das der Boden? Oder der Kaffee?': 'Kod Sanje? Je li to bio pod? Ili kahva?',   // Mala
  '…Der Kaffee. Und mir war schlecht. Gedreht hat sich nichts.': { hr:'…Kava. I bilo mi je loše. Ništa se nije vrtjelo.', bs:'…Kahva. I bilo mi je muka. Ništa se nije vrtjelo.' },   // Marko an Mala
  'Am Schreibtisch, ja. Da hast du dich an der Kante festgehalten.': 'Za stolom, jeste. Tu si se uhvatio za ivicu.',   // Mala
  'Aber das war der halbe Schritt. Ich meine den Moment, in dem du nicht mehr wusstest, wo unten ist.': 'Ali to je bilo onih pola koraka. Ja mislim na trenutak kad više nisi znao gdje je dolje.',   // Mala
  'Da hattest du Kopfweh. Und dir war schlecht. Aber ist dir dort der Boden weggekippt?': 'Tamo te boljela glava. I bilo ti je muka. Ali da li ti je tamo pod pobjegao ispod nogu?',   // Mala
  'Nein. Da nicht.': { hr:'Ne. Ondje ne.', bs:'Ne. Tamo ne.' },   // Marko an Mala
  'Denk an gestern Abend. An die Dämmerung.': 'Sjeti se šta je bilo juče. Pred akšam.',   // Mala
  'Ich glaube, es war an der Riva. Ich war dabei. Vor dir hat jemand gewartet.': 'Mislim da je bilo na Rivi. Bila sam tamo. Ispred tebe je neko čekao.',   // Mala
  'Ich gehe jetzt an die Luft. Vesna hat es verordnet.': { hr:'Sad idem na zrak. Vesna mi je to propisala.', bs:'Sad idem na zrak. Vesna mi je to prepisala.' },   // Marko an Mala
  'Ich komme mit.': 'Idem s tobom.',   // Mala (auch K2 carsija.js)
  'Und wenn ich Nein sage?': { hr:'A ako kažem ne?', bs:'A ako kažem ne?' },   // Marko an Mala
  'Dann komme ich trotzdem. Weit weg von dir kann ich nicht.': 'Onda idem svejedno. Ne mogu daleko od tebe.',   // Mala
  // ---------------------------------------------------------------- Nach Ivka: Heimweg, Mala entgleitet ihm; Donnerstagmorgen allein
  'Die Schuhe. Den Mantel nicht mehr.': 'Cipele. Kaput više ne.',   // Marko (für sich)
  'Du solltest schlafen.': 'Trebao bi spavati.',   // Mala
  'Das sagt Vesna auch.': { hr:'To kaže i Vesna.', bs:'To kaže i Vesna.' },   // Marko an Mala
  'Ich lege mich hin. Nur kurz.': { hr:'Legnut ću. Samo nakratko.', bs:'Legnut ću. Samo nakratko.' },   // Marko an Mala
  'Ich bleibe am Fenster.': 'Ostajem kod pendžera.',   // Mala
  'Mhm.': { hr:'Mhm.', bs:'Mhm.' },   // Marko an Mala
  'Marko?': 'Marko?',   // Mala (Stimme; auch K2 skloniste.js)
  'Marko …': 'Marko …',   // Mala (Stimme)
  'Ein gewöhnlicher Morgen': 'Obično jutro',   // Titel (Karte; wie „Međuigra – Obično jutro“ in bhs_k1_j.js)
  'Morgen. Licht. Die Bura hat den Himmel blank geputzt.': 'Jutro. Svjetlo. Bura je očistila nebo do sjaja.',   // Marko
  'Kein Kopfweh. Zum ersten Mal seit einer Woche kein Kopfweh.': 'Nema glavobolje. Prvi put nakon tjedan dana nema glavobolje.',   // Marko
  'Das Fenster ist zu. Der Riegel hält.': 'Prozor je zatvoren. Zasun drži.',   // Marko
  'Niemand am Fenster. Keine Stimme.': 'Nikoga kraj prozora. Nema glasa.',   // Marko
  'Der Nachruf. Ivkas Wohnung. Drei Nächte ohne Schlaf. Ich habe alles mit ins Bett genommen.': 'Nekrolog. Ivkin stan. Tri noći bez sna. Sve sam to ponio sa sobom u krevet.',   // Marko
  'Eine tote Frau auf der Mole. Ein Mädchen, das durch Türen geht. Ein Tor aus Stein, mitten im Licht.': 'Mrtva žena na molu. Djevojka koja prolazi kroz vrata. Kamena vrata usred svjetla.',   // Marko
  'Ein Traum. Ein langer, genauer Traum. Ich habe immer genau geträumt.': 'San. Dug, precizan san. Uvijek sam precizno sanjao.',   // Marko
  'Das ist nicht mein Glas. Ich weiß, wie das klingt.': 'To nije moja čaša. Znam kako to zvuči.',   // Marko
  'Ich trinke es aus. Es schmeckt nach Leitung. Nach nichts sonst.': 'Ispijem je. Ima okus po cijevima. Ni po čemu drugom.',   // Marko
  'Die Mail aus Graz': 'Mail iz Graza',   // Option (Beschriftung)
  'danke für den Hinweis zu Seite 31 – Sie haben recht, die rote.': 'hvala na napomeni uz stranicu 31 – u pravu ste, crvena.',   // Dokument (Kunde)
  'Seite 12 schicken wir heute.': 'Stranicu 12 šaljemo danas.',   // Dokument (Kunde)
  'Die nächste Anleitung hätten wir auch gern von Ihnen.': 'I sljedeće upute rado bismo povjerili Vama.',   // Dokument (Kunde)
  'Ein Kunde, der sich bedankt. Wenigstens das habe ich nicht geträumt.': 'Klijent koji zahvaljuje. Barem to nisam sanjao.',   // Marko
  'danke für die schnelle Lieferung.': 'hvala na brzoj isporuci.',   // Dokument (Kunde)
  'Unser Techniker fragt zu Seite 31: welche Leuchte?': 'Naš tehničar pita za stranicu 31: koja lampica?',   // Dokument (Kunde)
  'Die grüne geht nie aus, solange die Maschine läuft.': 'Zelena se ne gasi dok god aparat radi.',   // Dokument (Kunde)
  'Bitte bis Montag korrigieren. R. Kovač': 'Molimo ispravak do ponedjeljka. R. Kovač',   // Dokument (Kunde)
  'Die rote. Ich wusste es am Dienstag schon. Ich hatte es nur eilig.': 'Crvena. Znao sam to već u utorak. Samo mi se žurilo.',   // Marko
  'Korrigiert. Zwei Wörter. Am Dienstag hätten sie mich eine Minute gekostet.': 'Ispravljeno. Dvije riječi. U utorak bi me stajale jednu minutu.',   // Marko
  'Werbung für Druckerpatronen. Und eine Mail von Vesna: „Steht drin. Seite vierzehn. Danke.“': 'Reklama za tintne patrone. I mail od Vesne: „Izašlo je. Stranica četrnaest. Hvala.“',   // Marko (zitiert Vesnas Mail)
  'Den Nachruf noch einmal lesen': 'Još jednom pročitati nekrolog',   // Option (Beschriftung)
  'Abgeschickt am Dienstag, kurz vor Mitternacht. Zwei Tage lang habe ich an sie gedacht. An ihre Tassen, ihren Stuhl, ihr Boot.': 'Poslano u utorak, malo prije ponoći. Dva dana sam mislio na nju. Na njezine šalice, njezinu stolicu, njezin brod.',   // Marko
  'Natürlich träume ich dann von ihr. Der Text erklärt den Traum.': 'Naravno da je onda sanjam. Tekst objašnjava san.',   // Marko
  'Die Mützen und die Socken habe ich nicht geträumt. Die hat Zdenka bestätigt. Am Dienstag. Vor allem anderen.': 'Kape i čarape nisam sanjao. Njih je potvrdila Zdenka. U utorak. Prije svega ostalog.',   // Marko
  'Zuklappen': 'Zaklopiti',   // Option (Beschriftung)
  'Mein Notizbuch. Ein Fahrtenbuch von 1984. Ein Seesack. Ein Brief, über Dampf geöffnet. Alles in meiner Schrift.': 'Moja bilježnica. Brodski dnevnik iz 1984. Mornarska vreća. Pismo otvoreno na pari. Sve mojim rukopisom.',   // Marko
  'Ich war im Hafenamt. Ich war bei Dinko. Das war alles wirklich. Nur die Frau auf der Mole hat mein Kopf dazugeschrieben.': 'Bio sam u lučkoj kapetaniji. Bio sam kod Dinka. Sve je to bilo stvarno. Samo je ženu na molu dopisala moja glava.'   // Marko
});
})(M);

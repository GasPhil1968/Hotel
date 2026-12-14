/* ===== 15_hints_k5.js — Hinweise Kapitel 5 (Sarajevo): je Rätselabschnitt vier Stufen =====
   Stufen: 1 Orientierung · 2 Denkrichtung · 3 Konkreter Ansatz · 4 Nächster Schritt (Konzept 7.1–7.3, Kanon 11/2026: design/K5_ENTHUELLUNG.md).
   {m,g}: g ist Malas Fassung. Ein Thema geht erst auf, wenn seine Voraussetzungen erfüllt sind (open). ===== */
(function(M){
'use strict';
function F(G,k){ return !!G.flags[k]; } function N(G,id){ return G.notes.indexOf(id)>=0; } function I(G,id){ return G.inv.indexOf(id)>=0; }
function P(G,list){ return list.indexOf(G.phase)>=0; }
function found(G){ return !!G.flags['found.senadaH']; }
M.HINTS_K5=[
 // ---------------- Prolog
 {id:'h5a',t:'Ankunft',open:function(G){ return G.phase==='k5_pro' && !F(G,'k5.p.hajra'); },
  s:['Mama ist seit fünfzehn Stunden unterwegs. Erst ein Dach über dem Kopf.','Hajra hat eine Pension in Kovači. Dort wohne ich, wenn ich in Sarajevo bin.','Am Busbahnhof wartet ein Taxi.','Mit dem Taxi nach Kovači fahren.']},
 {id:'h5b',t:'Unter Ružas Dach',open:function(G){ return G.phase==='k5_pro' && F(G,'k5.p.hajra') && !N(G,'b5_hand'); },
  s:['Mama will unter das Dach, das sie achtzehn Jahre bezahlt hat.','Vratnik, Ružas Haus. Hajra hat den Schlüssel gegeben.',{m:'Im Garten liegt etwas unter einer Plane. Mala spürt mehr als ich.',g:'Im Garten liegt etwas unter der Plane. Ich spüre es.'},
     {m:'Zu Mala wechseln und den Garten spüren. Dann als Marko die Plane heben.',g:'Ich spüre den Garten. Dann soll er die Plane heben.'}]},
 {id:'h5c',t:'Haus 7',open:function(G){ return G.phase==='k5_pro' && N(G,'b5_hand') && !F(G,'k5.p.seventh'); },
  s:['Mama will Haus 7 sehen. Unsere alte Tür.','Alipašino Polje, die Hochhäuser. Siebter Stock.',function(G){ return F(G,'k5.p.tin')?'Die Treppe hinauf, bis in den siebten Stock. Mama will an unsere alte Tür.':'In der Eingangshalle sitzt Dragica. Dann die Treppe hinauf.'; },
     function(G){ return F(G,'k5.p.tin')?'Im Treppenhaus mit Mama in den siebten Stock gehen.':'Mit dem Stadtplan nach Alipašino Polje, durch den Hauseingang in die Halle, dann die Treppe hinauf.'; }]},
 // ---------------- Donnerstag
 {id:'h5n0',t:'Bistrik',open:function(G){ return G.phase==='k5_d1' && !F(G,'k5.d1.name'); },
  s:['Frau Kolar hat angerufen. Die Probe aus Skela hat eine Mutter gefunden.','Sie wohnt in Bistrik, unter der Brauerei. Um drei. Den Namen sagt sie selbst.',function(G){ return F(G,'k5.d1.atDoor')?'Die Klingel geht nicht. Hier klopft man.':'Frau Kolar wartet an der Haustür.'; },
     function(G){ return F(G,'k5.d1.atDoor')?'An Nadas Tür klopfen (die Tür benutzen).':'Mit dem Stadtplan nach „Bistrik – Nada“ fahren.'; }]},
 {id:'h5x',t:'Lanas Zimmer',open:function(G){ return G.phase==='k5_d1' && F(G,'k5.d1.name') && (!N(G,'f5_page')||!N(G,'s5_mappe')||!N(G,'f5_klopf')); },
  s:['Nada hat gesagt: Gehen Sie in ihr Zimmer.','Lanas Zimmer: ihre Zeichnungen, ihr Skizzenbuch, Nadas Mappe. Und übermorgen ist ihr Geburtstag.',
     function(G){ if (!N(G,'f5_page')) return 'Das Skizzenbuch auf Lanas Schreibtisch.'; if (!N(G,'s5_mappe')) return 'Die graue Mappe auf Lanas Schreibtisch.'; return 'Nada nach dem dritten März fragen.'; },
     function(G){ if (!N(G,'f5_page')) return 'In Lanas Zimmer das Skizzenbuch lesen.'; if (!N(G,'s5_mappe')) return 'In Lanas Zimmer den Schreibtisch lesen (die Mappe).'; return 'Mit Nada reden: „Am dritten März ist ihr Geburtstag …“'; }]},
 {id:'h5d',t:'Nadas Tafel',open:function(G){ return G.phase==='k5_d1' && F(G,'k5.d1.name') && !N(G,'s5_frist'); },
  s:['Nada hat für Lanas Grab eine Tafel bestellt.','Bei einem Kupferschmied, der genau graviert, was man ihm sagt.','Nedžad, in der Kazandžiluk.','Zu Nedžad fahren und nach Nadas Tafel fragen.']},
 {id:'h5e',t:'Die Hand',open:function(G){ return G.phase==='k5_d1' && F(G,'k5.d1.name') && !N(G,'b5_reihe'); },
  s:['Eine Hand auf meinen Augen, ein nasser Ärmel, eine junge Stimme.','Es hat nach Malz gerochen. Malz riecht man an der Brauerei.',{m:'An der Brauerei pocht mein Kopf. Mala soll den Hahn spüren.',g:'Ich spüre den Hahn an der Brauerei.'},{m:'Zur Brauerei fahren und als Mala den Hahn spüren.',g:'An der Brauerei den Hahn spüren.'}]},
 // ---------------- Donnerstagnacht
 {id:'h5f',t:'Das kalte Fenster',open:function(G){ return G.phase==='k5_n1' && F(G,'k5.n1.home') && !F(G,'k5.n1.atem'); },
  s:['Es ist spät. In meinem Zimmer bei Hajra ist das Fenster kalt.','Draußen liegt Kovači unter Frost. Ich will hinaussehen.','Das Fenster in meinem Zimmer.','Im Zimmer das Fenster benutzen.']},
 {id:'h5g',t:'Der Mann am Hahn',open:function(G){ return G.phase==='k5_n1' && F(G,'k5.n1.home') && N(G,'b5_reihe') && !N(G,'b5_hamdija'); },
  s:['Er zeigt sich nicht. Er wartet auf etwas.','„Kanisteri u red!“ Er ordnet Kanister.',function(G){ return I(G,'kanister')?'Ich habe Papas blauen Kanister.':'Papas blaue Kanister. Einer liegt in Ružas Garten unter der Plane.'; },
     function(G){ return I(G,'kanister')?'Mit dem Kanister nachts zur Brauerei fahren und sich am Hahn anstellen.':'In Vratnik den Kanister holen, dann nachts zur Brauerei.'; }]},
 {id:'h5g2',t:'Schlafen',open:function(G){ return G.phase==='k5_n1' && F(G,'k5.n1.atem') && N(G,'b5_hamdija'); },
  s:['Für heute ist alles getan.','Morgen um neun bei Frau Kolar.','Zurück zu Hajra.','In der Pension ins Bett gehen.']},
 {id:'h5f0',t:'Gute Nacht',open:function(G){ return G.phase==='k5_n1' && F(G,'k5.n1.eve') && !F(G,'k5.n1.home'); },
  s:['Es ist spät. Nada ist müde.','Ich schlafe in der Pension, in Kovači.','Nadas Wohnungstür.','An der Wohnungstür gute Nacht sagen.']},
 // ---------------- Freitag
 {id:'h5h',t:'Frau Kolar',open:function(G){ return G.phase==='k5_d2' && !F(G,'k5.d2.inst'); },
  s:['Um neun bei Frau Kolar.','In der Gerichtsmedizin.','Mama kommt mit. Sie will ihn sehen.','Mit dem Stadtplan zur Gerichtsmedizin fahren.']},
 {id:'h5i',t:'Zwei Namen',open:function(G){ return P(G,['k5_d2','k5_n1']) && N(G,'s5_brett') && !N(G,'s5_beide'); },
  s:['Nada und Zlata müssen sich einigen. Mala entscheidet nicht für sie, ich auch nicht.','Warum hat jede diesen Namen geschrieben? Das Brett weiß es. Und Nadas Briefe.',
     {m:'Mala soll das Brett bei Nada spüren. Und die Mappe in Lanas Zimmer.',g:'Ich spüre das Brett. Und Mamas Mappe.'},
     // Hinweisprobe (P12): Stufe 4 nannte den Schluss, solange ein Nachhall noch fehlte; den Schluss zieht Marko selbst (05_engine.js autoDeduce)
     function(G){ if (!N(G,'s5_nh_brett')) return {m:'Als Mala das Brett bei Nada spüren.',g:'Als Mala das Brett bei Mama spüren.'}; if (!N(G,'s5_nh_mappe')) return {m:'Als Mala den Schreibtisch in Lanas Zimmer spüren.',g:'Als Mala meinen Schreibtisch spüren.'}; return 'Wenn beide Notizen da sind, ziehe ich den Schluss selbst. Einen Moment warten, nichts anderes anfangen.'; }]},
 {id:'h5j',t:'Die Tafel',open:function(G){ return G.phase==='k5_d2' && N(G,'s5_beide') && !F(G,'k5.s.mounted'); },
  s:[function(G){ return F(G,'k5.s.agreed')?'Sie haben sich geeinigt. Jetzt muss es graviert werden.':'Beide haben recht. Jede muss hören, was die andere wollte.'; },
     function(G){ return F(G,'k5.s.agreed')?'Was steht schon auf dem Brett?':'Was hat Zlata gewollt, was Nada? Und was steht schon auf dem Brett?'; },
     function(G){ if (!F(G,'k5.s.toZlata')) return 'Zlata sagen, warum Nada siebzehn Jahre geschrieben hat.'; if (!F(G,'k5.s.toNada')) return 'Nada sagen, warum Zlata „Mala“ geschrieben hat.'; if (!F(G,'k5.s.agreed') && !N(G,'s5_teile')) return 'Was steht schon auf dem Brett, und was hat nur Nada? Im Notizbuch steht dazu eine Frage: „Was gehört auf Lanas Grab?“'; if (!F(G,'k5.s.agreed')) return 'Beiden die zwei Hälften vorschlagen: oben die Tafel, unten das Brett.'; return 'Zu Nedžad: Name und Geburt aufs Messing. Der Tod steht schon auf dem Brett.'; },
     function(G){ if (!F(G,'k5.s.agreed') && !N(G,'s5_teile')) return 'Im Notizbuch unter „Fragen“: „Was gehört auf Lanas Grab?“ In die Lücken gehören „Damit man sie findet“ und „Zlatas Brett“.'; if (!F(G,'k5.s.agreed')) return 'Bei Nada mit Nada und Zlata reden, jeder sagen, was die andere wollte, dann die zwei Hälften vorschlagen.'; if (!F(G,'k5.s.engraved')) return 'Bei Nedžad gravieren lassen: „LANA DELIĆ“, „3. 3. 1976“, keine dritte Zeile.'; return 'Zurück zu Nada nach Bistrik: Vlado montiert Tafel und Brett.'; }]},
 // Hinweisprobe (P12): nach „Otvori.“ nennt Stufe 4 das Öffnen des Kastens, nicht wieder das Gespräch
 {id:'h5k',t:'Hamdija',open:function(G){ return G.phase==='k5_d2' && N(G,'b5_hamdija') && !F(G,'k5.b.gone'); },
  s:[function(G){ if (!N(G,'b5_kasten')) return 'Er lässt mich nicht an den Kasten hinter dem Hahn.'; if (!N(G,'b5_tag')) return 'Er glaubt mir nicht, dass ich der Junge bin.'; if (!N(G,'b5_wer')) return 'Einer hat mich damals festgehalten. Wer, habe ich noch nicht zu Ende gedacht.'; if (!N(G,'b5_drei')) return 'Für ihn ist April 1993. Er weiß nicht, was aus den Gräbern wurde.'; if (!I(G,'liste')&&!F(G,'k5.b.listKolar')) return 'Er muss mich erkennen.'; if (!F(G,'k5.b.listKolar')) return 'Die Liste muss zu Frau Kolar.'; if (!F(G,'k5.b.ready')) return 'Er muss hören, was aus den sieben geworden ist.'; return 'Er ist bereit zu gehen.'; },
     function(G){ if (!N(G,'b5_kasten')) return 'Was ist im Kasten?'; if (!N(G,'b5_tag')) return 'Was weiß nur der Junge von damals?'; if (!N(G,'b5_wer')) return 'Die Hand auf meinen Augen war klein. Und der Mann mit der Schürze stand vorn am Hahn.'; if (!N(G,'b5_drei')) return 'Frau Kolar weiß, was aus dem Grab an der Brauerei wurde.'; if (!I(G,'liste')&&!F(G,'k5.b.listKolar')) return 'Die gefüllten Kanister. Und der Rechenschieber.'; if (!F(G,'k5.b.listKolar')) return 'Drei Tote haben noch keinen Namen.'; if (!F(G,'k5.b.ready')) return 'Sie sind gefunden. Alle sieben.'; return 'Er kann jetzt gehen.'; },
     function(G){ if (!N(G,'b5_kasten')) return {m:'Mala geht durch Wände. Auch in einen Blechkasten.',g:'Ich gehe durch den Kasten.'}; if (!N(G,'b5_tag')) return {m:'Mala soll den Tag spüren: am Hahn, in der Mitte, an der Brücke.',g:'Ich spüre den Tag: am Hahn, in der Mitte, an der Brücke.'}; if (!N(G,'b5_wer')) return 'Im Notizbuch steht dazu eine Frage: „Wer hat mich festgehalten?“ Der Satz zeigt, was fehlt: die offene Frage und der Tag am Wasser.'; if (!N(G,'b5_drei')) return 'In der Gerichtsmedizin nach dem Grab an der Brauerei fragen.'; if (!I(G,'liste')&&!F(G,'k5.b.listKolar')) return 'Ihm beides sagen: die Kanister und den Rechenschieber.'; if (!F(G,'k5.b.listKolar')) return 'Die Liste in die Gerichtsmedizin bringen.'; if (!F(G,'k5.b.ready')) return 'Zu Hamdija an den Hahn.'; return {m:'Mala öffnet die Schwelle. Am Hahn.',g:'Ich mache ihm Licht. Am Hahn.'}; },
     function(G){ if (!N(G,'b5_kasten')) return 'Als Mala den Kasten hinter dem Hahn ansehen.'; if (!N(G,'b5_tag')) return 'Als Mala den Hahn, die Mitte und die Brücke spüren.'; if (!N(G,'b5_wer')) return 'Im Notizbuch unter „Fragen“: „Wer hat mich festgehalten?“ In die Lücken gehören „Wer hat mich festgehalten?“ und „Der neunzehnte April“.'; if (!N(G,'b5_drei')) return 'Frau Kolar nach dem Grab an der Brauerei fragen.'; if (F(G,'k5.b.trust')&&!I(G,'liste')&&!F(G,'k5.b.listKolar')) return 'Den Blechkasten hinter dem Hahn öffnen.'; if (!I(G,'liste')&&!F(G,'k5.b.listKolar')) return 'Mit Hamdija reden und die Kanister und den Rechenschieber nennen.'; if (!F(G,'k5.b.listKolar')) return 'Frau Kolar die Liste geben.'; if (!F(G,'k5.b.ready')) return 'Mit Hamdija reden: Sie sind gefunden.'; return 'Als Mala Hamdija hinüberbringen.'; }]},
 {id:'h5s',t:'Die Frau mit dem Kinderwagen',open:function(G){ return G.phase==='k5_d2' && F(G,'k5.b.gone') && !F(G,'k5.sen.gone'); },
  s:[function(G){ if (!found(G)) return 'Hamdija hat zur Stelle neben dem Hahn gesehen. „Frag sie.“'; if (!N(G,'b5_amra')) return 'Sie will nicht „die mit dem Kinderwagen“ heißen. Wie heißt sie?'; if (!N(G,'b5_kovaci')) return 'Am Griff steht der Name ihres Kindes. Wer kannte die Mutter?'; if (!N(G,'b5_senada')) return 'Senada, aus der Kovači, vorher aus den Hochhäusern. Der Nachname fehlt.'; if (!F(G,'k5.sen.named')) return 'Sie will bei ihrem Namen gerufen werden.'; return 'Sie hat ihren Namen. Sie kann gehen.'; },
     function(G){ if (!found(G)) return {m:'Mala sieht, was ich nicht sehe.',g:'Ich sehe sie. Er nicht.'}; if (!N(G,'b5_amra')) return {m:'Mala soll den Kinderwagen spüren.',g:'Ich spüre den Griff.'}; if (!N(G,'b5_kovaci')) return 'Hajra kennt die halbe Kovači.'; if (!N(G,'b5_senada')) return 'In Haus 7 kennt Dragica jeden, der je im Hausbuch stand.'; if (!F(G,'k5.sen.named')) return 'Sie bei ihrem ganzen Namen rufen.'; return {m:'Mala bringt sie hinüber.',g:'Ich mache ihr Licht.'}; },
     function(G){ if (!found(G)) return 'An der Brauerei als Mala die Stelle neben dem Hahn ansehen.'; if (!N(G,'b5_amra')) return 'Als Mala die Frau mit dem Kinderwagen spüren.'; if (!N(G,'b5_kovaci')) return 'In der Pension Hajra nach Amra fragen.'; if (!N(G,'b5_senada')) return 'In Haus 7 Dragica nach Senada fragen oder das Hausbuch lesen.'; if (!F(G,'k5.sen.named')) return 'An der Brauerei mit ihr reden: „Senada Hodžić.“'; return 'Als Mala Senada hinüberbringen.'; },
     function(G){ if (!found(G)) return 'Zu Mala wechseln und an der Brauerei die leere Stelle neben dem Hahn ansehen.'; if (!N(G,'b5_amra')) return 'Als Mala die Frau mit dem Kinderwagen spüren.'; if (!N(G,'b5_kovaci')) return 'Mit dem Stadtplan nach Kovači, mit Hajra reden: „Kannten Sie eine Amra?“'; if (!N(G,'b5_senada')) return 'Mit dem Stadtplan nach Alipašino Polje, in der Halle mit Dragica reden oder das Hausbuch lesen.'; if (!F(G,'k5.sen.named')) return 'An der Brauerei mit der Frau reden und „Senada Hodžić.“ wählen.'; return 'Als Mala Senada hinüberbringen.'; }]},
 {id:'h5t',t:'Vorn',open:function(G){ return G.phase==='k5_d2' && F(G,'k5.sen.gone') && !N(G,'b5_tausch'); },
  s:['Ein Mädchen mit zwei Flaschen, vorn in der Schlange. Ein Mann in blauer Jacke.','Mala will nach vorn. Dahin, wo die Schlange anfing.',{m:'Die Mitte der Gasse. Der helle Fleck im Pflaster.',g:'Der helle Fleck in der Gasse. Da stand ich.'},'An der Brauerei als Mala die Mitte der Gasse spüren.']},
 {id:'h5u',t:'Die Seite',open:function(G){ return G.phase==='k5_d2' && N(G,'b5_tausch') && !F(G,'k5.d2.page'); },
  s:['Was hat Lana am Abend des neunzehnten April zu Hause gemacht?','Nada weiß es. In Lanas Skizzenbuch fehlt eine Seite.','Nach Bistrik, zu Nada. Allein. Mala wartet auf der Treppe.','In Nadas Wohnung mit Nada reden: „Ist Lana am neunzehnten April ohne Wasser nach Hause gekommen?“']},
 {id:'h5fun',t:'Lanas Begräbnis',open:function(G){ return G.phase==='k5_fun' && !F(G,'k5.fun.done'); },
  s:['Heute wird Lana begraben.','Alle sind gekommen. Nada und Zlata stehen am Pfosten, Mama ein Stück abseits.','Am Grab gibt es nichts zu lösen.','Die Wahlen am Grab treffen. Jede ist richtig.']},
 // ---------------- Freitagabend
 {id:'h5l2',t:'Das Totenmahl',open:function(G){ return G.phase==='k5_d2_n' && !F(G,'k5.e.meal'); },
  s:['Alle sitzen an Nadas Tisch. Mama an einem Ende, Nada am anderen.','Zwei Mütter. Sie reden über Plätzchen, nicht über April.','Mit Mama reden. Und mit Nada.','Mit Mama und mit Nada reden, bis der Abend weitergeht.']},
 {id:'h5l4',t:'Achtzehn Jahre',open:function(G){ return G.phase==='k5_d2_n' && F(G,'k5.n2.started') && !F(G,'k5.n2.done'); },
  s:['Die Žuta tabija. Mala wartet auf der Mauer.','Papa ist an ihrer Stelle gestorben. War sie nur seinetwegen bei mir?','Fragen und antworten. Ehrlich.','Eine der Antworten wählen. Keine ist falsch.']},
 {id:'h5l3',t:'Der Samstag',open:function(G){ return G.phase==='k5_d2_n' && F(G,'k5.n2.done') && !F(G,'k5.sat.started'); },
  s:['Es wird hell. Morgen ist heute.','Ab hier gibt es kein Zurück in die Tage davor.','Auf der Bastei, wenn du bereit bist.','Die Bank auf der Žuta tabija benutzen und den Samstag beginnen.']},
 // ---------------- Samstag
 {id:'h5m',t:'Zehn nach elf',open:function(G){ return G.phase==='k5_sat' && !F(G,'k5.sat.knock'); },
  s:['Heute ist Lanas Geburtstag. Um zehn nach elf.','Nada hat erzählt, wie Lana an jedem Geburtstag an ihre Tür geklopft hat.',function(G){ return F(G,'k5.sat.atDoor')?{m:'Zweimal kurz, einmal lang. Das Lange zuletzt.',g:'Zweimal kurz. Einmal lang. Das Lange zuletzt.'}:'Nach Bistrik, an Nadas Tür. Mala kann nicht klopfen. Ich schon.'; },
     function(G){ return F(G,'k5.sat.atDoor')?'Nadas Tür benutzen und „Klopf. Klopf. Klooopf.“ wählen.':'Mit dem Stadtplan nach „Bistrik – Nada“ fahren.'; }]},
 {id:'h5n',t:'Nadas Küche',open:function(G){ return G.phase==='k5_sat' && F(G,'k5.sat.knock') && !F(G,'k5.sat.drawn'); },
  s:['Nada muss es selbst sehen.',{m:'Was kann Mala, wenn ich dabei bin?',g:'Was kann ich, wenn er dabei ist?'},'Die Balkontür aus Glas. Nada steht in der Küche.',
     // Hinweisprobe (P12): die Stelle heißt im Spiel „Balkontür“
     function(G){ var s=G.flags['k5.sat.draw']||0; return s>=4?'Als Marko die Räder zeichnen: die Balkontür benutzen.':(s%2===0?'Als Marko die Balkontür anhauchen (benutzen).':'Als Mala auf die beschlagene Balkontür zeichnen.'); }]},
 {id:'h5q',t:'Hinauf zu Ruža',open:function(G){ return G.phase==='k5_sat' && F(G,'k5.sat.rode') && !F(G,'k5.sat.atGate'); },
  s:['Hajras Taschen. Das Mittagessen ist unter Ružas Dach, in Vratnik.','Zu Fuß hinauf. Die Hände voll.','Die Gasse nach Vratnik, am oberen Ende des Platzes.','Die Gasse nach Vratnik benutzen.']},
 {id:'h5v',t:'Ružas Tor',open:function(G){ return G.phase==='k5_sat' && F(G,'k5.sat.atGate') && !F(G,'k5.sat.tor'); },
  s:['Die Hände sind voll. Ich kann nicht klopfen.','Wer kann klopfen, wenn ich es nicht kann?',{m:'Mala klopft. Zweimal kurz, einmal lang.',g:'Ich klopfe. Diesmal hört man es.'},{m:'Zu Mala wechseln und Ružas Tor spüren.',g:'Ružas Tor spüren.'}]},
 {id:'h5r',t:'Unter Ružas Dach',open:function(G){ return G.phase==='k5_sat' && F(G,'k5.sat.gate') && !F(G,'k5.sat.done'); },
  s:['Alle sitzen in Ružas Küche. Sechs Tassen.','Die Fahrscheine sind noch in meiner Tasche.','Mama am Tisch.','Mit Mama reden.']},
 // ---------------- Montag
 {id:'h5o',t:'Das Wasser',open:function(G){ return G.phase==='k5_epi' && !F(G,'k5.e.water'); },
  s:['Heute wird Papa begraben. Am Abend sitzen wir unter Ružas Dach.','Kaffee braucht Wasser. Das beste der Stadt kommt aus dem Hahn an der Brauerei.',function(G){ return I(G,'kanister_voll')?'Der Kanister ist voll. Er muss nach Vratnik.':'Den blauen Kanister am Hahn füllen.'; },
     function(G){ return I(G,'kanister_voll')?'Mit dem vollen Kanister nach Vratnik gehen.':'An der Brauerei den Kanister mit dem Hahn benutzen.'; }]},
 {id:'h5p',t:'Die Scheibe',open:function(G){ return G.phase==='k5_epi' && F(G,'k5.e.funeral') && !F(G,'k5.e.done'); },
  s:['Das Fenster neben dem Tisch ist beschlagen.','Lana hat Räder nie gemalt. Papa schon. Ich habe es nie gekonnt.','Das Fenster in Ružas Küche.','Das Fenster benutzen.']},
 // ---------------- zwischen zwei Abschnitten
 {id:'x5day',t:'Der Tag geht weiter',open:function(G){ return P(G,['k5_pro','k5_d1','k5_d2','k5_d2_n','k5_epi','k5_fun','k5_sat']) && !!(M.k5DayReady && M.k5DayReady(G)); },
  s:[function(G){ return ({k5_pro:'Mama hat unsere alte Tür gesehen.',k5_d1:'Für den Donnerstag ist alles getan. Es wird Abend.',k5_d2:'Hamdija und Senada sind gegangen, die Tafel ist fertig, Nada hat mir die Seite gegeben. Es ist bald zwei.',k5_d2_n:'Der Abend geht zu Ende.',k5_epi:'Das Wasser ist in Ružas Küche. Gleich ist elf.',k5_fun:'Das Begräbnis ist vorbei.',k5_sat:'Der Samstag ist zu Ende.'})[G.phase]||'Für jetzt ist alles getan.'; },
     'Der Rest kommt von selbst.','Nichts mehr suchen.','Einen Moment warten: Der nächste Abschnitt beginnt von selbst.']}
];
})(M);

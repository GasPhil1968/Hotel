/* ===== 15_hints_k2.js — Hinweise Kapitel 2 (Sarajevo): je Rätselabschnitt vier Stufen =====
   Stufen: 1 Problem einordnen · 2 Denkrichtung · 3 Konkreter Ansatz · 4 Nächster Schritt.
   Texte sind so geschrieben, dass Mala und Marko sie sprechen können (kein „ich/du“ in der Sache). {m,g}: g ist Malas Fassung.
   Titel nennen nur, was Marko schon weiß; ein Thema geht erst auf, wenn seine Voraussetzungen erfüllt sind (open). */
(function(M){
'use strict';
function F(G,k){ return !!G.flags[k]; } function N(G,id){ return G.notes.indexOf(id)>=0; } function I(G,id){ return G.inv.indexOf(id)>=0; }
// Rade steht nur tagsüber an der Haltestelle (rooms/carsija.js); das Auftragsbuch liegt nach der Gravur auf Nedžads Werkbank
function radeAway(G){ return ['k2_pro','k2_s1','k2_s2','k2_s3','k2_fin','k2_fin_n'].indexOf(G.phase)<0; }
function bookOut(G){ return !!(G.rooms&&G.rooms.kazandziluk&&G.rooms.kazandziluk.bookOut); }
// der nächste Schritt zum Datum von 1972 (s1b, s1c, s1d): Armband spüren → Nedžad helfen → Buch holen lassen → Buch lesen
function dateStep(G){ if (!N(G,'s1_bracelet')) return {m:'Zu Mala wechseln und Tomaž spüren: Er hält ein graviertes Armband.',g:'Zu mir wechseln und Tomaž spüren: Er hält ein graviertes Armband.'};
  if (bookOut(G)) return 'In Kazandžiluk das Auftragsbuch auf Nedžads Werkbank lesen.'; if (F(G,'k2.s1.engraved')) return 'Nedžad bitten, das Auftragsbuch von 1972 zu holen.';
  return 'Nedžad nach dem Armband fragen und ihm bei der deutschen Gravur helfen. Dann schlägt er das Auftragsbuch von 1972 auf.'; }
function ph(G,list){ return list.indexOf(G.phase)>=0; }
// Schlüsse ohne Frage zieht Marko selbst, sobald beide Notizen da sind (05_engine.js autoDeduce); der Hinweis sagt nur: warten
var WAIT='Wenn beide Notizen da sind, zieht Marko den Schluss selbst. Einen Moment warten, nichts anderes anfangen.';
M.HINTS_K2=[
 // ---------------- Prolog
 {id:'p1',t:'Ohne Mark',open:function(G){ return G.phase==='k2_pro' && !F(G,'k2.p1.km'); },
  s:['Der Fahrschein kostet 1,60 Mark. Kuna nimmt hier niemand.',
     'Geld verdienen, mit dem, was ein Übersetzer kann. Jemand am Busbahnhof hat ein Problem mit einem Text.',
     'Fikret in der Buregdžinica schimpft über einen Brief, den er nicht lesen kann. Ein deutscher Brief.',
     'Mit Fikret reden und ihm den Brief richtig übersetzen, Zeile für Zeile.']},
 {id:'p1b',t:'In die Altstadt',open:function(G){ return G.phase==='k2_pro' && F(G,'k2.p1.km') && !F(G,'k2.p1.rode'); },
  s:['Die Mark ist da. Jetzt fehlt der Weg in die Altstadt.',
     'Zu Fuß ist es weit, im Nebel noch weiter. Die Straßenbahn fährt vom Bahnhof.',
     'Die Eins fährt in die Altstadt. Ein Fahrschein gilt erst, wenn er entwertet ist.',
     'Am Kiosk einen Fahrschein kaufen, in die Straßenbahn steigen und im Wagen am Entwerter entwerten.']},
 {id:'p2',t:'Mala an der Haltestelle',open:function(G){ return G.phase==='k2_pro' && F(G,'k2.p1.rode') && !F(G,'k2.p2.back'); },
  s:['Mala sitzt an der Haltestelle der Drei und wartet. Ansprechen allein holt sie nicht zurück.',
     'Was hat sie früher mit der Drei verbunden? Etwas, das mit dieser Fahrt zu tun hat.',
     'Ein entwerteter Fahrschein ist in der Tasche, von der Fahrt eben.',
     'Mala den entwerteten Fahrschein zeigen.']},
 {id:'p3',t:'Wohin für die Nacht?',open:function(G){ return G.phase==='k2_pro' && F(G,'k2.p2.back') && !F(G,'k2.p3.hajra'); },
  s:['Es wird Abend, und noch gibt es kein Dach über dem Kopf.',
     'Sanja hat ein Zimmer besorgt: bei Hajra Mešić, einer Pension in Kovači. Fehlt nur der Weg.',
     function(G){ return G.map&&G.map.pansion?'Der Weg ist bekannt. Kovači steht jetzt auf dem Stadtplan.':'Rade an der Baščaršija kennt jede Gasse. Nach Kovači fragen.'; },
     function(G){ return G.map&&G.map.pansion?'Über den Stadtplan nach Kovači gehen und Hajra begrüßen.':'Mit Rade reden und nach Kovači und der Pension fragen.'; }]},
 {id:'p3b',t:'Der erste Abend',open:function(G){ return G.phase==='k2_pro' && F(G,'k2.p3.hajra') && !F(G,'k2.pro.night'); },
  s:['Ein Zimmer, ein Dach. Mehr geht heute nicht.',
     'Der Tag war lang genug. Sarajevo kann bis morgen warten.',
     'Hajra hat oben in der Pension ein Zimmer gegeben.',
     'In der Pension ins Bett gehen.']},
 {id:'p4',t:'Der Gesang in der Nacht',open:function(G){ return G.phase==='k2_pro_n' && !F(G,'k2.pro.tomaz'); },
  s:[{m:'Mitten in der Nacht hat Mala jemanden singen hören.',g:'Mitten in der Nacht singt jemand.'},
     'Der Gesang kam von unten, aus der Altstadt.',
     'Von der Sahat-kula, dem Uhrturm hinter der Baščaršija.',
     'Zur Kula gehen und den jungen Mann unter der Uhr ansprechen.']},
 {id:'p4b',t:'Mitten in der Nacht',open:function(G){ return G.phase==='k2_pro_n' && F(G,'k2.pro.tomaz') && !F(G,'k2.s1.started'); },
  s:['Der junge Mann unter der Uhr wartet auf jemanden. Heute Nacht ist nicht mehr zu erfahren.',
     'Es ist spät, und die Pension ist nicht weit.',
     'Schlaf. Am Morgen sieht die Kula anders aus.',
     'Zurück in die Pension und ins Bett.']},
 // ---------------- Fall 1: Sieben am Turm
 {id:'s1a',t:'Wann ist „sieben“?',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && !N(G,'s1_twosevens'); },
  s:['Tomaž wartet auf „sieben“. Die Uhr am Turm zeigt etwas ganz anderes als jede Armbanduhr.',
     'Die Kula geht nach einer alten Zeit. Wer hier lebt, weiß, wie.',
     // Hinweisprobe (P12): Stufe 4 riet zu Lejla, auch wenn die Mondzeit schon von der Tafel am Turm bekannt war
     function(G){ if (!N(G,'s1_alaturka')) return 'Lejla auf der Terrasse der Kafana kennt die Kula. Am Turm hängt auch eine Tafel.'; if (!N(G,'s1_note')) return {m:'Tomaž hält einen Zettel. Mala kann ihn lesen.',g:'Tomaž hält einen Zettel. Ich kann ihn lesen.'}; return 'Sein Zettel und die Mondzeit sind beisammen.'; },
     function(G){ if (!N(G,'s1_alaturka')) return 'Lejla fragen, warum die Uhr an der Kula falsch geht, oder an der Kula die Tafel lesen.'; if (!N(G,'s1_note')) return {m:'Zu Mala wechseln und Tomaž unter der Uhr ansehen.',g:'Zu mir wechseln und Tomaž unter der Uhr ansehen.'}; return WAIT; }]},
 {id:'s1b',t:'Sieben nach der Kula, aber wann genau?',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && N(G,'s1_twosevens') && !N(G,'s1_2316'); },
  s:['Die Kula zählt ab Sonnenuntergang. Ohne den Sonnenuntergang an jenem Tag bleibt „sieben“ ungenau.',
     'Zwei Dinge fehlen: das genaue Datum und ein Kalender, der den Sonnenuntergang für dieses Datum nennt.',
     // Analyse K2-B05: Ohne Malas Spüren an Tomaž hat Nedžad keinen Einstieg; Stufe 3 und 4 nennen jetzt den nächsten möglichen Schritt
     function(G){ if (!N(G,'s1_bracelet')) return {m:'Das Datum steht in einem Auftragsbuch in der Čaršija. Tomaž trägt etwas Graviertes; Mala kann spüren, was.',g:'Das Datum steht in einem Auftragsbuch in der Čaršija. Tomaž trägt etwas Graviertes; ich kann spüren, was.'};
       if (!N(G,'s1_date')) return 'Das Datum steht in Nedžads Auftragsbuch: Dort ist das Armband graviert worden.'; if (!N(G,'s1_sunset')) return 'Alte Kalender, auch Takvime, hat das Antiquariat an der Ferhadija.'; return 'Datum und Sonnenuntergang sind beisammen.'; },
     function(G){ if (!N(G,'s1_bracelet')) return {m:'Zu Mala wechseln und Tomaž spüren: Er hält ein graviertes Armband.',g:'Zu mir wechseln und Tomaž spüren: Er hält ein graviertes Armband.'};
       if (!N(G,'s1_date')) return dateStep(G);
       if (!N(G,'s1_sunset')) return 'Bei Jakob im Antiquariat nach Takvimen von 1972 fragen und den Takvim lesen.'; return WAIT; }]},
 {id:'s1c',t:'Woher stammt das Armband?',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && N(G,'s1_bracelet') && !N(G,'s1_date'); },
  s:['Tomaž trägt ein graviertes Armband aus der Čaršija. Wer hat es graviert, und wann?',
     'Graveure führen Bücher über ihre Aufträge. Die alten Werkstätten sind in einer Gasse.',
     'In Kazandžiluk graviert die Familie Kazandžić seit hundert Jahren. Nedžad hat die alten Bücher, aber keine Zeit.',
     function(G){ return dateStep(G); }]},   // Hinweisprobe (P12): nach der Gravur holt Nedžad das Buch, dann liegt es auf der Werkbank
 {id:'s1d',t:'Was war an jenem Abend?',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && !N(G,'s1_left'); },
  s:['Jemand muss an jenem Abend in der Kafana gewesen sein.',
     'Zwei Seiten fehlen: was die Kafana damals erlebt hat, und was Tomaž selbst von seiner Nacht weiß.',
     'Šaćir am Fenstertisch war damals Kellner. Tomaž erinnert sich an seinen Zapfenstreich.',
     // Hinweisprobe (P12): Šaćir erinnert sich erst mit dem Datum; danach nennt Stufe 4 nur, was noch fehlt
     function(G){ if (!N(G,'s1_closed')){ if (N(G,'s1_date')||N(G,'s1_name')) return 'Šaćir laut nach dem jungen Soldaten von 1972 fragen. Er weiß, wann die Kafana zumachte.';
         var d=dateStep(G); return typeof d==='string'?'Šaćir erinnert sich erst mit dem Datum. '+d:{m:'Šaćir erinnert sich erst mit dem Datum. '+d.m,g:'Šaćir erinnert sich erst mit dem Datum. '+d.g}; }
       if (!N(G,'s1_curfew')) return 'Tomaž nach seiner Nacht fragen: Wann musste er zurück in die Kaserne?'; return WAIT; }]},
 {id:'s1e',t:'Emina schweigt',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && !N(G,'s1_waited'); },
  s:['Emina will über 1972 nicht reden. Nicht mit einem Fremden.',
     'Mit jemandem aus der Familie redet sie anders. Und zuhören kann auch, wen sie nicht sieht.',
     {m:'Emina spricht mit ihrer Enkelin hinter der Theke. Mala kann dort unbemerkt stehen.',g:'Emina spricht mit ihrer Enkelin hinter der Theke. Dort kann ich stehen, ohne dass sie mich sieht.'},
     // Hinweisprobe (P12): Lauschen an der Theke selbst bringt nichts, bei Emina schon, und erst, wenn Marko sie nach 1972 gefragt hat
     function(G){ return F(G,'k2.s1.eminaAsked')?{m:'Zu Mala wechseln und bei Emina hinter der Theke lauschen.',g:'Zu mir wechseln und bei Emina hinter der Theke lauschen.'}:{m:'Erst Emina nach dem November 1972 fragen. Danach zu Mala wechseln und bei Emina hinter der Theke lauschen.',g:'Frag Emina erst nach dem November 1972. Danach lausche ich bei ihr hinter der Theke.'}; }]},
 {id:'s1j',t:'Elf Minuten?',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && N(G,'s1_left') && N(G,'s1_2316') && !N(G,'s1_missed'); },   // Frage mit Lückensatz (13_zfragen.js)
  s:['Wann Tomaž ging und wann Emina kam: Beides steht jetzt im Notizbuch.','Im Notizbuch steht dazu eine Frage: „Wie knapp haben sich die beiden verpasst?“',
     'Der Satz zeigt, was fehlt: wann er ging, und wann sie kam.',
     'Im Notizbuch unter „Fragen“: „Wie knapp haben sich die beiden verpasst?“ In die Lücken gehören „Er ging kurz nach elf“ und „23:16“.']},
 {id:'s1k',t:'Was Emina nicht weiß',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && N(G,'s1_missed') && !N(G,'s1_nowrite'); },   // Blindtest K2: nach „Elf Minuten“ gab es kein Thema
  s:['Emina glaubt bis heute, Tomaž sei nicht gekommen.','Sie muss die elf Minuten von Marko hören.','Emina sitzt in der Kafana. Mit ihr über etwas aus dem Notizbuch reden.','Emina in der Kafana nach „Elf Minuten“ fragen.']},
 {id:'s1f',t:'Wo sind die Briefe?',open:function(G){ return ph(G,['k2_s1','k2_s1_n']) && N(G,'s1_nowrite') && !I(G,'letters_tz') && !F(G,'k2.s1.tin'); },
  s:['Emina fragt, warum er nie geschrieben hat. Vielleicht hat er geschrieben.',
     'Briefe gehen durch Hände. Wer hat damals etwas angenommen und weitergegeben?',
     {m:'Šaćir hat etwas weitergegeben. Mala sieht in der verschlossenen Kammer, wohin. Hinein geht es erst, wenn Emina nicht da ist.',g:'Šaćir hat etwas weitergegeben. Ich sehe in der verschlossenen Kammer nach, wohin. Hinein geht es erst, wenn Emina nicht da ist.'},
     function(G){ if (F(G,'k2.s1.letterFixed') && N(G,'s1_hidden') && !F(G,'k2.s1.eminaAway')) return 'Emina geht nachher zu Tante Sabira: die Kafana einmal verlassen und wieder hineingehen (oder als Mala hinter der Theke lauschen). Dann öffnet Lejla die Kammer.';
       // Hinweisprobe (P12): Lejla ist schon geholfen, aber in der Kammer war noch niemand
       if (F(G,'k2.s1.letterFixed') && !N(G,'s1_hidden')) return {m:'Zu Mala wechseln und durch die Tür der Kammer gehen: Dort sieht sie, wohin die Briefe kamen.',g:'Zu mir wechseln und durch die Tür der Kammer gehen: Dort sehe ich, wohin die Briefe kamen.'};
       if (F(G,'k2.s1.eminaAway') && !F(G,'k2.s1.eminaBack')) return I(G,'chisel')?'In die Kammer gehen und am Spiegel das Stemmeisen ansetzen.':'Nedžad um sein Stemmeisen bitten, dann in der Kammer am Spiegel ansetzen.';   // Emina ist fort, Lejla öffnet
       return I(G,'chisel')?'Lejla helfen, damit Emina geht. Dann in die Kammer, und am Spiegel das Stemmeisen ansetzen.':'Lejla helfen, damit Emina geht. Dann in die Kammer. Am Spiegel hilft ein Stemmeisen: Nedžad leiht seines aus.'; }]},
 {id:'s1g',t:'Emina die Wahrheit sagen',open:function(G){ return ph(G,['k2_s1']) && N(G,'s1_missed') && N(G,'s1_betrayal') && !F(G,'k2.s1.emina'); },
  s:['Alles ist beisammen. Emina muss es hören.',
     'Erst Beweise in die Hand, dann die Wahrheit. Die Reihenfolge zählt.',
     'Briefe und Armband zuerst. Dann zwei Sätze: warum sie sich verpasst haben, und warum er nie schrieb.',
     'Mit Emina reden: zuerst sagen, warum sie sich verpasst haben, dann, warum er nie schrieb.']},
 {id:'s1h',t:'Tomaž halten',open:function(G){ return G.phase==='k2_s1_n' && !F(G,'k2.s1.free'); },
  s:['Um elf will Tomaž gehen, wie damals.',
     'Er glaubt, er müsse zurück in die Kaserne. Gibt es die überhaupt noch?',
     'Lejla weiß, was aus der Kaserne geworden ist. Heute Nacht sitzt sie vor der Kafana.',
     'Tomaž sagen, dass es die Kaserne nicht mehr gibt, und dass sie kommt, wenn die Kula sieben schlägt.']},
 {id:'s1i',t:'Tomaž kann gehen',open:function(G){ return G.phase==='k2_s1_n' && F(G,'k2.s1.free') && !F(G,'k2.s1.gone'); },
  s:['Die Kula hat sieben geschlagen. Tomaž weiß jetzt, wie spät es ist.',
     'Den Weg findet er allein nicht.',
     {m:'Mala kann ihn hinüberführen.',g:'Ich kann ihn hinüberführen.'},
     {m:'Zu Mala wechseln und bei Tomaž „Hinüberbringen“ wählen.',g:'Zu mir wechseln und bei Tomaž „Hinüberbringen“ wählen.'}]},
 {id:'s1j',t:'Nach dem ersten Fall',open:function(G){ return G.phase==='k2_s1_n' && F(G,'k2.s1.gone') && !F(G,'k2.s2.started'); },
  s:['Tomaž ist gegangen. Es ist Nacht.','Für heute ist nichts mehr zu tun.','Die Pension in Kovači.','Zurück in die Pension und ins Bett.']},
 // ---------------- Malas Spur (Kanon 11/2026: Markos eigene Erinnerung schaltet Alipašino frei; Alija, die Dose, ein Versprechen)
 {id:'m1a',t:'Das Foto mit der Uhr',open:function(G){ return N(G,'m2_photo') && !N(G,'m2_clocktower') && !ph(G,['k2_fin_n','k2_epi']); },
  s:['Auf Jakobs Foto steht ein Hochhaus mit einer Uhr auf dem Dach. Welches?',
     'Wer kennt die Haltestellen und Hochhäuser von damals?',
     'Rade an der Baščaršija kennt jede Haltestelle.',
     function(G){ return radeAway(G)?'Morgen, wenn Rade wieder an der Haltestelle steht, ihm das Foto zeigen.':'Rade das Foto zeigen.'; }]},   // Hinweisprobe (P12): nachts und im Zwischenspiel ist Rade nicht da
 {id:'m1b',t:'Das Hochhaus mit der Uhr',open:function(G){ return N(G,'m2_clocktower') && !N(G,'m2_marko7'); },
  s:['Rade weiß jetzt, welches Hochhaus die Uhr hatte: das Siebener in Alipašino.',
     'Ein Foto, eine Uhr, ein Hochhaus. Und eine eigene Erinnerung, die noch nicht ausgesprochen ist.',
     'Das Foto der Haltestelle und Rades Auskunft sind beisammen.',
     WAIT]},
 {id:'m1b2',t:'Alipašino Polje',open:function(G){ return N(G,'m2_marko7') && !N(G,'m2_alija') && !ph(G,['k2_fin_n','k2_epi']); },
  s:['Das Siebener in Alipašino Polje steht jetzt auf dem Stadtplan.',
     {m:'Mala kennt dort nicht das Haus, sondern den Kiosk neben der alten Haltestelle.',g:'Ich kenne dort nicht das Haus. Ich kenne den Kiosk neben der alten Haltestelle.'},
     {m:'An der alten Kioskstelle steht jemand, den nur Mala sieht.',g:'An der alten Kioskstelle steht jemand, den nur ich sehe.'},
     function(G){ var later=['k2_s2','k2_s3','k2_s3_n','k2_fin'].indexOf(G.phase)<0; return later?{m:'Ab morgen: in Alipašino Polje als Mala mit dem Mann am Kiosk reden.',g:'Ab morgen: in Alipašino Polje mit dem Mann am Kiosk reden.'}:{m:'Nach Alipašino Polje gehen, zu Mala wechseln und mit dem Mann an der alten Kioskstelle reden.',g:'Nach Alipašino Polje gehen und mit dem Mann an der alten Kioskstelle reden.'}; }]},
 {id:'m1c',t:'Zwei Fahrscheine',open:function(G){ return N(G,'m2_alija') && !N(G,'m2_ticket'); },
  s:['Alija sagt, Mala habe bei ihm zwei Fahrscheine gekauft.',
     'Wo bewahrt jemand alte Fahrscheine auf?',
     {m:'Mala trägt ihre Dose immer bei sich.',g:'Meine Dose.'},
     {m:'Mala fragen, was in ihrer Dose ist.',g:'Mich fragen, was in meiner Dose ist.'}]},
 {id:'m1d',t:'Ein Fahrschein von 1993',open:function(G){ return N(G,'m2_ticket') && !N(G,'m2_promise'); },
  s:['Der Fahrschein ist am 12.11.1993 gelocht. Im Krieg.',
     'Welche Bahnen fuhren im November 1993 überhaupt?',
     'Rade weiß, welche Bahnen damals fuhren.',
     function(G){ if (!N(G,'m2_notrams')) return radeAway(G)?'Morgen Rade fragen, ob im November dreiundneunzig Straßenbahnen fuhren.':'Rade fragen, ob im November dreiundneunzig Straßenbahnen fuhren.';
       return WAIT; }]},
 {id:'m1f',t:'Ein Versprechen',open:function(G){ return N(G,'m2_promise') && !N(G,'m2_f_promise') && !ph(G,['k2_fin_n','k2_epi']); },
  s:[{m:'Malas Fahrscheine waren ein Versprechen. An wen?',g:'Meine Fahrscheine waren ein Versprechen. An wen?'},
     {m:'Mala erinnert sich in Splittern. Ein Splitter kommt oft, wenn jemand nachfragt.',g:'Ich erinnere mich in Splittern. Ein Splitter kommt oft, wenn jemand nachfragt.'},
     {m:'Wenn Marko sie danach fragt, kommt vielleicht der nächste Splitter.',g:'Wenn du mich danach fragst, kommt vielleicht der nächste Splitter.'},
     {m:'Mit Mala reden.',g:'Mit mir reden.'}]},
 // ---------------- Fall 2: Die Leihfrist
 {id:'s2a',t:'Der Spuk im Antiquariat',open:function(G){ return ph(G,['k2_s2','k2_s2_n']) && !N(G,'s2_stamp'); },
  s:['In Jakobs Laden liest jemand, der nicht da ist.',
     'Wer nicht da ist, ist für Lebende unsichtbar. Für eine andere nicht.',
     {m:'Mala sieht ihn im Lesesessel. Und sie kann lesen, was in einem verschlossenen Buch steht.',g:'Ich sehe ihn im Lesesessel. Und ich kann lesen, was in einem verschlossenen Buch steht.'},
     {m:'Zu Mala wechseln und das Buch in der Vitrine ansehen.',g:'Zu mir wechseln und das Buch in der Vitrine ansehen.'}]},
 {id:'s2b',t:'Wem gehört das Buch?',open:function(G){ return ph(G,['k2_s2','k2_s2_n']) && N(G,'s2_stamp') && !N(G,'s2_provenance'); },
  s:[function(G){ return N(G,'s2_ledger')?'Leser 2204 und der Nachlass im Ankaufbuch: Beides ist da.':'Wer war Leser 2204?'; },'Woher kam das Buch in den Laden?','Jakob schreibt in sein Ankaufbuch, von wem er kauft. Hineinschauen darf man, wenn man ihn fragt, woher er das Buch hat.',
     function(G){ return N(G,'s2_ledger')?WAIT:'Jakob fragen, woher er das Buch hat, dann das Ankaufbuch auf seinem Schreibtisch lesen.'; }]},
 {id:'s2c',t:'Warum gab er es nie zurück?',open:function(G){ return ph(G,['k2_s2','k2_s2_n']) && N(G,'s2_due') && !N(G,'s2_noreturn'); },
  s:['Für ihn läuft die Frist ab. Seit Jahren. Im Notizbuch steht dazu eine Frage: „Warum hat er das Buch nie zurückgebracht?“','Was ist im August 1992 mit der Bibliothek geschehen? Der Satz der Frage zeigt, was fehlt.',
     function(G){ return N(G,'s2_fire')?'In die Lücken gehören die Frist und das, was mit der Bibliothek geschah.':'Jakob erzählt es, wenn man ihn nach der Bibliothek fragt.'; },
     function(G){ return N(G,'s2_fire')?'Im Notizbuch unter „Fragen“: „Warum hat er das Buch nie zurückgebracht?“ In die Lücken gehören „Die Frist läuft ab“ und „Die Bibliothek brannte“.':'Jakob nach der Nationalbibliothek fragen. Dann im Notizbuch unter „Fragen“ den Satz zu „Warum hat er das Buch nie zurückgebracht?“ füllen.'; }]},   // Hinweisprobe (P12)
 {id:'s2d',t:'Was ist im Buch?',open:function(G){ return ph(G,['k2_s2','k2_s2_n']) && N(G,'s2_provenance') && !N(G,'s2_fragments'); },
  s:['Warum war ihm gerade dieses Buch so wichtig?','Menschen, die ihn kannten, erinnern sich an Bruchstücke.',
     'Sein Sohn in Wien, und eine alte Nachbarin an der Obala.',
     function(G){ if (!N(G,'s2_relic')&&!N(G,'s2_ash')) return 'Petar aus der Pension anrufen und Milka an der Miljacka fragen.'; if (!N(G,'s2_relic')) return 'Petar aus der Pension anrufen.'; if (!N(G,'s2_ash')) return 'Milka an der Miljacka fragen.'; return WAIT; }]},
 {id:'s2e',t:'In die Vijećnica',open:function(G){ return ph(G,['k2_s2']) && !I(G,'pass'); },
  s:['Nachts kommt niemand in die Vijećnica.','Wer darf hinein? Und was braucht diese Person gerade?',
     'Die Restauratorin am Bauzaun braucht jemanden, der alte deutsche Schrift lesen kann.',
     // Hinweisprobe (P12): Jakob gibt die Tafel erst, wenn die Restauratorin gesagt hat, was sie braucht
     function(G){ if (!F(G,'k2.s2.amraAsk')) return 'Die Restauratorin am Bauzaun der Vijećnica fragen, was sie dort macht.'; if (!I(G,'kurrent')) return 'Bei Jakob nach seiner Kurrent-Tafel fragen.'; return 'Der Restauratorin sagen: „Ich lese Kurrent.“ Und mit der Tafel die Schrift lesen.'; }]},
 {id:'s2f',t:'Das Buch zurückgeben',open:function(G){ return ph(G,['k2_s2','k2_s2_n']) && N(G,'s2_fragments') && N(G,'s2_provenance') && !F(G,'k2.s2.free'); },
  s:['Das Buch muss dorthin, wo es ausgeliehen wurde.',
     'Jakob gibt es nur her, wenn er weiß, wem es gehört und warum.',
     function(G){ if (F(G,'k2.s2.onDesk')) return 'Er will einen Stempel. Einen Stempel gibt es nicht mehr. Aber der Leihzettel hat ein Feld für die Rückgabe.'; return I(G,'pass')?'Mit dem Passierschein geht es abends in die Vijećnica, zur alten Ausleihe.':'Abends geht es nur mit einem Passierschein in die Vijećnica.'; },
     function(G){ if (F(G,'k2.s2.onDesk')) return 'Den Kugelschreiber auf die Ausleihtheke ziehen und die Rückgabe eintragen.'; if (!I(G,'rilke')) return 'Jakob sagen: „Das Buch gehört der Bibliothek.“ Dann gibt er es her.';   // Hinweisprobe (P12)
       return I(G,'pass')?'Das Buch in der Vijećnica auf die Ausleihtheke legen, dann mit dem Kugelschreiber die Rückgabe eintragen.':'Mit dem Passierschein der Restauratorin abends in die Vijećnica, das Buch auf die Ausleihtheke legen und mit dem Kugelschreiber die Rückgabe eintragen.'; }]},
 {id:'s2g',t:'Ivan kann gehen',open:function(G){ return G.phase==='k2_s2_n' && F(G,'k2.s2.free') && !F(G,'k2.s2.gone'); },
  s:['Das Buch liegt wieder auf der Ausleihtheke. Ivan hat es gesehen.','Er steht noch da, als wüsste er nicht, wohin.',
     {m:'Mala kann ihn hinüberführen.',g:'Ich kann ihn hinüberführen.'},
     {m:'Zu Mala wechseln und bei Ivan „Hinüberbringen“ wählen.',g:'Zu mir wechseln und bei Ivan „Hinüberbringen“ wählen.'}]},
 // ---------------- Zwischenspiel
 {id:'i1',t:'Die ganze Stadt',open:function(G){ return G.phase==='k2_i' && !F(G,'k2.i.done'); },
  s:[{m:'Mala wollte irgendwohin, wo man die ganze Stadt sieht.',g:'Irgendwohin, wo man die ganze Stadt sieht.'},
     'Hier oben in Vratnik ist so ein Ort.','Auf der Gelben Bastei steht eine Bank.',
     {m:'Mit Mala auf die Bank setzen und reden.',g:'Mit mir auf die Bank setzen und reden.'}]},
 {id:'i2',t:'Spät geworden',open:function(G){ return G.phase==='k2_i' && F(G,'k2.i.done') && !F(G,'k2.s3.started'); },
  s:['Es ist spät, und der Tag war lang.','Für heute ist nichts mehr zu tun.','In Kovači wartet das Zimmer bei Hajra.','Zurück in die Pension und ins Bett.']},
 // ---------------- Fall 3: Das verschlossene Zimmer
 {id:'s3z',t:'Sanja anrufen',open:function(G){ return G.phase==='k2_s3' && !F(G,'k2.s3.called'); },
  s:['Bevor es irgendwohin geht, steht ein Anruf an. Wegen des Kartons.','Sanja ist in Split.','In der Pension gibt es ein Telefon.','Mit dem Telefon in der Pension Sanja anrufen.']},
 {id:'s3b',t:'In den Schutzraum',open:function(G){ return ph(G,['k2_s3']) && !I(G,'key_shelter') && !F(G,'k2.s3.inShelter'); },
  s:['Šehić gibt den Schlüssel nicht her.','Was bewegt ihn? Er redet, wenn er sich allein glaubt.',
     {m:'Mala kann an seiner Tür lauschen.',g:'Ich kann an seiner Tür lauschen.'},
     function(G){ return N(G,'s3_hanka')?'Mit Šehić reden und ihn nach „Hanka“ fragen, vorsichtig: nach dem, was an seiner Tür zu hören war.':{m:'Zu Mala wechseln und an Šehićs Tür lauschen.',g:'Zu mir wechseln und an Šehićs Tür lauschen.'}; }]},   // Hinweisprobe (P12)
 {id:'s3b2',t:'Die Stahltür',open:function(G){ return G.phase==='k2_s3' && I(G,'key_shelter') && !F(G,'k2.s3.inShelter'); },
  s:['Šehićs Schlüssel ist in der Tasche.','Es gibt nur eine Tür, für die er passt.','Die Stahltür zum Schutzraum, hinten im Hausflur.','Die Stahltür mit Šehićs Schlüssel öffnen.']},
 {id:'s3c',t:'Der Schrank im Keller',open:function(G){ return ph(G,['k2_s3','k2_s3_n']) && F(G,'k2.s3.inShelter') && !F(G,'k2.s3.cabinet'); },
  s:['Der Schrank ist verschlossen. Zora weiß, wo der Schlüssel ist.',
     'Oben und unten müssen zusammen arbeiten. Mirza erinnert sich an eine Klingel.',
     {m:'Mala hört im Keller, was oben geschieht. Marko kann oben in der Halle klingeln.',g:'Ich höre im Keller, was oben geschieht. Du kannst oben in der Halle klingeln.'},
     {m:'Mala im Schutzraum lassen, mit Marko oben in der Halle den Klingelknopf drücken, dann zu Mala wechseln.',g:'Mich im Schutzraum lassen, oben in der Halle den Klingelknopf drücken, dann zu mir wechseln.'}]},
 {id:'s3d',t:'Die Zeugnisse',open:function(G){ return ph(G,['k2_s3']) && I(G,'svjedocanstva') && !F(G,'k2.s3.stamped'); },
  s:['Zora hat versprochen: Zeugnisse mit Stempel.','Die Schule gibt es nicht mehr. Ihr Stempel vielleicht schon.',
     // Analyse K2-B07: Den Stempel hat Mirza, nicht der Schutzraum; gestempelt wird an Zoras Pult
     function(G){ return I(G,'pecat')?'Der Stempel ist da. Die Zeugnisse gehören auf Zoras Pult im Schutzraum.':'Mirza hat den alten Schulstempel aufgehoben.'; },
     function(G){ return I(G,'pecat')?'Im Schutzraum den Stempel auf Zoras Pult benutzen.':'Mirza sagen: „Zora wollte Zeugnisse mit Stempel verteilen.“ Er hat den Stempel.'; }]},
 // Analyse K2-B08 (P17): Mirza kommt erst nach dem eigenen Schluss „Keine Schuld“ (s3_truth)
 {id:'s3e',t:'Wer kommt zur letzten Stunde?',open:function(G){ return ph(G,['k2_s3']) && N(G,'s3_register') && !(F(G,'k2.s3.mirza') && F(G,'k2.s3.selma') && F(G,'k2.s3.damir')); },
  s:['Zora will, dass alle da sind. Drei aus dem Klassenbuch leben noch hier.',
     'Mirza, Selma und Damir. Jeder braucht einen anderen Grund, zu kommen.',
     function(G){ var o=[]; if (!F(G,'k2.s3.mirza')) o.push(!N(G,'s3_rescued')?'Mirza muss erfahren, was Zora über ihn geschrieben hat':!N(G,'s3_truth')?'Zora schreibt „Meine Schuld“, Mirza erzählt etwas anderes. Was war es wirklich?':'Mirza kann ihr heute Abend selbst sagen, was war'); if (!F(G,'k2.s3.selma')) o.push('Selma braucht eine Hand'); if (!F(G,'k2.s3.damir')) o.push('Damir braucht seine eigene Zeichnung, und die steht im Klassenbuch'); return o.join('. ')+'.'; },
     function(G){ var o=[]; if (!F(G,'k2.s3.mirza')) o.push(!N(G,'s3_rescued')?'Mirza zeigen, was im Klassenbuch über ihn steht':!N(G,'s3_truth')?'Einen Moment warten: Aus „Moja krivica“ und „Sie hat mich hineingetragen“ zieht Marko den Schluss selbst':'Mirza in den Keller einladen'); if (!F(G,'k2.s3.selma')) o.push('Selma Hilfe anbieten'); if (!F(G,'k2.s3.damir')) o.push('Damir das Klassenbuch zeigen'); return o.join('. ')+'.'; }]},   // Analyse K2-B07: eine „Zeichnung“ als Gegenstand gibt es nicht
 {id:'s3g',t:'Die letzte Stunde',open:function(G){ return G.phase==='k2_s3_n' && !F(G,'k2.s3.free'); },
  s:['Mirza, Selma und Damir sind gekommen. Zora wartet unten auf ihre Klasse.','Wie beginnt eine Lehrerin ihre Stunde?',
     'Mit dem Klassenbuch auf dem Pult.','Im Schutzraum das Klassenbuch auf Zoras Pult legen.']},
 {id:'s3h',t:'Zora kann gehen',open:function(G){ return G.phase==='k2_s3_n' && F(G,'k2.s3.free') && !F(G,'k2.s3.gone'); },
  s:['Alle sind da. Zora hat ihre Klasse gesehen.','Sie steht noch am Pult.',
     {m:'Mala kann sie hinüberführen.',g:'Ich kann sie hinüberführen.'},
     {m:'Zu Mala wechseln und bei Zora „Hinüberbringen“ wählen.',g:'Zu mir wechseln und bei Zora „Hinüberbringen“ wählen.'}]},
 {id:'s3i',t:'Nach der letzten Stunde',open:function(G){ return G.phase==='k2_s3_n' && F(G,'k2.s3.done') && !F(G,'k2.f2.started'); },
  s:['Die Kinder von damals sind nach Hause gegangen. Zora auch.','Es ist tief in der Nacht.','Die Pension in Kovači.','Zurück in die Pension und ins Bett.']},
 // ---------------- Finale (Kanon 11/2026: Bekirs Fall, die Dose, Großmutters Küche, die letzte Drei)
 {id:'f1',t:'Der Karton aus Split',open:function(G){ return G.phase==='k2_fin' && !I(G,'karton') && !F(G,'k2.f2.opened'); },
  s:['Sanja hat den Karton geschickt. Die Nummer kommt per SMS.',
     function(G){ return N(G,'f2_parcel')?'Die Nummer ist da. Jetzt fehlt der Schalter.':'Ohne Strom keine SMS.'; },
     function(G){ return N(G,'f2_parcel')?'Der Paketschalter ist am Busbahnhof.':'Das Handy ist leer. In der Pension gibt es eine Steckdose.'; },
     function(G){ return N(G,'f2_parcel')?'Mit der Paketnummer zum Paketschalter am Busbahnhof.':'Das Handy in der Pension laden und die SMS lesen.'; }]},
 {id:'f1b',t:'Der Karton ist da',open:function(G){ return G.phase==='k2_fin' && I(G,'karton') && !F(G,'k2.f2.opened'); },
  s:['Der Karton aus Split ist abgeholt. Zugeklebt, seit siebzehn Jahren.','Was darin ist, gehört zu der Zeit vor Split.','Nur aufmachen muss ihn jemand.','Den Karton in der Leiste öffnen.']},
 {id:'f2',t:'Der Fahrer am Bahnsteig',open:function(G){ return G.phase==='k2_fin' && !N(G,'f2_bekir') && !F(G,'k2.f2.bekirDone') && (I(G,'karton')||F(G,'k2.f2.opened')||F(G,'k2.f2.parcel')); },
  s:[{m:'Am Busbahnhof hat Mala neben dem Bus jemanden gesehen.',g:'Am Busbahnhof steht neben dem Bus jemand.'},
     'Wer dort wartet, sehen Lebende nicht.',
     {m:'Mala kann mit ihm reden.',g:'Ich kann mit ihm reden.'},
     {m:'Am Busbahnhof zu Mala wechseln und den Fahrer neben dem Bus ansprechen.',g:'Am Busbahnhof mit dem Fahrer neben dem Bus reden.'}]},
 {id:'f3',t:'Bekirs Rückfahrt',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_bekir') && !N(G,'f2_home') && !F(G,'k2.f2.bekirDone'); },
  s:['Bekir fragt, ob das schon Sarajevo ist. Er glaubt, er sei noch unterwegs.',
     'Zwei Bücher erzählen seine letzte Fahrt: seines und eines vom Busbahnhof.',
     function(G){ if (!N(G,'f2_log')) return {m:'Bekir trägt ein Fahrtenbuch. Mala kann es lesen.',g:'Bekir trägt ein Fahrtenbuch. Ich kann es lesen.'}; if (!N(G,'f2_book')) return 'Fadila am Paketschalter hebt alles auf, auch die Bücher von 1993.'; return 'Sein Fahrtenbuch und Fadilas Buch sind beisammen.'; },
     function(G){ if (!N(G,'f2_log')) return {m:'Zu Mala wechseln, Bekir ansprechen und nach seinem Fahrtenbuch fragen.',g:'Bekir nach seinem Fahrtenbuch fragen.'};
       if (!N(G,'f2_book')) return I(G,'knjiga')?'Fadilas Buch in der Leiste lesen.':'Fadila nach den alten Büchern von 1993 fragen und darin lesen.'; return WAIT; }]},
 {id:'f4',t:'Die Ankunft eintragen',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_home') && !F(G,'k2.f2.bekirDone'); },
  s:['Bekirs Bus ist angekommen, er nicht. Aber das muss er erst glauben.',
     'Bekir glaubt nur, was ordentlich im Buch steht.',
     function(G){ if (!F(G,'k2.f2.bekirAsk')) return {m:'Mala muss ihm sagen, dass sein Bus angekommen ist.',g:'Ich muss ihm sagen, dass sein Bus angekommen ist.'}; return 'In Fadilas Buch fehlt die Ankunft: Fahrgäste, Datum, Fahrer. Ein Kugelschreiber ist in der Tasche.'; },
     function(G){ if (!F(G,'k2.f2.bekirAsk')) return {m:'Als Mala mit Bekir reden und ihn auf „Der Bus kam an. Bekir nicht.“ ansprechen.',g:'Mit Bekir reden und ihn auf „Der Bus kam an. Bekir nicht.“ ansprechen.'};
       if (!I(G,'knjiga')) return 'Fadila das alte Buch noch einmal geben lassen und am Busbahnhof mit dem Kugelschreiber die Ankunft eintragen.';
       return 'Am Busbahnhof den Kugelschreiber auf Fadilas Buch ziehen und die Zeile richtig ausfüllen: achtundvierzig Fahrgäste, Split am 28.11., zurück am 2.12.1993, Fahrer Bekir.'; }]},
 {id:'f5',t:'Die Achtundvierzigste',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_girl') && !N(G,'f2_bus'); },
  s:['Bekir erzählt von einer, die nicht fahren wollte. Sie stand auf keiner Liste.',
     'Wann kam sein Bus in Split an? Und wer kam an diesem Tag in Split an?',
     'In Split steht im Register des Hotel Palma ein Ankunftsdatum.',
     WAIT]},
 {id:'f5b',t:'Die letzte Reihe',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_bus') && !N(G,'f2_busnight'); },
  s:[{m:'Mala war die Achtundvierzigste. Sie erinnert sich nicht.',g:'Ich war die Achtundvierzigste. Ich erinnere mich nicht.'},
     'Wo sie gesessen hat, hängt noch etwas in der Luft.',
     {m:'Mala kann am Busbahnhof spüren, was im Bus geblieben ist.',g:'Ich kann am Busbahnhof spüren, was im Bus geblieben ist.'},
     {m:'Am Busbahnhof als Mala den Bus spüren.',g:'Am Busbahnhof den Bus spüren.'}]},
 {id:'f6b',t:'Zwei Fahrscheine',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_busnight') && !N(G,'f2_tickets'); },
  s:[{m:'Mala weiß jetzt, warum sie weggefahren ist. Ihre Dose hat sie noch nicht ganz geöffnet.',g:'Ich weiß jetzt, warum ich weggefahren bin. Meine Dose habe ich noch nicht ganz geöffnet.'},
     'Zwei Fahrscheine. Einer war nicht ihrer.','Sie zeigt sie, wenn man sie fragt.',
     {m:'Mit Mala reden und sie bitten, beide Fahrscheine zu zeigen.',g:'Mich bitten, beide Fahrscheine zu zeigen.'}]},
 {id:'f7',t:'Großmutters Küche',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_photo') && !I(G,'karta_m') && !F(G,'k2.f2.karta'); },
  s:['Auf dem Foto hält Großmutter Markos Schülerkarte. Wo ist sie geblieben?',
     function(G){ return I(G,'key_kuca')||F(G,'k2.f2.kuca')?'Der Schlüssel zu Großmutters Haus ist da. In der Küche ist etwas zu spüren.':'Wer hat einen Schlüssel zu Großmutters Haus? Jemand, der dreißig Jahre gegenüber wohnte.'; },
     function(G){ if (!(I(G,'key_kuca')||F(G,'k2.f2.kuca'))) return 'Hajra hat den Schlüssel.'; if (!N(G,'f2_oven')) return {m:'Mala soll in Großmutters Küche den Kohleherd spüren.',g:'Ich soll in Großmutters Küche den Kohleherd spüren.'}; return I(G,'chisel')?'Das Wärmefach ist festgerostet. Das Stemmeisen passt darunter.':'Das Wärmefach ist festgerostet. Nedžad leiht sein Stemmeisen noch einmal.'; },
     function(G){ if (!(I(G,'key_kuca')||F(G,'k2.f2.kuca'))) return 'Hajra nach Großmutters Haus fragen.'; if (!N(G,'f2_oven')) return {m:'In Vratnik durch Großmutters Tor, dann als Mala den Kohleherd spüren.',g:'In Großmutters Küche den Kohleherd spüren.'};
       return I(G,'chisel')?'In Großmutters Küche das Stemmeisen am Wärmefach benutzen.':'Nedžad in Kazandžiluk um das Stemmeisen bitten, dann in der Küche am Wärmefach benutzen.'; }]},
 {id:'f8',t:'Einmal die Drei',open:function(G){ return G.phase==='k2_fin' && N(G,'f2_tickets') && I(G,'karta_m') && !F(G,'k2.f2.night'); },
  s:[{m:'Mala will einmal die Drei fahren, die ganze Strecke.',g:'Ich will einmal die Drei fahren, die ganze Strecke.'},
     'Ihre Fahrscheine sind für die erste Drei nach dem Krieg. Markos alte Karte reicht für heute.',
     'Die letzte Drei fährt um zwanzig vor zwölf ab Alipašino. Was noch fehlt, ist der Entschluss.',
     {m:'Mit Mala reden: „Fahren wir. Mit der Drei.“',g:'Mit mir reden: „Fahren wir. Mit der Drei.“'}]},
 {id:'f6',t:'Die letzte Fahrt',open:function(G){ return ph(G,['k2_fin_n']) && !F(G,'k2.f2.ride'); },
  s:['Die letzte Drei des Tages, ab Alipašino.',
     'Monatskarten entwertet man nicht. Man zeigt sie vor.',
     'Der Fahrer sitzt vorn in der Kabine.',
     function(G){ if (F(G,'k2.f2.rideEnd')) return {m:'An der Baščaršija aussteigen und sich mit Mala auf die Bank setzen.',g:'An der Baščaršija aussteigen und dich mit mir auf die Bank setzen.'};
       if (F(G,'k2.f2.boarded')||G.pos&&G.pos.marko&&G.pos.marko.room==='tramvaj') return 'In der Drei dem Fahrer in der Kabine die alte Schülerkarte zeigen.';
       return 'An der Haltestelle in Alipašino in die Drei steigen und dem Fahrer die alte Schülerkarte zeigen.'; }]},
 // ---------------- Epilog
 {id:'e1',t:'Abschied in Haus 7',open:function(G){ return G.phase==='k2_epi' && !F(G,'k2.epi.dragica'); },
  s:['Der Bus nach Mostar fährt bald. Ohne Abschied geht Marko diesmal nicht.','Wer in Haus 7 sitzt immer an der Tür?',
     'Dragica in der Eingangshalle von Haus 7.','In Haus 7 mit Dragica reden.']},
 {id:'e2',t:'Nach Mostar',open:function(G){ return G.phase==='k2_epi' && F(G,'k2.epi.dragica') && !F(G,'k2.epi.done'); },
  s:['Die Leine zeigt nach Südwesten.','Busse fahren vom Busbahnhof.','Bei Fadila am Busbahnhof gibt es Fahrkarten nach Mostar.','Bei Fadila eine Fahrkarte nach Mostar kaufen und in den Bus steigen.']}
];
})(M);

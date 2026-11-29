/* ===== rooms/kuca.js — Großmutter Ružas Küche: der Kohleherd, das Wärmefach, Markos alte Schülerkarte (Kanon 11/2026: Markos eigener Strang) ===== */
(function(M){
'use strict';
var P=M.P;
async function pryComp(A){ var S=A.S; if (S.msgTaken) return A.m('Das Wärmefach ist leer. Nur noch ein Rest Ruß und ein Geruch nach Grießbrei.');
  if (!A.hasNote('f2_oven')){ await A.m('Ein Wärmefach, oben am Herd, mit einer kleinen Eisenklappe. Großmutter hat darin das Brot warm gehalten. Die Klappe ist festgerostet.');
    await A.m(A.G.malaOn?'Großmutters Herd aufbrechen, einfach so? Erst will ich wissen, was da drin ist. Mala spürt mehr als ich. Sie soll den Herd spüren.':'Großmutters Herd aufbrechen, einfach so? Erst will ich wissen, warum.'); return; }
  if (!A.has('chisel')){ A.setFlag('k2.f2.needChisel'); await A.m('Die Klappe sitzt fest. Mit den Fingern bekomme ich sie nicht auf. Etwas Schmales, Festes … Nedžads Stemmeisen.'); return; }
  await A.animM('reachM'); A.sfx('creak'); A.set('compOpen',true); await A.m('Das Stemmeisen unter die Klappe. Der Rost knirscht, dann springt sie auf.'); await A.wait(600);
  await A.reach(); A.set('msgTaken',true); A.give('karta_m'); A.setFlag('k2.f2.karta'); A.sfx('paper'); await A.m('Darin, in ein Stück Wachstuch gewickelt, grau vom Ruß: eine kleine Karte mit einem Passfoto.');
  await A.wait(700); await A.m('Meine Schülerkarte. Linie drei, zweiundneunzig. Der Junge auf dem Foto tut so, als wäre er älter.'); await A.wait(600);
  await A.m('Hinten, in Papas Schrift, jeder Buchstabe einzeln wie auf einem Bauplan: „Ne gubi!“ Nicht verlieren.'); A.note('f2_karta');
  if (A.flag('k2.i.father')){ await A.wait(800); await A.m('Frühjahr dreiundneunzig ist er Wasser holen gegangen. Die Karte hat Großmutter aufgehoben. Für später.'); }
  else { await A.wait(800); await A.m('Papa hat alles beschriftet. Jedes Kabel, jedes Glas im Keller. Und meine Karte.'); }
  if (A.G.malaOn){ await A.wait(900); await A.g('Für später.'); await A.wait(600); await A.g('Wie meine.'); } A.save(); }
async function senseOven(A){ if (A.hasNote('f2_oven')) return A.g('Ihre Hände. Sie wickelt die Karte ein, legt sie hinein und macht die Klappe zu.'); A.setFlag('k2.f2.echoOven'); A.rebuild();
       await A.memory({title:'Nachhall – am Herd',tint:'ghost',draw:M.mem&&M.mem.k2_ruza,lines:['Januar 1994. Eine alte Frau mit Kopftuch am Tisch, eine kleine Karte in der Hand. Draußen schießt es, weit weg.','Sie sieht das Passfoto lange an. Vom Hof hört man einen Jungen, der Holz hackt.','Sie wickelt die Karte in ein Stück Wachstuch und legt sie in das Wärmefach.','„Za poslije. Kad tramvaj opet krene.“ Für später. Wenn die Bahn wieder fährt.']}); A.note('f2_oven');
       await A.g('Sie hat etwas versteckt. Hier drin. Für später.'); await A.m('Großmutter.'); }
var HS=[
 {id:'door',name:'Tür',exit:{to:'vratnik'},look:'Die Küchentür zum Hof. Durch die Ritzen kommt kaltes Licht.',canExit:async function(A){ if (M.k2FinNightReady && M.k2FinNightReady(A)){ return M.k2FinNightOffer(A); } return true; }},
 {id:'stove',name:'Kohleherd',look:'Ein gusseiserner Kohleherd, schwarz, mit Messinggriffen. Ein Backrohr, zwei Kochstellen, oben seitlich ein kleines Wärmefach. Kalt, seit siebzehn Jahren.',
   use:'Ich mache kein Feuer. Nicht hier. Noch nicht.', with:{ chisel:function(A){ return pryComp(A); } },
   g:{look:function(A){ return A.g(A.S.msgTaken?'Er ist kalt. Jetzt ist es nur ein Herd.':'Da drin glimmt etwas. Kein Feuer. Etwas, das aufgehoben wurde.'); },
     sense:function(A){ return senseOven(A); }}},
 {id:'compartment',name:'Wärmefach',look:function(A){ return A.m(A.S.compOpen?(A.S.msgTaken?'Das Wärmefach steht offen. Leer.':'Das Wärmefach ist offen. Darin etwas in Wachstuch.'):'Eine kleine Eisenklappe oben am Herd. Festgerostet.'); },
   open:function(A){ return pryComp(A); },use:function(A){ return pryComp(A); },with:{ chisel:function(A){ return pryComp(A); } },
   g:{look:function(A){ return A.g(A.S.msgTaken?'Leer.':'Da. Da drin.'); },sense:function(A){ return A.S.msgTaken?A.g('Nichts mehr. Nur Ruß.'):senseOven(A); }}},
 {id:'pipe',name:'Ofenrohr',look:'Das Ofenrohr geht durch die Wand. Daneben ein schwarzer Fleck an der Decke, so alt wie ich.',g:{look:'Im Winter sah man den Himmel nicht. Wegen der Rohre. Alle Rohre.'}},
 {id:'table',name:'Tisch',look:'Ein Holztisch mit einer Häkeldecke, die Hajra jedes Jahr wäscht. Darauf eine leere Obstschale und ein Salzstreuer in Form einer Moschee.',g:{look:'Hier hat sie gesessen und gelesen. Zweimal.'}},
 {id:'chairs',name:'Stühle',look:'Zwei Stühle. Auf dem einen ein Kissen, durchgesessen. Ihrer. Auf dem anderen meiner. Ich bin immer mit den Beinen darauf herumgezappelt.',use:'Ich setze mich auf meinen. Er ist kleiner geworden. Ich nicht.',g:{look:'Zwei Stühle. Für Besuch hat man einen dritten aus dem Hof geholt.'}},
 {id:'cupboard',name:'Kredenz',look:'Eine Kredenz mit Glastüren: Teller, Fildžani, ein Glas mit Zucker, der zu einem Stein geworden ist.',open:async function(A){ await A.m('Hinter dem Glas zwei Tassen, nebeneinander. Eine mit einem kleinen Wolf, Vučko, von der Olympiade. Meine. Und eine ganz weiße, ohne alles.'); if (A.G.malaOn){ await A.wait(700); await A.g('Die weiße ist für Besuch.'); await A.m('Woher weißt du das?'); await A.g('Jede Großmutter hat so eine. Für den, der nicht angekündigt kommt.'); } },
   g:{look:'Die weiße Tasse. Für Besuch. Sie ist sauberer als alles andere hier.'}},
 {id:'cups',name:'Tassen',look:'Zwei Tassen hinter Glas. Vučko und eine weiße.',take:'Die bleiben hier. Sie gehören zusammen.',g:{look:'Sie stehen noch nebeneinander. Siebzehn Jahre.'}},
 {id:'window',name:'Fenster',look:'Ein Fenster mit Spitzenvorhang. Dahinter der Hof, der Quittenbaum, die Mauer, und hinter der Mauer die Stadt.',open:'Ich lasse die Kälte herein. Es riecht nach Schnee.',g:{look:'Durch dieses Fenster hat eine alte Frau jemanden zum Essen gerufen. Immer zweimal.'}},
 {id:'calendar',name:'Wandkalender',look:'Ein Wandkalender von 1994, aufgeschlagen beim Februar. Am vierten ist etwas mit Bleistift eingekreist. Danach nichts mehr.',read:'Am 4. Februar steht in Großmutters Schrift: „Marko – drva.“ Holz. Am 11. Februar nichts. Sie ist am 12. gestorben.',
   g:{look:'Danach hat keiner mehr umgeblättert.'}},
 {id:'sofa',name:'Sofa',look:'Ein Sofa mit einem Kelim, darüber ein weißes Tuch. Hier habe ich geschlafen, die letzten Monate. Damit sie nicht allein ist.',use:'Nicht jetzt.',g:{look:'Hier hat ein Junge im Schlaf gesprochen. Sie hat ihn zugedeckt, jede Nacht.'}},
 {id:'photo',name:'Foto',look:'Ein Hochzeitsfoto in einem ovalen Rahmen: Großmutter, jung, mit Blumen, und ein Mann mit Schnurrbart, der aussieht, als hätte er gerade einen Witz gehört. Großvater. Ich kenne ihn nur so.',g:{look:'Er hat die Rose in die Džezva graviert. Sieben Blätter, für Glück.'}},
 {id:'sheets',name:'Tücher',look:function(A){ return A.m(A.S.sheetsOff?'Die Tücher liegen gefaltet auf dem Tisch. Die Möbel sehen aus, als würden sie auf jemanden warten.':'Weiße Tücher über den Möbeln, wie Gespenster. Hajra hat sie hingelegt, damit der Staub nicht siegt.'); },
   take:async function(A){ if (A.S.sheetsOff) return A.m('Schon weg.'); A.set('sheetsOff',true); A.sfx('cloth'); await A.m('Ich ziehe die Tücher von den Möbeln. Staub, Licht, und darunter alles, wie es war.'); },
   g:{look:'Unter Tüchern ist es nicht leer. Nur still.'}}
];
M.room('kuca',{ name:'Großmutters Küche', scape:'k2_kuca', music:'k2_sjecanje',
  state:function(G){ return {compOpen:false,msgTaken:false,sheetsOff:false}; },
  hotspots:HS,
  enter:async function(A,from){ if (A.first('k2kuEnt')){ await A.wait(400); await A.m('Die Küche.'); await A.wait(800); await A.m('Kalt, still, voller Staub im Licht. Es riecht noch nach Kohle. Nach siebzehn Jahren riecht es noch nach Kohle.'); if (A.G.malaOn){ await A.wait(700); await A.g('Es riecht nach Grießbrei.'); await A.m('Woher weißt du, wie Grießbrei riecht?'); await A.g('Das weiß jeder. Sogar die Toten.'); } } }
});
})(M);

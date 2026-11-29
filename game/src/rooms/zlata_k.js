/* ===== rooms/zlata_k.js — Zlatas Küche: der Herd, die grauen Decken aus Vlados Ladung, das Radio, die Schublade mit dem Bleistift und dem Brief =====
   Dritter Tag: Marko darf hinein (Zlata bleibt im Hof). Von hier aus geht das Licht ins Küchenfenster und, über die Leiter, ins Dachfenster.
   Am Tisch lässt sich die Nacht der Reihe nach hinlegen (M.k3OrderNight). Epilog (Kanon geändert 11/2026): Frau Kolar in der Küche, Zlatas Brief
   von 1996 an den Suchdienst („Ohne Familiennamen keine Suche“), das Skizzenbuch für Marko (Straßenbahnen, eine Fähre, eine Brücke), Marko erzählt
   fürs Protokoll, „Aber den Quittenbaum behalte ich.“ Danach hinaus zum Grab (skela_l). Nada kommt nicht vor. ===== */
(function(M){
'use strict';
var P=M.P, K3S=M.K3S=M.K3S||{};
function F(G,k){ return !!G.flags[k]; } function N(G,id){ return G.notes.indexOf(id)>=0; }
function d3(G){ return G.phase==='k3_d3'; } function fin(G){ return G.phase==='k3_fin_n'; } function epi(G){ return G.phase==='k3_epi_d'; }
function kitchen(G){ return epi(G) && F(G,'k3.e.inKitchen') && !F(G,'k3.e.mothers'); }
function ap(id,fb){ return M.apos('zlata_k',id,fb); }
function orderReady(G){ return N(G,'a3_lightseq') && N(G,'v3_part1') && !N(G,'a3_lightroom'); }
// ---------------------------------------------------------------- Dritter Tag: Licht aus der Küche, die Nacht ordnen
async function light(A,w){ var G=A.G; if (!d3(G)) return A.m('Nicht jetzt.');
  if (!F(G,'k3.z.window')) return A.m('Nicht, ohne sie zu fragen. Sie ist draußen bei den Hühnern.');
  if (K3S.lightTest) return K3S.lightTest(A,w); }
async function order(A){ var G=A.G; if (!orderReady(G)) return A.m(N(G,'a3_lightroom')?'Die Nacht liegt geordnet in meinem Notizbuch. Läuten, Licht, Läuten, Dunkel, Läuten.':'Ein Tisch mit Wachstuch, Brotkrümel, eine Schale mit Walnüssen.');
  var c=await A.choose([{t:'(Die Nacht der Reihe nach hinlegen.)',id:'go',silent:true},{t:'(Lassen.)',id:'no',bye:true,silent:true}],{title:'Am Tisch'});
  if (c!=='go') return; await A.m('Ich setze mich an ihren Tisch und schlage das Notizbuch auf. Vlados Zeiten. Malas Läuten. Das Licht.'); if (M.k3OrderNight) await M.k3OrderNight(A); }
// ---------------------------------------------------------------- Epilog: Frau Kolar in der Küche (Kanon 11/2026; Schalternamen aus der alten Fassung)
async function letter(A){ var G=A.G, K=A.npc('kolar'), Z=A.npc('zlata'); if (F(G,'k3.e.letter')) return;
  A.take('brief1996'); await A.animM('give'); A.sfx('paper'); A.setFlag('k3.e.letter');
  await A.narrate('Frau Kolar setzt die Lesebrille auf. Sie liest im Stehen, die Mappe unter dem Arm.');
  await A.doc({style:'letter',title:'Skela, 1996',lines:['An den Suchdienst des Roten Kreuzes, Sarajevo','','Im Januar 1994 ist bei uns ein Mädchen gestorben.','Siebzehn vielleicht. Sie hat gesagt, sie heißt Mala.','In ihrem Heft sind Straßenbahnen.','','Sie liegt unter unserem Quittenbaum.','Wenn sie jemand sucht: Wir sind in Skela, an der Fähre.','','Zlata Brkić','','Quer darüber gestempelt:','BEZ PREZIMENA NIJE MOGUĆE TRAŽENJE']});
  await A.wait(1100); await K.say('Sie haben geschrieben.'); await A.wait(1200); await Z.say('Jednom. Onda sam prestala.'); await A.m('„Einmal. Dann habe ich es gelassen.“');
  await A.wait(1000); await K.say('„Ohne Familiennamen ist keine Suche möglich.“'); await A.wait(900); await K.say('Sechsundneunzig ging nichts ohne Familiennamen. Wir hatten Listen. Keine Proben.');
  await A.wait(1300); await Z.say('Mislila sam, to je znak.'); await A.m('„Ich habe gedacht, das ist ein Zeichen.“'); await A.wait(900); await K.say('Es war ein Stempel. Stempel sind keine Zeichen. Auch wenn sie so aussehen.');
  await A.wait(1100); await A.narrate('Frau Kolar legt den Brief in ihre Mappe, zwischen zwei leere Blätter, damit er nicht knickt.');
  await A.wait(900); await Z.say('I ovo.'); await A.m('„Und das.“'); await A.wait(400); await A.narrate('Zlata nimmt ein kleines Heft vom Bord über dem Herd. Der Karton ist wellig, wie Wasser.');
  await Z.say('Osušila sam ga na šporetu.'); await A.m('„Ich habe es auf dem Herd getrocknet.“'); if (!A.has('skizzenbuch')) A.give('skizzenbuch'); await A.wait(600);
  await Z.say('Za vas.'); await A.m('„Für Sie.“'); await A.wait(700); await Z.say('Vi ste je tražili.'); await A.m('„Sie haben sie gesucht.“'); }
// das Heft aufschlagen: Frau Kolar zeigen oder selbst ansehen (Gegenstand skizzenbuch, 12_k3_items.js)
async function sketch(A){ var G=A.G, K=A.npc('kolar'); if (F(G,'k3.e.sketch')) return;
  A.sfx('page'); A.setFlag('k3.e.sketch'); await A.narrate('Ich schlage das Heft auf dem Wachstuch auf, als könnte es zerfallen. Frau Kolar beugt sich darüber.'); await A.wait(500);
  await A.memory({title:'Malas Skizzenbuch',tint:'memory',draw:M.mem&&M.mem.k3_sketch1,lines:['Eine Treppe mit einem Geländer. Darunter, klein: „Palma“.','Eine Straßenbahn mit einer Drei. Die Räder rund. Daneben: „KUĆA“.','Ein alter Mann in Uniform mit einem Teeglas.']});
  await A.wait(800); await K.say('Eine Straßenbahn. Eine Drei.'); await A.wait(500); await K.say('In Mostar gab es nie eine.'); await A.m('Sarajevo.'); await A.wait(600); A.sfx('page');
  await A.memory({title:'Malas Skizzenbuch',tint:'memory',draw:M.mem&&M.mem.k3_sketch2,lines:['Eine Brücke auf drei Beinen im Wasser, und dahinter keine Brücke mehr.','Eine Fähre an einem Seil. Am Pfosten eine Glocke.','Ein Fahrer mit einer Zigarette, im Licht vom Armaturenbrett.','Auf einer Seite das Meer, eine Stadtmauer, und darüber: „Dubrovnik 1991“.']});
  if (A.malaHere()){ await A.wait(1000); await A.g('Dubrovnik. Ich wusste, dass da etwas war.'); await A.wait(700); await A.g('Ich weiß nicht, mit wem.'); }
  await A.wait(1000); await A.m('Auf keiner Seite ein Name.'); await A.wait(800); await K.say('Nein. Aber eine Straßenbahn mit einer Drei, ein Hotel in Split, ein Sommer in Dubrovnik.'); await A.wait(600);
  await K.say('Wir haben Menschen nach weniger gefunden. Nach einem Knopf.'); await A.wait(1100);
  await K.say('Erzählen Sie, Herr Vuković. Fürs Protokoll. Alles, was Sie wissen. Was Sie nicht wissen, lassen Sie weg.'); await tellMenu(A); }
M.k3Sketch=function(A){ return kitchen(A.G)&&F(A.G,'k3.e.letter')?sketch(A):null; };
M.K3ASK=M.K3ASK||{};
M.K3ASK.mothers=async function(A){ await A.wait(500); await A.g('Alles.'); await A.wait(700); await A.g('Auch das Seil. Auch, dass ich gesagt habe: Sag es keinem.'); await A.wait(600); await A.g('Und dass einer wartet. Auch wenn keiner weiß, wer.'); };
async function tellMenu(A){ await A.menuLoop(function(){ return [ M.k3AskOpt?M.k3AskOpt(A,'mothers'):null,
    {t:'Alles. Von Anfang an.',go:async function(A){ await tellAll(A); return 'bye'; }},
    {t:'Sie war nicht allein, am Ende. Das ist das Wichtigste.',go:async function(A){ if (M.k3Skipped && !(M.k3Asked && M.k3Asked(A,'mothers'))) await M.k3Skipped(A,'mothers');
      await A.wait(600); await A.g('Alles, Marko. Das habe ich entschieden.'); await A.wait(600); await A.m('Nein. Nicht nur das. Alles, von Anfang an.'); await tellAll(A); return 'bye'; }}
  ].filter(Boolean); }); }
async function tellAll(A){ var K=A.npc('kolar'), Z=A.npc('zlata'), G=A.G; if (F(G,'k3.e.told')) return;
  await A.m('Sie ist im Januar losgefahren. Von Split, an einem Freitag, mit einem Lastwagen voller Mehl und Decken. Der Fahrer heißt Vlado. Er wartet draußen.');
  await A.wait(900); await A.m('Sie wollte nach Sarajevo. Warum, weiß keiner. Hier war die Brücke weg, und nachts fuhr die Fähre nicht.');
  await A.wait(900); await A.m('Sie hat ihn weggeschickt. Sie hat drüben geläutet, dreimal. Hier hat einer am Fenster gestanden und ist nicht gekommen.');
  await A.wait(1400); await A.m('Dann hat sie sich an das Fährseil gehängt. Hand über Hand. In der Mitte hat sie losgelassen.');
  await A.wait(2000); await A.narrate('Frau Kolar schreibt nicht mehr. Sie hört zu.'); await A.wait(1300);
  await A.m('Am Morgen hat Zlata sie gefunden'+((A.hasNote('a3_morning')||A.hasNote('a3_alive'))?', im Schilf':'')+'. Sie hat noch gelebt, bis Mittag. Hier am Herd, in den Decken aus dem Lastwagen.');
  await A.wait(1200); await A.m('Einmal hat sie die Augen aufgemacht. Sie hat gesagt, sie heißt Mala. Sie hat gesagt: Mali čeka. Der Kleine wartet. Und dann hat sie gebeten: Sagt es keinem. Ich will selbst nach Hause kommen. Nicht als Nachricht.');
  await A.wait(2200); await K.say('Mali čeka.'); await A.wait(900); await K.say('Wer ist Mali?'); await A.wait(800); await A.m('Das weiß keiner.'); await A.wait(700); await Z.say('Brat. Ili dijete.'); await A.m('„Ein Bruder. Oder ein Kind.“ Das hat Zlata siebzehn Jahre lang gedacht.');
  await A.wait(1500); await A.narrate('Frau Kolar schreibt eine Zeile. Dann unterstreicht sie etwas.'); await K.say('Das ist mehr, als wir von den meisten haben.'); A.setFlag('k3.e.told');
  await A.wait(1200); await K.say('Frau Brkić. Wir beantragen die Exhumierung. Wenn wir wissen, wer sie ist, entscheidet ihre Familie, wo sie liegt. Und Sie fragen wir auch.');
  await A.wait(1600); await Z.say('Uzmite je.'); await A.wait(800); await Z.say('Ali dunju zadržavam.'); await A.m('„Nehmen Sie sie mit. Aber den Quittenbaum behalte ich.“');
  await A.wait(1400); await K.say('Den Quittenbaum behalten Sie.'); await A.wait(1000); await A.narrate('Zlata nimmt den Kessel vom Feuer.');
  if (A.malaHere()){ await A.wait(900); await A.g('Sie hat es gebrochen. Zum zweiten Mal.'); await A.wait(600); await A.g('Diesmal für mich.'); }
  await A.wait(800); await K.say('Ich mache noch ein Foto von dem Brett. Dann fahren wir.');
  A.setFlag('k3.e.inKitchen',false); await A.goto('skela_l',{via:'zlata_k'}); }
// Ausbau N5: der Bleistift. Zlata hat ihn „für den, der sie sucht“ gegeben (skela_l.js); Kolar lässt ihn Marko
async function pencilToKolar(A){ var G=A.G, K=A.npc('kolar'); if (F(G,'k3.e.pencil')) return K.say('Behalten Sie ihn. Ich habe es gesagt.');
  await A.m('Das lag an der Glocke. Bato hat ihn gefunden, Zlata hat ihn aufgehoben. Sie hat ihn mir gegeben. Für den, der sie sucht.'); A.setFlag('k3.e.pencil'); await A.wait(1100);
  await A.narrate('Frau Kolar sieht auf das angekaute Ende. Sie nimmt ihn nicht.'); await A.wait(800); await K.say('Dann behalten Sie ihn. Bis der kommt.'); await A.wait(700); await K.say('Für die Akte ist ein Bleistift zu wenig. Für einen Menschen nicht.');
  if (A.malaHere()){ await A.wait(800); await A.g('Bis der kommt.'); } }
async function talkKolarK(A){ var G=A.G, K=A.npc('kolar');
  if (!F(G,'k3.e.letter')) return K.say(A.has('brief1996')?'Was haben Sie da?':'Frau Brkić sagt, sie hat etwas. In der Schublade, glaube ich.');
  if (!F(G,'k3.e.sketch')) return K.say(A.has('skizzenbuch')?'Machen Sie es auf. Hier, auf dem Tisch. Ich will sehen, was sie gesehen hat.':'…');
  if (!F(G,'k3.e.told')){ await K.say('Erzählen Sie. Alles.'); return tellMenu(A); } return K.say('Gehen wir hinaus.'); }
async function talkZlataK(A){ var G=A.G, Z=A.npc('zlata');
  if (epi(G)){ if (!F(G,'k3.e.letter')){ if (!A.has('brief1996')){ await Z.say('U ladici. U stolu.'); await A.m('„In der Schublade. Im Tisch.“'); return; } await Z.say('Dajte joj ga.'); await A.m('„Geben Sie ihn ihr.“'); return; }
    if (!F(G,'k3.e.sketch')){ await Z.say('Za vas.'); await A.m('„Für Sie.“ Das Heft.'); return; } return Z.say('…'); }
  return Z.say('…'); }
// ---------------------------------------------------------------- Malas Raum-Haken in der Küche
function malaTalk(A){ var G=A.G; if (kitchen(G) && !F(G,'k3.e.told')) return (async function(){ await A.g('Lass sie. Lass sie lesen.'); })(); return null; }
function malaLook(A){ var G=A.G; if (epi(G)) return A.m(A.cycle('mlK',['Mala an der Tür. Sie kommt nicht näher an den Herd. Sie sieht ihn nur an.','Sie hält ihre Dose, als wäre es kalt hier. Es ist das wärmste Zimmer in ganz Skela.'])); return null; }
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'door',name:'Tür',exit:{to:'skela_l',gok:true},look:'Die Küchentür, angelehnt. Draußen der Hof und das Gackern.',g:{look:'Hinaus. Hinaus ist leichter.',sense:'Durch diese Tür ist einer jeden Morgen hinausgegangen und hat nichts gesagt.',listen:'Die Hühner. Und der Fluss, weit weg.'}},
 {id:'stove',name:'Herd',look:function(A){ return A.m(epi(A.G)?'Der Herd brennt. Zlata hat nachgelegt, für den Besuch. Es riecht nach Buchenholz und nach Kaffee, der noch nicht gekocht ist.':'Ein gemauerter Holzherd mit einer Messingstange, darauf ein Wasserkessel. Es ist warm hier, warm wie nirgends in Mostar.'); },
   use:async function(A){ A.sfx('stoveFire'); await A.m('Ich halte die Hände über die Platte. Die Wärme kommt bis in die Finger.'); },
   g:{look:'Hier. Hier war es warm. Das Letzte, was ich weiß: dass es warm war.',sense:'Ein Mädchen in grauen Decken, die Füße zum Feuer. Eine Frau, die nicht schläft. Einen ganzen Vormittag lang.',listen:'Das Feuer redet. Es hat damals auch geredet. Ich habe zugehört, bis ich es nicht mehr gehört habe.'}},
 {id:'blankets',name:'Decken',look:function(A){ var G=A.G; if (N(G,'l3_survived')||epi(G)) return A.m('Die grauen Decken aus Vlados Lastwagen. Siebzehn Jahre gefaltet, gewaschen, wieder gefaltet.');
     return A.m('Auf dem schmalen Sofa graue Wolldecken, Armeewolle mit einem schwarzen Streifen. Drei, sorgfältig gefaltet.'); },
   take:function(A){ return A.m(A.has('deka')?'Eine habe ich schon. Die anderen gehören ihr.':'Ihre Decken. Ich nehme nichts, was sie mir nicht gibt.'); },
   g:{look:'Unsere Decken. Aus dem Lastwagen. Sie hat sie aufgehoben.',sense:'Diesel. Mehlstaub. Und ich. In der mittleren bin ich noch.',listen:'Wolle hört man nicht. Nur, wenn jemand zittert.'}},
 {id:'radio',name:'Radio',look:'Ein altes Radio mit Holzgehäuse und einem grünen Lämpchen. Es spielt leise, Volksmusik, dann eine Männerstimme.',
   use:async function(A){ A.sfx('radioPips'); await A.m('Ich drehe am Knopf. Ein Zeitzeichen, drei kurze Töne und ein langer. Ich drehe es wieder leiser.'); },
   g:{look:'Das Radio. Da hat einer die Uhrzeit gesagt.',sense:'Es läuft seit siebzehn Jahren. Sie macht es nie aus. Damit jemand redet.',listen:'Eine Stimme, die nicht weiß, wem sie die Zeit sagt.'}},
 {id:'drawer',name:'Schublade',look:function(A){ var G=A.G; if (epi(G)) return A.m(F(G,'k3.e.letter')||A.has('brief1996')?(F(G,'k3.e.drawer')?'Die Schublade steht offen. Darin nur noch der Bleistift.':'Die Schublade im Tisch. Darin nur noch der Bleistift.'):'Die Schublade im Tisch. Zlata hat gesagt: Da ist ein Brief.');
     return A.m(N(G,'a3_pencil')?('Die Schublade im Tisch. Darin liegt jetzt wieder der Bleistift, und darunter ein Umschlag mit einem Stempel.'+(F(G,'k3.z.boxKey')?'':' Und ein kleiner Schlüssel an einer Schnur.')+' Ich lasse alles liegen.'):'Eine Schublade im Tisch, mit einem Holzknopf. Zlatas Schublade.'); },
   open:async function(A){ var G=A.G; if (kitchen(G) && !A.has('brief1996') && !F(G,'k3.e.letter')){ A.sfx('drawer'); A.setFlag('k3.e.drawer'); A.S.drawerOpen=true; A.rebuild(); await A.wait(500); A.give('brief1996'); await A.m('Ein Umschlag, vergilbt, mit zittriger Schrift. Ein Stempel quer darüber.'); await A.m('Unter dem Umschlag der Bleistift. Ich lasse ihn liegen.'); return; }
     if (epi(G)) return A.m('Nur noch der Bleistift. Der bleibt hier.'); return A.m('Das ist ihre Schublade. Ich mache sie nicht auf.'); },
   use:function(A){ return HS_BY.drawer.open(A); }, take:function(A){ return HS_BY.drawer.open(A); },
   g:{look:function(A){ return A.g(epi(A.G)?'Mein Bleistift. Er war an der Glocke. Bato hat ihn mitgebracht.':'Da drin liegt etwas von mir. Ich sehe es durch das Holz.'); },sense:'Ein Brief, der zurückgekommen ist. Er ist schwer, für so ein dünnes Papier.',listen:'Nichts. Papier schweigt.'}},
 {id:'table',name:'Tisch',look:function(A){ return A.m(kitchen(A.G)?'Der Tisch mit dem Wachstuch. Frau Kolar hat ihre Mappe darauf gelegt, aufgeschlagen, ein Kugelschreiber quer darüber.':('Ein Tisch mit Wachstuch, Brotkrümel, eine Schale mit Walnüssen.'+(F(A.G,'k3.z.vaga')?' Und die Federwaage vom Markt, mit der Schale nach oben.':''))); },
   use:function(A){ return order(A); },
   g:{look:function(A){ return A.g(F(A.G,'k3.z.vaga')?'Ihre Waage steht auf dem Tisch. Du hast sie ihr gebracht. Nachts.':'Hier hat sie gesessen und gewartet, bis ich aufwache. Ich bin einmal aufgewacht.'); },sense:'Walnüsse. Jeden Samstag auf den Markt. Und sie hat nie einer gefragt, wofür sie das Geld spart.',listen:'Die Uhr in der Stube tickt bis hierher.'}},
 {id:'window',name:'Küchenfenster',look:'Das breite Küchenfenster. Dahinter der Hof, der Fluss und drüben, klein, die Glocke.',with:{ mobitel:function(A){ return light(A,'kitchen'); } },
   g:{look:'Von hier sieht man die Glocke. Sie hat am Morgen hinübergesehen. Jeden Morgen.',sense:'Viele Morgen am Fenster. Mit Kaffee.',listen:'Der Fluss. Von hier klingt er freundlich.'}},
 {id:'ladder',name:'Leiter',look:'Eine Holzleiter zu einer Luke in der Decke. Oben ist seine Kammer. Zlata geht da nicht mehr hinauf.',
   use:function(A){ return A.m(d3(A.G)&&F(A.G,'k3.z.upstairs')?'Oben die Kammer. Ein Bett, ein Stuhl, das kleine Fenster. Mehr will ich da oben nicht ohne Grund.':'Das ist seine Kammer. Ich gehe nicht ungefragt hinauf.'); },
   with:{ mobitel:function(A){ return light(A,'roof'); } },
   g:{look:'Oben hat er geschlafen. In der Nacht nicht.',sense:'Er ist die Leiter hinuntergestiegen, am Morgen, sehr langsam. Und hat nichts gesagt.',listen:'Oben ist es still. Seit Jahren.'}},
 {id:'calendar',name:'Kalender',look:'Ein Kalender von 2011, von der Genossenschaft. Der Fünfzehnte jedes Monats ist mit Bleistift eingekreist. Auch der im Dezember, der noch kommt.',
   g:{look:'Jeden Fünfzehnten. Siebzehn Jahre.',sense:'Ein Bleistift, der jeden Monat denselben Kreis macht.',listen:'Papier, das sich wellt.'}},
 {id:'zlata',npc:'zlata',name:'Zlata',hgt:40,vis:function(S,G){ return kitchen(G); },talk:function(A){ return talkZlataK(A); },
   look:'Zlata am Herd. Sie rührt im Kaffee und sieht nicht auf. Sie hört jedes Wort.',
   give:{ brief1996:'Zlata: „Ne meni. Njoj.“ Nicht mir. Ihr.', skizzenbuch:'Zlata: „Vaše je.“ Es gehört Ihnen.' },
   g:{look:'Sie hat mich gehalten. Hier.',sense:'Ihre Hände sind dieselben. Sie reiben jetzt einen Topf statt meiner Hände.',listen:'Sie hat Angst, dass man ihr jetzt alles wegnimmt. Das Grab, das Brett, die Fünfzehnten. Den Baum behält sie.'}},
 {id:'kolar',npc:'kolar',name:'Frau Kolar',hgt:38,vis:function(S,G){ return kitchen(G); },talk:function(A){ return talkKolarK(A); },
   look:function(A){ return A.m(F(A.G,'k3.e.letter')?'Frau Kolar am Tisch, die Lesebrille auf der Nase. Zlatas Brief liegt in ihrer Mappe, zwischen zwei leeren Blättern.':'Frau Kolar am Tisch, den Mantel noch an, die Mappe aufgeschlagen. Sie sieht auf das Sofa mit den Decken und schreibt nichts.'); },
   give:{ brief1996:function(A){ return letter(A); }, skizzenbuch:function(A){ return F(A.G,'k3.e.letter')?sketch(A):A.npc('kolar').say('Erst das, was Frau Brkić Ihnen zeigen wollte.'); }, olovka_mala:function(A){ return pencilToKolar(A); }, photo_full:'Frau Kolar: „Das sind Sie. Von ihr gibt es kein einziges Foto. Das ist unser Problem.“' },
   g:{look:'Sie sieht sich alles an. Die Decken, den Herd, das Radio. Als würde sie es zählen.',sense:'Viele Küchen. In jeder hat jemand etwas aufgehoben, das keiner abholt.',listen:'Sie denkt: zwei Treffer in einer Woche wären viel. Einer wäre schon viel.'}}
];
var HS_BY={}; HS.forEach(function(h){ HS_BY[h.id]=h; });
M.room('zlata_k',{ name:'Zlatas Küche', scape:'k3_zlata_k',
  music:function(G){ return epi(G)?'k3_epi':''; },
  state:function(G){ return {}; },
  actors:function(S,G){ var L=[]; S.drawerOpen=epi(G)&&F(G,'k3.e.drawer'); if (kitchen(G)){ var z=ap('zlata',[210,124,'L']), n=ap('nada',[140,124,'R']);   // Kolar steht, wo in der alten Fassung Nada saß
      L.push({id:'zlata',ch:'zlata',x:z[0],y:z[1],f:z[2]||'L',name:'Zlata',idle:'stir',speechY:42}); L.push({id:'kolar',ch:'kolar',x:n[0],y:n[1],f:n[2]||'R',name:'Frau Kolar',speechY:40}); }
    return L; },
  hotspots:HS, malaTalk:malaTalk, malaLook:malaLook,
  enter:async function(A,from){ var G=A.G;
    if (d3(G) && A.first('!k3.zk.d3')){ A.sfx('stoveFire'); await A.narrate('Die Küche. Niedrig, warm, es riecht nach Holzfeuer und Zwiebeln. Ein gemauerter Herd, ein Radio, ein schmales Sofa mit grauen Decken.'); await A.wait(600); await A.m('Draußen gackern die Hühner. Hier drinnen tickt der Herd.'); return; }
    if (kitchen(G) && A.first('!k3.zk.epi')){ var Z=A.npc('zlata'); A.sfx('stoveFire'); await A.narrate('Die Küche. Der Herd brennt. Frau Kolar steht am Tisch, den Mantel noch an, und legt ihre Mappe auf das Wachstuch. Zlata stellt den Kessel auf.');
      if (A.malaHere()){ await A.wait(1000); await A.g('Hier.'); await A.wait(1100); await A.g('Hier war es.'); }
      await A.wait(800); await Z.say('U ladici. U stolu. Tamo je pismo.'); await A.m('„In der Schublade. Im Tisch. Da ist ein Brief.“'); await A.wait(600); await Z.say('Dajte joj ga. Ja ne mogu.'); await A.m('„Geben Sie ihn ihr. Ich kann nicht.“'); } }
});
})(M);

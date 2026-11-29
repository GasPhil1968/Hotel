/* ===== rooms/k5_bistrik.js — Kapitel 5 (Kanon 11/2026): Nadas Haus in Bistrik, ein Altbau am Hang unter der Brauerei.
   Treppenhaus im dritten Stock vor Nadas Tür (stiegeb5, neues Bild) und Nadas Wohnung mit Küche und Lanas Zimmer (stanb5, Bild nach
   Nadas Wohnung aus Kapitel 2, mit dem Blick auf den Schornstein der Pivara). Szenen: 97_k5_d.js. ===== */
(function(M){
'use strict';
function F(A,k){ return !!A.flag(k); }
function f(G,k){ return !!G.flags[k]; }
function ph(G){ return G.phase; }
function has(G,id){ return G.notes.indexOf(id)>=0; }
function call(name){ var a=[].slice.call(arguments,1); return function(A){ var fn=M[name]; return fn?fn.apply(null,[A].concat(a)):A.m('…'); }; }

// ================================================================ Treppenhaus, dritter Stock
function kolarHere(G){ return ph(G)==='k5_d1' && !f(G,'k5.d1.name'); }
var HS_SB=[
 {id:'down',name:'Treppe hinunter',exit:{to:'map'},canExit:async function(A){ return M.k5BStairsDown?await M.k5BStairsDown(A):true; },look:'Die Holztreppe hinunter, drei Stockwerke, zur Haustür und auf die Gasse.',g:{look:'Hinunter bin ich gerannt. Jeden Tag. Zum Wasser.'}},
 {id:'doorN',name:'Nadas Tür',exit:{to:'stanb5'},canExit:async function(A){ return M.k5BDoorExit?await M.k5BDoorExit(A):true; },
   look:function(A){ return A.m(A.S.openN?'Nadas Tür steht offen. Warmes Licht aus dem Flur, ein Geruch nach Kaffee.':'Eine alte zweiflügelige Tür, Holz mit Kassetten. Die Farbe ist dunkel geworden. Ein Messingschild, darunter ein Klingelknopf.'); },
   use:function(A){ return M.k5BKnock?M.k5BKnock(A):A.m('…'); },
   g:{look:function(A){ return A.g(F(A,'k5.d1.name')?'Meine Tür. Ich kenne sie nicht. Ich kenne nur das Geräusch, wenn sie aufgeht.':'Eine Tür. Dahinter riecht es nach Kaffee.'); },sense:function(A){ return M.k5BDoorSense?M.k5BDoorSense(A):A.g('Kaffee.'); }}},
 {id:'plate',name:'Messingschild',look:function(A){ return A.m(F(A,'k5.d1.name')?'Das Messingschild: DELIĆ. Poliert. Nada poliert es jeden Samstag, sagt sie.':'Ein Messingschild. Ich lese es nicht. Frau Kolar hat gesagt: Den Namen sagt sie selbst.'); },
   read:function(A){ return A.m(F(A,'k5.d1.name')?'DELIĆ.':'Nein. Den Namen sagt sie selbst.'); },g:{look:'Mein Name. Ich habe ihn achtzehn Jahre nicht gelesen.'}},
 {id:'bell',name:'Klingel',look:'Ein Klingelknopf aus Bakelit. Darunter ein Zettel: „Ne radi.“ Geht nicht. Hier klopft man.',use:'Ich drücke. Nichts. Hier klopft man.',g:{look:'Sie ging nie. Darum habe ich geklopft.'}},
 {id:'doorB',name:'Nachbartür',look:'Die Tür der Nachbarn, ein Fußabtreter, ein Schild „Hadžiomerović“. Dahinter läuft ein Radio, Nachrichten, sehr laut.',g:{look:'Die Hadžiomerovićs. Er hat mir einmal einen Bleistift geschenkt. Einen roten. Das weiß ich wieder.'}},
 {id:'niche',name:'Nische',look:'Eine Nische mit dem Zählerkasten und einer Holzbank. Auf der Bank liegt ein Kissen. Hier sitzt jemand oft.',use:'Ich setze mich kurz. Die Bank ist niedrig, für Kinder oder für Alte.',
   g:{look:'Die Bank. Hier habe ich die Schuhe gebunden. Und gezeichnet, wenn Mama mich nicht in die Küche ließ.'}},
 {id:'window',name:'Bogenfenster',look:'Das hohe Bogenfenster. Dahinter, am Hang darüber, der gelbe Backstein der Brauerei und ihr Schornstein. So nah, dass man den Malz riecht, wenn der Wind steht.',
   g:{look:'Der Schornstein. Den habe ich jeden Morgen gesehen. Man sieht ihn von überall hier.',sense:'Malz. Und Wasser, das läuft. Unten an der Mauer.'}},
 {id:'three',name:'Stockwerknummer',look:'Eine große „3“, mit Schablone gemalt, ochsenblutrot auf gelb. Darunter hat jemand mit Bleistift eine winzige Straßenbahn gezeichnet. Ohne Räder.',
   g:{look:'Die habe ich gemalt. Mit neun. Mama hat geschimpft und sie dann nie weggewischt.'}},
 {id:'up',name:'Treppe hinauf',exit:{to:'stanb5'},canExit:async function(A){ await A.m(A.cycle('k5bsUp',['Vierter Stock. Da wohnt ein Mann mit einem Hund, der nie bellt. Nicht unser Weg.','Hinauf geht es zum Dachboden. Nicht heute.'])); return false; },
   look:'Die Holztreppe hinauf, mit gedrechseltem Geländer. Der Handlauf ist glatt von achtzig Jahren Händen.',g:{look:'Den Handlauf bin ich hinuntergerutscht. Einmal. Danach nie wieder.'}},
 {id:'light',name:'Licht',look:'Ein Lichtschalter mit Zeitschaltung. Ein Stockwerk Licht, dann ist es dunkel.',use:'Klick. Ein Stockwerk Licht.',g:{look:'Licht.'}},
 {id:'mat',name:'Fußabtreter',look:'Ein Fußabtreter aus Kokos, abgetreten in der Mitte.',g:{look:'Darauf hat Mama die Schuhe abgestellt, wenn ich zu spät war. Damit ich weiß, dass sie wach ist.'}},
 {id:'kolar',npc:'kolar',name:'Frau Kolar',talk:function(A){ return M.k5BTalkKolar?M.k5BTalkKolar(A):A.m('Frau Kolar.'); },look:'Frau Kolar, im Mantel, die Lesebrille an der Kette. Sie hat unten an der Haustür gewartet und ist mit hinaufgekommen.',
   g:{look:'Sie hat mich gefunden. Mit einem Röhrchen. Sie weiß meinen Namen. Ich noch nicht.'}},
 {id:'nada',npc:'nada',name:'Nada',talk:function(A){ return M.k5BTalkNadaDoor?M.k5BTalkNadaDoor(A):A.m('Nada.'); },look:'Nada in der Tür.',g:{look:'Mama.'}}
];
M.room('stiegeb5',{ name:'Bistrik, dritter Stock', scape:'k2_haustor', music:function(G){ return ph(G)==='k5_sat'?'k2_mala':'k2_istraga'; },
  state:function(G){ return {openN:ph(G)==='k5_sat'&&f(G,'k5.sat.knock')&&!f(G,'k5.sat.drawn'),chain:false,named:f(G,'k5.d1.name')}; },
  load:function(A){ var r=M.ROOMS['stiegeb5']; if (r && r.state) Object.assign(A.S,r.state(A.G)); },
  actors:function(S,G){ var L=[], p=(M.ART.stiegeb5&&M.ART.stiegeb5.actorPos)||{};
    if (kolarHere(G)){ var k=p.kolar||[150,121,'L']; L.push({id:'kolar',ch:'kolar',x:k[0],y:k[1],f:k[2],name:'Frau Kolar',speechY:46}); }
    return L; },
  hotspots:HS_SB,
  entries:{ stanb5:[106,122,'F'] },
  enter:async function(A,from){ if (M.k5BStairsEnter) await M.k5BStairsEnter(A,from); }
});

// ================================================================ Nadas Wohnung in Bistrik
function stanCast(G){ var p=ph(G);
  if (p==='k5_d1') return f(G,'k5.d1.name')||f(G,'k5.d1.in')?['nada']:[];
  if (p==='k5_n1') return f(G,'k5.n1.eve')?(f(G,'k5.n1.kids')?['nada','zlata','vlado','ana','mia','niko']:['nada','zlata','vlado']):['nada'];
  if (p==='k5_d2'){ if (f(G,'k5.d2.pageIn')&&!f(G,'k5.d2.page')) return ['nada']; var L=['nadaK']; if (!f(G,'k5.s.mounted')) L.push('zlataB'); if (f(G,'k5.s.engraved') && !f(G,'k5.s.mounted')) L.push('vlado'); return L; }
  if (p==='k5_d2_n') return f(G,'k5.meal.started')&&!f(G,'k5.n2.started')?['nada','zlata','vlado','jasna','ana','mia','niko','hajra']:[];
  if (p==='k5_sat') return f(G,'k5.sat.knock')?['nadaK']:[];
  return []; }
var SPOS={ nada:[76,124,'R'], nadaK:[96,116,'L'], zlata:[132,126,'L'], zlataB:[150,116,'L'], vlado:[206,124,'L'], jasna:[118,128,'R'], ana:[230,124,'L'], mia:[186,128,'L'], niko:[204,128,'L'], hajra:[60,118,'R'] };
var SCH={ nada:'nada', nadaK:'nada', zlata:'zlata', zlataB:'zlata', vlado:'vlado', jasna:'jasna', ana:'ana', mia:'mia', niko:'niko', hajra:'hajra' };
var SNAME={ nada:'Nada', zlata:'Zlata', vlado:'Vlado', jasna:'Mama', ana:'Ana', mia:'Mia', niko:'Niko', hajra:'Hajra' };
function boardVis(S,G){ return f(G,'k5.n1.eve') && !f(G,'k5.s.mounted'); }
function sketchR(S,G){ var d=M.spot('stanb5','lana_desk'); return [d[0]+2,d[1]+Math.max(2,d[3]>>3),Math.max(10,(d[2]>>1)-2),Math.max(6,d[3]>>2)]; }
var HS_SN=[
 {id:'door',name:'Wohnungstür',exit:{to:'stiegeb5'},canExit:async function(A){ return M.k5BStanExit?await M.k5BStanExit(A):true; },
   look:'Die Wohnungstür, innen mit Filz gepolstert. Ein Kalender von einer Apotheke hängt daran, aufgeschlagen beim März.',g:{look:'Die Tür. Ich habe sie jeden Geburtstag von außen gehört.'}},
 {id:'board',name:'Zlatas Brett',vis:boardVis,r:[50,92,14,26],st:[60,122,'L'],look:'Zlatas Brett, an die Wand gelehnt, halb aus der Wolldecke gewickelt. Eingeschnitten, mit dem Taschenmesser: MALA · 15.1.1994.',
   use:'Ich fasse es nicht an. Es ist Zlatas. Und es ist Lanas.',g:{look:'Mein Name. Wie ich ihn gesagt habe. Am Ende.',sense:call('k5SenseBoard')}},
 {id:'table',name:'Tisch',look:function(A){ var p=ph(A.G); return A.m(p==='k5_d2_n'?'Der Tisch, ausgezogen auf die volle Länge. Pita, Sarma, Brot, Halva. Und Kaffee, immer Kaffee.':'Nadas Tisch mit dem Wachstuch. Darauf die graue Mappe, ein Stapel Durchschläge, und eine Liste in ihrer Handschrift: Blumen, Brot, Halva, Kaffee.'); },
   read:function(A){ return M.k5BReadLetter?M.k5BReadLetter(A):A.m('Briefe.'); },g:{look:'Mein Platz war links. Mama hat ihn nie besetzt.'}},
 {id:'kitchen',name:'Küche',look:'Nadas Küchenzeile. Die Džezva auf dem Herd, daneben eine zweite, kleinere. Für wen, sagt sie nicht.',use:call('k5BKitchen'),
   g:{look:'Sie kocht zwei Kaffee. Den zweiten trinkt sie kalt, abends.'}},
 {id:'radiator',name:'Heizkörper',look:'Der Heizkörper unter dem Fenster bullert. Nada hängt ein Handtuch drüber, damit die Luft nicht so trocken wird.',g:{look:'Warm.'}},
 {id:'tv',name:'Fernseher',look:'Ein Fernseher mit Häkeldecke. Er läuft ohne Ton. Ein Kochprogramm.',g:{look:'Sie lässt ihn laufen, damit es nicht so still ist.'}},
 {id:'sideboard',name:'Anrichte',look:'Die Anrichte. Gläser, die man nur zu Beerdigungen und Hochzeiten herausholt. Morgen werden sie herausgeholt.',g:{look:'Die guten Gläser. Für mich.'}},
 {id:'photo',name:'Foto',look:'Ein Foto von Lana mit zwölf, die Haare zu kurz geschnitten, sie lacht trotzdem. Daneben eine Kerze, die heute nicht brennt.',g:{look:'Das war nach dem Friseur. Ich habe geweint. Dann gelacht. Mama hat das Lachen fotografiert.'}},
 {id:'calendar',name:'Kalender',look:function(A){ return A.m('Der Apothekenkalender. Am dritten März ein Kreis, daneben klein: „10.10“.'+(F(A,'k5.d1.name')?' Am zweiten ein Kreuz.':'')); },
   g:{look:'Dritter März. Sie hat ihn jedes Jahr eingekreist. Und die Uhrzeit dazugeschrieben, als könnte sie es vergessen.'}},
 {id:'balcony',name:'Balkontür',look:function(A){ return A.m(ph(A.G)==='k5_sat'&&F(A,'k5.sat.knock')?'Die Balkontür aus Glas, neben der Küche. Kalt, außen ein Rand von Frost. Nada steht am Herd, den Rücken zu uns.':'Die Balkontür, Glas in weißem Rahmen. Dahinter ein schmaler Balkon mit einem Eisengitter und Nadas Wäscheständer.'); },
   use:call('k5Balcony'),
   g:{look:'Glas. Auf Glas habe ich es acht Wochen versucht. In der ganzen Stadt.',draw:call('k5BalconyG'),drawIf:function(S,G){ return ph(G)==='k5_sat' && f(G,'k5.sat.knock') && !f(G,'k5.sat.drawn'); }}},
 {id:'view',name:'Küchenfenster',look:'Das Küchenfenster. Am Hang darüber der gelbe Backstein der Brauerei und ihr Schornstein. Unten die Dächer von Bistrik, über dem Fluss die Stadt.',
   g:{look:'Der Schornstein. Den habe ich jeden Morgen gesehen. Am neunzehnten April auch.',sense:call('k5BView')}},
 {id:'lana_door',name:'Tür zu Lanas Zimmer',look:function(A){ return A.m(A.S.lanaOpen?'Die Tür zu Lanas Zimmer steht offen. Nada lüftet jeden Tag. Auch heute.':'Die Tür zu Lanas Zimmer. Zu.'); },
   use:call('k5BLanaDoor'),open:call('k5BLanaDoor'),g:{look:'Meine Tür. Ich gehe durch. Ich muss nicht fragen.'}},
 {id:'lana_bed',name:'Bett',look:'Lanas Bett, mit einer Tagesdecke, auf der Sterne gestickt sind. Glatt gezogen. Jeden Tag glatt gezogen.',g:{look:'Darauf habe ich gezeichnet. Bäuchlings. Mama hat gesagt, davon bekommt man einen Buckel.'}},
 {id:'lana_desk',name:'Schreibtisch',look:'Lanas Schreibtisch. Stifte in einer Blechdose, eine graue Mappe mit Durchschlägen. Daneben ein Skizzenbuch mit grünem Umschlag.',
   read:call('k5ReadMappe'),open:call('k5ReadMappe'),
   g:{look:'Meine Stifte. Und Mamas Mappe, auf meinem Tisch. Sie hat an meinem Tisch geschrieben.',sense:call('k5SenseMappe')}},
 {id:'sketchbook',name:'Skizzenbuch',r:sketchR,look:'Lanas letztes Skizzenbuch, grüner Umschlag, die Ecken rund. Auf dem Etikett: „1993“.',read:call('k5BSketch'),open:call('k5BSketch'),use:call('k5BSketch'),
   g:{look:'Mein Buch. Das letzte. Ich weiß, dass hinten etwas fehlt.',sense:call('k5BSketchG')}},
 {id:'drawings_l',name:'Zeichnungen',look:'Zeichnungen an der Wand: Straßenbahnen, eine nach der anderen. Immer die Drei. In jedem Fenster ein Gesicht. Keine hat Räder.',
   g:{look:'Räder sind langweilig. Die Leute sind wichtig. Das habe ich gesagt. Mit zehn.'}},
 {id:'posters',name:'Plakate',look:'Plakate: Plavi orkestar, Dino Merlin, ein Pferd. Mit Reißzwecken, an den Ecken ausgebleicht.',g:{look:'Das Pferd war Mamas Idee. Die anderen meine.'}},
 {id:'wardrobe_l',name:'Kleiderschrank',look:'Ein Kleiderschrank. Ich mache ihn nicht auf.',g:{look:'Darin ist mein Wintermantel. Den habe ich nicht angehabt, im Januar. Es war ja nicht weit.'}},
 {id:'lana_window',name:'Lanas Fenster',look:'Lanas Fenster. Nada hat es heute früh geöffnet und wieder geschlossen. Auf dem Fensterbrett ein Kaktus, der achtzehn Jahre überlebt hat, weil Kakteen das so machen.',g:{look:'Der Kaktus. Er ist älter als ich. Und jünger.'}},
 {id:'postcard',name:'Postkarte',look:'Eine Postkarte über dem Bett: Dubrovnik, 1989. Auf der Rückseite: „Lana, more je toplo. Tata.“ Das Meer ist warm. Papa.',g:{look:'Tata. Esad. Er hat geschrieben, als wäre das Meer ein Mensch.'}}
].concat(Object.keys(SNAME).map(function(id){ return {id:id,npc:id,name:SNAME[id],talk:function(A){ return M.k5StanTalk?M.k5StanTalk(A,id):A.m('…'); },
  look:function(A){ return M.k5StanLook?M.k5StanLook(A,id):A.m(SNAME[id]+'.'); },
  give:{ dose_lana:function(A){ return M.k5GiveTinStan?M.k5GiveTinStan(A,id):A.m('Nicht hier.'); }, seite_1993:function(A){ return M.k5GivePage?M.k5GivePage(A,id):A.m('Die Seite behalte ich.'); },
    liste:function(A){ return A.m('Die Liste gehört zu Frau Kolar. Nicht hierher.'); } },
  g:{look:function(A){ return M.k5StanLookG?M.k5StanLookG(A,id):A.g('…'); },sense:function(A){ return M.k5StanSenseG?M.k5StanSenseG(A,id):A.g('…'); }}}; }));
M.room('stanb5',{ name:'Nadas Wohnung', scape:'k2_stan', music:function(G){ var p=ph(G); return p==='k5_d2_n'?'vecer':(p==='k5_sat'?'k2_otkrice':(p==='k5_n1'?'k2_noc':'k2_mala')); },
  state:function(G){ return {lanaOpen:f(G,'k5.d1.lana')||(ph(G)!=='k5_d1')}; },
  load:function(A){ var r=M.ROOMS['stanb5']; if (r && r.state) Object.assign(A.S,r.state(A.G)); },
  actors:function(S,G){ return stanCast(G).map(function(k){ var p=SPOS[k], id=k.replace(/K$|B$/,''); var sitting=(k==='nada'||k==='jasna'||k==='zlata'||k==='ana');
    return {id:id,ch:SCH[k],x:p[0],y:p[1],f:p[2],name:SNAME[id],idle:sitting?'sit':null,talk:sitting?'sitTalk':null,speechY:sitting?36:(id==='mia'||id==='niko'?30:46)}; }); },
  hotspots:HS_SN,
  entries:{ stiegeb5:[40,122,'R'] },
  enter:async function(A,from){ if (M.k5BStanEnter) await M.k5BStanEnter(A,from); }
});
})(M);

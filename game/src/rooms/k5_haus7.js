/* ===== rooms/k5_haus7.js — Kapitel 5: Haus 7 in Alipašino Polje. Hof (neboder5), Eingangshalle (haustor5), Treppenhaus im
   siebten Stock (stiege5, neues Bild). Bilder aus Kapitel 2 über M.ART-Aliase.
   Kanon 11/2026: Haus 7 ist nur noch Mamas altes Zuhause (Dragica, Šehić, die alte Tür). Nada wohnt in Bistrik (rooms/k5_bistrik.js);
   Mala hat hier nie gewohnt. ===== */
(function(M){
'use strict';
function F(A,k){ return !!A.flag(k); }
function f(G,k){ return !!G.flags[k]; }
function ph(G){ return G.phase; }
function has(G,id){ return G.notes.indexOf(id)>=0; }
function gHere(A){ return A.G.malaOn && A.malaHere() && !A.isMala(); }
['neboder','haustor'].forEach(function(id){ if (M.ART[id] && !M.ART[id+'5']) M.ART[id+'5']=M.ART[id]; });
function jasnaFollows(G){ return ph(G)==='k5_pro' && has(G,'b5_hand') && !f(G,'k5.p.seventh'); }

// ================================================================ Hof
var HS_NB=[
 {id:'exit',name:'Zum Stadtplan',exit:{to:'map'},canExit:async function(A){ return M.k5NeboderExit?await M.k5NeboderExit(A):true; },
   look:'Die Straße, die Haltestelle, die Stadt.',g:{look:'Da geht es zur Drei. Hier bin ich nie eingestiegen.'}},
 {id:'kiosk_spot',name:'Kiosk',look:'Der Kiosk, an dem früher Alija verkauft hat. Jetzt verkauft ein Junge mit Kopfhörern Lose und Kaugummi.',
   talk:'„Fahrscheine?“ – „Nur beim Fahrer.“ Alija hätte drei Sätze dazu gesagt.',g:{look:'Ein Junge mit Kopfhörern. Er sieht durch mich hindurch auf sein Telefon.'}},
 {id:'tram_stop',name:'Haltestelle',look:'Die Haltestelle der Drei, dreihundert Meter weiter westlich als früher. Ein Häuschen aus Glas.',
   use:function(A){ return M.k5TramStop?M.k5TramStop(A):A.m('Heute nicht.'); },g:{look:'Die Drei. Von hier ist er gefahren, als Kind. Ich von woanders.'}},
 {id:'tram',name:'Gleise',r:[0,96,172,14],look:'Die Gleise der Drei. Zwischen den Schienen wächst im März schon Gras.',g:{look:'Hier fährt sie. Immer noch.'}},   // eigene Fläche: die Kunst aus Kapitel 2 kennt hier nur die Bahn, wenn sie da ist
 {id:'tower7',name:'Haus 7',look:function(A){ return A.m(jasnaFollows(A.G)?'Haus 7. Mama legt den Kopf in den Nacken und zählt. „Dritte von links.“ Unsere Loggia.':'Haus 7. Zwölf Stockwerke. Im siebten haben wir gewohnt.'); },
   g:{look:'Sein Haus. Zwölf Stockwerke. Fremde Fenster.'}},
 {id:'roofclock',name:'Uhr auf dem Dach',look:'Auf dem Dach des Hochhauses gegenüber die ausgebrannte Uhr, seit zwanzig Jahren ohne Zeiger. Keiner repariert sie, weil keiner sich einigen kann, welche Zeit sie zeigen soll.',
   g:{look:'Sie steht. Wie ich. Fast.'}},
 {id:'haustor_door',name:'Hauseingang',exit:{to:'haustor5'},look:'Der Hauseingang mit der Gegensprechanlage, auf der die Hälfte der Namen mit Kugelschreiber geschrieben ist.',
   g:{look:'Die Tür. Hier ist er jeden Tag rausgerannt.'}},
 {id:'balconies',name:'Loggien',look:'Die Loggien. In der dritten von links im siebten Stock hängt Wäsche, die nicht unsere ist.',g:{look:'Seine Loggia. Da hat er gestanden und auf die Drei gewartet. Ich weiß es nicht. Ich stelle es mir vor.'}},
 {id:'towers',name:'Hochhäuser',look:'Die anderen Hochhäuser, grau, mit Einschusslöchern, die jemand mit hellerem Putz zugespachtelt hat. Wie Pflaster.',g:{look:'Die Pflaster sieht man von weitem.'}},
 {id:'playground',name:'Spielplatz',look:'Der Spielplatz. Ein Klettergerüst, neu, mit Plastikrutsche. Das alte war aus Eisen und hat im Winter an den Händen geklebt.',g:{look:'Das alte war besser. Es hat geklebt.'}},
 {id:'sandpit',name:'Sandkasten',look:'Ein Sandkasten voller Schneematsch.',g:{look:'Schneematsch. Darin bauen Kinder im Sommer Städte.'}},
 {id:'hatch',name:'Kellerluke',look:'Eine Kellerluke, mit Draht zugebunden. Dahinter der Schutzraum.',g:{look:'Da unten haben sie gesessen, im Krieg. Ich in einem anderen Keller.'}},
 {id:'bench',name:'Bank',look:'Eine Bank. Zwei alte Männer haben sie mit Zeitungen belegt, damit keiner sie nimmt, bevor sie wiederkommen.',g:{look:'Die kommen wieder. Jeden Tag.'}},
 {id:'cars',name:'Autos',look:'Ein Golf und ein Yugo. Der Yugo hat ein Lenkradschloss. Das sagt viel über die Gegend und mehr über den Yugo.',g:{look:'Sein Papa hatte einen roten Zastava, sagt er. Ohne Namen darauf. Das einzige.'}},
 {id:'trees',name:'Pappeln',look:'Pappeln, kahl. Darin Krähen, die alles kommentieren.',g:{look:'Die Krähen reden über uns.'}},
 {id:'lamp',name:'Laterne',look:'Eine Laterne mit einem Aufkleber: „Volim te, Sarajevo“.',g:{look:'Sie auch.'}},
 {id:'jasna',npc:'jasna',name:'Mama',talk:function(A){ return M.k5TalkJasna?M.k5TalkJasna(A):A.m('Mama.'); },look:'Mama vor Haus 7. Sie hält den Koffergriff, obwohl der Koffer in Kovači steht. Sie hält nur den Griff ihrer Tasche, so fest.',
   g:{look:'Sie zählt die Loggien. Ich zähle mit.'}}
];
M.room('neboder5',{ name:'Alipašino Polje', scape:'k2_neboder', music:function(G){ return ph(G)==='k5_sat'?'k2_mala':'k2_istraga'; },
  state:function(G){ return {tramIn:false}; },
  load:function(A){ var r=M.ROOMS['neboder5']; if (r && r.state) Object.assign(A.S,r.state(A.G)); },
  actors:function(S,G){ var L=[]; if (jasnaFollows(G)) L.push({id:'jasna',ch:'jasnaC',x:304,y:122,f:'R',name:'Mama',idle:'waitF',speechY:46}); return L; },
  hotspots:HS_NB,
  entries:{ haustor5:[330,116,'F'], tramvaj5:[118,120,'R'] },
  enter:async function(A,from){ if (M.k5NeboderEnter) await M.k5NeboderEnter(A,from); }
});

// ================================================================ Eingangshalle
function hallCast(G){ var p=ph(G), L=[]; if (p==='k5_pro'||p==='k5_d1'||p==='k5_d2'){ L.push('dragica'); L.push('sehic'); } return L; }
var HS_HT=[
 {id:'exit',name:'Hinaus',exit:{to:'neboder5'},look:'Die Glastür zum Hof.',g:{look:'Draußen ist der Hof.'}},
 {id:'sehic_door',name:'Šehićs Tür',look:'Šehićs Wohnungstür, mit einem Messingschild: „ŠEHIĆ · Kućni savjet“. Hausrat. Er ist es seit 1979.',g:{look:'Hinter der Tür tickt eine Uhr. Laut.'}},
 {id:'mailboxes',name:'Briefkästen',look:'Briefkästen. Auf dem für den siebten Stock steht „—“. Auf dem für den neunten „BEGIĆ“, mit Klebeband.',read:'BEGIĆ, 9. Darunter, auf Klebeband: „Molim bez reklama“. Bitte keine Werbung.',
   g:{look:'Fremde Namen. Keiner davon ist meiner.'}},
 {id:'housebook',name:'Hausbuch',look:'Das Hausbuch hinter Glas, in Šehićs Handschrift. Er führt es seit 1979.',read:function(A){ return M.k5Housebook?M.k5Housebook(A):A.m('Namen.'); },
   g:{look:'Lauter Namen. Bei manchen steht ein Strich. Bei seinem Papa nicht.'}},
 {id:'notices',name:'Aushänge',look:'Aushänge: Stromabschaltung am Dienstag, Hausversammlung am Mittwoch, ein Kater entlaufen, „Mačak, sehr dick, hört auf nichts“. Hajras ist es nicht.',
   g:{look:'Ein Kater. Er kommt zurück. Kater kommen immer zurück.'}},
 {id:'elevator',name:'Aufzug',look:'Der Aufzug. Auf der Tür ein Zettel: „VAN FUNKCIJE“. Außer Betrieb. Derselbe Zettel wie vor achtzehn Jahren, nur weißer.',
   use:'Ich drücke trotzdem. Es passiert, was seit achtzehn Jahren passiert.',g:{look:'Seit dem Krieg nicht mehr. Wie bei uns in Bistrik der Klingelknopf.'}},
 {id:'stairs',name:'Treppe',exit:{to:'stiege5'},look:'Die Treppe. Grün gestrichen bis auf Schulterhöhe, darüber weiß. Sieben Stockwerke bis zu uns.',
   g:{look:'Sieben Stockwerke. Er ist sie gerannt. Ich bin nie hier gewesen.'}},
 {id:'chair',name:'Stuhl',look:'Dragicas Stuhl neben dem Eingang, mit einem Kissen. Von hier aus sieht sie alles, was kommt und geht.',g:{look:'Dragicas Stuhl. Von hier sieht sie alles. Mich nicht.'}},
 {id:'birdcage',name:'Vogelkäfig',look:'Ein Kanarienvogel im Käfig. Dragica sagt, er heißt Tito. Er singt nur, wenn der Aufzug geht. Also nie.',g:{look:'Er sieht mich. Vögel sehen mich. Er sagt nichts.'}},
 {id:'radiator',name:'Heizkörper',look:'Ein Heizkörper. Darauf trocknen Handschuhe, die keinem gehören.',g:{look:'Warm.'}},
 {id:'domar_door',name:'Hausmeistertür',look:'Die Tür des Hausmeisters. „Domar“. Seit Jahren ohne Domar.',g:{look:'Dahinter ist es staubig und ruhig.'}},
 {id:'shelter_door',name:'Schutzraum',look:'Die Stahltür zum Schutzraum. Zu.',g:{look:'Da waren alle aus dem Haus. Ich war in Bistrik, in einem anderen Keller.'}},
 {id:'bell_button',name:'Klingel',look:'Die Klingel des Schutzraums. Keiner klingelt mehr.',g:{look:'…'}},
 {id:'stroller',name:'Kinderwagen',look:'Ein Kinderwagen unter der Treppe. Im siebten Stock wohnt jetzt eine Familie mit Zwillingen, sagt Dragica.',g:{look:'Neue Kinder. Gut.'}},
 {id:'lightswitch',name:'Lichtschalter',look:'Ein Lichtschalter mit Zeitschaltung. Man hat genau zwei Stockwerke Zeit, dann ist es dunkel.',use:'Klick. Zwei Stockwerke Licht. Für neun reicht es nie.',g:{look:'Im Dunkeln bin ich schneller.'}},
 {id:'plant',name:'Pflanze',look:'Ein Gummibaum, dem man ansieht, dass ihn alle gießen und keiner zuständig ist.',g:{look:'Er hat zu viel Wasser. Er ist trotzdem froh.'}},
 {id:'dragica',npc:'dragica',name:'Dragica',talk:function(A){ return M.k5TalkDragica?M.k5TalkDragica(A):A.m('Dragica.'); },look:'Dragica auf ihrem Stuhl, die Strickjacke über den Schultern, das Kreuzworträtsel auf den Knien. Sie hat es seit 1984 nicht zu Ende gelöst.',
   g:{look:'Sie hat mich nie gesehen. Sie hat jeden gesehen.'}},
 {id:'sehic',npc:'sehic',name:'Herr Šehić',talk:function(A){ return M.k5TalkSehic?M.k5TalkSehic(A):A.m('Herr Šehić.'); },look:'Herr Šehić, Strickjacke, Krawatte, Brille mit Hornrand. Der Hausrat. Er trägt die Krawatte auch sonntags.',
   g:{look:'Er schreibt alles auf. Mich hat er nie aufgeschrieben. Ich habe hier nie gewohnt.'}},
 {id:'jasna',npc:'jasna',name:'Mama',talk:function(A){ return M.k5TalkJasna?M.k5TalkJasna(A):A.m('Mama.'); },look:'Mama in der Eingangshalle. Sie sieht auf das Hausbuch, als stünde dort ihr Urteil.',
   g:{look:'Sie war hier. Jeden Tag, bis zweiundneunzig.'}}
];
M.room('haustor5',{ name:'Haus 7', scape:'k2_haustor', music:'k2_istraga',
  state:function(G){ return {shelterOpen:false,strollerGone:false}; },
  load:function(A){ var r=M.ROOMS['haustor5']; if (r && r.state) Object.assign(A.S,r.state(A.G)); },
  actors:function(S,G){ var L=[], c=hallCast(G);
    if (c.indexOf('dragica')>=0){ var d=M.apos('haustor','dragica',[82,120,'R']); L.push({id:'dragica',ch:'dragica',x:d[0],y:d[1],f:d[2]||'R',name:'Dragica',idle:'sit',talk:'sitTalk',speechY:36}); }
    if (c.indexOf('sehic')>=0){ var s=M.apos('haustor','sehic',[264,113,'L']); L.push({id:'sehic',ch:'sehic',x:s[0],y:s[1],f:s[2]||'L',name:'Herr Šehić',speechY:46}); }
    if (jasnaFollows(G)) L.push({id:'jasna',ch:'jasnaC',x:122,y:118,f:'R',name:'Mama',idle:'waitF',speechY:46});
    return L; },
  hotspots:HS_HT,
  entries:{ neboder5:[24,130,'R'], stiege5:[180,107,'F'] },
  enter:async function(A,from){ if (M.k5HallEnter) await M.k5HallEnter(A,from); }
});

// ================================================================ Treppenhaus, siebter Stock
var HS_SG=[
 {id:'down',name:'Treppe hinunter',exit:{to:'haustor5'},canExit:async function(A){ return M.k5StairsDown?await M.k5StairsDown(A):true; },look:'Die Treppe hinunter. Sieben Stockwerke.',g:{look:'Sieben Stockwerke hinunter. Er war schnell, sagt Dragica.'}},
 {id:'up',name:'Treppe hinauf',exit:{to:'haustor5'},canExit:async function(A){ return M.k5StairsUp?await M.k5StairsUp(A):false; },look:'Die Treppe hinauf, zum achten und neunten Stock. Da wohnen Leute, die uns nicht kennen.',
   g:{look:'Hinauf. Fremde Türen.'}},
 {id:'door7',name:'Wohnungstür',look:'Unsere alte Tür. Gepolstert, mit braunem Kunstleder und Ziernägeln. Das Schild ist ab. Man sieht noch die zwei Löcher.',
   use:function(A){ return M.k5Door7?M.k5Door7(A):A.m('Zu.'); },open:function(A){ return M.k5Door7?M.k5Door7(A):A.m('Zu.'); },
   g:{look:'Seine Tür. Ich habe nie hier geklopft.',sense:function(A){ return M.k5Door7Sense?M.k5Door7Sense(A):A.g('Hier.'); }}},
 {id:'door7b',name:'Nachbartür',look:'Die Tür der Nachbarn. Ein Kranz aus Plastik und ein Schild: „Obitelj Begić“. Dahinter weinen Zwillinge, abwechselnd.',g:{look:'Neue Leute. Die Zwillinge sehen mich. Deshalb weinen sie nicht. Sie lachen. Dann weinen sie wieder.'}},
 {id:'lift',name:'Aufzugstür',look:'Die Aufzugstür im siebten Stock. „VAN FUNKCIJE“. Hier oben ist der Zettel noch der alte, gelb.',g:{look:'Seit dem Krieg nicht mehr.'}},
 {id:'window',name:'Treppenfenster',look:'Das Treppenhausfenster. Durch das Drahtglas sieht man den Hof, die Haltestelle, die Gleise der Drei.',g:{look:'Von hier sieht man die Drei kommen. Von Bistrik aus sieht man nur den Schornstein.'}},
 {id:'seven',name:'Stockwerknummer',look:'Eine große „7“ an der Wand, mit Schablone gemalt. Darunter hat ein Kind etwas eingeritzt. Ein Kind von heute.',g:{look:'Sieben.'}},
 {id:'bell',name:'Klingel',look:'Die Klingel neben unserer alten Tür. Sie geht nicht. Sie ging nie. Darum hat Papa abends geklopft, wenn er den Schlüssel nicht fand.',g:{look:'Eine Klingel, die nicht geht. Wie bei uns.'}},
 {id:'light',name:'Licht',look:'Eine Glühbirne an einem Draht. Sie brennt am Tag, weil sie nachts nicht brennt.',g:{look:'Licht.'}},
 {id:'mat',name:'Fußmatte',look:'Keine Fußmatte. Da, wo unsere lag, ist der Boden heller.',g:{look:'Da lag eine Fußmatte. Ein heller Fleck. Achtzehn Jahre Schritte.'}},
 {id:'jasna',npc:'jasna',name:'Mama',talk:function(A){ return M.k5TalkJasna?M.k5TalkJasna(A):A.m('Mama.'); },
   look:'Mama vor unserer alten Tür. Sie berührt sie mit der flachen Hand.',
   g:{look:'Seine Mama. Sie hat die Hand an der Tür, als wäre sie warm.'}},
 {id:'sehic',npc:'sehic',name:'Herr Šehić',talk:function(A){ return M.k5TalkSehic?M.k5TalkSehic(A):A.m('Herr Šehić.'); },look:'Herr Šehić mit einem Schlüsselbund, an dem jeder Schlüssel ein Schildchen hat.',
   g:{look:'Er hat alle Schlüssel. Auch die, für die es keine Türen mehr gibt.'}}
];
M.room('stiege5',{ name:'Treppenhaus, siebter Stock', scape:'k2_haustor', music:function(G){ return ph(G)==='k5_sat'?'k2_mala':'k2_istraga'; },
  state:function(G){ return {open7:false}; },
  load:function(A){ var r=M.ROOMS['stiege5']; if (r && r.state) Object.assign(A.S,r.state(A.G)); },
  actors:function(S,G){ var L=[], p=M.ART.stiege5&&M.ART.stiege5.actorPos||{};
    if (jasnaFollows(G)){ var j=p.jasna||[100,121,'R']; L.push({id:'jasna',ch:'jasnaC',x:j[0],y:j[1],f:j[2],name:'Mama',idle:'waitF',speechY:46}); }
    return L; },
  hotspots:HS_SG,
  enter:async function(A,from){ if (M.k5StairsEnter) await M.k5StairsEnter(A,from); }
});

})(M);

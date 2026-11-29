/* ===== 12_k5_items.js — Kapitel 5: Gegenstände (Icons max. 32×24). Aus Kapitel 4 kommen dzezva, mobitel, photo_full, pantoffeln, dose_voll.
   Kanon 11/2026: Hamdijas Liste nennt bei Nummer drei die zwei Flaschen DELIĆ und bei Nummer fünf die Frau mit dem Kinderwagen; neu sind
   die Seite aus Lanas Skizzenbuch (seite_1993) und Hajras zwei Taschen für den Weg zu Ružas Tor. Die Flaschen DELIĆ sind ein Dokument. ===== */
(function(M){
'use strict';
var P=M.P;
function paper(w,x,y,ww,hh,c,lines){ w.rect(x,y,ww,hh,c||P.s5); w.hl(x,x+ww-1,y,P.s6); w.vl(x+ww-1,y,y+hh-1,P.s3); for (var i=0;i<(lines||0);i++) w.hl(x+2,x+ww-4-((i*3)%5),y+3+i*2,P.s2); }
function canister(w,full){ w.rect(8,6,16,15,P.b2); w.rect(8,6,16,3,P.b3); w.vl(8,6,20,P.b3); w.vl(23,6,20,P.b0); w.hl(8,23,20,P.b0); w.rect(18,3,4,3,P.b1); w.hl(18,21,3,P.b3);
  w.rect(10,3,6,2,P.b1); w.hl(10,15,3,P.b2); w.hl(10,22,12,P.r3); w.hl(11,21,13,P.r2); w.px(9,12,P.r3);
  if (full){ w.hl(9,22,15,P.b4); w.px(12,16,P.b5); w.px(17,17,P.b5); } }
function bag(w,x,c){ w.rect(x,9,9,12,c[1]); w.hl(x,x+8,9,c[2]); w.vl(x,9,20,c[2]); w.vl(x+8,9,20,c[0]); w.hl(x,x+8,20,c[0]); w.line(x+2,9,x+3,5,P.k2); w.line(x+6,9,x+5,5,P.k2); w.hl(x+3,x+5,5,P.k2);
  w.px(x+3,13,c[2]); w.px(x+5,15,c[2]); }
M.defineItems({
  kanister:{name:'Blauer Kanister',icon:function(w){ canister(w,false); },
    look:'Ein blauer Plastikkanister, zwanzig Liter. Mit roter Farbe, schief: VUKOVIĆ. Papa hat das draufgeschrieben, damit ihn keiner mitnimmt. Als ob einer einen Kanister mitnimmt, auf dem ein Name steht.',
    mala:'Er riecht noch nach Keller. Und ganz innen nach Wasser.'},
  kanister_voll:{name:'Kanister mit Wasser',icon:function(w){ canister(w,true); },
    look:'Der blaue Kanister, voll mit Wasser vom Hahn an der Brauerei. Zwanzig Liter. So schwer wie damals. Ich bin größer geworden, er nicht.',
    mala:'…'},
  liste:{name:'Hamdijas Liste',icon:function(w){ paper(w,6,3,20,19,P.s4,6); w.hl(8,22,5,P.b1); w.px(22,18,P.r2); w.vl(6,3,21,P.s2); },
    look:'Ein Blatt aus einem Lieferbuch der Brauerei, oben gedruckt „OTPREMNICA“. Darunter in Bleistift sieben Zeilen, je ein Mensch und was er bei sich hatte. Es war neunzehn Jahre in einem Einmachglas.',
    read:function(A){ return A.doc(M.K5_DOCS.liste); }, mala:'Er hat gezählt, statt zu weinen. Er schämt sich dafür. Er muss nicht.'},
  seite_1993:{name:'Die Seite',icon:function(w){ paper(w,7,2,18,20,P.s5,0); w.hl(7,24,11,P.s3); w.vl(15,2,21,P.s4);   // zweimal gefaltet
      w.rect(11,6,3,4,P.b2); w.rect(17,6,3,4,P.b2); w.px(12,5,P.k2); w.px(18,5,P.k2); w.vl(14,12,17,P.k2); w.px(13,12,P.k2); w.px(15,12,P.k2); w.hl(9,20,19,P.m2); w.px(7,8,P.s3); w.px(7,14,P.s3); },
    look:'Eine Seite aus Lanas Skizzenbuch, zweimal gefaltet, weich vom Portemonnaie. Ein Junge von hinten, zwei Kanister. Darunter, klein: „Pivara, 19. 4. 93. Mali. Pazi na njega.“',
    read:function(A){ return A.memory({title:'Die Seite',tint:'memory',draw:M.mem&&M.mem.k5_seite,lines:['Ein Junge von hinten, in einer Schlange. Zwei Kanister, auf einem steht etwas in Rot.','Darunter, klein, in Bleistift: „Pivara, 19. 4. 93. Mali. Pazi na njega.“']}); },
    mala:'Das habe ich gezeichnet. Ich weiß nicht mehr, wann. Doch. Ich weiß es.'},
  taschen:{name:'Hajras Taschen',icon:function(w){ bag(w,5,[P.r1,P.r2,P.r3]); bag(w,17,[P.e1,P.e2,P.e3]); },
    look:'Zwei Einkaufstaschen, schwer. Pita, Brot, ein Glas Ajvar, Zucker. Für das Mittagessen unter Ružas Dach. Die Henkel schneiden in die Finger, wie damals die Kanistergriffe.',
    mala:'Zwei. Und die Hände voll.'},
  dose_lana:{name:'Malas Dose',icon:function(w){ w.rect(7,9,18,11,P.m3); w.hl(7,24,9,P.m4); w.rect(6,7,20,3,P.m4); w.hl(6,25,7,P.s6); w.hl(8,23,19,P.m1); w.px(20,8,P.m2); w.rect(11,12,9,4,P.y3); w.hl(12,18,13,P.y4); w.px(17,14,P.k1); },
    look:'Malas Blechdose, mit einer Delle im Deckel. Sie ist leicht. Darin zwei vergilbte Fahrscheine der Linie 3. Auf der Rückseite, mit Bleistift: „Za prvu trojku poslije rata. 12.11.93.“ Für die erste Drei nach dem Krieg.',
    read:function(A){ return A.doc(M.K5_DOCS.fahrscheine); },
    mala:'Einer für mich. Einer für dich.'}
});
M.K5_DOCS=M.K5_DOCS||{};
M.K5_DOCS.liste={style:'faded',title:'OTPREMNICA · Pivara · 19./20. 4. 1993',lines:['Ukopani uz zid, ispod lipe. – Begraben an der Mauer, unter der Linde.','1. Žena, oko 60, crveni šal. Ključ na koncu. – Frau, etwa 60, roter Schal. Schlüssel an einer Schnur.',
  '2. Muškarac, oko 30, plava kapa. Sat bez stakla. – Mann, etwa 30, blaue Mütze. Uhr ohne Glas.','3. Muškarac, oko 40, plava jakna, naočale. Šiber „Z. V.“ u džepu. U rukama dvije boce „DELIĆ“.','   – Mann, etwa 40, blaue Jacke, Brille. Rechenschieber „Z. V.“ in der Tasche. In den Händen zwei Flaschen „DELIĆ“.',
  '4. Starac, štap. Lula u džepu. – Alter Mann, Stock. Eine Pfeife in der Tasche.','5. Žena, oko 30. Kolica bez djeteta. Nema ništa u džepu. – Frau, etwa 30. Kinderwagen ohne Kind. Nichts in der Tasche.','6. Žena, oko 35, kecelja. Ključevi. – Frau, etwa 35, Schürze. Schlüssel.',
  '7. Muškarac, oko 50, sivi kaput. Naočale u futroli. – Mann, etwa 50, grauer Mantel. Eine Brille im Etui.','Popisao: H. S., punionica. – Aufgeschrieben: H. S., Abfüllung.']};
M.K5_DOCS.flaschen={style:'faded',title:'Asservat 2003/PB-3 · uz posmrtne ostatke · beim Toten',lines:['Dvije plastične boce, 1,5 l. Natpis crvenim flomasterom: „DELIĆ“.','– Zwei Plastikflaschen, eineinhalb Liter. Aufschrift in rotem Filzstift: „DELIĆ“.','Napomena: ne odgovara identitetu. Sačuvano. – Vermerk: passt nicht zur Identität. Aufbewahrt.']};
M.K5_DOCS.brief={style:'faded',title:'Služba traženja · Durchschlag, Januar 2011',lines:['DELIĆ, LANA','rođena 3. 3. 1976. u Sarajevu','zadnji put viđena: Split, decembar 1993.','– geboren am 3. 3. 1976 in Sarajevo. Zuletzt gesehen: Split, Dezember 1993.','Tražim svoju kćer. – Ich suche meine Tochter.','Nada Delić, Bistrik']};
M.K5_DOCS.fahrscheine={style:'faded',title:'GRAS · Tramvaj · Linija 3',lines:['Zwei Fahrscheine der Linie 3, vergilbt.','Rückseite, Bleistift, eine Kinderschrift:','„Za prvu trojku poslije rata. 12.11.93.“','– Für die erste Drei nach dem Krieg.']};
})(M);

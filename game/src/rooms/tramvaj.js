/* ===== rooms/tramvaj.js — in der Straßenbahn: die Eins im Prolog, die letzte Drei im Finale ===== */
(function(M){
'use strict';
var P=M.P;
function night(G){ return G.phase==='k2_fin_n'; }
// ---------------------------------------------------------------- Prolog: Entwerten, die Fahrt in die Baščaršija
async function validate(A,item){ if (night(A.G)) return validateNight(A,item);
  if (item==='tramkarta_v') return A.m('Schon entwertet. Noch einmal und er ist ein Sieb.');
  await A.reach(); A.sfx('punch'); A.take('tramkarta'); A.give('tramkarta_v'); A.setFlag('k2.p1.validated');
  await A.m('Klack. Ein Muster aus Löchern und eine Uhrzeit: 16:52.'); if (A.first('valMem')){ await A.wait(500); await A.m('Das Geräusch kenne ich. Meine Hand kennt es. Ich wusste nicht, dass Hände sich erinnern.'); }
  await ride(A); }
async function ride(A){ if (A.flag('k2.p1.rode')) return; A.setFlag('k2.p1.rode'); var S=A.S;
  await A.wait(700); A.set('view','museum'); A.sfx('tramBell'); await A.narrate('Marijin Dvor. Ein großes gelbes Hotel, zwei gläserne Türme, ein Museum, vor dem eine riesige Konservendose aus Stein steht.');
  await A.m('Die Dose. Die stand damals nicht da. Damals standen wir Schlange für die echten.'); await A.wait(500);
  A.set('view','cathedral'); await A.narrate('Die Kathedrale. Die Glocken schlagen fünf. Ich zähle mit, ohne es zu wollen.'); A.sfx('bellsFar'); await A.wait(800);
  A.set('view','river'); await A.narrate('Die Miljacka. Eine Brücke, dann ein gestreiftes Haus unter einem Gerüst.'); await A.m('Die Vijećnica. Sie bauen sie immer noch wieder auf.'); await A.wait(600);
  A.set('view','bascarsija'); A.set('moving',false); A.sfx('tramBrake'); await A.wait(600); await A.voice('„Baščaršija. Zadnja stanica.“ Endstation.',P.s4); A.sfx('tramDoor');
  A.save(); }
async function inspector(A){ var K=A.npc('kontrolor'); if (!K.actor){ var dp=M.stand('tramvaj','door')||[270,124,'R']; K=A.spawn({id:'kontrolor',ch:'kontrolor',x:dp[0]-20,y:dp[1],f:'L',name:'Kontrolleur'}); }
  await K.say('Karta, molim.'); await A.m('Hier.'); await K.say('Nicht entwertet.'); await A.wait(400); await K.say('Erstes Mal in Sarajevo?');
  var c=await A.choose([{t:'Nein. Aber das erste Mal seit siebzehn Jahren.',id:'long'},{t:'Ja.',id:'yes'},{t:'Ich wollte gerade.',id:'about'}],{title:'Kontrolleur'});
  if (c==='long'){ await K.say('Siebzehn Jahre.'); await A.wait(600); await K.say('Dann entwerten Sie mal. Willkommen zu Hause.'); }
  else if (c==='yes'){ await K.say('Das sagen alle. Entwerten, bitte. Orange, da an der Stange.'); }
  else { await K.say('Das sagen auch alle. Entwerten.'); }
  A.setFlag('k2.p1.warned'); var vs=M.stand('tramvaj','validator'); if (vs) await A.walk(vs[0],vs[1]); await A.face(vs&&vs[2]||'B'); await validate(A,'tramkarta');
  if (K.actor){ K.actor.fadeOut=A.gt; await A.wait(400); A.despawn('kontrolor'); } }
async function door(A){ if (night(A.G)) return doorNight(A);
  if (!A.flag('k2.p1.validated')){ if (A.flag('k2.p1.warned')) return A.m('Erst entwerten.'); return inspector(A); }
  if (A.S.moving){ await A.m('Wir fahren noch.'); return; }
  A.sfx('tramDoor'); await A.goto('carsija',{noEnter:false}); }
// ---------------------------------------------------------------- Finale: die letzte Drei (Kanon 11/2026: Malas Wunsch, einmal die Drei zu fahren; ihre Fahrscheine bleiben ungelocht)
async function validateNight(A,item){
  if (item==='karta_m') return A.m('Monatskarten entwertet man nicht. Man zeigt sie dem Fahrer. So war es immer.');
  if (item==='tramkarta_v') return A.m('Den von Samstag brauche ich nicht. Heute fahre ich mit der alten Karte.');
  return A.m('Ich brauche nichts zu entwerten. Ich muss nur jemandem etwas zeigen.'); }
async function showKarta(A){ if (A.flag('k2.f2.rideStart')) return A.voice('„Setz dich, Übersetzer. Wir fahren.“',P.s4); if (!A.has('karta_m')) return A.m('Ich habe nichts, was ich zeigen könnte.');
  await A.reach(); await A.m('Meine Karte. Von zweiundneunzig.'); await A.wait(500); await A.voice('Damir, durch das Fensterchen: „Zeig her.“',P.s4); await A.wait(900);
  await A.voice('„Đačka mjesečna, linija tri, devedeset druga. Vuković Marko, osmi razred.“ Er lacht durch die Nase. „Achte Klasse. Wie ich in der dritten.“',P.s4); await A.wait(700); await A.m('Sie ist neunzehn Jahre abgelaufen.');
  await A.voice('„Heute gilt alles. Setz dich. Du siehst aus, als wärst du zu zweit.“',P.s4); A.setFlag('k2.f2.shown'); await A.wait(500); await rideNight(A); }
async function rideNight(A){ if (A.flag('k2.f2.rideStart')) return; A.setFlag('k2.f2.rideStart'); A.G.flags['mala.lock']=true; var S=A.S;
  var st=M.stand('tramvaj','seat')||[150,124,'B']; await A.walk(st[0],st[1]); await A.face('R'); A.idleM('sit'); var mp=M.apos('tramvaj','mala',[st[0]-16,st[1]-2,'R']); A.placeG(mp[0],mp[1],'R'); A.idleG('sit');
  A.sfx('tramBell'); A.set('moving',true); A.set('view','towers'); A.music('k2_finale'); await A.voice('Damir, aus der Kabine: „Letzte Drei für heute. Ich fahre die ganze Strecke. Die alte.“',P.s4);
  await A.wait(900); await A.g('Die ganze Strecke.'); await A.m('Vierzig Minuten.'); await A.g('Im Krieg hat sie vier Jahre gebraucht.');
  A.set('view','unitic'); await A.wait(800); await A.narrate('Die zwei Glastürme. Damals waren sie schwarz und hatten keine Fenster mehr.');
  await A.g('Die Türme habe ich gezählt. Jedes Mal, wenn ich vorbeimusste. Damit sie stehen bleiben.'); await A.m('Sie stehen noch.'); await A.g('Siehst du.'); await A.wait(600);
  A.set('view','yellow'); await A.wait(600); await A.narrate('Das gelbe Hotel. Davor, im Schnee, eine Haltestelle, an der niemand aussteigt.');
  A.set('view','museum'); await A.wait(700); await A.g('Die Dose.'); await A.m('Das Denkmal. Für die Hilfslieferungen. Für die Dosen, die wir gegessen haben.'); await A.g('Meine ist kleiner.'); await A.m('…'); await A.wait(500); await A.m('Und es ist kein Fleisch drin.'); await A.g('Zwei Fahrscheine. Das ist mehr wert.'); await A.wait(700);
  A.set('view','cathedral'); A.sfx('bellsFar'); await A.wait(400); await A.g('…'); await A.m('Sie läuten nicht für uns.'); await A.g('Ich weiß. Ich habe es nur nie geglaubt.'); await A.wait(800);
  // Malas Geständnis am Höhepunkt (Prüfbericht: mit Pausen davor und danach). Es ist ihre Schuld; Marko hört zu.
  await A.wait(1500); A.set('moving',false); A.sfx('tramBrake'); await A.narrate('Die Bahn hält an einer Haltestelle, an der niemand wartet. Die Türen gehen auf. Schnee weht herein. Die Türen gehen wieder zu.'); A.sfx('tramDoor'); await A.wait(1800); A.set('moving',true);
  await A.g('Marko.'); await A.m('Ja?'); await A.wait(900); await A.g('Ich will dir etwas sagen. Nicht, weil du es wissen musst. Weil ich es einmal laut sagen will.'); await A.wait(1100);
  await A.g('In der Nacht, als der Bus fuhr, habe ich an der Tür gestanden und wollte nicht einsteigen. Ich hatte jemandem etwas versprochen. Einem, der nicht mehr fragen kann.'); await A.wait(900);
  await A.g('Sie haben mich hineingesetzt. Und ich bin sitzen geblieben. Elf Kontrollen lang. Weil es warm war. Weil ich Angst hatte.'); await A.wait(1000);
  await A.g('Ich habe ein Versprechen in dieser Stadt gelassen wie einen Koffer am Bahnsteig. Und bin gefahren.'); await A.wait(1400);
  // keine falsche Antwort: Marko hört zu, mit seinen Worten oder ohne
  var c=await A.choose([{t:'(Nichts sagen. Zuhören.)',id:'listen',silent:true},{t:'Du warst siebzehn.',id:'young'},{t:'Vielleicht kannst du es noch halten.',id:'keep'}],{title:'Mala'});
  A.G.flags['k2.f2.listen']=c;
  if (c==='listen'){ await A.wait(1600); await A.g('Danke.'); await A.wait(600); await A.g('Dass du nichts besser weißt.'); }
  else if (c==='young'){ await A.g('Das sagen alle.'); await A.wait(700); await A.g('Siebzehn ist alt genug, um zu wissen, was man versprochen hat.'); }
  else { await A.g('Einem, der nicht mehr fragen kann?'); await A.m('Du kannst auch nicht mehr fragen. Und ich höre dich trotzdem.'); await A.wait(1200); await A.g('…'); }
  await A.wait(1400); await A.narrate('Eine Weile sagt keiner etwas. Der Schnee schlägt gegen die Scheiben, und Damir pfeift in seiner Kabine ein Lied, das es nicht mehr gibt.'); await A.wait(1800);
  if (A.flag('k2.i.father')){ await A.m('Ich habe auch jemanden in dieser Stadt gelassen.'); await A.g('Deinen Vater.'); await A.m('Er ist Wasser holen gegangen und nicht zurückgekommen. Und ich habe nie gefragt, wo er liegt.'); await A.g('Du warst fünfzehn.'); await A.m('Das sagen alle.'); await A.wait(800); await A.g('Siehst du.'); await A.wait(900); }
  await A.g('Zwei, die etwas zurückgelassen haben. In derselben Drei.'); await A.m('Und keiner von beiden mit einem gültigen Fahrschein.'); await A.g('Doch. Heute gilt alles.');
  A.set('view','river'); await A.wait(900); await A.narrate('Die Miljacka, schwarz unter dem Schnee. Die Brücke, das Gerüst, ein Licht im Container der Nachtwache.');
  A.set('view','bascarsija'); A.set('moving',false); A.sfx('tramBrake'); await A.wait(600); await A.voice('„Baščaršija. Zadnja stanica.“',P.s4); A.sfx('tramDoor');
  A.idleM(null); A.idleG(null); A.G.flags['mala.lock']=false; A.setFlag('k2.f2.rideEnd'); A.save();
  await A.g('Komm. Ein Stück noch. Bis zur Bank.'); }
async function doorNight(A){ var S=A.S; if (!A.flag('k2.f2.rideStart')){ await A.g(A.cycle('dnN',['Nicht aussteigen. Wir sind noch nicht losgefahren.','Zeig dem Fahrer deine Karte. Dann fährt er.'])); return; }
  if (S.moving) return A.m('Wir fahren noch.'); A.sfx('tramDoor'); await A.goto('carsija',{noEnter:false}); }
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'door',name:'Tür',exit:function(S,G){ return {to:'carsija'}; },canExit:async function(A){ await door(A); return false; },
   look:function(A){ return A.m(A.S.moving?'Die Falttür. Draußen zieht die Stadt vorbei.':'Die Tür ist offen. Kalte Luft, Tauben, die Endstation.'); }},
 {id:'validator',name:'Entwerter',look:function(A){ return A.m(night(A.G)?'Der orange Entwerter. Er hat in achtzehn Jahren eine neue Farbe bekommen und sonst nichts.':'Ein orangefarbener Kasten mit einem Schlitz. „Poništi kartu.“ Entwerte die Karte.'); },
   use:function(A){ return A.m(night(A.G)?'Heute entwerte ich nichts. Heute zeige ich dem Fahrer meine alte Karte.':'Ich brauche einen Fahrschein, den ich hineinstecken kann.'); },
   with:{ tramkarta:function(A){ return validate(A,'tramkarta'); }, tramkarta_v:function(A){ return validate(A,'tramkarta_v'); }, karta_m:function(A){ return validateNight(A,'karta_m'); } },
   g:{look:function(A){ return A.g(night(A.G)?'Er macht dasselbe Geräusch wie früher. Ich habe es mir nicht eingebildet.':'Ich kann ihn nicht benutzen. Ich kann gar nichts benutzen.'); }}},
 {id:'seat',name:'Sitzbank',look:function(A){ return A.m(night(A.G)?'Die Bank am Fenster. Ich nehme das Fenster, sie den Gang. Sie sagt, sonst falle ich heraus.':'Rotbraunes Kunstleder, an den Kanten aufgeplatzt. Jemand hat einen Fußballverein hineingeritzt.'); },
   use:async function(A){ if (night(A.G) && !A.flag('k2.f2.rideStart')) return A.m('Erst dem Fahrer die Karte zeigen.'); return A.m('Ich bleibe stehen. Im Stehen sieht man mehr.'); },
   g:{look:'Am Fenster sitzt man, wenn man Angst hat, etwas zu verpassen.',sense:async function(A){ if (night(A.G)) return A.g('Viele Samstage. Großmütter mit Taschen voller Lauch, Kinder, die die Stirn an die Scheibe drücken.'); await A.g('Hier hat jemand gesessen, der Angst hatte, herauszufallen. Und jemand daneben.'); }}},
 {id:'window',name:'Fenster',look:async function(A){ var v=A.S.view||'city', T={city:'Fassaden, Laternen, nasse Autos. Eine Stadt, die ich kenne und nicht wiedererkenne.',towers:'Die Hochhäuser von Alipašino, im Schnee. In manchen Fenstern brennt noch Licht.',unitic:'Die zwei Glastürme, hell erleuchtet.',yellow:'Das gelbe Hotel, würfelförmig, wie ein Kind es zeichnen würde.',museum:'Das Museum und das Denkmal: eine Konservendose aus Stein, so groß wie ein Kiosk.',cathedral:'Die Kathedrale. Zwei Türme im Nebel.',river:'Die Miljacka. Eine Brücke, ein gestreiftes Haus unter einem Gerüst.',bascarsija:'Die Baščaršija. Tauben, Holzläden, die Kuppel des Sebilj.'};
     await A.m(T[v]||T.city); if (v==='museum' && A.first('winDose') && !night(A.G)) await A.m('Wir haben die Dosen „ICAR“ genannt, nach dem Aufdruck. Niemand wusste, was drin war. Niemand wollte es wissen.'); },
   g:{look:'Da draußen ist alles, was war. Und die Scheibe dazwischen.'}},
 {id:'route',name:'Linienplan',look:function(A){ return A.m(A.S.line==='3'?'„3 ILIDŽA – BAŠČARŠIJA“. Die ganze Stadt auf einem Streifen Plastik.':'„1 ŽELJEZNIČKA STANICA – BAŠČARŠIJA“. Die kürzeste Linie. Die Eins hatte es nie eilig.'); },read:function(A){ return A.m(A.S.line==='3'?'Ilidža, Stup, Alipašino Polje, Socijalno, Pofalići, Marijin Dvor, Skenderija, Baščaršija. Ich kann sie noch auswendig.':'Željeznička stanica, Marijin Dvor, Skenderija, Latinska ćuprija, Baščaršija.'); },
   g:{look:function(A){ return A.g(A.S.line==='3'?'Alipašino Polje. Da war der Kiosk.':'Das ist nicht meine Linie.'); }}},
 {id:'cab',name:'Fahrerkabine',look:function(A){ return A.m(night(A.G)?'In der Kabine Damir, die Mütze im Nacken. Er sieht im Spiegel nach hinten, als wüsste er, dass wir zu zweit sind.':'Hinter Glas der Fahrer. Er fährt mit einer Hand und isst mit der anderen.'); },
   talk:async function(A){ if (night(A.G)){ if (!A.flag('k2.f2.rideStart')) return showKarta(A); await A.voice('„Keine Angst, Übersetzer. Ich fahre langsam. Heute fahre ich langsam.“',P.s4); return; } await A.voice('„Ne razgovarati s vozačem.“ Nicht mit dem Fahrer reden. Er zeigt auf das Schild.',P.s4); },
   give:{ karta_m:function(A){ return night(A.G)?showKarta(A):A.voice('„Was soll ich damit? Die ist von zweiundneunzig.“',P.s4); } },
   with:{ karta_m:function(A){ return night(A.G)?showKarta(A):A.voice('„Was soll ich damit? Die ist von zweiundneunzig.“',P.s4); } },
   g:{look:'Die Fahrer winken nicht. Nur wenn sie dich kennen.'}},
 {id:'joint',name:'Gelenk',look:'Das Gelenk zwischen den Wagen, ein Faltenbalg und ein Drehteller im Boden. Als Kind habe ich mich immer daraufgestellt, wenn es um die Kurve ging.',use:async function(A){ await A.m('Ich stelle mich darauf. Der Boden dreht sich unter mir weg. Das Gefühl ist dasselbe wie mit zehn.'); },
   g:{look:'Da stellen sich alle Jungen drauf. Alle. Immer.'}},
 {id:'ad',name:'Werbung',look:'Werbung für einen Handyvertrag und ein Plakat: „Ne zaboravi – Sjeti se.“ Vergiss nicht. Erinnere dich. Es geht um Blutspenden.',g:{look:'„Erinnere dich.“ Als wäre das so leicht.'}},
 {id:'lamp',name:'Neonlicht',look:'Neonröhren unter der Decke, eine flackert. Sie flackert schon seit dem Bahnhof.',g:{look:'Licht, das nicht warm macht.'}},
 {id:'babica',npc:'babica',name:'Alte Frau',hgt:34,vis:function(S,G){ return !night(G); },look:'Eine alte Frau mit Kopftuch und einer Stofftasche voller Lauch. Sie sitzt, als wäre die Bank ihr Wohnzimmer.',
   talk:async function(A){ var B=A.npc('babica'); if (A.first('babT')){ await B.say('Kalt heute, sine. Der Nebel kommt bis in die Knochen.'); await A.m('In Split regnet es.'); await B.say('Split.'); await A.wait(600); await B.say('Mein Sohn ist in Split. Seit vierundneunzig. Er ruft jeden Sonntag an.'); await A.m('Jeden Sonntag. Das ist gut.'); await B.say('Ja. Das ist gut.'); return; }
     await B.say(A.cycle('babC',['Steigen Sie in der Baščaršija aus? Alle steigen in der Baščaršija aus.','Lauch ist teuer geworden. Alles ist teuer geworden. Nur die Straßenbahn nicht.'])); },
   g:{look:'Sie hat einen Sohn, der anruft. Das sieht man.'}},
 {id:'student',npc:'student',name:'Student',hgt:46,vis:function(S,G){ return !night(G); },look:'Ein Student mit Kopfhörern, aus denen etwas sehr Lautes sehr leise kommt.',
   talk:async function(A){ var St=A.npc('student'); await St.say(A.cycle('stT',['Was? Sorry. Was?','Nein, die fährt bis zur Baščaršija. Endstation.','Splićanin? Hajduk? Hmm. Željo.'])); },
   g:{look:'Er hört Musik von damals. Er weiß es nicht.'}}
];
M.room('tramvaj',{ name:'Straßenbahn', noMap:'Nicht während der Fahrt.', scape:'k2_tram', noSave:false,
  music:function(G){ return night(G)?'k2_finale':'k2_sarajevo'; },
  state:function(G){ return {line:'1',moving:true,view:'city'}; },
  actors:function(S,G){ var L=[]; if (!night(G)){ var b=M.apos('tramvaj','babica',[90,120,'R']); L.push({id:'babica',ch:'babica',x:b[0],y:b[1],f:b[2]||'R',name:'Alte Frau',idle:'sit',speechY:38});
      var s=M.apos('tramvaj','student',[214,124,'F']); L.push({id:'student',ch:'student',x:s[0],y:s[1],f:s[2]||'F',name:'Student',idle:'hold',speechY:46}); } return L; },
  hotspots:HS,
  enter:async function(A,from){ var S=A.S;
    if (night(A.G)){ S.line='3'; if (!A.flag('k2.f2.rideStart')){ S.moving=false; S.view='towers'; A.rebuild(); if (A.first('k2trN')){ await A.m('Die Drei. Leer, warm, gelbes Licht. Draußen schneit es auf die Gleise.'); await A.g('Hast du deine Karte?'); await A.m('Von zweiundneunzig. Und du?'); await A.wait(700); await A.g('Ich fahre schwarz.');
        if (A.flag('k2.f2.alija')){ await A.wait(700); A.sfx('gate'); await A.narrate('Durch das hintere Fenster sehe ich Alija an der Haltestelle. Er zieht einen Rollladen herunter, den es nicht mehr gibt, und hebt die Hand. Dann ist die Haltestelle leer.'); } } }
      return; }
    if (A.first('k2trP')){ S.line='1'; S.moving=true; S.view='city'; A.rebuild(); A.sfx('tramBell'); await A.m('Die Eins ruckelt los. Sie quietscht in der ersten Kurve wie früher.'); await A.m('Niemand sieht auf, außer mir.'); } }
});
})(M);

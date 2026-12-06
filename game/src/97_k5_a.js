/* ===== 97_k5_a.js — Kapitel 5, Szenen I: Ankunft (Busbahnhof, Taxi, Hajra), Vratnik (Tor, Garten, Kanister), Haus 7 (Hof, Halle,
   siebter Stock: Mamas alter Ort, Dragicas Dose), Frau Kolars Anruf, die Nacht in der Pension („Acht Wochen“, der Atem).
   Kanon 11/2026 (design/K5_ENTHUELLUNG.md): Haus 7 ist nur noch Mamas altes Zuhause. Nada wohnt in Bistrik (97_k5_d.js).
   Hajra und Dragica helfen am Freitag, Senada ihren Namen zurückzugeben (Kinderwagen, „Amra“). ===== */
(function(M){
'use strict';
function F(A,k){ return !!A.flag(k); }
function ph(A){ return A.G.phase; }
function has(A,id){ return A.G.notes.indexOf(id)>=0; }
function inv(A,id){ return A.G.inv.indexOf(id)>=0; }
function gHere(A){ return A.G.malaOn && A.malaHere() && !A.isMala(); }
function gIn(A){ return A.G.malaOn && A.malaHere(); }
function C(){ return M.k5Carry||{}; }
async function dayCheck(A){ if (M.k5DayCheck) await M.k5DayCheck(A); }

// ================================================================ Busbahnhof
M.k5Arrive=async function(A){ var J=A.npc('jasna');
  A.placeM(100,122,'R'); await A.wait(400);
  await A.m('Sarajevo. Sechs Uhr vierzig. Tauwetter. Am Rand der Bahnsteige liegt der Februar in grauen Haufen.');
  A.malaJoin({x:138,y:119,f:'L'}); await A.wait(900);
  await A.m('Unter der Anzeigetafel steht Mala, den grauen Schal um den Hals. Als hätte sie die ganzen acht Wochen dort gestanden.');
  await A.g('Du siehst ausgeschlafen aus.');
  await A.m('Acht …'); await J.say('Was?'); await A.wait(300); await A.m('Acht Grad.');
  await A.wait(400); await A.g('Acht Grad. Sehr gut.');
  await A.wait(300); await J.say('Kälter, als ich dachte. Und kleiner.');
  await A.wait(300); await J.say('Der Bahnhof war früher woanders. Oder ich war woanders.');
  A.setFlag('k5.p.platform'); };
M.k5Kiosk=async function(A){ var K=A.npc('kioskm');
  if (F(A,'k5.p.ticket')) return A.m(A.cycle('k5kiosk2',['Ich habe schon einen Fahrschein. Für die Drei. Er steckt in meiner Jacke.','Ein Fahrschein reicht. Ich fahre ja nur einmal.']));
  await A.m('Einen Fahrschein für die Straßenbahn, bitte.'); await K.say('Jedna karta. Osamdeset feninga.'); await A.m('„Eine Fahrkarte. Achtzig Pfennig.“ Sie sagen hier immer noch Pfennig. Feninga.');
  A.sfx('coin'); A.setFlag('k5.p.ticket'); await A.m('Für die Drei. Wann ich ihn brauche, weiß ich nicht.');
  if (gHere(A)){ await A.wait(300); await A.g('Ich habe zwei. Seit achtzehn Jahren.'); await A.m('Für wen ist der zweite?'); await A.g('Später.'); } };
// Gespräch mit dem Taxifahrer (sichtbar, mit Porträt); „Sind Sie frei?“ führt zur Fahrt
M.k5TalkTaxi=async function(A){ var G=A.G, T=A.npc('taxist');
  if (G.phase!=='k5_pro' || F(A,'k5.p.taxi')) return M.k5Taxi(A);
  if (A.first('k5txHi')){ await T.say('Dobro jutro. Minhen?'); await A.m('„Guten Morgen. München?“ Er sieht auf die Koffer, nicht auf mich.'); await A.m('München.'); }
  await A.menuLoop(function(){ return [
    {t:'Sind Sie frei?',topic:'Die Fahrt',go:async function(A){ await M.k5Taxi(A); return 'bye'; }},
    {t:'Was kostet es nach Kovači?',topic:'Der Preis',once:'k5tx1',go:async function(A){ await T.say('Kovači? Deset maraka. Vratnik petnaest, gore je.'); await A.m('„Zehn Mark. Vratnik fünfzehn, das ist oben.“ Er sagt Mark. Wie Mama.'); }},
    {t:'Ist das Ihr Wagen?',topic:'Der Wagen',once:'k5tx2',go:async function(A){ await T.say('Moj. Dvadeset godina. Prije rata je bio bijel, poslije isto.'); await A.m('„Meiner. Zwanzig Jahre. Vor dem Krieg war er weiß, danach auch.“'); await A.wait(300); await A.m('Das ist bei uns nicht anders.'); }},
    {t:'Rauchen Sie immer so früh?',topic:'Taxifahrer',once:'k5tx3',go:async function(A){ await T.anim('smoke'); await T.say('Od pet. Prvi autobus je u pola šest.'); await A.m('„Seit fünf. Der erste Bus kommt um halb sechs.“');
        if (gHere(A)){ await A.wait(400); await A.g('Er wartet auch. Nicht auf jemanden. Auf irgendwen.'); } }},
    {t:'Gleich. Ich hole noch Mama.',bye:true,go:async function(A){ await T.say(A.cycle('k5txBye',['Polako. Nikud ne žurim.','Tu sam.'])); await A.m(A.cycle('k5txBye2',['„Langsam. Ich hab’s nicht eilig.“','„Ich bin da.“'])); }}
  ]; }); };
// Einsteigen und Abfahrt: der Fahrer lädt die Koffer ein und steigt ein, Mama hinten, Marko auch; dann fährt das Taxi die Straße hinauf (Kunst: S.taxiGo)
async function k5TaxiBoard(A,T,J){ var X0=396, BY=118, me=A.npc('marko');
  await A.narrate('Der Fahrer lädt die Koffer ein, ohne zu fragen.');
  if (T.actor){ await T.walk(X0+44,BY); await A.wait(350); A.sfx('box'); await A.wait(500); await T.walk(X0+12,BY); await T.face('B'); await A.wait(250); A.sfx('door'); T.hide(); }
  if (J.actor){ await J.walk(X0+30,BY+1); await J.face('B'); await A.wait(300); A.sfx('door'); J.hide(); }
  await A.walk(X0+38,BY+2); await A.face('B'); await A.wait(300); A.sfx('door'); if (me.actor) me.hide(); var G0=A.npc('mala'); if (A.G.malaOn && G0.actor && A.malaHere()) G0.hide(); await A.wait(400);   // Mala sitzt dazwischen
  A.set('taxiGone',true); A.S.taxiGo=A.gt; A.sfx('taxi'); await A.wait(3400); }
M.k5Taxi=async function(A){ var G=A.G;
  if (G.phase!=='k5_pro') return A.m(A.cycle('k5taxiL',['Ich habe den Stadtplan. Und zwei Füße.','Kein Taxi. Die Stadt ist kleiner, als ich sie in Erinnerung habe.']));
  if (F(A,'k5.p.taxi')) return A.m('Das Taxi ist weg.');
  var T=A.npc('taxist'), J=A.npc('jasna');
  if (T.actor){ await T.faceMe(); await A.wait(200); }
  await A.narrate('Ein weißes Taxi mit gelbem Schild. Der Fahrer tritt die Zigarette aus.');
  await T.say('Gdje ćemo?'); await A.m('„Wohin?“');
  await A.narrate('Mama öffnet den Mund. Sie schließt ihn wieder. Sie sieht auf ihre Handschuhe.');
  var c=await A.choose([{t:'Kovači.',id:'k'},{t:'Vratnik.',id:'v'}],{title:'Wohin?'});
  A.setFlag('k5.p.taxi',c);
  await T.say(c==='k'?'Kovači. Može.':'Vratnik? Gore? Može.'); await A.m(c==='k'?'„Kovači. Geht.“':'„Vratnik? Da hinauf? Geht.“');
  if (c==='v'){ await A.m('Ich rufe Hajra an. Sie hat den Schlüssel.'); await A.phoneVoice('Vratnik? Odmah. Ne diraj ništa!','hajra'); await A.m('„Sofort. Fass nichts an!“'); }
  await k5TaxiBoard(A,T,J);
  await A.narrate(c==='k'?'Das Taxi fährt am Fluss entlang. Mama sieht hinaus. Vor der Vijećnica macht sie die Augen zu und erst an der Baščaršija wieder auf.'
    :'Das Taxi quält sich die Gassen hinauf, durch Schmelzwasser. Mama hält sich am Griff über der Tür fest, die ganze Zeit.');
  if (gHere(A) || A.G.malaOn) await A.g(c==='k'?'Ich sitze zwischen euch. Keiner merkt es. Mama hat die Hand auf meinem Platz liegen. Ohne es zu wissen.':'Hinauf. Ich kenne die Kurven. Ich weiß nicht, woher.');
  if (c==='k'){ await A.goto('pansion5',{x:160,y:112,f:'R',noEnter:true}); await M.k5HajraGreet(A,'pansion'); }
  else { await A.goto('vratnik5',{x:206,y:118,f:'R',noEnter:true}); await M.k5HajraGreet(A,'vratnik'); }
  A.save(); };

// ================================================================ Hajra
M.k5HajraGreet=async function(A,where){ var H=A.npc('hajra'), J=A.npc('jasna');
  if (F(A,'k5.p.hajra')) return;
  if (where==='vratnik'){ await A.narrate('Hajra kommt die Gasse herauf, außer Atem, in Hausschuhen, einen Schlüssel in der Faust.'); }
  await H.say('Marko! Sine!'); await A.wait(300);
  await A.narrate('Hajra geht an mir vorbei und umarmt Mama. Sie fragt nicht, wer sie ist.');
  await H.say('Ružina snaha.'); await A.m('„Ružas Schwiegertochter.“');
  await J.say('Jasna.'); await H.say('Znam. Ruža je pričala. Sve.'); await A.m('„Ich weiß. Ruža hat erzählt. Alles.“');
  if (where==='pansion'){
    await A.narrate('Burek auf dem Tisch, in Papier, noch warm. Mačak, der Kater, setzt sich vor den leeren Stuhl neben mir und starrt.');
    await H.say('Mačak gleda nekoga.'); await A.m('„Der Kater sieht jemanden an.“');
    if (A.G.malaOn){ await A.g('Er hat mich vermisst.'); await A.m('Er hat das Burek vermisst.'); }
    A.setFlag('k5.p.cat'); }
  await A.wait(300);
  await H.say('Ključ od Ružine kuće. Jučer sam naložila vatru.'); await A.m('„Der Schlüssel zu Ružas Haus. Ich habe gestern Feuer gemacht.“');
  await H.say('Za nikoga je gotovo.'); await A.m('„Für niemanden ist vorbei.“');
  await A.wait(400); await H.say('Bis zweitausenddrei hat eine Familie aus Foča drin gewohnt. Ružas Sachen haben sie auf den Dachboden getan. Angefasst haben sie nichts.');
  await H.say('Nur Zorans Kanister. Die stehen im Garten, unter der Plane, beim Holz. Mit denen haben sie Wasser geholt. Was sonst.');
  await A.wait(300); await J.say('Kanister.'); await A.wait(500);
  if (where==='pansion'){ await J.say('Ich will das Dach sehen. Jetzt. Bevor ich mich hinsetze und nicht mehr aufstehe.'); }
  else { await J.say('Achtzehn Jahre. Und das Tor ist grün.'); }
  A.setFlag('k5.p.hajra'); A.unlock('pansion'); A.unlock('vratnik');
  if (where==='pansion'){ var jj=A.npc('jasna'); try{ await jj.walk(84,106); }catch(e){} A.despawn('jasna'); }
  else await M.k5GateScene(A);
  A.save(); };
M.k5PensionEnter=async function(A,from){ var p=ph(A), H=A.npc('hajra');
  if (A.isMala()) return;
  if (p==='k5_pro' && F(A,'k5.p.hajra') && !F(A,'k5.p.cat')){ A.setFlag('k5.p.cat'); await A.narrate('Mačak sitzt vor dem leeren Stuhl am Tisch und starrt.'); await H.say('Mačak gleda nekoga.'); await A.m('„Der Kater sieht jemanden an.“'); if (A.G.malaOn){ await A.g('Er hat mich vermisst.'); await A.m('Er hat das Burek vermisst.'); } return; }
  if (p==='k5_d1' && A.first('k5paD1')){ await H.say('Wasser holst du an der Pivara, sine. Das beste der Stadt. Nicht aus dem Hahn hier, der schmeckt nach Rohr.'); return; }
  if (p==='k5_n1' && A.first('k5paN1')){ await A.m('Die Pension, nachts. Unten schnarcht Hajra, so laut, dass der Kater auf meinem Bett liegt statt bei ihr.'); return; }
  if (p==='k5_sat' && M.k5SatPension) return M.k5SatPension(A,from);
  if (p==='k5_epi' && M.k5EpiPension) return M.k5EpiPension(A,from); };
M.k5PensionExit=async function(A){ var p=ph(A);
  if (p==='k5_pro' && !F(A,'k5.p.hajra')){ await A.m('Erst Hajra.'); return false; }
  if (p==='k5_n1' && !F(A,'k5.n1.atem') && A.first('k5paNx')){ await A.m('Es ist spät. Das Fenster ist kalt. Ich wollte noch hinaussehen.'); }
  if (p==='k5_sat' && M.k5SatPensionExit) return await M.k5SatPensionExit(A);
  return true; };
M.k5PensionTable=async function(A){ var p=ph(A);
  if (p==='k5_sat' && M.k5SatBreakfast) return M.k5SatBreakfast(A);
  if (p==='k5_n1') return A.m('Auf dem Tisch steht ein Teller mit Burek unter einem Tuch. Hajra denkt, ich esse nachts. Sie hat recht.');
  return A.m(A.cycle('k5paT',['Burek, Kaffee, ein Glas Wasser. Hajra stellt immer ein Glas Wasser dazu. „Zum Verdünnen.“','Ich esse ein Stück Burek. Mačak sieht mich an, als hätte ich ihn bestohlen.'])); };
// Senadas Fall, Schritt 2: Hajra kennt die halbe Kovači
async function hajraAmra(A){ var H=A.npc('hajra');
  await A.m('Hajra. Kannten Sie eine Amra? Ein kleines Kind. Gestorben im Winter zweiundneunzig.');
  await A.wait(500); await H.say('Amra …'); await A.narrate('Hajra wischt sich die Hände an der Schürze ab. Sie sind trocken.');
  await H.say('Mala Amra. Osam mjeseci. Od upale pluća, u decembru. Nije bilo lijekova.'); await A.m('„Die kleine Amra. Acht Monate. Lungenentzündung, im Dezember. Es gab keine Medikamente.“');
  await H.say('Die Mutter hat über dem Bäcker gewohnt, hier unten in der Kovači. Sena… Senada. Danach ist sie jeden Tag mit dem Kinderwagen zum Wasser. Ohne Kind. Mit Kanistern.');
  await H.say('Die Leute haben geredet. Ich nicht. In einen Kinderwagen gehen vier Kanister.');
  await A.wait(300); await A.m('Wie hieß sie weiter?'); await H.say('Das weiß ich nicht. Sie kam aus Alipašino. Aus den Hochhäusern. Sie hat in die Kovači geheiratet.');
  A.note('b5_kovaci'); if (gHere(A)){ await A.wait(300); await A.g('Aus den Hochhäusern. Aus Haus 7 vielleicht. Dragica kennt jeden, der je im Hausbuch stand.'); } A.save(); }
M.k5TalkHajra=async function(A){ var H=A.npc('hajra'), p=ph(A);
  if (p==='k5_sat' && M.k5SatHajra) return M.k5SatHajra(A);
  if (p==='k5_epi' && M.k5EpiHajra) return M.k5EpiHajra(A);
  await A.menuLoop(function(){ return [
    {t:'Kannten Sie eine Amra? Ein kleines Kind …',topic:'Der Kinderwagen',if:has(A,'b5_amra')&&!has(A,'b5_kovaci'),go:async function(A){ await hajraAmra(A); }},
    {t:'Die Kleine, die ich gesucht habe …',topic:'Die Unbekannte',once:'k5ha1',if:p==='k5_pro'||p==='k5_d1',go:async function(A){ await H.say('Die Unbekannte aus Mostar? Die du im Dezember gesucht hast?'); await A.m(F(A,'k5.d1.name')?'Sie hat einen Namen. Morgen ist ihr Begräbnis.':'Heute erfahre ich ihren Namen. Morgen ist ihr Begräbnis.'); await A.wait(400); await H.say('…'); await H.say('Dann bringe ich Pita. Zum Totenmahl bringt man Pita.');
      if (gHere(A)){ await A.wait(300); await A.g('Mit Spinat. Sag es ihr.'); await A.m('Mit Spinat, Hajra.'); await H.say('Mit Spinat. Natürlich mit Spinat. Woher weißt du das?'); await A.m('Ich weiß es nicht.'); } }},
    {t:'Wo holt man hier Wasser?',topic:'Das Wasser',once:'k5ha2',if:p==='k5_d1'||p==='k5_n1',go:async function(A){ await H.say('An der Pivara. Bistrik, an der Mauer, der Hahn. Im Krieg hat die halbe Stadt da angestanden. Mit Kanistern, mit Flaschen, mit Kinderwagen.'); await H.say('Heute stehen die Touristen da. Mit Flaschen. Und fotografieren das Wasser.'); }},
    {t:'Wie geht es Mama?',topic:'Mama',once:'k5ha3',if:p!=='k5_pro',go:async function(A){ await H.say('Sie sitzt in ihrem Zimmer im Mantel. Ich habe ihr Tee gebracht. Sie hat Danke gesagt, auf Bosnisch, und dann hat sie geweint, auf Deutsch.'); }},
    {t:'Das Holz im Garten …',topic:'Das Holz',once:'k5ha4',go:async function(A){ await H.say('Zwanzig Jahre staple ich Holz für Ružas Haus. Für niemanden.'); await H.say('Diese Woche brennt es. Endlich weiß das Holz, wofür.'); }},
    {t:'Danke, Hajra.',bye:true,go:async function(A){ await H.say(A.cycle('k5haB',['Ništa, sine. Iss.','Geh. Und zieh eine Mütze auf.'])); }}
  ]; }); };

// ================================================================ Mama (Gespräch je nach Tag)
M.k5TalkJasna=async function(A){ var J=A.npc('jasna'), p=ph(A), r=A.room.id;
  if (p==='k5_d2' && M.k5JasnaInst) return M.k5JasnaInst(A);
  if (p==='k5_d2_n' && M.k5JasnaMeal) return M.k5JasnaMeal(A);
  if (p==='k5_sat' && M.k5SatJasna) return M.k5SatJasna(A);
  if (p==='k5_epi' && M.k5EpiJasna) return M.k5EpiJasna(A);
  if (r==='stanica5'){ return A.menuLoop(function(){ return [
    {t:'Wie war die Fahrt?',topic:'Die Fahrt',once:'k5ja1',go:async function(A){ await J.say('Lang. Ich habe nicht geschlafen. Ich habe hinausgesehen.'); await J.say(C().kurve?'Bis zur Kurve habe ich damals zurückgesehen. Jetzt habe ich von der anderen Seite hingesehen. Es ist dieselbe Kurve.':'Zweiundneunzig habe ich bis zu einer Kurve zurückgesehen. Dann nicht mehr. Heute habe ich die Kurve gesucht. Es gibt sie noch.'); }},
    {t:'Soll ich ein Taxi holen?',topic:'Das Taxi',once:'k5ja2',go:async function(A){ await J.say('Ja. Und du sagst, wohin. Ich kann das heute nicht. Ich kann heute die Namen nicht sagen.'); }},
    {t:'Gleich.',bye:true,go:async function(A){ await J.say('Gleich. Hier ist alles gleich. Und nichts.'); }} ]; }); }
  if (r==='kuca5'){ return A.menuLoop(function(){ return [
    {t:'Mama?',topic:'Mama',once:'k5ja3',go:async function(A){ await J.say('Achtzehn Jahre.'); await A.wait(400); await J.say('Jeden Monat. Das Dach. Ich habe nie gefragt, ob es dicht ist. Ich wollte nur, dass es dicht ist.'); }},
    {t:'Papas Kanister stehen im Garten.',topic:'Die Kanister',once:'k5ja4',if:!has(A,'b5_hand'),go:async function(A){ await J.say('Ich weiß. Hajra hat es gesagt. Ich gehe nicht hin. Noch nicht. Geh du.'); }},
    {t:'Ich bin draußen.',bye:true,go:async function(A){ await J.say('Ja.'); }} ]; }); }
  if (r==='neboder5'||r==='haustor5'){ return A.menuLoop(function(){ return [
    {t:'Willst du hinauf?',topic:'Haus 7',once:'k5ja5',go:async function(A){ await J.say('Bis in den siebten. Bis an die Tür. Hinein nicht.'); }},
    {t:'Komm.',bye:true,go:async function(A){ await J.say('Ja.'); }} ]; }); }
  if (r==='stiege5') return J.say('Lass mich noch einen Augenblick hier stehen.');
  return J.say(A.cycle('k5jaX',['Später, Marko.','Ich bin hier.'])); };
M.k5GiveTinEarly=async function(A){ if (ph(A)==='k5_sat' && M.k5SatTinEarly) return M.k5SatTinEarly(A); await A.m('Nein. Nicht hier.'); };

// ================================================================ Vratnik: Tor, Garten
M.k5GateScene=async function(A){ var J=A.npc('jasna');
  if (F(A,'k5.p.gate')) return; A.setFlag('k5.p.gate');
  if (A.G.malaOn){ await A.wait(400); await A.narrate('Mala bleibt am grünen Tor stehen. Ihre Hand hebt sich, als wollte sie klopfen. Dann lässt sie sie sinken.'); await A.g('Hier.'); await A.m('Was ist hier?'); await A.wait(500); await A.g('Ich weiß es nicht. Später.'); }
  await A.wait(300); await A.narrate('Mama sieht hinauf zum neuen Dach. Dann geht sie durch das grüne Tor ins Haus. Sie fasst die Klinke an, als wäre sie heiß.');
  try{ await J.walk(254,112); }catch(e){} A.despawn('jasna'); A.despawn('hajra'); A.setFlag('k5.p.inside'); A.rebuild(); };
M.k5VratnikEnter=async function(A,from){ var p=ph(A);
  if (p==='k5_pro' && F(A,'k5.p.hajra') && !F(A,'k5.p.gate')) return M.k5GateScene(A);
  if (p==='k5_pro' && F(A,'k5.p.gate') && !has(A,'b5_hand') && from!=='kuca5' && A.first('k5vrGarden')){ await A.m('Der Garten. Die Plane, unter der Hajras Holz liegt. Und Papas Kanister.'); return; }
  if (p==='k5_d1' && A.first('k5vrD1')){ await A.m('Vratnik am Tag. Kinder mit Schulranzen, ein Mann, der Schnee von gestern in den Rinnstein schaufelt.'); return; }
  if (p==='k5_d2_n' && M.k5TabijaArrive) return M.k5TabijaArrive(A,from);
  if (p==='k5_sat' && M.k5SatVratnik) return M.k5SatVratnik(A,from);
  if (p==='k5_epi' && M.k5EpiVratnik) return M.k5EpiVratnik(A,from); };
M.k5VratnikExit=async function(A){ var p=ph(A);
  if (p==='k5_d2_n'){ await A.m('Nicht jetzt. Heute Nacht bleiben wir hier oben.'); return false; }
  if (p==='k5_sat' && F(A,'k5.sat.walk') && !F(A,'k5.sat.gate')){ await A.m('Nein. Erst das Tor.'); return false; }
  if (p==='k5_epi' && A.G.inv.indexOf('kanister_voll')>=0){ await A.m('Das Wasser kommt in Ružas Küche. Nicht zurück in die Stadt.'); return false; }
  return true; };
M.k5GateExit=async function(A){ var p=ph(A);
  if (p==='k5_pro' && !F(A,'k5.p.hajra')){ await A.m('Ohne Schlüssel? Hajra hat ihn.'); return false; }
  if (p==='k5_d2_n'){ await A.m('Drinnen schläft keiner. Heute bleiben wir draußen.'); return false; }
  if (p==='k5_sat' && M.k5SatGate) return await M.k5SatGate(A);
  return true; };
M.k5GardenSense=async function(A){
  if (F(A,'k5.p.tarp')) return A.g(A.cycle('k5gs2',['Der zweite Kanister. Den hat keiner mehr getragen.','Holz und ein Kanister. Beide warten.']));
  if (ph(A)!=='k5_pro' && has(A,'b5_hand')) return A.g('Blau. Und Holz.');
  if (!F(A,'k5.p.sensed')){ A.setFlag('k5.p.sensed'); await A.g('Unter der Plane ist etwas Blaues. Und Rot darauf. Buchstaben.'); await A.wait(300); await A.g('Er hat sie geschrieben. Am Küchentisch. Er hat gepfiffen.'); return; }
  return A.g('Blau. Rote Buchstaben. Heb die Plane. Ich kann es nicht.'); };
M.k5Garden=async function(A){ var p=ph(A), G=A.G;
  if (F(A,'k5.p.tarp')){ if (G.inv.indexOf('kanister')<0 && G.inv.indexOf('kanister_voll')<0 && p!=='k5_pro'){ A.give('kanister'); return A.m('Ich nehme den zweiten Kanister. Auch auf dem steht VUKOVIĆ.'); }
    return A.m('Unter der Plane: Hajras Holz und der zweite Kanister. Einer reicht. Einer hat immer gereicht.'); }
  if (p==='k5_pro' && !F(A,'k5.p.hajra')) return A.m('Ich stehe in einem fremden Garten. Erst der Schlüssel.');
  // Analyse K5-B05 (P16): Marko weiß von Hajra, wo die Kanister stehen. Er darf nachsehen; was er findet, ist Holz – Mala sieht weiter.
  if (!F(A,'k5.p.sensed')){ await A.reach(); await A.m('Ich hebe eine Ecke der Plane. Nur Holz, ordentlich gestapelt. Die Kanister müssen weiter hinten stehen, unter den Ziegeln.'); if (gHere(A)){ await A.wait(300); await A.g('Nicht nur Holz. Lass mich schauen.'); } return; }
  // die Plane heben: zwei blaue Kanister; Malas Nachhall (endet am Knall, mit einer jungen Stimme)
  A.setFlag('k5.p.tarp'); A.sfx('paper');
  await A.narrate('Ich lege die Ziegel ins Gras und schlage die Plane zurück. Holz, ordentlich gestapelt. Und davor zwei blaue Kanister, zwanzig Liter, mit roter Farbe: VUKOVIĆ.');
  await A.wait(500); await A.m('Papas Schrift. Schief. Er hat nie gerade geschrieben, nur gerechnet.');
  await A.memory({title:'Erinnerung – die Schlange',tint:'memory',draw:M.mem&&M.mem.k4_april,lines:['Eine Schlange bis über die Brücke. Ich halte zwei Kanister, einer ist schon zu schwer, wenn er leer ist.','Das Rot. VUKOVIĆ. Damit ihn keiner mitnimmt.']});
  A.give('kanister');
  if (gIn(A)){
    await A.g('Lass mich.'); await A.wait(400);
    await A.memory({title:'Nachhall – Papas Kanister',tint:'ghost',draw:M.mem&&M.mem.k4_april,lines:[
      'Er malt die Buchstaben am Küchentisch. Er pfeift. Ruža schimpft wegen der Farbe auf dem Wachstuch.',
      'Später. Eine Schlange am Wasser. Es ist laut, dann ist es nicht mehr laut.',
      'Eine Hand auf seinen Augen. Ein nasser Ärmel.',
      'Eine Stimme, jung, nicht viel älter als er: „Nemoj gledati, mali.“']});
    await A.m('„Schau nicht hin, Kleiner.“'); await A.wait(300); await A.m('Wer?');
    await A.g('Mehr kommt nicht.'); await A.wait(500); await A.g('Es ist, als hätte jemand den Deckel zugemacht. Von innen.');
    await A.m('Die Stimme. Du kennst sie. In München hast du gesagt: Ich kenne die Stimme.'); await A.g('…Ja. Ich weiß nicht, woher.');
    A.note('b5_hand'); }
  else { await A.m('Und noch etwas. Eine Hand auf meinen Augen, ein nasser Ärmel. Eine junge Stimme. Ich weiß nicht, woher.'); A.note('b5_hand'); }
  // Mama kommt aus dem Haus
  if (p==='k5_pro'){ A.spawn({id:'jasna',ch:'jasnaC',x:254,y:114,f:'L',name:'Mama',speechY:46}); var J=A.npc('jasna'); try{ await J.walk(240,118); }catch(e){}
    await J.say('Marko?'); await A.wait(400); await A.narrate('Mama sieht die Kanister. Die roten Buchstaben. Sie geht nicht näher.');
    await J.say('Er hat auf alles seinen Namen geschrieben.'); await A.wait(600); await J.say('Auf alles. Nur nicht auf sich.');
    await A.wait(400); await J.say('Ich will sehen, wo es war.');
    A.note('j5_wo'); await A.wait(300); await J.say('Aber zuerst Haus sieben. Ich will unsere Tür sehen. Und Dragica hat ihre Dose noch nicht zurück.');
    A.despawn('jasna'); A.unlock('neboder'); A.rebuild(); }
  A.save(); };

// ================================================================ Haus 7 im Prolog: Mamas alter Ort
M.k5NeboderEnter=async function(A,from){ var p=ph(A), J=A.npc('jasna');
  if (p==='k5_pro' && has(A,'b5_hand') && !has(A,'j5_nichtdrei')){
    await A.narrate('Mit dem Taxi, quer durch die Stadt. An der Haltestelle der Drei fährt gerade eine an.');
    await A.m('Wir könnten auch die Drei …'); await J.say('Nicht die Drei. Noch nicht.'); A.note('j5_nichtdrei');
    await A.wait(400); await A.narrate('Mama legt den Kopf in den Nacken und zählt die Loggien.'); await J.say('Dritte von links.'); await A.wait(300); await J.say('Da hing unsere Wäsche. Die von Ana war immer rosa. Deine nie.');
    if (gHere(A)){ await A.wait(300); await A.g('Hier habe ich nie gewohnt. Das weiß ich. Das ist das Einzige, was ich weiß.'); } return; }
  if (p==='k5_sat' && M.k5SatNeboder) return M.k5SatNeboder(A,from); };
M.k5NeboderExit=async function(A){ var p=ph(A);
  if (p==='k5_pro' && has(A,'b5_hand') && !F(A,'k5.p.seventh')){ await A.m('Mama steht vor dem Haus. Ich lasse sie hier nicht stehen.'); return false; }
  return true; };
M.k5TramStop=async function(A){ return A.m(A.cycle('k5ts',['Die Drei kommt in elf Minuten. Ich fahre nicht. Noch nicht.','Heute nicht. Die Drei hebe ich mir auf.'])); };
M.k5HallEnter=async function(A,from){ var p=ph(A), D=A.npc('dragica'), S=A.npc('sehic'), J=A.npc('jasna');
  if (p==='k5_pro' && has(A,'b5_hand') && !F(A,'k5.p.tin')){ A.setFlag('k5.p.tin');
    await D.say('Jasna! Vukovićka!'); await A.wait(300); await A.narrate('Dragica steht auf, das Kreuzworträtsel rutscht ihr vom Schoß. Sie hält Mama an beiden Armen und sieht sie an wie ein Foto, das man lange gesucht hat.');
    await D.say('Zwanzig Jahre! Du bist dünn geworden. Und der da, das ist der Mali? Der mit dem Ball an meinem Fenster?'); await A.m('Der mit dem Ball.');
    if (inv(A,'dose_voll')){ A.take('dose_voll'); await A.wait(300); await A.narrate('Ich gebe Mama die Blechdose aus meiner Tasche. Sie gibt sie Dragica. Die Plätzchendose, mit der Dragica uns im Dezember Vanilice nach München geschickt hat.'); await J.say('Voll.'); await A.wait(500); await D.say('Puna! Hvala, Jasna.'); await A.m('„Voll! Danke, Jasna.“'); A.setFlag('k5.p.tinFull'); }
    else { await A.wait(300); await A.narrate('Mama legt ein Päckchen in Papier in Dragicas Schoß.'); await J.say('Die Dose habe ich vergessen. Die Plätzchen nicht.'); await D.say('Hvala.'); }
    await A.wait(300); await S.say('Gospođo Vuković.'); await A.narrate('Herr Šehić verbeugt sich. Er tritt an das Hausbuch hinter Glas und zeigt mit dem Kugelschreiber auf eine Zeile.');
    await S.say('Neunzehnhunderteinundneunzig. Siebter Stock, links. Ich habe Sie nie ausgetragen.'); await A.m('„Vuković (Zoran, Jasna, Marko, Ana)“. In seiner Schrift.');
    await A.wait(400); await J.say('Meinen Namen in fremder Schrift. Das ist das Erste hier, was mich nicht vergessen hat.');
    await A.wait(300); await D.say('Der Aufzug geht nicht. Fünfundzwanzig Jahre Aufzug, und er ging vielleicht zwei.'); A.save(); return; } };
M.k5Housebook=async function(A){ await A.doc({style:'register',title:'KUĆNA KNJIGA · Zgrada 7 · 1991',lines:['4. sprat: Marić (Zora), učiteljica','5. sprat: Hodžić (Senad, Fata, Senada)','6. sprat: Karić (Edin, Mersiha, Selma)','7. sprat: Vuković (Zoran, Jasna, Marko, Ana)','8. sprat: Kovač (Ivo, Branka, Damir)','9. sprat: Begić (Muhamed, Azra)']});
  if (has(A,'b5_kovaci') && !has(A,'b5_senada')){ await A.m('Fünfter Stock: Hodžić. Senad, Fata. Und Senada.'); await A.wait(300); await A.m('Senada aus den Hochhäusern, die in die Kovači geheiratet hat. Senada Hodžić.'); A.note('b5_senada'); A.save(); return; }
  if (A.first('k5hb')) await A.m('Siebter Stock: wir. Zoran, Jasna, Marko, Ana. Šehić hat Papa nie ausgetragen. Er hat auf ein Formular gewartet. Er wartet immer noch.'); };
// Senadas Fall, Schritt 3: Dragica kennt jeden, der je im Hausbuch stand
async function dragicaSenada(A){ var D=A.npc('dragica');
  await A.m('Dragica. Eine Senada, aus diesem Haus. Ihre Tochter hieß Amra. Sie hat in die Kovači geheiratet.');
  await A.wait(500); await D.say('Senada?'); await A.wait(400); await D.say('Senada Hodžić. Senads Tochter, vom Fünften. Rote Wangen, laute Schuhe.');
  await D.say('Sie hat zweiundneunzig geheiratet, den Bäckerjungen aus der Kovači. Im Winter ist das Kind gestorben. Im Frühjahr sie.'); await A.wait(400);
  await D.say('An der Pivara, haben sie gesagt. Mit dem Kinderwagen. Gefunden hat man sie nie. Senad hat es nicht mehr erlebt.');
  A.note('b5_senada'); if (gHere(A)){ await A.wait(300); await A.g('Senada Hodžić. Sie will, dass man sie so ruft. Nicht „die mit dem Kinderwagen“.'); } A.save(); }
M.k5TalkDragica=async function(A){ var D=A.npc('dragica'), p=ph(A);
  await A.menuLoop(function(){ return [
    {t:'Eine Senada aus diesem Haus …',topic:'Der Kinderwagen',if:has(A,'b5_kovaci')&&!has(A,'b5_senada'),go:async function(A){ await dragicaSenada(A); }},
    {t:'Wie geht es Ihnen, Dragica?',topic:'Dragica',once:'k5dr1',go:async function(A){ await D.say('Wie soll es gehen. Das Knie, die Treppe, der Aufzug. Und keiner mehr, der mir Brot mitbringt, seit die Begićs im Neunten Enkel haben.'); }},
    {t:'Kommen Sie am Freitag?',topic:'Das Begräbnis',once:'k5dr2',if:p==='k5_d1'||p==='k5_pro',go:async function(A){ await D.say('Zum Begräbnis? Von der Unbekannten aus Mostar? Jasna hat es erzählt. Šehić fährt mich. Er fährt wie ein Hausrat. Langsam und mit Protokoll.'); await D.say('Ich kenne sie nicht. Aber zu Begräbnissen gehe ich. Da merkt man, dass man noch geht.'); }},
    {t:'Erinnern Sie sich an Papa?',topic:'Papa',once:'k5dr3',go:async function(A){ await D.say('Zoran? Er hat mir das Radio repariert, mit einem Kugelschreiber. Und ausgerechnet, wie viele Stufen ich am Tag gehe. Dreihundertzwanzig.'); await A.wait(300); await D.say('Am neunzehnten April bin ich nicht zur Pivara gegangen. Das Knie. Seitdem danke ich dem Knie.'); }},
    {t:'Auf Wiedersehen.',bye:true,go:async function(A){ await D.say('Geh, geh. Und komm wieder. Mit Mütze.'); }}
  ]; }); };
M.k5TalkSehic=async function(A){ var S=A.npc('sehic');
  await A.menuLoop(function(){ return [
    {t:'Wie lange sind Sie schon Hausrat?',topic:'Herr Šehić',once:'k5se2',go:async function(A){ await S.say('Seit 1979. Durch drei Staaten, einen Krieg und vier Hausmeister. Das Hausbuch hat alles überstanden. Das Haus fast.'); }},
    {t:'Haben Sie die Hodžićs gekannt?',topic:'Die Hodžićs',once:'k5se3',if:has(A,'b5_senada'),go:async function(A){ await S.say('Fünfter Stock. Senad hat jeden Monat pünktlich bezahlt. Seine Tochter hat die Treppe gefegt, als Kind, für ein Bonbon. Ich habe es aufgeschrieben.'); }},
    {t:'Danke, Herr Šehić.',bye:true,go:async function(A){ await S.say('Molim. Ich schreibe es auf.'); }}
  ]; }); };
// Siebter Stock: Mama an der alten Tür. „Pazi na njega.“
M.k5StairsEnter=async function(A,from){ var p=ph(A), J=A.npc('jasna');
  if (p==='k5_pro' && has(A,'b5_hand') && !F(A,'k5.p.seventh')){
    await A.narrate('Sieben Stockwerke. Mama bleibt auf jedem Absatz stehen. Nicht wegen des Atems.'); await A.wait(400);
    await A.narrate('Im siebten Stock legt sie die flache Hand an die alte Tür, an das braune Kunstleder mit den Ziernägeln.');
    await J.say('Hier hat er jeden Abend seinen Schlüssel gesucht. In jeder Tasche. Bis ich aufgemacht habe.'); await A.wait(600);
    await J.say('Zweiundneunzig, am Busbahnhof. Der Bus fuhr schon. Ich habe aus dem Fenster gerufen: Pazi na njega.'); await A.m('„Pass auf ihn auf.“');
    await A.wait(500); await J.say('Er hat genickt. Das war das Letzte. Ein Nicken.'); A.note('j5_pazi');
    var c=await A.choose([{t:'Er hat aufgepasst.',id:'a'},{t:'Du hättest mich mitnehmen sollen.',id:'b'},{t:'(Nichts sagen.)',id:'c',silent:true}],{title:'An der alten Tür'});
    A.setFlag('k5.p.door7',c);
    if (c==='a'){ await J.say('Ja.'); await A.wait(400); await J.say('Bis April.'); }
    else if (c==='b'){ await A.wait(500); await J.say('Ja.'); await A.wait(700); await J.say('Ich habe es achtzehn Jahre gewusst. Es tut gut, dass einer es sagt.'); }
    else { await A.wait(900); await A.narrate('Mama nimmt die Hand von der Tür. Auf dem Kunstleder bleibt ein Abdruck, dann nicht mehr.'); }
    if (A.G.malaOn){ await A.wait(600); await A.narrate('Mala steht an der Wand neben der großen Sieben. Sie sieht auf Mamas Hand, nicht auf die Tür.'); await A.g('Pazi na njega.'); await A.wait(400); await A.g('Das sagt man so. Hier sagen das alle.'); }
    await A.wait(400); await J.say('Ich will nicht hinein. Ich wollte nur die Tür sehen. Sie ist kleiner.');
    A.setFlag('k5.p.seventh'); A.despawn('jasna'); A.rebuild(); A.save(); await dayCheck(A); return; } };
M.k5StairsUp=async function(A){ await A.m(A.cycle('k5su',['Neunter Stock. Da wohnen die Begićs. Die kennen uns nicht.','Weiter hinauf will ich nicht. Hier ist unser Stock.'])); return false; };
M.k5StairsDown=async function(A){ return true; };
M.k5Door7=async function(A){ return A.m(A.cycle('k5d7',['Ich klopfe nicht. Da wohnt keiner, der uns kennt.','Zu. Das Schild ist ab. Zwei Löcher.'])); };
M.k5Door7Sense=async function(A){ await A.g('Eine Familie. Kaffee. Ein Mann, der seinen Schlüssel sucht. Nichts davon ist meins.'); };

// ================================================================ Tagesanfänge
// Donnerstag: Frau Kolar ruft an. Die Probe aus Skela hat eine Mutter gefunden. Den Namen sagt sie selbst.
M.k5D1Start=async function(A){ A.sfx('phone'); await A.narrate('Vor Haus 7 klingelt mein Telefon. Frau Kolar, von der Gerichtsmedizin.');
  await A.phoneVoice('Herr Vuković. Morgen um neun können wir die Identifizierung Ihres Vaters abschließen. Bringen Sie Ihre Mutter mit, wenn sie will.','kolar');
  await A.m('Morgen um neun.'); await A.phoneVoice('Und noch etwas. Die Probe aus Skela hat einen Treffer. Eine Mutter. Sie wohnt hier, in Bistrik, unter der Brauerei.','kolar');
  await A.wait(600); await A.m('Wie heißt sie?');
  await A.phoneVoice('Sie hat gefragt, wer die Unbekannte gefunden hat. Ihren Namen habe ich ihr gesagt. Ihren sage ich Ihnen nicht. Das macht sie selbst.','kolar');
  await A.phoneVoice('Um drei. Ich warte an der Haustür.','kolar');
  A.setFlag('k5.d1.kolar'); A.unlock('bistrik'); A.save();
  if (A.G.malaOn){ await A.wait(800); await A.g('Eine Mutter.'); await A.wait(500); await A.g('Ich weiß nicht, wie sie aussieht. Acht Wochen bin ich durch diese Stadt gegangen. Ich bin an keiner Tür stehen geblieben.'); }
  await A.m('Donnerstag. Um drei in Bistrik. Und die Hand auf meinen Augen hat nach Malz gerochen.'); A.save(); };
M.k5D2Start=async function(A){ var G=A.G;
  await A.narrate('Freitag. Es klopft. Zweimal, ungeduldig. Mama, schon im Mantel, vor meiner Tür.');
  await A.npc('jasna').say('Um neun bei Frau Kolar. Ich komme mit. Ich will ihn sehen.'); await A.m('Ich weiß.');
  if (G.malaOn){ await A.wait(300); await A.g('Heute um zwei ist mein Begräbnis. Lana Delić. Ich übe den Namen. Er passt noch nicht.'); }
  A.save(); };

// ================================================================ Nacht in der Pension: „Acht Wochen“ (der Atem)
M.k5PensionWindow=async function(A){ var p=ph(A);
  if (p!=='k5_n1') return A.m(A.cycle('k5pw',['Draußen die Dächer von Kovači, Minarette, weiter oben die weißen Steine.','Ich sehe hinaus. Die Stadt sieht nicht zurück.']));
  if (!F(A,'k5.n1.home')) return A.m('Kalt.');
  // Analyse K5-B07 (P13): Der Beschlag hält bis zur nächsten Handlung (wie am Samstag), nicht sechs Sekunden ab dem ersten Wort.
  if (F(A,'k5.n1.atem')){ var held=A.G.flags['k5.n1.fogOn']>0; A.G.flags['k5.n1.fogOn']=2;
    if (held) return A.m('Der Beschlag hält noch. Jetzt sie.');
    A.G.flags['k5.n1.fog']=A.gt; A.G.flags['k5.n1.fogEnd']=0; A.G.flags['k5.n1.three']=0; A.sfx('gust'); await A.m('Ich hauche die Scheibe an. Der Beschlag hält, solange ich still stehe.'); if (gHere(A)){ await A.g('Halt still.'); } return; }
  return atem(A); };
M.k5PensionWindowG=async function(A){ if (ph(A)!=='k5_n1') return A.g('Die Scheibe ist klar.');
  if (F(A,'k5.n1.atem') && A.G.flags['k5.n1.fogOn']>0){ A.G.flags['k5.n1.fogOn']=0; A.G.flags['k5.n1.fogEnd']=A.gt; A.G.flags['k5.n1.three']=A.gt; await A.g('Ich ziehe eine Drei. Sie hält. Dann geht sie mit dem Beschlag.'); return; }
  return A.g('Die Scheibe ist klar. Er muss erst hauchen. Nur bei ihm geht es.'); };
async function atem(A){ var G=A.G;
  A.sfx('gust'); A.G.flags['k5.n1.fog']=A.gt; await A.narrate('Die Scheibe ist kalt. Ich hauche sie an, damit ich hinaussehe.');
  await A.wait(700); A.G.flags['k5.n1.three']=A.gt; await A.narrate('Im Beschlag erscheint eine Linie. Dann eine zweite. Eine Drei.');
  await A.wait(900); await A.m('…'); await A.g('…'); await A.wait(500);
  await A.g('Das war ich.');
  await A.m('In Split. Auf meinem Fenster. Ich habe sie weggewischt.');
  await A.g('Ich dachte, das war nur einmal. Damals, als ich noch nicht wusste, wer ich bin.');
  await A.m('Und jetzt weißt du es.'); await A.g('Seit heute Nachmittag. Lana Delić. Es fühlt sich an wie ein Mantel, der jemand anderem gehört.');
  await A.m('Hast du es wieder versucht?'); await A.g('Acht Wochen. Auf jeder Scheibe in dieser Stadt. In der Drei. Bei Frau Kolar im Gang.');
  var tried={};
  for (var k=0;k<3;k++){ var opts=[]; if (!tried.mirror) opts.push({t:'Versuch es auf dem Spiegel.',id:'mirror'}); if (!tried.again) opts.push({t:'Noch einmal.',id:'again'}); if (!opts.length) break;
    var c=await A.choose(opts,{title:'Die Scheibe'}); tried[c]=true;
    if (c==='mirror'){ await A.narrate('Ich drehe im Bad das heiße Wasser auf. Der Spiegel beschlägt. Mala hebt die Hand. Nichts.'); await A.g('Wie überall. Acht Wochen lang.'); }
    else { A.sfx('gust'); A.G.flags['k5.n1.fog']=A.gt; A.G.flags['k5.n1.three']=A.gt+600; await A.narrate('Ich hauche, sie zieht einen Strich. Er hält, bis der Beschlag geht. Drei Sekunden, vielleicht vier.'); } }
  await A.narrate('Im Flur steht Mia im Schlafanzug am Fenster und haucht eine Sonne. Sie schläft nebenan, mit Ana und Niko. Mala zeichnet daneben. Nichts.');
  await A.npc('mia').say('Onkel Marko, mit wem redest du?'); await A.m('Mit dem Kater.'); await A.npc('mia').say('Der Kater heißt Mačak. Das heißt Kater.'); await A.narrate('Sie geht.');
  await A.m('Nur bei mir.'); await A.g('Nur in deinem Atem. Das ist kein Kompliment. Du hattest Zwiebeln.');
  await A.m('Du könntest Nada etwas schreiben. Auf meine Scheibe, wenn ich bei ihr bin.'); await A.g('Nein.'); await A.m('Warum nicht?'); await A.g('Buchstaben sind eine Nachricht.');
  await A.g('Und vor dem Begräbnis wäre alles ein Gespenst. Sie würde warten, dass es wiederkommt. Wie Alois auf Gerda.'); await A.m('Und danach?'); await A.g('Danach sehen wir.');
  A.note('a5_atem');
  await A.narrate('Sie setzt sich auf die Fensterbank. Mačak sieht sie an. Ich auch.');
  await A.g('Du siehst ausgeschlafen aus.'); await A.m('Das hast du am Bahnhof schon gesagt.'); await A.g('Am Bahnhof war es höflich. Jetzt ist es eine Frage.');
  var c2=await A.choose([{t:'Acht Wochen kein Kopfweh.',id:'a'},{t:'Ich habe viel gearbeitet.',id:'b'},{t:'(Nichts sagen.)',id:'c',silent:true}],{title:'Du siehst ausgeschlafen aus'});
  if (c2==='b'){ await A.g('Nur müde?'); await A.m('…'); await A.m('Nein. Acht Wochen kein Kopfweh.'); }
  else if (c2==='c'){ await A.wait(900); await A.g('Ich warte. Darin bin ich gut.'); await A.m('Acht Wochen kein Kopfweh.'); }
  A.setFlag('k5.n1.honest',c2);
  await A.m('Ich habe geschlafen wie ein Stein. Und jeden Morgen habe ich mich dafür geschämt.'); await A.g('Geschämt.'); await A.m('Weil es mir ohne dich gut ging.');
  await A.wait(700); await A.g('…'); await A.g('Mir nicht. Ich bin an Türen vorbeigegangen und habe nicht gewusst, an welcher ich klopfen soll.');
  if (has(A,'f5_klopf')){ await A.m('Zweimal kurz, einmal lang.'); await A.g('In München habe ich so geklopft. Bei deiner Mama. Ich wusste nicht, warum. Heute hat Nada es gesagt.'); }
  await A.m('Frag mich jetzt.'); await A.g('Nein. Nach dem Begräbnis. Das war abgemacht.'); await A.m('Und wenn ich dann das Falsche sage?'); await A.g('Es gibt kein Falsches. Es gibt nur „nur müde“.');
  await A.narrate('Sie hält die Dose auf dem Schoß, wie immer, eine Hand darauf.');
  await A.m('Und die Dose?'); await A.g('Zwei Fahrscheine. Einer ist für mich.'); await A.m('Und der andere?');
  await A.g('Für einen, dem ich etwas versprochen habe.'); await A.wait(600); await A.g('Ich weiß nicht mehr, wem. Das ist das Schlimmste von allem, was ich nicht weiß.'); A.note('f5_dose');
  await A.wait(600); await A.g('Übermorgen um zehn nach elf bin ich sechsunddreißig.'); await A.m('Und siebzehn.'); await A.g('Und siebzehn.');
  await A.narrate('Mačak dreht sich auf den Rücken. Der Beschlag ist weg, die Drei auch.');
  A.setFlag('k5.n1.atem'); A.save();
  if (!has(A,'b5_hamdija')){ await A.wait(400); await A.g('Und an der Brauerei wartet einer. Nachts war die Schlange. Er will Kanister.'); } }
})(M);

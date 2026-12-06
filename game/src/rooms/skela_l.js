/* ===== rooms/skela_l.js — Skela, linkes Ufer: Zlatas Hof, Batos Schuppen, der Quittenbaum mit dem Grab =====
   Zweite Nacht: Bato im Schuppen („Es war ein Mann.“), Zlata mit der Lampe („Vi.“ … „Sutra. Danju.“).
   Dritter Tag: Zlatas Grenzen, Fragen nach Dingen (Hühner, Bleistift), die Lichtprobe (das Handy in den Fenstern), das Grab, Batos Satz,
   Batos Unruhe, die Decke, „Sie hat noch gelebt“, die Frage über Zlata („Mala fragen“, zwei Finger über den Fluss).
   Finale ab der Überfahrt: „Darum die Glocken“ (Zwischenstand 2), „Zvono.“, Zlatas Erzählung, „Bato war wach?“, der Ofen, die Leine löst sich
   (Zwischenstand 3), am Grab (die Entscheidung, das neue Band, Zwischenstand 4), die Schwelle. M.k3FinResume setzt nach dem Laden fort.
   Epilog (Kanon geändert 11/2026): Frau Kolar am Grab (Anfang und Schluss, „NN, nannte sich Mala“; die Mitte in zlata_k). Aufbau aus den Schaltern (sync, actors). ===== */
(function(M){
'use strict';
var P=M.P, K3S=M.K3S=M.K3S||{};
function F(G,k){ return !!G.flags[k]; } function N(G,id){ return G.notes.indexOf(id)>=0; }
function n2(G){ return G.phase==='k3_d2_n'; } function d3(G){ return G.phase==='k3_d3'; } function fin(G){ return G.phase==='k3_fin_n'; } function epi(G){ return G.phase==='k3_epi_d'; }
function R2(G){ return !!(M.k3R2 && M.k3R2(G)); }
// ---------------------------------------------------------------- Revision K3 (Regel 2): Batos Plane auf dem alten Ponton (A → B: Fall Bato öffnet Mates Feigen)
async function pontonTake(A){ var G=A.G, B=A.npc('bato');
  if (F(G,'k3.a.tarp')) return A.m('Die Plane habe ich. Das Ponton liegt jetzt nackt da, wie ein Boot, das keiner mehr braucht.');
  if (!R2(G) || !d3(G)) return A.m('Batos Plane. Die lasse ich, wo sie ist.');
  if (!A.hasNote('b3_tarp')) return A.m('Eine schwere Plane über dem alten Ponton. Sie gehört hierher. Wofür sollte ich sie nehmen?');
  if (!F(G,'k3.a.tarpOk')){
    if (batoHere(G) && A.isFound('bato')){ B.agitate(1600); await B.say('Ne diraj!'); await A.wait(400); await B.say('Die Plane bleibt drauf. Morgen früh fährt die Skela. Bei Frost platzt das Holz.'); }
    else await A.g('Lass sie. Er passt auf sie auf. Er steht im Schuppen und sieht her.');
    A.note('a3_tarp');
    if (G.malaOn && G.pos.mala.room!=='skela_l'){ await A.wait(400); await A.m('Er bewacht eine Fähre, die seit dreizehn Jahren nicht fährt. Solange er glaubt, dass sie morgen fährt, gibt er die Plane nicht her.'); }
    else await A.m('Er bewacht eine Fähre, die seit dreizehn Jahren nicht fährt. Solange er glaubt, dass sie morgen fährt, gibt er die Plane nicht her.');
    return; }
  await A.reach(); A.give('cerada'); A.setFlag('k3.a.tarp'); A.sfx('tarp'); A.rebuild();
  await A.narrate('Ich löse die Seile von den Steinen und ziehe die Plane herunter. Sie ist schwer und steif vor Kälte. Darunter das Ponton: graue Planken, Moos in den Fugen, ein Geländer aus Rohr.');
  if (batoHere(G) && A.isFound('bato')){ await A.wait(600); await B.say('…'); await A.wait(500); await A.narrate('Bato sieht nicht her. Er sieht auf den Fluss.'); } }
async function batoTarp(A){ var B=A.npc('bato'), G=A.G; if (F(G,'k3.a.tarpOk')) return B.say('Ich habe ja gesagt. Nimm sie.');
  await A.m('Die Plane auf dem Ponton. Jela braucht sie heute Nacht für einen Feigenbaum. Es kommt Frost.'); await A.wait(700);
  await B.say('Die Plane bleibt auf der Fähre.'); await A.wait(500); await B.say('Für wen?'); await A.m('Für Mate Zelenika. Jelas Nachbarn. Seinen Baum hat er gepflanzt, als seine Enkelin geboren wurde.');
  await A.wait(1100); await B.say('Zelenika.'); await A.wait(600); await B.say('Der mit dem Mercedes aus Deutschland. Er kam im Sommer mit der Fähre, wenn er Jela besuchte. Hat immer zu viel bezahlt. Ich habe ihn nie gemocht.');
  await A.wait(1300); B.agitate(2600); await B.say('Ich fahre ja nicht.'); await A.wait(700); await B.say('Ich bin nicht gefahren, als es …'); await A.wait(1500);
  await B.say('Nimm sie. Bevor ich es mir anders überlege.'); A.setFlag('k3.a.tarpOk');
  if (G.malaOn){ await A.wait(700); await A.g('Er hat fast gesagt: als es gezählt hat.'); } }
function night(G){ return n2(G)||fin(G); }
function crossing(G){ return fin(G) && F(G,'k3.fin.boarded') && !F(G,'k3.fin.crossed'); }
function atGrave(G){ return fin(G) && F(G,'k3.fin.free') && !F(G,'k3.fin.bond'); }
function ap(id,fb){ return M.apos('skela_l',id,fb); }
function sl(id,fb){ return M.stand('skela_l',id)||fb; }
function spotC(id){ var s=M.spot('skela_l',id); return s[2]?[s[0]+(s[2]>>1),s[1]+(s[3]>>1)]:null; }
// ---------------------------------------------------------------- wer ist da (aus den Schaltern)
function zlataOut(G){ if (n2(G)) return F(G,'k3.n2.zlataOut') && !F(G,'k3.z.tomorrow'); if (d3(G)) return true; if (fin(G)) return F(G,'k3.fin.crossed');
  if (epi(G)) return F(G,'k3.e.skela') && (!F(G,'k3.e.inKitchen') || F(G,'k3.e.mothers')); return false; }
function batoHere(G){ if (n2(G)||d3(G)) return true; if (fin(G)) return !F(G,'k3.a.limbo') && (G.flags['k3.fin.ferry']==='left' || !G.flags['k3.fin.ferry']); return false; }
function companions(G){ return fin(G) && F(G,'k3.fin.boarded') && (F(G,'k3.fin.crossed') || G.pos.marko.room==='skela_l'); }
function sync(S,G){ S.lit=d3(G)?(G.flags['k3.lit']||null):null;
  S.lantern=n2(G)||(d3(G) && F(G,'k3.bato.lantern'))||(fin(G) && G.flags['k3.fin.ferry']==='left' && !F(G,'k3.a.limbo'));
  S.zlataLamp=(n2(G) && zlataOut(G)) || (fin(G) && F(G,'k3.fin.crossed'));
  var f=G.flags['k3.fin.ferry']; S.ferry=fin(G)?(F(G,'k3.a.limbo')?'gone':(f==='left'?'here':null)):(f?'gone':null); return S; }
K3S.syncL=sync;
function resync(A){ if (A.room && A.room.id==='skela_l') sync(A.S,A.G); A.rebuild(); }
function batoAnchor(S,G){ if (G.flags['k3.fin.crossed']) return null; return spotC('far_bell'); }
async function reach(A){ if (A.reach) await A.reach(); }
// Zlata geht kurz ins Haus und kommt wieder (Bleistift, Decke)
async function zlataFetch(A,ms,snd){ var Z=A.npc('zlata'), a=Z.actor; if (!a) { await A.wait(ms||1500); return; } var home=[Math.round(a.x),Math.round(a.y),a.f], door=sl('house_door',[200,120,'B']);
  await Z.walk(door[0],door[1]); Z.hide(); A.sfx('door'); await A.wait(ms||1500); if (snd) A.sfx(snd); await A.wait(500); Z.show(); A.sfx('door'); await Z.walk(home[0],home[1]); await Z.face(home[2]); }
// ---------------------------------------------------------------- Zweite Nacht: Zlata kommt heraus
async function zlataComes(A,via){ var G=A.G; if (F(G,'k3.n2.zlataOut')||F(G,'k3.z.tomorrow')) return; A.setFlag('k3.n2.zlataOut');
  var z=ap('zlata',[196,124,'L']), door=sl('house_door',[200,120,'B']);
  var Z=A.spawn({id:'zlata',ch:'zlata',x:door[0],y:door[1],f:'L',name:'Zlata',idle:'lamp',speechY:42}); resync(A);
  if (via==='knock'){ A.sfx('knock'); await A.wait(1500); }
  A.sfx('door'); await A.wait(400); await A.narrate('Die Haustür geht auf. Eine kleine Frau mit einer Petroleumlampe, ein Tuch um den Kopf, einen Mantel über dem Nachthemd.');
  await Z.walk(z[0],z[1]); await Z.faceMe(); await A.wait(500); await Z.say('Ko je tu?'); await A.m('„Wer ist da?“');
  await A.wait(800); await A.narrate('Sie hebt die Lampe. Das Licht fällt auf mein Gesicht.'); await A.wait(1100); await Z.say('Vi.');
  if (F(G,'k3.z.lost')){ await A.wait(800); await Z.say('Vidjela sam vas. Na pijaci.'); await A.m('„Ich habe Sie gesehen. Auf dem Markt.“'); await A.wait(500); await A.m('Ich dachte, sie hätte mich gar nicht bemerkt.'); }
  else { await A.wait(800); await Z.say('S pijace. Vi ste rekli: Mala.'); await A.m('„Vom Markt. Sie haben gesagt: Mala.“'); }
  await A.wait(900); if (F(G,'k3.n2.zlataName')) await A.m('Gospođo Brkić. Ich heiße Marko Vuković. Ich bin Übersetzer, aus Sarajevo.'); else await A.m('Marko Vuković. Ich bin Übersetzer. Aus Sarajevo.');
  await A.wait(1000); await Z.say('Zlata. Zlata Brkić.'); G.flags['met.zlata']=true; await A.wait(500); await Z.say('Das ist mein Hof. Und es ist Nacht.');
  if (A.has('vaga')){ await A.wait(800); await A.m('Ihre Waage. Sie haben sie am Stand gelassen. Von der mit dem Kohl.'); await A.animM('give'); A.take('vaga'); A.setFlag('k3.z.vaga'); A.sfx('keyDrop'); await A.wait(900);
    await Z.say('Moja vaga.'); await A.wait(700); await A.narrate('Sie nimmt sie mit beiden Händen und hält sie, als müsste sie etwas wiegen. Dann sieht sie mich an. Dann über den Fluss, zur Glocke.'); await A.wait(900); await Z.say('Vi ste ovo donijeli. Noću.'); await A.m('„Das haben Sie gebracht. Nachts.“'); }
  await A.wait(800); await Z.say('Idite. Molim vas.'); await A.m('„Gehen Sie. Bitte.“');
  await A.wait(1700); await A.narrate('Sie bleibt stehen. Die Lampe zittert ein wenig. Sie sieht nicht mich an. Sie sieht über den Fluss, zur Glocke.');
  await A.wait(1600); await Z.say('Sutra.'); await A.wait(1100); await Z.say('Danju.'); await A.m('„Morgen. Bei Tag.“');
  A.note('a3_tomorrow'); A.setFlag('k3.z.tomorrow');
  await A.wait(800); await Z.walk(door[0],door[1]); if (Z.actor) Z.actor.fadeOut=A.gt; A.sfx('door'); await A.wait(900); A.despawn('zlata'); resync(A);
  await A.m('Morgen. Bei Tag.'); await A.wait(400); await A.m('Mala wartet drüben an der Glocke.'); }
// ---------------------------------------------------------------- Bato im Schuppen
async function batoOpening(A){ var B=A.npc('bato');
  await B.say('Es ist Januar.'); await A.wait(700); await B.say('Die Brücke ist weg.'); await A.wait(900); await B.say('Haben Sie geläutet?'); await A.wait(600); await B.say('Bei Nacht fahre ich nicht.');
  await A.wait(1100); await B.say('Es war ein Mann. Er hat gerufen wie ein Soldat.'); A.note('a3_soldier'); A.setFlag('k3.n2.batoTalk'); }
// Ausbau P2: Batos eigene Schrift als Beleg
async function bookShown(A){ var B=A.npc('bato'), G=A.G; if (F(G,'k3.n3.bato.book')) return B.say('Mein Buch. Ich habe es gesehen. Legen Sie es weg.'); A.setFlag('k3.n3.bato.book'); B.agitate(3000);
  await A.m('Ihr Fährbuch, Bato. Fünfzehnter Januar. Nacht. Glocke dreimal. „Nisam išao.“'); await A.wait(1500); await B.say('Mein Buch.'); await A.wait(800); await B.say('Wer hat Ihnen mein Buch gegeben?'); await A.m('Zlata. Den Schlüssel.');
  await A.wait(1100); await B.say('Sie kann meine Schrift nicht lesen.'); await A.wait(700); await B.say('Darum habe ich alles hineingeschrieben.'); await A.wait(1000);
  if (!F(G,'k3.n3.bato.awake')) await batoPart(A,'awake'); else await B.say('Dreimal. Ja. Das steht da, weil ich gezählt habe.'); }
async function batoPart(A,which){ var B=A.npc('bato'), G=A.G; if (F(G,'k3.n3.bato.'+which)) return B.say('Ich habe es gesagt. Ein Soldat.'); A.setFlag('k3.n3.bato.'+which); B.agitate(2400);
  if (which==='awake'){ await A.m('Sie waren wach, Bato. Sie haben am Fenster gestanden und mitgezählt.'); await A.wait(500); await B.say('Ich …'); await A.wait(800); await B.say('Es war dunkel. Wer im Dunkeln steht, sieht nichts.'); }
  else { await A.m('Es war kein Soldat. Es war ein Mädchen. Sie hat gerufen: Halo, ima li koga? An der Glocke lag ihr Bleistift.'); await A.wait(500); await B.say('Ein Mädchen …'); await A.wait(900); await B.say('Ein Mädchen hat keine Stimme, die über das Wasser geht.'); }
  if (F(G,'k3.n3.bato.awake') && F(G,'k3.n3.bato.girl') && !F(G,'k3.bato.uneasy')){ await A.wait(900); A.setFlag('k3.bato.uneasy'); B.agitate(4400); A.shake(160);
    var a=B.actor; if (a) B.place(Math.round(a.x)+1,Math.round(a.y),a.f);
    await B.say('Nein.'); await A.wait(700); await B.say('Ne …'); await A.wait(1000); await B.say('Es war ein Soldat. Ein Soldat läutet so.');
    // Prüfbericht K3: die beiden Belege verändern ihn – ein Riss im Leugnen und eine sichtbare Geste, die das Finale vorbereitet
    await A.wait(900); await A.m('Ihren Bleistift haben Sie aufgehoben. Am Morgen, an der Glocke.'); await A.wait(1000); await B.say('…'); await A.wait(900); await B.say('Ich habe ihn aufgehoben.');
    await A.wait(700); await A.m('Und Zlata gebracht.'); await A.wait(1200); await B.say('Ja.');
    await A.wait(900); A.sfx('lighter'); A.setFlag('k3.bato.lantern'); resync(A); await A.narrate('Er nimmt die Laterne vom Haken und zündet sie an. Mitten am Tag. Dann hängt er sie zurück, das Glas zum Wasser hin.');
    await A.wait(900); await A.m('Er flackert wie eine Kerze im Durchzug. Aber er hält fest. Noch.'); } }
// Analyse K3-B01: Liegen Dachfenster und Lichtfolge vor, rutscht Bato auch ohne die geordnete Nacht heraus; einzeln fragt er zurück, was fehlt
async function batoLight(A,which){ var G=A.G, B=A.npc('bato'); if (N(G,'a3_roof') && N(G,'a3_lightseq')) return batoSlip(A);
  if (which==='roof') return B.say('Meine Kammer hat ein Fenster. Na und? Wann soll da Licht gewesen sein?');
  return B.say('Läuten, Licht, Läuten. Wo soll das Licht gewesen sein?'); }
async function batoSlip(A){ var B=A.npc('bato'), G=A.G; if (N(G,'a3_thrice')) return B.say('Ich habe gesagt, was ich gesagt habe. Dreimal. Dann war Ruhe.');
  await A.m('In Ihrer Kammer war Licht. In der Nacht. Zwischen dem ersten und dem dritten Läuten.'); await A.wait(800);
  await B.say('Licht?'); await A.wait(600); await B.say('Ich habe es gleich wieder ausgemacht.'); await A.wait(500); await B.say('Wer nachts Licht macht, hat bald ein Loch im Fenster.');
  await A.wait(900); await B.say('Dreimal hat er geläutet, dann war Ruhe.'); A.note('a3_thrice'); A.setFlag('k3.bato.slip');
  await A.wait(1200); await A.m('Dreimal.'); }   // Analyse K3-B03 (P17): „Er hat mitgezählt“ ist der Schluss (a3_awake); der Spieler zieht ihn
async function talkBato(A){ var B=A.npc('bato'), G=A.G;
  if (A.isMala()) return batoMala(A);
  if (fin(G)) return B.say(F(G,'k3.fin.free')?'Ich warte, bis sie mich holt. Gehen Sie zu ihr.':'Ich warte. Ich habe gelernt zu warten.');
  if (A.first('!k3.bato.first')) await batoOpening(A);
  else if (d3(G) && A.first('!k3.bato.day')){ await B.say('Es ist Nacht. Sehen Sie das nicht?'); await A.wait(500); await B.say('Hochwasser. Bei Nacht fahre ich nicht.'); }
  await A.menuLoop(function(){ return [
    {t:'Was machen Sie hier?',topic:'Bato',once:'bt1',go:async function(A){ await B.say('Ich passe auf die Fähre auf. Bei Hochwasser reißt sie sich los, wenn keiner aufpasst.'); await A.wait(400); await B.say('Am Morgen hole ich die Ware von drüben. Mehl. Decken. Für die Dörfer.'); }},
    {t:'Welches Jahr haben wir?',topic:'Bato',once:'bt2',go:async function(A){ await B.say('Vierundneunzig. Januar.'); await A.wait(500); await B.say('Was fragen Sie so dumm?'); }},
    {t:'Da hinten steht eine Brücke.',topic:'Skela',once:'bt3',go:async function(A){ await B.say('Da steht nichts. Die Brücke ist seit dem Sommer weg.'); await A.wait(400); await B.say('Darum fahre ich ja.'); }},
    {t:'Wer hat geläutet?',topic:'Die Glocke',if:!F(G,'k3.bato.uneasy'),go:async function(A){ await B.say(A.cycle('btWho',['Ein Mann. Ein Soldat. Einer, der nachts nichts Gutes will.','Ich habe es doch gesagt. Ein Soldat.','Ein Soldat. Wer sonst läutet um Mitternacht.'])); }},
    {t:'Es war ein Mädchen.',topic:'Die Glocke',if:N(G,'a3_voice')&&!N(G,'a3_girl'),go:async function(A){ await B.say('Ein Mädchen läutet nicht um Mitternacht.'); }},
    {t:'Es war ein Mädchen. Mit einem Bleistift.',topic:'Die Glocke',if:N(G,'a3_girl')&&!F(G,'k3.n3.bato.girl'),go:function(A){ return batoPart(A,'girl'); }},
    {t:'Die Plane auf dem Ponton. Jela braucht sie.',topic:'Die Plane',if:R2(G)&&d3(G)&&A.hasNote('b3_tarp')&&!F(G,'k3.a.tarpOk'),go:async function(A){ if (!F(G,'k3.bato.uneasy')){ await B.say('Die Plane bleibt auf der Fähre. Morgen früh fahre ich.'); await A.wait(400); await A.m('Er glaubt noch, dass morgen früh eine Fähre fährt. Solange er das glaubt, bekomme ich sie nicht.'); return; } await batoTarp(A); }},
    {t:'Sie sind tot, Bato.',topic:'Bato',go:async function(A){ await A.wait(500); await B.say(A.cycle('btDead',['Was? Der Fluss ist zu laut.','Was sagen Sie? Ich höre nichts. Der Fluss.','Reden Sie lauter. Oder gehen Sie.'])); }},
    A.askOpt({ a3_lightroom:function(A){ return batoSlip(A); }, a3_awake:function(A){ return batoPart(A,'awake'); }, a3_girl:function(A){ return batoPart(A,'girl'); }, a3_book:function(A){ return bookShown(A); }, a3_asked:'Rajić. Am Sonntag. Mit Mehl. Er hat gefragt, ich habe gesagt: niemand. Was hätte ich sagen sollen? Es lag schon unter der Quitte.', a3_box:'Meine Kiste. Da ist mein Buch drin. Fassen Sie das nicht an.',
      a3_thrice:'Ja. Dreimal. Und dann war Ruhe. Was wollen Sie noch?', a3_soldier:'Ein Soldat. Ja.', a3_voice:'Eine Stimme? Bei dem Wasser hört man keine Stimme. Nur das Läuten.',
      a3_bell3:'Wer nachts läutet, kriegt keine Antwort. So ist das hier.', a3_pencil:'Ein Bleistift? Was soll mit einem Bleistift sein? Es ist Nacht.',
      a3_grave:'Unter der Quitte ist nichts. Nur Frost.', a3_slept:'Zlata schläft am Herd. Im Winter immer. Oben ist es zu kalt für sie.',
      a3_hut:'Die Hütte ist voll. Mehl und Decken, für die Dörfer. Morgen hole ich es.', a3_stumps:'Die Brücke. Im Sommer. Seitdem fahre ich, und keiner sagt danke.',
      a3_plaque:'Gebaut? Hier wird nichts gebaut. Hier ist Krieg.', a3_neighbor:'Achtundneunzig? Was soll achtundneunzig sein?', l3_survived:'Wer lebt? Wovon reden Sie? Es ist Nacht.',
      a3_morning:'Am Morgen. Am Morgen sehen wir weiter. Jetzt ist Nacht.', a3_roof:function(A){ return batoLight(A,'roof'); }, a3_lightseq:function(A){ return batoLight(A,'seq'); },
      a3_bato:'Ja, ich. Bato. Wer sonst.' },'Was? Ich verstehe Sie nicht. Der Fluss ist zu laut.'),
    {t:'(Gehen.)',bye:true,go:async function(A){ await B.say('Und läuten Sie nicht mehr.'); }}
  ]; });
  if (n2(G) && F(G,'k3.n2.batoTalk')) await zlataComes(A,'bato'); }
async function batoMala(A){ var B=A.npc('bato'), G=A.G; if (atGrave(G)) return B.say('Ich warte, Mädchen. Ich habe gelernt zu warten.'); return B.say('Gleich. Erst die Lebenden.'); }
// ---------------------------------------------------------------- Dritter Tag: Zlata
async function permission(A){ var Z=A.npc('zlata');
  await A.m('Gospođo Zlata. Darf ich ein Licht in Ihre Fenster halten? Von innen.'); await A.wait(500); await Z.say('Ein Licht? Wozu?');
  await A.wait(600); await A.m('Damit man es von drüben sieht. Von der Glocke aus.'); await A.wait(1300); await Z.say('…');
  await A.wait(800); await Z.say('Die Küche ist offen. Die Stube auch.'); await A.m('Und oben?'); await A.wait(1100); await Z.say('Oben.');
  await A.wait(900); await Z.say('Das war seine Kammer. Ich gehe da nicht mehr hinein.'); await A.wait(800); await Z.say('Die Leiter steht in der Küche. Wenn Sie hinaufwollen, gehen Sie allein.');
  A.setFlag('k3.z.window'); A.setFlag('k3.z.upstairs'); }
var LIGHT={ kitchen:['Ich gehe in die Küche und halte das Handy ans breite Fenster, die Lampe nach draußen. Hinter mir knackt der Herd.','Wieder die Küche. Das breite Fenster.'],
  stube:['Die Stube ist kalt und riecht nach Quitten. Ich halte das Licht ans tiefe, schmale Fenster, fast auf Kniehöhe.','Die Stube. Das tiefe, schmale Fenster.'],
  roof:['Die Leiter in der Küche, eine Luke, und oben die Kammer. Ein Bett, ein Stuhl, ein Haken für eine Laterne. Das Dachfenster ist so klein, dass meine Hand es fast verdeckt.','Wieder oben in der Kammer. Das kleine Fenster unter dem Dach.'] };
async function lightTest(A,pre){ var G=A.G;
  if (!d3(G)) return A.m(night(G)?'Nicht jetzt. Nicht in dieser Nacht.':'Wozu? Das ist vorbei.');
  if (N(G,'a3_roof')) return A.m('Das kleine Fenster unter dem Dach. Mala hat es erkannt. Mehr Licht braucht es nicht.');
  if (!N(G,'a3_bell3')) return A.m('Erst muss Mala an der Glocke hören, wie die Nacht war. Sonst weiß ich nicht, welches Licht sie suchen soll.');   // Analyse K3-B04
  if (!F(G,'k3.z.window')){ if (!zlataOut(G)) return A.m('Nicht ohne sie zu fragen. Es ist ihr Haus.'); await permission(A); }
  var c=pre||await A.choose([{t:'(Ins Küchenfenster.)',id:'kitchen',silent:true},{t:'(Ins Stubenfenster.)',id:'stube',silent:true},{t:'(Ins Dachfenster.)',id:'roof',silent:true},{t:'(Lassen.)',id:'no',bye:true,silent:true}],{title:'Das Licht'});
  if (!c||c==='no') return;
  var again=F(G,'k3.lt.'+c); A.setFlag('k3.lt.'+c); A.setFlag('k3.lit',c); resync(A); A.sfx('click');
  await A.m(LIGHT[c][again?1:0]); if (c==='roof' && !again){ await A.wait(500); await A.m('Hier hat er gestanden. Vielleicht.'); }
  if (!F(G,'k3.lp.'+c)) await A.m(A.cycle('ltNow',['Jetzt muss Mala von drüben hinsehen.','Mala sieht von drüben. Ich sehe nur das Fenster.']));
  else await A.m('Das Fenster hat sie schon gesehen. Es war es nicht.'); }
K3S.lightTest=lightTest;
async function lightDown(A,say){ if (!A.G.flags['k3.lit']) return; A.setFlag('k3.lit',null); resync(A); if (say) await A.m('Ich nehme das Handy vom Fenster und stecke es ein.'); }
K3S.lightDown=lightDown;
async function onSwitchL(A,who){ var G=A.G, lit=G.flags['k3.lit']; if (who!=='marko' || !d3(G) || !lit) return;
  if (lit==='roof' && N(G,'a3_roof')){ if (A.first('!k3.sl.fbRoof')){ await A.narrate('Drüben an der Glocke nickt Mala. Einmal, deutlich.'); await A.wait(500); await A.m('Das kleine Fenster unter dem Dach. Seine Kammer.'); } await lightDown(A,true); return; }
  if (F(G,'k3.lp.'+lit) && A.first('!k3.sl.fb.'+lit)){ await A.narrate('Drüben an der Glocke schüttelt Mala den Kopf. Nicht dieses Fenster.'); } }
async function girlRefusal(A){ var Z=A.npc('zlata'), n=(A.flag('k3.z.refusals')||0)+1; A.setFlag('k3.z.refusals',n); A.setFlag('k3.z.refused');
  if (n===1){ await A.wait(600); await Z.say('Was wollen Sie von ihr?'); await A.wait(1000); await Z.say('Sie gehört niemandem mehr.');
    await A.wait(900); await A.m('Nach ihr frage ich sie umsonst. Vielleicht nach dem, was damals hier war. Nach Dingen.'); return; }
  await Z.say(A.cycle('zlRef',['Ich habe es gesagt. Sie gehört niemandem.','Fragen Sie, was Sie wollen. Aber nicht nach ihr.','…'])); }
async function slept(A){ var Z=A.npc('zlata');
  await Z.say('Mein Mann ist tot. Seit fünf Jahren.'); await A.wait(700); await A.m('In der Nacht damals. Im Januar. Hat er etwas gehört?'); await A.wait(1200);
  await Z.say('Er hat oben geschlafen, in seiner Kammer. Ich unten am Herd. Im Winter immer.'); await A.wait(700);
  await Z.say('Er hat geschlafen. Er hatte einen tiefen Schlaf.'); await A.wait(900); await Z.say('Er hat nichts gehört.'); A.note('a3_slept'); }
async function hens(A){ var Z=A.npc('zlata'); A.sfx('hens');
  await Z.say('Die Hühner?'); await A.wait(600); await Z.say('Jeden Morgen lasse ich sie hinaus. Wenn es hell wird. Seit fünfzig Jahren.'); await A.wait(1000);
  await Z.say('Auch an dem Morgen.'); await A.wait(1200); await A.m('An welchem Morgen?'); await A.wait(1500);
  await Z.say('Am Morgen, als ich die Hühner rausließ.'); await A.wait(800); await Z.say('Im Schilf. Unten bei der Weide.'); await A.wait(1100); await Z.say('Mehr nicht.'); A.note('a3_morning'); }
async function pencil(A){ var Z=A.npc('zlata'), G=A.G; await A.wait(1000); await Z.say('…'); await A.wait(900); await Z.say('Wie kommen Sie darauf?');
  if (N(G,'a3_hut')) await A.m('Sie hat gezeichnet. Bei einer Kerze, in der Hütte drüben. Sie hat am Bleistift gekaut.'); else await A.m('Ich weiß es nicht. Deshalb frage ich.');
  await A.wait(1400); await A.narrate('Zlata sieht mich lange an. Dann geht sie ins Haus.'); await zlataFetch(A,1400,'drawer');
  await A.narrate('Sie kommt zurück. In der Hand ein Bleistift, kurz, angekaut, die Farbe abgeblättert.'); await A.wait(600);
  await Z.say('Bato hat ihn mitgebracht, als er morgens die Decken holte.'); await A.wait(800); await Z.say('Er lag an der Glocke.'); A.note('a3_pencil'); A.setFlag('k3.z.pencil');
  if (N(G,'a3_hut')){ await A.wait(1100); await Z.say('Sie haben mit jemandem geredet, der da war.'); await A.wait(900); await A.m('Ja.'); }
  await A.wait(900); await Z.say('Er gehört in die Schublade.'); await A.narrate('Sie steckt ihn in die Schürzentasche, wie etwas, das man nicht verlieren darf.'); }
// Ausbau P2: Batos Blechkiste im Schuppen (Schlüssel aus Zlatas Schublade), das Fährbuch
async function boxOpen(A,withKey){ var G=A.G; if (!d3(G) && !epi(G)) return A.m(night(G)?'Nachts gehe ich nicht in seinen Schuppen. Er steht ja darin.':'Nicht jetzt.');
  if (G.flags['k3.z.boxOpen']) return boxTake(A);
  if (!withKey){ await A.m('Ruder, ein Netz, die Wathose, die Laterne. Und unter der Ruderbank eine Blechkiste mit einem kleinen Vorhängeschloss.'); if (A.has('kljucic')) await A.m('Ich habe den Schlüssel von Zlata.'); else await A.m('Verschlossen. Zlata hat seine Sachen. Vielleicht auch seine Schlüssel.'); return; }
  A.sfx('click'); A.setFlag('k3.z.boxOpen'); A.rebuild(); await A.m('Der kleine Schlüssel passt. Das Schloss geht auf, als hätte es gewartet. In der Kiste: ein Heft in Wachstuch, ein Foto von einer Fähre mit Leuten darauf, eine Pfeife.');
  await boxTake(A); }
async function boxTake(A){ var G=A.G; if (!G.flags['k3.z.boxOpen']) return A.m('Die Kiste ist zu.'); if (A.has('knjiga_skele')||G.flags['k3.z.bookTaken']) return A.m('Das Foto und die Pfeife bleiben in der Kiste. Das Heft habe ich.');
  A.give('knjiga_skele'); A.setFlag('k3.z.bookTaken'); A.sfx('paper'); await A.m('Das Heft. „Knjiga skele.“ Fährbuch. Vorn steht 1976, hinten 1998. Ich nehme es mit. Das Foto und die Pfeife lasse ich liegen.');
  if (A.malaHere()) await A.g('Lies es. Aber nicht hier, vor ihm.'); else if (G.malaOn){ await A.wait(400); await A.m('Mala wartet drüben an der Glocke. Ich lese es da.'); } }
async function boxKey(A){ var Z=A.npc('zlata'), G=A.G; if (A.has('kljucic')||G.flags['k3.z.boxKey']) return Z.say('Den Schlüssel haben Sie. Mehr Schlüssel habe ich nicht.');
  await A.m('Im Schuppen steht Batos Blechkiste. Mit einem kleinen Schloss. Haben Sie den Schlüssel?'); await A.wait(1200); await Z.say('Seine Kiste.'); await A.wait(800); await Z.say('Ich habe nie hineingesehen. Ich kann seine Schrift nicht lesen. Er hat wie ein Arzt geschrieben.');
  await A.wait(900); await Z.say('Der Schlüssel liegt in der Schublade. Bei den anderen Sachen.'); await A.wait(1300); await A.narrate('Sie sieht mich lange an. Dann geht sie ins Haus.'); await zlataFetch(A,1500,'drawer');
  await A.narrate('Sie kommt mit einem kleinen Schlüssel an einer Schnur zurück und legt ihn mir in die Hand.'); await Z.say('Nehmen Sie.'); await A.wait(700); await Z.say('Und sagen Sie mir nicht, was drinsteht.'); await A.wait(900); await Z.say('Oder doch. Später. Wenn ich frage.');
  A.give('kljucic'); A.setFlag('k3.z.boxKey'); A.sfx('keyDrop');
  if (G.malaOn && A.malaHere()){ await A.wait(700); await A.g('Sie hat ihn siebzehn Jahre nicht umgedreht.'); } }
// Ausbau N5: Zlata entscheidet über den Bleistift, je nachdem, was Marko ihr über die sagt, die das Mädchen suchen.
// Kanon 11/2026: Marko weiß von keiner Mutter. Die wahre Antwort ist „Ein Grab ohne Namen“ (l3_twosearches): Wer sie sucht, sucht einen anderen Namen.
M.K3ASK=M.K3ASK||{};
M.K3ASK.pencil=async function(A){ await A.m('Soll ich ihr sagen, dass dich vielleicht einer sucht? Ich weiß es ja nicht.'); await A.wait(800); await A.g('Sag ihr, was du denkst.'); await A.wait(600); await A.g('Sie hat mich gewaschen. Sie darf es wissen.'); A.setFlag('k3.x.pencilOk'); };
var PENCIL_TRUE='Ich weiß es nicht. Aber wenn sie einer sucht, sucht er einen anderen Namen.';
async function pencilAsk(A){ var Z=A.npc('zlata'), G=A.G, ts=N(G,'l3_twosearches');
  await A.m('Der Bleistift. Darf ich ihn mitnehmen?'); await A.wait(1200); await Z.say('Traži li je neko?'); await A.m('„Sucht sie jemand?“');
  function opts(){ var L=[]; if (ts) L.push({t:PENCIL_TRUE,id:'true'}); L.push({t:'Ich suche sie.',id:'me'}); L.push({t:'Ich weiß es nicht.',id:'no'}); return L; }
  var o=[]; if (M.k3AskOpt){ var ak=M.k3AskOpt(A,'pencil'); if (ak){ ak.silent=true; o.push(ak); } }
  var c=await A.choose(o.concat(opts()),{title:'Zlata'});
  if (c!=='true' && c!=='no' && c!=='me'){ if (M.K3ASK.pencil) await M.K3ASK.pencil(A); c=await A.choose(opts(),{title:'Zlata'}); }
  if (c==='me'){ await A.wait(1100); await Z.say('Vi niste njen.'); await A.m('„Sie gehören nicht zu ihr.“'); await A.wait(800); await Z.say('Onda ostaje ovdje.'); await A.m('„Dann bleibt er hier.“'); A.setFlag('k3.x.pencilNo'); return; }
  if (c==='no'){ await A.wait(1000); await Z.say('Onda ostaje ovdje.'); await A.m('„Dann bleibt er hier.“'); await A.wait(600); await Z.say('Dok ne pita neko ko zna.'); await A.m('„Bis einer fragt, der es weiß.“'); A.setFlag('k3.x.pencilNo'); return; }
  if (M.k3Skipped && !(M.k3Asked && M.k3Asked(A,'pencil'))) await M.k3Skipped(A,'pencil');
  await A.m('Hier kannte sie keiner anders als Mala. Wenn sie jemand sucht, dann unter ihrem richtigen Namen. Und so findet er dieses Grab nie.'); await A.wait(1800); await Z.say('…'); await A.wait(1200);
  await Z.say('Pisala sam. Jednom.'); await A.m('„Ich habe geschrieben. Einmal.“ Mehr sagt sie nicht dazu.'); await A.wait(900);
  await A.narrate('Zlata geht ins Haus.'); await zlataFetch(A,1400,'drawer'); await A.narrate('Sie kommt zurück und legt mir den Bleistift in die Hand. Kurz, angekaut, die Farbe abgeblättert.');
  await Z.say('Za onoga ko je traži.'); await A.m('„Für den, der sie sucht.“'); A.give('olovka_mala'); A.setFlag('k3.z.pencilGiven'); A.sfx('keyDrop'); await A.wait(600); await Z.say('Ne za vas.'); await A.m('„Nicht für Sie.“'); await A.m('Nicht für mich. Bis der kommt.');
  if (G.malaOn && A.malaHere()){ await A.wait(900); await A.g('Zeig ihn mir. Später. Nicht hier.'); } }
async function alive(A){ var Z=A.npc('zlata'); if (F(A.G,'k3.z.alive')) return Z.say('Ich habe es gesagt. Mehr nicht.');
  await A.m('Sie hat noch gelebt, als Sie sie gefunden haben.'); await A.wait(2400); await A.narrate('Zlata sagt lange nichts. Die Hühner picken um ihre Gummistiefel.'); await A.wait(2000);
  await Z.say('Ja.'); await A.wait(1000); await Z.say('Im Schilf. Sie hat noch gelebt.'); await A.wait(1500); await A.m('Und dann?'); await A.wait(1200);
  await Z.say('Mehr nicht.'); await A.wait(800); await Z.say('Ich habe ihr etwas versprochen.'); A.note('a3_alive'); A.setFlag('k3.z.alive'); }
async function tellAwake(A){ var G=A.G, Z=A.npc('zlata');
  if (F(G,'k3.z.tellOk')){ await A.m('Ich will es ihr sagen. Mala hat gesagt: Sag es ihr. Auch ihr.'); await A.wait(700); await A.m('Aber nicht so, zwischen Hühnern und Tür. Heute Nacht. Wenn sie selbst erzählt hat.'); return; }
  if (M.k3Asked && M.k3Asked(A,'zlata_awake')){ await A.m('Mala hat den Kopf geschüttelt. Ich lasse es. Heute.'); return; }
  await A.m('Zlata. Ihr Mann …'); await A.wait(1200); await Z.say('Ja?'); await A.wait(1000); await A.m('Nichts. Entschuldigung.'); await A.wait(700);
  await A.m('Das entscheide ich nicht allein. Nicht ohne Mala.'); }
M.K3ASK=M.K3ASK||{};
M.K3ASK.zlata_awake=async function(A){ var G=A.G;
  if (G.pos.mala.room==='skela_d' && A.room && A.room.id==='skela_l'){ await A.narrate('Soll ich ihr sagen, dass er wach war? Ich sehe über den Fluss. Mala steht drüben an der Glocke, klein und hell.'); await A.wait(700);
    await A.narrate('Zlata steht neben mir. Ich kann nicht rufen. Ich halte zwei Finger hoch: Soll ich?'); await A.wait(1700);
    await A.narrate('Drüben schüttelt Mala den Kopf. Langsam, einmal nach links, einmal nach rechts.'); await A.wait(900); await A.m('Dann nicht. Heute nicht.'); A.setFlag('k3.z.askSign'); return; }
  await A.g('Lass ihr ihren Mann.'); await A.wait(800); await A.g('Heute noch.'); A.setFlag('k3.z.askSign'); A.setFlag('k3.z.signSaid'); };
M.k3DekaMala=async function(A){ var G=A.G;
  if (F(G,'k3.mala.deka')) return A.g(A.cycle('dekaG2',['Die Decke. Ich war noch da. Nach dem Fluss.','Sie riecht nach Diesel. Und nach Rauch. Nach ihrem Herd.','Gib sie ihr zurück. Sie hat nicht mehr viele.']));
  A.setFlag('k3.mala.deka');
  await A.g('…'); await A.wait(1000); await A.g('Die riecht nach Diesel.'); await A.wait(900); await A.g('Nach unserem Lastwagen.'); await A.wait(1300);
  await A.memory({title:'Nachhall – die Decke',tint:'ghost',draw:M.mem&&M.mem.k3_blanket,lines:['Graue Wolle, ein schwarzer Streifen. Mehlstaub in den Fasern, Diesel, Rauch.','Ein Mädchen in dieser Decke, an einem Herd.','Sie zittert.']});
  await A.wait(900); await A.g('Ein Mädchen in dieser Decke, an einem Herd. Sie zittert.'); await A.wait(2300);
  await A.g('Ich war noch da, Marko.'); await A.wait(1000); await A.g('Nach dem Fluss war ich noch da.'); A.note('a3_blanket');
  if (A.marko){ await A.wait(900); await A.m('An einem Herd.'); await A.wait(600); await A.g('Ich weiß nicht, an welchem. Ich weiß nur, dass er warm war.'); } };
async function giveDeka(A){ var G=A.G, Z=A.npc('zlata'); if (F(G,'k3.z.deka') || !zlataOut(G)) return false;
  await Z.say('Čekajte.'); await A.m('„Warten Sie.“'); await A.wait(500); await A.narrate('Sie geht ins Haus.'); await zlataFetch(A,1300);
  await A.narrate('Sie kommt mit einer grauen Decke zurück, über dem Arm, wie Wäsche.'); await A.wait(500);
  await Z.say('Uzmite deku. Hladno je kod vode.'); await A.m('„Nehmen Sie eine Decke. Am Wasser ist es kalt.“');
  A.give('deka'); A.note('a3_fromzlata'); A.setFlag('k3.z.deka');
  await A.wait(600); await A.m('Graue Armeewolle mit einem schwarzen Streifen. Sie riecht nach Holzrauch.'); await A.m('Hvala.'); await Z.say('Bringen Sie sie wieder.'); return true; }
async function talkZlata(A){ var Z=A.npc('zlata'), G=A.G;
  if (A.isMala()) return A.g(atGrave(G)?'Sie hört mich nicht. Sie hat mich nie gehört. Sie hat mich gehalten.':'Sie hört mich nicht.');
  if (n2(G)) return Z.say('Sutra. Danju.');
  if (fin(G)) return Z.say(F(G,'k3.fin.free')?'Ich habe alles gesagt. Jetzt bin ich leer. Gehen Sie zum Baum, wenn Sie wollen. Ich bleibe an der Tür.':'…');
  if (epi(G)) return Z.say(F(G,'k3.e.mothers')?'Kommen Sie wieder. Im Sommer, wenn die Quitten gelb sind.':'Gehen Sie zu ihr. Die Frau vom Amt wartet.');
  await A.menuLoop(function(){ return [
    {t:'Gab es hier eine Mala?',topic:'Mala',once:'zlS1',go:async function(A){ await A.wait(1000); await Z.say('…'); await A.wait(1200); await Z.say('Ja. Es gab eine Mala.'); A.setFlag('k3.z.yes'); }},
    {t:'Was ist mit ihr geschehen?',topic:'Mala',if:F(G,'k3.z.yes')&&!F(G,'k3.z.alive'),go:function(A){ return girlRefusal(A); }},
    {t:'Und Ihr Mann? Hat er in der Nacht etwas gehört?',topic:'Der Fährmann',if:!N(G,'a3_slept'),go:function(A){ return slept(A); }},
    {t:'(Nach den Hühnern fragen.)',topic:'Die Hühner',if:!N(G,'a3_morning'),go:function(A){ return hens(A); }},
    {t:'Was lag morgens an der Glocke?',topic:'Der Bleistift',if:(N(G,'a3_slept')||F(G,'k3.z.refused'))&&!N(G,'a3_pencil'),go:function(A){ return pencil(A); }},
    {t:'Der Bleistift. Darf ich ihn mitnehmen?',topic:'Der Bleistift',if:N(G,'a3_pencil')&&!A.has('olovka_mala')&&!F(G,'k3.z.pencilGiven'),go:function(A){ return pencilAsk(A); }},
    {t:'Batos Kiste im Schuppen. Haben Sie den Schlüssel?',topic:'Der Schlüssel',if:(N(G,'a3_box')||F(G,'k3.z.boxSeen'))&&!A.has('kljucic')&&!F(G,'k3.z.boxKey'),go:function(A){ return boxKey(A); }},
    {t:'Darf ich ein Licht in Ihre Fenster halten?',topic:'Die Lichtprobe',if:N(G,'a3_bell3')&&!F(G,'k3.z.window'),go:function(A){ return permission(A); }},
    {t:'(Ihr sagen, dass Bato wach war.)',topic:'Der Fährmann',if:N(G,'a3_awake'),silent:true,go:function(A){ return tellAwake(A); }},
    N(G,'a3_awake')&&M.k3AskOpt?(function(o){ if (o) o.topic='Der Fährmann'; return o; })(M.k3AskOpt(A,'zlata_awake')):null,
    A.askOpt({ l3_survived:function(A){ return alive(A); }, a3_awake:function(A){ return tellAwake(A); }, a3_thrice:function(A){ return tellAwake(A); },
      a3_blanket:'Eine Decke ist eine Decke. Wir hatten damals viele.', a3_fromzlata:'Sie gehört Ihnen nicht. Bringen Sie sie wieder.', a3_pencil:function(A){ return F(A.G,'k3.z.pencilGiven')?Z.say('Für den, der sie sucht. Ich habe es gesagt.'):Z.say('Er gehört in die Schublade. Nicht in Ihr Buch.'); }, a3_mypencil:'Für den, der sie sucht. Nicht für Sie.', a3_box:function(A){ return boxKey(A); }, a3_book:async function(A){ await Z.say('Was steht drin?'); await A.wait(900); await A.m('Dass er dreimal gezählt hat. Und nicht gefahren ist.'); await A.wait(1500); await Z.say('…'); await A.wait(900); await Z.say('Ich habe nicht gefragt. Sie haben es gesagt.'); A.setFlag('k3.z.bookTold'); }, a3_asked:'Rajić hat gefragt? Am Sonntag? Bato hat gesagt: niemand. Zu mir hat er gesagt: Ein Fahrer wollte Mehl.', a3_donor:'Rajić auf der Tafel? Dann hat er mehr gezahlt als alle aus Skela zusammen.', v3_letter:'Ein Brief an einen Bruder. Ich habe auch einen geschrieben. Einmal.',
      a3_lightroom:'Oben? Da hat er geschlafen. Petroleum hatten wir. Strom nicht.', a3_roof:'Seine Kammer. Ich gehe da nicht mehr hinein.', a3_grave:'Das ist ihr Beet. Mehr sage ich nicht.',
      a3_morning:'Ich habe es gesagt. Am Morgen. Mehr nicht.', a3_alive:'Mehr nicht. Ich habe es versprochen.', photo_full:'Das ist ein Kind. Ich kenne keine Kinder mehr.', k3_c_bus:'Jede Mutter sucht ein Kind.', k3_c_mala:'Mala. Mehr hat sie nicht gesagt. Mehr habe ich nicht gefragt.',
      l3_onetrail:'Mala. Wie jede. Ich habe nie nach einem anderen Namen gefragt. Sie war so müde.', l3_twosearches:'Ich habe einmal geschrieben. Einmal reicht, wenn keiner antwortet.', v3_mala:'Mala. Wie jede.', a3_soldier:'Soldaten? Hier waren keine Soldaten. Nur Hochwasser.',
      a3_bato:'Bato ist tot. Seit fünf Jahren liegt er oben auf dem Friedhof, bei seiner Mutter.', a3_voice:'Eine Stimme? Ich habe am Herd geschlafen. Ich habe nichts gehört.',
      a3_hut:'Die Hütte drüben. Da lag die Ware für die Dörfer. Mehl, Decken.', a3_stumps:'Die alte Brücke. Seit dem Sommer dreiundneunzig nur noch Steine.',
      v3_part1:'Ein Lastwagen? Die kamen damals oft, mit Mehl. Am Morgen hat Bato die Ware geholt.', a3_neighbor:'Seit achtundneunzig. Seitdem läutet keiner mehr.' },'Das weiß ich nicht. Oder ich will es nicht wissen.'),
    {t:'Danke.',bye:true,go:async function(A){ await Z.say(A.cycle('zlBye',['Passen Sie auf. Die Brücke ist glatt bei Frost.','Gehen Sie. Ich habe Hühner.'])); }}
  ].filter(Boolean); }); }
// ---------------------------------------------------------------- Finale: Ankunft der Fähre am linken Ufer (Zwischenstand 2), dann Zlata (Zwischenstand 3)
async function landing(A){ var G=A.G; G.flags['mala.lock']=true;
  try{ A.music('k3_fin'); A.setFlag('k3.fin.ferry','left'); resync(A); A.sfx('ferryCreak');
    await A.narrate('Unten am Steg legt die Fähre an, ohne ein Geräusch. Nur das Seil knarrt, das es nicht gibt.'); await A.wait(900);
    if (A.mala){ A.mala.visible=true; A.mala.fadeIn=A.gt; } await A.wait(900);
    await A.narrate('Mala steigt aus. Sie steht am Steg, die Dose in beiden Händen, und sieht zurück über das Wasser, zur Glocke.');
    await A.wait(1600); await A.g('Darum die Glocken.'); await A.wait(1500); await A.g('Ich habe geläutet, und keiner kam.');
    await A.wait(1700); await A.m('Heute ist einer gekommen.');
    A.note('l3_bells'); A.setFlag('k3.fin.crossed'); delete G.flags['mala.noSwitch']; resync(A);
    var b=ap('bato',[340,118,'L']); A.spawn({id:'bato',ch:'bato',x:b[0],y:b[1],f:b[2]||'L',name:'Bato',ghost:true,reveal:true,idle:'lamp',speechY:50});
    await A.wait(1200); await A.narrate('Bato bindet die Fähre fest. Er geht in seinen Schuppen und hängt die Laterne an den Haken, wie jeden Abend seit vierzig Jahren.');
  } finally { G.flags['mala.lock']=false; }
  await M.k3Checkpoint(A,2);
  await finZlata(A); }
async function finZlata(A){ var G=A.G; if (!A.room || A.room.id!=='skela_l') await A.goto('skela_l',{noEnter:true}); G.flags['mala.lock']=true;
  var V=A.npc('vlado'), K=A.npc('kata');
  try{ if (A.active!=='marko') await A.switchTo('marko');
    if (!F(G,'k3.fin.zvono')){ var door=sl('house_door',[200,120,'B']);
      if (!A.npc('zlata').actor) A.spawn({id:'zlata',ch:'zlata',x:door[0],y:door[1],f:'R',name:'Zlata',idle:'lamp',speechY:42});
      var Z=A.npc('zlata'); A.set('zlataLamp',true); A.rebuild(); A.sfx('door'); await A.wait(800);
      await A.narrate('Die Haustür geht auf. Zlata, den Mantel über dem Nachthemd, die Petroleumlampe in der Hand. Sie geht zum Schuppen, schnell, wie eine Junge.');
      var sh=sl('shed',[330,120,'B']); await Z.walk(sh[0]-26,sh[1]+3); await Z.face('R');
      await (M.k3Close?M.k3Close(A,'laterne',async function(){ await A.wait(900); await Z.say('Zvono.'); await A.wait(800); await A.m('„Die Glocke.“'); }):(async function(){ await A.wait(900); await Z.say('Zvono.'); await A.wait(800); await A.m('„Die Glocke.“'); })()); A.setFlag('k3.fin.zvono');   // Nahaufnahme (97_k3_nah.js)
      // Prüfbericht K3: hat Marko schon am Samstag nachts geläutet, hat Zlata das gehört – dann zählt, dass es diesmal dreimal war, wie damals
      await A.wait(1100); if (G.flags['k3.n2.rings']){ await Z.say('Čula sam zvono. Tri puta. Kao tada.'); await A.m('„Ich habe die Glocke gehört. Dreimal. Wie damals.“'); }
      else { await Z.say('Čula sam zvono. Noću. Prvi put od tada.'); await A.m('„Ich habe die Glocke gehört. In der Nacht. Zum ersten Mal seitdem.“'); }
      await A.wait(1500); await A.narrate('Sie hebt die Lampe. Das Licht fällt auf Vlado. Er nimmt die Mütze ab.');
      await A.wait(1100); await Z.say('Vi ste je doveli.'); await A.m('„Sie haben sie gebracht.“'); await A.wait(1500);
      await V.say('Ja sam je ostavio.'); await A.m('„Ich habe sie stehen lassen.“'); await A.wait(1900); await A.narrate('Zlata sieht ihn lange an. Sie sagt nichts dazu. Sie stellt die Lampe auf den Holzstoß, damit sie beide Hände frei hat.'); }
    if (!F(G,'k3.fin.story')) await zlataStory(A);
    if (!F(G,'k3.fin.told')) await tellZlata(A);
    if (!F(G,'k3.fin.oven')) await ovenMemory(A);
    if (!F(G,'k3.fin.free')) await leashFree(A);
  } finally { G.flags['mala.lock']=false; }
  await M.k3Checkpoint(A,3); }
K3S.finZlata=finZlata;
async function zlataStory(A){ var Z=A.npc('zlata'), V=A.npc('vlado'), G=A.G;
  await A.wait(900); await Z.say('Ich habe ihr etwas versprochen.'); await A.wait(1300); await Z.say('Heute läutet die Glocke. Dann sage ich es.'); await A.wait(1500); A.music('k3_duh');
  await Z.say('Am Vormittag hat sie einmal die Augen aufgemacht.'); await A.wait(1100);
  await Z.say('Ich habe gefragt: Kako se zoveš, dušo?'); await A.m('„Wie heißt du, Liebes?“'); await A.wait(1300); await Z.say('Mala.'); await A.wait(1000); await Z.say('Sie hat gesagt: Mala.');
  await A.wait(1500); await Z.say('Sie hat gefragt, wie spät es ist. Und gesagt: Mali čeka.'); await A.m('„Der Kleine wartet.“'); await A.wait(2000);
  // Kanon 11/2026: „Mali čeka“ bleibt unerklärt. Zlata denkt an einen Bruder, ein Kind; Marko weiß es nicht, Mala auch nicht.
  await A.narrate('Ich sehe zu Mala hinüber. Sie sieht auf den Boden.'); await A.wait(1000); await Z.say('Ich habe gedacht, sie hat einen kleinen Bruder. Oder ein Kind. Mit siebzehn, im Krieg, das gab es.');
  await A.wait(1200); await Z.say('Ich habe nie erfahren, wer. Siebzehn Jahre habe ich an ihn gedacht. An einen, den ich nicht kenne.');
  await A.wait(1600); await Z.say('Dann hat sie gebeten: Sagt es keinem. Ich will selbst nach Hause kommen. Nicht als Nachricht.');
  await A.wait(1500); await Z.say('Ich habe es versprochen. Bato auch.');
  // Nachtrag 11/2026: woran sie starb – ein Bild, keine Erklärung (passt zu „Jemand reibt meine Hände“ im Erinnerungsbild)
  await A.wait(1700); await Z.say('Sie hat die ganze Nacht im Schilf gelegen. Im Januar.'); await A.wait(1400);
  await Z.say('Ich habe ihre Hände gerieben, bis sie rot waren. Außen ist sie warm geworden.'); await A.wait(1300); await Z.say('Innen nicht mehr.');
  await A.wait(1800); await Z.say('Am Samstag ist sie gestorben. Am Herd, in die Decken gewickelt.');
  await A.wait(1900); await A.narrate('Vlado hält sich an Katas Arm fest. Oder sie sich an seinem.'); A.setFlag('k3.fin.story'); }
async function tellZlata(A){ var Z=A.npc('zlata'), G=A.G;
  await A.wait(1300); await Z.say('Das ist alles. Jetzt habe ich es gebrochen.'); await A.wait(1500);
  if (A.npc('bato').actor) await A.narrate('Am Schuppen steht Bato, die Laterne am Haken. Er hört zu. Zlata sieht ihn nicht.');
  for (var i=0;i<20;i++){
    var c=await A.choose([{t:'Zlata. Bato war wach.',id:'tell'},{t:'(Mala ansehen.)',id:'look',silent:true},{t:'(Schweigen.)',id:'quiet',silent:true}],{title:'Zlata'});
    if (c==='tell') break;
    if (c==='look'){ if (F(G,'k3.z.tellOk')) await A.g('Sag es ihr. Auch ihr.'); else { await A.narrate('Mala sieht mich an. Dann nickt sie. Einmal.'); await A.g('Jetzt. Sie hat ihr Stück gesagt. Sag du deins.'); } continue; }
    await A.wait(1800); await A.narrate(A.cycle('tzQ',['Der Fluss. Die Lampe zischt. Niemand sagt etwas.','Zlata wartet. Sie weiß nicht, worauf.','Bato am Schuppen hat die Mütze abgenommen.'])); }
  await A.wait(600); await A.m('In der Nacht. Er hat oben am Fenster gestanden. Er hat Licht gemacht und es wieder ausgemacht. Er hat mitgezählt. Dreimal.');
  await A.wait(2100); await Z.say('Bato war wach?'); await A.wait(2500);
  await A.narrate('Sie dreht sich zum Schuppen. Sie sieht ihn nicht. Sie sieht genau dorthin, wo er steht.');
  await A.wait(1600); await Z.say('Dann hat er es siebzehn Jahre allein getragen.'); await A.wait(1300); await Z.say('Der Dummkopf.'); A.setFlag('k3.fin.told');
  var B=A.npc('bato'); if (B.actor){ await A.wait(1000); B.mood('sad'); await A.narrate('Bato senkt den Kopf. Die Laterne am Haken schaukelt, ohne Wind.'); } }
async function ovenMemory(A){ await A.wait(1700); await A.g('Marko.'); await A.wait(900); await A.g('Ich erinnere mich.'); await A.wait(700); A.sfx('stoveFire'); await A.wait(500); A.sfx('radioPips');
  await A.memory({title:'Erinnerung – der Ofen',tint:'memory',draw:M.mem&&M.mem.k3_oven,lines:['Ein Herd. Jemand reibt meine Hände, fest, als wären sie Wäsche.','Decken, die nach Diesel riechen. Unsere Decken.','„Kako se zoveš, dušo?“ – „Mala.“ Mehr sage ich nicht. Ich weiß nicht mehr, warum.','„Mali čeka.“ Einer wartet auf mich. Ich sehe sein Gesicht nicht.','„Sagt es keinem. Ich will selbst nach Hause kommen.“','Im Radio sagt einer die Uhrzeit. Ich höre nicht mehr, welche.']});
  A.note('l3_oven'); A.setFlag('k3.fin.oven'); await A.wait(1700); await A.g('Samstag.'); await A.wait(1400); await A.m('Samstag.');
  await A.wait(1300); await A.m('Mali čeka. Wer ist der Kleine?'); await A.wait(1600); await A.g('Ich weiß es nicht.'); await A.wait(900); await A.g('Ich weiß nur, dass er wartet. Immer noch.'); }
async function leashFree(A){ var G=A.G; await A.wait(1600); if (G.pos.mala.room==='skela_l') await A.switchTo('mala');
  await A.wait(1900); await A.narrate('Der Faden zwischen Mala und Zlata wird lose. Er hebt sich, wie ein Haar im Wasser, und treibt fort, flussab.');
  A.setFlag('k3.fin.free'); A.sfx('shimmer'); A.rebuild(); await A.wait(2100);
  await A.g('Weg.'); await A.wait(1200); await A.g('Es zieht nichts mehr.'); await A.wait(1500); await A.g('Zum ersten Mal seit dem Fluss.');
  await A.wait(1500); A.music(''); var gr=sl('grave',[408,124,'L']); await A.walkG(gr[0],gr[1]); await A.faceG(gr[2]||'L');
  await (M.k3Close?M.k3Close(A,'quitte',async function(){ await A.narrate('Sie geht zum Quittenbaum. Unter dem Baum bleibt sie stehen.'); await A.wait(600); }):(async function(){ await A.narrate('Sie geht zum Quittenbaum. Unter dem Baum bleibt sie stehen.'); await A.wait(600); })());   // Nahaufnahme (97_k3_nah.js)
  var Z=A.npc('zlata'), zp=ap('zlata',[196,124,'L']); if (Z.actor) Z.walk(zp[0],zp[1]);
  await A.wait(1000); await A.switchTo('marko'); await A.narrate('Zlata geht zurück zu ihrer Tür und hebt die Lampe nicht mehr. Vlado und Kata bleiben am Holzstoß stehen. Keiner sagt etwas.'); }
// ---------------------------------------------------------------- Am Grab: fragen statt versprechen, die Entscheidung, das neue Band (Zwischenstand 4)
async function graveTalk(A){ var G=A.G;
  if (!F(G,'k3.fin.atGrave')){ A.setFlag('k3.fin.atGrave'); await A.narrate('Ich stelle mich neben sie. Unter dem Quittenbaum riecht es nach Erde und nach den letzten Quitten.'); await A.wait(1600); }
  await A.menuLoop(function(){ return [
    {t:'Ich bringe dich nach Hause. Wie versprochen.',go:async function(A){ var n=(A.flag('k3.fin.promised')||0)+1; A.setFlag('k3.fin.promised',n); await A.wait(1000);
      if (n===1){ await A.g('Schon wieder.'); return; } if (n===2){ await A.g('Wie versprochen. Wem?'); await A.wait(700); await A.g('Nicht mir.'); return; }
      await A.wait(800); await A.narrate('Mala sagt nichts. Sie liest ihren Namen auf dem Brett, als müsste sie ihn lernen.'); }},
    {t:'Was willst du?',go:async function(A){ await graveAsk(A); return 'bye'; }},
    {t:'(Nichts sagen.)',silent:true,go:async function(A){ await A.wait(1900); await A.narrate(A.cycle('grQ',['Lange sagt keiner etwas. Der Fluss. Im Stall gackert ein Huhn, das schlecht träumt.','Eine Quitte fällt ins Gras. Mala sieht hin. Ich auch.','Hinter uns zischt Zlatas Lampe. Sonst nichts.'])); await A.wait(1200); }},
    M.hintTalkOpt?M.hintTalkOpt(A):null,
    {t:'(Noch nicht.)',bye:true,silent:true,go:async function(A){ await A.wait(600); await A.g('Ich bin hier.'); }}
  ].filter(Boolean); }); }
async function graveAsk(A){ var G=A.G; A.setFlag('k3.fin.ask'); G.flags['mala.lock']=true;
  try{ await A.wait(1600); await A.g('Du fragst.'); await A.wait(1000);
    var pr=G.flags['k3.p.promise']; if (pr==='a') await A.g('Du hast es versprochen. Schnell.'); else if (pr==='c') await A.g('Das hier ist meins. Auch wenn es falsch ist.'); else await A.g('Jetzt ist Zeit.');
    // Kanon 11/2026: Sie will wissen, wer sie war, bevor jemand über ihr Grab entscheidet
    await A.wait(1700); await A.g('Ich will wissen, wer ich war.'); await A.wait(1000); await A.g('Bevor einer über mein Grab entscheidet. Bevor einer ein anderes Brett hinstellt oder dieses wegnimmt.'); await A.wait(900); await A.m('Wer du warst.');
    await A.wait(1400); await A.g('Und wenn mich einer sucht, soll er alles wissen. Auch das mit dem Seil. Auch, dass ich gesagt habe: Sag es keinem.'); await A.wait(900); await A.m('Alles.');
    await A.wait(1400); await A.narrate('Sie sieht zum Schuppen, wo Bato steht und wartet.'); await A.wait(800); await A.g('Und ihn bringe ich hinüber.');
    await A.wait(2600); await A.g('Mich hält nichts mehr. Ich könnte gehen. Heute Nacht noch.');
    await A.wait(2400); await A.g('Ich will noch nicht. Ich will meinen Namen hören. Und wissen, wer wartet. Und mit dir mitkommen, wohin du jetzt fährst.');
    await A.wait(1200); await A.g('Aber das ist nicht nur meins. Wenn ich bei dir bin, tut dir der Kopf weh. Manchmal mehr.');
    await A.wait(1400); await A.g('Willst du das?');
    var c=await A.choose([{t:'Ja.',id:'a'},{t:'Ja. Und wenn es zu schwer wird, sagen wir es.',id:'b'},{t:'Frag mich in München noch mal.',id:'c'}],{title:'Mala'});
    if (c!=='a'&&c!=='b'&&c!=='c') c='a'; A.setFlag('k3.fin.consent',c);
    if (c==='a'){ await A.wait(600); await A.g('Einfach so?'); await A.wait(800); await A.m('Nein. Aber ja.'); }
    else if (c==='b'){ await A.wait(600); await A.g('Beide.'); await A.wait(700); await A.m('Beide.'); }
    else { await A.wait(600); await A.g('Das mache ich.'); await A.wait(800); await A.m('Dann ja. Bis München.'); }
    await A.wait(1600); A.setFlag('k3.fin.bond'); A.music('k3_grob'); A.sfx('shimmer'); if (G.pos.mala.room==='skela_l') await A.switchTo('mala');
    await A.wait(1300); await A.narrate('Ein neuer Faden geht von ihr zu mir, heller als der alte. Er zieht nicht.');
    await A.wait(1600); await A.g('Den habe ich nicht festgemacht. Den haben wir gemacht.');
    await A.wait(1000); await A.m('Und wenn einer von uns nicht mehr will?'); await A.wait(900); await A.g('Dann reden wir. Wie heute.');
    await A.wait(1600); await A.g('In Split hast du mich gefragt, woran ich festgemacht bin. Ich habe gesagt: Wenn ich es wüsste, wäre es leichter.');
    await A.wait(900); await A.m('Und?'); await A.wait(1400); await A.g('Es ist nicht leichter. Aber es ist unseres.');
  } finally { G.flags['mala.lock']=false; }
  await A.wait(1600); await M.k3Checkpoint(A,4); await toLimbo(A); }
async function toLimbo(A){ var G=A.G; if (!A.room || A.room.id!=='skela_l') await A.goto('skela_l',{noEnter:true}); G.flags['mala.lock']=true; A.music('k3_duh');
  if (A.active!=='mala' && G.pos.mala.room==='skela_l') await A.switchTo('mala');
  var B=A.npc('bato'), bp=ap('bato',[340,118,'L']); await A.wait(900); await A.walkG(bp[0]-24,bp[1]+2); await A.faceG('R');
  await A.g('Bato.'); await A.wait(800); if (B.actor) await B.say('Ist es weit?'); await A.wait(600); await A.g('Nein. Nicht weit.'); await A.wait(500); await A.g('Komm.');
  await A.crossOpen(bp[0]+18,bp[1]+2,{w:18,h:74}); await A.g('Marko. Nimm meine Hand.');
  var c=await A.choose([{t:'(Ihre Hand nehmen.)',id:'take',silent:true},{t:'Wieder bis an den Rand?',id:'edge'}],{title:'',conv:false});
  if (c==='edge') await A.g('Bis an den Rand. Diesmal, weil ich es so will.');
  A.sfx('shimmer'); A.headache(1200); await A.fade(-8,1300); await A.crossClose(); await M.enterLimbo(A,'bato'); }
K3S.toLimbo=toLimbo;
// ---------------------------------------------------------------- Nach dem Laden in der Finalnacht (das Gerüst ruft das auf, sobald k3.fin.drive gesetzt ist)
M.k3FinResume=async function(A){ var G=A.G; G.flags['mala.lock']=false;
  if (F(G,'k3.a.limbo')) return;
  if (F(G,'k3.fin.bond')) return toLimbo(A);                       // Zwischenstand 4: gleich die Zwischenwelt
  if (F(G,'k3.fin.free')) return;                                  // Zwischenstand 3: das Gespräch am Grab führt der Spieler
  if (F(G,'k3.fin.crossed')) return finZlata(A);                   // Zwischenstand 2: Zlatas Erzählung läuft weiter
  if (F(G,'k3.fin.boarded')){ G.flags['mala.noSwitch']=true; if (A.active!=='marko') await A.switchTo('marko'); return; }   // Marko auf dem Weg über die Brücke
  delete G.flags['mala.noSwitch'];
  if (F(G,'k3.fin.bato')) return;                                  // Zwischenstand 1: Mala entscheidet
  if (F(G,'k3.fin.rung')){ delete G.flags['k3.fin.rung']; delete G.flags['k3.fin.ferry']; if (A.room && A.room.id==='skela_d' && K3S.syncD) K3S.syncD(A.S,G); A.rebuild(); return; }
  if (!F(G,'k3.fin.arrived') && M.k3FinArrive) return M.k3FinArrive(A); };
// ---------------------------------------------------------------- Epilog: Frau Kolar am Grab (Anfang und Schluss). Kanon 11/2026; die Schalter heißen
// aus der alten Fassung k3.e.grave1 (Anfang), k3.e.inKitchen (Mitte, zlata_k.js), k3.e.told, k3.e.mothers (Skela erledigt). Kolar steht an Nadas alter Stelle.
async function graveStart(A){ var G=A.G; A.setFlag('k3.e.grave1'); var K=A.npc('kolar'), Z=A.npc('zlata');
  await A.narrate('Unter dem Quittenbaum steht Frau Kolar vor dem Beet und liest das Brett. Sie liest es zweimal. Dann zählt sie die Schritte bis zum Zaun und schreibt die Zahl in ihr Heft.');
  await A.wait(1300); await A.narrate('Zlata kommt aus dem Haus, die Hände in der Schürze. Sie bleibt neben Frau Kolar stehen. Nicht zu nah.');
  if (Z.actor){ var kp=ap('nada',[404,126,'R']); await Z.walk(kp[0]-24,kp[1]+1); await Z.face('R'); }
  await A.wait(1100); await Z.say('Vi ste iz ureda.'); await A.m('„Sie sind vom Amt.“'); await A.wait(600); await K.say('Kolar. Ich zähle die, die keiner gefunden hat. Manchmal finde ich einen.');
  await A.wait(900); await K.say('Wir möchten sie herausholen, Frau Brkić. Nur für eine Weile. Damit man herausfindet, wer sie war.');
  await A.wait(1700); await Z.say('Obećala sam joj.'); await A.m('„Ich habe es ihr versprochen.“'); await A.wait(800); await Z.say('Da nikome ne kažem.'); await A.m('„Dass ich es keinem sage.“');
  await A.wait(1300); if (A.malaHere()){ await A.g('Sag es ihr. Mit meinen Worten.'); await A.wait(600); }
  await A.m('Gospođo Zlata. Sie wollte selbst nach Hause kommen. Sie weiß nicht, wo das ist. Keiner weiß es.'); await A.wait(800); await A.m('Wenn keiner herausfindet, wie sie heißt, kommt sie nie an.');
  await A.wait(2000); await Z.say('…'); await A.wait(900); await Z.say('Sedamnaest godina. Svakog petnaestog.'); await A.m('„Siebzehn Jahre. Jeden Fünfzehnten.“');
  await A.wait(1400); await Z.say('Uđite. Hladno je.'); await A.m('„Kommen Sie herein. Es ist kalt.“'); await A.wait(700); await Z.say('Imam nešto.'); await A.m('„Ich habe etwas.“');
  var door=sl('house_door',[200,120,'B']); Z.walk(door[0],door[1]); await A.wait(600); K.walk(door[0]+10,door[1]); await A.wait(1700);
  if (Z.actor) Z.actor.fadeOut=A.gt; if (K.actor) K.actor.fadeOut=A.gt; A.sfx('door'); await A.wait(900);
  A.setFlag('k3.e.inKitchen'); A.despawn('zlata'); A.despawn('kolar'); await A.m('Sie gehen hinein. Beide.'); }
async function graveEnd(A){ var G=A.G, K=A.npc('kolar');
  await A.narrate('Draußen ist es grau und mild. Frau Kolar geht noch einmal zum Quittenbaum, eine kleine Kamera in der Hand. Ich gehe mit. Zlata bleibt an der Tür.');
  var kp=ap('nada',[404,126,'R']); await A.walk(kp[0]-30,kp[1]+2); await A.face('R'); if (A.malaHere()){ await A.walkG(kp[0]-16,kp[1]+1); await A.faceG('R'); }
  A.sfx('click'); await A.wait(900); await A.narrate('Sie fotografiert das Brett. Einmal von vorn, einmal schräg, damit man die Kerben sieht.');
  await A.wait(900); await K.say('Ich schreibe: NN.'); await A.wait(800); await K.say('Nannte sich Mala. Gestorben am fünfzehnten Januar vierundneunzig, Skela.'); A.note('e3_nn');
  if (A.malaHere()){ await A.wait(1100); await A.g('NN.'); await A.m('Nomen nescio. Name unbekannt.'); await A.wait(900); await A.g('Das stimmt wenigstens.'); }
  await A.wait(1300); await K.say('Ihre Probe geht in den Abgleich. Mit den Proben aller Familien, die suchen. Ein paar Tausend.'); await A.wait(800); await K.say('Wenn eine Familie sie sucht, passt eine der Karten.');
  if (A.malaHere()){ await A.wait(1300); await A.g('Wenn einer mich sucht.'); await A.wait(900); }
  A.setFlag('k3.e.mothers'); A.music('k3_epi');
  await A.wait(800); await K.say('Fahren wir. Im Büro gibt es noch Papier. Es gibt immer noch Papier.'); }
K3S.mothersEnd=graveEnd; K3S.graveEnd=graveEnd;
// ---------------------------------------------------------------- Mala am linken Ufer (Raum-Haken)
function malaTalk(A){ var G=A.G;
  if (atGrave(G)) return graveTalk(A);
  if (fin(G) && F(G,'k3.fin.bond')) return A.g('Ich bin hier.');
  if (epi(G) && F(G,'k3.e.mothers')) return (async function(){ await A.g('NN.'); await A.wait(800); await A.m('Bis sie es wissen.'); await A.wait(900); await A.g('Bis sie es wissen.'); })();
  return null; }
function malaLook(A){ var G=A.G;
  if (atGrave(G)) return A.m(A.cycle('mlGr',['Mala unter dem Quittenbaum. Sie liest ihren Namen auf dem Brett, immer wieder, als müsste sie ihn lernen.','Sie steht so still, dass der Frost auf den Chrysanthemen nicht schmilzt. Er würde es ohnehin nicht.']));
  if (fin(G) && F(G,'k3.fin.bond')) return A.m('Mala. Zwischen uns ein Faden, den ich nicht sehe und der nicht zieht. Ich weiß trotzdem, dass er da ist.');
  if (fin(G)) return A.m('Mala am Steg. Sie hält ihre Dose, als hätte sie Angst, dass der Fluss sie ihr noch nimmt.');
  if (epi(G)) return A.m(A.cycle('mlEpi',['Mala, bei Tag, unter dem Quittenbaum. Im grauen Licht sieht man fast nichts von ihr. Fast.','Sie steht neben dem Brett und sieht zu, wie Frau Kolar es abschreibt. Buchstabe für Buchstabe.']));
  return null; }
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'to_bridge',name:'Zur neuen Brücke',exit:{to:'skela_most',gok:true},look:'Der Weg hinauf zur neuen Brücke. Von hier sieht man drüben die Glocke, klein, an ihrem Pfosten.',
   canExit:async function(A){ var G=A.G;
     if (atGrave(G) || (fin(G) && F(G,'k3.fin.bond'))){ await A.m('Nicht jetzt. Mala steht am Grab. Ich gehe nicht weg.'); return false; }
     if (fin(G) && F(G,'k3.fin.crossed')){ await A.m('Nicht jetzt.'); return false; }
     if (epi(G) && F(G,'k3.e.skela') && !F(G,'k3.e.mothers')){ await A.m('Nicht ohne Frau Kolar. Sie ist noch nicht fertig.'); return false; }
     if (d3(G) && !A.isMala()){ if (G.flags['k3.lit']) await lightDown(A,true); if (N(G,'a3_roof') && !F(G,'k3.z.deka')) await giveDeka(A); }
     return true; },
   g:{look:'Die Brücke. Für die Lebenden.',sense:'Viele Schritte, alle in den letzten dreizehn Jahren. Meine nicht.',listen:'Ein Auto oben auf der Brücke. Ganz langsam, wegen dem Frost.'}},
 {id:'house',name:'Zlatas Haus',look:function(A){ var G=A.G, l=G.flags['k3.lit']; if (d3(G) && l) return A.m('In einem der Fenster leuchtet mein Handy. Von hier unten sieht es lächerlich klein aus.');
     return A.m(night(G)?'Das Haus, weiß im Dunkeln. Unten ein breites Fenster, daneben ein schmales, oben unter dem Dach ein kleines. Alle dunkel.':'Ein weißes Haus mit Steindach. Unten das breite Küchenfenster, daneben das tiefe, schmale Stubenfenster, oben unter dem Dach ein kleines Fenster.'); },
   use:function(A){ return lightTest(A); }, with:{ mobitel:function(A){ return lightTest(A); } },
   g:{look:function(A){ return A.g(epi(A.G)?'Das Haus. Ich war drin. Ich war die ganze Zeit drin, und keiner hat es gewusst.':'Das Haus, in dem ich am Herd lag. Von hier sieht man den Rauch.'); },
     sense:'Ein Haus, in dem man wartet. Siebzehn Jahre lang dieselben Stufen.',listen:'Der Herd. Der Kessel. Und oben, in der Kammer, nichts. Seit Jahren nichts.'}},
 {id:'house_door',name:'Haustür',exit:{to:'zlata_k'},look:'Die Haustür, grün gestrichen, die Farbe blättert. Davor eine Matte aus Maisblättern.',
   canExit:async function(A){ var G=A.G;
     if (n2(G)){ if (!F(G,'k3.z.tomorrow') && !F(G,'k3.n2.zlataOut')){ await zlataComes(A,'knock'); return false; } await A.m('Drinnen ist das Licht aus. Morgen. Bei Tag.'); return false; }
     if (d3(G)){ if (!F(G,'k3.d3.zlata1')){ await A.m('Ich gehe nicht ungefragt in ihr Haus.'); return false; } if (A.first('!k3.sl.kIn')) await A.npc('zlata').say('Gehen Sie nur. Ich bleibe draußen bei den Hühnern.'); return true; }
     if (fin(G)){ await A.m('Nicht jetzt.'); return false; }
     if (epi(G)){ if (F(G,'k3.e.inKitchen') && !F(G,'k3.e.mothers')) return true; await A.m(F(G,'k3.e.mothers')?'Zlata hat die Tür angelehnt. Drinnen tickt der Herd. Ich lasse sie.':'Erst zum Baum.'); return false; }
     return true; },
   g:{look:'Durch diese Tür haben sie mich getragen.',sense:'Viele Hände an der Klinke. Zwei Paar, immer dieselben.',listen:'Der Kessel pfeift. Dann nimmt ihn jemand vom Feuer.'}},
 {id:'ponton',name:function(S,G){ return G.flags['k3.a.tarp']?'Altes Ponton':'Ponton unter der Plane'; },
   look:function(A){ return A.m(A.flag('k3.a.tarp')?'Das alte Ponton der Fähre, ans Ufer gezogen: graue Planken, Moos in den Fugen, ein Geländer aus Rohr. Seit achtundneunzig hat es kein Wasser mehr gesehen.':'Das alte Ponton der Fähre, ans Ufer gezogen. Darüber eine schwere olivgrüne Plane mit Messingösen, die Seile an Steine gebunden. Jemand hat sie sorgfältig festgemacht.'); },
   take:function(A){ return pontonTake(A); }, use:function(A){ return pontonTake(A); }, open:function(A){ return pontonTake(A); }, push:'Das Ponton bewegt sich nicht. Es hat sich in den Ufersand gesetzt.',
   g:{look:function(A){ return A.g(A.flag('k3.a.tarp')?'Ohne die Plane sieht es aus wie ein Floß. Ich bin nie damit gefahren.':'Er hat sie jeden Winter darübergelegt, wie eine Decke. Auch jetzt noch. Mit Händen, die nichts mehr halten.'); }}},
 {id:'shed',name:'Batos Schuppen',look:function(A){ var G=A.G; if (A.isFound('bato') && batoHere(G)) return A.m(night(G)?'Der offene Schuppen am Steg. Darin der alte Mann in Wathose, die Laterne in der Hand. Von nahem sieht man durch ihn hindurch das Ruder an der Wand.':(F(G,'k3.bato.lantern')?'Der Schuppen bei Tag. Die Laterne brennt, mitten am Tag, das Glas zum Wasser hin. Er sitzt daneben und sieht zur Glocke.':'Der Schuppen bei Tag. Ruder, ein Netz, eine Wathose am Haken. Und er, mit der Laterne, am hellen Tag.'));
     if (d3(G) && !F(G,'k3.z.boxSeen')){ A.setFlag('k3.z.boxSeen'); return A.m('Ein offener Holzschuppen am Steg. Ruder, ein Netz, eine Wathose an einem Haken, eine Laterne. Und unter der Ruderbank eine Blechkiste mit einem kleinen Vorhängeschloss. Blechkisten mit Schloss haben einen Grund.'); }
     return A.m(F(G,'k3.a.limbo')?'Der Schuppen. Die Laterne hängt am Haken, kalt. Die Wathose daneben.':'Ein offener Holzschuppen am Steg. Ruder, ein Netz, eine Wathose an einem Haken, eine Laterne.'+(d3(G)&&!F(G,'k3.z.boxOpen')?' Unter der Bank die Blechkiste.':'')); },
   open:function(A){ return boxOpen(A); },use:function(A){ return boxOpen(A); },take:function(A){ return boxTake(A); },
   with:{ kljucic:function(A){ return boxOpen(A,true); } },
   g:{look:async function(A){ var G=A.G; if (F(G,'k3.a.limbo')) return A.g('Leer. Endlich leer.'); await A.g('Sein Schuppen. Er hat hier gesessen, siebzehn Jahre Januar.');
       if (d3(G) && !A.hasNote('a3_box')){ await A.wait(700); await A.g('Unter der Ruderbank eine Blechkiste. Durch das Blech: ein Heft in Wachstuch.'); await A.wait(600); await A.g('Seine Schrift. Siebzehn Jahre, eine Zeile pro Tag. Wie Mehl, wie Wasser, wie Fahrgäste.'); A.note('a3_box');
         if (A.marko){ await A.wait(500); await A.m('Ein Fährbuch.'); await A.g('Verschlossen. Ein kleines Schloss. Den Schlüssel hat er nicht mehr bei sich.'); } } },sense:'Teer, Petroleum, nasse Wolle. Und Warten. Das Warten riecht nach Petroleum.',listen:'Die Laterne knistert. Und einer atmet, der nicht mehr atmen muss.'}},
 {id:'quince',name:'Quittenbaum',look:function(A){ return A.m(night(A.G)?'Ein Quittenbaum, schwarz gegen den Himmel. Eine letzte Quitte hängt noch, gelb wie eine Lampe.':'Ein alter Quittenbaum. Die Blätter sind gefallen, eine einzige Quitte hängt noch, gelb.'); },take:'Die letzte Quitte lasse ich hängen. Die gehört dem Baum.',
   g:{look:'Mein Baum. Er hat mich siebzehn Winter zugedeckt.',sense:'Unter dem Baum ist es warm. Warm wie unter einer Decke.',listen:'Eine Quitte fällt. Dann nichts.'}},
 {id:'grave',name:'Beet',look:async function(A){ var G=A.G; if (night(G) && !atGrave(G)) return A.m('Unter dem Baum ein Beet. Im Dunkeln sehe ich nur, dass dort Blumen sind. Im November.');
     if (atGrave(G)) return A.m('Das Grab. Chrysanthemen, ein flacher Stein, das Brett. Und Mala davor.');
     await A.m('Unter dem Quittenbaum ein Beet. Chrysanthemen, frisch, gelb und weiß. Ein flacher Stein. Und ein Brett mit eingeschnitzten Buchstaben.'); if (!N(G,'a3_grave')) return readBoard(A); },
   talk:function(A){ return atGrave(A.G)?graveTalk(A):A.m('Ich rede nicht mit einem Beet. Noch nicht.'); },
   g:{look:function(A){ return A.g(atGrave(A.G)||epi(A.G)?'Hier liege ich. Unter Chrysanthemen. Sie hat jeden Monat neue gebracht.':'Ein Beet. Da zieht es hin.'); },sense:'Hände, die gegraben haben. Im Frost. Große Hände, die gezittert haben.',listen:'Nichts. Nur die Wurzeln. Und vielleicht einer, der einmal herkommt.'}},
 {id:'board',name:'Brett',look:function(A){ var G=A.G; if (night(G) && !atGrave(G)) return A.m('Ein Brett mit Buchstaben. Zu dunkel, um sie zu lesen.'); return readBoard(A); },read:function(A){ var G=A.G; if (night(G) && !atGrave(G)) return A.m('Zu dunkel.'); return readBoard(A); },
   g:{look:'Mein Name. Der einzige, den ich hier gesagt habe. Er hat ihn mit einem Taschenmesser geschnitzt.',sense:'Er hat die ganze Nacht geschnitzt. Bei der Laterne.',listen:'Holz, das nachgibt, ganz langsam.'}},
 {id:'landing',name:'Steg',look:function(A){ var G=A.G; if (fin(G) && G.flags['k3.fin.ferry']==='left' && !F(G,'k3.a.limbo')) return A.m('Am Steg liegt die Fähre, festgebunden an einem Seil, das es nicht gibt.'); return A.m('Ein Holzsteg ins Wasser, die Bretter grau und glatt. Ein eiserner Ring für das Tau.'); },
   g:{look:'Hier hat er angelegt. Mit mir. Endlich.',sense:'Vierzig Jahre Ankommen. Und eine Nacht, in der keiner ankam.',listen:'Das Wasser klopft an die Pfähle.'}},
 {id:'hens',name:'Hühner',look:'Sechs Hühner, braun und eins weiß, die um den Hof laufen, als gehörte er ihnen.',use:async function(A){ A.sfx('hens'); await A.m('Ich mache einen Schritt. Sie laufen weg und kommen sofort wieder.'); },
   talk:function(A){ return d3(A.G)&&zlataOut(A.G)?hens(A):A.m('Sie reden mit sich selbst. Wie alle hier.'); },
   g:{look:'Die Hühner sehen mich. Sie haben keine Angst vor mir.',sense:'Jeden Morgen hinaus. Auch an dem Morgen.',listen:'Gackern. Und unter dem Gackern der Fluss.'}},
 {id:'woodpile',name:'Holzstoß',look:'Ein Holzstoß unter einem Vordach, sauber geschichtet, Buche und Pappel. Daneben ein Hackklotz mit einer Axt.',take:'Das Holz ist für ihren Herd. Nicht für meine Hände.',
   g:{look:'Er hat das Holz gehackt. Jetzt hackt es der Nachbar für sie.',sense:'Holz, das warten kann. Das hat es mit mir gemeinsam.',listen:'Eine Maus im Holz. Sonst nichts.'}},
 {id:'far_bell',name:'Glocke drüben',look:function(A){ return A.m(night(A.G)?'Drüben, am anderen Ufer, die Glocke am Pfosten. Ich sehe sie nicht. Ich weiß, wo sie ist.':'Drüben, klein, die Glocke an ihrem Pfosten. Und daneben, für mich gerade noch sichtbar: Mala.'); },
   g:{look:'Da habe ich gestanden. Von hier aus sieht es aus wie nichts.',sense:'Zu weit. Aber ich weiß, was dort hängt.',listen:'Sie summt noch. Bis hierher.'}},
 {id:'zlata',npc:'zlata',name:'Zlata',hgt:40,vis:function(S,G){ return zlataOut(G); },talk:function(A){ return talkZlata(A); },
   look:function(A){ var G=A.G; if (fin(G)) return A.m('Zlata, den Mantel über dem Nachthemd, die Lampe. Sie ist kleiner, als ich dachte, und stärker.'); if (epi(G)) return A.m('Zlata in ihrer Schürze. Sie steht, als würde sie den Hof festhalten.');
     return A.m(n2(G)?'Eine kleine alte Frau mit einer Petroleumlampe, ein Tuch um den Kopf. Sie sieht über den Fluss.':'Zlata, im Hof, in Gummistiefeln. Sie hat die Hände in der Schürze. Sie hat auf mich gewartet und tut, als hätte sie es nicht.'); },
   give:{ photo_full:'Zlata: „Das ist ein Kind. Ich kenne keine Kinder mehr.“', deka:'Zlata: „Behalten Sie sie. Bis Sie wieder am Wasser waren.“', mobitel:function(A){ return lightTest(A); } },
   g:{look:'Sie hat mich gehalten. Mit diesen kleinen Händen.',sense:'Siebzehn Jahre jeden Fünfzehnten Blumen. Und sie hat nie jemandem gesagt, für wen.',listen:function(A){ return A.g(fin(A.G)?'Sie denkt an ihn. „Der Dummkopf.“ Sie denkt es zärtlich.':'Sie denkt nichts. Sie zählt Hühner.'); }}},
 {id:'bato',npc:'bato',name:'Bato',hgt:50,vis:function(S,G){ return batoHere(G); },talk:function(A){ return talkBato(A); },
   look:function(A){ var G=A.G; if (fin(G)) return A.m('Bato am Schuppen, die Mütze in der Hand. Er wartet. Diesmal wartet er.'); return A.m(n2(G)?'Ein alter Mann in Wathose mit Hosenträgern über dem Pullover, eine Sturmlaterne in der Hand. Er hat einen weißen Bart und Hände wie Schaufeln.':'Bato im Schuppen, am hellen Tag, mit der brennenden Laterne. Er sieht zur Glocke hinüber.'); },
   give:{ photo_full:'Bato: „Ein Kind. Kinder läuten nicht. Kinder schlafen.“', deka:'Bato: „Die Decken holt man morgens. Nicht nachts.“', olovka:'Bato: „Ein Bleistift? Was soll ich mit einem Bleistift? Ich kann nicht zeichnen.“' },
   g:{look:'Er wartet auf mich. Seine Leine ist weg.',talk:function(A){ return batoMala(A); },sense:'Siebzehn Jahre Januar. Und jetzt ist es November.',listen:'Er sagt meinen Namen. Klein geschrieben.'}},
 {id:'kolar',npc:'kolar',name:'Frau Kolar',hgt:38,vis:function(S,G){ return epi(G) && F(G,'k3.e.skela') && (!F(G,'k3.e.inKitchen')||F(G,'k3.e.mothers')); },
   talk:async function(A){ await A.npc('kolar').say(F(A.G,'k3.e.mothers')?'Ich habe, was ich brauche. Fahren wir.':'Gleich. Lassen Sie mich schauen. Wer schaut, schreibt weniger Unsinn.'); },
   look:'Frau Kolar am Grab, den Mantel bis oben zugeknöpft, das Heft in der Hand. Sie sieht das Brett an, wie man ein Formular ansieht, das einer mit der Hand ausgefüllt hat.',
   g:{look:'Sie zählt die Schritte zu meinem Grab. Das hat noch keiner gemacht.',sense:'Sie hat viele Gräber gesehen. Sie sieht jedes an wie das erste.',listen:'Sie sagt leise Zahlen vor sich hin. Schritte. Jahre. Tage.'}},
 {id:'vlado',npc:'vlado',name:'Vlado',hgt:48,vis:function(S,G){ return companions(G); },talk:async function(A){ await A.npc('vlado').say(F(A.G,'k3.fin.free')?'Gehen Sie zu ihr, wenn sie da ist. Ich sehe nichts. Aber ich weiß es.':'…'); },
   look:'Vlado am Holzstoß, ohne Mütze, ohne Zigarette. Er hat die Hände gefaltet, als wüsste er nicht, wohin sonst damit.',
   g:{look:'Er hat geweint. Er weiß es nicht.',sense:'Er steht da wie einer, der zu spät gekommen ist und trotzdem bleibt.',listen:'Er denkt: Sie hat gesungen. Falsch.'}},
 {id:'kata',npc:'kata',name:'Kata',hgt:46,vis:function(S,G){ return companions(G); },talk:async function(A){ await A.npc('kata').say(A.cycle('ktL',['Papa sagt nichts. Ich lasse ihn.','Ich glaube Ihnen. Ich weiß nicht, was, aber ich glaube Ihnen.'])); },
   look:'Kata neben ihrem Vater, die Hand an seinem Arm.',g:{look:'Sie hält ihn fest. Wie ich meine Dose.',sense:'Sie hat heute zum ersten Mal Angst um ihn gehabt. Und es ist gut gegangen.',listen:'Sie denkt an den Lastwagen. Sie will ihn behalten.'}}
];
async function readBoard(A){ var G=A.G; await A.m('In das Brett geschnitzt, tief, mit einem Taschenmesser: MALA · 15.1.1994.');
  if (N(G,'a3_grave')) return; A.note('a3_grave'); await A.wait(1200); await A.m('Mala.'); await A.wait(900);
  if (G.pos.mala.room!=='skela_l'){ await A.narrate('Von drüben, über den Fluss, ganz leise:'); await A.g('Da zieht es hin. Zu ihr.'); }
  if (d3(G) && zlataOut(G)){ await A.wait(900); await A.narrate('Zlata sieht zu, wie ich lese. Sie sagt nichts.'); } }
var R=M.room('skela_l',{ name:'Skela, linkes Ufer', scape:'k3_skela_l',
  music:function(G){ if (fin(G)){ if (F(G,'k3.fin.bond')) return 'k3_grob'; if (F(G,'k3.fin.free')) return ''; if (F(G,'k3.fin.crossed')) return 'k3_duh'; return 'k3_fin'; } if (epi(G)) return 'k3_epi'; return 'k3_skela'; },
  state:function(G){ return sync({},G); },
  actors:function(S,G){ sync(S,G); var L=[];
    if (zlataOut(G)){ var z=ap('zlata',[196,124,'L']); L.push({id:'zlata',ch:'zlata',x:z[0],y:z[1],f:z[2]||'L',name:'Zlata',idle:(n2(G)||fin(G))?'lamp':null,speechY:42}); }
    if (batoHere(G)){ var b=ap('bato',[340,118,'L']); L.push({id:'bato',ch:'bato',x:b[0],y:b[1],f:b[2]||'L',name:'Bato',ghost:true,reveal:true,idle:(n2(G)||fin(G))?'lamp':'listen',speechY:50,anchor:batoAnchor}); }
    if (epi(G) && F(G,'k3.e.skela') && (!F(G,'k3.e.inKitchen')||F(G,'k3.e.mothers'))){ var n=ap('nada',[404,126,'R']); L.push({id:'kolar',ch:'kolar',x:n[0],y:n[1],f:n[2]||'R',name:'Frau Kolar',speechY:40}); }   // an Nadas alter Stelle
    if (companions(G)){ var v=ap('vlado',[140,126,'R']), k=ap('kata',[162,128,'R']); L.push({id:'vlado',ch:'vlado',x:v[0],y:v[1],f:v[2]||'R',name:'Vlado',idle:'quiet',speechY:46}); L.push({id:'kata',ch:'kata',x:k[0],y:k[1],f:k[2]||'R',name:'Kata',idle:'arms',speechY:44}); }
    return L; },
  load:function(A){ var G=A.G; if (crossing(G) && A.mala) A.mala.visible=false; },   // Mala kommt erst mit der Fähre an
  hotspots:HS, malaTalk:malaTalk, malaLook:malaLook,
  onSwitch:function(A,who){ return onSwitchL(A,who); },
  enter:async function(A,from){ var G=A.G;
    if (crossing(G)) return landing(A);
    if (n2(G) && A.first('!k3.sl.n2')){ await A.narrate('Der Hof am linken Ufer. Ein Haus, ein Holzstoß, ein Baum. Hühner, die im Dunkeln murmeln.');
      if (A.isFound('bato')) await A.m('Im Schuppen am Steg steht er. Der alte Mann mit der Laterne. Von nahem ist er größer, als ich dachte.');
      else { A.headache(2000); await A.m('Mir tut der Kopf weh. Als stünde hier einer, den ich nicht sehe.'); } return; }
    if (d3(G) && A.first('!k3.sl.d3')){ var Z=A.npc('zlata'); await A.narrate('Bei Tag ist der Hof ein Hof. Hühner, ein Holzstoß, Wäsche an einer Leine. Zlata steht vor der Tür, als hätte sie gewartet.');
      await A.wait(600); await Z.say('Došli ste.'); await A.m('„Sie sind gekommen.“'); await A.wait(500); await A.m('Sie haben gesagt: bei Tag.'); await Z.say('Jesam.'); await A.wait(600); await Z.say('Kaffee gibt es keinen. Fragen Sie.');
      A.setFlag('k3.d3.zlata1'); G.flags['met.zlata']=true; return; }
    if (epi(G) && F(G,'k3.e.skela') && !F(G,'k3.e.grave1')) return graveStart(A);
    if (epi(G) && F(G,'k3.e.told') && !F(G,'k3.e.mothers')) return graveEnd(A); }
});
Object.defineProperty(R,'noFollow',{configurable:true,get:function(){ return atGrave(M.GS); }});   // Mala bleibt am Grab, bis Marko fragt
})(M);

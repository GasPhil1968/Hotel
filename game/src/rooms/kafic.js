/* ===== rooms/kafic.js — Café „Zdravko“ am Westbusbahnhof: die alte Karte von 1985, Zdravko („Ein Kaffee, zwei Stunden. Das war Dida Mate.“),
   und am Fenstertisch Mate Zelenika, ein Geist, der auf den Bus aus München wartet. Mala findet ihn beim ersten Betreten. ===== */
(function(M){
'use strict';
var P=M.P;
function F(G,k){ return !!G.flags[k]; }
function mateHere(G){ return (G.phase==='k3_d1'||G.phase==='k3_d2') && !F(G,'k3.b.limbo'); }
function seen(A){ return mateHere(A.G) && A.isFound('mate'); }
// ---------------------------------------------------------------- Mala findet Mate
async function mateFind(A){ var Mt=A.npc('mate'); if (A.isFound('mate')) return;
  await A.wait(700); await A.g('Marko.'); await A.wait(500); await A.g('Am Fenstertisch. Da sitzt einer.');
  A.found('mate'); if (Mt.actor) Mt.actor.fadeIn=A.gt; await A.wait(1200);
  await A.narrate('Am Fenstertisch, wo eben nur ein leerer Stuhl war, sitzt ein alter Mann. Hut, grauer Anzug, eine Thermoskanne vor sich. Er sieht zu den Bussen hinaus.');
  await Mt.say('Setz dich ruhig, Mädchen. Aber nicht auf den Stuhl da. Der ist für meinen Sohn.');
  await A.g('Auf wen warten Sie?'); await Mt.say('Auf den Bus aus München.'); await A.wait(600); await Mt.say('Morgen um sechs. Mein Sohn kommt.'); A.note('b3_mate'); A.setFlag('k3.b.mate');
  await Mt.say('Mate. Mate Zelenika. Dreißig Jahre München, am Band, Halle vier. Jetzt bin ich wieder hier und warte.'); A.G.flags['met.mate']=true;
  await A.wait(700); await Mt.say('Und Sie, junger Mann? Warten Sie auch?'); await A.m('Ich suche jemanden.'); await Mt.say('Das ist dasselbe. Nur mit Schuhen.'); }
M.k3MateFind=mateFind;
// ---------------------------------------------------------------- Mate (mit Marko)
async function driverHint(A,Mt,how){ if (A.hasNote('v3_mate')){ await Mt.say('Rajić, habe ich gesagt. Hinter dem Bulevar. Er flickt Reifen und redet nicht.'); return; }
  if (how==='ljerka') await Mt.say('Vlado? Der Raucher?'); await A.wait(600);
  await Mt.say('Rajić? Der Raucher? Ist früher Mehl gefahren.'); await A.wait(500); await Mt.say('Seit dem Krieg fährt er nachts nicht mehr. Vulkanizer hinter dem Bulevar.');
  A.note('v3_mate'); A.setFlag('k3.v.known'); await A.wait(500); await Mt.say('Grüßen Sie ihn nicht von mir. Er grüßt nie zurück.');
  if (A.G.malaOn && A.malaHere()){ await A.wait(700); await A.g('Der Raucher.'); } }
async function promise(A,Mt){ if (A.flag('k3.b.promise')) return;
  await Mt.say('Junger Mann.'); await A.wait(500); await Mt.say('Sind Sie morgen hier? Sehen Sie nach, ob er kommt. Meine Augen sind nicht mehr so gut. Ich erkenne ihn am Gang.');
  var c=await A.choose([{t:'Ich sehe nach.',id:'yes'},{t:'Ich weiß nicht, ob ich morgen hier bin.',id:'no'}],{title:'Mate'});
  if (c==='yes'){ A.setFlag('k3.b.promise'); await Mt.say('Gut. Um sechs. Oder später. Er hat immer Verspätung, der Bus.'); }
  else await Mt.say('Dann sehe ich allein. Das bin ich gewohnt.'); }
async function talkMate(A){ var Mt=A.npc('mate'), p=A.G.phase;
  if (!A.isFound('mate')) return A.m('Ein leerer Stuhl am Fenster. Kalt, als hätte gerade jemand darauf gesessen.');
  await A.menuLoop(function(){ var d2=p==='k3_d2'; return [
    {t:'Ihr Sohn kommt aus München?',topic:'Der Sohn',once:'mt1',go:async function(A){ await Mt.say('Davor. Er ist Ingenieur. Er hat eine Tochter, die ich nur von Postkarten kenne.'); await A.wait(500); await Mt.say('Ich schreibe ihm jedes Jahr. Er schreibt nicht oft zurück. Er hat viel zu tun.'); }},
    {t:'Wie lange warten Sie schon?',topic:'Mate',once:'mt2',go:async function(A){ await Mt.say('Seit heute früh.'); await A.wait(800); await Mt.say('Oder seit gestern. Ich bin immer zu früh. Das habe ich in Deutschland gelernt. Da ist man zu früh, oder man ist weg.'); }},
    {t:'Sie kennen hier jeden?',topic:'Mate',once:'mt3',go:async function(A){ await Mt.say('Jeden, der einen Bus nimmt. Und jeden, der keinen mehr nimmt.'); }},
    {t:'Ich suche einen Fahrer. Er ist im Krieg Mehl gefahren, in die Dörfer am Fluss. Er hat geraucht und nichts gesagt.',topic:'Der Fahrer',if:!A.hasNote('v3_mate'),go:function(A){ return driverHint(A,Mt); }},
    {t:'Welches Jahr ist heute?',topic:'Das Jahr',once:'mt4',go:async function(A){ await Mt.say('Zweitausendzehn. März.'); await A.wait(500); await Mt.say('Es ist noch kalt für März. Darum habe ich den Tee dabei.'); }},
    {t:'Der Bus aus München war da.',topic:'Der Münchner Bus',once:'mt5',if:d2&&A.flag('k3.b.arrived'),go:async function(A){ await Mt.say('Ja. Er hatte Verspätung.'); await A.wait(700); await Mt.say('Er kommt mit dem nächsten. Mein Sohn ist jung.'); }},
    {t:'Der graue Mann aus dem Bus. Das war vielleicht Ihr Sohn.',topic:'Der Münchner Bus',once:'mt6',if:d2&&A.flag('k3.b.arrived'),go:async function(A){ Mt.agitate(1600); await Mt.say('Der?'); await A.wait(600); await Mt.say('Der ist alt. Mein Sohn hat Haare wie ein Igel und lacht laut. Der da hat nicht gelacht.'); }},
    {t:'Und das Mädchen bei ihm? Im rosa Anorak?',topic:'Der Münchner Bus',once:'mt7',if:d2&&A.flag('k3.b.arrived'),go:async function(A){ await Mt.say('Meine Enkelin ist klein. So klein.'); await A.narrate('Er hält die Hand über den Tisch, auf der Höhe einer Kaffeetasse.'); await Mt.say('Auf den Postkarten ist sie immer so klein.'); }},
    {t:'Herr Zelenika. Sie sind nicht mehr …',topic:'Die Wahrheit',go:async function(A){ await Mt.say(A.cycle('mtDead',['Was? Die Busse sind so laut hier. Sagen Sie es noch einmal, wenn keiner einfährt.','Was? … Da kommt einer. Nein. Der fährt nach Split.'])); }},
    A.askOpt({
      k3_c_bridge:function(A){ return driverHint(A,Mt); },
      v3_ljerka:function(A){ return driverHint(A,Mt,'ljerka'); },
      v3_where:'Rajić. Sag ich doch. Hinter dem Bulevar.',
      p3_munich:'Jeden Samstag einer nach München. Jeden Samstag einer zurück. Und ich jeden Samstag hier.',
      b3_zdravko:'Zdravko. Der sagt Dida zu mir, weil er keinen eigenen hatte.',
      photo_full:async function(A){ await Mt.say('Ein schönes Kind.'); await A.wait(500); await Mt.say('Meine Enkelin ist auch so. Glaube ich. Ich kenne sie nur von Postkarten.'); },
      l3_skela:'Skela? Da war eine Fähre. Vor dem Krieg sind wir sonntags hingefahren. Davor ist immer ins Wasser gesprungen und hat gefroren.',
      l3_oldmap:'Die Karte von Zdravko? Da ist noch mein Dorf drauf. Und die Straße nach München. Die geht über den Rand.' },
      'Das weiß ich nicht. Ich weiß nur, wann die Busse kommen.'),
    {t:'Auf Wiedersehen, Herr Zelenika.',bye:true,go:async function(A){ if (p==='k3_d1' && !A.flag('k3.b.promise')) return promise(A,Mt); await Mt.say(A.cycle('mtBye',['Mit Gott. Oder mit dem Bus.','Grüßen Sie meinen Sohn, wenn Sie ihn sehen.'])); }}
  ]; }); }
// ---------------------------------------------------------------- Mate (mit Mala)
async function talkMateG(A){ var Mt=A.npc('mate'); if (!A.isFound('mate')) return mateFind(A);
  await A.menuLoop(function(){ return [
    {t:'Warum warten Sie hier und nicht zu Hause?',topic:'Mate',once:'mg1',go:async function(A){ await Mt.say('Zu Hause wartet man nicht richtig. Da macht man sich Kaffee und vergisst die Uhr.'); await A.wait(400); await Mt.say('Hier vergisst man nichts. Hier fährt alle zehn Minuten einer ab.'); }},
    {t:'Was ist in Ihrer Jackentasche?',topic:'Die Jackentasche',once:'mg2',go:async function(A){ await Mt.say('Mein Hausschlüssel.'); await A.wait(600); await Mt.say('Ich halte ihn fest, damit ich ihn nicht verlege, wenn er kommt. Ein alter Mann verlegt alles.'); }},
    {t:'Ich habe auch gewartet. In Split. Auf einer Treppe.',topic:'Split',once:'mg3',go:async function(A){ await Mt.say('Und? Ist er gekommen?'); await A.wait(900); await A.g('Ich bin gegangen. Vorher.'); await A.wait(600); await Mt.say('Das ist das Schlimmste. Man geht immer einen Bus zu früh.'); }},
    {t:'(Gehen.)',bye:true,silent:true}
  ]; }); }
// ---------------------------------------------------------------- Zdravko
async function coffee(A,Z){ A.sfx('cups'); await Z.anim('polish'); await Z.say(A.cycle('zdCoffee',['Domaća. Mit Zucker oder mit Geduld?','Kafa. Die Tasse ist heiß, der Kaffee heißer.','Noch eine? Sie sitzen ja gar nicht. Sie stehen nur.']));
  if (A.first('zdCoffeeM')){ await A.m('Ohne.'); await Z.say('Dann mit Geduld.'); } await A.narrate('Der Kaffee ist dick und süß und zu heiß. Zdravko nimmt keine Mark dafür. „Das nächste Mal.“'); }
async function windowTable(A,Z,byName){ if (A.hasNote('b3_zdravko')){ await Z.say('Der Tisch von Dida Mate. Ich räume ihn nicht ab. Man weiß ja nie.'); return; }
  if (byName){ await Z.anim('polish'); await Z.say('Der Tisch da am Fenster. Das war seiner.'); await A.wait(500); }
  else { await Z.say('Am Fenster? Keiner.'); await A.wait(900); await Z.say('Das war der Tisch von Dida Mate.'); await A.wait(500); }
  await Z.say('Ein Kaffee, zwei Stunden. Das war Dida Mate.'); A.note('b3_zdravko');
  await Z.say('Er hat auf den Bus aus München gewartet. Jeden Samstag, zwanzig Jahre lang. Sein Sohn ist da unten.'); await A.wait(700);
  await Z.say('Letztes Frühjahr ist er gestorben. Im März.'); await A.wait(600); await Z.say('Ich decke den Tisch nicht ab. Die Tasse stelle ich jeden Morgen umgedreht hin, wie er es gemocht hat.');
  if (A.G.malaOn && A.malaHere() && seen(A)){ await A.wait(800); await A.g('Er hört dich nicht, Mate. Er sieht dich nicht.'); await A.npc('mate').say('Zdravko poliert zu viel. Das war schon immer so.'); } }
function lenaHere(G){ return G.phase==='k3_d3' && !!G.flags['k3.s.lenaCafe'] && !G.flags['k3.b.folder']; }
// Ausbau N2: das Summen · N3: Mates Mappe
async function hum(A,Z){ if (A.hasNote('b3_hum')) return Z.say('Bis zum Fenster. Weiter nie. Das habe ich gesagt.');
  await Z.say('Gesummt. Ja.'); await A.wait(600); await Z.say('Immer dasselbe. Das alte Lied, das vom Fenster. Bis zu der Stelle mit dem Fenster. Weiter hat er es nie gekonnt.'); await A.wait(500); await Z.say('Oder nie gewollt.');
  A.note('b3_hum'); await A.wait(700); await Z.say('Ich konnte es nicht mehr hören. Jetzt höre ich es nicht mehr.'); }
async function folderAsk(A,Z){ var G=A.G; if (G.flags['k3.b.folder']) return Z.say('Die Mappe hat das Mädchen. Dem, der kommt. So war es abgemacht.');
  await Z.say('Was in der Schublade ist, gehört nicht mir und nicht Ihnen.'); await A.wait(800); await Z.say('Das ist von Mate. Vom Tag, an dem der Kaffee kalt wurde.'); await A.wait(700);
  await Z.say('Er hat gesagt: Wenn mein Sohn kommt, gib es ihm. Nicht wenn er anruft. Wenn er kommt.'); A.setFlag('k3.b.folderAsked'); await A.wait(800);
  await Z.say('Er ist am Samstag an meinem Fenster vorbeigegangen. Wie an einem Schaufenster.'); await A.wait(500); await Z.say('Soll er kommen und fragen. Dann kriegt er es.');
  if (G.malaOn && A.malaHere()){ await A.wait(700); await A.g('Er wartet auch. Zdravko. Auf einen, der durch die Tür kommt.'); } }
async function lenaFolder(A){ var G=A.G, Z=A.npc('zdravko'), Ln=A.npc('lena'); if (G.flags['k3.b.folder']||!lenaHere(G)) return;
  await A.wait(700); await Ln.say('Da ist er.'); await A.wait(500); await Ln.say('Mit Hut. An dem Tisch da.'); await A.narrate('Lena steht vor den Fotos. Sie tippt mit dem Finger auf das Glas, auf den lachenden Mann am Fenstertisch.');
  await A.wait(900); await A.narrate('Zdravko hört auf zu polieren. Er sieht sie lange an.'); await A.wait(1000); await Z.say('Ti si mala. Lena.'); await Ln.say('Was sagt er?'); await A.m('Dass du die Kleine bist. Lena.');
  await A.wait(800); await Z.say('Er hat dich mir gezeigt. Jedes Jahr ein Foto. Hier, an der Theke.'); await A.m('Er sagt, dein Großvater hat ihm jedes Jahr dein Foto gezeigt. Hier.');
  await A.wait(900); A.sfx('drawer'); await A.narrate('Zdravko bückt sich hinter die Theke. Er zieht die Schublade mit dem Messingknopf auf und legt eine Mappe auf das Resopal. Vorsichtig, wie etwas, das noch warm ist.');
  await Z.say('Onome ko dođe.'); await A.m('„Dem, der kommt.“'); await A.wait(600); await Z.say('Ona je došla.'); await A.m('„Sie ist gekommen.“'); A.setFlag('k3.b.folder'); A.sfx('paper');
  await A.wait(700); await Ln.say('Was ist das?'); await A.m('Von deinem Großvater. Vom letzten Tag.'); await Ln.say('Mach du auf. Ich … mach du.'); A.give('mapa_mate');
  await M.K3X.folderDoc(A);
  await A.wait(900); await Ln.say('Er wollte kommen.'); await A.wait(800); await Ln.say('Zu uns. Nach München.'); await A.wait(1000); await Ln.say('Gib du es Papa. Wenn ich es ihm gebe, macht er das Gesicht.'); await A.m('Welches Gesicht?'); await Ln.say('Das, wo er nichts sagt.');
  await A.wait(700); await Ln.say('Ich geh zurück. Zu Jela. Die hat Pita gemacht, schon wieder.'); if (Ln.actor){ var d=M.stand('kafic','door')||[40,120,'L']; Ln.idle(null); var w=Ln.walk(d[0],d[1]); await A.wait(800); Ln.actor.fadeOut=A.gt; await w; } A.despawn('lena'); A.rebuild();
  await A.wait(600); await Z.say('Danke.'); await A.m('Wofür?'); await Z.say('Dass einer gekommen ist.');
  if (G.malaOn && A.malaHere()){ await A.wait(800); await A.g('Zwölf Jahre fragen, wann sie kommen.'); await A.wait(500); await A.g('Und dann eine Fahrkarte kaufen und nicht fahren.'); await A.m('Er ist gestorben.'); await A.g('Ich weiß. Ich meine: Er hat sich entschieden. Zu spät, aber er hat.'); } }
async function talkZdravko(A){ var Z=A.npc('zdravko'), p=A.G.phase;
  await A.menuLoop(function(){ return [
    {t:'Eine Kafa, bitte.',topic:'Kaffee',go:function(A){ return coffee(A,Z); }},
    {t:A.isFound('mate')?'Wer sitzt da am Fenster?':'Warum steht da eine umgedrehte Tasse am Fenster?',topic:'Der Fenstertisch',if:!A.hasNote('b3_zdravko'),go:function(A){ return windowTable(A,Z); }},
    {t:'Die Karte an der Wand?',topic:'Die Karte',once:'zd1',go:async function(A){ await Z.say('Von fünfundachtzig. Damals wusste man noch, wo was ist.'); await A.wait(400); await Z.say('Die Dörfer, die Fähren, jeder Feldweg. Schauen Sie sie an. Sie ist umsonst. Der Kaffee nicht.'); A.setFlag('k3.zd.map'); }},
    {t:'Der Mann mit dem Mädchen. Aus dem Bus aus München.',topic:'Der Münchner Bus',once:'zd2',if:p==='k3_d2'&&A.flag('k3.b.arrived'),go:async function(A){ await Z.say('Davor. Der Sohn von Dida Mate.'); await A.wait(600); await Z.say('Ich habe ihn erkannt. Am Gang. Er hat mich nicht erkannt. Ich habe zugenommen. Er auch.'); }},
    {t:'Kommt heute ein Bus aus München?',topic:'Der Münchner Bus',once:'zd3',if:p==='k3_d3',go:async function(A){ await Z.say('Sonntags? Nein. Sonntags kommt aus München nur das Fernsehen.'); }},
    {t:'Hat Dida Mate beim Warten etwas gesummt?',topic:'Der Fenstertisch',if:A.hasNote('b3_zdravko')&&!A.hasNote('b3_hum'),go:function(A){ return hum(A,Z); }},
    {t:'Kennen Sie den Taxifahrer am Ostbahnhof?',topic:'Der Taxifahrer',once:'zd4',if:A.hasNote('v3_where')||A.flag('k3.x.taxiZd'),go:async function(A){ await Z.say('Den mit dem Mercedes? Wir waren eine Firma. Ein Depot, ein Kaffee um sechs.'); await A.wait(600); await Z.say('Jetzt sind wir zwei Bahnhöfe. Er fährt von drüben, ich schenke hier aus.'); await A.wait(500); await Z.say('Wenn sein Taxi vorbeifährt, hebt er die Hand. Ich auch. Das ist unser Gespräch.'); A.setFlag('k3.x.zdTaxi'); }},
    A.askOpt({
      v3_ljerka:async function(A){ await Z.say('Vlado, der Raucher?'); await A.wait(500); await Z.say('Vlado Rajić. Vulkanizer hinter dem Bulevar. Er kommt jeden Morgen um sieben auf einen Kaffee, steht an der Theke, zahlt und geht.'); await Z.say('Zehn Jahre, und ich weiß nicht, wie seine Stimme klingt.'); if (!A.hasNote('v3_where')) A.note('v3_where'); A.setFlag('k3.v.known'); },
      v3_mate:'Rajić? Der Vulkaniseur? Der kommt jeden Morgen. Wer hat Ihnen von ihm erzählt?',
      v3_where:'Rajić. Ja. Sieben Uhr, Kaffee, Mark auf die Theke, weg.',
      b3_mate:async function(A){ await Z.say('Mate Zelenika?'); await A.wait(800); await Z.say('Woher kennen Sie den Namen?'); await A.wait(600); if (!A.hasNote('b3_zdravko')) await windowTable(A,Z,true); else await Z.say('Dida Mate. Er ist tot. Und ich decke trotzdem für ihn.'); },
      k3_c_bridge:'Fahrer, die im Krieg geraucht haben? Alle. Die meisten fahren heute Taxi.',
      p3_munich:'Der Bus aus München kommt samstags um sechs. Sagt der Fahrplan. Er kommt, wann er will.',
      photo_full:'Achtundachtzig? Da hatte ich noch Haare. Und das Café hatte noch keinen Fernseher.',
      l3_skela:'Skela? Da sind wir früher zum Baden hingefahren. Mit dem Bus. Den Bus gibt es nicht mehr, die Fähre auch nicht.',
      l3_area:'Südlich der Stadt? Da ist nur noch Fluss und Dorf. Schauen Sie auf die Karte. Die weiß mehr als ich.',
      b3_folder:function(A){ return folderAsk(A,Z); }, b3_hum:function(A){ return hum(A,Z); }, s3_words:'Die Australier? Die haben hier gesessen und das Lied falsch gesungen. Mate hätte sie verbessert. Bis zum Fenster.',
      b3_coming:'Eine Fahrkarte. Ja. Ich habe sie ihm verkauft. Hier, an der Theke. Ich habe gesagt: Dida, du fährst? Er hat gesagt: Ich fahre.', vizitka:'Zelenika, München. Dann kommt er also wieder. Gut.' },
      ['Das weiß ich nicht. Ich weiß, wann die Busse fahren.','Fragen Sie mich was Leichteres. Kaffee oder Rakija.']),
    {t:'Danke, Zdravko.',bye:true,go:async function(A){ await Z.say(A.cycle('zdBye',['Bitte. Busse fahren, ich bleibe.','Kommen Sie wieder. Die Tasse steht.'])); }}
  ]; }); }
// ---------------------------------------------------------------- die alte Karte
async function oldMap(A){ var Z=A.npc('zdravko');
  if (!A.flag('k3.zd.map') && A.first('zdMapLine')){ await Z.say('Die Karte? Von fünfundachtzig. Damals wusste man noch, wo was ist.'); A.setFlag('k3.zd.map'); await A.wait(300); }
  // Revision (Regel 2): mit Mates Garagenschlüssel sucht Marko eine Straße, die es auf seinem Plan nicht gibt
  if (A.hasNote('b3_garage') && !A.hasNote('b3_street')){ await A.m('Bratstva i jedinstva. Da ist sie, auf der alten Karte: am Bahndamm, bei der Post. Auf meinem Plan steht dort ein anderer Name. Ich müsste beide nebeneinanderlegen.'); return; }
  await M.k3OldMap(A); }
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'door',name:'Zum Bussteig',exit:{to:'westbus'},look:'Die Glastür zum Bussteig. Draußen fährt ein Bus ab, ohne dass einer winkt.',g:{look:'Draußen sind die Busse. Hier drin die, die auf sie warten.'}},
 {id:'zdravko',npc:'zdravko',name:'Zdravko',hgt:30,talkDist:30,talk:talkZdravko,
   look:'Ein runder Mann hinter der Theke, kahl, mit Brauen wie zwei Bürsten. Weißes Hemd, schwarze Weste, ein Geschirrtuch über der Schulter. Er poliert ein Glas, das längst sauber ist.',
   give:{ plan:function(A){ return M.k3StreetCompare?M.k3StreetCompare(A):null; }, kljuc_garaza:'Zdravko: „Ein Garagenschlüssel. Die Sieben. Mate hatte die Garage bei der alten Post. Fragen Sie meine Karte, nicht mich.“',
     km:async function(A){ await A.npc('zdravko').say('Behalten Sie die. Das nächste Mal.'); }, photo_full:'Zdravko: „Achtundachtzig? Da hatte ich noch Haare.“', vizitka:'Zdravko: „Zelenika, München. Dann kommt er also wieder. Gut.“' },
   g:{look:'Er schaut manchmal zum Fenstertisch. Er weiß nicht, warum.',listen:'Er zählt halblaut die Busse, die einfahren. Er tut das, seit er denken kann.'}},
 {id:'mate',npc:'mate',name:'Mate',hgt:36,vis:function(S,G){ return mateHere(G); },talk:talkMate,
   look:function(A){ if (!A.isFound('mate')) return A.m('Ein leerer Stuhl am Fenstertisch. Daneben eine Thermoskanne, die niemandem gehört.'); return A.m('Ein alter Mann am Fenstertisch, schmal, gebeugt, grauer Filzhut, grauer Anzug aus den Siebzigern, Krawatte. Vor ihm eine Thermoskanne. Durch ihn hindurch sehe ich den Bussteig.'); },
   give:{ photo_full:'Mate: „Ein schönes Kind. Meine Enkelin ist auch so. Glaube ich.“', km:'Mate: „Lassen Sie. Ich habe meinen Tee.“', rueckfahrt:'Mate: „Sarajevo. Da fährt einer um sieben. Der ist immer pünktlich. Komisch.“' },
   g:{look:function(A){ if (!A.isFound('mate')) return mateFind(A); return A.g('Mate. Seine Leine geht zum Fenster hinaus, nach Süden. Zu einem Haus, glaube ich. Und in seiner Jackentasche ist etwas Schweres. Ein Schlüssel.'); },
     talk:function(A){ return talkMateG(A); },
     listen:async function(A){ if (!A.isFound('mate')) return mateFind(A); if (A.hasNote('b3_hum')) return A.g('Er summt. Bis zum Fenster. Dann hört er auf, als käme eine Tür.');
       await A.g('Er summt.'); await A.wait(700); await A.g('Ein altes Lied. Immer dieselbe Stelle, und dann hört er auf, als käme eine Tür.'); await A.wait(600); await A.g('Das Lied von den Australiern. Nur richtig. Bis zu der Stelle.'); A.note('b3_hum');
       if (A.marko){ await A.wait(500); await A.m('Bis zu welcher Stelle?'); await A.g('Wo sie am Fenster steht. Weiter kann er es nicht. Oder will nicht.'); } },
     sense:async function(A){ if (!A.isFound('mate')) return mateFind(A); if (A.flag('k3.b.mateSensed')) return A.g('Ein Tor. Ein Pfosten. Ein Bus, der nicht hält.'); A.setFlag('k3.b.mateSensed');
       await A.memory({title:'Nachhall – Mate',tint:'ghost',draw:M.mem&&M.mem.k3_mate,lines:['Ein Gartentor, Abend. Ein Mann mit Hut lehnt am Pfosten, eine Thermoskanne unter dem Arm.','In der Hand ein Schlüssel. Er dreht ihn, steckt ihn ein, holt ihn wieder heraus.','Ein Bus fährt vorbei. Er hält nicht. Der Mann bleibt stehen, bis die Rücklichter weg sind.']});
       await A.g('Er wartet nicht nur hier. Er wartet auch an einem Tor. Mit dem Schlüssel in der Hand.'); }}},
 {id:'bar_drawer',name:'Schublade unter der Theke',look:'Eine Schublade unter der Theke, mit einem Messingknopf. Zdravko stellt die Tasse darauf ab, wenn er zählt.',
   open:'Zdravkos Schublade. Ich mache keine fremden Schubladen auf. Schon gar nicht unter seinen Augenbrauen.',use:'Ich mache sie nicht auf.',
   g:{look:async function(A){ var G=A.G; if (A.hasNote('b3_folder')) return A.g('Die Mappe. Der Fahrschein. Der angefangene Brief. Sie liegen noch da.');
       await A.g('Durch das Holz: eine Mappe. Darin ein Fahrschein, blau.'); await A.wait(600); await A.g('Und ein Brief, angefangen. Zwei Zeilen.'); await A.wait(800); await A.g('Jemand hat die Mappe zweimal zurückgelegt. Mit beiden Händen.');
       A.note('b3_folder'); if (A.marko && (A.isFound('mate')||A.hasNote('b3_zdravko'))){ await A.wait(500); await A.m('Mates Mappe?'); await A.g('Sie riecht nach seinem Tee.'); } },
     sense:'Zwei Hände, die etwas hineinlegen und wieder herausnehmen. Und wieder hinein.'}},
 {id:'lena_k',npc:'lena',name:'Lena',hgt:44,vis:function(S,G){ return lenaHere(G); },talk:function(A){ return lenaFolder(A); },
   look:'Lena vor den Fotos an der Wand, den pinken Anorak offen. Sie sucht ein Gesicht.',g:{look:'Sie sucht ihn auf den Fotos. Sie wird ihn finden. Er lacht auf einem.'}},
 {id:'oldmap',name:'Alte Landkarte',look:function(A){ return oldMap(A); },use:function(A){ return oldMap(A); },read:function(A){ return oldMap(A); },
   with:{ plan:function(A){ return M.k3StreetCompare?M.k3StreetCompare(A):A.m('Mein Plan und die alte Karte.'); } },
   g:{look:function(A){ return A.g(A.hasNote('l3_skela')?'Skela. Da ist ein kleines Zeichen am Fluss. Ich sehe nicht gern hin.':'Eine Karte. Für mich sind Karten Bilder von Orten, an denen ich nie war.'); }}},
 {id:'bar',name:'Theke',look:'Eine Theke aus Resopal, eine Espressomaschine aus den Achtzigern, Rakijaflaschen mit handgeschriebenen Etiketten. Daneben ein Glas saure Gurken, das niemand bestellt.',
   use:function(A){ return coffee(A,A.npc('zdravko')); },take:'Die Rakija gehört Zdravko. Und um diese Uhrzeit auch noch dem Teufel.',
   g:{look:'Er poliert dasselbe Glas seit einer halben Stunde.'}},
 {id:'window_table',name:'Fenstertisch',look:function(A){ var G=A.G; if (seen(A)) return A.m('Am Fenstertisch sitzt Mate, den Hut auf, die Thermoskanne vor sich. Er sieht zu den Bussen.');
     return A.m(G.phase==='k3_d3'?'Der Fenstertisch. Leer. Die Tasse steht umgedreht auf der Untertasse.':'Ein Tisch am Fenster, mit Blick auf den Bussteig. Eine Tasse steht darauf, umgedreht auf der Untertasse, wie für einen, der gleich kommt.'); },
   use:function(A){ return A.m(seen(A)?'Der Platz ist besetzt. Auch wenn es keiner sieht.':'Ich setze mich nicht dahin. Zdravko sieht mich an, als hätte ich etwas vor.'); },
   g:{look:function(A){ return A.g(mateHere(A.G)?'Seine Thermoskanne dampft. Sie ist leer und dampft trotzdem.':'Der Stuhl ist leer. Heute wartet er woanders.'); }}},
 {id:'tv',name:'Fernseher',look:'Ein Fernseher in der Ecke, ohne Ton. Ein Fußballspiel aus einer Liga, die keiner kennt. Es steht null zu null.',use:'Lauter will ich ihn nicht. Und Zdravko auch nicht.',
   g:{look:'Er läuft, damit es nicht so still ist.'}},
 {id:'photos',name:'Fotos',look:function(A){ return A.m(A.isFound('mate')?'Fotos an der Wand. Auf einem sitzt Mate am Fenstertisch und lacht in die Kamera, die Thermoskanne vor sich. Derselbe Tisch wie jetzt. Derselbe Hut.':'Fotos an der Wand: Busfahrer vor ihren Bussen, eine Hochzeit im Café, eine Fußballmannschaft. Auf einem sitzt ein alter Mann mit Hut am Fenstertisch und lacht in die Kamera, eine Thermoskanne vor sich.'); },
   take:'Die Fotos gehören an die Wand. Sonst wüsste keiner mehr, wer hier gesessen hat.',
   g:{look:'Auf dem Foto lacht er. Jetzt lacht er nicht.',sense:'Ein Samstag. Er hat gelacht, weil Zdravko gesagt hat: Lach mal, Dida, du wartest doch sowieso.'}}
];
M.room('kafic',{ name:'Café „Zdravko“', scape:'k3_kafic',
  music:function(G){ return mateHere(G)?'k3_mate':'k3_istraga'; },
  state:function(G){ return {}; },
  actors:function(S,G){ var L=[], z=M.apos('kafic','zdravko',[192,95,'L']);
    L.push({id:'zdravko',ch:'zdravko',x:z[0],y:z[1],f:z[2]||'L',name:'Zdravko',idle:'polish',speechY:34});
    if (lenaHere(G)){ var l=M.apos('kafic','lena_k',[300,118,'L']); L.push({id:'lena',ch:'lena',x:l[0],y:l[1],f:l[2]||'L',name:'Lena',speechY:44}); }
    if (mateHere(G)){ var m=M.apos('kafic','mate',[250,118,'R']), w=M.spot('kafic','window_table');
      L.push({id:'mate',ch:'mate',x:m[0],y:m[1],f:m[2]||'R',name:'Mate',ghost:true,reveal:true,idle:'sit',talk:'sitTalk',speechY:38,
        anchor:w[2]?[w[0]+w[2]-6,w[1]+4]:null}); }
    return L; },
  hotspots:HS,
  enter:async function(A,from){ var G=A.G;
    if (A.first('kfFirst')){ await A.narrate('Ein kleines Café aus den Achtzigern. Resopaltische, ein Fernseher ohne Ton, eine alte Landkarte an der Wand. Es riecht nach Kaffee und nach nassen Jacken.'); }
    if (M.INTRO && M.INTRO.zdravko && M.isMet && !M.isMet(G,'zdravko') && M.introduce) await M.introduce(A,'zdravko');
    if (mateHere(G) && !A.isFound('mate') && G.malaOn && A.malaHere()) await mateFind(A);
    if (G.phase==='k3_d2' && mateHere(G) && A.isFound('mate') && A.first('kfD2')){ await A.narrate('Mate sitzt wieder am Fenstertisch. Er hat die Thermoskanne aufgeschraubt und wieder zugeschraubt.'); if (A.flag('k3.b.promise')){ await A.npc('mate').say('Sie haben nachgesehen. Danke.'); await A.npc('mate').say('Er kommt mit dem nächsten.'); } }
    if (G.phase==='k3_d3' && A.first('kfD3')){ await A.m('Der Fenstertisch ist leer. Die Tasse steht umgedreht auf der Untertasse.'); if (G.malaOn && A.malaHere()) await A.g('Er ist nicht hier. Heute wartet er woanders.'); }
    if (lenaHere(G)) await lenaFolder(A); }
});
})(M);

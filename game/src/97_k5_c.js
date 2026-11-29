/* ===== 97_k5_c.js — Kapitel 5, Szenen III (Kanon 11/2026, design/K5_ENTHUELLUNG.md 3.8–3.11): Samstag „Zehn nach elf“.
   Frühstück in der Pension; um 11:10 klopft Marko an Nadas Tür in Bistrik (97_k5_d.js), die Zeichnung im Atem, „Stigla si.“;
   die Drei um 11:44 mit beiden Fahrscheinen von 1993, Nada und Jasna in der Reihe dahinter („Vaš muž je uzeo njene boce.“);
   die Endstation (Hajras zwei Taschen, Rade: „Dva.“); Ružas Tor: Schlag 5 „Das Versprechen“ (die Hände voll, Mala klopft, „Hvala, mala“,
   im Licht sitzt Zoran); das Mittagessen unter Ružas Dach. Der Montag: das Wasser, Zorans Begräbnis, Ružas Küche, die letzte Zeichnung. ===== */
(function(M){
'use strict';
function F(A,k){ return !!A.flag(k); }
function ph(A){ return A.G.phase; }
function has(A,id){ return A.G.notes.indexOf(id)>=0; }
function inv(A,id){ return A.G.inv.indexOf(id)>=0; }
function gHere(A){ return A.G.malaOn && A.malaHere() && !A.isMala(); }
function C(){ return M.k5Carry||{}; }
async function dayCheck(A){ if (M.k5DayCheck) await M.k5DayCheck(A); }

// ================================================================ Samstag: Frühstück in der Pension
M.k5SatStart=async function(A){ var J=A.npc('jasna'), H=A.npc('hajra');
  await A.narrate('Samstag. Lanas sechsunddreißigster Geburtstag. Sonne, und überall läuft Schmelzwasser.');
  await A.wait(400); await H.say('Iss, sine. Heute ist ein langer Tag. Lange Tage fängt man mit Burek an.');
  await J.say('Um elf vierundvierzig fährt eine Drei an der Haltestelle am Fluss, unter Bistrik. Ich steige ein.'); await A.wait(300); await J.say('Am Donnerstag habe ich gesagt: noch nicht. Heute ist nicht mehr noch nicht.');
  if (A.G.malaOn){ await A.wait(400); await A.g('Zehn nach elf. Nadas Tür.'); await A.m('Ich weiß.'); }
  A.save(); };
M.k5SatPension=async function(A,from){ return; };
M.k5SatBreakfast=async function(A){ return A.m(F(A,'k5.sat.left')?'Mamas Tasse steht noch da, halb voll. Sie trinkt nie aus, wenn sie nervös ist.':'Burek, Kaffee, ein gekochtes Ei. Mama isst nichts. Sie sieht auf die Uhr.'); };
M.k5SatTinEarly=async function(A){ var J=A.npc('jasna');
  await A.narrate('Ich lege Mama die Dose hin. Sie macht sie auf. Zwei Fahrscheine. Sie liest die Bleistiftschrift auf der Rückseite.'); await A.wait(500);
  await J.say('Za prvu trojku poslije rata.'); await A.wait(400); await J.say('Die sind nicht für mich, Marko. Das sehe ich an der Schrift. Die sind für dich.');
  await A.narrate('Ich stecke die Dose wieder ein.'); };
M.k5SatJasna=async function(A){ var J=A.npc('jasna'), r=A.room.id;
  if (r==='pansion5') return J.say(A.cycle('k5sjP',['Elf vierundvierzig. Ich bin pünktlich. Ich war immer pünktlich. Die anderen waren zu spät.','Ich gehe gleich. Lass mich noch austrinken. Ich trinke nicht aus. Ich weiß.']));
  if (r==='kuca5' && M.k5LunchJasna) return M.k5LunchJasna(A);
  return J.say('…'); };
M.k5SatHajra=async function(A){ var H=A.npc('hajra'); if (A.room.id==='carsija5') return H.say(A.cycle('k5shC',['Zwei Taschen. Schwer. Jasna hat gesagt, wie Ruža.','Ruža hat hier gestanden. Jeden Samstag. Ich habe sie gesehen, von der Bank aus.']));
  return H.say(A.cycle('k5shP',['Geh, sine. Deine Mama ist schon weg. Sie hat das Ei nicht gegessen.','Mittag an der Endstation. Zwei Taschen. Ich habe schon gepackt.'])); };
M.k5SatPensionExit=async function(A){ if (!F(A,'k5.sat.left')){ A.setFlag('k5.sat.left'); await A.narrate('Mama zieht die Handschuhe an. „Ich gehe zu Fuß bis zur Haltestelle am Fluss. Ich warte da. Ich warte gern, heute.“ Sie geht vor.'); A.despawn('jasna'); } return true; };
M.k5SatTinStan=async function(A,id){ return A.m('Die Dose bleibt bei mir. Heute ist sie für die Drei.'); };

// ================================================================ Die Drei (11:44)
M.k5SatTram=async function(A){ var G=A.G, N=A.npc('nada');
  await A.narrate('Um halb zwölf zieht Nada den Mantel an. Sie sagt nicht, wohin. Sie weiß es.');
  await A.fade(8,900); await A.card({kicker:'',title:'Elf Uhr vierundvierzig',sub:'Die Drei, Haltestelle am Fluss, unter Bistrik',ms:3200});
  await A.goto('tramvaj5',{x:200,y:126,f:'L',noEnter:true}); A.music('k2_otkrice');
  await M.k5SatRide(A); };
M.k5TramEnter=async function(A,from){ return; };
M.k5SatRide=async function(A){ var G=A.G, J=A.npc('jasna'), N=A.npc('nada'), c=C();
  A.set('view','museum'); A.set('moving',true); A.rebuild();
  await A.narrate('An der Haltestelle hat Mama gewartet, im guten Mantel. Als die Drei hält, steigt sie als Erste ein.'); await J.say('Jetzt.');
  if (G.malaOn){ A.placeG(166,108,'R'); await A.wait(400); await A.narrate('Mala nimmt den Platz am Fenster. Ich stelle mich neben sie. Nada und Mama setzen sich in die Reihe dahinter.'); }
  else await A.narrate('Ich stelle mich ans Fenster. Nada und Mama setzen sich in die Reihe dahinter.');
  await A.wait(500); await A.narrate('Ich nehme die beiden Fahrscheine aus der Dose. Vergilbt, die Rückseite in Bleistift. Neunzehnhundertdreiundneunzig.');
  A.sfx('ticket'); await A.wait(400); A.sfx('ticket'); await A.narrate('Der Entwerter nimmt sie mit einem Klacken. Klack. Klack. Als hätte er gewartet.'); A.setFlag('k5.sat.validated');
  if (F(A,'k5.p.ticket')){ A.sfx('ticket'); await A.narrate('Meinen Fahrschein vom Busbahnhof gebe ich Mama. Sie entwertet ihn. Klack.'); }
  else { await A.narrate('Mama kauft einen beim Fahrer. Achtzig Pfennig. Klack.'); }
  if (F(A,'k5.d2.damir')){ await A.narrate('Vorn sitzt Damir. Er sieht im Spiegel die zwei Frauen in der Reihe hinter dem Fenster.'); await A.npc('damir').say('Lieber zu viele Fenster als zu wenige.'); }
  A.set('view','yellow'); A.rebuild(); await A.wait(900);
  if (G.malaOn){ await A.g('Die erste Drei.'); await A.wait(500); await A.g('Ich dachte, sie schaukelt mehr.'); A.shake(400); await A.narrate('Die Bahn bremst.'); await A.g('Drži se.'); await A.m('„Halt dich fest.“'); }
  await A.wait(1200); await A.narrate('Hinter uns sagt lange keine etwas.');
  await A.wait(1200); await N.say('Vaš muž je uzeo njene boce.'); await A.m('„Ihr Mann hat ihre Flaschen genommen.“');
  await A.wait(1800); await J.say('…Und Ihre Tochter hat meinen Sohn nach Hause gebracht.');
  await A.wait(1200); await A.narrate('Nada nimmt Mamas Hand. Sie sehen beide nach vorn. Nicht einander an.');
  if (G.malaOn){ await A.wait(700); await A.narrate('Mala sieht aus dem Fenster. Sie lächelt. Mit dem ganzen Gesicht, wie auf dem Foto nach dem Friseur.'); }
  A.set('view','bascarsija'); A.rebuild(); await A.wait(900);
  A.sfx('tramBell'); await A.narrate('Endstation.');
  A.setFlag('k5.sat.rode'); await A.goto('carsija5',{x:120,y:124,f:'R',noEnter:true}); A.music('k2_mala');
  await M.k5SatEnd(A); };
M.k5Validate=async function(A){ return A.m(F(A,'k5.sat.validated')?'Klack. Zwei Fahrscheine von dreiundneunzig, mit dem Datum von heute.':'Klack. Ein Datum, eine Uhrzeit. Heute.'); };
M.k5TramTalk=async function(A,id){ var t={ jasna:'Jetzt. Am Donnerstag habe ich noch nicht gesagt.',nada:'Sie hat immer gesagt, die Drei schaukelt. Sie schaukelt.' }[id]; return A.npc(id).say(t||'…'); };
M.k5TramLook=async function(A,id){ var t={ jasna:'Mama, in der Reihe hinter dem Fenster. Ihre Hand liegt in Nadas.',nada:'Nada daneben. Sie sieht nach vorn. Ihre Hand hält Mamas.' }[id]; return A.m(t||'…'); };

// ================================================================ Endstation: Hajras Taschen
M.k5SatEnd=async function(A){ var H=A.npc('hajra'), R=A.npc('rade');
  await A.narrate('Endstation. Hajra steht da, mit zwei Taschen. Wie Ruža. Neben ihr Ana, Mia und Niko.'); await H.say('Evo me. Dvije torbe.'); await A.m('„Hier bin ich. Zwei Taschen.“');
  await A.wait(500); await A.narrate('Rade sieht mich an. Dann lange den leeren Platz neben mir. Er schreibt.'); await R.say('Dva.'); await A.m('Zwei?'); await R.say('Ich zähle, was ich sehe.');
  await A.wait(500); await H.say('Nosi, sine. Ja sam stara. Gore kod Ruže.'); await A.m('„Trag du, Junge. Ich bin alt. Hinauf zu Ruža.“');
  A.give('taschen'); await A.narrate('Hajra drückt mir die Taschen in die Hände. Pita, Brot, Ajvar. Schwer. Die Henkel schneiden in die Finger.');
  await A.wait(400); await A.narrate('Die Mütter gehen mit Hajra und den Kindern noch in die Kovači, den Kuchen holen. „Geh vor. Wir kommen nach.“ Nada dreht sich einmal um. Dann geht sie weiter.'); A.setFlag('k5.sat.bagsGiven'); ['hajra','ana','niko','mia'].forEach(function(id){ A.despawn(id); });
  if (A.G.malaOn) await A.g('Jetzt wir. Hinauf. Zu deiner Baka.');
  A.save(); };
M.k5SatCarsija=async function(A,from){ return; };
M.k5SatCarsijaStop=async function(A){ return A.m('Die Drei fährt zurück. Ohne uns.'); };
M.k5SatRade=async function(A){ return A.npc('rade').say(A.cycle('k5srR',['Dva. Ich habe es aufgeschrieben.','Ich zähle, was ich sehe. Seit 1979.'])); };
M.k5WalkUp=async function(A){ var G=A.G;
  if (!(ph(A)==='k5_sat' && F(A,'k5.sat.rode') && !F(A,'k5.sat.gate'))) return A.m('Die Gasse hinauf nach Vratnik. Steil. Heute nicht.');
  if (!inv(A,'taschen')) A.give('taschen');
  A.setFlag('k5.sat.walk'); await A.fade(8,700);
  await A.narrate('Die Treppe hinauf. Die Taschen ziehen an den Armen, wie zwei Kanister.'); if (G.malaOn){ await A.g('Polako.'); await A.m('„Langsam.“'); }
  await A.narrate('Die Biegung. Die Mauer. Unter uns die Stadt.');
  if (G.malaOn){ await A.g(F(A,'k5.sat.silent')?'Du hast nichts gesagt. In der Küche. Gut.':'Du hast etwas gesagt. Sie hat dich gehalten. Auch gut.'); await A.g('Von hier sieht man den Weg der Drei. Fast ganz.'); }
  await A.goto('vratnik5',{x:220,y:120,f:'R',noEnter:true}); A.music('k2_mala');
  await M.k5Farewell(A); };
M.k5SatVratnik=async function(A,from){ return; };

// ================================================================ Ružas Tor: Schlag 5 „Das Versprechen“
M.k5Farewell=async function(A){ var G=A.G; if (F(A,'k5.sat.gate')||F(A,'k5.sat.atGate')) return;
  if (!G.malaOn){ G.malaOn=true; A.malaJoin({fadeIn:false}); }
  A.setFlag('k5.sat.atGate');
  await A.narrate('Ružas Tor. Grün, die Farbe blättert. Der Weg hinter uns ist nass vom Schnee, der schmilzt.');
  await A.narrate('Ich stehe davor, mit zwei Taschen. Ich kann nicht klopfen.');
  await A.g('Hier.'); await A.m('Ich weiß. Am Donnerstag hast du schon „Hier“ gesagt.'); await A.g('Ich wusste nicht, warum.');
  A.save(); };
M.k5SatGate=async function(A){ var G=A.G;
  if (F(A,'k5.sat.gate')) return true;
  if (F(A,'k5.sat.atGate') && !F(A,'k5.sat.tor')){
    if (A.isMala()){ await M.k5GateKnock(A); return false; }
    var n=G.flags['k5.sat.handsFull']=(G.flags['k5.sat.handsFull']||0)+1;
    if (n===1){ await A.m('Die Hände sind voll. Ich kann nicht klopfen.'); await A.wait(300); await A.m('Ich könnte die Taschen abstellen. Ich stelle sie nicht ab. Ich weiß nicht, warum nicht.'); if (gHere(A)){ await A.wait(400); await A.g('Lass sie. Ich kann es.'); } }
    else await A.m(A.cycle('k5hf',['Die Taschen. Ich halte sie fest, als wären sie voll Wasser.','Ich kann nicht klopfen. Mala kann es.']));
    return false; }
  if (F(A,'k5.sat.walk')){ await M.k5Farewell(A); return false; }
  await A.m('Später. Erst die Drei.'); return false; };
M.k5GateSense=async function(A){ var p=ph(A);
  if (p==='k5_sat' && F(A,'k5.sat.atGate') && !F(A,'k5.sat.tor')) return M.k5GateKnock(A);
  if (F(A,'k5.sat.gate')) return A.g('Offen.');
  if (p==='k5_pro'||p==='k5_d1') return A.g('Hier. Ich weiß nicht, warum hier. Meine Hand will klopfen. Zweimal kurz, einmal lang.');
  return A.g('Hier habe ich gestanden. An einem Tag, an dem es warm war.'); };
M.k5GiveBagsGate=async function(A){ return M.k5SatGate(A); };
M.k5GateKnock=async function(A){ var G=A.G; if (F(A,'k5.sat.tor')) return;
  A.setFlag('k5.sat.tor');
  await A.narrate('Mala hebt die Hand.'); await A.wait(500);
  A.sfx('knock'); await A.wait(260); A.sfx('knock'); await A.wait(620); A.sfx('knock'); await A.wait(400);
  await A.narrate('Diesmal hört man es. Zweimal kurz, einmal lang.');
  if (A.isMala()){ await A.switchTo('marko'); await A.wait(300); }
  A.music('k2_sjecanje');
  await M.k5PlayApril(A,'k5_tor',{title:'Ružas Tor, 19. April 1993',tint:'memory',draw:M.mem&&M.mem.k5_tor,lines:[
    'Ich stehe vor Bakas Tor mit zwei Kanistern. Ich kann nicht klopfen.',
    'Das Mädchen mit dem Block klopft für mich. Zweimal kurz, einmal lang. „Damit deine Baka weiß, dass du es bist. Und nicht die Nachricht.“',
    'Sie weiß, dass die Nachricht kommt. Ich weiß es auch. Keiner sagt es.',
    'Ich sage: „Hvala, mala.“ Ich bin vierzehn, sie ist größer. Sie lacht, und dabei weint sie.',
    'Sie sagt: „Kad prođe rat, vozimo se prvom trojkom.“ Wenn der Krieg vorbei ist, fahren wir die erste Drei.']});
  await A.wait(1600); await A.m('…Hvala, mala.');
  await A.wait(900); await A.g('Jetzt weißt du, woher ich den Namen habe. In Split hast du gesagt: Das ist kein Name.');
  await A.wait(500); await A.m('Ich habe ihn dir gegeben.'); await A.g('Und ich habe ihn behalten, als ich alles andere vergessen habe.'); await A.wait(500); await A.g('Sogar ihn.');
  await A.wait(800); await A.m('Mali čeka.'); await A.g('Du hast gewartet. Ohne es zu wissen. Ich auch.');
  await A.wait(800); await A.g('Er hat gesagt: Pass auf ihn auf. Ich habe gesagt: Wir fahren die Drei.'); await A.g('Das Erste war seins. Das Zweite war meins.'); await A.wait(500); await A.g('Jetzt habe ich beides gehalten.');
  A.note('f5_tor'); A.save();
  await farewell(A); };
async function farewell(A){ var G=A.G, gx=254, gy=115;
  await A.wait(600); A.sfx('door'); await A.narrate('Das Tor geht auf. Keiner hat es aufgemacht. Dahinter die Haustür, offen, und Ružas Küche.');
  try{ await A.walkG(gx-6,gy+2); }catch(e){}
  await A.crossOpen(gx,gy+2,{w:18,h:72}); await A.narrate('In der Tür wird es hell. Nicht viel. Wie wenn drinnen einer das Licht anmacht.');
  var c=await A.choose([{t:'Was siehst du im Licht?',id:'ask'},{t:'(Warten.)',id:'wait',silent:true}],{title:'Am Tor',conv:false});
  if (c==='wait') await A.wait(1600);
  await A.g('Ružas Küche. Der Herd ist an. Auf dem Schrank liegen Quitten.'); await A.wait(500);
  await A.g('Am Tisch sitzt ein Mann. Blaue Jacke. Brille.'); await A.wait(700); await A.g('Er hebt die Hand.');
  await A.wait(900); await A.m('Papa.'); await A.wait(600);
  await A.g('Er wartet doch.'); await A.m('Auf wen?'); await A.g('Darauf, dass ich sage, dass ich aufgepasst habe.');
  await A.wait(600); await A.narrate('Sie dreht sich zu mir um.'); await A.g('Kommst du?');
  var used={};
  for (var k=0;k<4;k++){ var o=[{t:'Nein.',id:'n1'},{t:'Nein. Ich bleibe hier.',id:'n2'},{t:'(Den Kopf schütteln.)',id:'n3',silent:true}]; if (!used.later) o.push({t:'Noch nicht.',id:'later'});
    var a=await A.choose(o,{title:'Kommst du?',conv:false}); if (a!=='later'){ A.setFlag('k5.sat.no',a); break; } used.later=true; await A.g('Ich weiß. Ich meine heute.'); }
  await A.g('Gut. Diesmal ist es wahr.');
  await A.wait(500); await A.narrate('Sie hebt die Hände, als würde sie mir die Jacke zumachen. Bis oben. Ich stelle die Taschen ab und mache sie selbst zu. Dann sieht sie auf meine Mütze.');
  var cap=await A.choose([{t:'(Die Mütze gerade rücken.)',id:'straight',silent:true},{t:'(Sie schief lassen.)',id:'crooked',silent:true}],{title:'Die Mütze',conv:false});
  A.setFlag('k5.sat.cap',cap); await A.g(cap==='straight'?'Wer bist du?':'Gut. Sonst erkenne ich dich nicht.');
  await A.wait(400); await A.g('Drži se, mali.'); await A.m('„Halt dich fest, Kleiner.“');
  await A.g('Nimm meine Hand. Bis an den Rand.');
  await A.narrate('Ich nehme ihre Hand. Sie wiegt nichts. Wir gehen bis zur Schwelle. Weiter geht es für mich nicht.');
  try{ await A.walkM(gx-22,gy+4); }catch(e){}
  for (var j=0;j<6;j++){ var l=await A.choose([{t:'(Loslassen.)',id:'go',silent:true},{t:'(Noch nicht.)',id:'not',silent:true}],{title:'An der Schwelle',conv:false});
    if (l==='go') break; await A.g('Ich bin hier.'); await A.narrate('Eine Weile stehen wir.'); }
  await A.narrate('Ich lasse los.'); await A.wait(500);
  await A.g('Jetzt bin ich fertig.');
  await A.narrate('Sie geht hinein. Am Tisch steht Papa auf. Er nimmt ihr nichts ab. Er gibt ihr die Hand.');
  try{ await A.walkG(gx+2,gy-2); }catch(e){} A.sfx('shimmer'); A.malaLeave(); await A.crossClose();
  A.sfx('door'); A.setFlag('k5.sat.gate'); G.malaOn=false; A.music('silence');
  await A.wait(800); await A.narrate('Die Tür fällt zu. Leise. Wie wenn einer sie mit der Hand begleitet.');
  await A.wait(900); await A.narrate('Ich sehe hin, bis nichts mehr zu sehen ist. Dann mache ich die Tür wieder auf. In der Küche knackt der Herd. Auf dem Schrank liegen Quitten. Am Tisch sitzt keiner.');
  await A.wait(900); await A.m('Mein Kopf ist still.');
  A.save(); await A.wait(1200); A.music('k2_sjecanje');
  await A.narrate('Ich stelle Hajras Taschen auf den Tisch. Nach einer Weile kommen die Stimmen der anderen die Gasse herauf. Hajra, Mia, die Mütter.');
  A.take('taschen');
  await A.goto('kuca5',{x:156,y:128,f:'L',noEnter:true});
  await M.k5Lunch(A); }
// ---------------------------------------------------------------- Das Mittagessen unter Ružas Dach (Nachklang)
M.k5Lunch=async function(A){ if (F(A,'k5.sat.lunch')) return; var N=A.npc('nada'), J=A.npc('jasna');
  await A.narrate('Hajras Pita, Mamas Sarma, Brot von Dragica. Mia sucht unter dem Tisch nach Mačak, der in Kovači geblieben ist.');
  await A.wait(500); await A.narrate('Nada stellt Tassen hin. Sechs. Nicht sieben. Sie fragt nicht.');
  await A.wait(600); await A.narrate('Mama sieht hinauf, zur Decke, unter dem neuen Dach.'); await J.say('Drunter.'); await A.narrate('Mehr sagt sie nicht.');
  A.setFlag('k5.sat.lunch'); A.save(); };
M.k5LunchJasna=async function(A){ var J=A.npc('jasna'), N=A.npc('nada');
  if (F(A,'k5.sat.done')) return J.say('Behalte ihn.');
  await A.narrate('Ich lege die zwei Fahrscheine auf den Tisch, zwischen Mama und Nada. Entwertet, mit dem Datum von heute. Auf der Rückseite die Bleistiftschrift von dreiundneunzig.');
  await A.wait(700); await A.narrate('Nada nimmt einen.'); await N.say('Njen.'); await A.m('„Ihrer.“');
  await A.wait(500); await A.narrate('Den anderen schiebt sie über das Wachstuch zu mir.'); await N.say('Vaš.'); await A.m('„Ihrer.“');
  await A.wait(500); await J.say('Behalte ihn.'); await A.m('Ja.');
  if (inv(A,'dose_lana')) A.take('dose_lana');
  A.setFlag('k5.sat.done'); A.save(); await dayCheck(A); };
M.k5SatLoad=async function(A){ var G=A.G, r=A.room&&A.room.id;
  if (F(A,'k5.sat.knock') && !F(A,'k5.sat.drawn') && r!=='stanb5'){ await M.k5Bring(A,'stanb5',{at:[44,122,'R']}); return; }
  if (F(A,'k5.sat.drawn') && !F(A,'k5.sat.rode')){ await M.k5SatTram(A); return; }
  if (F(A,'k5.sat.tor') && !F(A,'k5.sat.gate')){ if (r!=='vratnik5') await A.goto('vratnik5',{x:220,y:120,f:'R',noEnter:true}); await farewell(A); return; }
  if (F(A,'k5.sat.walk') && !F(A,'k5.sat.atGate')){ await A.goto('vratnik5',{x:220,y:120,f:'R',noEnter:true}); await M.k5Farewell(A); } };

// ================================================================ Ružas Küche (alle Tage)
M.k5KucaEnter=async function(A,from){ var p=ph(A); if (A.isMala()) return;
  if (p==='k5_pro' && A.first('k5kuPro')){ await A.narrate('Ružas Küche. Der Herd ist warm. Weiße Tücher über den Möbeln. Auf dem Schrank Quitten, auf Zeitungen von 1994, gelb und runzlig. Sie riechen noch.'); return; }
  if (p==='k5_epi' && inv(A,'kanister_voll') && !F(A,'k5.e.water')) return deliverWater(A);
  if (p==='k5_epi' && !F(A,'k5.e.funeral') && A.first('k5kuEpi')){ await A.m('Ružas Küche am Montagmorgen. Hajra hat schon geheizt. Auf dem Herd steht Ružas Džezva und wartet auf Wasser.'); } };
M.k5KucaExit=async function(A){ var p=ph(A);
  if (p==='k5_sat' && F(A,'k5.sat.gate') && !F(A,'k5.sat.done')){ await A.m('Nicht jetzt. Mama sieht auf meine Jackentasche. Da sind die Fahrscheine.'); return false; }
  if (p==='k5_epi' && F(A,'k5.e.funeral')){ await A.m('Ich bleibe. Heute Abend gehe ich nirgendwohin.'); return false; }
  return true; };
M.k5KucaTable=async function(A){ var p=ph(A);
  if (p==='k5_sat' && F(A,'k5.sat.gate')) return A.m('Sechs Tassen. Ich zähle sie zweimal. Sechs.');
  if (p==='k5_epi' && F(A,'k5.e.funeral')) return A.m('Ružas Tassen, die mit Sprung. Kaffee aus dem Wasser von heute früh. Er schmeckt nach Stein und nach Malz.');
  return A.m(A.cycle('k5kuT',['Der Tisch. Wachstuch mit Kirschen. Darauf hat Papa seinen Namen geschrieben, mit roter Farbe, aus Versehen. Man sieht es noch.','Drei Stühle. Einer wackelt.'])); };
M.k5KucaWindow=async function(A){ var p=ph(A);
  if (p==='k5_epi' && F(A,'k5.e.final') && !F(A,'k5.e.done')) return lastDrawing(A);
  if (p==='k5_epi' && F(A,'k5.e.done')) return A.m('Das Fenster ist klar. Dahinter ist die Stadt.');
  return A.m(A.cycle('k5kuW',['Das Küchenfenster. Dahinter das Tal, die Stadt, die Hänge des Trebević.','Von hier hat Großmutter uns kommen sehen. Papa und mich, mit den Kanistern.'])); };
M.k5KucaTalk=async function(A,id){ var p=ph(A), P=A.npc(id);
  if (id==='jasna' && p==='k5_pro') return M.k5TalkJasna(A);
  if (p==='k5_sat'){ if (id==='jasna') return M.k5LunchJasna(A);
    var t={ nada:['Sechs Tassen. Ich habe richtig gezählt.','Sie hat immer gesagt, bei der Drei schaukelt es. Heute hat es geschaukelt.'],hajra:['Iss, sine. Pita kalt ist auch Pita.','Der Herd zieht gut. Ruža hat ihn geliebt. Ich auch.'],
      ana:['Mama hat in der Drei gesessen. Ich glaube, sie hat Nadas Hand gehalten. Die ganze Fahrt.','Niko fragt die ganze Zeit nach dem Mädchen.'],mia:['Wo ist Mačak?','Hier riecht es nach Quitten.'],niko:['Das Mädchen ist weg.','Sie hat gewinkt. Dann ist sie gegangen. In das Haus. Zu dem Mann.'] }[id];
    return P.say(t?A.cycle('k5lu'+id,t):'…'); }
  if (p==='k5_epi'){ if (id==='jasna' && M.k5EpiJasna) return M.k5EpiJasna(A);
    var e={ nada:['Ich habe im Januar keinen Brief geschrieben. Im nächsten Januar auch nicht.','Der Kaffee ist gut. Das Wasser ist gut. Sie haben es getragen.'],hajra:['Der Eimer auf dem Dachboden ist trocken. Ich sehe trotzdem jeden Tag nach.','Morgen fährst du. Komm wieder. Mačak vermisst dich. Und das Burek.'],
      ana:['Papa hat ein Grab. Ich bin neunzehn Jahre ohne Grab ausgekommen. Es ist trotzdem besser so.','Mia will Bosnisch lernen. Sie sagt, damit sie versteht, was Nada über Plätzchen sagt.'],mia:['Onkel Marko, kommst du im Sommer?','Ich esse Nikos Kuchen. Er merkt es nicht.'],niko:['Das Mädchen ist weg.','Sie hat gewinkt.'] }[id];
    return P.say(e?A.cycle('k5ep'+id,e):'…'); }
  return P.say('…'); };
M.k5KucaLook=async function(A,id){ var p=ph(A); var t={ jasna:p==='k5_epi'?'Mama am Herd, die Džezva in der Hand. Sie gießt langsam, damit kein Tropfen danebengeht.':'Mama am Tisch, im Mantel, mit einer Tasse.',
  nada:p==='k5_epi'?'Nada am Fenster, die Hände um die Tasse. Sie sieht hinaus, nicht auf den leeren Platz.':'Nada, die Tassen zählend. Sechs.',hajra:'Hajra, die Hände an der Schürze, obwohl sie trocken sind.',ana:'Ana mit Niko auf dem Schoß.',mia:'Mia, unter dem Tisch, auf der Suche nach einem Kater, der nicht da ist.',niko:'Niko winkt dem Fenster.' }[id];
  return A.m(t||'…'); };

// ================================================================ Montag: das Wasser, Zorans Begräbnis, die letzte Zeichnung
M.k5EpiStart=async function(A){ var H=A.npc('hajra');
  await A.narrate('Montag. Mein Kopf ist still. Seit Samstag. Ich wache auf und warte auf das Pochen, und es kommt nicht.');
  await A.wait(400); await H.say('Heute Papa, sine. Um elf. Ich habe deinen Anzug gebügelt. Er war nicht zerknittert. Ich habe ihn trotzdem gebügelt.');
  await A.m('Heute Abend trinken wir Kaffee unter Ružas Dach. Mit Wasser von der Brauerei. Ich hole es selbst.');
  if (!inv(A,'kanister') && !inv(A,'kanister_voll')) A.give('kanister');
  A.save(); };
M.k5EpiPension=async function(A,from){ return; };
M.k5EpiHajra=async function(A){ return A.npc('hajra').say(A.cycle('k5ehH',['Hol das Wasser, sine. Und trag es selbst. Das macht man so.','Der Kanister steht da, wo du ihn hingestellt hast. Ich habe ihn ausgespült.'])); };
M.k5EpiJasna=async function(A){ var J=A.npc('jasna');
  if (F(A,'k5.e.final')) return J.say(A.cycle('k5ejK',['Es tropft nicht.','Achtzehn Jahre bezahlt. Natürlich tropft es nicht.']));
  return J.say('Bring das Wasser, Marko. Ich koche den Kaffee.'); };
M.k5EpiPivara=async function(A,from){ if (A.first('k5epPv')){ await A.narrate('Früh. Keiner steht an. Kein Klappern, keine Stimme, kein Kinderwagen. Mein Kopf ist still.'); await A.m('Der Hahn läuft. Und keiner wartet.'); } };
M.k5EpiPivaraExit=async function(A){ return true; };
M.k5EpiTap=async function(A){
  if (inv(A,'kanister_voll')) return A.m('Der Kanister ist voll. Zwanzig Liter. Er muss nach Vratnik.');
  if (!inv(A,'kanister')) return A.m('Ich habe nichts, worin ich das Wasser tragen kann.');
  A.setFlag('k5.e.flow'); A.set('flow',true); A.rebuild(); A.sfx('pour');
  await A.narrate('Ich halte den blauen Kanister unter den Hahn. Das Wasser läuft hinein, eiskalt, und es dauert. Zwanzig Liter dauern.'); await A.wait(900);
  A.take('kanister'); A.give('kanister_voll'); A.setFlag('k5.e.flow',false); A.set('flow',false); A.rebuild();
  await A.m('So schwer wie damals. Ich bin größer geworden, er nicht.'); await A.m('Jetzt hinauf. Nach Vratnik, in Ružas Küche.'); A.save(); };
M.k5EpiVratnik=async function(A,from){ if (inv(A,'kanister_voll') && A.first('k5epVr')){ await A.narrate('Hinauf nach Vratnik. Die Treppen, die Biegung, die Mauer. Ich setze den Kanister nicht ab. Nicht einmal.'); } };
async function deliverWater(A){ A.take('kanister_voll'); A.setFlag('k5.e.water');
  await A.narrate('Ich stelle den Kanister in Ružas Küche ab, neben den Herd. Hajra sieht hinein.'); await A.npc('hajra').say('Pun. Ni kap prosuo.'); await A.m('„Voll. Keinen Tropfen verschüttet.“');
  A.save(); await dayCheck(A); }
M.k5EpiBare=async function(A,from){ return; };
M.k5EpiGrave=async function(A){ return A.m('Lanas Pfosten. Der Ableger hat über Nacht ein Blatt mehr. Oder ich habe gestern nicht genau gezählt.'); };
M.k5EpiBareTalk=async function(A,id){ var t={ jasna:'Ružas Wort.',ana:'Papa.',nada:'Jetzt liegen sie nicht weit voneinander. Zwei Reihen.',hajra:'Ich bringe Pita.',kolar:'Ich komme zu allen, die ich gefunden habe.',sehic:'Ich habe es aufgeschrieben.',mia:'Ich habe eine Blume für Opa.',niko:'Wo ist das Mädchen?',fra:'Neka mu je laka zemlja. Möge ihm die Erde leicht sein.' }[id]; return A.npc(id).say(t||'…'); };
M.k5Zoran=async function(A){ if (F(A,'k5.e.zoranDone')) return; var J=A.npc('jasna2'), Fr=A.npc('fra'), N=A.npc('nada2');
  await A.narrate('Bare, elf Uhr. Der katholische Teil, zwei Reihen hinter Lanas Pfosten. Ein frisches Doppelgrab und ein Holzkreuz mit einer weißen Tafel: ZORAN VUKOVIĆ · 1951 – 1993.');
  await A.narrate('Mama, Ana und die Kinder. Nada, Hajra, Herr Šehić, Frau Kolar. Und Fra Ivo von Sveti Ante, der Kirche unten in Bistrik, ein paar Schritte von der Brauerei. Über der braunen Kutte das weiße Chorhemd, eine violette Stola.');
  await A.narrate(F(A,'k5.d2.damir')?'Ich trage den kleinen Sarg mit Herrn Šehić und Damir, der wieder Pause hat.':'Ich trage den kleinen Sarg mit Herrn Šehić und einem Mann von der Verwaltung, der nicht weiß, wen er trägt, und trotzdem vorsichtig ist.');
  await A.wait(500); await Fr.say('U ime Oca i Sina i Duha Svetoga.'); await A.m('„Im Namen des Vaters und des Sohnes und des Heiligen Geistes.“');
  await A.narrate('Mama bekreuzigt sich, Ana einen Augenblick später. Ich weiß noch, wie es geht. Großmutter hat es mir in Vratnik beigebracht, vor jedem Essen.');
  await A.wait(400); await Fr.say('Pokoj vječni daruj mu, Gospodine.'); await A.m('„Herr, gib ihm die ewige Ruhe.“');
  await J.say('I svjetlost vječna svijetlila mu.'); await A.m('„Und das ewige Licht leuchte ihm.“ Mama sagt es, ohne nachzudenken. Achtzehn Jahre hat sie es nicht gesagt.');
  await A.wait(400); await A.narrate('Fra Ivo besprengt den Sarg mit Weihwasser, dreimal, dann das Kreuz. Der Sarg geht hinunter. Er ist klein. Mehr ist von Papa nicht übrig.');
  // Nachtrag 11/2026: „Nemoj gledati, mali“ hallt nach, ohne Erklärung
  await A.wait(900); await A.narrate('Ich will die Augen zumachen. Diesmal legt sich keine Hand davor.'); await A.wait(1100); await A.narrate('Ich lasse sie offen.');
  await A.wait(500); await A.narrate('Der Mann von der Friedhofsverwaltung fragt, was auf dem Stein stehen soll, wenn er im Sommer kommt.');
  await J.say('Was wollte Ruža schreiben?'); await A.m('Poginuo.'); await A.wait(500); await J.say('Dann schreiben wir es.');
  await A.wait(500); await A.narrate('ZORAN VUKOVIĆ · 1951 – 1993 · poginuo 19. 4. 1993. Gefallen. Ružas Wort, neunzehn Jahre zu spät, und genau richtig.');
  await A.wait(600); await J.say('Ich bin ohne dich gefahren.'); await A.wait(600); await J.say('Zurück nicht.');
  await A.wait(500); await A.narrate('Mama zündet ein rotes Grablicht an und stellt es vor das Kreuz. Mia legt ihre Blume dazu.');
  await A.wait(600); await A.narrate('Dann tritt Nada vor. Sie hat eine Stofftasche dabei. Daraus nimmt sie zwei leere Plastikflaschen, eineinhalb Liter, und stellt sie neben die Tafel.');
  await A.narrate('Mit rotem Filzstift, frisch, in großen Buchstaben: VUKOVIĆ.'); A.setFlag('k5.e.bottles');
  await A.wait(800); if (N.actor) await N.say('Da ih ne izgubi.'); await A.m('„Damit er sie nicht verliert.“');
  await A.wait(600); await A.narrate('Mama sieht die Flaschen an. Dann Nada. Sie sagt nichts. Sie nimmt Nadas Arm.');
  await A.wait(500); await A.narrate('Mama hat neben Papa Platz gelassen.');
  A.setFlag('k5.e.zoranDone'); A.save(); };
M.k5Final=async function(A){ if (F(A,'k5.e.final')) return; var c=C(), J=A.npc('jasna'), N=A.npc('nada'), An=A.npc('ana'), H=A.npc('hajra'), K=A.npc('niko');
  await A.narrate('Mama hat die Džezva auf dem Herd. Ružas Džezva, die ich seit Split überall dabeihabe. Das Wasser ist das von heute früh, von der Brauerei.');
  await An.say('Es tropft nicht.'); await J.say('Achtzehn Jahre bezahlt. Natürlich tropft es nicht.'); await H.say('Ich habe trotzdem einen Eimer auf den Dachboden gestellt.');
  if (c.slippers && inv(A,'pantoffeln')){ await A.narrate('Ich trage Papas Pantoffeln aus München. Mama sieht auf meine Füße.'); await J.say('Seine Größe.'); }
  else { await A.narrate('Mama stellt ein Paar Pantoffeln an Ružas Tür. Dann nimmt sie sie wieder weg.'); await J.say('Er ist ja da.'); }
  await A.wait(500); await An.say('Ich habe noch etwas. Aus Mamas Kiste in München.'); await A.narrate('Ana legt ein Blatt Packpapier auf den Tisch. Eine Straßenbahn, mit Kugelschreiber, sehr genau. Vorn eine Drei. Die Räder rund, jedes mit Speichen.');
  await An.say('Papa hat sie mir gemalt. Neunzehnhundertneunzig, an der Haltestelle der Drei, als ich nicht warten wollte.'); await J.say('Er war Ingenieur. Er konnte keine Räder schief malen.');
  await A.narrate('Hajra steckt die Zeichnung an Ružas Küchenschrank, zwischen die Quitten. Ich sehe lange auf die Räder.'); A.setFlag('k5.e.drawing');
  await A.wait(400); await A.narrate('Nada sitzt am Fenster. Sie hat die Hände um die Tasse und sieht hinaus, nicht auf den leeren Platz. Mama und Nada reden über Plätzchen. Eine Viertelstunde lang.');
  await A.wait(600); await K.say('Das Mädchen ist weg.'); await An.say('Welches Mädchen?'); await K.say('Mit dem Schal. Sie hat gewinkt.');
  await A.wait(500); await A.narrate('Mama legt die Gabel hin. Ganz leise. Nada sieht Niko an und dann mich. Keiner sagt etwas. Mia isst Nikos Kuchen.');
  await A.wait(600); A.sfx('beep'); await A.narrate('Mein Telefon summt. Eine Nachricht von Frau Kolar.');
  if (F(A,'k5.sen.kolar')){ await A.doc({style:'sms',title:'Kolar',lines:['Tri imena s vašeg spiska. Broj pet: Senada Hodžić. Brat je plakao na telefonu. Porodice su obaviještene. K.']}); await A.m('„Drei Namen von Ihrer Liste. Nummer fünf: Senada Hodžić. Der Bruder hat am Telefon geweint. Die Familien sind benachrichtigt.“'); }
  else { await A.doc({style:'sms',title:'Kolar',lines:['Dva imena s vašeg spiska. Za broj pet nemam ništa. Ako znate ime, javite. K.']}); await A.m('„Zwei Namen von Ihrer Liste. Für Nummer fünf habe ich nichts. Wenn Sie den Namen wissen, melden Sie sich.“');
    await A.m('Ich weiß ihn. Ich schreibe zurück: Senada Hodžić. Aus Haus 7, fünfter Stock. Ihre Tochter hieß Amra.'); }
  await A.m('Ich denke an den Hahn, der läuft. Und an keinen, der wartet. Und an einen leeren Kinderwagen, den keiner mehr schiebt.');
  A.sfx('beep'); await A.narrate('Dann Vesna.');
  await A.doc({style:'sms',title:'Vesna',lines:['Die Stillen, Teil drei: Lana Delić. Bekommen. Seite vierzehn. Diesmal kein Zeichen zu viel.']});
  await A.doc({style:'news',title:'Die Stillen (3): Lana Delić',lines:['Lana Delić wurde am 3. März 1976 in Sarajevo geboren, um zehn nach elf.','Am 19. April 1993 stand sie vorn in der Schlange an der Brauerei. Ein Fremder nahm ihr die Flaschen ab und schickte sie zu seinem Sohn nach hinten. Er starb an ihrer Stelle.','Sie brachte den Jungen nach Hause und versprach ihm die erste Straßenbahn nach dem Krieg.','Im Januar 1994 machte sie sich von Split aus auf den Weg zurück, um das Versprechen zu halten, und kam nicht an.','Achtzehn Jahre lag sie unter einem Quittenbaum in Skela, unter einem Brett mit dem Namen, den sie selbst gesagt hatte.','Am 2. März 2012 wurde sie auf Bare begraben, mit beiden Namen. Am 3. März fuhr sie die Drei.','Ihre Mutter hat gesagt: Sie ist angekommen.']});
  await A.m('Den Namen des Jungen habe ich nicht geschrieben. Vesna hat nicht gefragt. Sie weiß es.');
  if (c.davor){ A.sfx('beep'); await A.narrate('Und Davor, mit einem Foto: ein Feigenzweig in einem Topf auf einem Fensterbrett in Split. Ein grünes Blatt.'); await A.doc({style:'sms',title:'Davor',lines:['Lenina grana. Pustila je list. – Lenas Zweig. Er treibt aus.']}); }
  var ans=A.flag('k5.n2.answer'); await A.wait(400);
  await A.m(ans==='a'?'Ich war wütend. Ich habe es ihr gesagt. Danach war es weniger. Jetzt ist es eine Tasse Kaffee.':(ans==='b'?'Ich bin nicht mehr wütend auf einen Mann, der „für Dragica“ gesagt hat. Fast nicht. Er hat aufgepasst. Auf uns beide.':'Wir haben geschwiegen, bis es hell wurde. Das war auch eine Antwort. Die ehrlichste.'));
  if (A.flag('k5.sat.cap')==='crooked') await A.narrate('Meine Mütze hängt am Haken neben der Tür. Schief. Ich lasse sie so.'); else await A.narrate('Meine Mütze hängt am Haken neben der Tür. Gerade. Fast.');
  await A.wait(600); await A.narrate('Das Fenster neben dem Tisch ist beschlagen, vom Kaffee und von uns allen.');
  A.setFlag('k5.e.final'); A.save(); };
M.k5FinalLoad=async function(A){ if (F(A,'k5.e.done')) return; if (!F(A,'k5.e.zoranDone')){ await M.k5Zoran(A); }
  if (!A.room || A.room.id!=='kuca5') await M.k5Bring(A,'kuca5',{at:[156,128,'L'],noMala:true});
  if (!F(A,'k5.e.final')) await M.k5Final(A); };
async function lastDrawing(A){ var An=A.npc('ana'), Mi=A.npc('mia');
  A.setFlag('k5.e.tram'); await A.narrate('Ich zeichne eine Straßenbahn. Die Oberleitung. Den langen Wagen. Vorn eine Drei. In ein Fenster zwei Gesichter, so gut ich kann. Eins ist größer.');
  await A.wait(900); await A.narrate('Dann die Räder. Ich sehe zum Schrank, zu Papas Zeichnung.'); A.setFlag('k5.e.wheels'); await A.wait(1400); await A.narrate('Sie stimmen.');
  A.note('f5_rad'); await A.wait(500);
  await Mi.say('Onkel Marko kann malen!'); await An.say('Seit wann?');
  var c=await A.choose([{t:'Seit Samstag.',id:'a'},{t:'Schon immer. Nur die Räder nicht.',id:'b'},{t:'(Nichts sagen.)',id:'c',silent:true}],{title:'Seit wann?'});
  A.setFlag('k5.e.last',c); if (c==='c') await A.wait(900);
  await A.narrate('Draußen gehen in der Stadt die Lichter an, eins nach dem anderen, bis Ilidža. Der Beschlag wird dünner. Die Straßenbahn geht mit ihm, erst die Räder, dann die Gesichter, zuletzt die Drei.');
  A.G.flags['k5.e.wheels']=false; await A.wait(700); A.G.flags['k5.e.tram']=false; await A.wait(700); A.setFlag('k5.e.clear');
  await A.wait(800); await A.narrate('Dahinter ist die Stadt.');
  A.music('silence'); await A.wait(4000);
  A.setFlag('k5.e.done'); await dayCheck(A); }

// ================================================================ Sichtbare Zeichnungen auf beschlagenem Glas (Bildebene über den Bildern aus Kapitel 2)
function fogPatch(fb,x0,y0,w,h,cam,amt){ var P=M.P; for (var y=y0;y<y0+h;y++) for (var x=x0;x<x0+w;x++){ var dx=(x-(x0+w/2))/(w/2), dy=(y-(y0+h/2))/(h/2), d=dx*dx+dy*dy; if (d>1) continue; if (M.bayer(x,y)<(1-d*0.7)*amt) fb.px(x-cam,y,(d<0.4&&M.bayer(x+3,y)<0.5)?P.s6:P.s5); } }
function pline(fb,pts,cam,c){ for (var i=0;i<pts.length-1;i++){ var a=pts[i], b=pts[i+1], n=Math.max(1,Math.abs(b[0]-a[0]),Math.abs(b[1]-a[1])); for (var k=0;k<=n;k++) fb.px(Math.round(a[0]+(b[0]-a[0])*k/n)-cam,Math.round(a[1]+(b[1]-a[1])*k/n),c); } }
// eine Straßenbahn im Beschlag: Fahrdraht, Stromabnehmer, langer Wagen, vorn eine Drei; Gesichter (in allen Fenstern oder zwei in einem), Räder (eiförmig oder rund)
function tram(fb,x,y,cam,o){ var P=M.P, c=P.m2;
  pline(fb,[[x-2,y],[x+20,y]],cam,c); pline(fb,[[x+8,y+1],[x+10,y+5],[x+12,y+1]],cam,c);
  pline(fb,[[x,y+6],[x+18,y+6],[x+19,y+8],[x+19,y+14],[x,y+14],[x,y+6]],cam,c);
  if (o.three){ pline(fb,[[x+15,y+8],[x+17,y+8],[x+16,y+10],[x+17,y+12],[x+15,y+12]],cam,c); }
  for (var i=0;i<3;i++){ var wx=x+2+i*4; pline(fb,[[wx,y+8],[wx+2,y+8],[wx+2,y+11],[wx,y+11],[wx,y+8]],cam,c); if (o.faces && !o.two) fb.px(wx+1-cam,y+9,P.k2); }
  if (o.faces && o.two){ fb.px(x+3-cam,y+9,P.k2); fb.px(x+3-cam,y+10,P.k2); fb.px(x+4-cam,y+10,P.k2); }
  if (o.wheels==='egg'){ pline(fb,[[x+3,y+15],[x+5,y+15],[x+6,y+17],[x+4,y+18],[x+2,y+17],[x+3,y+15]],cam,c); pline(fb,[[x+13,y+15],[x+15,y+16],[x+15,y+17],[x+13,y+18],[x+12,y+16],[x+13,y+15]],cam,c); }
  if (o.wheels==='round'){ [[x+4,y+16],[x+14,y+16]].forEach(function(q){ pline(fb,[[q[0]-1,q[1]-1],[q[0]+1,q[1]-1],[q[0]+2,q[1]],[q[0]+1,q[1]+1],[q[0]-1,q[1]+1],[q[0]-2,q[1]],[q[0]-1,q[1]-1]],cam,c); }); } }
(function(){ var P=M.P;
  // Nadas Balkontür in Bistrik: am Donnerstagabend das Brett an der Wand, am Samstag die Zeichnung
  var R=M.ROOMS.stanb5, d0=R&&R.dynamic;
  if (R) R.dynamic=function(fb,v,S,G){ if (d0) d0(fb,v,S,G);
    if (G.flags['k5.n1.eve'] && !G.flags['k5.s.mounted']){ var c=v.cam; for (var y=94;y<120;y++) for (var x=54;x<61;x++) fb.px(x-c,y,y>108?(M.bayer(x,y)<0.5?P.m2:P.m3):(x===54?P.w4:(x===60?P.w1:((y-94)%5===2&&x>55&&x<59?P.w0:P.w2)))); }
    if (G.phase==='k5_sat' && G.flags['k5.sat.knock'] && !G.flags['k5.sat.drawn']){ var s=G.flags['k5.sat.draw']||0; if (!s) return;
      fogPatch(fb,139,42,22,36,v.cam,s>=2?0.62:0.5); if (s>=2) tram(fb,140,48,v.cam,{three:true,faces:s>=4,wheels:s>=5?'egg':null}); } };
  // Ružas Küchenfenster am Montagabend
  var K=M.ROOMS.kuca5, k0=K&&K.dynamic;
  if (K) K.dynamic=function(fb,v,S,G){ if (k0) k0(fb,v,S,G);
    if (G.phase==='k5_epi' && G.flags['k5.e.final'] && !G.flags['k5.e.clear']){ var r=M.spot('kuca','window'); if (!r||!r[2]) return; fogPatch(fb,r[0]+3,r[1]+3,r[2]-6,r[3]-6,v.cam,0.6);
      if (G.flags['k5.e.tram']) tram(fb,Math.round(r[0]+r[2]/2-9),Math.round(r[1]+r[3]/2-9),v.cam,{three:true,faces:true,two:true,wheels:G.flags['k5.e.wheels']?'round':null}); } };
  // die Pension in der Nacht: der Atem am Fenster, eine Drei
  var Q=M.ROOMS.pansion5, q0=Q&&Q.dynamic;
  // Markos Beschlag nach der Atem-Szene hält bis zur nächsten Handlung (k5.n1.fogOn) und vergeht danach in sechs Sekunden (k5.n1.fogEnd)
  if (Q) Q.dynamic=function(fb,v,S,G){ if (q0) q0(fb,v,S,G); var t=G.flags['k5.n1.fog'], hold=G.flags['k5.n1.fogOn']>0, t0=hold?v.gt:(G.flags['k5.n1.fogEnd']||t);
    if (G.phase!=='k5_n1' || !t || v.gt-t0>6000 || v.gt<t) return;
    var r=M.spot('pansion','window'); if (!r||!r[2]) return; var a=1-(v.gt-t0)/6000, cx=Math.round(r[0]+r[2]/2-6), cy=Math.round(r[1]+r[3]/2-4); fogPatch(fb,cx-4,cy-4,22,18,v.cam,0.7*a);
    var th=G.flags['k5.n1.three']; if (th && v.gt>=th && v.gt-th<5000) pline(fb,[[cx+4,cy],[cx+8,cy],[cx+6,cy+4],[cx+8,cy+8],[cx+4,cy+8]],v.cam,P.m2); };
})();
})(M);

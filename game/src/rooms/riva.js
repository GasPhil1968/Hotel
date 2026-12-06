/* ===== rooms/riva.js — Riva und Mole: Ivka wartet auf das Siebenuhrboot. Erstes Zusammentreffen mit Mala. Finale von Fall 1, Zwischenspiel 1 ===== */
(function(M){
'use strict';
var P=M.P;
function ivkaHere(GS){ return (GS.phase==='c1'||GS.phase==='c1_night') && !GS.flags['c1.done']; }
function ready(A){ return A.hasNote('c1_ferry') && A.hasNote('c1_letter') && A.has('gloves'); }
// Begegnung auf der Mole: Sie beginnt, sobald Marko die Mole betritt (x > 430). Ivka steht dann am Molenende außerhalb des Bildes
// (die Kamera folgt Marko); deshalb schwenkt das Bild zuerst ans Ende der Mole, damit beide zu sehen sind, und wird danach wieder frei.
async function camToMoleEnd(A){ var R=M.E.room; if (!R) return; var x0=M.E.camX, x1=Math.max(0,(R.width||320)-320), t0=A.gt, ms=900;
  for (;;){ var k=Math.min(1,(A.gt-t0)/ms), e=k<0.5?2*k*k:1-Math.pow(-2*k+2,2)/2; R.camLock=Math.round(x0+(x1-x0)*e); if (k>=1) break; await A.wait(16); } }
function camFree(){ var R=M.E.room; if (R) delete R.camLock; }
// den Brief zeigen oder danach fragen: ist alles beisammen, beginnt das Gespräch, in dem sie es erfährt
async function letterToIvka(A){ var I=A.npc('ivka'); if (!A.flag('c1.letterOpen')) return A.m('Die Seiten kleben zusammen. So kann ich ihn niemandem vorlesen.');
  if (!A.hasNote('c1_letter')) return A.m('Das Salz hat die Hälfte gefressen. Die Hälfte, auf die es ankommt.');
  if (!A.has('gloves')) return I.say('Ein Brief von Tonći? Und was hat er mir mitgebracht? Er bringt immer etwas mit.');
  if (!A.hasNote('c1_ferry')) return I.say('Ein Brief? Erst sagen Sie mir, wo das Boot bleibt.');
  return finale(A); }
// ---------------------------------------------------------------- erste Begegnung (auf der Mole): Ivka – und eine Stimme hinter ihm, die er überhört
// Dienstagabend (Prolog): Marko will die Stelle sehen, an der Ivka jeden Abend stand – am letzten Poller der erste richtige Schwindel
async function bollardAttack(A){ A.setFlag('split.intro.dizzy'); var st=M.stand('riva','bollard')||[598,112,'R'];
  await A.walk(st[0]-6,st[1]+2); await A.face('R'); A.sfx('gust'); await A.wait(700);
  A.headache(4200); await A.anim('steady'); await A.m('…'); await A.m('Der Boden kippt. Nicht der Wind. Der Boden.');
  await A.wait(600); await A.m('Ich halte mich an einem Poller fest wie einer, der zu viel getrunken hat.'); await A.wait(1500);
  await A.m('Vorbei.'); await A.m('Hier hat sie jeden Abend gestanden. Siebenundzwanzig Jahre. Mir reichen zehn Sekunden.');
  await A.m('Nach Hause. Schreiben, solange ich noch weiß, wo oben ist.'); A.save(); }
// Mittwoch: Ivka auf der Mole. Neuer Ablauf: Mala geht sichtbar neben ihm, er kennt sie seit dem Abend in seiner Wohnung.
async function meeting(A){ if (A.flag('mala.voice')) return meetingVoice(A); try { await meetingSeen(A); } finally { camFree(); } }
async function meetingSeen(A){ A.setFlag('c1.met'); var I=A.npc('ivka');
  await A.face('R'); A.headache(3000); await A.animM('headache'); await A.m('…'); A.sfx('static'); await camToMoleEnd(A);
  await A.m('Am Ende der Mole steht eine alte Frau. Schwarzer Mantel. Kein Schirm, keine Handschuhe.');
  A.found('ivka'); if (I.actor) I.actor.fadeIn=A.gt; await A.wait(900);
  await A.m('Den Mantel kenne ich. Er hing gestern an einem Haken in Veli Varoš.'); await A.wait(700);
  if (A.flag('split.intro.dizzy')) await A.m('Am letzten Poller. Genau da, wo mir gestern der Boden weggekippt ist.');
  if (A.malaHere()){ await A.g('Du siehst sie also auch.');
    var c=await A.choose([{t:'„Eine alte Frau. Sie friert nur nicht.“',id:'deny'},{t:'(Nicht hinsehen.)',id:'no',silent:true},{t:'„Seit wann steht sie da?“',id:'ask'}],{title:'',conv:false});
    if (c==='deny'){ await A.g('Sie friert nicht, weil ihr nicht mehr kalt sein kann.'); await A.m('Das sagst du.'); }
    else if (c==='no'){ await A.m('Ich sehe aufs Wasser. Das Wasser ist wenigstens nass.'); await A.g('Du kannst so tun, als wäre sie nicht da. Das können die meisten gut.'); }
    else { await A.g('Jeden Abend. Seit einer Woche schon, glaube ich. Und vorher auch.'); }
    await A.wait(600); await A.g('Ich glaube, sie weiß nicht, dass sie es nicht mehr muss.'); }
  await A.m('Eine alte Frau, die nicht friert. Dafür gibt es Erklärungen. Gute Mäntel zum Beispiel.');
  await A.faceM('R'); await A.wait(600); await A.m('Ich gehe jetzt zu ihr. Dann sehe ich, dass sie lebt. Und dann gehe ich nach Hause und schlafe.');
  var ia=I.actor; if (ia){ await A.walk(Math.round(ia.x)-24,Math.round(ia.y)); await A.face('R'); } await M.introduce(A,'ivka'); A.save(); }
// alte Spielstände in der Stimmenphase: die Begegnung wie bisher, mit der Stimme hinter ihm
async function meetingVoice(A){ try { await meetingVoiceSeen(A); } finally { camFree(); } }
async function meetingVoiceSeen(A){ A.setFlag('c1.met'); var I=A.npc('ivka');
  await A.face('R'); A.headache(4500); await A.animM('headache'); await A.m('…'); A.sfx('static'); await camToMoleEnd(A);
  await A.m('Am Ende der Mole steht eine alte Frau. Schwarzer Mantel. Kein Schirm, keine Handschuhe.');
  A.found('ivka'); if (I.actor) I.actor.fadeIn=A.gt; await A.wait(900);
  await A.m('Den Mantel kenne ich. Er hing gestern an einem Haken in Veli Varoš.'); await A.wait(900);
  await A.m('Nein. In Split tragen viele alte Frauen schwarze Mäntel.');
  // die Stimme: hinter ihm, ganz nah, und niemand ist da
  if (!A.malaHere()) A.malaJoin({x:Math.round(A.marko.x)-28,y:Math.round(A.marko.y)+2,f:'R',fadeIn:false});
  A.sfx('shimmer'); await A.wait(1100);
  await A.g('Du siehst sie also auch.'); A.note('m_voice');
  var c=await A.choose([{t:'(Nicht umdrehen.)',id:'no',silent:true},{t:'„Wer ist da?“',id:'who'},{t:'(Summen. Laut.)',id:'hum',silent:true}],{title:'',conv:false});
  if (c==='no'){ await A.m('Nicht umdrehen. Wer sich umdreht, gibt zu, dass er etwas gehört hat.'); await A.wait(1200); await A.g('Du kannst so tun, als wäre ich nicht da. Das können die meisten gut.'); }
  else if (c==='who'){ await A.faceM('L'); await A.wait(1400); await A.m('Niemand. Hinter mir ist nur die Riva.'); await A.faceM('R'); await A.wait(600); await A.g('Du hast gefragt.'); }
  else { await A.m('Ich summe. Laut. Das Lied, das meine Großmutter beim Kaffeekochen gesungen hat.'); await A.wait(1100); await A.g('Das kenne ich.'); await A.wait(700); await A.m('…'); A.setFlag('mk.hummed'); }
  await A.wait(700); await A.g('Sie steht hier jeden Abend. Ich glaube, sie weiß nicht, dass sie es nicht mehr muss.');
  await A.m('Tinnitus. Drei Tage Jugo, zu viel Kaffee, zu wenig Schlaf. Das hat einen Namen, und der Name ist nicht Gespenst.');
  await A.faceM('R'); await A.wait(600); await A.m('Ich gehe jetzt zu ihr. Dann sehe ich, dass sie lebt. Und dann gehe ich nach Hause und schlafe.');
  var ia=I.actor; if (ia){ await A.walk(Math.round(ia.x)-24,Math.round(ia.y)); await A.face('R'); } await M.introduce(A,'ivka'); A.save(); }
// ---------------------------------------------------------------- Gespräch mit Ivka (Marko)
async function talkIvka(A){ var I=A.npc('ivka');
  if (A.isMala()) return talkIvkaMala(A,I);
  if (A.flag('c1.release')) return A.m('Sie sieht mich nicht mehr an. Sie sieht zu Mala.');
  if (A.first('ivHello')){ await I.say('Ist das Boot aus Supetar schon durch? Ich sehe es nicht.'); }
  else await I.say(A.cycle('ivAgain',['Sehen Sie es? Das Boot?','Es ist spät heute. Die Bura.','Er kommt. Er hat es versprochen.']));
  await A.menuLoop(function(){ return [
    {t:'Ich muss Ihnen etwas sagen, Gospođa Perić.',topic:'Tonći',if:ready(A),go:async function(A){ await finale(A); return 'bye'; }},
    {t:'Welches Boot?',topic:'Das Boot',once:'iv1',go:async function(A){ await I.say('Das um sieben. Mein Sohn kommt heute. Tonći. Er arbeitet auf Brač, in Pučišća, im Steinbruch.'); await I.say('Zu Weihnachten kommt er immer. Er hat geschrieben.'); A.note('c1_waits'); }},
    {t:'Welcher Tag ist heute?',topic:'Der 22. Dezember',once:'iv2',go:async function(A){ await I.say('Der zweiundzwanzigste. Was für eine Frage. In zwei Tagen ist Badnjak.'); A.note('c1_date'); await A.m('Für sie ist es der zweiundzwanzigste Dezember vierundachtzig.'); }},
    {t:'Warum wartet niemand mit Ihnen?',topic:'Ivka',once:'iv3',go:async function(A){ await I.say('Die Leute haben zu tun. Ich habe Zeit.'); await I.say('Ich habe immer Zeit gehabt. Das ist das Einzige, wovon ich genug habe.'); }},
    {t:'Das Boot ist spät.',topic:'Das Boot',once:'iv4',go:async function(A){ await I.say('Die Bura. Sie haben sie im Radio angesagt. Die Fenster haben schon gesungen.'); await I.say('Fragen Sie doch im Hafenbüro, warum es so lange dauert. Mich nehmen sie da nicht mehr ernst.'); A.note('c1_askoffice'); }},
    {t:'Frieren Sie nicht? Ohne Handschuhe, bei dem Wind?',topic:'Ivka',once:'iv5',go:async function(A){ await I.say('Ich friere nie.'); await A.wait(700); await I.say('Heute spüre ich nicht einmal den Wind. Komisch, bei der Bura.'); await I.say('Das macht das Alter. Man wird zäh wie Leder.'); }},
    {t:'Gospođa Perić … ich habe gestern Ihren Nachruf geschrieben.',topic:'Der Nachruf',once:'ivWrong',go:async function(A){ await I.say('Meinen was?'); await I.face('R'); await I.say('Gehen Sie nach Hause, junger Mann. Sie haben getrunken.');
        if (A.malaHere()) await A.g('Sie hört es nicht. Noch nicht.'); A.G.seen['dlg:ivWrong']=0; return 'bye'; }},
    A.askOpt({
      c1_ferry:async function(A){ await I.say('Ausgefallen? Dann kommt er mit dem nächsten. Er hat es versprochen. Er verspricht nie etwas, das er nicht hält.'); },
      c1_capsized:async function(A){ await I.say('Gekentert? Wer? Nein, nein. Das Boot aus Supetar ist ein großes Schiff. Das kentert nicht.'); },
      c1_ankica:async function(A){ await I.say('Die ANKICA. Das Boot vom alten Matić. Tonći fährt manchmal damit raus, mit dem kleinen Matić. Ich mag das nicht. Bei Bura schon gar nicht.'); },
      c1_dinko:async function(A){ await I.say('Dinko kommt mit? Dann mache ich mehr Fritule. Der Junge isst wie drei.'); },
      c1_boat7:async function(A){ await I.say('Um sieben. Er hat es geschrieben. Ich habe die Karte in der Kommode.'); },
      c1_gift:async function(A){ await I.say('Er bringt mir etwas mit? Dieser Junge. Das Geld soll er sparen.'); },
      c1_noglove:async function(A){ await I.say('Handschuhe. Mit Handschuhen spüre ich nicht, wann der Wind dreht.'); },
      c1_never:async function(A){ await I.say('Dinko? Der kommt jeden Sonntag zum Essen. Was reden Sie denn.'); },
      c1_rescued:async function(A){ await I.say('…'); await I.say('Ich weiß nicht, wovon Sie reden.'); await I.face('R'); },
      c1_story:async function(A){ await I.say('Mit dem kleinen Boot? Bei der Bura? Das würde er nicht tun.'); await I.say('…Das würde er tun.'); },
      c1_letter:async function(A){ var r=await letterToIvka(A); if (A.flag('c1.release')) return 'bye'; return r; },
      c1_came:async function(A){ await I.say('Er kam nicht mit der Fähre? Womit denn dann?'); await I.face('R'); },
      pro_notice:async function(A){ await I.say('Die Anzeige an meiner Tür? Die ist für die alte Kovačka, die Arme. Die hängen sie an jede Tür in der Gasse.'); await A.m('Da steht Ihr Name.'); await I.say('Halb Varoš heißt Perić. Gehen Sie, ich muss aufpassen, sonst sehe ich das Boot nicht.'); await I.face('R'); }
    },'Das sagt mir nichts, junger Mann.'),
    {t:'Ich gehe ein Stück.',bye:true,go:async function(A){ await I.say('Ziehen Sie sich was an. Es wird kalt.'); if (!A.flag('mk.accept') && A.first('ivBreath')){ await A.wait(700); await A.m('Mein Atem dampft. Ihrer nicht.'); await A.wait(600); await A.m('Ich sehe schlecht im Dunkeln.'); } }}
  ]; }); }
// ---------------------------------------------------------------- Mala und Ivka
async function talkIvkaMala(A,I){
  if (A.first('ivMala')){ await I.say('Kind, du frierst ja. Wo ist deine Mutter?'); await A.wait(900); await A.g('…'); A.note('m_mother');
    await I.say('Du solltest nicht allein hier draußen sein. Die Bura kommt.'); await A.g('Ich weiß.'); return; }
  await I.say(A.cycle('ivM',['Hast du einen Jungen gesehen? Groß, lacht viel, immer zu spät?','Geh nach Hause, Kind. Hier wartet man nur.','Wenn das Boot kommt, darfst du mit Fritule essen.']));
  await A.g(A.cycle('ivMa',['Nein.','Gleich.','Danke.'])); }
// ---------------------------------------------------------------- Finale: Ivka hört, was geschah – und merkt erst ganz am Ende, dass sie selbst nicht mehr lebt
async function finale(A){ var I=A.npc('ivka'); A.music('ghost'); A.S.ferryAt=A.gt; A.sfx('horn'); await A.wait(700);
  if (A.malaHere()){ await A.animG('look'); A.note('m_horn',true); }
  await I.say('Das Boot. Da ist es.'); await I.say('Siehst du ihn? Ich sehe ihn nicht.');
  // Probe Kapitel 1 (23_k1probe.js): Runden 1–2 als Kreuzverhör – Ivka mit Belegen widersprechen
  if (M.k1neu && M.k1neu(A.G)){ if (!(await M.confront(A,M.CX.ivka))) return; await A.wait(600); }
  else {
  // Runde 1: die Fähre
  var tries, n; for (tries=0;;tries++){ n=await A.askNote('Was sage ich ihr?',{also:['c1_aboard']});
    if (n==='c1_ferry'){ await A.m('Gospođa Perić. An dem Abend, an dem er kommen wollte, fuhr keine Fähre. Die Bura war zu stark.'); await I.say('Keine Fähre …'); await I.say('Dann kommt er mit der ersten morgen früh. Dann warte ich eben bis morgen.'); break; }
    await roundMiss(A,I,n,tries,['Ich weiß, dass er kommt. Er hat es geschrieben.','Er ist immer zu spät. Aber er kommt.','Das Boot kommt doch gerade. Sehen Sie nicht?']); }
  // Runde 2: die ANKICA
  await I.say('Ich warte. Ich habe Zeit.');
  for (tries=0;;tries++){ n=await A.askNote('Was sage ich ihr jetzt?',{also:['c1_aboard']});
    // Analyse K1-B06 (P20): nur der eigene Schluss „Tonći kam mit der ANKICA“ beantwortet ihre Frage; Dinkos Teil und das Boot allein nicht
    if (n==='c1_story'||n==='c1_aboard'){ await A.m(n==='c1_story'?'Dinko war in jener Nacht mit ihm auf der ANKICA.':'Tonći und Dinko waren auf der ANKICA, als sie kenterte.'); await I.say('Auf Matićs kleinem Boot? Bei der Bura? Warum sollte er? Er kommt mit der Fähre. Das hat er geschrieben.'); continue; }
    if (n==='c1_came'){ await A.m('Er hat nicht auf die Fähre gewartet. Er wollte sein Versprechen halten. Er ist mit Dinko auf der ANKICA losgefahren.');
      await I.say('Mit Matićs kleinem Boot? Bei der Bura?'); await I.say('Dieser Dickkopf. Dieser …'); await A.wait(800); await I.say('Und Dinko?'); await A.m('Dinko hat es geschafft.'); await A.wait(1100); await I.say('…und Tonći nicht.'); break; }
    await roundMiss(A,I,n,tries,['Was hat das mit meinem Sohn zu tun?','Ich verstehe nicht, was Sie meinen.','Sagen Sie, was Sie sagen wollen.']); }
  }
  // Runde 3: der Brief
  await I.say('Dann ist er da draußen. Dann warte ich, bis das Meer ihn bringt. Das Meer bringt alles zurück.');
  for (tries=0;;tries++){ var c=await A.choose([{t:'(Seinen Brief vorlesen.)',id:'letter',silent:true},{t:'„Das Meer bringt ihn nicht zurück.“',id:'hard',silent:true},{t:'„Er ist tot, Gospođa Perić.“',id:'dead',silent:true}],{title:'Ivka'});
    if (c==='letter'){ await A.anim('read'); await A.m('Er hat Ihnen geschrieben. „Liebe Mama. Das ist das letzte Mal, dass du in der Kälte auf mich wartest. Ich habe dir Handschuhe gekauft, für die kalten Abende auf der Riva.“');
      await A.m('„Aber warte nicht mehr an der Mole auf mich. Warte zu Hause, im Warmen. Ich komme. Dein Tonći.“'); break; }
    if (c==='hard'){ await I.say('Das Meer behält nichts. Das Meer bringt alles zurück. Irgendwann. Ich habe Zeit.'); }
    else { await I.say('…'); await I.face('R'); await I.say('Das sagen sie mir seit siebenundzwanzig Jahren. Alle. Ich warte trotzdem.'); } }
  await A.wait(1300); await I.say('Zu Hause. Im Warmen.'); await I.say('Und wenn er dann hier ankommt, und niemand ist da?');
  // Runde 4: die Handschuhe – und was sie dabei merkt
  for (tries=0;;tries++){ c=await A.choose([{t:'(Ihr die grauen Handschuhe geben.)',id:'gloves',silent:true},{t:'„Sie müssen nicht mehr warten.“',id:'soft',silent:true},{t:'„Gehen Sie nach Hause, Gospođa Perić.“',id:'home',silent:true}],{title:'Ivka'});
    if (c==='gloves') break;
    if (c==='soft') await I.say('Ich warte gern. Wer wartet, hat noch etwas vor sich.'); else await I.say('Nach Hause. Da ist es so still. Da tickt nur die Uhr.'); }
  await A.animM('give'); A.take('gloves'); await A.m('Die hat er Ihnen mitgebracht. Dinko hat sie siebenundzwanzig Jahre lang aufbewahrt.');
  await I.say('Handschuhe. Grau.'); await I.say('Er wusste doch, dass ich nie welche trage.'); await I.anim('gloveF'); await A.wait(700);
  A.sfx('drop'); A.shake(250); I.agitate(5200); await A.wait(900); A.music('silence');   // die Gestalt wird unruhig, noch vor der Erkenntnis
  await A.narrate('Die Handschuhe fallen durch ihre Finger auf die Steine der Mole.'); await A.wait(1400);
  await I.say('…'); await A.wait(900); await I.say('Ich kann sie nicht halten.'); await I.say('Warum kann ich sie nicht halten?');
  c=await A.choose([{t:'„Weil Sie nicht mehr hier sind.“',id:'here'},{t:'(Nichts sagen.)',id:'quiet',silent:true},{t:'„Sie sind letzte Woche gestorben, Gospođa Perić.“',id:'week'}],{title:'Ivka'});
  if (c==='quiet'){ await A.wait(2200); await I.say('Meine Hände sind nicht kalt.'); await I.say('Sie sind gar nichts.'); }
  else if (c==='week'){ await I.say('Letzte Woche …'); await A.wait(900); }
  else { await I.say('Nicht mehr hier.'); await A.wait(900); }
  await A.realize('ivka');   // jetzt begreift sie es: die Gestalt wird instabil und fängt sich wieder
  await A.wait(500); await I.face('L'); await A.wait(800); await I.say('Ich war krank. Ich habe mich ans Fenster gesetzt, wie jeden Abend um Viertel vor sieben.'); await I.say('Ich wollte nur kurz die Augen zumachen, bevor ich gehe.');
  await A.wait(1200); await I.say('Und dann bin ich trotzdem gegangen. Wie jeden Abend.'); await I.say('Die Anzeige an meiner Tür. Das war ich. Nicht die Kovačka.');
  await A.wait(1500); await I.say('Siebenundzwanzig Jahre habe ich auf ihn gewartet. Und eine Woche, ohne es zu merken.');
  await A.wait(1200); await I.say('Er kommt nicht mehr.'); await A.wait(700); await I.say('Und ich muss nicht mehr kommen.');
  // die Leine löst sich vom Poller
  A.setFlag('c1.release'); A.sfx('shimmer'); A.music('ghost'); await A.wait(1200);
  if (A.malaHere() && I.actor){ await A.walkG(Math.round(I.actor.x)-26,Math.round(I.actor.y)+2); }
  if (A.malaHere()){ await I.say('Kind.'); await A.wait(600); await I.say('Du bist ja auch eine von uns. Und ich habe dich gefragt, wo deine Mutter ist.'); await A.g('Ist schon gut.'); }
  else A.malaJoin({x:Math.round(A.marko.x)-22,y:Math.round(A.marko.y)+2,f:'R'});
  await A.animM('pickup'); A.give('gloves'); await A.m('Ich hebe die Handschuhe auf. Die Wolle ist kalt vom Stein.');
  await A.switchTo('mala'); await A.wait(500);
  await A.g('Gospođa Perić. Ich kann Sie hinüberbringen. Wenn Sie wollen.'); await I.say('Ist es weit?'); await A.g('Nein.');
  I.idle('waitF'); A.save(); }
// Mala bringt Ivka hinüber (spielbar: als Mala „Hinüberbringen“) – und Marko kommt mit, bis an den Rand
async function crossIvka(A){ var I=A.npc('ivka'); A.G.flags['mala.lock']=true; A.music('ghost');
  var sp=M.spot('riva','bollard'), bx=sp[0]+7, by=M.apos('riva','ivka',[596,114,'R'])[1];
  await A.g('Kommen Sie. Ich gehe mit bis an den Rand.'); await I.say('Ist es kalt da drüben?'); await A.g('Nein. Da ist es nicht kalt.');
  await A.crossOpen(bx+12,by+2,{w:18,h:74});
  await I.say('Kommt der junge Mann mit? Er hat mir den Brief vorgelesen.'); await A.wait(700);
  await A.g('Marko.'); await A.m('Ich?'); await A.g('Sie will es so. Nimm meine Hand. Du wirst sie nicht spüren. Nimm sie trotzdem.');
  var c=await A.choose([{t:'(Ihre Hand nehmen.)',id:'take',silent:true},{t:'„Ich glaube nicht an so etwas.“',id:'no'}],{title:'',conv:false});
  if (c==='no'){ await A.g('Ich weiß.'); await A.wait(900); await A.m('…'); await A.m('Gut. Nur bis an den Rand.'); }
  A.sfx('shimmer'); A.headache(1400); await A.fade(-8,1300); await A.crossClose();
  await M.enterLimbo(A,'ivka'); }
// zurück aus der Zwischenwelt: die Bank an der Riva
M.afterLimbo_ivka=async function(A){ A.G.flags['mala.lock']=false; var ip=M.apos('riva','ivka',[596,114,'R']); await A.goto('riva',{x:ip[0]-30,y:ip[1]+4,f:'R',fade:false,noEnter:true}); await A.fade(0,900);
  await A.wait(700); await A.m('…'); await A.m('Die Mole. Der Poller. Die Bura.'); await A.wait(600); await A.m('Ich muss mich setzen.'); A.save(); await M.afterIvkaNight(A); };
// nach Ivka, noch in der Nacht: eine kurze Pause auf der Bank (nicht das Gespräch), dann der Heimweg
M.afterIvkaNight=async function(A){ var G=A.G; M.E.busy=true;
  try{ if (!G.flags['split.afterIvka.bench']){ await A.fade(8,900); A.phase('i1'); A.rebuild(); var b=M.stand('riva','bench')||[180,122,'B'];
      A.placeM(b[0],b[1],'R'); A.idleM('sit'); if (A.malaHere()){ A.placeG(b[0]+16,b[1],'L'); A.idleG('sit'); } G.flags['mala.lock']=true;
      await A.fade(0,1200); A.sfx('gust'); await A.narrate('Später. Die Bura ist aufgekommen. Die Riva ist leer bis auf eine Bank.');
      await A.animM('smoke'); await A.g('Du rauchst.'); await A.m('Nur wenn ich nicht schlafen kann.'); await A.g('Also immer.');
      await A.wait(1600); A.sfx('horn'); await A.wait(1500); await A.m('Ich will nach Hause.'); await A.wait(500); await A.g('Ich weiß.');
      G.flags['split.afterIvka.bench']=true; A.idleM(null); A.idleG(null); }
    await A.fade(8,900); await A.narrate('Die Riva entlang, die Gasse hinauf, drei Stockwerke. Mala geht neben ihm. Ihre Schritte hört man nicht.');
    G.flags['mala.lock']=false; await M.afterIvkaHome(A); }
  finally{ M.E.busy=false; } };
// beim Laden mitten im Übergang: dort weitermachen, wo es zuletzt stabil war
M.afterIvkaResume=function(A){ var G=A.G; if (!G.flags['c1.done'] || G.flags['i1.done'] || G.flags['split.afterIvka.home']) return false; if (['c1','c1_night','i1'].indexOf(G.phase)<0) return false;
  Promise.resolve().then(function(){ return M.afterIvkaNight(A); }); return true; };
async function roundMiss(A,I,n,tries,lines){ if (n===null||n===undefined){ await A.m('…'); await I.say('Sie sehen müde aus, junger Mann.'); } else await I.say(lines[tries%lines.length]); }
// ---------------------------------------------------------------- Zwischenspiel 1: die Bank an der Riva
// ---------------------------------------------------------------- Donnerstagmorgen: die Bank an der Riva – das Gespräch, das erst jetzt verdient ist
M.morningBench=async function(A){ var G=A.G, b=M.stand('riva','bench')||[180,122,'B'];
  await A.walk(b[0],b[1]); A.placeM(b[0],b[1],'R'); A.idleM('sit'); if (A.malaHere()){ A.placeG(b[0]+16,b[1],'L'); A.idleG('sit'); } G.flags['mala.lock']=true;
  if (!G.flags['split.afterIvka.benchTalk']){
    await A.wait(600); A.sfx('horn'); await A.narrate('Die Bank an der Riva, am Morgen. Die Fähre nach Supetar legt ab, voller Leute, die zur Arbeit fahren.');
    await A.g('Heute Nacht hast du hier geraucht.'); await A.m('Heute Morgen nicht.'); await A.g('Das ist neu.');
    // Markos Zweifel nach der Bura: nicht mehr, ob es sie gibt, sondern was es heißt, ihr zu glauben
    await A.wait(900); await A.m('Ich glaube nicht an Geister.'); await A.wait(600); await A.m('An dich schon. Das ist schlimmer.'); await A.g('Warum?');
    await A.m('Weil du Dinge siehst, die keiner zeigen will. Bei Sanja. Bei jedem hier.'); await A.wait(700); await A.m('Auch bei mir.'); await A.wait(900); await A.g('Auch bei dir.'); await A.wait(600); await A.g('Ich sehe weg, wenn du willst.');
    await A.m('Ich war an einem Ort, den es nicht gibt. Ich habe einer alten Frau Handschuhe gegeben, die sie nicht halten konnte. Und dort konnte sie es.'); await A.wait(1300);
    await A.m('Und heute Morgen habe ich versucht, einen Traum daraus zu machen.'); await A.g('Hat es geklappt?'); await A.m('Bis zum Kaffee.');
    await A.menuLoop(function(){ return [
      {t:'Wie lange machst du das schon? Leute finden, die nicht weiterkommen.',topic:'Mala',once:'i1a',go:async function(A){ await A.g('Lange. Aber du bist der Erste, der zuhört.'); await A.m('Und die anderen?'); await A.g('Die haben Kopfschmerzen bekommen. Und das Fenster zugemacht.'); }},
      {t:'Woher kommst du?',topic:'Mala',once:'i1b',go:async function(A){ await A.g('Von irgendwo, wo es auch Brücken gibt.'); await A.m('Das ist keine Antwort.'); await A.g('Es ist die, die ich habe.'); }},
      {t:'Was ist in der Dose, die du immer trägst?',topic:'Die Dose',once:'i1c',go:async function(A){ await A.animG('tinF'); await A.g('Meins.'); A.note('m_tin'); await A.idleG('sit'); }},
      {t:'Warum ich?',topic:'Mala',once:'i1d',go:async function(A){ await A.g('Weil du zuhörst. Auch wenn du so tust, als würdest du es nicht.'); }},
      {t:'(Schweigen.)',topic:'Die Stille',once:'i1e',go:async function(A){ await A.wait(1600); A.sfx('horn'); await A.wait(1500); await A.g('Hörst du das? Die Fähre nach Supetar.'); await A.m('Ich höre sie jeden Morgen.'); await A.g('Ich auch.'); }},
      {t:'Gehen wir.',bye:true}
    ]; });
    await A.g('Darf ich dich etwas fragen?'); await A.m('Du fragst sowieso.'); await A.g('Warum bist du in Split geblieben?');
    var c=await A.choose([{t:'Hier ist das Meer.',id:0},{t:'Ich bin hier hängen geblieben.',id:1},{t:'Das geht dich nichts an.',id:2}],{title:'Mala'});
    G.flags['i1.answer']=c;
    if (c===0){ await A.g('In Sarajevo gibt es kein Meer.'); await A.m('Nein. Da gibt es Berge. Man sieht von überall, wer oben ist.'); }
    else if (c===1){ await A.g('Wie ein Boot an einer Leine.'); await A.m('Wie ein Boot ohne Motor.'); }
    else { await A.g('Gut.'); await A.wait(900); await A.g('Ich frage später noch mal.'); }
    await A.g('Und Sarajevo? Warum gehst du nicht zurück?');
    c=await A.choose([{t:'Was soll ich da?',id:0},{t:'Da ist niemand mehr.',id:1},{t:'(Nichts sagen.)',id:2,silent:true}],{title:'Mala'});
    G.flags['i1.sarajevo']=c;
    if (c===0) await A.g('Nachsehen, ob es noch da ist.');
    else if (c===1) await A.g('Da ist immer jemand.');
    else { await A.wait(1500); await A.g('Ist gut.'); }
    G.flags['split.afterIvka.benchTalk']=true; await A.wait(900); }
  else { await A.wait(500); await A.g('Bist du so weit?'); }
  // der Entschluss: zurückhaltend, aber ausgesprochen – erst damit gilt die Zusammenarbeit
  var d=await A.choose([{t:'„Ich weiß immer noch nicht, was du bist. Aber ich höre auf, so zu tun, als wärst du nicht da.“',id:'yes'},{t:'„Gib mir noch einen Tag.“',id:'later'}],{title:'',conv:false});
  if (d==='later'){ await A.g('Einen Tag hattest du. Heute Morgen.'); await A.wait(700); await A.g('Gut. Ich sitze hier, wenn du so weit bist.'); G.flags['mala.lock']=false; A.idleM(null); A.idleG(null); return; }
  G.flags['mk.accept']=true; await A.wait(900); await A.g('Gut.'); await A.wait(700); await A.g('Das reicht mir.');
  await A.wait(800); A.sfx('gust'); await A.g('Da ist noch einer.'); await A.m('Noch einer.'); await A.g('Ein Junge. Er ist unruhig. Er wartet auf etwas, das gleich passieren soll. Seit Jahren.');
  await A.m('Du findest sie einfach so?'); await A.g('Sie sind laut. Für mich.'); await A.m('Dann hören wir uns an, was die Stadt über ihn weiß.');
  G.flags['mala.lock']=false; A.idleM(null); A.idleG(null); A.setFlag('i1.done'); await M.startCase2(A); };
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'exit',name:'In die Stadt',exit:{to:'map'},look:'Die Riva entlang, in die Stadt.'},
 {id:'ivka',npc:'ivka',name:'Ivka',hgt:44,vis:function(S,GS){ return ivkaHere(GS); },talk:talkIvka,
   look:function(A){ return A.m('Ivka Perić. Sie steht da, als würde ihr der Wind nichts tun. Er tut ihr auch nichts. Er geht durch sie hindurch.'); },
   g:{look:async function(A){ if (A.flag('c1.release')) return A.g('Die Leine ist los. Sie steht ganz leicht da.'); await A.g('Sie ist festgemacht. Eine Leine aus Licht, von ihr bis zum Poller. Wie ein Boot, das niemand mehr losmacht.'); A.note('m_leash',true); },
     talk:function(A){ if (A.flag('c1.release')) return A.npc('ivka').say('Ist es weit?'); return talkIvka(A); },sense:async function(A){ await A.g('Sie wartet nicht auf ein Schiff. Sie wartet auf einen Satz.'); },
     cross:function(A){ return crossIvka(A); },crossIf:function(S,G){ return !!G.flags['c1.release'] && !G.flags['c1.done']; }},
   // Handschuhe aus der Leiste: Ivka reagiert nach ihrem Stand; ist alles beisammen, beginnt das Gespräch, in dem sie es erfährt
   give:{ gloves:async function(A){ var I=A.npc('ivka'); if (A.flag('c1.release')) return A.m('Sie sieht die Handschuhe nicht an. Sie sieht zu Mala.');
       if (ready(A)){ await I.say('Graue Handschuhe. Wer schickt mir Handschuhe?'); await A.m('Tonći.'); await A.wait(900); return finale(A); }
       await I.say('Für mich? Ich trage keine.'); await I.say('Handschuhe. Mit Handschuhen spüre ich nicht, wann der Wind dreht.'); },
     letter_t:function(A){ return letterToIvka(A); },
     photo1:async function(A){ await A.npc('ivka').say('Tonći und Dinko. Auf der ANKICA. Woher haben Sie das? Das steht bei mir zu Hause auf der Kredenz.'); },
     postcard:async function(A){ await A.npc('ivka').say('Seine Karte. „Um sieben.“ Sehen Sie? Er kommt um sieben.'); } }},
 {id:'palace',name:'Palastmauer',look:'Die Südmauer des Diokletianpalastes. Siebzehnhundert Jahre alt. Heute sind Cafés in den Bögen. Der Kaiser hätte es verstanden, glaube ich.',g:{look:'Diese Mauer hat mehr Leute warten sehen als jeder Hafen.'}},
 {id:'belltower',name:'Glockenturm',look:'Der Glockenturm von Sveti Duje. Man sieht ihn von überall. Man hört ihn auch von überall.',g:{look:'…',sense:'Nicht der.'}},
 {id:'palms',name:'Palmen',look:'Die Palmen der Riva. Im Sommer stehen Touristen darunter, im November nur die Palmen.',g:{look:'Sie rascheln wie Papier.'}},
 {id:'bench',name:'Bank',look:function(A){ return A.m(A.G.phase==='i1m'?'Die Bank, auf der ich heute Nacht gesessen habe. Im Morgenlicht sieht sie aus wie jede andere Bank.':'Eine Bank aus Holz und Eisen, mit Blick aufs Wasser.'); },
   use:async function(A){ var G=A.G; if (G.phase==='i1m'){ if (G.flags['split.afterIvka.verified'] && A.malaHere()) return M.morningBench(A);
       return A.m(G.flags['split.afterIvka.back']?'Gleich. Ich will erst wissen, worauf ich mich einlasse. Mit etwas Kleinem.':'Hier habe ich heute Nacht gesessen. Und geraucht. Allein, wie es aussieht.'); }
     return A.m('Später vielleicht.'); },g:{look:'Eine Bank. Man sitzt dort mit jemandem oder gar nicht.'}},
 {id:'lamp',name:'Laterne',look:'Eine Laterne der Riva. Ihre Kugel brummt leise.',g:{look:'Sie zieht die Motten an. Mich nicht mehr.'}},
 {id:'office',name:'Hafenbüro',look:'Die Lučka kapetanija, das Hafenamt. Ein Haus mit hohen Fenstern und einem Schild, das man seit Tito nicht mehr geputzt hat.',g:{look:'Drinnen ist es warm und langweilig. Dahinter ist es kalt und voller Papier.'}},
 {id:'office_door',name:'Tür zum Hafenbüro',exit:{to:'office'},look:'Die Tür zum Hafenbüro. Die Öffnungszeiten stehen auf einem Zettel: bis zur letzten Fähre.',g:{look:'Seine Tür. Ich komme mit, wenn er geht.'},
   canExit:async function(A){ if (['c1','c1_night'].indexOf(A.G.phase)<0){ await A.m('Geschlossen. Und ich habe dort nichts mehr verloren.'); return false; } if (!A.flag('c1.met')){ await A.m('Was soll ich im Hafenbüro?'); return false; } return true; }},
 {id:'sea',name:'Hafenbecken',look:function(A){ return A.m(A.G.weather==='bura'||M.scn.weather(A.G)==='bura'?'Die Bura reißt das Wasser auf. Kleine weiße Kämme, so weit man sieht.':'Das Hafenbecken. Dunkelgrün, still, mit den Lichtern der Stadt darin.'); },g:{look:'Das Meer erinnert sich an nichts. Darum ist es so ruhig.'}},
 {id:'ferries',name:'Fähren',look:'Die Fähren nach Brač, Hvar, Šolta. Sie kommen und gehen, als wäre es nichts.',g:{look:'…',listen:'Wenn sie tuten, will ich weg. Ich weiß nicht, wohin.'}},
 {id:'mole',name:'Mole',look:async function(A){ if (A.G.phase==='i1m'){ await A.m('Am Ende der Mole: niemand.'); return A.m(A.flag('split.afterIvka.back')?'Niemand. Diesmal, weil sie gegangen ist.':'Natürlich niemand. Da hat nie jemand gestanden.'); } return A.m('Die Mole. Ein steinerner Finger, der ins Wasser zeigt.'); },g:{look:'Hier fängt das Wasser an. Für manche hört hier das Land auf.'}},
 {id:'bollard',name:'Poller',look:function(A){ if (A.G.phase==='i1m') return A.m(A.flag('split.intro.dizzy')?'Ein Poller. Eisen, Rost, ein nasses Tau. Am Dienstag war mir hier schwindlig. Mehr war da nicht.':'Ein Poller. Eisen, Rost, ein nasses Tau. Mehr ist da nicht.'); return A.m('Ein eiserner Poller am Ende der Mole, blank gerieben von Tauen. Und von Händen.'); },
   g:{look:function(A){ return A.g(A.flag('c1.release')?'Der Poller ist nur noch ein Poller.':'Hier ist ihre Leine festgemacht. Siebenundzwanzig Winter lang.'); },sense:async function(A){ if (A.hasNote('c1_years')) return A.g('Siebenundzwanzig Winter. Ich will das nicht noch einmal sehen.');
     await A.memory({title:'Nachhall – der Poller',draw:M.mem&&M.mem.pier,lines:['1985. Eine Frau im offenen Mantel. Sie sieht auf die Uhr, dann aufs Wasser.','1993. Ein Schirm, den der Wind ihr aus der Hand nimmt. Sie lässt ihn fliegen.','2003. Sie geht langsamer. Sie kommt trotzdem.','2011. Sie kommt noch.']}); A.note('c1_years'); }}},
 {id:'mole_lamp',name:'Laterne am Molenende',look:'Die letzte Laterne der Mole. Danach kommt nur noch Wasser.',g:{look:'Sie hat jeden Abend unter diesem Licht gestanden.'}},
 {id:'mole_bench',name:'Bank auf der Mole',look:'Eine Bank auf der Mole. Ivka hat nie darauf gesessen. Das hätte nach Aufgeben ausgesehen.',g:{look:'Niemand setzt sich hierher. Hier wartet man im Stehen.'}},
 {id:'islands',name:'Brač',look:'Brač, die Insel gegenüber, ein blauer Rücken über dem Wasser. Fünfzig Minuten mit der Fähre. Manchmal eine Ewigkeit.',g:{look:'Von dort sollte er kommen.'}}
];
M.room('riva',{ name:'Riva', scape:'riva',
  music:function(GS){ return (GS.phase==='c1'||GS.phase==='c1_night')?'case1':(GS.phase==='pro_eve'?'silence':(GS.phase==='c2'?'case2':(GS.phase==='c3'?'case3':'flat'))); },
  actors:function(S,GS){ var L=[]; if (ivkaHere(GS)){ var p=M.apos('riva','ivka',[596,114,'R']); L.push({id:'ivka',ch:'ivka',x:p[0],y:p[1],f:p[2]||'R',name:'Ivka',ghost:true,reveal:true,idle:'waitF',speed:110,step:3,anchor:function(S,G){ if (G.flags['c1.release']) return null; var sp=M.spot('riva','bollard'); return [sp[0]+7,sp[1]+5]; }}); } return L; },
  hotspots:HS,
  resume:function(A){ if (M.afterIvkaResume) M.afterIvkaResume(A); },
  enter:async function(A,from){ var p=A.G.phase; if (A.S.ferryAt) delete A.S.ferryAt; // die Fähre aus dem Finale liegt nur, solange man bleibt
    if (p==='pro_eve' && A.first('rivaPro')){ await A.m('Die Riva in der Dämmerung, im Regen. Um diese Zeit gehen alle nach Hause. Ich gehe zur Mole.'); }
    if (p==='i1m' && A.first('rivaMorning')){ await A.m('Die Riva am Morgen. Die Bura hat sie leergefegt. Die Palmen rascheln wie Zeitungspapier.'); }
    if (p==='c1' && A.first('rivaC1')){ await A.m('Die Riva am Abend. Die Lichter gehen an, eine nach der anderen, als könnten sie sich nicht entscheiden.');  }
    if (p==='c1_night' && A.first('rivaNight') && !A.flag('c1.done')){ await A.m('Die Bura ist da. Ivka steht immer noch am Ende der Mole.'); }
    if (p==='c2' && A.first('rivaC2')) await A.g('Die Mole ist leer. Das ist gut so.');
    if (p==='c3' && A.first('rivaC3')) await A.m('Regen auf der Riva. Die Palmen sehen aus, als wären sie lieber woanders.'); },
  tick:function(A){ if (A.G.phase==='pro_eve' && !A.flag('split.intro.dizzy') && !A.flag('split.intro.legacy') && !A.isBusy && A.marko && A.marko.x>540){ A.busy(true); var m0=A.marko; m0.path=[]; bollardAttack(A).then(function(){ A.busy(false); }); return; }
    if (A.G.phase==='c1' && !A.flag('c1.met') && !A.isBusy && A.marko && A.marko.x>430){ A.busy(true); var a=A.marko; a.path=[]; meeting(A).then(function(){ A.busy(false); }); } }
});
M.defineScape('riva',function(o){ var tod=o.tod, w=M.scn.weather(o.GS); return { beds:w==='rain'?['rain','sea','city']:(w==='bura'?['bura','sea','windHigh']:['sea','city']), step:'stone',
  ev:tod==='night'?[['horn',30,70,0.7,0.3,0.9],['lap',5,10,1,-0.8,0.8],['rope',8,16,0.7,0.2,0.9],['bellFar',90,160,0.6,-0.6,-0.2],['gust',8,16,0.8,-1,1]]:[['gull',6,14,0.9,-1,1],['horn',25,55,0.7,0.3,0.9],['lap',6,12,0.8,-0.8,0.8],['scooter',18,40,0.5,-1,-0.3],['steps',15,35,0.5,-1,0.4],['bellFar',80,150,0.6,-0.6,-0.2]] }; });
})(M);

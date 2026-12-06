/* ===== rooms/pansion.js — Hajras Pension in Kovači: Ružas Džezva, das Telefon (Sanja, Petar, Ana), das Ladekabel, die Nächte ===== */
(function(M){
'use strict';
var P=M.P;
function F(A,k){ return A.flag(k); }
// ---------------------------------------------------------------- Hajra
// Interview-Ansicht (05_engine.js, interview): kurze Themen im Notizbuch, darunter die ausgeschriebenen Fragen. key = Auskunft, bleibt wählbar und wird
// gedämpft; once = Bitte, verschwindet, sobald sie erfüllt ist. Die Antworten sind dieselben wie vorher; neu sind nur die Themennamen, Markos Fragen zu den
// Notizbuch-Themen, die Frage nach Ružas Kaffee und dass Hajra Marko zum Gespräch über Ruža an das Tischchen holt.
var HJ_TOPIC={xh1:'Hajras Küche',xh2:'Mačak',xh3:'Kovači',xh4:'Bekir Omerović'};
var HJ_ASK={ p2_rade_ruza:'Rade! Der hat ihr immer die Taschen in die Bahn gehoben. Ruža hat ihm Bonbons gegeben. Er war fünfzig und hat sich gefreut wie ein Kind.',
  s1_alaturka:'Die Kula geht nach der Sonne. Bei Sonnenuntergang ist zwölf. Jeden Tag ein bisschen anders. Wie ich.', s1_married:'Emina hat geheiratet, ja. Einen guten Mann. Sie hat nie gelacht auf ihrer Hochzeit. Ich war da.',
  s2_relic:'Professor Barać? Der stand jeden Morgen um sieben in der Bäckerei an der Obala. Immer ein Buch unter dem Arm, nie ein Brot.', m2_marko7:'Die Hochhäuser in Alipašino. Ich war nie dort. Für mich waren das Kästen. Ruža hat gesagt, du hast einen Aufzug gehabt, der nie ging.',
  s3_zora:'Die Lehrerin im Keller! Davon haben alle gesprochen. In Alipašino haben sie in den Kellern Schule gehalten, damit die Kinder nicht verrückt werden.' };
async function talkHajra(A){ var H=A.npc('hajra'), p=A.G.phase, R='Großmutter Ruža', sit={enter:function(A){ return hajraSit(A,H); }};
  var ans=function(id){ return function(){ return H.say(HJ_ASK[id]); }; };
  await A.menuLoop(function(){ return [
    {topic:'Die Džezva',t:'Kennen Sie diese Džezva?',if:A.has('dzezva')&&!A.hasNote('p2_hajra'),go:function(A){ return hajraDzezva(A,H); }},
    Object.assign({topic:R,t:'Wie war meine Großmutter?',key:'hj1',if:A.hasNote('p2_hajra'),go:async function(A){ await H.say('Ruža? Stur wie ein Esel und süß wie Tufahija. Sie hat jedem Kaffee gekocht, der an ihrem Tor vorbeiging. Auch den Briefträgern. Vor allem den Briefträgern.');
        await H.say('Im Krieg hat sie für die halbe Mahala gekocht. Mit nichts. Bohnen und Brennnesseln.'); await A.wait(600); await H.say('Und samstags warst du da. Du und deine Freunde aus dem Hochhaus. Ich weiß die Namen nicht mehr. Ich bin alt.'); }},sit),
    // Folgefrage: erst, wenn Hajra von Ruža erzählt hat (alte Spielstände: dlg:hj1 stand schon dort)
    Object.assign({topic:R,t:'Wie ist sie gestorben?',key:'hj2',if:A.hasNote('p2_hajra')&&!!A.G.seen['dlg:hj1'],go:async function(A){ await H.say('Im Februar vierundneunzig. Lunge. Sie hatte schon im Herbst gehustet und hat es keinem gesagt.'); await H.say('Du warst bei ihr, die letzten Monate. Du hast Holz geholt, jeden Tag, über die Mauer. Mit fünfzehn.');
        await A.m('Ich erinnere mich an das Holz.'); await H.say('Mehr nicht?'); await A.m('Nein.'); await H.say('Dann erinnerst du dich an das Richtige.'); }},sit),
    Object.assign({topic:R,t:'Wie hat sie ihren Kaffee gekocht?',key:'hj7',if:A.hasNote('p2_hajra'),go:function(A){ return hajraCoffee(A,H); }},sit),
    Object.assign({topic:R,t:'Großmutter hat meine Schülerkarte immer getragen. Wissen Sie, wo sie ist?',once:'hj6',if:A.hasNote('f2_photo')&&!A.has('karta_m')&&!F(A,'k2.f2.karta'),go:async function(A){ await H.say('Deine Karte?'); await A.wait(800); await H.say('Sie hatte sie an einer Schnur um den Hals, den ganzen Winter. Du warst ja nicht mehr in der Schule. Sie hat gesagt: Für später.');
        await H.say('Was Ruža für später hatte, hat sie in den Herd gelegt. Ins Wärmefach. Brot, Briefe, Zucker. Da war es warm und trocken, und keiner hat nachgesehen.'); }},sit),
    {topic:'Großmutters Haus',t:'Haben Sie noch einen Schlüssel zu Großmutters Haus?',if:p==='k2_fin'&&A.hasNote('f2_photo')&&!A.has('key_kuca')&&!F(A,'k2.f2.kuca'),go:function(A){ return hajraKey(A,H); }},
    {topic:'Telefon',t:'Haben Sie ein Telefon für mich?',once:'hj3',go:async function(A){ await H.say('Im Zimmer, neben der Tür. Ruf an, wen du willst, nur nicht Amerika. Amerika ist teuer.'); }},
    {topic:'Rade',t:'Rade sagt, er hat meine Großmutter gekannt.',if:A.hasNote('p2_rade_ruza'),go:ans('p2_rade_ruza')},
    {topic:'Sahat-kula',t:'Was wissen Sie über die Kula?',key:'hj4',if:A.hasNote('s1_tomaz'),go:async function(A){ await H.say('Die Sahat-kula? Die geht, wie sie will. Der Muvekit stellt sie jede Woche. Früher hat mein Mann danach die Gebetszeiten gerechnet. Ich habe danach gekocht.'); await H.say('Frag Emina in der Kafana Kula. Die lebt seit sechzig Jahren unter dieser Uhr.'); }},
    {topic:'Sahat-kula',t:'Warum zeigt die Kula eine andere Zeit als meine Uhr?',if:A.hasNote('s1_alaturka'),go:ans('s1_alaturka')},
    {topic:'Emina',t:'Wissen Sie etwas über Eminas Hochzeit?',if:A.hasNote('s1_married'),go:ans('s1_married')},
    {topic:'Jakob Kabiljo',t:'Kennen Sie Jakob Kabiljo, den Antiquar?',key:'hj5',if:p==='k2_s1'||p==='k2_s2',go:async function(A){ await H.say('Jakob! Der hat mir mal ein Kochbuch von meiner Mutter verkauft. Meiner eigenen Mutter. Ich habe es ihm nie verziehen und jedes Jahr Baklava gebracht.'); await H.say('An der Ferhadija, in der Passage. Sag ihm, Hajra lässt grüßen. Dann wird er nervös.'); A.unlock('ferhadija'); }},
    {topic:'Professor Barać',t:'Kannten Sie Professor Barać?',if:A.hasNote('s2_relic'),go:ans('s2_relic')},
    {topic:'Alipašino',t:'Kennen Sie die Hochhäuser in Alipašino?',if:A.hasNote('m2_marko7'),go:ans('m2_marko7')},
    {topic:'Alipašino',t:'Haben Sie von der Lehrerin im Keller gehört?',if:A.hasNote('s3_zora'),go:ans('s3_zora')},
    // Kapitel-2-Zusatzthemen (97_k2_talk.js): Auskünfte, also wählbar mit gedämpfter Zeile statt einmalig
    ...M.k2Extra('hajra',A,H).map(function(o){ var k=o.once; return Object.assign({},o,{topic:HJ_TOPIC[k]||o.t,key:k,once:undefined}); }),
    Object.assign(A.askOpt(HJ_ASK,'Frag mich nach Essen, Kind. Da weiß ich Bescheid.','Etwas anderes aus dem Notizbuch …'),{table:null}),
    {t:'Danke, teta Hajra.',bye:true,go:async function(A){ await H.say(A.cycle('hjBye',['Iss etwas. Du bist dünn wie ein Fahrschein.','Mačak, lass ihn in Ruhe.','Zieh dir was an. Der Nebel kriecht in die Lunge.'])); }}
  ]; });
  if (A.marko && A.marko.idle==='sit'){ A.idleM(null); } }
// Inszenierung (Vergleichsclip 0:24–0:33, „Have a seat, love.“): Beim ersten Gespräch über Ruža holt Hajra Marko an das Tischchen. Sie stellt das Tablett ab,
// er setzt sich auf die Šamlica; beides läuft mit ihrem Satz. Danach stehen beide so, dass die Fragen unten und die Gesichter oben nichts verdecken.
var STOOL=[233,124], HJ_TABLE=[184,121];
async function hajraSit(A,H){ var mk=A.marko; if (!mk || A.isMala() || mk.idle==='sit') return; var first=!A.G.seen['hj:sit']; A.G.seen['hj:sit']=1;
  if (H.routine) H.routine(false);
  var her=H.walk(HJ_TABLE[0],HJ_TABLE[1]).then(function(){ return H.face('R'); }).then(function(){ H.idle(null); if (!A.S.coffee){ A.sfx('cup'); A.set('coffee',true); } });
  var him=A.wait(first?900:250).then(function(){ return A.walkM(STOOL[0],STOOL[1]); }).then(function(){ return A.faceM('L'); }).then(function(){ A.idleM('sit'); });
  await Promise.all([first?H.say('Setz dich hin. Über Ruža redet man nicht im Stehen.'):H.say('Sjedi, sine.'),her,him]);
  if (first){ await A.wait(250); await H.say('So. Jetzt frag.'); } }
// Prozess in mehreren Abschnitten (Vergleichsclip 1:50–2:30): Hajra erklärt, das Brustbild bleibt, der Text wechselt
async function hajraCoffee(A,H){ await H.say('Ruža hat das Wasser am Abend abgefüllt. Es muss eine Nacht stehen, hat sie gesagt, sonst schmeckt es nach Rohr.');
  await H.say('Der Kaffee war gemahlen wie Mehl. Zwei Löffel in die Džezva, wenn das Wasser kocht, nicht vorher. Dann vom Feuer, umrühren, und wieder hin. Dreimal muss er steigen.');
  await A.wait(500); await H.say('Den Schaum hat sie zuerst verteilt. Ein Löffel in jede Tasse, bevor der Kaffee kommt. Wer keinen Schaum bekommt, ist nicht willkommen. Bei Ruža hat jeder Schaum bekommen.');
  await H.say('Zucker nicht hinein. Den Würfel nimmt man in den Mund und trinkt durch. Und man trinkt nicht schnell.'); await A.wait(400); await A.m('So hat sie es mir auch gezeigt. Ich hatte es vergessen.'); await H.say('Die Hände vergessen nichts.'); }
async function hajraDzezva(A,H){ await A.m('Ich habe eine mitgebracht. Ich weiß nicht, warum.'); await A.wait(500); await H.say('Zeig.'); await A.wait(900);
  await H.say('…'); await H.say('Das ist Ružas Džezva. Die Gravur, siehst du? Die Rose und das R. Das hat ihr Mann gemacht, in Kazandžiluk, zur Hochzeit.'); A.note('p2_hajra'); A.setFlag('k2.p3.hajra');
  await A.m('Sie kannten meine Großmutter?'); await H.say('Kind. Ich habe dreißig Jahre gegenüber gewohnt. In Vratnik. Ich habe dich gewickelt, wenn deine Mutter arbeitete.'); await A.wait(700); await H.say('Und du hast mich angepinkelt.');
  await A.m('…Das tut mir leid.'); await H.say('Hat es dir damals nicht.'); A.sfx('cup'); await A.narrate('Sie kocht Kaffee in Ružas Džezva, auf ihrem Herd, langsam, mit dem Schaum zuerst. Die Tassen sind klein und das Zimmer wird warm.'); A.set('coffee',true); A.save(); }
async function hajraKey(A,H){ await A.m('Ich will in Großmutters Haus. In die Küche.'); await A.wait(700); await H.say('Siebzehn Jahre hat keiner danach gefragt. Deine Mutter schickt jedes Jahr Geld für das Dach. Sie kommt nicht.');
  await H.anim('wave'); await A.wait(500); await H.say('Hier. Er hing an meinem Nagel neben der Tür. Ich habe ihn jeden Freitag abgestaubt.'); A.give('key_kuca'); A.unlock('vratnik'); A.setFlag('k2.f2.kuca');
  await H.say('Sie hätte gewollt, dass du hineingehst. Sie hat immer gesagt: Der Junge kommt wieder. Er braucht nur länger.'); A.save(); }
// ---------------------------------------------------------------- Das Telefon
async function usePhone(A){ var p=A.G.phase;
  var opts=[];
  if (p==='k2_s2' && A.hasNote('s2_ledger') && !A.hasNote('s2_relic')) opts.push({t:'Petar Barać in Wien',id:'petar'});
  if (p==='k2_s3' && !F(A,'k2.s3.called')) opts.push({t:'Sanja in Split',id:'sanja'});
  if (p==='k2_epi' || (p==='k2_fin' && A.hasNote('f2_karta') && !F(A,'k2.f2.ana'))) opts.push({t:'Ana, meine Schwester, in München',id:'ana'});
  if (!opts.length){ await A.m(A.cycle('phNo',['Ein Telefon mit Wählscheibe. Ich wüsste nicht, wen ich anrufen sollte.','Sanja schläft um diese Zeit. Oder arbeitet. Bei ihr ist das dasselbe.','Nicht jetzt.'])); return; }
  opts.push({t:'Doch nicht.',id:'no',bye:true}); var c=await A.choose(opts,{title:'Anrufen'}); if (c==='petar') return callPetar(A); if (c==='sanja') return callSanja(A); if (c==='ana') return callAna(A); }
async function callPetar(A){ A.sfx('dial'); await A.wait(1600); await A.phoneVoice('„Barać.“','petar'); await A.m('Herr Barać? Marko Vuković, ich bin Übersetzer, in Sarajevo. Es geht um ein Buch Ihres Vaters.');
  await A.phoneVoice('„Ein Buch.“ Eine Pause. „Ich habe alles verkauft. 2004. An einen Antiquar.“','petar'); await A.m('Rilke. Die „Duineser Elegien“, mit einem Stempel der Nationalbibliothek.');
  await A.phoneVoice('„…Das Buch.“ Er atmet. „Vater hat es gehütet wie eine Reliquie. Niemand durfte es anfassen. Er sagte immer, er müsse es zurückgeben.“','petar');
  await A.phoneVoice('„Ich habe nie verstanden, wem. Die Bibliothek gab es nicht mehr. Ich dachte, er ist alt geworden.“','petar'); A.note('s2_relic');
  var asked={};   // beide Fragen sind möglich, erst „Danke“ beendet das Gespräch
  for (var k=0;k<3;k++){ var L=[{t:'Er war nicht alt. Er war genau.',id:'exact'},{t:'Wussten Sie, was zwischen den Seiten liegt?',id:'pages'}].filter(function(o){ return !asked[o.id]; }).concat([{t:'Danke. Das hilft mir.',id:'thanks'}]);
    var c=await A.choose(L,{title:'Petar'}); if (!c||c==='thanks') break; asked[c]=1;
    if (c==='exact'){ await A.phoneVoice('„Genau.“ Er lacht, kurz. „Ja. Das war er. Genau bis zum Schluss.“','petar'); }
    else if (c==='pages'){ await A.phoneVoice('„Asche. Er nannte es „was der Himmel mir gegeben hat“. Ich habe das Buch nie aufgemacht. Ich hatte Angst davor.“','petar'); } }
  await A.phoneVoice('„Herr Vuković. Wenn Sie es zurückgeben können … geben Sie es zurück. Von mir aus. Ich hätte es nie verkaufen dürfen.“','petar'); await A.m('Ich versuche es.'); A.sfx('hangup'); A.save(); }
async function callSanja(A){ A.sfx('dial'); await A.wait(1500); await A.phoneVoice('„Marko! Lebst du? Tante Hajra sagt, du isst nicht.“','sanja'); await A.m('Ich esse. Sie sagt das zu allen.'); await A.phoneVoice('„Zu allen, die nicht essen. Was ist?“','sanja');
  await A.m('Sanja. In meiner Wohnung, auf dem Schrank, steht ein Karton. „SARAJEVO“.'); await A.phoneVoice('„Der zugeklebte. Ich weiß. Du hast ihn mal gegen mich verteidigt, als ich ihn als Blumenständer wollte.“','sanja');
  await A.m('Kannst du ihn mir schicken? Mit dem Bus. Und …'); await A.wait(800);
  var c=await A.choose([{t:'… im Regal liegt ein Foto, umgedreht. Leg es dazu.',id:'photo'},{t:'… und frag nicht, was drin ist.',id:'ask'},{t:'… bitte. Heute noch.',id:'today'}],{title:'Sanja'});
  if (c==='photo'){ await A.phoneVoice('„Das umgedrehte? Mit dem Jungen und der Straßenbahn?“','sanja'); await A.m('Ja.'); await A.phoneVoice('„Endlich.“ Sie sagt es ganz leise.','sanja'); A.setFlag('k2.s3.photoAsked'); }
  else if (c==='ask'){ await A.phoneVoice('„Ich frage nicht. Ich habe seit siebzehn Jahren nicht gefragt.“','sanja'); await A.m('Und das Foto im Regal. Das umgedrehte. Leg es dazu.'); A.setFlag('k2.s3.photoAsked'); }
  else { await A.phoneVoice('„Heute noch, sagt er. Ich habe eine Bar, Marko.“ Ein Seufzen. „Ja. Heute noch.“','sanja'); await A.m('Und das Foto aus dem Regal. Das umgedrehte.'); A.setFlag('k2.s3.photoAsked'); }
  await A.phoneVoice('„Der Bus ist morgen um zwei in Sarajevo. Ich schreibe dir die Paketnummer. Und Marko …“','sanja'); await A.wait(600); await A.phoneVoice('„Ist sie bei dir? Die, mit der du in der Bar geredet hast, als niemand da war?“','sanja');
  var d=await A.choose([{t:'Ja.',id:'yes'},{t:'Ich weiß nicht, wovon du redest.',id:'no'},{t:'(Schweigen.)',id:'quiet',silent:true}],{title:'Sanja'});
  if (d==='yes'){ await A.phoneVoice('„Gut. Dann bist du nicht allein.“','sanja'); if (A.G.malaOn) await A.g('…Sie ist nett.'); }
  else if (d==='no') await A.phoneVoice('„Natürlich nicht.“ Sie lacht. „Pass auf dich auf.“','sanja');
  else await A.phoneVoice('„Schon gut. Ich habe nichts gefragt.“','sanja');
  A.sfx('hangup'); A.setFlag('k2.s3.called'); A.setFlag('k2.i.box'); A.unlock('neboder'); await A.m('Morgen um zwei.');
  await A.wait(600); if (A.G.malaOn){ await A.g('Bis morgen um zwei ist lang.'); await A.g('Alipašino Polje. Haus sieben. Du bist immer nur davor gestanden.'); } else await A.m('Bis dahin: Alipašino Polje. Haus sieben. Ich bin immer nur davor gestanden.'); A.save(); }
async function callAna(A){ A.setFlag('k2.f2.ana'); A.sfx('dial'); await A.wait(1800); await A.phoneVoice('„Vuković? Hallo?“','ana'); await A.m('Ana. Ich bin es. Marko.'); await A.phoneVoice('„Marko?“ Eine lange Stille. „Ist etwas passiert? Mit Mama?“','ana');
  await A.m('Nein. Ich bin in Sarajevo.'); await A.phoneVoice('„In Sarajevo.“ Sie atmet. „Du warst siebzehn Jahre nicht in Sarajevo.“','ana'); await A.m('Ich weiß.');
  var c=await A.choose([{t:'Ich habe meine alte Schülerkarte gefunden. Hinten steht Papas Schrift.',id:'papa'},{t:'Ich wollte nur deine Stimme hören.',id:'voice'},{t:'Ich habe Großmutters Küche gesehen.',id:'ruza'}],{title:'Ana'});
  if (c==='papa'){ await A.phoneVoice('„Papas Schrift?“ Eine Pause. „Was steht da?“','ana'); await A.m('„Ne gubi.“'); await A.phoneVoice('„Das hat er auf alles geschrieben. Auf meine Brotdose. Auf den Schlitten. Auf meinen Arm, einmal, mit Kuli.“ Sie lacht, und dann nicht mehr.','ana'); await A.phoneVoice('„Bring sie mit. Ich will sie sehen.“','ana'); }
  else if (c==='voice'){ await A.phoneVoice('„Du rufst nie an. Du rufst nie an, und dann rufst du an, um meine Stimme zu hören.“ Sie weint ein bisschen und tut, als wäre es ein Schnupfen.','ana'); }
  else { await A.phoneVoice('„Omas Küche. Der Herd. Sie hat mir immer Grießbrei auf dem Herd warm gemacht.“','ana'); await A.phoneVoice('„Fotografier sie. Für mich.“','ana'); }
  await A.phoneVoice('„Komm uns besuchen, Marko. Oder lass dich besuchen. Irgendwas.“','ana'); await A.m('Ja. Irgendwas.'); A.sfx('hangup'); A.save(); }
// ---------------------------------------------------------------- Das Ladekabel (Finale)
async function charge(A){ if (!F(A,'k2.f2.dead')) return A.m('Mein Handy hat noch Akku. Ein Wunder.'); if (F(A,'k2.f2.charging')||F(A,'k2.f2.charged')) return A.m('Es lädt. Ein grünes Lämpchen, so klein wie Geduld.');
  await A.reach(); A.set('charging',true); A.setFlag('k2.f2.charging'); A.sfx('click'); await A.m('Das Ladekabel in die Steckdose. Ein grünes Lämpchen. Jetzt warten.'); if (A.G.malaOn){ await A.g('Du kannst warten?'); await A.m('Ich lerne es.'); } }
async function smsCheck(A){ if (!F(A,'k2.f2.charging')||F(A,'k2.f2.charged')) return; A.setFlag('k2.f2.charged'); A.G.flags['k2.f2.dead']=false; A.sfx('sms'); await A.wait(600);
  await A.m('Das Handy brummt. Eine SMS von Sanja.'); await A.doc({style:'letter',title:'SMS · Sanja',lines:['Paket 4471, Busbahnhof Sarajevo,','ab Mittwoch 14 Uhr. Das Foto ist drin.','Ich habe nicht hineingeschaut.','Pass auf dich auf. S.']}); A.note('f2_parcel'); A.unlock('stanica'); A.save(); }
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'door',name:'Tür',exit:{to:'map'},look:'Die Tür zum Flur. Dahinter Hajras Küche, ihr Radio und ihre Meinung.',
   canExit:async function(A){ var p=A.G.phase;
     if (p==='k2_pro' && !A.flag('k2.p3.hajra') && A.has('dzezva')){ await A.m('Hajra wartet mit dem Kaffee. Einfach an ihr vorbeigehen kann ich nicht.'); return false; }
     if (p==='k2_pro' && A.flag('k2.p3.hajra') && !A.flag('k2.pro.night')){ await A.m('Ich bin müde. Siebzehn Jahre müde.'); await M.k2Night0(A); return false; }
     if (p==='k2_pro_n' && !A.flag('k2.pro.sing')){ await A.m('Mitten in der Nacht? Wohin?'); return false; }
     if (p==='k2_s3' && !A.flag('k2.s3.called')){ await A.m('Nicht, bevor ich mit Sanja gesprochen habe. Sonst verliere ich den Mut.'); return false; }
     if (p==='k2_fin' && !A.hasNote('f2_parcel') && A.flag('k2.f2.charging')){ await smsCheck(A); return false; }
     return true; }},
 {id:'hajra',npc:'hajra',name:'Hajra',hgt:42,vis:function(S,G){ return ['k2_pro','k2_s1','k2_s2','k2_s3','k2_fin'].indexOf(G.phase)>=0; },talk:talkHajra,
   look:'Hajra Mešić. Klein, rund, weißes Haar unter einem hellblauen Tuch. Sie hat Hände, die immer gerade etwas getan haben.',
   give:{ dzezva:function(A){ return hajraDzezva(A,A.npc('hajra')); }, photo_full:async function(A){ var H=A.npc('hajra'); await H.say('Ruža.'); await A.wait(700); await H.say('Und du, im Pullover, den sie gestrickt hat. Zwei Nummern zu groß.'); await A.wait(600); await H.say('Und deine Karte hält sie fest. Die hast du jede Woche verloren, und jede Woche hat sie sie gefunden.'); },
     sweater:'Hajra: „Den hat sie gestrickt, im Sommer siebenundachtzig, auf meiner Bank. Ich habe die Wolle gehalten.“', km:'Hajra: „Geld? Bei mir? Pfui. Du zahlst mit Gesellschaft.“' },
   g:{look:'Sie hat Ruža gekannt. Sie redet mit der Katze, damit sie nicht mit den Toten redet.',listen:async function(A){ await A.g('„Mačak, siehst du ihn? Er hat Ružas Augen. Hoffentlich hat er nicht ihren Dickkopf.“'); }}},
 {id:'bed',name:'Bett',look:'Ein schmales Bett mit einem roten Kelim. Darüber gekreuzt zwei Kopfkissen, so hart wie Brot.',
   use:async function(A){ var p=A.G.phase; if (p==='k2_pro' && A.flag('k2.p3.hajra')) return M.k2Night0(A); if (p==='k2_pro_n' && A.flag('k2.pro.tomaz')) return M.k2StartS1(A); if (p==='k2_s1_n' && A.flag('k2.s1.done')) return M.k2StartS2(A); if (p==='k2_i' && A.flag('k2.i.done')) return M.k2StartS3(A);
     if (p==='k2_s3_n' && A.flag('k2.s3.done')) return M.k2StartFinale(A); return A.m(A.cycle('noSleep',['Jetzt nicht. Wenn ich mich hinlege, denke ich.','Später. Die Stadt ist noch wach.'])); },
   g:{look:'Du schläfst unruhig. Du redest im Schlaf. Auf Bosnisch.'}},
 {id:'window',name:'Fenster',look:async function(A){ var p=A.G.phase, t=A.G.tod; await A.m(t==='night'?'Die Stadt bei Nacht, ein Tal voller gelber Lichter im Nebel. Ganz im Westen die Hochhäuser, wie Dominosteine.':'Der Blick über die Dächer: Minarette, Kuppeln, Kirchtürme, und ganz hinten, wo das Tal breiter wird, die Hochhäuser.');
     if (A.first('winPans') && A.G.malaOn){ await A.g('Da drüben. Ganz im Westen.'); await A.m('Alipašino Polje. Da habe ich gewohnt.'); await A.g('Ich weiß nicht, warum ich da hinsehe.'); } },
   open:'Der Nebel kommt sofort herein. Ich mache es wieder zu.',g:{look:'Im Westen ist ein Licht, das nur ich sehe. Oder nicht sehe. Ich weiß es nicht.'}},
 {id:'stove',name:'Ofen',look:'Ein eiserner Ofen mit Rohr. Hajra hat schon eingeheizt. Er knackt, wenn er warm wird.',use:'Er brennt. Hajra hat Holz für drei Winter.',g:{look:'Kohleöfen. Im Winter hat man den Himmel nicht gesehen, wegen des Rauchs. Ich habe dir das erzählt, in Split.',sense:'Warm. Endlich warm.'}},
 {id:'table',name:'Tisch',look:function(A){ return A.m(A.S.coffee?'Ružas Džezva auf einem Kupfertablett, zwei kleine Tassen, Zuckerwürfel, ein Stück Lokum. Der Kaffee ist noch warm.':'Ein kleiner Tisch mit Spitzendecke. Darauf eine Schale mit Äpfeln, die Hajra hingestellt hat, als würde ich sie sonst nicht finden.'); },
   use:async function(A){ if (A.S.coffee){ A.sfx('cup'); return A.m('Ich trinke. Stark, süß, mit dem Satz unten. So hat Großmutter ihn gekocht.'); } return A.m('Ich esse einen Apfel. Hajra wird es merken und sich freuen.'); },
   g:{look:'Zwei Tassen. Sie stellt immer zwei hin. Für wen, weiß sie selbst nicht.'}},
 {id:'phone',name:'Telefon',look:'Ein grünes Telefon mit Wählscheibe auf einem Spitzendeckchen. Daneben ein Zettel: „Amerika NE!“',use:function(A){ return usePhone(A); },
   g:{look:'Mit so einem habe ich nie telefoniert. Unseres ging nicht mehr.'}},
 {id:'socket',name:'Steckdose',look:function(A){ return A.m(A.S.charging?'Mein Ladekabel in der Steckdose. Ein grünes Lämpchen.':'Eine Steckdose, alt, aber ehrlich. Bosnien und Kroatien haben dieselben Stecker. Wenigstens das.'); },
   use:function(A){ return charge(A); }, with:{ mobitel:function(A){ return charge(A); } },g:{look:'Strom. Den gab es damals stundenweise.'}},
 {id:'photos',name:'Fotos',look:'Gerahmte Fotos: Hajra jung, mit einem Mann mit Schnurrbart. Hajra mit Enkeln. Und zwei Frauen vor einem weißen Haus mit Holztor, Kopftuch, Kaffeetassen, Sommer.',
   use:async function(A){ await A.m('Die zweite Frau auf dem letzten Foto … das ist Großmutter. Vor ihrem Haus in Vratnik. Ich habe sie lachen sehen, so lange nicht.'); },
   g:{look:'Das weiße Haus. Mit dem Holztor. Ich bin da hineingegangen. Glaube ich.'}},
 {id:'cat',name:'Mačak',look:function(A){ return A.m(A.S.catAt==='window'?'Mačak, Hajras Kater, auf dem Fensterbrett. Er beobachtet die Stadt, als gehörte sie ihm.':'Mačak, Hajras Kater, schläft auf meinem Bett. Er war zuerst da.'); },
   talk:function(A){ return A.malaHere()?A.m('„Mic, mic.“ Mačak sieht an mir vorbei, genau dorthin, wo Mala steht, und schnurrt.'):A.m('„Mic, mic.“ Er öffnet ein Auge und schließt es wieder. Gespräch beendet.'); },take:'Er hat Krallen und Rechte.',
   g:{look:'Er sieht mich. Er schnurrt. Katzen sind die Einzigen, die keine Angst vor mir haben.'}},
 {id:'wardrobe',name:'Schrank',look:async function(A){ await A.m('Ein Kleiderschrank mit einem Spiegel innen. Darin meine zwei Hemden und Hajras Wintermäntel, die nach Mottenkugeln riechen.');
     if (!A.first('k2.kanister')) return;   // Kanon 11/2026: Marko stockt, ohne zu wissen warum (aufgelöst in Kapitel 5)
     await A.wait(500); await A.m('Unten im Schrank ein blauer Plastikkanister. Zwanzig Liter, leer, der Deckel sauber zugeschraubt.'); await A.wait(800);
     await A.m('Ich weiß, wie schwer der ist, wenn er voll ist. Wie der Griff in die Finger schneidet, nach dem dritten Absatz.'); await A.wait(700);
     await A.m('Woher weiß ich das?'); if (A.malaHere()){ await A.wait(500); await A.g('Den hebt sie auf. Für den Fall.'); } },
   open:'Meine zwei Hemden. Sie sehen einsam aus zwischen den Mänteln. Und unten der blaue Kanister.',
   g:{look:'Im Spiegel bin ich nicht. Das ist in Ordnung.'}},
 {id:'shelf',name:'Wandbord',look:'Ein Wandbord mit Hajras Kaffeegeschirr: Kupfertabletts, Fildžani, eine Zuckerdose, die aussieht wie eine kleine Moschee.',g:{look:'Sie hat alles behalten. Auch die Tassen von ihrem Mann.'}},
 {id:'stool',name:'Šamlica',look:'Eine niedrige Šamlica aus Nussholz. Auf so einer sitzt man zum Kaffee, nicht zum Ausruhen.',use:'Nicht ohne Kaffee. Und nicht, bevor Hajra es sagt.',g:{look:'Ein Schemel, auf dem schon viele gewartet haben.'}},
 {id:'rug',name:'Teppich',look:'Ein Kelim, rot und blau, mit einem Muster, das sich wiederholt, bis man denkt, es hört nie auf.',g:{look:'Das Muster geht weiter, wenn man nicht hinsieht. Wie hier alles.'}}
];
M.room('pansion',{ name:'Pension in Kovači', scape:'k2_pansion',
  music:function(G){ return G.tod==='night'?'k2_noc':'k2_sarajevo'; },
  rims:function(S,GS,tod){ if (tod==='day') return null; return [{x:166,y:10,R:200,k:1.1,col:'w'},{x:166,y:46,R:120,k:0.5,col:'c'},{x:58,y:118,R:70,k:0.8,col:'w'}]; },   // Redesign 2: Deckenlampe, Fenster (kalt), Ofentür
  state:function(G){ return {coffee:false,charging:false,catAt:'bed'}; },
  actors:function(S,G){ var L=[]; S.catAt=G.tod==='night'?'window':'bed'; if (['k2_pro','k2_s1','k2_s2','k2_s3','k2_fin'].indexOf(G.phase)>=0){ var h=M.apos('pansion','hajra',[210,122,'L']); L.push({id:'hajra',ch:'hajra',x:h[0],y:h[1],f:h[2]||'L',name:'Hajra',idle:'tray',speechY:40}); } return L; },
  hotspots:HS,
  enter:async function(A,from){ var p=A.G.phase;
    if (p==='k2_pro' && A.first('k2pnArr')){ await A.narrate('Ein altes Haus in Kovači, über den Gräbern, mit einem Holzbalkon und einem Kater. Hajra Mešić öffnet, bevor ich klopfe.'); }
    if (p==='k2_pro_n' && A.first('k2pnN')){ await A.wait(600); await A.m('Ich liege wach. Die Stadt atmet unter dem Fenster.'); await A.wait(800); A.sfx('humFar'); await A.wait(900);
      if (A.G.malaOn){ await A.g('Hörst du das?'); await A.m('Was?'); await A.g('Jemand singt. Unten, bei der Kula. Ganz leise. Ein Lied, das ich nicht kenne.'); await A.m('Es ist kurz vor elf.'); await A.g('Er wartet. Ich höre, dass er wartet.'); A.setFlag('k2.pro.sing'); A.unlock('carsija'); } }
    if (p==='k2_s1' && A.first('k2pnS1')){ await A.m('Sonntag. Hajra hat Frühstück gemacht, das für drei reicht. Ich habe für einen gegessen.'); if (A.G.malaOn){ await A.g('Der Mann unter der Uhr. Er wartet noch.'); await A.m('Tomaž. Auf „sieben“.'); } }
    if (p==='k2_s2' && A.first('k2pnS2')){ await A.m('Regen. Er klopft auf den Holzbalkon, als wollte er herein.'); await A.m('Jakob Kabiljo, der Antiquar, hat gestern gesagt, ich soll heute kommen. Ein Brief aus Frankfurt.'); A.unlock('ferhadija'); }
    if (p==='k2_s3' && A.first('k2pnS3')){ await A.m('Nebel. Ich habe kaum geschlafen. Ich habe an einen Karton gedacht, der in Split auf einem Schrank steht.'); await A.m('Ich rufe Sanja an. Jetzt, bevor ich es mir anders überlege.'); }
    if (p==='k2_fin' && A.first('k2pnFin')){ await A.m('Klarer Himmel, zum ersten Mal. Kalt. Mein Handy ist leer. Natürlich.'); await A.m('Sanjas Nummer für das Paket ist da drin.'); }
    if (p==='k2_fin' && A.flag('k2.f2.charging') && !A.flag('k2.f2.charged') && from!==undefined && from!=='pansion') await smsCheck(A); }
});
})(M);

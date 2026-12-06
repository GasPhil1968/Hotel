/* ===== rooms/vermisst.js — Vermisstenstelle, Epilog (Montag): Frau Kolar schreibt den Antrag auf Exhumierung („NN, nannte sich Mala“), die Probe
   geht in den Abgleich mit allen suchenden Familien; das Protokoll (Feld „Beziehung“: kein Kästchen passt; „Ich kenne ihren Namen nicht. Ich kenne sie.“),
   „Und Sie? Haben Sie jemanden?“, Markos Probe für den Vater, der Anruf bei der Mutter.
   Kanon geändert 11/2026 (design/KANON_MALA.md, design/K3_UMBAU.md): keine Nada, kein Name. Vorgaben: K3_SPEC.md §6 (form, sample), Konzept 4.6 ===== */
(function(M){
'use strict';
// „(Mala fragen.)“ ist eine Handlung, kein Satz: Marko spricht die Zeile nicht aus (das Gerüst setzt silent nicht)
function askM(A,k){ var o=M.k3AskOpt(A,k); if (o) o.silent=true; return o; }
var P=M.P;
function F(G,k){ return !!G.flags[k]; }
function epi(G){ return G.phase==='k3_epi_d'; }
var WIN_ST=[252,121,'B'];   // vor dem Fenster, neben Frau Kolars Stuhl (nicht auf ihm)
// ---------------------------------------------------------------- „Mala fragen“
M.K3ASK=M.K3ASK||{};
M.K3ASK.form=async function(A){ await A.m('Was schreibe ich?'); await A.wait(700); await A.g('Schreib nicht Sonstiges.'); await A.wait(600); await A.g('Schreib, was du weißt. Das ist mehr, als in die Kästchen passt.'); };
M.K3ASK.sample=async function(A){ await A.m('Soll ich?'); await A.wait(900); await A.g('Das frage ich dich nicht. Das ist dein Vater.'); await A.wait(700); await A.g('Ich sage dir nur, was ich gesehen habe. Du hast mich drei Tage lang gesucht. Ohne zu schlafen. Ohne zu fragen, ob es sich lohnt.'); };
// ---------------------------------------------------------------- Der Antrag: Exhumierung einer Unbekannten, Abgleich mit allen, die suchen
async function report(A){ var K=A.npc('kolar'); if (A.flag('k3.e.report')) return;
  await A.m('Der Antrag. Für Skela.'); await K.anim('write'); A.sfx('typing'); await A.wait(800);
  // Prüfbericht K3: gestorben ist sie am selben Tag (Fund am Morgen, Tod nach dem Vormittag, Grab 15.1.); „im Schilf“ nur, wenn Zlata es gesagt hat
  await K.say('Skela, linkes Ufer, Garten Brkić. Ein Gartengrab. Gefunden am Morgen'+((A.hasNote('a3_morning')||A.hasNote('a3_alive'))?', im Schilf':'')+', lebend. Gestorben am selben Tag, in der Küche. Begraben von Bato Brkić, verstorben.');
  await A.wait(700); await K.say('Ein Gartengrab ist keine Schande, Herr Vuković. Das war Krieg. Viele haben ihre Toten im Hof begraben, weil der Weg zum Friedhof zu weit war. Oder zu gefährlich.');
  await A.wait(700); await K.say('Ich beantrage die Exhumierung. Staatsanwaltschaft, Gerichtsmedizin, dann der Abgleich. Das dauert. Wochen.');
  await A.wait(900); await A.m('Abgleich mit wem?'); await A.wait(600); await K.say('Mit allen. Mit jeder Familie, die bei uns einen Tropfen Blut gelassen hat. Ein paar Tausend Karten.');
  await A.wait(700); await K.say('Passt eine, rufe ich an. Passt keine, warten wir auf die Familie, die noch nicht gekommen ist.'); await A.wait(600); await K.say('Wir sind keine Richter. Wir zählen.');
  A.setFlag('k3.e.report'); if (!A.hasNote('e3_nn')) A.note('e3_nn');
  if (A.G.malaOn && A.malaHere()){ await A.wait(900); await A.g('Ein paar Tausend.'); await A.wait(700); await A.g('Und vielleicht eine davon für mich.'); } }
// ---------------------------------------------------------------- Das Formular: Feld „Beziehung zur vermissten Person“
// ---------------------------------------------------------------- Das Protokoll: Feld „Beziehung zur Person“ (kein Kästchen passt)
async function form(A){ var K=A.npc('kolar'), G=A.G; if (A.flag('k3.e.form')) return;
  await K.say('Sie haben sie gefunden. Dann unterschreiben Sie das Protokoll. Füllen Sie aus, was Sie wissen. Nur das.'); A.give('formular'); A.sfx('paper');
  await A.doc({style:'register',title:'ZAPISNIK · NEPOZNATA OSOBA',lines:['(Protokoll · unbekannte Person)','','Ime i prezime: NN (nazivala se „Mala“)','Datum smrti: 15. 1. 1994., Skela','Posljednji put viđena: 15. 1. 1994., Skela (Z. Brkić)','Prijavio: Marko Vuković','','Odnos prema osobi:','  [ ] srodnik        [ ] susjed/a','  [ ] prijatelj/ica   [ ] ostalo','','(Beziehung zur Person: Verwandt · Nachbar/in · Freund/in · Sonstiges)']});
  if (!A.hasNote('e3_nn')) A.note('e3_nn');
  await A.m('Name: NN. Gestorben, zuletzt gesehen, gemeldet von. Das kann ich. Dann das Feld „Beziehung“. Vier Kästchen.');
  var done=false;
  await A.menuLoop(function(){ return [ askM(A,'form'),
    {t:'(Ankreuzen: „Nachbarin“.)',once:'vmNb',silent:true,go:async function(A){ await A.narrate('Ich halte den Kugelschreiber über das Kästchen „susjeda“.'); await A.m('Nachbarin. Ich weiß nicht einmal, wo sie gewohnt hat.'); }},
    {t:'(Ankreuzen: „Verwandte“.)',once:'vmRel',silent:true,go:async function(A){ await A.m('Verwandt waren wir nicht. Nicht auf Papier. Auf gar nichts.'); }},
    {t:'(Ankreuzen: „Freundin“.)',once:'vmFr',silent:true,go:async function(A){ await A.m('Freundin. Ich kenne sie seit zwei Wochen. Sie kennt mich seit vierundneunzig. Das passt in kein Kästchen.'); }},
    {t:'(Ankreuzen: „Sonstiges“.)',once:'vmEtc',silent:true,go:async function(A){ await K.say('Sonstiges kreuzen alle an, die es nicht sagen wollen.'); await A.wait(500); await A.m('Ich will es sagen.'); A.setFlag('k3.e.formSmall'); }},
    {t:'(Einen eigenen Satz schreiben.)',silent:true,go:async function(A){ await ownLine(A,K); done=true; return 'bye'; }}   // Prüfbericht K3: keine Rüge, er schreibt, was er weiß
  ].filter(Boolean); });
  if (!done){ await K.say('Lassen Sie sich Zeit. Das Feld läuft nicht weg.'); } }
async function ownLine(A,K){ var G=A.G;
  await A.narrate('Ich schreibe nicht ins Kästchen. Ich schreibe daneben, so klein ich kann.');
  await A.m('„Ich kenne ihren Namen nicht. Ich kenne sie.“');
  await A.wait(1000); await K.say('Das passt nicht ins Feld.'); await A.wait(700); await A.m('Dann brauche ich ein größeres Feld.');
  await A.wait(1200); await A.narrate('Frau Kolar sieht mich über die Lesebrille an. Dann dreht sie das Formular um und schiebt es mir wieder hin.'); await K.say('Die Rückseite ist leer.');
  await A.narrate('Ich schreibe auf die Rückseite. Nicht ihre Worte, nicht Vlados, nicht Zlatas. Meine.'); A.sfx('paper');
  if (G.flags['k3.d3.talk2v']==='c') await A.m('Zum zweiten Mal in drei Tagen. Es wird nicht leichter. Es wird richtiger.');
  A.take('formular'); A.setFlag('k3.e.form'); A.sfx('stamp'); await A.wait(600); await K.say('Gut.');
  await A.wait(900); await A.narrate('Sie liest die Rückseite. Lange. Dann schreibt sie etwas in das Heft unter der Akte.'); await K.say('Das kommt in mein Heft. Das Heft gehört mir.');
  if (G.malaOn && A.malaHere()){ await A.wait(900); await A.g('Ja.'); await A.wait(500); await A.g('Das stimmt.'); }
  await kolarAsks(A,K); }
// ---------------------------------------------------------------- „Und Sie? Haben Sie jemanden?“ – die Probe für den Vater
async function kolarAsks(A,K){ if (A.hasNote('e3_kolar')) return;
  await A.wait(1200); await K.say('Und Sie?'); await A.wait(800); await K.say('Haben Sie jemanden?'); A.note('e3_kolar');
  await A.wait(1300); await A.m('Meinen Vater.'); await A.wait(600); await A.m('Zoran Vuković. Sarajevo, Frühjahr dreiundneunzig.');
  await A.wait(800); await K.say('Haben Sie eine Probe abgegeben?'); await A.wait(700); await A.m('Nein.');
  await sample(A,K); }
async function giveSample(A,K){ var G=A.G;
  await K.say('Gut.'); await K.anim('write'); await A.narrate('Ein Stich in die Fingerkuppe. Ein Tropfen auf eine Karte mit vier Kreisen, oben mein Name, darunter seiner.'); A.sfx('click');
  await A.wait(900); await A.m('Achtzehn Jahre. Und es dauert eine Sekunde.'); A.setFlag('k3.e.sample'); A.setFlag('k3.e.sampleDone');
  if (!A.hasNote('e3_mothersample')){ await A.wait(800); await K.say('Lebt Ihre Mutter?'); await A.m('Ja. In München.'); await K.say('Ihre Probe zusammen mit Ihrer, dann wird der Abgleich sicherer.'); await A.wait(500); await K.say('Wir suchen. Wenn er gefunden wurde, können wir ihn zuordnen.'); A.note('e3_mothersample'); }
  if (G.malaOn && A.malaHere()){ await A.wait(700); await A.g('Du hast ihn gesucht. Gerade eben. Das war die Sekunde.'); } }
async function sample(A,K){ var G=A.G; if (F(G,'k3.e.sampleDone')) return;
  var c=null;
  await A.menuLoop(function(){ return [ askM(A,'sample'),
    {t:'(Eine Probe abgeben.)',silent:true,go:async function(A){ c='yes'; return 'bye'; }},
    {t:'„Heute nicht.“',go:async function(A){ c='no'; return 'bye'; }}
  ].filter(Boolean); });
  if (c==='yes'){ if (!M.k3Asked(A,'sample') && G.malaOn && A.malaHere()){ await A.m('Ich mache das.'); await A.wait(700); await A.g('Gut.'); await A.wait(600); await A.m('Mehr sagst du nicht?'); await A.wait(900); await A.g('Das ist dein Vater.'); }   // Prüfbericht K3: seine Entscheidung, keine Rüge
    await giveSample(A,K); return; }
  if (c==='no'){ if (!F(G,'k3.e.sampleNo')){ A.setFlag('k3.e.sampleNo');
      if (G.malaOn){ await A.wait(1100); await A.g('Du suchst mich, damit du ihn nicht suchen musst.'); await A.wait(900); }
      await K.say('Ich frage noch einmal, Herr Vuković. Ich frage immer zweimal. Beim ersten Mal sagen fast alle nein.'); await A.wait(500); await K.say('Wollen Sie eine Probe abgeben?');
      return sample(A,K); }
    await K.say('Gut. Ich frage nicht ein drittes Mal. Das mache ich nie. Die Karte liegt hier, bis Sie gehen.'); A.setFlag('k3.e.sampleDone');
    await A.wait(800); await K.say('Aber lebt Ihre Mutter?'); await A.m('Ja. In München.'); await K.say('Ihre Probe allein hilft uns wenig. Sie ist mit ihm nicht verwandt. Dazu braucht es eines seiner Kinder.'); await A.wait(600); await A.m('Meine Schwester. Ana. Auch in München.');
    await A.wait(500); await K.say('Dann fragen Sie die beiden. Ihre Mutter kann uns auch so helfen. Mit dem, was sie weiß: wann, wo, was er anhatte.'); await A.wait(500); await K.say('Wir suchen. Wenn er gefunden wurde, können wir ihn zuordnen.'); A.note('e3_mothersample'); A.setFlag('k3.e.sampleAna');
    return; }
  await K.say('Überlegen Sie. Ich bin hier.'); }
// ---------------------------------------------------------------- Der letzte Pflichtschritt: der Anruf bei der Mutter (Konzept 4.6, Epilog 6)
M.k3MotherCall=async function(A){ var G=A.G; if (F(G,'k3.e.mother')) return A.m('Ich habe sie angerufen. Weihnachten.');
  if (A.room && A.room.id==='vermisst'){ await A.walk(WIN_ST[0],WIN_ST[1]); await A.face('B'); }
  await A.narrate('Ich gehe ans Fenster. Die Lamellen werfen Streifen auf meine Hand. Ich wähle die Nummer, die ich auswendig kann und nie wähle.'); A.sfx('dial'); await A.wait(1800);
  await A.phoneVoice('„Marko?“','jasna'); await A.wait(900); await A.phoneVoice('„… Ist etwas passiert?“','jasna');
  await A.wait(500); await A.m('Mama. Ich komme zu Weihnachten.');
  await A.wait(2000); await A.narrate('Stille.'); await A.wait(600);
  await A.m(F(G,'k3.e.sampleAna')&&!F(G,'k3.e.sample')?'Und sie brauchen eine Probe von Ana. Und alles, was du weißt. Für Tata.':'Und sie brauchen eine Probe von dir. Für Tata.');
  await A.wait(1400); await A.phoneVoice('„… Deshalb rufst du an.“','jasna');
  await A.wait(500); await A.m('Nicht nur.');
  await A.wait(1000); await A.phoneVoice('„Achtzehn Jahre reden wir nicht über ihn. Und jetzt am Telefon.“','jasna');
  await A.wait(1700); await A.narrate('Pause.'); await A.wait(500); await A.phoneVoice('„Komm. Wir reden, wenn du hier bist. Nicht am Telefon.“','jasna');
  A.sfx('hangup'); A.setFlag('k3.e.mother'); await A.wait(900);
  if (A.room && A.room.id==='vermisst'){ var K=A.npc('kolar'); await K.say('Ihre Mutter?'); await A.m('Ich fahre zu Weihnachten nach München.'); await A.wait(600); await K.say('Gut.');
    await A.wait(700); await K.say('Wir rufen Sie an. Wegen Ihres Vaters und wegen ihr. Es dauert. Aber wir rufen an.'); await A.wait(800);
    await K.say('Und wenn wir wissen, wer sie ist, rufe ich Sie zuerst an. Vor allen anderen.'); await A.wait(600); await K.say('Das darf ich eigentlich nicht.'); }
  if (G.malaOn && A.malaHere()){ await A.wait(800); await A.g('München.'); await A.wait(600); await A.g('Ich habe dich am Grab gefragt, ob du das willst. Ich komme mit.'); } };
// ---------------------------------------------------------------- Frau Kolar
async function talkKolar(A){ var K=A.npc('kolar'), G=A.G;
  if (F(G,'k3.e.mother')) return K.say(A.cycle('kvBye',['Wir rufen an. Versprochen ist das falsche Wort. Wir rufen an.','Gute Reise, Herr Vuković. Und grüßen Sie Ihre Mutter. Sie kennt mich nicht. Grüßen Sie sie trotzdem.']));
  await A.menuLoop(function(){ return [
    {t:'Der Antrag. Für Skela.',topic:'Der Antrag',if:!A.flag('k3.e.report'),go:function(A){ return report(A); }},
    {t:'Das Protokoll.',topic:'Das Protokoll',if:A.flag('k3.e.report')&&!A.flag('k3.e.form'),go:async function(A){ await form(A); if (A.flag('k3.e.form')) return 'bye'; }},
    {t:'Wegen der Probe. Für meinen Vater.',topic:'Der Vater',if:A.hasNote('e3_kolar')&&!A.flag('k3.e.sample'),go:async function(A){ if (A.flag('k3.e.sampleDone')){ await K.say('Doch?'); await A.wait(500); await A.m('Doch.'); await giveSample(A,K); return; } await K.say('Wollen Sie eine Probe abgeben?'); await sample(A,K); }},
    {t:'Entschuldigen Sie. Ich muss telefonieren.',topic:'Der Vater',if:A.hasNote('e3_mothersample')&&!A.flag('k3.e.mother'),go:async function(A){ await M.k3MotherCall(A); return 'bye'; }},
    {t:'Wie viele sind es noch?',topic:'Die Vermissten',once:'kv1',go:async function(A){ await K.say('In diesem Land? Ein paar Tausend.'); await A.wait(500); await K.say('In diesem Büro? Jeder, der durch diese Tür kommt, bringt einen mit.'); }},
    {t:'Wie lange machen Sie das schon?',topic:'Frau Kolar',once:'kv2',go:async function(A){ await K.say('Seit zweitausendvier. Vorher war ich Lehrerin. Mathematik.'); await A.wait(500); await K.say('Ich zähle immer noch. Nur anders.'); }},
    A.askOpt({
      e3_father:'Sie haben ihn nie gesucht. Das sagen viele, die hier sitzen. Es gibt hier keinen, der das nicht irgendwann sagt.',
      e3_avoid:'Ich bin keine Psychologin, Herr Vuković. Ich zähle. Aber ich höre zu.',
      l3_survived:'Das schreibe ich nicht ins Formular. Das schreibe ich in mein Heft. Das Heft gehört mir.',
      a3_grave:'MALA, fünfzehnter Januar. Wir haben Menschen nach weniger gefunden. Nach einem Knopf.',
      e3_nn:'NN. So heißen bei uns die meisten. Am Anfang.',
      l3_twosearches:'Ohne Namen keine Suche. Das stand früher auf jedem zweiten Brief. Heute haben wir dafür die Tropfen.',
      k3_c_tickets:'Zwei Fahrscheine, einer für jemanden. Das ist kein Beweis. Das ist ein Grund.',
      photo_full:'Das sind Sie, mit Ihrer Großmutter. Für die Akte bräuchte ich ein Foto von ihr. Das gibt es nicht.',
      brief1996:'Ohne Familiennamen keine Suche. Das war sechsundneunzig. Der Brief liegt jetzt in der Akte. Er gehört dahin.',
      skizzenbuch:'Das ist nicht für die Akte. Behalten Sie es. Wenn wir die Familie finden, bringen Sie es hin.',
      olovka_mala:'Für den, der sie sucht. Dann behalten Sie ihn, bis der kommt.',
      rueckfahrt:'Sarajevo. Gut. Fahren Sie zurück. Wir rufen an.' },
      ['Dazu habe ich kein Formular.','Das weiß ich nicht. Ich weiß nur, was in den Akten steht. Und manchmal das, was daneben steht.']),
    {t:'(Warten.)',bye:true,silent:true}
  ]; }); }
// ---------------------------------------------------------------- Hotspots
var HS=[
 {id:'door',name:'Zum Flur',exit:{to:'map'},look:'Die Tür zum Flur. Draußen Schritte, ein Telefon, das keiner abnimmt.',
   canExit:async function(A){ var G=A.G; if (!epi(G)) return true;
     if (!F(G,'k3.e.report')){ await A.m('Erst der Antrag. Dafür bin ich hier.'); return false; }
     if (!F(G,'k3.e.form')){ await A.m('Das Protokoll ist noch nicht fertig. Ein Feld fehlt.'); return false; }
     if (!F(G,'k3.e.sampleDone')){ await A.m('Frau Kolar hat mich etwas gefragt. Ich habe noch nicht geantwortet.'); return false; }
     if (!F(G,'k3.e.mother')){ await A.m('Bevor ich gehe, rufe ich sie an. Jetzt, bevor ich es mir anders überlege.'); await M.k3MotherCall(A); return false; }
     return true; },
   g:{look:'Draußen warten noch andere. Auf Stühlen im Flur. Sie haben Fotos in der Hand.'}},
 {id:'kolar',npc:'kolar',name:'Frau Kolar',hgt:38,talkDist:28,vis:function(S,G){ return epi(G); },talk:talkKolar,
   look:'Eine Frau um die fünfzig, aufrecht, kurzes graues Haar, die Lesebrille an einer Kette, dunkelblauer Blazer über einer hellen Bluse. Sie schreibt mit dem Kugelschreiber, als müsste jedes Wort einzeln gefunden werden.',
   give:{ formular:'Frau Kolar: „Erst ausfüllen. Ich warte.“', photo_full:'Frau Kolar: „Das sind Sie. Von ihr gibt es kein Foto. Das ist unser Problem.“', brief1996:'Frau Kolar: „Der gehört in die Akte. Ohne Familiennamen keine Suche, sechsundneunzig. Heute sucht man anders.“' },
   g:{look:'Sie hat ein Heft unter der Akte. Darin schreibt sie, was nicht ins Formular passt.',listen:'Sie rechnet. Wochen. Proben. Wie viele vor uns dran sind. Sie lässt es sich nicht anmerken.'}},
 {id:'desk',name:'Schreibtisch',look:'Frau Kolars Schreibtisch: ein Röhrenmonitor, eine Tastatur, Formularstapel, ein Stempel und ein Stempelkissen, ein Ablagekorb mit der Aufschrift „HITNO“, dringend. Er ist leer.',
   g:{look:'Ihr Stempel ist rund. Wie der von Zora. Damit es zählt.'}},
 {id:'form',name:'Formular',look:function(A){ return A.m(A.flag('k3.e.form')?'Das Formular, gestempelt. Auf der Rückseite meine Schrift.':'Ein Formular auf dem Stapel: „Prijava nestale osobe / Meldung einer vermissten Person“.'); },
   use:async function(A){ if (!A.flag('k3.e.report')) return A.m('Erst die Anzeige. Dann das Formular.'); if (!A.flag('k3.e.form')) return form(A); return A.m('Ausgefüllt. Beide Seiten.'); },
   read:async function(A){ if (!A.flag('k3.e.report')) return A.m('Name, gestorben, zuletzt gesehen, Beziehung. Noch leer.'); if (!A.flag('k3.e.form')) return form(A); return A.m('Vorn: NN, nannte sich Mala, 15. 1. 1994. Hinten: „Ich kenne ihren Namen nicht. Ich kenne sie.“'); },
   g:{look:'„Zuletzt gesehen.“ Das warst nicht du. Das war Zlata.'}},
 {id:'wall',name:'Wand mit Fotos',look:'Eine Wand voller Fotos, klein, in Reihen. Darunter Kärtchen mit Namen und Jahreszahlen. Von Weitem sehen sie aus wie Fenster in einem Hochhaus.',
   g:{look:'So viele. Und jeder wartet auf jemanden mit einem Formular.',sense:'Keiner von ihnen ist hier. Hier sind nur ihre Bilder. Und die, die sie suchen.'}},
 {id:'poster',name:'Plakat',look:'Ein Plakat mit einem roten Tropfen: „KRVNI UZORAK – Blutprobe. Jede Probe kann einen Namen zurückgeben.“',
   g:{look:'Ein Tropfen. So wenig braucht es, um jemanden wiederzufinden. Und so viel.'}},
 {id:'cabinet',name:'Aktenschrank',look:'Ein grauer Aktenschrank mit Etiketten, nach Jahren und Orten geordnet. Obenauf ein Wasserkocher und drei Tassen, eine mit Sprung.',open:'Abgeschlossen. Darin sind Akten. Und in den Akten Namen.',
   g:{look:'Da drin sind mehr Namen als in jedem Klassenbuch.'}},
 {id:'chairs',name:'Besucherstühle',look:'Zwei Besucherstühle aus Stahlrohr. Einer für mich. Der andere ist für die Familie, sagt Frau Kolar. Heute bleibt er leer.',use:'Ich bleibe stehen. Sitzen kann ich im Bus.',
   g:{look:'Ein Stuhl für die Familie. Ich setze mich nicht darauf. Er ist nicht für mich. Noch nicht.'}},
 {id:'window',name:'Fenster',st:WIN_ST,look:'Ein Fenster mit Lamellen. Draußen ein grauer Montag, ein Parkplatz, ein Baum ohne Blätter.',
   use:async function(A){ if (A.hasNote('e3_mothersample') && !A.flag('k3.e.mother')) return M.k3MotherCall(A); return A.m('Ich ziehe die Lamellen ein Stück auf. Draußen bleibt es grau.'); },
   with:{ mobitel:async function(A){ if (A.hasNote('e3_mothersample') && !A.flag('k3.e.mother')) return M.k3MotherCall(A); return A.m(A.flag('k3.e.mother')?'Ich habe sie angerufen.':'Noch nicht. Erst der Antrag.'); } },
   g:{look:'Draußen ist es grau. Das Grau ist gut. Es tut nicht so, als wäre alles hell.'}}
];
M.room('vermisst',{ name:'Vermisstenstelle', scape:'k3_vermisst', music:'k3_epi',
  state:function(G){ return {}; },
  actors:function(S,G){ var L=[]; if (epi(G)){ var k=M.apos('vermisst','kolar',[200,116,'L']);
      L.push({id:'kolar',ch:'kolar',x:k[0],y:k[1],f:k[2]||'L',name:'Frau Kolar',idle:'write',talk:'sitTalk',speechY:38}); }
    return L; },
  hotspots:HS,
  enter:async function(A,from){ var G=A.G; if (!epi(G)) return;
    if (A.first('vmFirst')){ await A.narrate('Ein Büro in einem Verwaltungsbau, zweiter Stock. Unten ölgrün, oben weiß, eine Neonröhre, die summt. An der Wand Fotos, viele, klein. Frau Kolar sitzt schon an ihrem Schreibtisch, als wäre sie nie weg gewesen.');
      if (G.malaOn && A.malaHere()){ await A.wait(600); await A.g('So viele.'); } } }
});
})(M);

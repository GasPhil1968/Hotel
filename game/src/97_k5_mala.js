/* ===== 97_k5_mala.js — Kapitel 5: Mala ansehen, mit ihr reden (als Marko), Mala über Marko (als Mala). Je nach Tag und Ort.
   Am Busbahnhof steht Mama daneben: Wer mit Mala redet, redet für Mama mit dem Kiosk (Konzept 6.2).
   Kanon 11/2026: Mala weiß bis Donnerstagnachmittag nicht, wer sie war; ab Freitag weiß sie, was am 19. April geschah. ===== */
(function(M){
'use strict';
function F(A,k){ return !!A.flag(k); }
function ph(A){ return A.G.phase; }
function has(A,id){ return A.G.notes.indexOf(id)>=0; }
var LOOK={
  k5_pro:['Mala, den grauen Schal um den Hals, die Dose in der Hand. Sie steht da, als hätte sie die ganzen acht Wochen hier gewartet.','Mala. Sie sieht ausgeschlafen aus. Kann man das sagen, bei ihr?'],
  k5_d1:['Mala. Sie geht neben mir, nicht vor mir. Das ist neu.','Mala, die Hand auf der Dose. Sie sieht sich die Stadt an wie jemand, der eine Adresse sucht.'],
  k5_n1:['Mala auf der Fensterbank. Mačak sieht sie an. Ich auch.','Mala. Im Dunkeln leuchtet sie ein bisschen. Nicht viel.'],
  k5_d2:['Mala. Heute ist ihr Begräbnis. Sie hat sich die Haare nicht gekämmt. Sie kann es nicht. Sie hat es versucht.','Mala, still. Sie sieht oft zur Brauerei hinauf.'],
  k5_fun:['Mala neben Nada. Ganz nah.'],
  k5_d2_n:['Mala. Sie sitzt am Tisch und isst nicht. Sie sieht Mama an. Meine. Dann ihre.','Mala. Sie zählt die Gäste. Zweimal.'],
  k5_sat:['Mala. Sechsunddreißig. Siebzehn. Beides.']
};
M.k5LookAtMala=async function(A){ var L=LOOK[ph(A)]||['Mala.']; return A.m(A.cycle('k5lkM'+ph(A),L)); };
M.k5TalkToMala=async function(A){ var p=ph(A), r=A.room.id;
  // Busbahnhof: Mama steht daneben
  if (p==='k5_pro' && r==='stanica5' && !F(A,'k5.p.taxi') && !F(A,'k5.p.lie')){ A.setFlag('k5.p.lie'); var J=A.npc('jasna');
    await A.m('Mala, wie …'); await J.say('Mit wem redest du?'); await A.m('Mit dem Kiosk.'); await A.wait(300); await A.g('Du lügst schlecht. Immer noch.');
    var c=await A.choose([{t:'Später.',id:'l'},{t:'(Nichts sagen.)',id:'n',silent:true}],{title:'Mala'});
    if (c==='l'){ await A.g('Später. Gut. Ich gehe ein Stück vor.'); try{ await A.walkG(162,119); }catch(e){} } else await A.g('Ich warte. Das kann ich.');
    return; }
  if (p==='k5_pro' && r==='stanica5' && !F(A,'k5.p.taxi')) return A.g('Später, hast du gesagt. Später ist bald. Nimm ein Taxi. Mama schafft das heute nicht.');
  await A.menuLoop(function(){ return [
    {t:'Acht Wochen in Sarajevo. Was hast du gemacht?',topic:'Acht Wochen',once:'k5mt1',if:p==='k5_pro'||(p==='k5_d1'&&!F(A,'k5.d1.name')),go:async function(A){ await A.g('Gesucht. Ich bin durch die Stadt gegangen. Treppen, Höfe, Haltestellen.'); await A.g('Manchmal ist meine Hand hochgegangen, vor einer Tür. Dann wieder runter. Ich wusste nie, vor welcher.'); }},
    {t:'Was war am Tor?',topic:'Das Tor',once:'k5mt2',if:F(A,'k5.p.gate')&&!F(A,'k5.sat.tor'),go:async function(A){ await A.g('Ich weiß es nicht.'); await A.wait(300); await A.g('Meine Hand wollte klopfen. Zweimal kurz, einmal lang. An einem fremden Tor.'); }},
    {t:'Die Hand auf meinen Augen …',topic:'Die Hand',once:'k5mt3',if:has(A,'b5_hand')&&!has(A,'b5_tausch'),go:async function(A){ await A.g('Ein nasser Ärmel. Eine Stimme, jung. Ich kenne sie.'); await A.wait(300); await A.g('Wenn ich näher hinsehe, geht der Deckel zu. Von innen. Als wollte ich es selbst nicht.'); }},
    {t:'Wie heißt du? Willst du es wissen?',topic:'Der Name',once:'k5mt7',if:p==='k5_d1'&&!F(A,'k5.d1.name'),go:async function(A){ await A.g('Acht Wochen wollte ich es wissen. Jetzt, wo es da ist, hinter einer Tür in Bistrik …'); await A.wait(400); await A.g('Geh du vor. Ich komme nach.'); }},
    {t:'Lana.',topic:'Der Name',once:'k5mt8',if:F(A,'k5.d1.name')&&!has(A,'b5_flaschen'),go:async function(A){ await A.g('Sag Mala.'); await A.wait(300); await A.g('Lana ist die, die Mama sucht. Mala ist die, die du gefunden hast. Ich weiß noch nicht, welche ich bin.'); }},
    {t:'Die Flaschen …',topic:'Die Flaschen',once:'k5mt9',if:has(A,'b5_flaschen')&&!has(A,'b5_tausch'),go:async function(A){ await A.g('Meine. Ich habe sie beschriftet. In Rot, damit sie keiner nimmt.'); await A.wait(500); await A.g('Einer hat sie genommen.'); }},
    {t:'Er hat dich an meine Stelle geschickt …',topic:'Der Tausch',once:'k5mt10',if:has(A,'b5_tausch')&&!F(A,'k5.n2.done'),go:async function(A){ await A.g('Nicht jetzt.'); await A.wait(400); await A.g('Heute Nacht. Wenn alle gegangen sind. Dann reden wir. Nicht vorher.'); }},
    {t:'Die Dose …',topic:'Die Dose',once:'k5mt4',if:has(A,'f5_dose')&&!F(A,'k5.n2.done'),go:async function(A){ await A.g('Zwei Fahrscheine. Einer für mich.'); await A.wait(300); await A.g(has(A,'b5_tausch')?'Und der andere … ich glaube, ich weiß es. Ich will es von dir hören. Morgen.':'Und der andere für einen, dem ich etwas versprochen habe. Frag mich nicht so genau. Du bist Übersetzer, nicht Richter.'); }},
    {t:'Nada und Zlata …',topic:'Nada und Zlata',once:'k5mt5',if:has(A,'s5_brett')&&!F(A,'k5.s.agreed'),go:async function(A){ await A.g('Ich sage nichts. Mama und Zlata. Beide haben recht.'); await A.g('Wenn ich etwas sage, sagst du es weiter. Dann ist es eine Nachricht. Dann habe ich entschieden. Ich entscheide nicht über meinen eigenen Pfosten.'); }},
    {t:'Morgen ist dein Begräbnis.',topic:'Das Begräbnis',once:'k5mt6',if:p==='k5_n1'||p==='k5_d2',go:async function(A){ await A.g('Ich weiß. Ich war noch nie bei einem Begräbnis. Bei meinem schon gar nicht.'); await A.g('Ich gehe neben Mama. Ganz nah. Sie merkt es nicht. Ich schon.'); }},
    {t:'Wie geht es dir?',topic:'Mala',go:async function(A){ var t={ k5_pro:'Gut. Ich bin nicht mehr müde vom Suchen. Du bist da.',k5_d1:F(A,'k5.d1.name')?'Ich habe einen Namen. Er sitzt noch nicht. Wie ein neuer Mantel.':'Ich zähle Stunden. Bis drei.',k5_n1:'Mačak ist warm. Ich spüre es nicht. Ich weiß es.',
        k5_d2:has(A,'b5_tausch')?'Leer. Wie ein Kanister, den keiner mehr trägt.':'Heute um zwei. Ich bin aufgeregt. Kann man bei seinem eigenen Begräbnis aufgeregt sein?',k5_fun:'Still.',k5_d2_n:'Satt. Vom Zusehen. Und müde von etwas, das ich nicht sagen kann. Noch nicht.',k5_sat:'Fertig. Fast.' }[p]||'Gut.'; await A.g(t); }},
    Object.assign(M.hintTalkOpt(A),{topic:'Hinweise'}),   // Analyse K5-B16 (P24): wie in den Kapiteln 1 bis 4 auch hier Hinweise über Mala
    {t:'Später.',bye:true,go:async function(A){ await A.g(A.cycle('k5mtB',['Später. Gut.','Ich bin da.'])); }}
  ]; }); };
M.k5MalaToMarko=async function(A){ var p=ph(A); var t={ k5_pro:['Du siehst ausgeschlafen aus. Ich sage es so oft, bis du es zugibst.','Mama redet nicht. Deine. Sie sieht hin. Das ist mehr.'],
  k5_d1:['Hör auf, mich so anzusehen. Ich gehe nicht verloren. Nicht mehr.','Bistrik. Um drei. Und ich weiß nicht, ob ich hinwill.'],
  k5_n1:['Schlaf. Ich passe auf Mačak auf.','Du hast vorhin Zwiebeln gegessen. Ich weiß es. Die Scheibe weiß es.'],
  k5_d2:['Heute um zwei. Geh nicht zu nah ans Grab. Du stolperst immer.','Wir haben noch viel zu tun bis zwei. Du und ich.'],
  k5_d2_n:['Iss etwas. Du isst nie, wenn es wichtig ist.','Heute Nacht reden wir. Und du sagst es mir. Ehrlich.'],
  k5_sat:['Zehn nach elf.'] }[p]||['…'];
  return A.g(A.cycle('k5mm'+p,t)); };
M.k5MalaLooksAtMarko=async function(A){ var p=ph(A); var t={ k5_pro:'Er sieht ausgeschlafen aus. Er schämt sich dafür. Ich sehe es.',k5_d1:'Er geht schneller, wenn ich neben ihm gehe. Er weiß es nicht.',k5_n1:'Er ist müde. Richtig müde. Nicht „nur müde“.',
  k5_d2:'Er hat sich rasiert. Für mein Begräbnis. Schlecht. Er hat die Augen von seinem Vater. Das weiß ich jetzt.',k5_fun:'Er sieht hin. Er sieht nicht weg.',k5_d2_n:'Er weiß, dass wir reden müssen. Er fragt nicht. Gut.',k5_sat:'Er hat die Mütze schief. Gut.' }[p]||'Marko.';
  return A.g(t); };
})(M);

/* ===== 97_k5_b.js — Kapitel 5, Szenen II (Kanon 11/2026, design/K5_ENTHUELLUNG.md 3.3, 3.4, 3.6, 3.7):
   An der Brauerei: Nachhall, Hamdija in der Nacht und am Tag, die Liste (Nummer drei mit den Flaschen DELIĆ, Nummer fünf die Frau mit
   dem Kinderwagen), Hamdijas Abschied („Nisam te ja držao, mali.“ – „Pitaj nju.“), Senada Hodžić (neuer Geist: der Name des Kindes am
   Griff, Hajra und Dragica, sie wird bei ihrem Namen gerufen und erzählt den Tausch), Malas Nachhall vorn: Schlag 3 „Der Tausch“.
   Die Gerichtsmedizin: „Zdravo, Zorane“ und Schlag 2 „Die Flaschen“. Nedžad und die Tafel, Rade und Damir, Lanas Begräbnis,
   die Nacht auf der Žuta tabija: Schlag 4 „Der Bruch“ (Ende wie bisher: Morgengrauen, die Dose, „Beides“). ===== */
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

// ================================================================ An der Brauerei
M.k5PivaraEnter=async function(A,from){ var p=ph(A);
  if (A.isMala()) return;
  if (p==='k5_d1' || (p==='k5_n1' && !F(A,'k5.b.met'))){ A.headache(3500);
    if (A.first('k5pv1')){ await A.m('Die Brauerei. Gelber Backstein, ein Schornstein. Es riecht nach Malz, warm und süß. Unterhalb, am Hang, liegt Bistrik. Nadas Haus.'); await A.m('Und mein Kopf pocht. Zum ersten Mal seit acht Wochen.');
      if (A.G.malaOn){ await A.g('Hier ist einer. Aber er zeigt sich nicht.'); await A.g('Er wartet auf etwas.'); } return; }
    if (p==='k5_n1' && A.first('k5pvN')){ await A.m('Nachts. Keiner am Hahn. Das Wasser läuft in den Trog, leise, als wollte es keinen wecken.');
      // Analyse K5, toter Text (P24): der Satz fiel auch mit gefülltem Kanister; Ružas Garten ist nachts nur in diesem Fall erreichbar (96_k5_story.js)
      if (!inv(A,'kanister') && !inv(A,'kanister_voll') && A.G.malaOn) await A.g('Ohne Kanister zeigt er sich nicht. In Ružas Garten liegt der zweite.'); }
    return; }
  if (p==='k5_d2' && F(A,'k5.b.met') && !F(A,'k5.b.gone') && A.first('k5pvD2')){ await A.m('Am Tag. Hamdija steht am Hahn, nass bis zu den Ellbogen, und ordnet Kanister, die keiner sieht. Touristen füllen Flaschen durch ihn hindurch.'); if (A.G.malaOn) await A.g('Er wartet immer noch. Auf die Familien.'); return; }
  if (p==='k5_d2' && F(A,'k5.b.gone') && !F(A,'k5.sen.gone') && !A.isFound('senadaH') && A.first('k5pvSen')){ if (A.G.malaOn){ await A.g('Da ist noch eine. Neben dem Hahn. Mit einem Kinderwagen.'); await A.g('Ich sehe sie. Du nicht. Noch nicht.'); } return; }
  if (p==='k5_d2' && F(A,'k5.sen.gone') && !has(A,'b5_tausch') && A.first('k5pvVorn')){ if (A.G.malaOn){ await A.g('Jetzt.'); await A.g('Vorn. Da, wo die Schlange anfing.'); } return; }
  if (p==='k5_epi' && M.k5EpiPivara) return M.k5EpiPivara(A,from); };
M.k5PivaraExit=async function(A){ if (ph(A)==='k5_epi' && M.k5EpiPivaraExit) return await M.k5EpiPivaraExit(A); return true; };
M.k5Tap=async function(A){ var p=ph(A);
  if (p==='k5_epi' && M.k5EpiTap) return M.k5EpiTap(A);
  if (F(A,'k5.b.met') && !F(A,'k5.b.gone') && !F(A,'k5.b.away')) return A.npc('hamdija').say(A.cycle('k5hTap',['U red! Jedan po jedan!','Ne diraj česmu! Ja punim.']));
  return A.m(A.cycle('k5tap',['Ich halte die Hand unter den Hahn. Eiskalt. Das beste Wasser der Stadt, sagt Hajra. Es schmeckt nach Stein.','Eine Frau füllt sechs Plastikflaschen. Sie entschuldigt sich bei jeder.'])); };
M.k5TapCan=async function(A){ return M.k5QueueCan(A); };
M.k5QueueCan=async function(A){ var p=ph(A);
  if (p==='k5_epi' && M.k5EpiTap) return M.k5EpiTap(A);
  if (!inv(A,'kanister')) return A.m('Womit soll ich mich anstellen? Mit den Händen?');
  if (p==='k5_d1'){ await A.m('Ich stelle mich mit dem Kanister an. Hinter mir Touristen mit Flaschen. Nichts passiert, außer dass einer ein Foto macht.'); if (gHere(A)) await A.g('Nicht am Tag. Nachts war die Schlange. Im Dunkeln.'); return; }
  if (p==='k5_n1' && !F(A,'k5.b.met')) return hamdijaAppear(A);
  if (F(A,'k5.b.away') && !F(A,'k5.b.gone')){ A.G.flags['k5.b.away']=false; spawnH(A);
    await A.narrate('Ich stelle mich wieder an, hinten, mit dem Kanister. Es klappert. Er ist wieder da.'); await A.npc('hamdija').say('U red. Jedan po jedan.'); return; }
  if (F(A,'k5.b.met') && !F(A,'k5.b.gone')) return A.npc('hamdija').say('Čekaj, mali. Hinten. Alle warten.');
  return A.m('Ich fülle ihn halb. Für Hajras Blumen. Sie wird schimpfen, dass es zu schade ist.'); };
function spawnH(A){ var p=M.apos('pivara','hamdija',[214,118,'L']); A.spawn({id:'hamdija',ch:'hamdija',x:p[0],y:p[1],f:p[2]||'L',name:'Hamdija',ghost:true,reveal:true,speechY:46,routine:false}); }
async function hamdijaAppear(A){
  await A.narrate('Ich stelle mich an, hinten, wo die Brücke anfängt, den blauen Kanister in der Hand. Keiner ist da.'); await A.wait(800);
  await A.narrate('Dann klappert es. Kanister, viele, in einer Reihe, die es nicht gibt. Und eine Stimme.');
  A.setFlag('k5.b.met'); A.found('hamdija'); spawnH(A); var H=A.npc('hamdija'); await A.wait(500);
  await H.say('Kanister? U red.'); await A.m('„Kanister? In die Reihe.“');
  await A.narrate('Ein Mann in brauner Gummischürze, die Ärmel nass bis zum Ellbogen. Schnurrbart, Gummistiefel. Er sieht nicht mich an. Er sieht den Kanister an.');
  await H.say('Vuković?'); await A.wait(300);
  await H.say('Inženjer je otišao naprijed. Ti čekaj.'); await A.m('„Der Ingenieur ist nach vorn. Du wartest.“');
  await A.wait(600); await A.m('Der Ingenieur. Papa.');
  await H.say('Hamdija. Sa punionice. Ja punim, ti čekaš. Tako je.'); await A.m('„Hamdija. Von der Abfüllung. Ich fülle, du wartest. So ist das.“');
  A.note('b5_hamdija');
  if (gIn(A)){ await A.wait(300); await A.g('Für ihn ist April. Dreiundneunzig. Er sieht dich nicht. Er sieht den Kanister.'); }
  A.save(); }
// Analyse K5-B09 (P17): „Sie haben mir danach beide Kanister gefüllt“ erst mit dem eigenen Schluss „Eine kleine Hand“ (b5_wer)
M.k5TalkHamdija=async function(A){ var H=A.npc('hamdija'), p=ph(A);
  if (!F(A,'k5.b.met')) return A.m('Da ist keiner.');
  if (F(A,'k5.b.away')) return A.m('Er ist weg. Ich muss mich neu anstellen.');
  await A.menuLoop(function(){ return [
    {t:'Welches Jahr ist es?',topic:'Das Jahr',once:'k5hd1',if:!F(A,'k5.b.ready'),go:async function(A){ await H.say('Šta pričaš? April je.'); await A.m('„Was reden Sie da? Es ist April.“'); }},
    {t:'Was ist in dem Kasten?',topic:'Der Kasten',once:'k5hd2',if:!F(A,'k5.b.trust'),go:async function(A){ await H.say('Ne diraj kutiju!'); await A.m('„Fass den Kasten nicht an!“'); await A.wait(300); await H.say('To nije za tebe. To je za porodice.'); await A.m('„Das ist nicht für dich. Das ist für die Familien.“'); }},
    {t:'Sie sind tot.',topic:'Die Toten',once:'k5hd3',if:!F(A,'k5.b.ready'),go:async function(A){ await H.say('Šta pričaš!'); await A.m('„Was reden Sie da!“'); await flicker(A); return 'bye'; }},
    {t:'Ich bin der Junge. Mit den zwei Kanistern.',topic:'Der Junge',once:'k5hd4',if:p==='k5_d2'&&!F(A,'k5.b.trust'),go:async function(A){ await H.say('Mali ima trinaest, četrnaest godina. Ti si čovjek.'); await A.m('„Der Kleine ist dreizehn, vierzehn. Du bist ein Mann.“');
      // Analyse K5-B08 (P18): wer nachts schon gespürt hat, braucht einen Wink, dass der Tag mehr zeigt
      if (gHere(A) && !(F(A,'k5.b.t1')&&F(A,'k5.b.t2')&&F(A,'k5.b.t3'))){ await A.wait(400); await A.g('Er glaubt dir nicht. Der Tag weiß es. Am Hahn, in der Mitte, an der Brücke.'); } }},
    {t:'Sie haben mir danach beide Kanister gefüllt. Keiner hat etwas gesagt.',topic:'Der Junge',if:p==='k5_d2'&&has(A,'b5_wer')&&!F(A,'k5.b.say1'),go:async function(A){ A.setFlag('k5.b.say1');
      await A.narrate('Hamdija hält inne. Das Wasser läuft über den Rand eines Kanisters, den es nicht gibt.'); if (!F(A,'k5.b.say2')){ await H.say('To je vidio svako ko je stajao u redu.'); await A.m('„Das hat jeder gesehen, der in der Reihe stand.“'); } else await trust(A); }},
    {t:'Den Rechenschieber haben Sie ihm in die Tasche gesteckt.',topic:'Der Rechenschieber',if:p==='k5_d2'&&has(A,'b5_drei')&&has(A,'b5_kasten')&&!F(A,'k5.b.say2'),go:async function(A){ A.setFlag('k5.b.say2');
      if (!F(A,'k5.b.say1')){ await H.say('To može reći svako ko je kopao.'); await A.m('„Das kann jeder sagen, der beim Graben dabei war.“'); } else await trust(A); }},
    {t:'Sie sind gefunden. Alle sieben.',topic:'Die Toten',if:F(A,'k5.b.listKolar')&&!F(A,'k5.b.ready'),go:async function(A){ await found(A); return 'bye'; }},
    {t:'Ich warte.',bye:true,go:async function(A){ await H.say(A.cycle('k5hdB',['Čekaj. Svi čekaju.','Hinten. Jedan po jedan.'])); }}
  ]; }); };
async function flicker(A){ var H=A.npc('hamdija'); if (H.actor) H.agitate(1600); A.sfx('static'); await A.wait(700); A.despawn('hamdija'); A.setFlag('k5.b.away');
  await A.narrate('Er flackert wie eine Lampe, die zu wenig Strom bekommt. Dann ist der Platz am Hahn leer.'); if (gHere(A)) await A.g('Er ist nicht weg. Er hat sich nur versteckt. Stell dich neu an.'); }
async function trust(A){ var H=A.npc('hamdija');
  await A.wait(600); await A.narrate('Hamdija dreht sich um. Zum ersten Mal sieht er nicht den Kanister an.'); await A.wait(700);
  await H.say('Ti si mali.'); await A.m('„Du bist der Kleine.“'); await A.wait(800);
  await H.say('Gledao si. Znam. Svi su gledali.'); await A.m('„Du hast hingeschaut. Ich weiß. Alle haben hingeschaut.“'); await A.wait(500);
  await H.say('Otvori.'); await A.m('„Mach auf.“'); A.setFlag('k5.b.trust'); A.save(); }
M.k5Box=async function(A){
  if (F(A,'k5.b.opened')) return A.m('Leer. Nur ein Rand aus Rost, wo neunzehn Jahre ein Glas stand.');
  if (!F(A,'k5.b.met')) return A.m(A.cycle('k5box0',['Ein Vorhängeschloss, verrostet. Ich breche hier nichts auf. Nicht vor den Touristen.','Ein Zählerkasten, denke ich. Oder etwas, das so tut.']));
  if (!F(A,'k5.b.trust')){ if (F(A,'k5.b.away')) return A.m('Ein verrostetes Schloss. Ich lasse es. Er soll es selbst erlauben.'); var H=A.npc('hamdija'); await H.say('Ne diraj kutiju!'); await A.m('„Fass den Kasten nicht an!“'); await flicker(A); return; }
  A.setFlag('k5.b.opened'); A.set('boxOpen',true); A.sfx('lock'); A.rebuild();
  await A.narrate('Das Schloss ist nur noch Rost. Es gibt nach, als hätte es gewartet. Im Kasten steht ein Einmachglas, darin Papier, zusammengerollt.');
  A.give('liste'); A.sfx('paper'); await A.doc(M.K5_DOCS.liste); A.note('b5_liste');
  await A.m('Sieben Zeilen. Nummer drei: „Mann, etwa vierzig, blaue Jacke, Brille. Rechenschieber Z. V. in der Tasche. In den Händen zwei Flaschen DELIĆ.“');
  await A.wait(600); await A.m('In den Händen. Nicht in der Tasche.');
  if (gIn(A)){ await A.wait(600); await A.g('…'); await A.wait(400); await A.g('Er hat gezählt, statt zu weinen. Er muss sich nicht schämen.'); }
  var H=A.npc('hamdija'); if (H.actor){ await A.wait(300); await H.say('Nosi to gdje treba.'); await A.m('„Bring das dahin, wo es hingehört.“'); }
  A.save(); };
M.k5BoxG=async function(A){
  if (F(A,'k5.b.opened')) return A.g('Leer. Gut.');
  if (!F(A,'k5.b.met')) return A.g('Blech. Drinnen ist Glas. Und Papier. Und jemand hat es oft angefasst.');
  if (has(A,'b5_kasten')) return A.g('Das Glas. Das Papier. „Sedam.“');
  await A.g('Ich gehe hinein. Für mich ist Blech kein Hindernis.'); await A.wait(300);
  await A.memory({title:'Nachhall – das Einmachglas',tint:'ghost',draw:M.mem&&M.mem.k4_zaehlen,lines:['Kerzenlicht in der Mälzerei. Ein Mann sitzt auf einem Malzsack, ein Lieferbuch auf den Knien.','Er schreibt. Er zählt halblaut, und die Zahl wird jedes Mal leiser.','„Sedam.“']});
  A.note('b5_kasten'); await A.g('„Sieben.“ Im Kasten ist ein Einmachglas. Darin Papier, zusammengerollt.'); };
// Nachhall am Tag (Freitag): am Hahn (vorn), in der Mitte (der Ton), an der Brücke (hinten). Malas eigene Erinnerung bleibt zu, bis Senada gesprochen hat.
M.k5SenseTap=async function(A){ var p=ph(A);
  if (F(A,'k5.b.gone')||p==='k5_epi'){ if (p==='k5_d2' && !F(A,'k5.sen.gone')) return M.k5SenadaFind(A); return A.g('Es läuft. Keiner wartet.'); }
  if (!has(A,'b5_reihe')){
    await A.memory({title:'Nachhall – der Hahn',tint:'ghost',draw:M.mem&&M.mem.k4_april,lines:['Nacht. Eine Schlange bis über die Brücke. Kanister klappern, Plastik auf Stein.','Eine Männerstimme, laut, damit es alle hören:','„Kanisteri u red! Jedan po jedan!“']});
    A.note('b5_reihe'); await A.m('„Kanister in die Reihe! Einer nach dem anderen!“'); await A.g('Er zeigt sich nicht. Er wartet auf Kanister.'); A.save(); await dayCheck(A); return; }
  if (p==='k5_d2' && F(A,'k5.b.met') && !F(A,'k5.b.t1')){
    await A.memory({title:'Nachhall – der neunzehnte April, am Hahn',tint:'ghost',draw:M.mem&&M.mem.k4_april,lines:['Mittag. Sonne, der erste warme Tag. Am Hahn hebt Hamdija die Hand: „Ima pritiska!“ – Der Druck ist da!','Ganz vorn steht eine mit zwei Flaschen. Sie steht da, seit es hell ist.','Ein Mann in blauer Jacke kommt nach vorn, zu ihr. Er sagt etwas. Dann sieht er nach hinten. Zu einem Jungen.']});
    A.setFlag('k5.b.t1'); await A.g('Er hat nach hinten gesehen. Zu dir.'); return tagCheck(A); }
  if (F(A,'k5.b.t1')) return A.g('Der Hahn. Die erhobene Hand. Eine, die vorn steht.');
  return A.g('Kanister. Viele. Und einer, der ruft.'); };
M.k5SenseMiddle=async function(A){ var p=ph(A);
  if (p==='k5_d2' && F(A,'k5.sen.gone') && !has(A,'b5_tausch')) return vorn(A);
  if (p==='k5_d2' && F(A,'k5.sen.named') && !F(A,'k5.sen.gone')) return A.g('Erst sie. Sie wartet schon länger als ich.');
  if (p==='k5_d2' && has(A,'b5_tausch')) return A.g('Vorn. Da, wo ich stand. Jetzt weiß ich es.');
  if (!(p==='k5_d2' && F(A,'k5.b.met')) || F(A,'k5.b.gone')) return A.g('Nein. Da will ich nicht hin.');
  if (F(A,'k5.b.t2')) return A.g('Laut. Dann nicht mehr laut. Mehr zeige ich nicht.');
  await A.g('Da will ich nicht hin.'); await A.m('Ich gehe mit.'); await A.narrate('Ich stelle mich neben sie, in die Mitte der Gasse, auf den hellen Fleck im Pflaster.');
  await A.wait(800); await A.narrate('Hier ist nur ein Ton. Laut. Dann nicht mehr laut.'); await A.wait(900);
  await A.g('Mehr zeige ich nicht.'); A.setFlag('k5.b.t2'); return tagCheck(A); };
M.k5SenseBridge=async function(A){ var p=ph(A);
  if (!(p==='k5_d2' && F(A,'k5.b.met')) || F(A,'k5.b.gone')) return A.g('Wasser unten. Viel Wasser.');
  if (F(A,'k5.b.t3')) return A.g('Der Junge mit den zwei Kanistern. Eine kleine Hand auf seinen Augen.');
  await A.memory({title:'Nachhall – der neunzehnte April, an der Brücke',tint:'ghost',draw:M.mem&&M.mem.k4_april,lines:['Am Ende der Schlange, an der Brücke, ein Junge mit zwei blauen Kanistern. Hinter ihm kratzt ein Stift auf Papier.','Dann ist es laut. Eine Hand legt sich ihm über die Augen. Eine kleine Hand, mit Bleistift an den Fingern. „Nemoj gledati, mali.“',
    'Später steht der Junge am Hahn. Der Mann mit der Schürze füllt ihm beide Kanister. Keiner sagt etwas. Eine kleine Hand nimmt einen davon.']});
  A.setFlag('k5.b.t3'); await A.g('Eine kleine Hand. Nicht seine.'); await A.wait(400); await A.g('Ich weiß nicht, wessen. Der Deckel ist noch zu.'); return tagCheck(A); };
async function tagCheck(A){ if (has(A,'b5_tag')||!F(A,'k5.b.t1')||!F(A,'k5.b.t2')||!F(A,'k5.b.t3')) return;
  A.note('b5_tag'); await A.wait(400); await A.m('Papa ist nach vorn gegangen. Zu einer, die da stand. Und hinten hat mich jemand festgehalten. Nicht der Mann am Hahn.'); A.save(); }
async function found(A){ var H=A.npc('hamdija');
  await A.m('Sie sind gefunden. Alle sieben. Zweitausenddrei, an der Mauer, unter der Linde.'); await A.m('Und die letzten bekommen jetzt ihre Namen. Mit Ihrer Liste.');
  await A.wait(600); await H.say('Koja je godina?'); await A.m('„Welches Jahr ist es?“'); await A.m('Zweitausendzwölf.');
  await A.wait(900); await A.narrate('Hamdija wird ruhig. Das Flackern hört auf. Er wischt sich die Hände an der Schürze ab, obwohl sie nass bleiben.');
  await H.say('Ti si gledao, a ja sam pisao.'); await A.m('„Du hast hingeschaut, und ich habe geschrieben.“');
  await A.m('Der Rechenschieber. Daran haben sie ihn erkannt.'); await A.wait(400);
  await H.say('Bio je na zemlji. Stavio sam mu ga u džep, da ga ne izgubi.'); await A.m('„Er lag auf der Erde. Ich habe ihn ihm in die Tasche gesteckt, damit er ihn nicht verliert.“');
  if (has(A,'b5_flaschen')){ await A.wait(400); await A.m('Und die Flaschen. DELIĆ.'); await H.say('Bile su mu u rukama. Držao ih je čvrsto. Mislio sam da su njegove.'); await A.m('„Er hatte sie in den Händen. Er hat sie festgehalten. Ich dachte, es sind seine.“'); }
  A.setFlag('k5.b.ready'); A.save();
  if (gIn(A)){ await A.wait(400); await A.g('Er kann jetzt gehen. Ich mache ihm Licht. Am Hahn.'); } }
M.k5CrossHamdija=async function(A){ var H=A.npc('hamdija'), G=A.G; if (!F(A,'k5.b.ready')||F(A,'k5.b.gone')) return A.g('Noch nicht.');
  G.flags['mala.lock']=true; A.music('k2_duh');
  var p=H.actor?[Math.round(H.x),Math.round(H.y)]:M.apos('pivara','hamdija',[214,118,'L']);
  await A.g('Komm.'); await H.say('A mali?'); await A.m('„Und der Kleine?“');
  await A.m('Eine Frage noch. Wer hat mich festgehalten? Damals. Waren Sie das?');
  await A.wait(600); await H.say('Nisam te ja držao, mali. Ja sam bio naprijed, kod slavine.'); await A.m('„Nicht ich habe dich gehalten, Kleiner. Ich war vorn, am Hahn.“');
  await A.wait(500); await H.say('Pitaj nju.'); await A.m('„Frag sie.“');
  await A.narrate('Er sieht zu der Stelle neben dem Hahn. Da ist nichts. Für mich ist da nichts.');
  await A.g('Er kommt mit. Bis an den Rand.');
  await A.crossOpen(p[0]-16,p[1]+3,{w:18,h:74});
  await A.m('Was sehen Sie im Licht?'); await A.wait(600);
  await H.say('Česma. Teče.'); await A.wait(500); await H.say('I niko ne čeka.'); await A.m('„Der Hahn. Er läuft. Und keiner wartet.“');
  await A.wait(500); try{ await H.walk(p[0]-16,p[1]); }catch(e){} A.sfx('shimmer'); A.despawn('hamdija'); await A.crossClose();
  A.setFlag('k5.b.gone'); G.flags['mala.lock']=false; A.music('k2_istraga'); A.rebuild();
  await A.wait(600); await A.m('Mein Kopf ist still. Fast.');
  await A.g('Fast. Da ist noch eine. Neben dem Hahn, mit einem Kinderwagen. Er hat sie angesehen.'); await A.wait(400); await A.g('Ich sehe sie. Du nicht. Noch nicht.');
  A.save(); await dayCheck(A); };
M.k5HamdijaG=async function(A){ if (F(A,'k5.b.ready')) return A.g('Er ist bereit. Er weiß es nur noch nicht.'); if (F(A,'k5.b.trust')) return A.g('Er hat dich erkannt. Jetzt fehlen ihm nur noch die anderen.'); return A.g('Er hört mich nicht. Er hört nur Kanister. Und dich, weil du einen hast.'); };
// Mala bringt Hamdija und Senada hinüber (Verb „Hinüberbringen“)
(function(){ var R=M.ROOMS.pivara; if (!R) return; var h=R.hotspots.find(function(x){ return x.id==='hamdija'; }); if (h){ h.g=h.g||{};
  h.g.cross=function(A){ return M.k5CrossHamdija(A); }; h.g.crossIf=function(S,G){ return !!G.flags['k5.b.ready'] && !G.flags['k5.b.gone']; }; }
  var s=R.hotspots.find(function(x){ return x.id==='senada'; }); if (s){ s.g=s.g||{}; s.g.cross=function(A){ return M.k5CrossSenada(A); }; s.g.crossIf=function(S,G){ return !!G.flags['k5.sen.named'] && !G.flags['k5.sen.gone']; }; } })();

// ================================================================ Senada Hodžić, die Frau mit dem Kinderwagen (neuer Geist)
M.k5SenadaFind=async function(A){ if (A.isFound('senadaH')) return A.g('Sie ist da. Neben dem Hahn. Zwei Schritte vor, zwei zurück.');
  if (!A.isMala()) return A.m('Neben dem Hahn ist nichts. Mala sieht da etwas. Ich nicht.');
  A.found('senadaH'); A.setFlag('k5.sen.met'); A.sfx('shimmer');
  await A.narrate('Neben dem Hahn steht eine junge Frau in einem verwaschenen grünen Mantel. Sie schiebt einen Kinderwagen ohne Kind, voller Kanister. Zwei Schritte vor, zwei zurück. Sie wartet, dass sie dran ist.');
  await A.g('Da. Jetzt siehst du sie auch.'); await A.wait(300); await A.g('Sie sieht nicht auf. Sie sieht auf den Wagen. Immer auf den Wagen.'); A.save(); };
M.k5SenadaSense=async function(A){ if (!A.isFound('senadaH')) return M.k5SenadaFind(A);
  if (has(A,'b5_amra')) return A.g('Amra. Acht Striche. Einer für jeden Monat.');
  await A.memory({title:'Nachhall – der Kinderwagen',tint:'ghost',draw:M.mem&&M.mem.k4_april,lines:['Ein Griff aus Holz, abgegriffen. Eine Nadel ritzt Buchstaben hinein, im Kerzenlicht.','A. M. R. A. Darunter acht kleine Striche.','Später schiebt eine Frau den Wagen über den Schnee zum Wasser. Er ist leer. Dann voller Kanister. In einen Kinderwagen gehen vier.']});
  A.note('b5_amra'); await A.g('Amra. Das ist der Name des Kindes. Nicht ihrer.'); await A.wait(300); await A.g('Sie will bei ihrem eigenen gerufen werden. Nicht „die mit dem Kinderwagen“. Wer kannte eine Mutter, deren Kind Amra hieß?'); A.save(); };
M.k5TalkSenada=async function(A){ var S=A.npc('senadaH');
  if (!A.isFound('senadaH')) return A.m('Da ist keiner.');
  if (F(A,'k5.sen.named')) return S.say(A.cycle('k5snN',['Sad mogu na red.','Hvala ti, sine.']));
  await A.menuLoop(function(){ return [
    {t:'Wie heißen Sie?',topic:'Ihr Name',once:'k5sn1',go:async function(A){ await S.say('Kad dođem na red, reći ću.'); await A.m('„Wenn ich dran bin, sage ich es.“'); }},
    {t:'Frau … mit dem Kinderwagen?',topic:'Der Kinderwagen',once:'k5sn2',go:async function(A){ await A.narrate('Sie sieht nicht auf.'); await S.say('Ja nisam „ona s kolicima“.'); await A.m('„Ich bin nicht ‚die mit dem Kinderwagen‘.“'); if (gHere(A)){ await A.wait(300); await A.g('So haben sie sie genannt. Die Leute in der Schlange. Das will sie nicht mehr hören.'); } }},
    {t:'Waren Sie am neunzehnten April hier?',topic:'Der 19. April',once:'k5sn3',go:async function(A){ await S.say('Svaki dan sam ovdje. Svaki dan je devetnaesti.'); await A.m('„Ich bin jeden Tag hier. Jeden Tag ist der neunzehnte.“'); }},
    {t:'Amra?',topic:'Amra',once:'k5sn4',if:has(A,'b5_amra'),go:async function(A){ await A.narrate('Ihre Hände schließen sich um den Griff. Sie schiebt nicht mehr.'); await S.say('Amra spava. Nemoj je buditi.'); await A.m('„Amra schläft. Weck sie nicht.“'); if (gHere(A)){ await A.wait(300); await A.g('Das ist das Kind. Nicht sie. Sie will ihren eigenen Namen hören.'); } }},
    {t:'Senada?',topic:'Ihr Name',once:'k5sn5',if:has(A,'b5_kovaci')&&!has(A,'b5_senada'),go:async function(A){ await A.narrate('Sie hebt den Kopf, halb. Dann senkt sie ihn wieder.'); await S.say('Senada … koja? Ima nas puno.'); await A.m('„Senada … welche? Wir sind viele.“'); if (gHere(A)){ await A.wait(300); await A.g('Fast. Ganz. Sie will ihn ganz hören.'); } }},
    {t:'Senada Hodžić.',topic:'Ihr Name',if:has(A,'b5_senada'),go:async function(A){ await named(A); return 'bye'; }},
    {t:'Ich warte.',bye:true,go:async function(A){ await S.say(A.cycle('k5snB',['Čekaj. Svi čekaju.','Iza mene je red.'])); }}
  ]; }); };
async function named(A){ var S=A.npc('senadaH');
  await A.wait(500); await A.narrate('Der Kinderwagen bleibt stehen. Zum ersten Mal. Sie sieht mich an.');
  await S.say('Kako znaš?'); await A.m('„Woher weißt du das?“'); await A.m('Von Dragica. Aus Haus 7. Und von Hajra, aus der Kovači.');
  await S.say('Dragica. Još je živa?'); await A.m('„Dragica. Lebt sie noch?“'); await A.m('Sie sitzt unten auf ihrem Stuhl und löst ein Kreuzworträtsel seit 1984.');
  await A.wait(400); await A.narrate('Senada lacht. Kurz. Dann sieht sie nach vorn, zur Mitte der Gasse.');
  await A.wait(700); await S.say('Ispred mene je bila jedna cura. S dvije boce. Došao je jedan u plavoj jakni i uzeo joj ih.'); await A.m('„Vor mir stand ein Mädchen. Mit zwei Flaschen. Einer in blauer Jacke kam und nahm sie ihr ab.“');
  await A.wait(600); await S.say('Rekao je: idi nazad, tamo je moj mali. Ona je rekla: nije moj. On je rekao: sad jeste.'); await A.m('„Er hat gesagt: Geh nach hinten, da steht mein Kleiner. Sie hat gesagt: Das ist nicht meiner. Er hat gesagt: Jetzt schon.“');
  await A.wait(900); await S.say('Ona je otišla. On je stao na njeno mjesto. Ja sam stajala iza njega.'); await A.m('„Sie ist gegangen. Er hat sich an ihren Platz gestellt. Ich stand hinter ihm.“');
  await A.wait(1200); await A.m('…');
  if (gHere(A)){ await A.wait(600); await A.narrate('Mala steht neben mir. Sie bewegt sich nicht.'); }
  await A.wait(500); await S.say('Sad mogu na red.'); await A.m('„Jetzt kann ich dran sein.“');
  A.setFlag('k5.sen.named'); A.save(); }
M.k5CrossSenada=async function(A){ var S=A.npc('senadaH'), G=A.G; if (!F(A,'k5.sen.named')||F(A,'k5.sen.gone')) return A.g('Noch nicht.');
  G.flags['mala.lock']=true; A.music('k2_duh');
  var p=S.actor?[Math.round(S.x),Math.round(S.y)]:M.apos('pivara','senada',[164,120,'R']);
  await A.g('Senada. Komm.'); await A.crossOpen(p[0]+20,p[1]+3,{w:18,h:74});
  await A.wait(600); await S.say('Amra je budna.'); await A.m('„Amra ist wach.“');
  await A.wait(500); await A.narrate('Senada lässt den Griff des Kinderwagens los. Zum ersten Mal seit neunzehn Jahren hat sie die Hände frei.');
  try{ await S.walk(p[0]+20,p[1]); }catch(e){} A.sfx('shimmer'); A.despawn('senadaH'); await A.crossClose();
  A.setFlag('k5.sen.gone'); G.flags['mala.lock']=false; A.music('k2_istraga'); A.rebuild();
  await A.wait(700); await A.m('Mein Kopf ist still.');
  await A.wait(500); await A.g('Ein Mädchen mit zwei Flaschen.'); await A.wait(600); await A.g('Ich gehe jetzt nach vorn.');
  A.save(); };
M.k5SenadaG=async function(A){ if (!A.isFound('senadaH')) return M.k5SenadaFind(A); if (F(A,'k5.sen.named')) return A.g('Sie hat ihren Namen. Sie kann gehen. Ich mache ihr Licht.'); return A.g('Sie hört mich. Sie sieht mich nicht an. Sie sieht auf den Wagen.'); };

// ================================================================ Schlag 3: Der Tausch. Malas Nachhall vorn
async function vorn(A){ var G=A.G;
  A.setFlag('k5.t.vorn'); A.music('silence');
  await A.narrate('Mala geht. Nicht nach hinten, zur Brücke. Nach vorn, auf den hellen Fleck im Pflaster, wo die Schlange anfing. Sie stellt sich hin, als wäre sie die Nächste.');
  await A.wait(1200);
  await M.k5PlayApril(A,'k5_vorn',{title:'19. April, vorn',tint:'ghost',draw:M.mem&&M.mem.k5_vorn,lines:[
    'Der erste warme Tag. Ich stehe vorn, seit es hell ist. Zwei Flaschen, mein Name drauf, in Rot. Ich bin die Nächste.',
    'Ein Mann in blauer Jacke, Brille, nimmt mir die Flaschen aus der Hand. Er riecht nach Kreide. „Idi nazad, tamo je moj mali. Pazi na njega.“',
    '„Nije moj.“ – „Sad jeste.“ Er lächelt nicht. Er meint es.',
    'Ich gehe nach hinten. Ein Junge mit zwei blauen Kanistern, rote Buchstaben. Ich zeichne seinen Rücken.',
    'Der Knall ist vorn. Da, wo ich war.',
    'Ich halte dem Jungen die Augen zu, weil ich weiß, wer da vorn liegt. Und weil ich es ihm nicht sagen kann.']});
  await A.wait(2400); await A.narrate('Lange nichts. Kein Kopfweh. Nur Leere.');
  await A.wait(900); await A.m('Er hat dich nach hinten geschickt.');
  await A.wait(600); await A.g('Er hat mich an deine Stelle geschickt. Und sich an meine gestellt.');
  await A.wait(700); await A.m('Für Dragica. Er hat gesagt: für Dragica.'); await A.g('Er hat dich auch weggeschickt. Er wusste, wo es gefährlich ist. Er war Ingenieur.');
  await A.wait(900); await A.g('Ich hätte da liegen sollen. Mit meinen Flaschen.');
  var c=await A.choose([{t:'Du hast es gewusst. Die ganze Zeit.',id:'a'},{t:'Er hat dich gerettet.',id:'b'},{t:'(Weggehen.)',id:'c',silent:true}],{title:'Vorn'});
  A.setFlag('k5.t.choice',c);
  if (c==='a'){ await A.wait(400); await A.g('Ich habe es vergessen. Mit allem anderen.'); await A.wait(500); await A.g('Ich weiß nicht, ob das besser ist.'); }
  else if (c==='b'){ await A.wait(700); await A.g('Für neun Monate.'); }
  else { await A.narrate('Ich gehe aus der Gasse. Bis zur Brücke. Mala bleibt vorn stehen. Sie folgt mir nicht.'); await A.wait(1600); await A.narrate('Erst nach einer langen Weile steht sie neben mir am Geländer. Keiner sagt etwas.'); }
  A.note('b5_tausch'); A.music('k2_istraga'); A.save(); await dayCheck(A); }

// ================================================================ Gerichtsmedizin: „Zdravo, Zorane“ und Schlag 2 „Die Flaschen“
M.k5InstEnter=async function(A,from){ var p=ph(A), K=A.npc('kolar');
  if (A.isMala()) return;
  if (p==='k5_d2' && !F(A,'k5.d2.inst')) return instScene(A);
  if (A.first('k5inX')) await K.say('Herr Vuković. Setzen Sie sich. Der Kaffee ist aus dem Automaten. Ich rate ab.'); };
M.k5InstExit=async function(A){ return true; };
async function instScene(A){ var K=A.npc('kolar'), c=C(), G=A.G;
  A.setFlag('k5.d2.instIn'); var n=M.apos('vermisst','nada',[120,120,'R']); A.spawn({id:'jasna',ch:'jasnaC',x:n[0],y:n[1],f:n[2]||'R',name:'Mama',idle:'sit',talk:'sitTalk',speechY:36}); var J=A.npc('jasna');
  await K.say('Gospođo Vuković. Gospodine Vuković. Danke, dass Sie gekommen sind. Alle beide. Das sind hier wenige.');
  await A.wait(300); await A.narrate('Frau Kolar führt uns einen hellen Gang entlang, in einen Raum ohne Fenster. Auf einem Tisch eine weiße Kiste mit einer Nummer.');
  await J.say('Ich will ihn sehen.'); await A.wait(500);
  await A.narrate('Frau Kolar nickt. Mama legt die Hand auf den Deckel. Sie macht ihn nicht auf. Sie lässt die Hand lange liegen.'); await A.wait(900);
  await J.say('Zdravo, Zorane.'); await A.wait(800);
  if (G.malaOn){ await A.g('Hier ist keiner. Er ist nirgends geblieben.'); await A.wait(300); await A.g('Er wartet nicht. Das hast du in München gesagt. Es stimmt.'); }
  await A.narrate('Frau Kolar gibt Mama einen Beutel. Darin ein Rechenschieber, Holz, abgegriffen. Eingeritzt: Z. V.');
  await K.say('Der Rechenschieber gehört Ihnen. Daran haben wir ihn zuerst erkannt.');
  await J.say('Er hat auf alles seinen Namen geschrieben.'); await A.wait(600);
  await K.say('Und das hier. Es lag bei ihm. Wir haben es aufbewahrt, weil es nicht zu ihm passt.');
  await A.narrate('Ein zweiter Beutel. Zwei Plastikflaschen, eineinhalb Liter, verblichen, milchig vom Boden. Mit rotem Filzstift, in großen Buchstaben:');
  await A.doc(M.K5_DOCS.flaschen);
  await K.say('Ich habe es Ihnen im Dezember erzählt. Zuerst dachten wir, er heißt so.');
  await A.wait(800); await A.m('DELIĆ.'); await A.wait(1200); await A.m('…DELIĆ.');
  if (G.malaOn){ await A.wait(1600); await A.g('…Das sind meine.'); }
  else { await A.wait(1600); await A.m('Lana Delić.'); }
  // Schwarzblende, drei Sekunden ohne Ton
  A.music('silence'); await A.fade(8,250); await A.wait(3000); await A.fade(0,900);
  A.note('b5_flaschen'); A.setFlag('k5.d2.bottles');
  await A.narrate('Danach, im Gang. Ich kann nicht reden. Mama hat den Beutel mit dem Rechenschieber im Arm wie einen Vogel.');
  await J.say('Delić? Wer ist Delić?'); await A.m('Später, Mama.');
  if (G.malaOn){ await A.wait(700); await A.g('Ich weiß es nicht. Ich weiß nur, dass ich sie beschriftet habe. Mit dem roten Stift. An einem Morgen, an dem es warm war.'); }
  await A.narrate('Zurück im Büro.'); A.music('k3_epi');
  if (c.sample) await K.say('Mit Ihrer Probe aus Mostar ist es jetzt sicher. Nicht wahrscheinlich. Sicher.');
  else if (c.sample2) { await K.say('Mit Ihrer Probe aus dem Konsulat ist es jetzt sicher.'); await K.say('Nicht mehr wahrscheinlich. Sicher.'); }
  else await K.say('Mit der Probe Ihrer Mutter ist es jetzt sicher. Nicht wahrscheinlich. Sicher.');
  await A.m('Das Grab an der Brauerei. Wer lag noch dort?');
  await K.say('Sieben Tote. Vier haben einen Namen. Drei nicht.'); await A.m('Und wenn es eine Liste gäbe?');
  await K.say('Eine Liste mit Beschreibungen? Dann hätten wir eine Spur. Aber damals hat keiner geschrieben. Damals hat man gegraben.');
  A.note('b5_drei'); A.setFlag('k5.d2.inst');
  await A.wait(400); await J.say('Ich gehe zu Hajra. Ich lege mich hin. Um zwei bin ich da.'); A.despawn('jasna'); A.save(); await dayCheck(A); }
M.k5JasnaInst=async function(A){ var J=A.npc('jasna'); return J.say(A.cycle('k5jI',['Er hat auf alles seinen Namen geschrieben.','Zdravo, Zorane. Zwanzig Jahre wollte ich das sagen. Es hat zwei Wörter.'])); };
M.k5TalkKolar=async function(A){ var K=A.npc('kolar'), p=ph(A);
  await A.menuLoop(function(){ return [
    {t:'Ich habe eine Liste.',topic:'Die Liste',if:inv(A,'liste'),go:async function(A){ await M.k5GiveListe(A); return 'bye'; }},
    {t:'Nummer fünf heißt Senada Hodžić.',topic:'Die Liste',if:has(A,'b5_senada')&&F(A,'k5.b.listKolar')&&!F(A,'k5.sen.kolar'),go:async function(A){ A.setFlag('k5.sen.kolar');
      await K.say('Hodžić.'); await A.narrate('Frau Kolar blättert in einem Ordner. Sie blättert lange.'); await K.say('Ein Bruder. Mirza Hodžić. Probe von zweitausendvier. Er hat jedes Jahr angerufen.'); await K.say('Dann rufe ich ihn heute an. Bevor er wieder anruft.'); A.save(); }},
    {t:'Die Flaschen …',topic:'Die Flaschen',once:'k5ko3',if:F(A,'k5.d2.bottles'),go:async function(A){ await K.say('DELIĆ. Ich habe den Namen damals in alle Listen gegeben. Im April dreiundneunzig hat in Bistrik keiner eine Delić vermisst. Die Delićs hatten ihre Tochter ja noch.'); await A.wait(300); await K.say('Bis zum Winter.'); }},
    {t:'Die drei ohne Namen …',topic:'Die Liste',once:'k5ko1',if:has(A,'b5_drei')&&!F(A,'k5.b.listKolar'),go:async function(A){ await K.say('Drei Nummern. Zwei Männer, eine junge Frau. Wir haben Proben von elf Familien, die noch suchen. Ohne Beschreibung ist das ein Raten mit Röhrchen.'); }},
    {t:'Kommen Sie heute um zwei?',topic:'Das Begräbnis',once:'k5ko2',if:p==='k5_d2',go:async function(A){ await K.say('Nach Bare? Ja. Ich komme zu allen, die ich gefunden habe. Die meisten Familien wundern sich. Frau Delić nicht.'); }},
    {t:'Danke, Frau Kolar.',bye:true,go:async function(A){ await K.say(A.cycle('k5koB',['Molim. Gehen Sie vorsichtig. Draußen ist Glatteis, und hier drinnen ist Papier.','Molim.'])); }}
  ]; }); };
M.k5GiveListe=async function(A){ var K=A.npc('kolar');
  if (F(A,'k5.b.listKolar')) return K.say('Die Liste ist bei mir. Sie ist in guten Händen. In meinen.');
  await A.narrate('Ich lege das Blatt auf den Tisch. Frau Kolar setzt die Lesebrille auf, nimmt sie ab, setzt sie wieder auf.');
  await K.say('Otpremnica. Ein Lieferschein der Brauerei. Neunzehnter, zwanzigster April.'); await A.wait(600);
  await K.say('Blaue Mütze, eine Uhr ohne Glas. Grauer Mantel, eine Brille im Etui. Das reicht für einen Abgleich mit den Familien, die noch suchen.');
  await A.wait(400); await K.say('Nummer fünf. Eine Frau mit einem Kinderwagen ohne Kind. Nichts in der Tasche. Da habe ich nichts. Kein Ding, keinen Namen.');
  await A.wait(500); await K.say('Wer hat das geschrieben?'); await A.m('Der Mann von der Abfüllung. H. S.');
  await K.say('Wo ist er?'); await A.m('An der Brauerei. Er wartet.'); await A.wait(400); await K.say('Dann sagen Sie ihm, er muss nicht mehr warten.');
  A.take('liste'); A.setFlag('k5.b.listKolar'); A.save(); };

// ================================================================ Kazandžiluk: Nedžad und die Tafel
M.k5KazanEnter=async function(A,from){ var N=A.npc('nedzad'); if (A.isMala()) return; var p=ph(A);
  if ((p==='k5_d1'||p==='k5_d2') && A.first('k5kz1')){ await N.say('Sie schon wieder. Was brechen Sie diesmal auf?'); await A.m('Nichts. Diesmal nicht.'); await N.say('Das sagen alle. Dann fehlt ein Stemmeisen.'); } };
M.k5TalkNedzad=async function(A){ var N=A.npc('nedzad'), p=ph(A);
  await A.menuLoop(function(){ return [
    {t:'Nadas Tafel …',topic:'Die Tafel',if:!has(A,'s5_frist'),go:async function(A){ await N.say('Gospođa Delić. Messing, zweiunddreißig mal zwölf. Für einen Pfosten. Den Text hat sie offengelassen.');
      await N.say('Ich graviere, was man mir sagt. Nicht, was man meint.'); await N.say('Bis Freitag, zwölf Uhr. Um zwei ist das Begräbnis. Messing braucht Zeit, und Polieren braucht mehr.');
      if (!has(A,'s5_tafel')) A.note('s5_tafel'); A.note('s5_frist'); A.save(); await dayCheck(A); }},
    {t:'Das Stemmeisen …',topic:'Das Stemmeisen',once:'k5nz2',go:async function(A){ await N.say('Behalten Sie es. Ich habe ein neues. Das alte war besser. Das sage ich jedem, der etwas behält.'); }},
    {t:'Wir haben den Text.',topic:'Die Tafel',if:p==='k5_d2'&&F(A,'k5.s.agreed')&&!F(A,'k5.s.engraved'),go:async function(A){ await engrave(A); return 'bye'; }},
    {t:'Den Text haben wir noch nicht.',topic:'Die Tafel',once:'k5nz3',if:p==='k5_d2'&&!F(A,'k5.s.agreed'),go:async function(A){ await N.say('Dann habe ich noch kein Messing, sondern ein Blech. Bis zwölf, Herr Vuković. Ich zähle nicht laut, aber ich zähle.'); }},
    {t:'Bis später, Nedžad.',bye:true,go:async function(A){ await N.say(A.cycle('k5nzB',['Doviđenja. Fassen Sie nichts an.','Ja, ja.'])); }}
  ]; }); };
M.k5Engrave=async function(A){ var p=ph(A);
  if (F(A,'k5.s.engraved')) return A.m('Die Tafel ist fertig. In Zeitung gewickelt, poliert, bis man sich spiegelt.');
  if (p==='k5_d2' && F(A,'k5.s.agreed')) return engrave(A);
  return A.m('Eine leere Tafel. Nedžad graviert, was man ihm sagt. Noch hat ihm keiner etwas gesagt.'); };
M.k5Measure=async function(A){ return A.m(F(A,'k5.n1.eve')?'Zweiunddreißig Zentimeter, hat Vlado gemessen, am Brett. Die Tafel ist genauso breit. Nedžad hat sie danach geschnitten.':'Ein Zollstock. Nedžad misst alles zweimal. Einmal für sich, einmal für den Kunden.'); };
async function engrave(A){ var N=A.npc('nedzad');
  await N.say('Diktieren Sie. Langsam. Ich frage nach, bevor ich schlage. Kupfer verzeiht nicht, Messing noch weniger.');
  var res=await A.puzzle({title:'Die Tafel',hint:'Nedžad graviert genau, was ich ihm vorgebe. Tippe auf eine Zeile, um eine andere zu wählen.',button:'So gravieren',
    slots:[['LANA DELIĆ','LANA „MALA“ DELIĆ','MALA'],['3. 3. 1976','1976 – 1994','3. 3. 1976 – 15. 1. 1994'],['(keine dritte Zeile)','STIGLA JE','MALI ČEKA']],
    init:[1,2,1],
    // Analyse K5-B12 (P24): Die Absagen zitieren keine Sätze, die nie gefallen sind.
    check:function(sel){ var gm=A.G.malaOn&&A.malaHere&&A.malaHere();
      var msg=[[null,'„Mala“ steht schon auf Zlatas Brett. Zweimal ist einmal zu viel.','Oben gehört ihr Name hin, so wie Nada sie gerufen hat. Nicht „Mala“.'],
        [null,'Sie hatte einen Geburtstag, den dritten März. Ein Jahr allein ist kein Geburtstag.','Nedžad: „Dann steht der Fünfzehnte zweimal da. Einmal auf dem Messing, einmal auf dem Holz. Einmal reicht.“'],
        [null,'„Stigla je“, sie ist angekommen. Das darf erst dastehen, wenn es stimmt. Und sagen soll es Nada, nicht ich.',gm?'Mala: „Nein. Den Satz habe ich in Skela gesagt. Für einen, der wartet. Nicht für Messing.“':'„Mali čeka“, der Kleine wartet. Ihr Satz aus Skela. Er gehört nicht auf ihre Tafel.']];
      for (var i=0;i<sel.length;i++) if (sel[i]!==0) return {ok:false,bad:i,msg:msg[i][sel[i]]}; return {ok:true}; }});
  if (!res){ await N.say('Überlegen Sie. Bis zwölf haben Sie Zeit. Ich nicht.'); return; }
  A.setFlag('k5.s.engraved'); A.sfx('crank'); await A.narrate('Nedžad setzt den Stichel an. Er schlägt, Buchstabe für Buchstabe, und spricht jeden leise mit. Das Ć zuletzt, mit einem eigenen Schlag für den Strich.');
  await A.wait(600); await N.say('LANA DELIĆ. Dritter März neunzehnhundertsechsundsiebzig. Und darunter nichts.'); await N.say('Darunter ist das Brett. Ich habe es gehört. Zweiunddreißig Zentimeter, sagt Vlado. Dann sitzt sie genau darauf.');
  await A.wait(400); await A.narrate('Kurz vor zwölf wickelt er die Tafel in Zeitungspapier. Sie ist schwerer, als sie aussieht.');
  if (gHere(A)){ await A.wait(300); await A.g('…'); await A.g('Keine dritte Zeile. Gut.'); }
  await N.say('Ich habe dreiundvierzig Jahre Namen graviert. Hochzeiten, Geburten, Jahrestage. Sie war die Erste, die zwei hat und einen braucht.'); A.save(); }

// ================================================================ Baščaršija: Rade, Damir
M.k5CarsijaEnter=async function(A,from){ var p=ph(A); if (A.isMala()) return;
  if ((p==='k5_d1'||p==='k5_d2') && A.first('k5ca1')){ await A.m('Die Endstation der Drei. Die Schleife um das Blumenbeet, das Häuschen, Rade mit seinem Heft.'); if (A.G.malaOn){ await A.g('Hier habe ich gesessen. Im Winter, auf der Bank. Und bin nie eingestiegen.'); await A.g('Ich habe auf eine bestimmte gewartet. Ich wusste nicht, auf welche.'); } return; }
  if (p==='k5_sat' && M.k5SatCarsija) return M.k5SatCarsija(A,from); };
M.k5CarsijaStop=async function(A){ if (ph(A)==='k5_sat' && M.k5SatCarsijaStop) return M.k5SatCarsijaStop(A); return A.m(A.cycle('k5cs',['Eine Drei steht in der Schleife und wartet auf ihre Minute. Ich steige nicht ein. Noch nicht.','Die Drei kommt, wann sie kommt. Heute nicht für mich.'])); };
M.k5TalkRade=async function(A){ var R=A.npc('rade'), p=ph(A);
  if (p==='k5_sat' && M.k5SatRade) return M.k5SatRade(A);
  await A.menuLoop(function(){ return [
    {t:'Haben Sie noch die alten Hefte?',topic:'Die Hefte',once:'k5ra1',go:async function(A){ await R.say('Alle. Seit 1979. Im Keller vom Depot, in Kartons, nach Jahren. Keiner will sie. Ich schon.');
      await A.narrate('Rade bückt sich unter den Tisch und holt ein Heft mit braunem Umschlag hervor. 1993. Er blättert, ohne zu suchen.');
      await R.say('Devetnaesti april. Nema tramvaja, nema struje.'); await A.m('„Neunzehnter April. Keine Bahnen, kein Strom.“'); await A.wait(400);
      await R.say('An dem Tag habe ich Leute gezählt. Die zur Pivara gingen, mit Kanistern. Hundertzwölf hin. Hundertfünf zurück.'); A.setFlag('k5.d1.radeHeft');
      if (gHere(A)){ await A.wait(500); await A.g('Hundertfünf. Ich war bei denen, die zurückkamen.'); } }},
    {t:'Gab es im Krieg Fahrscheine?',topic:'Die Fahrscheine',once:'k5ra3',if:has(A,'f5_dose'),go:async function(A){ await R.say('Bahnen gab es keine. Fahrscheine schon. Am Kiosk beim Depot, im Herbst dreiundneunzig. Für später, hat die Frau gesagt.'); await R.say('Die Leute haben sie gekauft wie Lose. Für die erste Drei nach dem Krieg.'); if (gHere(A)){ await A.wait(300); await A.g('Zwei. Ich habe zwei gekauft.'); } }},
    {t:'Zählen Sie noch?',topic:'Rade',once:'k5ra2',go:async function(A){ await R.say('Bahnen. Leute. Was ich sehe. Einmal habe ich etwas gezählt, das ich nicht gesehen habe. Das war im Dezember. Seitdem zähle ich genauer.'); }},
    {t:'Auf Wiedersehen.',bye:true,go:async function(A){ await R.say(A.cycle('k5raB',['Doviđenja. Die nächste kommt in neun Minuten.','Ja.'])); }}
  ]; }); };
M.k5TalkDamir=async function(A){ var D=A.npc('damir');
  await A.menuLoop(function(){ return [
    {t:A.G.phase==='k5_d2'?'Heute ist ein Begräbnis. Auf Bare. Um zwei.':'Morgen ist ein Begräbnis. Auf Bare. Um zwei.',topic:'Das Begräbnis',once:'k5dm1',go:async function(A){ await D.say('Wessen?'); await A.m('Lana Delić. Sie hat Straßenbahnen gezeichnet. Immer die Drei.'); await A.wait(500);
      await D.say('Um zwei habe ich Pause. Ich komme in Uniform. Meine Mutter sagt, die Toten mögen Uniformen. Sie sehen dann, dass man von der Arbeit kommt.'); A.setFlag('k5.d2.damir'); }},
    {t:'Fahren Sie samstags die Drei?',topic:'Die Straßenbahn',once:'k5dm2',go:async function(A){ await D.say('Meistens. Samstags fahren die Alten in die Stadt, mit Taschen, und die Jungen aus der Stadt, mit Kopfschmerzen.'); }},
    {t:'Bis bald, Damir.',bye:true,go:async function(A){ await D.say('Doviđenja. Und halten Sie sich fest. Immer festhalten.'); }}
  ]; }); };

// ================================================================ Lanas Begräbnis (Friedhof Bare)
M.k5BareEnter=async function(A,from){ if (A.isMala()) return; var p=ph(A); if (p==='k5_epi' && M.k5EpiBare) return M.k5EpiBare(A,from); };
M.k5Funeral=async function(A){ if (F(A,'k5.fun.done')) return;
  var N=A.npc('nada'), Z=A.npc('zlata'), J=A.npc('jasna');
  if (A.G.malaOn){ var mp=(M.ART.bare.actorPos||{}).mala||[206,119,'R']; A.placeG(mp[0],mp[1],mp[2]); }
  await A.narrate('Auf dem Weg hierher habe ich es Mama gesagt. Auf der Treppe unter den Zypressen. Sie ist stehen geblieben. Lange. Dann ist sie weitergegangen.');
  await A.wait(600); await A.narrate('Bare. Ein Hang voller weißer Steine über der Stadt. Die Sonne ist durchgekommen, zum ersten Mal diese Woche.');
  await A.narrate('Alle sind da. Nada und Zlata. Vlado. Mama, Ana und die Kinder. Hajra, Dragica, Herr Šehić, Frau Kolar.');
  if (F(A,'k5.d2.damir')) await A.narrate('Am Weg steht Damir in Uniform, die Mütze in der Hand. Er hat Pause.');
  await A.wait(400); await A.narrate('Mama steht nicht neben Nada. Ein paar Schritte abseits, neben Ana.');
  await A.wait(500); await A.narrate('Der Pfosten steht. Oben die Tafel: LANA DELIĆ · 3. 3. 1976. Darunter das Brett: MALA · 15.1.1994.');
  if (A.G.malaOn){ await A.wait(700); await A.g('Jetzt passen sie zusammen.'); }
  await A.wait(500); await A.narrate('Nada und Zlata haben sich darauf geeinigt, dass für Lana nur ihre Namen sprechen. Ein Mann von der Friedhofsverwaltung liest die Daten vor. Dann sagt keiner etwas. Das ist das Richtige.');
  await A.wait(700); await A.narrate('Zlata kniet sich hin und setzt einen Ableger vom Quittenbaum aus Skela neben den Pfosten. Sie bindet ihn an einen Stab.');
  A.setFlag('k5.fun.quince'); A.set('quince',true); A.rebuild();
  if (A.G.malaOn){ await A.wait(500); await A.g('Schief.'); await A.wait(500); await A.narrate('Zlata rückt ihn gerade, ohne aufzusehen. Sie weiß nicht, warum.'); }
  await A.wait(600); await A.narrate('Niko winkt. Zu dem leeren Platz neben Nada.'); await A.wait(500); await A.narrate('Nada sieht hin. Lange. Wie in Skela.');
  var c=await A.choose([{t:'(Eine Schaufel Erde.)',id:'earth',silent:true},{t:'(Stehen bleiben.)',id:'stand',silent:true}],{title:'Am Grab'});
  A.setFlag('k5.fun.earth',c==='earth');
  if (c==='earth') await A.narrate('Ich nehme die Schaufel. Die Erde ist nass vom Schnee und schwer. Sie fällt auf das Holz wie ein Klopfen.');
  else await A.narrate('Ich bleibe stehen. Die anderen werfen Erde, einer nach dem anderen. Ich sehe zu. Ich sehe hin.');
  await A.wait(600); await A.narrate('Als die Erde fällt, tritt Mama einen Schritt näher. Dann noch einen. Bis sie neben Nada steht.');
  if (inv(A,'seite_1993')){
    var pg=await A.choose([{t:'(Die Seite ins Grab legen.)',id:'grave',silent:true},{t:'(Die Seite behalten.)',id:'keep',silent:true}],{title:'Die Seite'});
    A.setFlag('k5.fun.page',pg);
    if (pg==='grave'){ A.take('seite_1993'); await A.narrate('Ich lege die Seite auf die Erde. Ein Junge von hinten, zwei Kanister. Pazi na njega. Die nächste Schaufel deckt sie zu.'); if (A.G.malaOn){ await A.wait(500); await A.g('Danke. Ich brauche sie nicht mehr. Ich habe dich.'); } }
    else { await A.narrate('Ich lasse die Seite in meiner Jacke. Zweimal gefaltet.'); if (A.G.malaOn){ await A.wait(500); await A.g('Behalt sie. Sie war immer für dich. Ich wusste es nur nicht.'); } } }
  if (A.G.malaOn){ await A.wait(700); await A.g('Du hast nicht weggesehen.'); }
  await A.wait(500); await A.narrate('Nada und Zlata stehen nebeneinander. Nicht mehr „nicht zu nah“. Und daneben Mama.');
  A.setFlag('k5.fun.done'); A.save(); await dayCheck(A); };
M.k5GraveUse=async function(A){ if (ph(A)==='k5_fun') return A.m('Ich stehe am Grab. Mehr gibt es nicht zu tun. Das ist viel.'); if (M.k5EpiGrave) return M.k5EpiGrave(A); return A.m('…'); };
M.k5BareTalk=async function(A,id){ if (ph(A)==='k5_epi' && M.k5EpiBareTalk) return M.k5EpiBareTalk(A,id); return A.npc(id).say(A.cycle('k5bt'+id,['…','Ne sada.'])); };
M.k5BareLook=async function(A,id){ var t={ nada:'Nada, ganz in Schwarz, die Hände ineinander.',zlata:'Zlata, im guten Mantel, Erde an den Knien.',jasna:'Mama. Sie stand ein Stück abseits, neben Ana. Jetzt nicht mehr.',ana:'Ana hält Niko an der Hand. Er zieht.',mia:'Mia, ernst, mit einer Blume, die sie nicht hergeben will.',niko:'Niko winkt.',
  hajra:'Hajra, mit einem Blech Pita unter einem Tuch. Für nachher.',kolar:'Frau Kolar, am Rand. Sie kommt zu allen, die sie gefunden hat.',vlado:'Vlado, die Mütze in den Händen.',dragica:'Dragica, auf Šehićs Arm.',sehic:'Herr Šehić, mit Krawatte. Er hat sie zweimal gebunden.',damir:'Damir, in Uniform.',
  fra:'Fra Ivo, Franziskaner von Sveti Ante in Bistrik. Braune Kutte, darüber das weiße Chorhemd, eine violette Stola. In der Hand das Weihwasser.' }[id];
  return A.m(t||'…'); };

// ================================================================ Die Nacht auf der Žuta tabija: Schlag 4 „Der Bruch“
M.k5TabijaArrive=async function(A,from){ return; };
M.k5TabijaUse=async function(A){ if (ph(A)==='k5_d2_n'){ if (!F(A,'k5.n2.done')) return M.k5Tabija(A); return A.m('Hinter dem Trebević wird es hell. Morgen ist heute.'); } return A.m('Die gelbe Bastei. Leute mit Kaffee, die sich über die Stadt beugen.'); };
M.k5TabijaBench=async function(A){
  if (ph(A)==='k5_d2_n' && F(A,'k5.n2.done') && !F(A,'k5.sat.started')){
    await A.narrate('Mit dem Samstag beginnt der letzte Teil der Geschichte. Danach führt kein Weg zurück in die Tage davor. Das Spiel legt einen eigenen Spielstand an: „Vor dem Samstag“.');
    if (M.E.saveSpecial) M.E.saveSpecial('sat');
    return M.k5BeginSaturday(A); }
  return A.m('Ich setze mich. Die Bank ist kalt. Die Stadt ist warm, von hier oben.'); };
M.k5Tabija=async function(A){ var G=A.G, c=C();
  if (F(A,'k5.n2.done')) return;
  if (!G.malaOn){ G.malaOn=true; A.malaJoin({fadeIn:false}); }
  var mp=M.k5StandOf('vratnik5','tabija'); A.placeG(mp[0]+18,mp[1]-2,'L');
  await A.narrate('Die Žuta tabija. Unter uns die Stadt, Lichter bis Ilidža. Mala steht auf der Mauer, die Arme verschränkt. Ich komme spät.');
  if (inv(A,'seite_1993')) await A.narrate('Ich habe die Seite in der Hand. Ich habe sie den ganzen Abend nicht losgelassen.'); else await A.narrate('Ich habe die Hände in den Taschen. Die Seite liegt bei ihr, unter der Erde.');
  await A.wait(800); await A.m('Achtzehn Jahre.'); await A.wait(600); await A.g('Ja.');
  await A.wait(600); await A.m('Du warst bei mir, weil er es dir gesagt hat.');
  await A.wait(900); await A.g('Am Anfang.'); await A.wait(400); await A.g('Ich war leer. Ich wusste nicht, warum ich bei dir bin. Ich wusste nur, dass ich nicht weg darf.');
  // Kanon 11/2026: warum jetzt, nach achtzehn Jahren (Kolar in Kapitel 4: „am elften November … kein Treffer“; Kapitel 1: das Klopfen in der Heizung)
  await A.wait(800); await A.m('Und warum jetzt? Achtzehn Jahre warst du leer. Und dann, im November …');
  await A.wait(900); await A.g('Im November haben sie ihn mit meiner Mutter verglichen. Ihr Blut neben seinen Knochen. Nicht verwandt.');
  await A.wait(700); await A.g('Mama hat mich achtzehn Jahre gesucht. Überall, wo ich nicht war.');
  await A.wait(700); await A.g('Im November hat zum ersten Mal jemand an der Stelle gefragt, an der ich hätte liegen sollen. Wem gehören die Flaschen?');
  await A.wait(600); await A.g('Davon bin ich aufgewacht.');
  await A.wait(700); await A.g('Zwei Tage später hat dir der Kopf wehgetan. Das war ich. Ich habe geklopft. Zweimal kurz, einmal lang.');
  await A.wait(800); await A.m('Die Heizung.'); await A.wait(500); await A.g('Die Heizung.'); A.note('f5_wach');
  var R=[ 'Seit Split weiß ich, dass ich bei dir sein will. Seit Mostar weiß ich, dass ich gehen könnte, und bleibe. Das war nicht er. Das war ich.',
          'Den Faden haben wir gemacht. Den hat er nicht gemacht. Er hat nur einen Satz gesagt.',
          'Ich habe es erst heute gewusst. Und heute hätte ich lieber nicht.' ];
  var a=await A.choose([{t:'Dann war das alles seins. Nicht unseres.',id:'a'},{t:'Warum hast du es mir nicht gesagt, als du es wusstest?',id:'b'},{t:'Hast du mich je gewollt? Oder nur ihm gehorcht?',id:'c'}],{title:'Achtzehn Jahre'});
  A.setFlag('k5.n2.ask',a); var ord=a==='a'?[1,0,2]:(a==='b'?[2,1,0]:[0,1,2]);
  for (var i=0;i<3;i++){ await A.wait(700); await A.g(R[ord[i]]); }
  A.note('f5_faden');
  await A.wait(900); await A.m('Er ist an deiner Stelle gestorben.'); await A.wait(700); await A.g('Und ich an seiner Sorge.');
  // Kanon 11/2026: warum Marko gerade sie vergessen hat
  await A.wait(1000); await A.m('Warum habe ich dich vergessen? Den Tag. Und dich ganz.');
  await A.wait(900); await A.g('Ich habe dir die Augen zugehalten. Ich wusste, wer da vorn lag. Und ich habe es dir nicht gesagt.');
  await A.wait(700); await A.g('Ich war die, die es dir hätte sagen müssen. So eine vergisst man zuerst.');
  await A.wait(800); await A.m('Die Hand habe ich behalten.'); await A.wait(500); await A.g('Die Hand war nicht schuld.');
  await A.wait(1600); await A.narrate('Unten bellt ein Hund, dann ein zweiter, weiter weg.');
  await A.g('Bist du wütend?');
  var w=await A.choose([{t:'Ja.',id:'a'},{t:'Nicht auf dich.',id:'b'},{t:'(Schweigen.)',id:'c',silent:true}],{title:'Bist du wütend?'});
  A.setFlag('k5.n2.answer',w);
  if (w==='a'){ await A.wait(400); await A.g('Gut. Dann sagst du es wenigstens.'); }
  else if (w==='b'){ await A.g('Auf wen dann?'); await A.wait(600); await A.m('Auf einen Mann, der „für Dragica“ gesagt hat.'); await A.wait(500); await A.g('Er hat gelogen, damit du gehst. Du lügst auch schlecht. Das hast du von ihm.'); }
  else { await A.wait(1200); await A.narrate('Mala steigt von der Mauer und setzt sich neben mich auf die Bank. Sie sagt auch nichts. Eine lange Zeit.'); }
  await A.wait(800);
  if (c.consent==='a') await A.g('Am Grab in Skela hast du „Ja“ gesagt. Einfach so. Heute war nichts einfach. Das ist besser.');
  else if (c.consent==='b') await A.g('„Wenn es zu schwer wird, sagen wir es.“ Heute war es zu schwer. Wir haben es gesagt.');
  else { var c2=c.consent2||'c'; await A.g(c2==='a'?'In München hast du gesagt: den richtigen Satz. Heute war keiner richtig. Alle waren wahr.':(c2==='b'?'In München hast du gesagt, diesmal weißt du, wozu. Jetzt weiß ich es auch.':'In München hast du gesagt: Ich weiß es nicht. Heute wissen wir beide zu viel.')); }
  await A.wait(800); await A.narrate('Sie macht die Dose auf. Zwei Fahrscheine, nebeneinander.');
  await A.g('Nimm sie.');
  for (var k=0;k<3;k++){ var t=await A.choose([{t:'(Die Dose nehmen.)',id:'take',silent:true},{t:'Bist du sicher?',id:'sure'}],{title:'Die Dose'}); if (t==='take') break; await A.g('Nein. Nimm sie trotzdem.'); }
  A.give('dose_lana'); A.sfx('pickup');
  await A.narrate('Sie liegt in meiner Hand. Blech, kalt, mit einer Delle im Deckel. Achtzehn Jahre hat sie sie gehalten, und jetzt hat sie Gewicht.');
  await A.narrate('Zwei Fahrscheine der Linie 3. Auf der Rückseite, Bleistift: „Za prvu trojku poslije rata. 12. 11. 93.“');
  await A.wait(500); await A.g('Einer für mich. Einer für dich.');
  await A.wait(700); await A.g('Ich habe dir noch etwas versprochen, an dem Tag. Nicht er. Ich.'); await A.wait(500); await A.g('Ich weiß nicht mehr, was.');
  if (c.promise==='b') await A.g('Du hast gesagt, manchmal muss es schnell gehen. Diesmal nicht. Morgen reicht.');
  else if (c.promise==='c') await A.g('Du hast gefragt, was ist, wenn ich falsch entscheide. Dann ist es meins. Das Falsche auch.');
  else await A.g('Du hast versprochen, mich zu fragen. Heute frage ich mich selbst. Das gilt auch.');
  await A.wait(600); await A.g('Morgen will ich es halten. Danach gehe ich.');
  await A.wait(500); await A.g('Nicht, weil ich fertig mit ihm bin. Weil ich fertig mit dir sein will. Richtig.');
  await A.wait(800); A.setFlag('k5.n2.dawn'); A.rebuild(); A.music('k2_sjecanje'); await A.narrate('Hinter dem Trebević wird es grau. Dann hell.');
  await A.m('Sretan rođendan.'); await A.g('Sechsunddreißig.'); await A.m('Siebzehn.'); await A.g('Beides.');
  A.setFlag('k5.n2.done'); A.save();
  await A.wait(500); await A.g('Frühstück bei Hajra. Und um zehn nach elf an Mamas Tür. Ich kann nicht klopfen. Du kannst.'); await A.m('Um zehn nach elf.'); };
})(M);

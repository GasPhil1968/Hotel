/* ===== 97_k2_mala.js — Kapitel 2: Marko und Mala. Gespräche, Splitter, die Dose mit den zwei Fahrscheinen, der Karton aus Split, die Busnacht =====
   Kanon 11/2026 (design/KANON_MALA.md, design/K2_UMBAU.md): Mala und Marko sind sich fremd. Kapitel 2 verrät keinen Namen, keine Familie,
   kein Haus. Es erzählt: Sie war während der Belagerung hier, sie hat zwei Fahrscheine für die erste Drei nach dem Krieg, und sie ist im
   November 1993 gegen ihren Willen mit einem Bus weggefahren, weil sie jemandem etwas versprochen hatte. Das ist ihre Schuld, nicht seine. */
(function(M){
'use strict';
var P=M.P;
function F(A,k){ return A.flag(k); } function N(A,id){ return A.hasNote(id); }
// ---------------------------------------------------------------- Malas Leine in Kapitel 2: zu Marko, am Ende nach Südwesten
M.malaLeashVec=function(G,ma,mk){ if (M.chapterOf(G)!==2) return null; if (G.flags['k2.f2.ride']) return [-72,-26]; if (mk && G.pos.marko.room===G.pos.mala.room) return {to:[mk.x,mk.y-26]}; return [0,-70]; };
// ---------------------------------------------------------------- Splitter: „versprochen“ (nach dem Schluss „Ein Versprechen“)
M.k2FragPromise=async function(A){ if (!N(A,'m2_promise') || N(A,'m2_f_promise') || !A.G.malaOn) return false;
  await A.g('Ein Versprechen.'); await A.wait(900); await A.g('Ich habe zwei Fahrscheine gekauft, für eine Fahrt, die es nicht gab.');
  await A.memory({title:'Splitter',tint:'ghost',draw:M.mem&&M.mem.k2_twotickets,lines:['Zwei Fahrscheine in einer kalten Hand. Ein Stern in jedem.','Jemand sagt: „Versprochen?“ Ich sage: „Versprochen.“','Dann ist es dunkel, und ein Motor läuft.']});
  A.note('m2_f_promise'); await A.g('Ich habe es jemandem versprochen. Ich weiß nicht mehr, wem.'); await A.wait(800); await A.g('Ich weiß nur, dass ich es nicht gehalten habe.'); await A.wait(600); await A.m('Woher weißt du das?'); await A.g('Weil es wehtut. Gehaltene Versprechen tun nicht weh.'); A.save(); return true; };
// ---------------------------------------------------------------- Mala ansehen
M.k2LookAtMala=async function(A){ var p=A.G.phase;
  if (p==='k2_fin_n') return A.m('Mala. Schnee fällt durch sie hindurch und schmilzt nicht. Sie hält ihre Dose mit beiden Händen, als könnte die Drei sie ihr wegnehmen.');
  if (N(A,'f2_busnight')) return A.m(A.cycle('mLB',['Mala. Sie sieht aus wie eine, die etwas zurückgelassen hat und jetzt weiß, was.','Die Jeansjacke, der graue Schal, die Dose. Sie sitzt jetzt öfter so, als säße sie hinten in einem Bus.']));
  return A.m(A.cycle('mL2',['Mala. In Sarajevo ist sie unruhiger als in Split. Sie sieht sich um wie jemand, der etwas wiedererkennt und es nicht zugeben will.','Die Jeansjacke, der graue Schal, die Hand um die Dose. Im Nebel sieht man kaum, wo sie aufhört.','Sie sieht jeder Straßenbahn nach, bis sie um die Ecke ist.'])); };
M.k2MalaLooksAtMarko=async function(A){ if (N(A,'f2_busnight')) return A.g('Er hat zugehört. Er hat nichts besser gewusst. Das hat noch keiner gemacht.'); return A.g(A.cycle('gLM',['Er sieht aus wie einer, der nach Hause kommt und nicht weiß, ob er klingeln soll.','Er ist müde. Aber anders müde als in Split.','Er spricht hier anders. Weicher. Er merkt es nicht.'])); };
M.k2MalaToMarko=async function(A){ if (N(A,'f2_busnight')) return A.g('Ich bin hier. Ich bleibe sitzen.'); return A.g(A.cycle('gTM',['Ich bin da. Ich bin immer da, auch wenn du nicht hinsiehst.','Du denkst zu laut. Ich höre es.','Geh. Ich komme nach.'])); };
// ---------------------------------------------------------------- Mit Mala reden
M.k2TalkToMala=async function(A){ var p=A.G.phase;
  if (await M.k2FragPromise(A)) return;
  await A.menuLoop(function(){ return [
    Object.assign(M.hintTalkOpt(A),{topic:'Hinweise'}),   // Hinweise in vier Stufen (15_hints.js)
    // Prolog
    {t:'Warum bist du aus dem Bus gestiegen?',topic:'Ankunft',once:'mg1',if:p==='k2_pro'||p==='k2_pro_n',go:async function(A){ await A.g('Ich bin nicht ausgestiegen. Ich war plötzlich draußen. Bei den Hochhäusern. Und dann bin ich gelaufen, die ganze Strecke, an den Gleisen entlang.'); await A.m('Den ganzen Weg?'); await A.g('Für mich ist es nicht weit. Für mich ist nichts weit, außer dir.'); }},
    {t:'Kennst du Sarajevo?',topic:'Sarajevo',once:'mg2',if:p==='k2_pro'||p==='k2_pro_n'||p==='k2_s1',go:async function(A){ await A.g('Ich kenne die Gerüche. Kohle, Kaffee, Ćevapi, nasse Mäntel. Ich kenne, wie die Straßenbahn in der Kurve quietscht.'); await A.g('Die Straßen kenne ich nicht. Als hätte jemand den Stadtplan aus meinem Kopf geschnitten und nur die Gerüche übrig gelassen.'); }},
    {t:'Was ist in deiner Dose, mit dem Stern?',topic:'Die Dose',once:'mg2b',if:N(A,'m2_f_star')&&!N(A,'m2_alija'),go:async function(A){ await A.g('Etwas aus Papier. Mit einem Loch, das wie ein Stern aussieht.'); await A.wait(700); await A.g('Ich mache sie nicht auf. Wenn ich sie aufmache und nicht weiß, was es ist, ist es weg.'); await A.m('Weg?'); await A.g('So fühlt es sich an.'); }},
    // Fall 1
    {t:'Was denkst du über Tomaž?',topic:'Tomaž',once:'mg3',if:N(A,'s1_tomaz')&&!F(A,'k2.s1.done'),go:async function(A){ await A.g('Er wartet seit neununddreißig Jahren auf sieben Uhr. Ich weiß nicht, ob das traurig ist oder schön.'); await A.m('Beides.'); await A.g('Ja. Beides ist das Schlimmste.'); }},
    {t:'Wie kann man sich so verpassen? Elf Minuten.',topic:'Tomaž',once:'mg4',if:N(A,'s1_missed'),go:async function(A){ await A.g('Man sagt dieselbe Zahl und meint verschiedene Zeiten. Das passiert dauernd.'); await A.wait(600); await A.g('Ich glaube, mir ist auch etwas passiert. Nicht mit einer Uhr. Mit einer Abfahrt.'); await A.m('Mit welcher?'); await A.g('Wenn ich das wüsste.'); }},
    {t:'Du hast unter der Kula von Mitternacht gesprochen.',topic:'Malas Splitter',once:'mg5',if:N(A,'m2_f_midnight')&&!N(A,'f2_busnight'),go:async function(A){ await A.g('Eine Abfahrt um Mitternacht. Ich habe die Minuten gezählt. Rückwärts.'); await A.wait(700); await A.g('Als könnte ich sie damit aufhalten.'); await A.m('Und?'); await A.g('Man kann nichts aufhalten, indem man rückwärts zählt. Man kommt nur schneller bei null an.'); }},
    // Malas Dose
    {t:'Darf ich sehen, was in deiner Dose ist?',topic:'Die Dose',if:N(A,'m2_alija')&&!N(A,'m2_ticket'),go:async function(A){ await A.animG('tinF'); await A.g('…'); await A.wait(900); await A.g('Alija hat gesagt, ich habe zwei gekauft.'); await A.wait(700);
        await A.narrate('Sie öffnet die Dose einen Spalt. Sie hält einen Fahrschein hoch, nur einen, und legt die Hand über das, was darunter liegt.'); await A.g('Linie drei. Mit seinem Stern. Und hinten steht etwas.'); await A.m('„Za prvu trojku poslije rata. 12.11.93.“ Für die erste Drei nach dem Krieg.');
        await A.g('Meine Schrift. Ich weiß, dass es meine Schrift ist. Ich weiß nicht, wann ich das geschrieben habe.'); await A.wait(700); await A.m('Und darunter?'); await A.g('Noch einer.'); await A.wait(800); await A.g('Der ist nicht meiner.'); A.note('m2_ticket'); await A.idleG(null); }},
    {t:'Und der zweite Fahrschein?',topic:'Die Dose',once:'mg6',if:N(A,'m2_ticket')&&!N(A,'f2_tickets'),go:async function(A){ await A.g('Den zeige ich dir nicht. Noch nicht.'); await A.wait(800); await A.g('Er gehört jemandem. Ich weiß nicht mehr, wem. Wenn ich ihn ansehe und es nicht weiß, ist es schlimmer, als wenn er in der Dose liegt.'); }},
    {t:'Alija sagt, du bist von weit her gekommen.',topic:'Alija',once:'mg9',if:N(A,'m2_alija'),go:async function(A){ await A.g('Ich weiß nicht mehr, von wo. Es war weit und kalt, und ich bin über Straßen gelaufen, auf denen man nicht laufen sollte.'); await A.wait(600); await A.g('Ich wollte zwei. Nicht einen. Zwei.'); await A.m('Für dich und für wen?'); await A.g('Das ist die Frage, oder?'); }},
    // Fall 2
    {t:'Was hat dich an der Brücke so erschreckt?',topic:'Malas Splitter',once:'mg7',if:N(A,'m2_f_snow'),go:async function(A){ await A.g('Nicht erschreckt. Erinnert. Ich habe ein schwarzes Blatt gefangen und aufgehoben. Ich weiß nicht mehr, wo es ist.'); await A.m('Ich habe auch eins aufgehoben. Glaube ich. In einem Karton.'); await A.g('Dann haben wir beide etwas aufgehoben, das noch warm war.'); }},
    {t:'Warum zuckst du bei den Glocken?',topic:'Die Glocken',once:'mg8',if:F(A,'k2.bellsHeard'),go:async function(A){ await A.g('Weil sie geläutet haben, als … ich weiß es nicht. Ich weiß nur, dass ich dann wegrennen will. Und ich kann nicht wegrennen, ich bin an dich gebunden.'); await A.m('Dann renn ich mit.'); await A.g('Das sagst du so.'); await A.wait(700); await A.g('Danke trotzdem.'); }},
    {t:'Was hast du versprochen?',topic:'Das Versprechen',once:'mg10',if:N(A,'m2_f_promise')&&!N(A,'f2_busnight'),go:async function(A){ await A.g('Ich weiß es nicht. Das ist das Schlimmste.'); await A.wait(700); await A.g('Ich weiß, dass ich es nicht gehalten habe, und ich weiß nicht, was es war. Als hätte man mir die Schuld gelassen und den Grund weggenommen.'); }},
    // Fall 3
    {t:'Zora sagt, die Toten hängen an ihren Versprechen.',topic:'Das Versprechen',once:'mg11',if:N(A,'m2_lore'),go:async function(A){ await A.m('Dann hängst du an deinem.'); await A.wait(700); await A.g('Und an dir.'); await A.m('Warum an mir?'); await A.wait(900); await A.g('Das weiß ich nicht. Vielleicht, weil du in Split der Erste warst, der mich gesehen hat.'); await A.g('Vielleicht ist das auch eine Art Versprechen. Eins, das keiner ausgesprochen hat.'); }},
    // Finale
    {t:'Was hast du gesehen, als Bekir von ihr erzählt hat?',topic:'Bekir',once:'mg14',if:N(A,'f2_girl')&&!N(A,'f2_busnight'),go:async function(A){ await A.g('Nichts. Eine letzte Reihe. Ein hinteres Fenster.'); await A.wait(700); await A.g('Wenn ich wüsste, wann der Bus angekommen ist, wüsste ich vielleicht, wer drin saß.'); }},
    {t:'Zeig mir jetzt beide Fahrscheine.',topic:'Die Dose',if:N(A,'f2_busnight')&&!N(A,'f2_tickets'),go:async function(A){ await M.k2TinOpen(A); }},
    {t:'Für wen ist der zweite Fahrschein?',topic:'Die Dose',once:'mg12',if:N(A,'f2_tickets'),go:async function(A){ await A.g('Für den, dem ich es versprochen habe.'); await A.wait(800); await A.g('Ich sehe ihn nicht. Ich weiß nur, dass er gewartet hat.'); await A.wait(700); await A.g('Vielleicht wartet er noch.'); await A.m('Dann finden wir ihn.'); await A.g('Du sagst das, als wäre es eine Adresse.'); }},
    {t:'Fahren wir. Mit der Drei.',topic:'Die Drei',if:p==='k2_fin'&&N(A,'f2_tickets')&&A.has('karta_m')&&!F(A,'k2.f2.night'),go:async function(A){ await M.k2FinNightOffer(A); return 'bye'; }},
    {t:'Wie geht es dir?',topic:'Mala',once:'mg13',if:N(A,'f2_busnight'),go:async function(A){ await A.g('Ich weiß jetzt, warum ich weggefahren bin. Und dass ich es nicht wollte.'); await A.wait(700); await A.g('Und ich weiß immer noch nicht, wo ich geblieben bin.'); await A.m('Das finden wir heraus.'); await A.g('Wir.'); await A.m('Ja. Wir.'); }},
    ...(M.k2MalaExtra?M.k2MalaExtra(A,p):[]),
    {t:'Komm.',bye:true,go:async function(A){ await A.g(A.cycle('gBye',['Ich komme.','Geh vor.','Ja.'])); }}
  ]; }); };
// ---------------------------------------------------------------- Die letzte Nacht anbieten (nach der Dose und Markos alter Karte)
M.k2FinNightReady=function(A){ return A.G.phase==='k2_fin' && A.hasNote('f2_tickets') && A.has('karta_m') && !A.flag('k2.f2.night'); };
M.k2FinNightOffer=async function(A){ if (A.flag('k2.f2.night')) return true; if (!M.k2FinNightReady(A)) return true;
  await A.g('Marko.'); await A.m('Ja?'); await A.wait(700); await A.g('Ich will einmal mit der Drei fahren. Die ganze Strecke. Mit dir.'); await A.m('Mit deinen Fahrscheinen?');
  await A.g('Nein. Die sind für die erste Drei nach dem Krieg. Die fahre ich mit dem, für den der zweite ist. Wenn ich ihn finde.'); await A.wait(700); await A.g('Heute fahre ich einfach so mit. Mich kontrolliert keiner.');
  await A.m('Und ich zeige meine Karte von 1992.'); await A.g('Die gilt nicht mehr.'); await A.m('Heute schon.'); await A.wait(800);
  var c=await A.choose([{t:'Heute Nacht.',id:'now'},{t:'Noch nicht. Ich brauche noch etwas Zeit.',id:'later'}],{title:'Mala'});
  if (c==='later'){ await A.g('Gut. Ich warte. Ich kann gut warten. Sag es mir, wenn du so weit bist.'); return true; }
  await A.m('Heute Nacht. Die letzte Drei fährt um zwanzig vor zwölf ab Alipašino.'); await M.k2StartFinNight(A); return false; };
// ---------------------------------------------------------------- Gegenstände Mala zeigen
M.k2MalaTicket=async function(A){ if (!F(A,'k2.p2.back')) return A.g('Löcher.'); return A.g(A.cycle('gTk',['Löcher. Ich mag Löcher in Fahrscheinen. Sie beweisen, dass man gefahren ist.','Behalte ihn. Den wirft man nicht weg, den ersten in einer Stadt.'])); };
M.k2PhotoMala=async function(A){ await A.g('Das bist du? Mit zehn?'); await A.wait(600); await A.g('Du guckst schon so, als würdest du gleich etwas übersetzen.'); await A.wait(500); await A.g('Und die Drei. Und deine Großmutter hält etwas fest. Eine kleine Karte.'); if (!N(A,'f2_photo')){ A.note('f2_photo'); } };
M.k2AshMala=async function(A){ await A.g('Šantić. „Emina“.'); await A.wait(700); await A.g('„Sinoć, kad se vratih iz topla hamama …“'); await A.m('Ein Gedicht über ein Mädchen namens Emina.'); await A.g('Meins war ein anderes. Ich weiß nicht mehr, welches. Ich weiß nur, dass ich es aufgehoben habe, wie du.'); };
// ---------------------------------------------------------------- Der Karton aus Split: Markos eigene Sachen
M.k2OpenKarton=async function(A){ if (F(A,'k2.f2.opened')) return A.m('Der Karton ist offen. Darin nur noch Zeitungspapier von 1994.');
  if (!F(A,'k2.s3.done')){ await A.m('Ich halte das Paketband zwischen den Fingern. Noch nicht. Ich weiß noch nicht genug, um es auszuhalten.'); if (A.G.malaOn) await A.g('Du weißt mehr, als du denkst.'); return; }
  A.setFlag('k2.f2.opened'); await A.m('Siebzehn Jahre.'); await A.wait(800); A.sfx('tape'); await A.narrate('Das Paketband reißt mit einem Geräusch, das viel zu laut ist für siebzehn Jahre Stille. Darunter das alte Klebeband, gelb und spröde. Es gibt sofort nach, als hätte es nur auf jemanden gewartet.');
  await A.wait(700); A.take('karton'); A.give('photo_full'); A.give('sweater'); A.give('ashpage'); A.give('drawing'); A.sfx('paper');
  await A.m('Obenauf ein Zettel von Sanja: „Ich habe nicht hineingesehen. Das Foto lag im Regal, wie du gesagt hast. Pass auf dich auf.“'); await A.wait(600);
  await A.m('Darunter mein Foto, endlich richtig herum. Ein gestreifter Pullover, zwei Nummern zu groß. Eine Kinderzeichnung. Ein verkohltes Blatt.'); await A.wait(700); if (!A.flag('k2.mem.ash')){ await M.k2MemAsh(A,'karton'); await A.wait(700); }
  await A.m('Das Foto. Großmutter, ich mit zehn, hinter uns die Drei.'); await A.wait(700); await A.m('Großmutter hält etwas in der Hand. Meine Schülerkarte. Sie hat sie immer getragen, „damit du sie nicht verlierst“.'); A.note('f2_photo');
  await A.wait(600); await A.m('Wo ist die Karte geblieben? Ich habe sie nie wieder gesehen.'); A.save();
  if (A.G.malaOn){ await A.wait(800); await A.g('Zeig mal.'); await A.wait(500); await A.g('Der Pullover ist dir zwei Nummern zu groß.'); await A.m('Damit er mitwächst, hat Großmutter gesagt.'); await A.g('Und? Ist er?'); await A.m('Nein.'); } };
// ---------------------------------------------------------------- Markos eigene Erinnerungen: der Keller, das schwarze Blatt
// mode: 'bench' (Tisch mit dem M), 'register' (Klassenbuch, Pflichtmoment); beim Klassenbuch kommt sie spätestens
M.k2MemCellar=async function(A,mode){ if (A.flag('k2.mem.cellar')) return mode===true?null:A.m('Das M im Tisch. Ich weiß jetzt, wer es geritzt hat.'); A.setFlag('k2.mem.cellar');
  if (mode!=='register'){ await A.m('Ich setze mich hinten hin. An den Tisch mit dem M. Mit dem Rücken an die Wand.'); await A.wait(900); }
  await A.memory({title:'Erinnerung – der Keller',tint:'memory',draw:M.mem&&M.mem.k2_cellar,lines:['Der Keller, Kerzenlicht, zwanzig Kinder. Vorn Zora mit Kreide. Hinten ich, achte Klasse, mit dem Rücken an der Wand.','Zora malt den Kleinen eine Straßenbahn an die Tafel, damit sie an etwas denken, das fährt. Ich male sie ab.','„Vuković. Die Räder sind rund.“ Ich mache sie eckig. Aus Trotz.']});
  await A.wait(700); await A.m(mode==='register'?'Ich habe hinten gesessen. In den Tisch habe ich ein M geritzt, mit einem Zirkel.':'Das M habe ich mit einem Zirkel in den Tisch geritzt. Ich war hier. In dieser Schule.');
  if (A.G.malaOn){ await A.wait(800); await A.g('Eckige Räder.'); await A.m('Aus Trotz.'); await A.g('Damit kommt keine Bahn weit.'); await A.m('Sie musste ja nicht weit. Nur bis zur Tafel.'); } };
M.k2MemAsh=async function(A,mode){ if (A.flag('k2.mem.ash')) return; A.setFlag('k2.mem.ash');
  if (mode!=='karton'){ await A.narrate('Unten am Fluss, ein dunkler Block zwischen den Lichtern: die Vijećnica. Heute Abend war dort ein Mann, der vierzig Jahre auf eine Zeile gewartet hat.'); await A.wait(900); }
  await A.memory({title:'Erinnerung – das schwarze Blatt',tint:'memory',draw:M.mem&&M.mem.k2_snow2,lines:['August zweiundneunzig. Es ist heiß, und es schneit. Ich stehe im siebten Stock an der Wohnungstür, weil Mama mich nicht auf die Loggia lässt.','Durch das Treppenhausfenster weht ein schwarzes Blatt herein, noch warm. Ich fange es. Ein Gedicht. Šantić, „Emina“.',mode==='karton'?'Ich mag keine Gedichte. Ich behalte das Blatt siebzehn Jahre in einem Karton.':'Ich mag keine Gedichte. Das Blatt habe ich behalten. Irgendwo.']});
  await A.wait(700); await A.m(mode==='karton'?'Dieses Blatt. Ich habe es selbst gefangen.':'Ich habe auch eins gefangen. Wie der Professor.');
  if (A.G.malaOn){ await A.wait(900); await A.g(N(A,'m2_f_snow')?'Ich auch. Ich habe auch eins aufgehoben.':'Schwarzer Schnee. Ich glaube, ich war auch draußen an dem Morgen.'); } };
// ---------------------------------------------------------------- Die Busnacht: Malas Erinnerung, von Bekirs Zeugnis geweckt (rooms/stanica.js)
M.k2MemBusNight=async function(A){ if (A.hasNote('f2_busnight')) return A.g('Die letzte Reihe. Ich bin sitzen geblieben.'); A.G.flags['mala.lock']=true; A.music('k2_otkrice');
  await A.g('Die letzte Reihe.'); await A.wait(900); await A.g('Ich setze mich hin. Nur kurz.'); await A.wait(800);
  await A.memory({title:'Erinnerung – die Nacht des Busses',tint:'memory',draw:M.mem&&M.mem.k2_busnight,lines:['Ende November, Mitternacht. Ein Bus mit Pappe in den Fenstern. Der Motor läuft schon, der Auspuff macht Nebel aus der Kälte.','Ich stehe an der Tür und steige nicht ein. „Ich kann nicht fahren. Ich habe jemandem etwas versprochen, der nicht mehr fragen kann.“','Hände an meinen Armen. Eine Stimme, die ich kenne und nicht sehe: „Versprechen halten die, die leben.“ Die Hände schieben mich die Stufen hinauf.','Letzte Reihe. Ich sehe durch das hintere Fenster, bis die Stadt aufhört. Der Fahrer macht die Tür zu und sagt nichts.']});
  await A.wait(1300); await A.g('…'); await A.wait(900); await A.g('Das war ich.'); await A.wait(1000); await A.g('Ich bin weggefahren. Ich hatte jemandem etwas versprochen, und ich bin weggefahren.');
  await A.wait(700); await A.m('Du warst siebzehn. Sie haben dich in den Bus gesetzt.'); await A.g('Ich hätte aussteigen können. An jeder Kontrolle. Es gab elf.'); await A.wait(1100); await A.g('Ich bin sitzen geblieben.'); A.note('f2_busnight');
  await A.wait(900); await A.m('…'); await A.wait(700); A.G.flags['mala.lock']=false; A.music('k2_istraga'); await M.k2TinOpen(A); A.save(); };
// Mala öffnet die Dose ganz: zwei Fahrscheine
M.k2TinOpen=async function(A){ if (A.hasNote('f2_tickets')) return A.g('Zwei. Einer ist meiner.'); await A.animG('tinF'); await A.g('Dann zeige ich dir jetzt beide.');
  await A.narrate('Sie öffnet die Dose ganz. Zwei Fahrscheine der Linie drei liegen darin, nebeneinander, beide mit einem Stern gelocht. Sonst nichts.'); await A.wait(700);
  await A.memory({title:'Die Dose',tint:'ghost',draw:M.mem&&M.mem.k2_twotickets,lines:['Zwei Fahrscheine, Linie 3. Ein Stern in jedem, von Alijas Zange.','Hinten, zweimal dieselbe Schrift: „Za prvu trojku poslije rata. 12.11.93.“','Für die erste Drei nach dem Krieg.']});
  await A.g('Einer ist meiner.'); await A.wait(800); await A.g('Der andere ist für ihn. Für den, dem ich es versprochen habe.'); await A.m('Wer ist er?'); await A.wait(1000); await A.g('Ich weiß es nicht.'); await A.wait(600); await A.g('Ich habe ihm einen Fahrschein gekauft und bin weggefahren.'); A.note('f2_tickets'); A.sfx('shimmer');
  await A.wait(800); if (A.has('karta_m')) await M.k2FinNightOffer(A); else { await A.g('Ich will einmal mit der Drei fahren. Die ganze Strecke, mit dir.'); await A.m('Heute Nacht fährt die letzte. Vorher will ich wissen, was Großmutter mit meiner Karte gemacht hat.'); if (!A.hasNote('f2_photo')) await A.g('Mit welcher Karte?'); else await A.g('Dann such sie. Ich komme mit.'); } };
// ---------------------------------------------------------------- Mala zu Markos Sachen
var ITEMS=M.ITEMS;
if (ITEMS.ashpage) ITEMS.ashpage.mala=function(A){ return M.k2AshMala(A); };
if (ITEMS.photo_full) ITEMS.photo_full.mala=function(A){ return M.k2PhotoMala(A); };
})(M);

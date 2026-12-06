/* ===== 97_k5_d.js — Kapitel 5 (Kanon 11/2026, design/K5_ENTHUELLUNG.md 3.2, 3.5, 3.8): Szenen in Bistrik, bei Nada.
   Donnerstag: Schlag 1 „Der Name“ (Frau Kolar an der Haustür, Mala auf der Treppe, die Mappe, „Lana.“ – „…Ja.“), Lanas Zimmer
   (Skizzenbuch mit der fehlenden Seite, die Mappe), Nadas Satz über das Klopfen um 11:10. Donnerstagabend: Zlata, Vlado, das Brett.
   Freitag: zwei Namen (Tafel und Brett), Vlado montiert; um eins allein bei Nada: die Seite aus dem Portemonnaie („Pazi na njega“).
   Freitagabend: das Totenmahl. Samstag: 11:10, Marko klopft (Mala gibt den Rhythmus vor), die Zeichnung im Atem, „Stigla si.“ ===== */
(function(M){
'use strict';
function F(A,k){ return !!A.flag(k); }
function ph(A){ return A.G.phase; }
function has(A,id){ return A.G.notes.indexOf(id)>=0; }
function inv(A,id){ return A.G.inv.indexOf(id)>=0; }
function gHere(A){ return A.G.malaOn && A.malaHere() && !A.isMala(); }
function gIn(A){ return A.G.malaOn && A.malaHere(); }
async function dayCheck(A){ if (M.k5DayCheck) await M.k5DayCheck(A); }
function mealCheck(A){ if (F(A,'k5.e.mealJ') && F(A,'k5.e.mealN') && !F(A,'k5.e.meal')) A.setFlag('k5.e.meal'); }
function apos(k,d){ var a=M.ART.stiegeb5&&M.ART.stiegeb5.actorPos; return (a&&a[k])||d; }
async function knockSfx(A,pat){ for (var i=0;i<pat.length;i++){ A.sfx('knock'); await A.wait(pat[i]==='l'?620:260); } await A.wait(200); }

// ================================================================ Treppenhaus
M.k5BStairsEnter=async function(A,from){ var p=ph(A), G=A.G; if (A.isMala()) return;
  if (p==='k5_d1' && !F(A,'k5.d1.name') && !F(A,'k5.d1.atDoor')){ A.setFlag('k5.d1.atDoor'); var K=A.npc('kolar');
    await A.narrate('Bistrik. Ein Altbau am Hang, gleich unter der Brauerei. Es riecht nach Malz. Frau Kolar hat an der Haustür gewartet und steigt mit mir die drei Stockwerke hinauf.');
    await K.say('Sie hat gefragt, wer die Unbekannte gefunden hat. Ihren Namen habe ich ihr gesagt.'); await A.wait(400); await K.say('Ihren sage ich Ihnen nicht. Das macht sie selbst.');
    if (G.malaOn){ var ms=apos('malaStairs',[268,112,'L']); A.placeG(ms[0],ms[1],ms[2]); await A.wait(500); await A.narrate('Mala bleibt auf der Treppe stehen, zwei Stufen unter dem Absatz.');
      await A.g('Geh vor. Ich will nicht zuerst sehen, wie sie aussieht.'); await A.m('Du hast acht Wochen gesucht.'); await A.g('Ja. Und jetzt will ich es nicht.'); }
    await K.say('Klopfen Sie. Die Klingel geht hier seit dem Krieg nicht.'); A.save(); return; }
  if (p==='k5_d2' && from==='stanb5' && F(A,'k5.d2.page') && !F(A,'k5.d2.pageShown') && G.malaOn){ A.setFlag('k5.d2.pageShown');
    await A.narrate('Mala sitzt auf der Bank in der Nische. Sie steht auf, als ich herauskomme.'); await A.g('Und?');
    await A.narrate('Ich falte die Seite auf. Ein Junge von hinten. Zwei Kanister. Darunter, klein: „Pivara, 19. 4. 93. Mali. Pazi na njega.“');
    await A.wait(900); await A.g('Das habe ich gezeichnet. In der Nacht.'); await A.wait(500); await A.g('Pazi na njega. Ich habe seinen Satz daruntergeschrieben. Damit ich ihn nicht vergesse.');
    await A.wait(700); await A.g('Und dann habe ich alles vergessen. Nur den Satz nicht.'); A.save(); return; }
  if (p==='k5_sat' && !F(A,'k5.sat.knock') && !F(A,'k5.sat.atDoor')){ A.setFlag('k5.sat.atDoor');
    await A.narrate('Elf Uhr fünf. Nadas Tür. Das Messingschild, frisch poliert. Der Klingelknopf, der nicht geht.');
    if (G.malaOn){ await A.g('Ich kann nicht klopfen.'); await A.wait(400); await A.g('Du musst.'); }
    A.save(); return; } };
M.k5BStairsDown=async function(A){ var p=ph(A);
  if (p==='k5_d1' && F(A,'k5.d1.atDoor') && !F(A,'k5.d1.name')){ await A.m('Frau Kolar steht neben mir. Sie sieht mich an, nicht die Treppe.'); return false; }
  if (p==='k5_sat' && F(A,'k5.sat.atDoor') && !F(A,'k5.sat.knock')){ await A.m('Nein. Zehn nach elf. Hier.'); return false; }
  return true; };
M.k5BTalkKolar=async function(A){ var K=A.npc('kolar');
  await A.menuLoop(function(){ return [
    {t:'Wie ist sie?',topic:'Nada',once:'k5bk1',go:async function(A){ await K.say('Ruhig. Sie hat siebzehn Jahre denselben Brief geschrieben. Wer das kann, ist ruhig. Oder er tut so.'); }},
    {t:'Wie haben Sie sie gefunden?',topic:'Die Probe',once:'k5bk2',go:async function(A){ await K.say('Die Probe aus Skela. Im Abgleich mit allen, die suchen. Am Montag hat der Computer gepiept. Ich habe ihn dreimal piepen lassen, bevor ich angerufen habe.'); }},
    {t:'Ich klopfe.',bye:true,go:async function(A){ await K.say('Ja.'); }}
  ]; }); };
M.k5BTalkNadaDoor=async function(A){ return A.npc('nada').say('Uđite.'); };
M.k5BDoorSense=async function(A){ var p=ph(A);
  if (!F(A,'k5.d1.name')) return A.g('Dahinter riecht es nach Kaffee. Und nach Bügeleisen. Ich kenne beides. Ich weiß nicht, woher.');
  if (p==='k5_sat' && !F(A,'k5.sat.knock')) return A.g('Zweimal kurz, einmal lang. An jedem Geburtstag. Ich habe draußen gestanden und Mama hat drinnen gewartet, als wüsste sie es nicht.');
  return A.g('Meine Tür. Von außen kenne ich sie besser als von innen.'); };
// Nadas Tür: Durchgang, außer wenn eine Szene sie abfängt
M.k5BDoorExit=async function(A){ var p=ph(A), G=A.G;
  if (p==='k5_d1' && !F(A,'k5.d1.name')){ await nameScene(A); return false; }
  if (p==='k5_sat' && !F(A,'k5.sat.knock')){ await M.k5BKnock(A); return false; }
  if (p==='k5_n1' && F(A,'k5.n1.home')){ await A.m('Es ist spät. Nada schläft.'); return false; }
  if (p==='k5_d2' && has(A,'b5_tausch') && !F(A,'k5.d2.page') && G.malaOn && G.pos.mala.room!=='stiegeb5'){
    await A.g('Ich warte hier. Auf der Bank.'); await A.wait(300); await A.g('Geh allein. Was du sie fragen willst, kann ich nicht hören.');
    var np=[166,120,'L']; G.pos.mala={room:'stiegeb5',x:np[0],y:np[1],f:np[2]}; try{ await A.walkG(np[0],np[1]); }catch(e){} A.setFlag('k5.d2.pageIn'); return true; }
  if (p==='k5_d2' && has(A,'b5_tausch') && !F(A,'k5.d2.page')) A.setFlag('k5.d2.pageIn');
  if (A.first('k5bdIn'+p)) await A.narrate('Nadas Tür ist nicht abgeschlossen. Sie war es nie, sagt sie.');
  return true; };
M.k5BKnock=async function(A){ var p=ph(A);
  if (p==='k5_sat' && !F(A,'k5.sat.knock')) return satKnock(A);
  if (p==='k5_d1' && !F(A,'k5.d1.name')) return nameScene(A);
  return A.m(A.cycle('k5bkn',['Die Tür ist nicht zu. Nada hat gesagt, ich soll einfach kommen.','Ich klopfe trotzdem. Einmal, kurz. Von drinnen ruft Nada: „Otvoreno!“ Offen.'])); };

// ================================================================ Schlag 1: Der Name (Donnerstag)
async function nameScene(A){ var G=A.G, K=A.npc('kolar');
  if (F(A,'k5.d1.name')) return;
  A.sfx('knock'); await A.wait(300); A.sfx('knock'); await A.wait(300); A.sfx('knock'); await A.wait(900);
  A.set('openN',true); A.rebuild(); A.sfx('door');
  var np=apos('nada',[100,119,'R']); A.spawn({id:'nada',ch:'nada',x:np[0],y:np[1],f:'R',name:'Nada',speechY:46}); var N=A.npc('nada'); await A.wait(500);
  await A.narrate('Eine Frau um die sechzig, schwarzer Pullover, die Brille an einer Kette. Sie sieht Frau Kolar an. Dann mich. Lange.');
  await N.say('Vi ste je našli.'); await A.m('„Sie haben sie gefunden.“');
  await A.narrate('Sie gibt mir die Hand und lässt sie nicht los.');
  if (K.actor){ await K.say('Ich gehe. Das hier ist nicht meins. Morgen um neun, Herr Vuković.'); try{ await K.walk(20,128); }catch(e){} A.despawn('kolar'); }
  await N.say('Uđite.'); await A.m('„Kommen Sie herein.“');
  A.setFlag('k5.d1.in'); G.flags['met.nada']=true; A.despawn('nada');
  if (G.malaOn){ var ms=apos('malaStairs',[268,112,'L']); G.pos.mala={room:'stiegeb5',x:ms[0],y:ms[1],f:ms[2]}; }
  await A.goto('stanb5',{x:140,y:124,f:'L',noEnter:true}); A.music('k2_mala');
  var N2=A.npc('nada');
  await A.narrate('Eine Küche, ein Tisch mit Wachstuch. Durch das Fenster der Schornstein der Brauerei, so nah, dass man den Rauch zählen könnte.');
  await A.narrate('Auf dem Tisch eine graue Mappe. Durchschläge, ordentlich gestapelt. Nada legt die Hand darauf.');
  await N2.say('Sedamnaest godina pišem isto pismo.'); await A.m('„Siebzehn Jahre schreibe ich denselben Brief.“');
  var c=await A.choose([{t:'Welcher Name?',id:'a'},{t:'An wen?',id:'b'},{t:'(Warten.)',id:'c',silent:true}],{title:'Nadas Küche'});
  if (c==='b'){ await N2.say('Služba traženja. Suchdienst. Jeden Januar.'); await A.wait(400); await A.m('Und welcher Name?'); }
  else if (c==='c'){ await A.wait(1200); await A.m('…Welcher Name?'); }
  await A.wait(600); await A.narrate('Nada antwortet nicht. Sie nimmt den obersten Brief von der Mappe und legt ihn vor mich hin.');
  await A.doc(M.K5_DOCS.brief);
  await A.m('DELIĆ, LANA. Geboren am dritten März sechsundsiebzig. Zuletzt gesehen: Split, Dezember dreiundneunzig.');
  await A.wait(800); await A.narrate('Nada geht zum Fenster. Draußen steht der Schornstein, und der Rauch geht gerade nach oben.');
  await A.wait(900); await N2.say('Lana.');
  await A.wait(1400);
  if (G.malaOn){ G.pos.mala={room:'stanb5',x:58,y:121,f:'R'}; A.malaJoin({x:58,y:121,f:'R'}); await A.wait(900);
    await A.narrate('Mala steht in der Küchentür. Ich habe sie nicht kommen hören. Sie sieht Nada an. Lange.');
    await A.wait(1600); await A.g('…Ja.');
    await A.wait(1200); await A.g('Im Register in Split stand ein L. Du hast gesagt: Da stand ein L. Ich habe gesagt: Da stehen viele Buchstaben.');
    await A.wait(600); await A.m('Lana.'); await A.wait(500); await A.g('Sag weiter Mala.'); await A.wait(400); await A.g('Das andere ist ihrs.'); }
  A.note('f5_name'); A.setFlag('k5.d1.name'); A.save();
  await A.wait(800); await N2.say('Kod Nedžada sam naručila pločicu. Mesing. Za stub.'); await A.m('„Bei Nedžad habe ich eine Tafel bestellt. Messing. Für den Pfosten.“');
  await N2.say('Den Text habe ich offengelassen. Bis Freitag. Heute Abend kommt eine Frau aus Skela. Mit einem Brett. Kommen Sie auch.'); A.note('s5_tafel');
  await A.wait(400); await N2.say('Sutra u dva je ukop. Na Barama.'); await A.m('„Morgen um zwei ist das Begräbnis. Auf Bare.“');
  await A.wait(500); await N2.say('Gehen Sie in ihr Zimmer, wenn Sie wollen. Ich lüfte jeden Tag. Ich gehe nicht mit. Ich stehe jeden Morgen in der Tür, das reicht.');
  A.setFlag('k5.d1.lana'); A.set('lanaOpen',true); A.rebuild();
  if (G.malaOn){ await A.wait(400); await A.g('Mein Zimmer. Ich weiß nicht, wie es aussieht. Ich weiß nur, wie es riecht.'); }
  A.save(); await dayCheck(A); }

// ================================================================ Nadas Wohnung: Ankunft, Ausgang
M.k5BStanEnter=async function(A,from){ var p=ph(A), N=A.npc('nada'); if (A.isMala()) return;
  if (p==='k5_d1' && F(A,'k5.d1.name') && A.first('k5snD1')){ await N.say('Setzen Sie sich. Kaffee? Ich habe immer Kaffee.'); return; }
  if (p==='k5_d2' && F(A,'k5.d2.pageIn') && !F(A,'k5.d2.page') && A.first('k5snPg')){ await A.narrate('Nada sitzt allein am Tisch. Zlata und Vlado sind unten im Hof, beim Pfosten. Auf dem Tisch eine Tasse und ihr Portemonnaie.'); await N.say('Gospodine Vuković.'); return; }
  if (p==='k5_d2' && A.first('k5sn2')){ await A.narrate('Nada steht in der Küche. Zlata steht draußen auf dem Balkon, im Mantel, und raucht nicht, weil sie nie geraucht hat. Zwischen ihnen die Balkontür und achtzehn Jahre.');
    if (A.G.malaOn) await A.g('Ich sage nichts. Wenn ich etwas sage, sagst du es weiter. Dann ist es eine Nachricht.'); return; } };
M.k5BStanExit=async function(A){ var p=ph(A);
  if (p==='k5_n1'){ if (!F(A,'k5.n1.eve')) return true;
    var c=await A.choose([{t:'(Gute Nacht sagen und in die Pension gehen.)',id:'go',silent:true},{t:'(Noch bleiben.)',id:'stay',silent:true}],{title:'Es ist spät'});
    if (c!=='go') return false; await M.k5NightHome(A); return false; }
  if (p==='k5_d2_n'){ await A.m('Heute Abend bleibe ich, bis alle gehen.'); return false; }
  if (p==='k5_sat' && F(A,'k5.sat.knock') && !F(A,'k5.sat.drawn')){ await A.m('Nicht jetzt. Hier ist es.'); return false; }
  return true; };
M.k5NightHome=async function(A){ var N=A.npc('nada');
  await N.say('Laku noć.'); await A.wait(300); await N.say('I hvala.'); await A.m('„Gute Nacht. Und danke.“');
  if (A.G.malaOn){ await A.wait(300); await A.g('Ich komme mit. Sie schläft gleich. Ich würde nur danebensitzen und nichts sagen können.'); }
  await A.fade(8,700); await A.card({kicker:'',title:'Donnerstag · Nacht',sub:'Pension Hajra, Kovači',ms:3000});
  A.setFlag('k5.n1.home'); await M.k5Bring(A,'pansion5',{at:M.k5StandOf('pansion5','door')}); A.music('k2_noc'); A.save();
  await A.m('Mein Zimmer unter dem Dach. Mačak liegt quer auf dem Bett, als hätte er es gemietet.'); if (A.G.malaOn){ await A.g('Er hat mich vermisst.'); await A.m('Er vermisst jeden, der ihm Burek gibt.'); } };
M.k5BLanaDoor=async function(A){ if (A.S.lanaOpen) return A.m('Die Tür steht offen. Nada lüftet jeden Tag.'); return A.m('Ich frage Nada erst. Es ist Lanas Zimmer.'); };
M.k5BReadLetter=async function(A){ if (!F(A,'k5.d1.name')) return A.m('Nadas Briefe. Ich lese sie nicht ohne sie.'); await A.doc(M.K5_DOCS.brief); };
M.k5BKitchen=async function(A){ var p=ph(A); if (p==='k5_sat' && F(A,'k5.sat.knock')) return A.m('Nada kocht Kaffee. Sie hat mir den Rücken zugedreht. Sie lässt mich machen, was ich mache, ohne zu fragen, was.');
  return A.m(A.cycle('k5kit',['Nadas Džezva. Kleiner als meine. Älter.','Kaffee, Zucker, ein Glas mit Rahat Lokum, das keiner anrührt.'])); };
M.k5BView=async function(A){ if (A.first('k5bView')){ await A.g('Der Schornstein. Am neunzehnten April bin ich früh los. Es war noch dunkel. Der Schornstein hat nicht geraucht.'); await A.g('Ich wollte die Erste sein. Ich war fast die Erste.'); return; } return A.g('Der Schornstein. Er raucht wieder.'); };
// Lanas Zimmer: Mappe, Skizzenbuch
M.k5ReadMappe=async function(A){ if (!A.S.lanaOpen) return A.m('Die Tür zu Lanas Zimmer ist zu.');
  await A.doc({style:'faded',title:'Durchschläge · Služba traženja · 1995–2011',lines:['Tražim svoju kćer Lanu Delić, rođenu 3. 3. 1976. u Sarajevu …','– Ich suche meine Tochter Lana Delić, geboren am 3. 3. 1976 in Sarajevo …','Otišla iz Sarajeva autobusom u novembru 1993. Zadnja vijest: Split, decembar 1993.','– Im November 1993 mit einem Bus aus Sarajevo fort. Letzte Nachricht: Split, Dezember 1993.','Molim vas … – Ich bitte Sie …','(siebzehn Durchschläge, einer für jeden Januar; der letzte von 2011)']});
  if (!has(A,'s5_mappe')){ A.note('s5_mappe'); await A.m('Siebzehn Durchschläge. Jeder fängt gleich an. Mit ihrem Namen und ihrem Geburtstag.'); await A.wait(300);
    var N=A.npc('nada'); if (N.actor){ await N.say('Im Januar habe ich zum ersten Mal keinen geschrieben. Da hatte Frau Kolar schon angerufen. Wegen einer Probe.'); } } };
M.k5SenseMappe=async function(A){ if (has(A,'s5_nh_mappe')) return A.g('Mamas Januare. Siebzehn.');
  await A.memory({title:'Nachhall – Nadas Mappe',tint:'ghost',draw:M.mem&&M.mem.k2_desk,lines:['Januar. Mama sitzt an meinem Schreibtisch, die Mappe neben sich, ein neues Blatt, Durchschlagpapier.','Bevor sie schreibt, sagt sie den Namen laut. Jedes Jahr.','„Lana Delić. Da je nađu.“']});
  A.note('s5_nh_mappe'); await A.g('„Damit man sie findet.“ Sie hat meinen Namen laut gesagt, damit er nicht verloren geht. Jedes Jahr. Und ich war irgendwo anders und habe ihn vergessen.'); };
M.k5BSketch=async function(A){ if (!A.S.lanaOpen) return A.m('Lanas Zimmer ist zu.');
  await A.doc({style:'faded',title:'Skizzenbuch · 1993',lines:['Straßenbahnen. Immer die Drei. In jedem Fenster ein Gesicht, keine Räder.','Die Brücke über die Miljacka, im Nebel.','Der Schornstein der Brauerei, von unten. Darunter: „Opet ne radi.“ Geht wieder nicht.','Eine Schlange am Wasser. Kanister, Flaschen, ein Kinderwagen.','Dann ist hinten eine Seite herausgerissen. Der Rand ist noch da, ausgefranst.','Danach nichts mehr. Leere Seiten bis zum Ende.']});
  if (!has(A,'f5_page')){ A.note('f5_page'); await A.m('Eine Seite fehlt. Die letzte, auf der etwas war.'); var N=A.npc('nada'); if (N.actor){ await A.wait(300); await N.say('Die Seite? Die hat sie herausgerissen. Damals. Frag nicht, was darauf war. Ich habe nie gefragt.'); } } };
M.k5BSketchG=async function(A){ if (has(A,'s5_nh_sketch')||F(A,'k5.d1.sketchG')) return A.g('Die Nacht, in der ich gezeichnet habe. Mehr kommt nicht.');
  A.setFlag('k5.d1.sketchG');
  await A.memory({title:'Nachhall – das Skizzenbuch',tint:'ghost',draw:M.mem&&M.mem.k3_sketch1,lines:['Eine Nacht. Ich zeichne. Mama klopft an die Tür: „Spavaj.“ Schlaf.','Ich zeichne weiter. Meine Hände zittern, und ich zeichne trotzdem.','Am Morgen reiße ich eine Seite heraus. Ich weiß nicht mehr, was darauf war.']});
  await A.g('Ich habe die ganze Nacht gezeichnet. Wegen irgendwas. Das Irgendwas ist weg.'); };
M.k5SenseBoard=async function(A){ if (has(A,'s5_nh_brett')) return A.g('Zlatas Lampe. Batos Messer. Mein Name.');
  await A.memory({title:'Nachhall – das Brett',tint:'ghost',draw:M.mem&&M.mem.k3_hut,lines:['Januar 1994, Skela, Nacht. Im Schuppen. Bato schneidet mit dem Taschenmesser, Zlata hält die Lampe.','„Kako je rekla?“ – „Wie hat sie gesagt?“','„Mala. Piši kako je rekla. Mala. Da je nađu.“']});
  A.note('s5_nh_brett'); await A.g('„Schreib, wie sie gesagt hat. Damit man sie findet.“ Sie wusste nicht, wer ich bin. Ich auch nicht. Nur, wie ich gefunden werden wollte.'); };
M.k5GiveTinStan=async function(A,id){ return A.m('Die Dose ist Malas. Sie gibt sie, wem sie will.'); };
M.k5GivePage=async function(A,id){ if (id==='nada') return A.npc('nada').say('Behalten Sie sie. Sie hat sie für Sie gezeichnet. Das weiß ich jetzt.'); return A.m('Die Seite ist meine. Sie war es achtzehn Jahre, ohne dass ich es wusste.'); };

// ================================================================ Gespräche bei Nada (je nach Tag)
M.k5StanTalk=async function(A,id){ var p=ph(A);
  if (p==='k5_d2') return talkD2(A,id);
  if (p==='k5_d2_n') return M.k5StanTalkMeal(A,id);
  if (p==='k5_sat') return talkSat(A,id);
  if (id==='nada') return talkNadaD1(A);
  if (id==='zlata') return talkZlataEve(A);
  var P=A.npc(id);
  if (id==='vlado') return P.say(A.cycle('k5vl',['Brett trägt man nicht. Brett trägt man wie Kind. Mit beiden Händen.','Morgen ich mache Pfosten. Eiche. Hält länger als wir.']));
  return P.say('…'); };
M.k5StanLook=async function(A,id){ var t={ nada:'Nada, schwarzer Pullover, die Brille an einer Kette. Sie bewegt sich in ihrer Wohnung, als müsste sie für zwei gehen.',
  zlata:'Zlata, im guten schwarzen Mantel aus Skela, die Hände im Schoß. Neben ihr, an der Wand, das Brett in der Wolldecke.',vlado:'Vlado, im Anzug, der ihm zu eng ist. Er sitzt auf der Stuhlkante, wie auf einem Traktor.',
  jasna:'Mama, nah an der Tür, den Mantel über der Stuhllehne. Sie hält eine Tasse, aus der sie nicht trinkt.',ana:'Ana, meine Schwester, die Haare zusammengebunden, der Blick überall gleichzeitig, wie bei allen Müttern.',
  mia:'Mia, zehn, mit einem Buch, das sie nicht liest, weil hier alles spannender ist.',niko:'Niko, vier, auf dem Teppich. Er winkt dem Fensterbrett.',hajra:'Hajra, mit einem Blech Pita, das sie nicht abstellt, weil sie keinem den Platz wegnehmen will.' }[id];
  return A.m(t||'…'); };
M.k5StanLookG=async function(A,id){ var t={ nada:'Mama. Ich habe gedacht, ich weiß nicht mehr, wie sie aussieht. Ich wusste es nicht. Jetzt weiß ich es. Sie ist kleiner als in nichts, woran ich mich erinnere.',zlata:'Zlata. Sie hat mich achtzehn Jahre gegossen, wie den Quittenbaum.',vlado:'Vlado. Er sagt wenig. Er macht viel.',
  jasna:'Seine Mama. Sie weiß noch nicht, dass ich ihren Mann kenne. Ich auch nicht.',ana:'Ana. Seine Schwester.',mia:'Sie sieht mich nicht. Sie ist zu alt.',niko:'Niko sieht mich. Er winkt. Ich winke.',hajra:'Hajra. Sie riecht nach Pita.' }[id];
  return A.g(t||'…'); };
M.k5StanSenseG=async function(A,id){ if (ph(A)==='k5_d2_n' && M.k5MealSense) return M.k5MealSense(A,id);
  var t={ nada:'Sie hat siebzehn Jahre gewartet. Sie wartet immer noch. Auf eine Tür, die aufgeht.',zlata:'Sie hat Angst, dass man ihr das Brett wegnimmt. Wie man ihr mich weggenommen hat.',jasna:'Sie hat Angst. Vor einer Straßenbahn.' }[id];
  return A.g(t||'Da ist nichts, das sich an mich erinnert.'); };
async function talkNadaD1(A){ var N=A.npc('nada');
  await A.menuLoop(function(){ return [
    {t:'Am dritten März ist ihr Geburtstag …',topic:'Der Geburtstag',if:!has(A,'f5_klopf'),go:async function(A){ await N.say('Übermorgen. Sechsunddreißig.'); await A.wait(400);
      await N.say('Rodila se u jedanaest i deset. Na rođendan je uvijek kucala na moja vrata u jedanaest i deset. Dvaput kratko, jednom dugo.');
      await A.m('„Sie ist um zehn nach elf geboren. An ihrem Geburtstag hat sie immer um zehn nach elf an meine Tür geklopft. Zweimal kurz, einmal lang.“');
      if (A.G.malaOn){ await A.wait(600); await A.narrate('Mala sieht mich an. In München hat sie so geklopft. An Mamas Tür, an Weihnachten. Keiner wusste, warum.'); }
      await A.wait(300); await N.say('Ich habe jedes Mal gefragt: Ko je? Wer ist da? Sie hat gesagt: Niko. Keiner. Siebzehn Jahre lang.'); A.note('f5_klopf'); A.save(); }},
    {t:'Wie war sie?',topic:'Lana',once:'k5na3',go:async function(A){ await N.say('Sie hat gezeichnet. Immer. Auf Servietten, auf Fahrscheinen, auf meinen Einkaufszetteln.'); await N.say('Straßenbahnen. Immer die Drei. In jedem Fenster ein Gesicht. Räder hat sie nie gemalt. Räder sind langweilig, hat sie gesagt. Die Leute sind wichtig.');
      if (gHere(A)){ await A.wait(300); await A.g('Das habe ich gesagt. Das weiß ich wieder.'); } }},
    {t:'Die Tafel bei Nedžad …',topic:'Die Tafel',if:!has(A,'s5_frist'),once:'k5na1',go:async function(A){ await N.say('Messing. Zweiunddreißig mal zwölf. Nedžad graviert, was man ihm sagt. Ich habe ihm noch nichts gesagt.'); await N.say('Bis Freitag, zwölf Uhr, will er den Text. Er sitzt in der Kazandžiluk.'); if (!has(A,'s5_tafel')) A.note('s5_tafel'); }},
    {t:'Ihr Mann …',topic:'Nadas Mann',once:'k5na5',go:async function(A){ await N.say('Esad. Zweitausendfünf. Herz. Er hat ihr den Platz im Bus besorgt, dreiundneunzig. Er hat sich das nie verziehen.'); await N.say('Sie wollte nicht fahren. Sie hat gesagt, sie hat jemandem etwas versprochen. Ich habe gesagt: Versprechen halten die, die leben.'); await A.wait(500); await N.say('Das war das Dümmste, was ich je gesagt habe.');
      if (gHere(A)){ await A.wait(400); await A.g('…'); } }},
    {t:'Kommt Zlata?',topic:'Zlata',once:'k5na4',go:async function(A){ await N.say('Heute Abend. Mit Vlado. Sie bringt etwas mit. Ein Brett, hat sie am Telefon gesagt.'); await N.say('Ich weiß, was auf dem Brett steht. Nicht ihr Name.'); }},
    {t:'Bis später.',bye:true,go:async function(A){ await N.say(A.cycle('k5naB',['Gehen Sie. Kommen Sie wieder.','Ja. Später.'])); }}
  ]; }); }
async function talkZlataEve(A){ var Z=A.npc('zlata');
  await A.menuLoop(function(){ return [
    {t:'Das Brett …',topic:'Das Brett',once:'k5zl1',go:async function(A){ await Z.say('Bato hat es geschnitten. Mit dem Messer, das er immer hatte. In der Nacht, bevor wir sie unter den Baum gelegt haben.'); await Z.say('Kod mene se zvala Mala. Tako je htjela.'); await A.m('„Bei mir hieß sie Mala. So wollte sie es.“'); }},
    {t:'Wie war die Fahrt?',topic:'Die Fahrt',once:'k5zl2',go:async function(A){ await Z.say('Vlado fährt wie ein Traktor. Drei Stunden für hundertdreißig Kilometer. Das Brett lag auf meinen Knien.'); }},
    {t:'Später, Zlata.',bye:true,go:async function(A){ await Z.say('Polako, sine.'); }}
  ]; }); }

// ---------------------------------------------------------------- Donnerstagabend: Zlata, Vlado, das Brett
M.k5Evening=async function(A){ var N=A.npc('nada');
  if (F(A,'k5.n1.eve')) return;
  await A.narrate('Abends klingelt es nicht, weil die Klingel nicht geht. Es klopft. Nada wischt sich die Hände an der Schürze ab, zweimal, und macht auf.');
  A.spawn({id:'zlata',ch:'zlata',x:40,y:122,f:'R',name:'Zlata',speechY:46}); A.spawn({id:'vlado',ch:'vlado',x:30,y:124,f:'R',name:'Vlado',speechY:46});
  var Z=A.npc('zlata'), V=A.npc('vlado'); try{ await Z.walk(120,126); }catch(e){}
  await Z.say('Dobra večer, gospođo Delić.'); await N.say('Dobra večer.'); await A.m('„Guten Abend.“ Zweimal. Wie zwei Grenzposten.');
  await A.wait(300); await A.narrate('Vlado trägt etwas Langes in einer Wolldecke. Er lehnt es an die Wand neben der Tür, vorsichtig, wie man ein schlafendes Kind ablegt.');
  try{ await V.walk(206,124); }catch(e){}
  await Z.say('Das Brett. Aus Skela. Ich will, dass es bei ihr ist.'); await A.wait(300);
  await N.say('Na grobu moje kćerke piše kako se zove.'); await A.m('„Auf dem Grab meiner Tochter steht, wie sie heißt.“');
  await A.wait(300); await Z.say('Kod mene se zvala Mala. Tako je htjela.'); await A.m('„Bei mir hieß sie Mala. So wollte sie es.“');
  await A.wait(500); await A.narrate('Keine sagt mehr etwas. Nada schenkt Kaffee ein. Zlata bedankt sich. Beide sind sehr höflich, und keine geht einen Schritt.');
  A.setFlag('k5.n1.eve'); A.note('s5_brett'); A.rebuild();
  if (A.G.malaOn){ await A.wait(400); await A.g('Ich sage nichts.'); await A.g('Mama und Zlata. Beide haben recht. Ich entscheide nicht über meinen eigenen Pfosten.'); }
  await A.wait(600); A.sfx('beep'); await A.narrate('Mein Telefon summt. Ana: gelandet, drei Stunden Verspätung, die Kinder schlafen fast. Sie gehen direkt zu Hajra.');
  A.save();
  await A.m('Das Brett lehnt an der Wand. Nadas Tafel liegt bei Nedžad, leer. Zwei Namen für eine. Ich entscheide das nicht.'); };
M.k5EveLoad=async function(A){ if (!F(A,'k5.n1.eve') && A.room && A.room.id==='stanb5') await M.k5Evening(A); };

// ================================================================ Freitag bei Nada: zwei Namen (Konzept 7.1), die Seite (Schlag 2½)
async function talkD2(A,id){ if (F(A,'k5.d2.pageIn') && !F(A,'k5.d2.page') && id==='nada') return pageTalk(A); if (id==='nada') return nadaD2(A); if (id==='zlata') return zlataD2(A); if (id==='vlado') return vladoD2(A); return A.npc(id).say('…'); }
// Analyse K5-B02: Haben beide gehört, was die andere wollte, sagt Marko, was noch fehlt – ohne den Schluss vorwegzunehmen
async function twoNamesNext(A){ if (F(A,'k5.s.toNada') && F(A,'k5.s.toZlata') && !has(A,'s5_teile')){ await A.wait(500); await A.m('Beide wollen, dass man sie findet. Aber zwei Namen auf einem Pfosten? Was steht auf dem Brett schon – und was hat nur Nada?'); } }
async function proposal(A){ if (!has(A,'s5_teile')){ await A.m('Ich weiß noch nicht, wie es aussehen soll. Zwei Namen auf einem Pfosten. Aber wie, ohne dass eine verliert?'); return false; }
  var N=A.npc('nada'), Z=A.npc('zlata');
  await A.narrate('Ich hole Zlata vom Balkon herein. Beide stehen in der Küche, Nada am Herd, Zlata an der Tür.');
  await A.m('Das Brett hat den Tod. Den Fünfzehnten und den Namen, den sie am Ende selbst gesagt hat.'); await A.m('Die Tafel braucht nur, was nur Nada hat. Den Namen, mit dem sie gerufen wurde. Und die Geburt.');
  await A.wait(700); await N.say('Oben ihr Name. Wie ich sie gerufen habe.'); await A.wait(400); await Z.say('Unten das Brett. Wie Bato es geschnitten hat.');
  await A.wait(600); await A.narrate('Sie sehen sich an. Nicht zu nah. Dann nicken beide, gleichzeitig, als hätten sie es geübt.');
  A.setFlag('k5.s.agreed'); await N.say('Gehen Sie zu Nedžad. Bevor wir es uns anders überlegen.'); A.save(); return true; }
async function nadaD2(A){ var N=A.npc('nada');
  await A.menuLoop(function(){ return [
    {t:'Was soll auf der Tafel stehen?',topic:'Die Tafel',once:'k5n21',go:async function(A){ await N.say('Ihr Name. Wie sie heißt. Auf dem Grab meiner Tochter steht, wie sie heißt.'); }},
    {t:'Beide Namen. Oben und unten.',topic:'Die Tafel',once:'k5n22',if:!F(A,'k5.s.toNada'),go:async function(A){ await N.say('Damit auf ihrem Grab steht, wie eine Fremde sie genannt hat?'); await A.wait(300); await N.say('Zlata ist gut zu ihr gewesen. Achtzehn Jahre. Aber sie war meine. Siebzehn Jahre lebendig.'); }},
    {t:'„Mala“ ist der Name, den ich ihr gegeben habe.',topic:'Der Name Mala',once:'k5n23',if:!F(A,'k5.s.toNada'),go:async function(A){ await N.say('Ihr Name. Auf ihrem Grab. Von einem, den sie nicht kannte.'); if (A.G.malaOn){ await A.wait(300); await A.g('Das war ungeschickt.'); } }},
    {t:'In Skela hat sie selbst „Mala“ gesagt. Zlata hat geschrieben, was sie gehört hat. Damit man sie findet.',topic:'Der Name Mala',if:has(A,'s5_beide')&&!F(A,'k5.s.toNada'),go:async function(A){ A.setFlag('k5.s.toNada');
      await A.wait(500); await N.say('Selbst?'); await A.m('Zlata hat es erzählt. In Skela. Sie hat gefragt, und Lana hat „Mala“ gesagt.'); await A.wait(800);
      await N.say('Damit man sie findet.'); await A.wait(600); await N.say('Wie ich. Siebzehn Januare.'); A.save(); await twoNamesNext(A); }},
    {t:'Ein Vorschlag. Für Sie beide.',topic:'Zusammen',if:F(A,'k5.s.toNada')&&F(A,'k5.s.toZlata')&&!F(A,'k5.s.agreed')&&has(A,'s5_teile'),go:async function(A){ if (await proposal(A)) return 'bye'; }},
    {t:'Ich gehe zu Nedžad.',if:F(A,'k5.s.agreed')&&!F(A,'k5.s.engraved'),bye:true,go:async function(A){ await N.say('Gehen Sie. Bis zwölf.'); }},
    {t:'Bis später.',bye:true,go:async function(A){ await N.say('Ja.'); }}
  ]; }); }
async function zlataD2(A){ var Z=A.npc('zlata');
  await A.menuLoop(function(){ return [
    {t:'Warum „Mala“?',topic:'Der Name Mala',once:'k5z21',go:async function(A){ await Z.say('Bei mir hieß sie Mala. So wollte sie es. Ich habe sie gefragt, wie sie heißt, und sie hat „Mala“ gesagt. Die Kleine. Sie hatte Fieber.'); }},
    {t:'Beide Namen. Oben und unten.',topic:'Die Tafel',once:'k5z22',if:!F(A,'k5.s.toZlata'),go:async function(A){ await Z.say('Dann steht sie da wie eine Fremde mit zwei Namen.'); await A.wait(300); await Z.say('Nein. Das Brett ist, wie es ist. Bato hat geschnitten, was sie gesagt hat.'); }},
    {t:'Siebzehn Briefe. Jeder fängt mit ihrem Namen an. Damit man sie findet.',topic:'Nadas Briefe',if:has(A,'s5_beide')&&!F(A,'k5.s.toZlata'),go:async function(A){ A.setFlag('k5.s.toZlata');
      await A.wait(600); await Z.say('Siebzehn.'); await A.wait(600); await Z.say('Ich habe einmal schneiden lassen. Sie hat siebzehnmal geschrieben.'); await A.wait(400); await Z.say('Damit man sie findet. Wie ich.'); A.save(); await twoNamesNext(A); }},
    {t:'Ein Vorschlag. Für Sie beide.',topic:'Zusammen',if:F(A,'k5.s.toNada')&&F(A,'k5.s.toZlata')&&!F(A,'k5.s.agreed')&&has(A,'s5_teile'),go:async function(A){ if (await proposal(A)) return 'bye'; }},
    {t:'Bis später, Zlata.',bye:true,go:async function(A){ await Z.say('Polako, sine.'); }}
  ]; }); }
async function vladoD2(A){ var V=A.npc('vlado');
  if (!F(A,'k5.s.engraved')) return V.say('Pfosten ist fertig. Eiche. Fehlt Tafel.');
  if (F(A,'k5.s.mounted')) return V.say('Hält. Länger als wir.');
  await A.narrate('Ich wickle die Tafel aus dem Zeitungspapier. Vlado hat den Eichenpfosten in den Flur gestellt, das Brett schon darauf geschraubt.');
  await V.say('Drži.'); await A.m('„Halt fest.“'); await A.narrate('Ich halte die Tafel über das Brett. Vlado schraubt. Vier Schrauben, Messing in Eiche. Zweiunddreißig Zentimeter, genau.');
  await A.wait(500); await A.narrate('Oben: LANA DELIĆ · 3. 3. 1976. Darunter: MALA · 15.1.1994.');
  A.setFlag('k5.s.mounted'); await V.say('Gut.'); await A.wait(300);
  await A.narrate('Nada kommt aus der Küche. Zlata vom Balkon. Sie stehen vor dem Pfosten, nebeneinander.');
  if (A.G.malaOn){ await A.wait(400); await A.g('…'); }
  await A.wait(400); await A.narrate('Dann tragen Vlado und Zlata den Pfosten hinunter. Sie fahren voraus, nach Bare.');
  A.rebuild(); A.save(); await dayCheck(A); }
// Freitag, kurz nach eins: Marko allein bei Nada. Die Seite.
async function pageTalk(A){ var N=A.npc('nada');
  await A.menuLoop(function(){ return [
    {t:'Frau Delić. Ist Lana am neunzehnten April dreiundneunzig ohne Wasser nach Hause gekommen?',topic:'Der 19. April',go:async function(A){ await pageScene(A); return 'bye'; }},
    {t:'Wie geht es Ihnen?',topic:'Nada',once:'k5pg1',go:async function(A){ await N.say('In einer Stunde begrabe ich meine Tochter. Fragen Sie, was Sie fragen wollen. Dafür sind Sie allein gekommen.'); }},
    {t:'Die Seite in ihrem Skizzenbuch …',topic:'Die Seite',once:'k5pg2',if:has(A,'f5_page'),go:async function(A){ await N.say('Die fehlende? Ich habe gesagt: Fragen Sie nicht.'); await A.wait(500); await N.say('Fragen Sie etwas anderes. Etwas, das Sie wirklich wissen wollen.'); }},
    {t:'Später.',bye:true,go:async function(A){ await N.say('Um zwei.'); }}
  ]; }); }
async function pageScene(A){ var N=A.npc('nada'), G=A.G;
  await A.wait(600); await A.narrate('Nada sieht mich lange an. Sie nimmt die Brille ab und setzt sie wieder auf.');
  await N.say('…Bez vode. Bez boca.'); await A.m('„Ohne Wasser. Ohne Flaschen.“');
  await N.say('Pitala sam gdje su boce. Rekla je: dala sam ih. Cijelu noć je crtala.'); await A.m('„Ich habe gefragt, wo die Flaschen sind. Sie hat gesagt: verschenkt. Die ganze Nacht hat sie gezeichnet.“');
  await A.wait(800); await A.narrate('Nada öffnet ihr Portemonnaie. Hinter den Geldscheinen, zweimal gefaltet, ein Blatt. Der Rand ist ausgefranst.');
  await A.memory({title:'Die Seite',tint:'memory',draw:M.mem&&M.mem.k5_seite,lines:['Ein Junge von hinten, in einer Schlange. Zwei Kanister. Auf einem steht etwas in Rot.','Darunter, klein, in Bleistift: „Pivara, 19. 4. 93. Mali. Pazi na njega.“']});
  await N.say('Nikad nisam znala ko je to.'); await A.m('„Ich wusste nie, wer das ist.“');
  await A.wait(900); await A.m('Das bin ich.');
  await A.wait(1200); await A.narrate('Nada setzt sich. Ich erzähle ihr die Brauerei. Den Mann in der blauen Jacke, die Flaschen, „Sad jeste“. Sie hört bis zum Ende zu und sagt nichts.');
  await A.wait(900); await N.say('Znači, vaš otac je …'); await A.m('„Dann hat Ihr Vater …“'); await A.wait(1200); await A.narrate('Sie spricht den Satz nicht zu Ende.');
  await A.wait(700); await N.say('I ona je onda išla nazad. U januaru. Zbog vas.'); await A.m('„Und dann ist sie zurückgefahren. Im Januar. Wegen Ihnen.“');
  // Kanon 11/2026: der Auslöser des Aufbruchs aus Split
  await A.wait(800); await N.say('Ja sam trebala doći za njom. Sljedećim autobusom. Trinaestog januara su ga otkazali.'); await A.m('„Ich sollte ihr nachkommen. Mit dem nächsten Bus. Am dreizehnten Januar haben sie ihn abgesagt.“');
  await A.wait(700); await N.say('Nije imala više na koga čekati. Samo na vas.'); await A.m('„Sie hatte niemanden mehr, auf den sie warten konnte. Nur noch Sie.“');
  await A.wait(700); await A.m('Ja.'); await A.wait(900); await A.narrate('Mehr kann ich nicht sagen.');
  var c=await A.choose([{t:'(Die Seite nehmen.)',id:'take',silent:true},{t:'Sie gehört Ihnen.',id:'give'}],{title:'Nada hält mir die Seite hin'});
  if (c==='give'){ await N.say('Ne. Uzmite je. Ona ju je za vas crtala.'); await A.m('„Nein. Nehmen Sie sie. Sie hat sie für Sie gezeichnet.“'); }
  else await A.narrate('Ich nehme die Seite. Sie ist warm vom Portemonnaie.');
  A.give('seite_1993'); A.note('f5_seite'); A.setFlag('k5.d2.page'); A.setFlag('k5.d2.pageChoice',c);
  await A.wait(500); await N.say('Um zwei. Gehen Sie. Ich ziehe mich um.'); A.rebuild(); A.save(); await dayCheck(A); }

// ================================================================ Das Totenmahl (Freitagabend bei Nada)
M.k5Meal=async function(A){ if (F(A,'k5.meal.done')) return;
  var N=A.npc('nada'), J=A.npc('jasna'), H=A.npc('hajra');
  await A.narrate('Das Totenmahl. Nadas Tisch, ausgezogen auf die volle Länge. Hajras Pita, Zlatas Kuchen, Mamas Sarma. Alle reden leise und essen viel.');
  await A.wait(500); await A.narrate('Mama sitzt am einen Ende des Tisches, nah an der Tür. Nada am anderen. Dazwischen Zlata, Vlado, Ana, die Kinder, Hajra. Und der Tisch.');
  await A.wait(500); await A.narrate('Mama und Nada reden über Plätzchen. Eine Viertelstunde. Nicht über April.');
  await A.wait(500); await J.say('Hajra. Sutra u podne, na okretištu. Sa dvije torbe. Kao Ruža.'); await A.m('„Hajra. Morgen Mittag, an der Endstation. Mit zwei Taschen. Wie Ruža.“');
  await H.say('Zašto?'); await J.say('Das wollte ich noch einmal sehen.');
  await A.wait(400); await A.narrate('Mama sitzt nah an der Tür.');
  A.setFlag('k5.meal.done'); A.save(); };
M.k5JasnaMeal=async function(A){ var J=A.npc('jasna');
  await A.menuLoop(function(){ return [
    {t:'Mama?',topic:'Mama',once:'k5jm1',go:async function(A){ await J.say('Ich gehe gleich. Ich bin müde. Das ist keine Ausrede. Es ist die Wahrheit, und trotzdem eine Ausrede.'); await A.wait(400);
      await J.say('Er hat ihre Flaschen genommen, Marko. Und sie nach hinten geschickt. Zu dir.'); await A.wait(600); await J.say('Ich weiß nicht, ob ich ihr danken soll. Oder ihn verfluchen. Oder beides, und dann Kaffee kochen.'); A.setFlag('k5.e.mealJ'); mealCheck(A); A.save(); await dayCheck(A); }},
    {t:'Morgen fährst du die Drei?',topic:'Die Straßenbahn',once:'k5jm2',go:async function(A){ await J.say('Am Donnerstag habe ich gesagt: noch nicht. Morgen ist es nicht mehr noch nicht.'); }},
    {t:'Die zwei Taschen …',topic:'Die Taschen',once:'k5jm3',go:async function(A){ await J.say('Ruža stand an der Endstation, mit zwei Taschen. Eine für das Brot, eine für euch. Jeden Samstag. Ich will das noch einmal sehen.'); }},
    {t:'Gute Nacht, Mama.',bye:true,go:async function(A){ await J.say('Noch nicht. Gleich.'); }}
  ]; }); };
M.k5StanTalkMeal=async function(A,id){ var P=A.npc(id);
  if (id==='nada') return A.menuLoop(function(){ return [
    {t:'Danke, Nada.',topic:'Nada',once:'k5nm1',go:async function(A){ await P.say('Wofür? Für Pita, die Hajra gebacken hat?'); await A.wait(400); await P.say('Heute steht ihr Name auf einem Pfosten. Zweimal. Ich habe gedacht, ich halte das nicht aus. Ich halte es aus.'); A.setFlag('k5.e.mealN'); mealCheck(A); A.save(); await dayCheck(A); }},
    {t:'Meine Mutter …',topic:'Mama',once:'k5nm2',go:async function(A){ await P.say('Sie sitzt an der Tür. Ich sitze am Fenster. Morgen sitzen wir vielleicht näher. Heute nicht.'); }},
    {t:'Die Zeichnungen in Lanas Zimmer …',topic:'Die Zeichnungen',once:'k5nm3',go:async function(A){ await P.say('Sie hat nie Räder gemalt. Sie hat gesagt, Räder sind langweilig. Die Leute sind wichtig.'); if (A.G.malaOn){ await A.wait(300); await A.g('Er kann sie auch nicht. Die Räder. Ich habe es gesehen, in Split, im Beschlag.'); } }},
    {t:'Bis gleich.',bye:true,go:async function(A){ await P.say('Essen Sie etwas. Sie essen nie.'); }} ]; });
  var t={ zlata:['Sie hat den Ableger gerade gerückt bekommen. Ich weiß nicht, wer es war. Ich glaube, ich.','Nada hat mir ihre Schürze geliehen. Zum Abspülen. Morgen spülen wir wieder ab.'],vlado:['Pfosten hält.','Gut gegessen. Sarma wie in Skela, nur mit weniger Paprika.'],
    ana:['Mama hat zum ersten Mal seit Papas Brief etwas gegessen.','Niko redet die ganze Zeit von dem Mädchen. Mit dem Schal. Ich weiß nicht, was ich ihm sagen soll.'],mia:['Ich habe den Kuchen angeschnitten. Schief. Nada hat gesagt, schief ist richtig.','Warum flüstern hier alle?'],
    niko:['Das Mädchen sitzt am Fenster.','Sie hat gewinkt. Zweimal.'],hajra:['Iss, sine. Morgen ist auch ein Tag.','Ich habe die Taschen schon gepackt. Pita, Brot, Ajvar. Zwei Taschen. Schwer.'],jasna:null }[id];
  if (id==='jasna') return M.k5JasnaMeal(A);
  return P.say(t?A.cycle('k5me'+id,t):'…'); };
M.k5MealSense=async function(A,id){
  if (id==='jasna'){ if (has(A,'f5_schuld')) return A.g('Sie weiß nicht, ob sie stolz sein darf. Oder wütend.');
    await A.memory({title:'Nachhall – Mama an der Tür',tint:'ghost',draw:M.mem&&M.mem.k4_home,lines:['Zweiundneunzig. Ein Bus. Eine Frau am Fenster, die ruft: „Pazi na njega!“','Achtzehn Jahre derselbe Gedanke: Er hat genickt. Er hat aufgepasst. Bis April.','Heute ein neuer: Er hat es weitergegeben. Ihren Satz. An ein Kind. An die Tochter der Frau am anderen Ende des Tisches.']});
    A.note('f5_schuld'); await A.g('Ihr Satz. Er hat ihn mir gegeben.'); await A.wait(300); await A.g('Sag es ihr nicht. Morgen in der Drei sagt sie es selbst. Oder Mama sagt es ihr.'); return; }
  if (id==='nada') return A.g('Sie wartet nicht mehr so laut. Es ist leiser geworden in ihr. Seit heute Mittag.');
  if (id==='niko') return A.g('Er sieht mich. Er denkt, ich bin ein Mädchen aus dem Haus. Ich bin ein Mädchen aus dem Haus.');
  return A.g('Sie sind traurig und essen. So macht man das.'); };

// ================================================================ Samstag, 11:10: Marko klopft. Mala gibt den Rhythmus vor.
var KNOCKS=[{t:'(Klopf. Klopf. Klooopf.)',id:'kkl',pat:['k','k','l']},{t:'(Klooopf. Klopf. Klopf.)',id:'lkk',pat:['l','k','k']},{t:'(Klopf. Klooopf. Klopf.)',id:'klk',pat:['k','l','k']},{t:'(Klopf. Klopf. Klopf.)',id:'kkk',pat:['k','k','k']}];
async function satKnock(A){ var G=A.G;
  if (!F(A,'k5.sat.wait')){ A.setFlag('k5.sat.wait'); if (G.malaOn){ await A.g('Warte.'); await A.wait(300); await A.g('Noch nicht. Zehn nach.'); } await A.narrate('Wir warten. Drei Minuten sind lang. Unten schlägt eine Tür, oben bellt der Hund nicht.'); await A.wait(800); await A.narrate('Elf Uhr zehn.'); }
  var tried=G.flags['k5.sat.tried']||[];
  var opts=KNOCKS.filter(function(k){ return tried.indexOf(k.id)<0 || k.id==='kkl'; }).map(function(k){ return {t:k.t,id:k.id,silent:true}; }); opts.push({t:'(Noch nicht klopfen.)',id:'no',silent:true});
  var c=await A.choose(opts,{title:'Nadas Tür, elf Uhr zehn'});
  if (c==='no'){ if (G.malaOn) await A.g('Ich warte. Darin bin ich gut. Aber nicht mehr lange.'); return; }
  var K=KNOCKS.find(function(k){ return k.id===c; }); await knockSfx(A,K.pat);
  if (c==='kkl') return knockRight(A);
  if (tried.indexOf(c)<0) tried.push(c); G.flags['k5.sat.tried']=tried;
  A.set('chain',true); A.rebuild(); A.sfx('door'); await A.wait(400);
  var N=A.npc('nada');
  if (c==='lkk'){ await A.narrate('Die Tür geht einen Spalt auf, an der Kette. Nadas Auge, ihre Brille.'); await A.m('Nada sieht mich durch den Spalt an. „Da?“ – „Ja?“ Sie wartet, dass ich etwas sage.'); await A.wait(400); await A.narrate('Ich sage nichts. Sie schließt die Tür wieder.'); if (G.malaOn){ await A.wait(300); await A.g('Das Lange zuletzt. Nicht zuerst.'); } }
  else if (c==='klk'){ await A.narrate('Die Kette, ein Spalt. Nada sieht mich an, dann an mir vorbei, die Treppe hinunter.'); await A.m('„Ko je?“ Wer ist da? Dann schließt sie leise.'); if (G.malaOn){ await A.wait(300); await A.g('Fast. Das Lange zuletzt. Wie eine Tür, die zufällt.'); } }
  else { await A.narrate('Ein Spalt, die Kette. Nada sieht mich. „Ne trebam ništa.“ Ich brauche nichts. Sie meint den Hausierer. Sie schließt.'); if (G.malaOn){ await A.wait(300); await A.g('Dreimal kurz ist der Stromableser. Zweimal kurz. Einmal lang.'); } }
  A.set('chain',false); A.rebuild(); A.save(); }
async function knockRight(A){ var G=A.G;
  await A.wait(900); A.set('openN',true); A.set('chain',false); A.rebuild(); A.sfx('door');
  var np=apos('nada',[100,119,'R']); A.spawn({id:'nada',ch:'nada',x:np[0],y:np[1],f:'R',name:'Nada',speechY:46}); var N=A.npc('nada'); await A.wait(600);
  await A.narrate('Die Tür geht auf. Ganz. Ohne Kette. Nada steht im Flur, schon im Mantel, als wäre sie gerade erst nach Hause gekommen. Sie sieht mich an.');
  await A.wait(1000); await N.say('…Tako je samo ona kucala.'); await A.m('„So hat nur sie geklopft.“');
  await A.wait(800); await A.narrate('Sie sieht auf den leeren Platz neben mir. Lange.');
  await N.say('Uđite.'); A.setFlag('k5.sat.knock'); A.despawn('nada'); A.save();
  await A.goto('stanb5',{x:44,y:122,f:'R',noEnter:true}); A.music('k2_otkrice');
  await A.narrate('Nadas Küche. Auf dem Herd die Džezva. Nada stellt Tassen hin, drei, und zählt nicht nach. Dann steht sie am Herd, den Rücken zu uns.');
  await A.narrate('Die Balkontür neben der Küche ist klar. Draußen ist es kalt.');
  if (G.malaOn) await A.g('Sie muss es selbst sehen. Nicht als Nachricht.');
  A.save(); }
async function talkSat(A,id){ var P=A.npc(id); if (id==='nada') return P.say(F(A,'k5.sat.drawn')?'Gleich fahren wir. Ich ziehe meinen Mantel an.':A.cycle('k5snS',['Setzen Sie sich. Der Kaffee braucht noch.','Sie hat ihn mit drei Stück Zucker getrunken. Mit zwölf. Ich habe es ihr nie verboten.'])); return P.say('…'); }
// Nadas Küche: die Zeichnung im Atem (Stufe 4 des alten Höhepunkts, bleibt)
function drawStep(A){ return A.G.flags['k5.sat.draw']||0; }
M.k5Balcony=async function(A){ var s=drawStep(A);
  if (!(ph(A)==='k5_sat' && F(A,'k5.sat.knock'))) return A.m('Draußen ist es kalt. Die Scheibe ist klar. Nada heizt, als wollte sie den Winter beleidigen.');
  if (F(A,'k5.sat.drawn')) return A.m('Die Scheibe ist wieder klar. Dahinter der Balkon und der Schornstein.');
  if (s>=4) return wheels(A);
  if (s%2===1) return A.m('Der Beschlag hält noch. Jetzt sie.');
  A.sfx('gust'); A.G.flags['k5.sat.draw']=s+1;
  await A.narrate(s===0?'Ich hauche die Balkontür an. Ein Beschlag, so groß wie mein Kopf, und er verblasst schon an den Rändern.':'Ich hauche noch einmal, neben die erste Stelle. Der Beschlag wird breiter.');
  if (gHere(A) && s===0) await A.g('Halt still.'); };
M.k5BalconyG=async function(A){ var s=drawStep(A);
  if (!(ph(A)==='k5_sat' && F(A,'k5.sat.knock'))) return A.g('Die Scheibe ist klar. Auf klarem Glas geht nichts.');
  if (F(A,'k5.sat.drawn')) return A.g('Fertig.');
  if (s%2===0 || s>=4){ if (s>=4) return A.g('Die Räder sind deine.'); return A.g('Klar. Er muss erst hauchen.'); }
  A.G.flags['k5.sat.draw']=s+1;
  if (s===1){ await A.narrate('Mala zieht eine Linie durch den Beschlag. Die Oberleitung. Der lange Wagen. Vorn eine Drei.'); await A.g('So.'); }
  else { await A.narrate('Mala zeichnet die Fenster, eins nach dem anderen. In jedes ein Gesicht. Zwei sind lang, eines ist klein und hat eine Mütze.'); await A.g('Die Räder sind deine.'); } };
async function wheels(A){ var N=A.npc('nada'), G=A.G;
  A.G.flags['k5.sat.draw']=5;
  await A.narrate('Ich zeichne die Räder. Sie werden eiförmig.'); if (G.malaOn){ await A.g('Immer noch nicht.'); await A.narrate('Mala lacht. Ich höre es. Sonst keiner.'); }
  await A.wait(800); await A.narrate('Nada dreht sich vom Herd um.'); await A.wait(600);
  await A.narrate('Sie sieht die Straßenbahn auf ihrer Scheibe. Die Gesichter in den Fenstern. Und daneben, an der Linie entlang, nichts.'); await A.wait(900);
  await A.narrate('Sie sieht zur offenen Tür von Lanas Zimmer, zu den Straßenbahnen an der Wand. Dann auf den leeren Platz neben mir.'); await A.wait(1200);
  await N.say('Stigla si.'); await A.m('„Du bist angekommen.“');
  if (G.malaOn){ await A.wait(700); await A.g('Jesam, mama.'); await A.m('„Ja, Mama.“ Nur ich höre es.'); }
  var c=await A.choose([{t:'(Nichts sagen.)',id:'quiet',silent:true},{t:'Das ist …',id:'say'}],{title:'Nadas Küche'});
  A.setFlag('k5.sat.silent',c==='quiet');
  if (c==='say'){ await A.narrate('Nada legt mir die Hand auf den Arm.'); await N.say('Šuti, sine.'); await A.m('„Sei still, Junge.“'); }
  else await A.wait(900);
  await A.narrate('Der Beschlag vergeht, die Zeichnung mit ihm. Erst die Räder. Dann die Gesichter. Zuletzt die Drei.');
  A.setFlag('k5.sat.drawn'); A.note('f5_stigla'); A.save();
  await A.wait(700); if (M.k5SatTram) await M.k5SatTram(A); }
})(M);

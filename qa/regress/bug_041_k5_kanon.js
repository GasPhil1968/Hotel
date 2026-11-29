// BUG-041 (design/K5_ENTHUELLUNG.md, Fassung 2; design/UMBAU_VERTRAG.md): Kapitel 5 nach dem neuen Kanon. Lana und Marko waren Fremde;
// die Wahrheit über den 19. April 1993 kommt in fünf Schlägen. Geprüft wird über reguläre Spielerhandlungen:
// (1) Schlag 1 „Der Name“: Bistrik, Frau Kolar an der Tür, Nada: „Lana.“ – Mala: „…Ja.“
// (2) Schlag 2 „Die Flaschen“: Gerichtsmedizin, neben dem Rechenschieber die Flaschen DELIĆ, „Das sind meine.“, Schwarzblende.
// (3) Senadas Fall: Mala findet die Frau mit dem Kinderwagen, „Amra“ am Griff, Hajra, das Hausbuch, falsche und richtige Anrede,
//     ihr Zeugnis („Sad jeste“), sie geht hinüber; Schlag 3 „Der Tausch“: Malas Nachhall vorn.
// (4) Samstag: falsches Klopfen hat eine eigene Antwort, richtiges Klopfen öffnet; die Drei mit beiden Fahrscheinen von 1993, die Mütter dahinter.
// (5) Schlag 5 „Das Versprechen“: die Hände voll, Mala klopft an Ružas Tor; im Licht sitzt Zoran, nicht Lanas Vater.
// (6) Nichts aus der alten Kette: kein „Jasna klopft“ bei Nada, keine alten Notizen. (7) Alte Spielstände werden angepasst. (8) Keine JS-Fehler.
const { open } = require('../vmdriver'); const FX = require('./fixtures/lib');
module.exports = { id: 'BUG-041', title: 'K5 nach neuem Kanon: fünf Schläge, Flaschen DELIĆ, Senada, die Drei mit beiden Fahrscheinen, Zoran im Licht, alte Stände', async run(html) {
  const D = await open({ seed: 41, html }); const out = []; let all = true; const said = [];
  const check = (name, ok, extra) => { out.push(name + '=' + ok + (ok || !extra ? '' : ' (' + extra + ')')); if (!ok) all = false; };
  const flag = (k) => D.ev((x) => M.GS.flags[x], k);
  const has = (n) => D.ev((x) => M.GS.notes.indexOf(x) >= 0, n);
  const inv = (i) => D.ev((x) => M.GS.inv.indexOf(x) >= 0, i);
  const room = () => D.ev(() => M.API.room.id);
  const log = async () => { const l = await D.ev(() => (M.__speechLog || []).slice()); said.push.apply(said, l); return l.map(x => x[1]).join(' | '); };
  const clear = () => D.ev(() => { M.__speechLog = []; });
  // wählt nacheinander Zeilen (Teiltexte), schließt Dokumente und Bilder, bis cond erfüllt ist
  const drive = async (prefs, cond, max = 80) => { for (let i = 0; i < max; i++) { const s = await D.drain(); if (await cond(s)) return true;
      if (s.dlg){ const k = s.dlg.findIndex(t => prefs.some(p => t.indexOf(p) >= 0)); if (k < 0) return false; await D.ev((x) => M.E.chooseDone(x), k); continue; }
      if (s.overlay === 'puzzle') return false; if (!s.busy && !s.speech) { if (await cond(s)) return true; await D.page.waitForTimeout(300); const s2 = await D.st(); if (!s2.busy && !s2.dlg && !s2.overlay && !(await cond(s2))) return false; } }
    return false; };
  const leave = async () => { for (let i = 0; i < 5; i++) { const s = await D.settle(); if (!s.dlg) return; await FX.closeMenu(D); await D.drain(); } };

  // (1) Schlag 1: der Name
  await FX.load(D, 'k5n_011_donnerstag.json', {}); await D.settle(); await clear();
  await D.travel('bistrik'); await D.drain(); const r1 = await room(); await D.exit('doorN');
  await drive(['Welcher Name?'], async () => !!(await flag('k5.d1.name'))); const t1 = await log();
  check('Bistrik erreichbar, Frau Kolar sagt den Namen nicht', r1 === 'stiegeb5' && /Das macht sie selbst/.test(t1), r1);
  check('Schlag 1: „Lana.“ – „…Ja.“', (await has('f5_name')) && /Lana\./.test(t1) && /…Ja\./.test(t1) && (await room()) === 'stanb5', t1.slice(-300));

  // (2) Schlag 2: die Flaschen
  await FX.load(D, 'k5n_032_freitag.json', {}); await D.settle(); await clear();
  await D.ev(() => { M.__fades = []; const f0 = M.API.fade; M.API.fade = function (v, ms) { M.__fades.push(v); return f0.call(this, v, ms); }; });
  await D.travel('institut'); await D.drain(); for (let i = 0; i < 20 && !(await flag('k5.d2.inst')); i++) await D.drain();
  const t2 = await log(); const fades = await D.ev(() => M.__fades || []);
  check('Schlag 2: Flaschen DELIĆ, „Das sind meine.“, Schwarzblende', (await has('b5_flaschen')) && /Das sind meine/.test(t2) && /Zdravo, Zorane/.test(t2) && fades.indexOf(8) >= 0, t2.slice(-200));

  // (3) Senada
  await FX.load(D, 'k5n_040_hamdija_weg.json', {}); await D.settle(); await clear();
  const vis0 = !!(await flag('found.senadaH'));
  await D.switchTo('mala'); await D.act('look', 'senada'); await D.drain(); await D.act('sense', 'senada'); await D.drain(); await D.switchTo('marko');
  check('Mala findet Senada, „Amra“ am Griff', !vis0 && !!(await flag('found.senadaH')) && (await has('b5_amra')));
  await D.act('talk', 'senada'); await D.choose('mit dem Kinderwagen'); await D.drain(); await leave(); const t3a = await log();
  check('falsche Anrede hat eine eigene Antwort', /nicht ‚die mit dem Kinderwagen‘/.test(t3a) && !(await flag('k5.sen.named')));
  await D.travel('pansion'); await D.drain(); await D.act('talk', 'hajra'); await D.choose('Kannten Sie eine Amra'); await D.drain(); await leave();
  await D.travel('neboder'); await D.drain(); await D.exit('haustor_door'); await D.drain(); await D.act('read', 'housebook'); await D.drain();
  check('Hajra und das Hausbuch: Senada Hodžić', (await has('b5_kovaci')) && (await has('b5_senada')));
  await D.exit('exit'); await D.drain(); await D.travel('pivara'); await D.drain(); await clear();
  await D.act('talk', 'senada'); await drive(['Senada Hodžić.'], async () => !!(await flag('k5.sen.named'))); const t3b = await log();
  check('Senada bei ihrem Namen: Zeugin des Tauschs', /sad jeste/.test(t3b) && /Jetzt schon/.test(t3b) && /Ich stand hinter ihm/.test(t3b), t3b.slice(-200));
  await D.switchTo('mala'); await D.act('cross', 'senada'); await D.drain();
  check('Senada geht hinüber', !!(await flag('k5.sen.gone')));
  await clear(); await D.act('sense', 'middle'); await drive(['Er hat dich gerettet.'], async () => !!(await has('b5_tausch'))); const t3c = await log(); await D.switchTo('marko');
  check('Schlag 3: Malas Nachhall vorn', (await has('b5_tausch')) && /an deine Stelle geschickt/.test(t3c) && /Für neun Monate/.test(t3c));

  // (4) Samstag: Klopfen, die Drei
  await FX.load(D, 'k5n_057_samstag.json', {}); await D.settle(); await clear();
  await D.exit('door'); await D.drain(); await D.travel('bistrik'); await D.drain();
  await D.act('use', 'doorN'); await D.choose('(Klopf. Klooopf. Klopf.)'); await D.drain(); const t4a = await log();
  check('falsches Klopfen: Kette, „Das Lange zuletzt“', !(await flag('k5.sat.knock')) && /Das Lange zuletzt/.test(t4a) && (await room()) === 'stiegeb5');
  await D.act('use', 'doorN'); await drive(['(Klopf. Klopf. Klooopf.)'], async () => (await room()) === 'stanb5' && !!(await flag('k5.sat.knock')));
  check('richtig geklopft: „So hat nur sie geklopft.“', (await room()) === 'stanb5' && /Tako je samo ona kucala/.test(await log()));
  await clear();
  for (const who of ['marko', 'mala', 'marko', 'mala', 'marko']) { if (who === 'mala') { await D.switchTo('mala'); await D.act('draw', 'balcony'); await D.drain(); await D.switchTo('marko'); } else { await D.act('use', 'balcony'); } }
  await drive(['(Nichts sagen.)'], async (s) => !!(await flag('k5.sat.rode')) && s.room === 'carsija5'); const t4b = await log();
  check('Stigla si', /Stigla si/.test(t4b));
  check('die Drei mit beiden Fahrscheinen von 1993', !!(await flag('k5.sat.validated')) && /beiden Fahrscheine aus der Dose/.test(t4b) && /Vaš muž je uzeo njene boce/.test(t4b) && /Ihre Tochter hat meinen Sohn nach Hause gebracht/.test(t4b), t4b.slice(-300));
  check('Hajras Taschen an der Endstation', await inv('taschen'));

  // (5) Ružas Tor
  await clear(); await D.act('use', 'lane_kula'); await D.drain(); await D.act('use', 'ruza_gate'); await D.drain(); const t5a = await log();
  check('Hände voll: Marko kann nicht klopfen', /Die Hände sind voll/.test(t5a) && !(await flag('k5.sat.tor')));
  await D.switchTo('mala'); await D.act('sense', 'ruza_gate');
  await drive(['Was siehst du im Licht?', 'Nein.', '(Sie schief lassen.)', '(Loslassen.)'], async () => !!(await flag('k5.sat.lunch'))); const t5b = await log();
  check('Schlag 5: „Hvala, mala“, Zoran im Licht, „Jetzt bin ich fertig.“', (await has('f5_tor')) && /Hvala, mala/.test(t5b) && /Blaue Jacke\. Brille/.test(t5b) && /Papa\./.test(t5b) && /Drži se, mali/.test(t5b) && /Jetzt bin ich fertig/.test(t5b) && !/Tata\. Er hat immer gesagt/.test(t5b), t5b.slice(-300));

  // (6) nichts aus der alten Kette
  const all5 = said.map(x => x[0] + ': ' + x[1]).join(' | ');
  const oldNotes = await D.ev(() => (M.K5_OLD_NOTES || []).filter(n => M.GS.notes.indexOf(n) >= 0));
  check('kein „Jasna klopft“, keine alten Sätze und Notizen', !/jasna: Nada\. Jasna\.|Euer Samstag|Lana, langsam|Dvoje djece|Laku noć, Mali|Šuti, Mali/.test(all5) && !oldNotes.length, oldNotes.join(','));

  // (7) alte Spielstände (erste Fassung): Donnerstag läuft weiter, Freitagabend beginnt am Freitag neu, mit Hinweis
  await FX.load(D, 'k5_014_donnerstag.json', {}); await D.settle();
  const m1 = await D.ev(() => ({ ph: M.GS.phase, rules: M.GS.flags['k5.rules'], bistrik: !!M.GS.map.bistrik, old: (M.K5_OLD_NOTES || []).filter(n => M.GS.notes.indexOf(n) >= 0) }));
  check('alter Donnerstag: weiter, Bistrik offen, alte Notizen weg', m1.ph === 'k5_d1' && m1.rules === 2 && m1.bistrik && !m1.old.length, JSON.stringify(m1));
  await FX.load(D, 'k5_042_totenmahl.json', {}); await D.settle(); for (let i = 0; i < 10; i++) await D.drain();
  const m2 = await D.ev(() => ({ ph: M.GS.phase, room: M.API.room.id, rules: M.GS.flags['k5.rules'], q: M.GS.flags['k5.q'] || [], name: M.GS.notes.indexOf('f5_name') >= 0 }));
  check('alter Freitagabend: Neubeginn am Freitagmorgen, sicherer Ort', m2.ph === 'k5_d2' && m2.room === 'pansion5' && m2.rules === 2 && m2.name, JSON.stringify(m2));

  // (8) keine JS-Fehler
  const errs = (D.errors || []).filter(e => !/^console\.error: .*Kunst fehlt/.test(e)); check('keine JS-Fehler', !errs.length, errs.slice(0, 3).join(' | '));
  return { ok: all, detail: out.join('; ') };
} };

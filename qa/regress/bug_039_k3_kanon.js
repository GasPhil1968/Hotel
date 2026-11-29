// BUG-039 (Kanon geändert 11/2026, design/KANON_MALA.md, design/K3_UMBAU.md): Kapitel 3 ohne Lana und ohne Nada.
// (1) Neues Spiel: Übernahme „Mala reicht“, zwei Fahrscheine, die Busnacht statt Lana/Nada/Versprechen; Regelversion 3; Hajras SMS.
// (2) Texte: keine Notiz, kein Schluss, kein Hinweis (vier Stufen), kein Schluss im Modus „wie bei Baphomet“, kein Gegenstand nennt Lana, Delić oder Nada.
// (3) Kette „Zwei Namen“ aus einem alten Stand (Samstag, alte Notizen): Migration; „Sie hat gesagt, sie heißt Mala“ + „Mala reicht“ → „Mala heißt Kleine“;
//     dazu „Was hätte ich schreiben sollen?“ → „Ein Grab ohne Namen“. Der alte Partner („Vermisst“) und der alte Schluss gibt es nicht mehr.
// (4) Epilog aus einem alten Stand (Nada am Ostbusbahnhof): Frau Kolar statt Nada; in Skela das Brett „MALA · 15.1.1994“, Zlatas Brief, das Skizzenbuch
//     für Marko, „NN, nannte sich Mala“; in der Vermisstenstelle Antrag, Protokoll („Ich kenne ihren Namen nicht. Ich kenne sie.“), Probe, Anruf.
//     Gesprochen wird weder Lana noch Nada noch „Mali“ als Name (nur „Mali čeka“ und Kolars „Wer ist Mali?“).
// (5) Alter Stand mitten in der alten Küchenszene mit Nada: beginnt am Grab neu. (6) Keine JS-Fehler.
const { open } = require('../vmdriver'); const FX = require('./fixtures/lib'); const { play } = require('../../game/tools/k3play');
const BAD = /Lana|Delić|Nada|\bMali\b(?! čeka|\?)/;
module.exports = { id: 'BUG-039', title: 'K3 im neuen Kanon: keine Lana, keine Nada; Kette „Zwei Namen“ neu; Epilog mit Kolar (NN, Grab MALA)', async run(html) {
  const D = await open({ seed: 39, html, turbo: 25 }); const P = play(D, {}); const out = []; let ok = true;
  const ck = (c, m) => { if (!c) ok = false; out.push((c ? '' : 'FEHL ') + m); };
  const settle = async () => { await D.page.waitForTimeout(300); await P.calm(); };
  const log = () => D.ev(() => (M.__speechLog || []).map(x => x[1]));
  const clear = () => D.ev(() => { M.__speechLog = []; });
  const badIn = (lines) => lines.filter(t => BAD.test(t));
  // (1) neues Spiel
  await D.ev(() => { M.__speechLog = []; M.E.setSlot(1); M.E.newGame(3); }); await P.calm(); await P.waitDlg('(Antworten.)', 120000);
  const s1 = await D.ev(() => ({ notes: M.GS.notes.slice(), rules: M.GS.flags['k3.rules'], sms: M.NOTES.p3_sms.s, carry: M.k3Carry }));
  ck(['k3_c_bridge', 'k3_c_mala', 'k3_c_tickets', 'k3_c_bus'].every(n => s1.notes.indexOf(n) >= 0) && !['k3_c_name', 'k3_c_missing', 'k3_c_promise'].some(n => s1.notes.indexOf(n) >= 0), 'neues Spiel: Übernahme im neuen Kanon (' + s1.notes.filter(n => /^k3_c_/.test(n)).join(',') + ')');
  ck(s1.rules === 3, 'neues Spiel: k3.rules=3 (' + s1.rules + ')');
  ck(s1.sms === 'Hajras SMS' && s1.carry && s1.carry.confess === undefined && s1.carry.bekir === false, 'SMS von Hajra; Übernahme ohne confess, mit bekir');
  await P.choose('(Antworten.)'); ck(badIn(await log()).length === 0, 'Kapitelstart: kein alter Name gesprochen');
  // (2) Texte
  const txt = await D.ev(() => { const out = [], K3C = { p3: 1, l3: 1, v3: 1, a3: 1, b3: 1, e3: 1 }, G = M.GS;
    Object.keys(M.NOTES).forEach(id => { const n = M.NOTES[id]; if (!K3C[n.c]) return; let t = ''; try { t = n.t; } catch (e) {} out.push(['Notiz ' + id, n.s + ' | ' + t]); });
    Object.keys(M.DEDUCE).forEach(k => { const d = M.DEDUCE[k]; if (!k.split('+').some(i => M.NOTES[i] && K3C[M.NOTES[i].c])) return; if (d && typeof d === 'object') out.push(['Schluss ' + k, (d.say || '') + ' | ' + (d.no || '')]); });
    (M.HINTS_K3 || []).forEach(h => { out.push(['Hinweis ' + h.id, h.t]); (h.s || []).forEach((x, i) => { let t = x; try { if (typeof x === 'function') t = x(G); } catch (e) { t = ''; } if (t && typeof t === 'object') t = (t.m || '') + ' ' + (t.g || ''); out.push(['Hinweis ' + h.id + '/' + (i + 1), String(t || '')]); }); });
    (M.K3BFD || []).forEach(d => Object.keys(d.who).forEach(w => d.who[w].forEach(l => out.push(['Zeigen ' + d.to + '/' + w, l[1]]))));
    ['rueckfahrt', 'brief1996', 'skizzenbuch', 'olovka_mala', 'mapa_mate', 'formular', 'deka'].forEach(id => { const it = M.ITEMS[id]; if (it) out.push(['Gegenstand ' + id, it.name + ' | ' + (typeof it.look === 'string' ? it.look : '') + ' | ' + (typeof it.mala === 'string' ? it.mala : '')]); });
    return out; });
  const badTxt = txt.filter(x => BAD.test(x[1]));
  ck(txt.length > 150 && badTxt.length === 0, 'Texte geprüft: ' + txt.length + ', mit altem Namen: ' + badTxt.length + (badTxt.length ? ' (' + badTxt.slice(0, 4).map(x => x[0] + ': ' + x[1].slice(0, 80)).join(' / ') + ')' : ''));
  ck(await D.ev(() => !M.NOTES.k3_c_name && !M.NOTES.k3_c_missing && !M.NOTES.k3_c_promise && !M.DEDUCE['l3_onetrail+k3_c_missing'] && !M.DEDUCE['v3_mala+k3_c_name']), 'alte Übernahmenotizen und alte Schlüsse gibt es nicht mehr');
  // (3) Kette „Zwei Namen“ aus einem alten Stand
  await FX.load(D, 'k3x_samstag.json', { addNotes: ['v3_mala'] }); await settle();
  const s3 = await D.ev(() => ({ notes: M.GS.notes.slice(), rules: M.GS.flags['k3.rules'] }));
  ck(s3.notes.indexOf('k3_c_name') < 0 && s3.notes.indexOf('k3_c_missing') < 0 && s3.notes.indexOf('k3_c_promise') < 0 && ['k3_c_mala', 'k3_c_tickets', 'k3_c_bus'].every(n => s3.notes.indexOf(n) >= 0), 'alter Stand: Notizen migriert');
  ck(s3.rules === 3, 'alter Stand (Samstag): Regelversion 3 (' + s3.rules + ')');
  const r1 = await D.combine('v3_mala', 'k3_c_mala'); await settle();
  ck(r1 && r1.ok && await D.hasNote('l3_onetrail') && /Mala heißt Kleine/.test(await D.ev(() => M.NOTES.l3_onetrail.s)) && /Kleine/.test(await D.ev(() => M.NOTES.l3_onetrail.t)), 'Schluss: „Sie hat gesagt, sie heißt Mala“ + „Mala reicht“ → „Mala heißt Kleine“');
  const r2 = await D.combine('l3_onetrail', 'l3_abreise'); await settle();
  ck(r2 && r2.ok && await D.hasNote('l3_twosearches') && await D.ev(() => M.NOTES.l3_twosearches.s === 'Ein Grab ohne Namen' && /Vermisstenstelle/.test(M.NOTES.l3_twosearches.t)), 'Schluss: + „Was hätte ich schreiben sollen?“ → „Ein Grab ohne Namen“ (die Vermisstenstelle)');
  ck(await D.ev(() => !!(M.DEDUCE['l3_onetrail+a3_grave'] || M.DEDUCE['a3_grave+l3_onetrail'])), 'zweiter Weg: mit dem Brett unter dem Quittenbaum');
  // (4) Epilog aus einem alten Stand: Kolar statt Nada
  await FX.load(D, 'k3_104_epilogtag.json', { pos: 'ostbus' }); await settle(); await clear();
  const s4 = await D.ev(() => ({ kolar: !!M.GS.flags['k3.e.kolar'], nada: M.GS.flags['k3.e.nada'], actors: Object.keys(M.E.ACT || {}) }));
  ck(s4.kolar && s4.nada === undefined && s4.actors.indexOf('nada') < 0, 'alter Epilogstand: k3.e.nada → k3.e.kolar, keine Nada am Ostbusbahnhof (' + JSON.stringify(s4) + ')');
  await P.go('skela', 'skela_d'); await P.exit('to_bridge'); await P.exit('exit_l'); await P.at('skela_l'); await settle();
  let L = await log(); ck(L.some(t => /Obećala sam joj/.test(t)) && L.some(t => /Ich zähle die, die keiner gefunden hat/.test(t)), 'am Grab: Frau Kolar und Zlatas Versprechen');
  await P.act('look', 'board'); L = await log(); ck(L.some(t => /MALA · 15\.1\.1994/.test(t)), 'das Brett: „MALA · 15.1.1994“');
  await P.exit('house_door'); await P.at('zlata_k'); await P.act('open', 'drawer'); await P.inv('brief1996'); await P.act('give', 'kolar', 'brief1996');
  L = await log(); ck(L.some(t => /Ohne Familiennamen ist keine Suche möglich/.test(t)) && await D.ev(() => M.GS.inv.indexOf('skizzenbuch') >= 0), 'Zlatas Brief (ohne Familiennamen keine Suche), das Skizzenbuch für Marko');
  await P.act('give', 'kolar', 'skizzenbuch'); await P.waitDlg('Alles. Von Anfang an.', 120000); await P.choose('Alles. Von Anfang an.'); await settle();
  L = await log(); const s4b = await D.ev(() => ({ mothers: !!M.GS.flags['k3.e.mothers'], nn: M.GS.notes.indexOf('e3_nn') >= 0, sketch: M.GS.inv.indexOf('skizzenbuch') >= 0, room: M.E.room.id }));
  ck(s4b.mothers && s4b.nn && s4b.sketch && L.some(t => /Nannte sich Mala/.test(t)) && L.some(t => /Ali dunju zadržavam/.test(t)), 'Skela erledigt: „NN, nannte sich Mala“, Zlata willigt ein, das Heft bleibt bei Marko (' + JSON.stringify(s4b) + ')');
  ck(L.some(t => /Mali čeka/.test(t)) && !L.some(t => /Das bist du/.test(t)), '„Mali čeka“ bleibt unerklärt, kein Junge im Heft');
  await P.exit('to_bridge'); await P.exit('exit_d'); await P.at('skela_d'); await P.go('vermisst');
  await P.talk('kolar', 'Der Antrag'); ck(await D.flag('k3.e.report'), 'Antrag auf Exhumierung');
  await P.choose('Das Protokoll'); await P.choose('(Einen eigenen Satz schreiben.)'); ck(await D.flag('k3.e.form'), 'Protokoll mit eigenem Satz');
  await P.choose('(Eine Probe abgeben.)'); ck(await D.flag('k3.e.sample') && await D.hasNote('e3_kolar'), 'Markos Probe für den Vater (k3.e.sample)');
  if (!(await P.dlgHas('telefonieren'))) { await P.bye('(Warten.)'); await P.act('talk', 'kolar'); }
  await P.choose('Ich muss telefonieren'); await settle(); ck(await D.flag('k3.e.mother'), 'Anruf in München');
  L = await log(); ck(L.some(t => /Ich kenne ihren Namen nicht\. Ich kenne sie\./.test(t)) && L.some(t => /Abgleich/.test(t)), 'Protokoll und Abgleich gesprochen');
  const badE = badIn(L); ck(badE.length === 0, 'Epilog: kein alter Name gesprochen' + (badE.length ? ' (' + badE.slice(0, 3).join(' / ') + ')' : ''));
  // (5) alter Stand mitten in der Küchenszene mit Nada
  await FX.load(D, 'k3_104_epilogtag.json', { setFlags: { 'k3.e.skela': true, 'k3.e.grave1': true, 'k3.e.inKitchen': true, 'k3.e.letter': true }, delFlags: ['k3.e.kanon'], pos: 'zlata_k' }); await settle();
  const s5 = await D.ev(() => ({ room: M.E.room && M.E.room.id, letter: !!M.GS.flags['k3.e.letter'], kitchen: !!M.GS.flags['k3.e.inKitchen'] }));
  ck(s5.room === 'skela_l' && !s5.letter, 'alter Stand in der alten Küchenszene: neu am Grab (' + JSON.stringify(s5) + ')');
  // (6) JS-Fehler
  const errs = D.errors.filter(e => !/Kunst fehlt|Spot fehlt/.test(e)); ck(errs.length === 0, 'keine JS-Fehler' + (errs.length ? ' (' + errs.slice(0, 2).join(' | ').slice(0, 300) + ')' : ''));
  return { ok, detail: out.join('; ') };
} };

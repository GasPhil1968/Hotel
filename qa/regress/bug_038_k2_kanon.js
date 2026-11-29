// BUG-038 (design/KANON_MALA.md, design/UMBAU_VERTRAG.md, design/K2_UMBAU.md): Kapitel 2 nach dem neuen Kanon.
// Mala und Marko sind sich fremd. Kapitel 2 verrät keinen Namen, keine Familie, kein Haus.
// Geprüft über die Musterlösung (qa/paths/walkthrough2.js) und alte Spielstände:
// (1) Alipašino Polje wird erst durch Markos eigene Erinnerung frei (Foto + Rades Uhr → „Da habe ich gewohnt“);
// (2) Bekirs Fall: Fahrtenbuch, Fadilas Buch, Eintrag mit Stempel, Erkenntnis, Bekir fährt ins Licht;
// (3) die Dose: zwei Fahrscheine „für die erste Drei nach dem Krieg“, Malas eigene Busnacht;
// (4) Übergabe mala.c2end: v 2, bekir/father/hajra, ohne confess und ana;
// (5) kein „Lana“, „Delić“, „Nada“, „Mali“, „neunter Stock“, „Mala i Mali“ in Rede, Erinnerungen, Dokumenten und Erzählung;
// (6) alte Spielstände (Finale mit halbem Foto und Rotkreuz-Nachricht, Nadas Wohnung, Epilog bei Nada) werden umgeschrieben und bleiben spielbar;
// (7) Hinweisthemen vorhanden; (8) keine JS-Fehler.
const { open } = require('../vmdriver'); const C = require('../lib/common'); const fs = require('fs'), path = require('path');
const BAD = /\bLana\b|Delić|\bNada\b|\bMali\b|neunte[nrs]? Stock|Mala i Mali|vom Neunten/;
module.exports = { id: 'BUG-038', title: 'K2 nach dem neuen Kanon: Alipašino, Bekir, die Dose, Übergabe, keine Lana/Nada-Zeilen, alte Stände', async run(html) {
  const D = await open({ seed: 38, html }); const out = []; let all = true;
  const check = (name, ok, extra) => { out.push(name + '=' + ok + (ok || !extra ? '' : ' (' + extra + ')')); if (!ok) all = false; };
  await D.ev(() => { window.__QA_CHAINED = true; M.__speechLog = []; M.__txt = [];
    const A = M.API, wrap = (k, f) => { const o = A[k]; A[k] = function (d) { try { M.__txt.push(f(d)); } catch (e) {} return o.apply(this, arguments); }; };
    wrap('memory', d => (d.lines || []).join(' ')); wrap('doc', d => (d.title || '') + ' ' + (d.lines || []).join(' ')); wrap('narrate', d => String(d)); });
  await C.tapTitle(D, 'Kapitel 2: Sarajevo'); await C.tapTitle(D, 'Platz 1');
  const snaps = {};
  const snap = () => D.ev(() => ({ neboder: !!(M.GS.map && M.GS.map.neboder), notes: M.GS.notes.slice(), flags: JSON.parse(JSON.stringify(M.GS.flags)), inv: M.GS.inv.slice(), phase: M.GS.phase }));
  const r = await C.runPath('walkthrough2', D, {}, null, { afterStep: async (label) => {
    if (/^Foto der Haltestelle/.test(label)) snaps.photo = await snap();
    if (/^Da habe ich gewohnt/.test(label)) snaps.home = await snap();
    if (/^Ankunft eingetragen/.test(label)) snaps.bekir = await snap();
    if (/^Die Achtundvierzigste/.test(label)) snaps.tin = await snap();
    if (/^Abspann/.test(label)) snaps.end = await D.ev(() => localStorage.getItem('mala.c2end')); } });
  check('Musterlösung bis zum Abspann', r.ok, r.err);
  // (1) Alipašino
  check('Alipašino vorher zu', !!snaps.photo && !snaps.photo.neboder, JSON.stringify(snaps.photo && snaps.photo.neboder));
  check('Alipašino nach „Da habe ich gewohnt“ frei', !!snaps.home && snaps.home.neboder && snaps.home.notes.indexOf('m2_marko7') >= 0);
  // (2) Bekir
  const b = snaps.bekir || { flags: {}, notes: [] };
  check('Bekirs Fall', !!(b.flags['k2.f2.entered'] && b.flags['k2.f2.bekirDone'] && b.flags['realized.bekir']) && ['f2_bekir', 'f2_log', 'f2_girl', 'f2_book', 'f2_home'].every(n => b.notes.indexOf(n) >= 0), JSON.stringify({ e: b.flags['k2.f2.entered'], d: b.flags['k2.f2.bekirDone'], r: b.flags['realized.bekir'] }));
  // (3) Dose
  const t = snaps.tin || { notes: [] };
  check('Dose: zwei Fahrscheine, Busnacht', ['f2_bus', 'f2_busnight', 'f2_tickets'].every(n => t.notes.indexOf(n) >= 0));
  const tickTxt = await D.ev(() => (M.NOTES.f2_tickets || {}).t || ''); check('Rückseite „Za prvu trojku poslije rata. 12.11.93.“', /Za prvu trojku poslije rata\. 12\.11\.93\./.test(tickTxt));
  // (4) Übergabe
  let c2 = null; try { c2 = JSON.parse(snaps.end || await D.ev(() => localStorage.getItem('mala.c2end'))); } catch (e) {}
  check('mala.c2end', !!c2 && c2.v === 2 && c2.bekir === true && c2.father === true && c2.confess === undefined && c2.ana === undefined && typeof c2.hajra === 'boolean', JSON.stringify(c2));
  // (5) keine Lana/Nada-Zeilen
  const said = await D.ev(() => (M.__speechLog || []).map(x => x[1]).concat(M.__txt || []));
  const bad = said.filter(s => BAD.test(s)); check('keine Lana/Nada/Mali-Zeilen', !bad.length && said.length > 500, bad.slice(0, 3).join(' | ') + ' (' + said.length + ' Zeilen)');
  // (6) alte Spielstände
  const loadOld = (file, mut) => D.ev((a) => { const base = M.freshGame(); Object.keys(base).forEach(k => { if (a.GS[k] !== undefined) base[k] = a.GS[k]; });
    const G = JSON.parse(JSON.stringify(base)); delete G.flags['k2.rules']; const m = a.mut || {};
    if (m.phase) G.phase = m.phase; (m.addInv || []).forEach(i => { if (G.inv.indexOf(i) < 0) G.inv.push(i); }); (m.addNotes || []).forEach(n => { if (G.notes.indexOf(n) < 0) G.notes.push(n); });
    Object.keys(m.setFlags || {}).forEach(k => { G.flags[k] = m.setFlags[k]; }); if (m.room) { G.pos.marko = { room: m.room, x: 160, y: 120, f: 'R' }; G.pos.mala = { room: m.room, x: 146, y: 118, f: 'R' }; G.active = 'marko'; }
    Object.keys(m.rooms || {}).forEach(k => { G.rooms[k] = Object.assign(G.rooms[k] || {}, m.rooms[k]); });
    localStorage.setItem('mala.qa38', JSON.stringify({ sv: 2, kind: 'auto', GS: G, at: Date.now() })); M.__speechLog = []; return M.E.loadKey('mala.qa38'); }, { GS: JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', file), 'utf8')).GS, mut });
  const st = () => D.ev(() => ({ rules: M.GS.flags['k2.rules'], room: M.API.room && M.API.room.id, notes: M.GS.notes.slice(), inv: M.GS.inv.slice(), flags: JSON.parse(JSON.stringify(M.GS.flags)), neboder: !!M.GS.map.neboder, bekir: !!M.ACT.bekir }));
  await loadOld('k2_34_versprechen.json', {}); await D.settle(); let s = await st();
  check('alter Stand Fall 2: Splitter ersetzt', s.rules === 2 && ['m2_f_star', 'm2_f_kiosk', 'm2_f_midnight', 'm2_f_promise', 'm2_marko7'].every(n => s.notes.indexOf(n) >= 0) && !['m2_f_saturday', 'm2_kids', 'm2_mali', 'm2_building', 'm2_f_ninth'].some(n => s.notes.indexOf(n) >= 0) && s.neboder, JSON.stringify(s.notes.filter(n => /^m2_/.test(n))));
  await loadOld('k2_58_finale.json', { room: 'stan', addInv: ['photo_m', 'ticket_m', 'rcm', 'ticket_l'], addNotes: ['f2_photo', 'f2_memory', 'f2_postcard', 'f2_rcm', 'f2_cameback', 'm2_lana'], setFlags: { 'k2.f2.opened': true, 'k2.f2.rcmRead': true, 'k2.f2.memory': true, 'k2.f2.lanaOpen': true }, rooms: { kuca: { msgTaken: true, compOpen: true } } }); await D.settle(); s = await st();
  check('alter Stand Finale: umgeschrieben', s.rules === 2 && s.room === 'haustor' && s.inv.indexOf('karta_m') >= 0 && s.inv.indexOf('photo_full') >= 0 && !['photo_m', 'ticket_m', 'rcm', 'ticket_l'].some(i => s.inv.indexOf(i) >= 0) && !['f2_memory', 'f2_postcard', 'f2_rcm', 'f2_cameback', 'm2_lana', 'm2_lana_teacher', 'm2_housebook'].some(n => s.notes.indexOf(n) >= 0) && s.notes.indexOf('f2_karta') >= 0, JSON.stringify({ room: s.room, inv: s.inv }));
  await D.exit('exit'); await D.drain(); await D.travel('stanica'); await D.drain(); s = await st(); check('alter Stand Finale: Bekir wartet am Busbahnhof', s.room === 'stanica' && s.bekir, JSON.stringify({ room: s.room, bekir: s.bekir }));
  await loadOld('k2_58_finale.json', { phase: 'k2_epi', room: 'neboder', setFlags: { 'k2.epi.nada': true, 'k2.epi.started': true } }); await D.settle(); s = await st();
  check('alter Stand Epilog: Abschied gilt', s.flags['k2.epi.dragica'] === true && !s.flags['k2.epi.nada'] && s.flags['k2.f2.bekirDone'] === true && s.notes.indexOf('f2_tickets') >= 0);
  // (6b) andere Reihenfolge im Finale: erst die Küche (Schülerkarte), dann die Busnacht → Mala bietet die letzte Fahrt nach der Dose an
  await loadOld('k2_58_finale.json', { room: 'kuca', addInv: ['photo_full', 'chisel', 'key_kuca'], addNotes: ['f2_photo', 'f2_oven'], setFlags: { 'k2.f2.opened': true, 'k2.f2.kuca': true } }); await D.settle();
  await D.act('use', 'compartment', 'chisel'); await D.drain(); s = await st(); check('Küche zuerst: Schülerkarte', s.inv.indexOf('karta_m') >= 0 && s.notes.indexOf('f2_karta') >= 0);
  await D.exit('door'); await D.drain(); s = await st(); check('ohne Dose noch keine Fahrt', s.room === 'vratnik' && !s.flags['k2.f2.night']);
  await D.ev(() => { ['f2_bekir', 'f2_log', 'f2_girl', 'f2_bus'].forEach(n => { if (M.GS.notes.indexOf(n) < 0) M.GS.notes.push(n); }); M.GS.flags['k2.f2.bekirDone'] = true; }); await D.travel('stanica'); await D.drain();
  await D.switchTo('mala'); await D.act('sense', 'bus'); for (let i = 0; i < 8; i++) { await D.drain(); const s0 = await D.settle(); if (!s0.dlg && !s0.overlay) break; if (s0.dlg) await D.choose('Heute Nacht'); }
  s = await D.ev(() => ({ phase: M.GS.phase, notes: M.GS.notes.slice() })); check('dann Busnacht, Dose, Angebot der Nacht', s.phase === 'k2_fin_n' && s.notes.indexOf('f2_busnight') >= 0 && s.notes.indexOf('f2_tickets') >= 0, s.phase);
  // (7) Hinweise
  const hs = await D.ev(() => ['m1b', 'm1b2', 'f2', 'f3', 'f4', 'f5', 'f5b', 'f6b', 'f7', 'f8', 'e1'].filter(id => { const h = M.HINTS_K2.find(x => x.id === id); return !h || !h.s || h.s.length !== 4; }));
  check('Hinweisthemen in vier Stufen', !hs.length, hs.join(','));
  // (8) Fehler
  const errs = (D.errors || []).filter(e => !/Kunst fehlt|Spot fehlt/.test(e)); check('keine JS-Fehler', !errs.length, errs.slice(0, 3).join(' | '));
  return { ok: all, detail: out.join('; ') };
} };

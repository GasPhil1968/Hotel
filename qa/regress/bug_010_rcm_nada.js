// BUG-010 (ANALYSE_GILBERT.md, K2-B01): Kapitel 2, Finale. Damals lag die Rotkreuz-Nachricht nach dem Aufbrechen des Wärmefachs ungelesen im
// Inventar; gab man sie so Nada, war das Kapitelende nicht mehr erreichbar.
// Kanon 11/2026 (design/K2_UMBAU.md): Im Wärmefach liegt jetzt Markos Schülerkarte; Nada und die Rotkreuz-Nachricht gibt es in Kapitel 2 nicht mehr.
// Geprüft: (1) nach dem Aufbrechen ist die Karte im Inventar und gelesen (Notiz f2_karta); (2) ein älterer Stand in Nadas Wohnung, mit
// Rotkreuz-Nachricht im Inventar und schon an Nada gegeben, wird beim Laden umgeschrieben (Hausflur, Karte statt Nachricht, kein Nada-Schalter);
// (3) das Kapitel endet regulär.
const { open } = require('../vmdriver'); const C = require('../lib/common');
module.exports = { id: 'BUG-010', title: 'K2-Finale: Fund im Wärmefach wird gleich gelesen; alte Stände mit Rotkreuz-Nachricht und Nadas Wohnung laden weiter', async run(html) {
  const D = await open({ seed: 4, html }); await D.ev(() => { window.__QA_CHAINED = true; M.__speechLog = []; }); await C.tapTitle(D, 'Kapitel 2: Sarajevo'); await C.tapTitle(D, 'Platz 1');
  const snap = () => D.ev(() => ({ inv: M.GS.inv.slice(), notes: M.GS.notes.slice(), flags: JSON.parse(JSON.stringify(M.GS.flags)), room: M.API.room && M.API.room.id, rules: M.GS.flags['k2.rules'] }));
  let res = null; const a0 = D.act;
  D.act = async (verb, id, item) => { const out = await a0(verb, id, item);
    if (!res && verb === 'use' && id === 'compartment') { res = {}; const s = await snap(); res.found = s.inv.indexOf('karta_m') >= 0 && s.notes.indexOf('f2_karta') >= 0;
      await D.ev(() => { localStorage.setItem('mala.qa10b', JSON.stringify({ sv: 2, kind: 'auto', GS: JSON.parse(JSON.stringify(M.GS)), at: Date.now() })); });
      // (2) älterer Stand: in Nadas Wohnung, Nachricht gelesen und Nada gegeben, Regelversion fehlt
      await D.ev(() => { const G = JSON.parse(JSON.stringify(M.GS)); delete G.flags['k2.rules']; G.inv = G.inv.filter(i => i !== 'karta_m').concat(['rcm']); G.notes = G.notes.filter(n => n !== 'f2_karta').concat(['f2_rcm', 'f2_postcard', 'f2_cameback']);
        delete G.flags['k2.f2.karta']; G.flags['k2.f2.rcmRead'] = true; G.flags['k2.epi.nada'] = true; G.pos.marko = { room: 'stan', x: 160, y: 120, f: 'R' }; G.pos.mala = { room: 'stan', x: 146, y: 118, f: 'R' }; G.active = 'marko';
        localStorage.setItem('mala.qa10', JSON.stringify({ sv: 2, kind: 'auto', GS: G, at: Date.now() })); return M.E.loadKey('mala.qa10'); }); await D.settle();
      const s2 = await snap(); res.old = s2; res.rescue = s2.rules === 2 && s2.room === 'haustor' && s2.inv.indexOf('karta_m') >= 0 && s2.inv.indexOf('rcm') < 0 && s2.notes.indexOf('f2_karta') >= 0 && !s2.notes.some(n => /f2_rcm|f2_postcard|f2_cameback/.test(n)) && !s2.flags['k2.epi.nada'];
      await D.ev(() => M.E.loadKey('mala.qa10b')); await D.settle(); }
    return out; };
  const r = await C.runPath('walkthrough2', D, {});
  if (!res) return { ok: false, detail: 'Stelle nicht erreicht: ' + r.err };
  return { ok: res.found && res.rescue && r.ok, detail: 'Karte gefunden und gelesen=' + res.found + '; alter Stand umgeschrieben=' + res.rescue + (res.rescue ? '' : ' ' + JSON.stringify({ room: res.old.room, inv: res.old.inv })) + '; Kapitel ' + (r.ok ? 'bis zum Ende gespielt' : 'abgebrochen: ' + r.err) };
} };

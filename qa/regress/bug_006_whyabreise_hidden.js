// BUG-006: Kapitel 2, Finale: Ein Schluss des Finales war über die Oberfläche nicht ziehbar, weil eine der beiden Notizen schon als erledigt galt
// und in Notizliste und Auswahl fehlte (damals m2_split_register für „Darum steht bei Abreise nichts“).
// Kanon 11/2026 (design/K2_UMBAU.md): Der Finalschluss mit dem Register heißt jetzt „Die Achtundvierzigste“ (f2_girl + m2_split_register, ersatzweise
// f2_log + m2_split_register). Geprüft: beide Notizen sind sichtbar, wenn die Musterlösung den Schluss zieht, und das Kapitel endet regulär.
const { open } = require('../vmdriver'); const C = require('../lib/common');
module.exports = { id: 'BUG-006', title: 'K2-Finale: „Die Achtundvierzigste“ ist mit sichtbaren Notizen ziehbar', async run(html) {
  const D = await open({ seed: 2, html }); await D.ev(() => { window.__QA_CHAINED = true; M.__speechLog = []; }); await C.tapTitle(D, 'Kapitel 2: Sarajevo'); await C.tapTitle(D, 'Platz 1');
  let res = null; const c0 = D.combine;
  D.combine = async (a, b) => { if (!res && a === 'f2_girl' && b === 'm2_split_register') { res = await D.ev(() => { const L = M.E.nbOpen(false); const ok1 = L.indexOf('f2_girl') >= 0 && L.indexOf('m2_split_register') >= 0; const ok2 = L.indexOf('f2_log') >= 0 && L.indexOf('m2_split_register') >= 0; return { ok1, ok2, list: L }; }); } return c0(a, b); };
  const r = await C.runPath('walkthrough2', D, {});
  if (!res) return { ok: false, detail: 'Stelle nicht erreicht: ' + r.err };
  return { ok: (res.ok1 || res.ok2) && r.ok, detail: 'im Finale sichtbar: Weg 1 (girl+register)=' + res.ok1 + ', Weg 2 (log+register)=' + res.ok2 + '; Kapitel ' + (r.ok ? 'bis zum Ende gespielt' : 'abgebrochen: ' + r.err) };
} };

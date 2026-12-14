// BUG-006: Kapitel 2, Finale: Ein Schluss des Finales war über die Oberfläche nicht ziehbar, weil eine der beiden Notizen schon als erledigt galt
// und in Notizliste und Auswahl fehlte (damals m2_split_register für „Darum steht bei Abreise nichts“).
// Kanon 11/2026 (design/K2_UMBAU.md): Der Finalschluss mit dem Register heißt jetzt „Die Achtundvierzigste“ (f2_girl + m2_split_register, ersatzweise
// f2_log + m2_split_register). Seit 12/2026 (design/SCHLUESSE.md) zieht Marko diesen Schluss selbst. Geprüft: Wenn die Musterlösung dort ankommt,
// ist „Die Achtundvierzigste“ ohne Zutun da (oder entsteht beim Aufruf), und das Kapitel endet regulär.
const { open } = require('../vmdriver'); const C = require('../lib/common');
module.exports = { id: 'BUG-006', title: 'K2-Finale: „Die Achtundvierzigste“ entsteht von selbst', async run(html) {
  const D = await open({ seed: 2, html }); await D.ev(() => { window.__QA_CHAINED = true; M.__speechLog = []; }); await C.tapTitle(D, 'Kapitel 2: Sarajevo'); await C.tapTitle(D, 'Platz 1');
  let res = null; const c0 = D.combine;
  D.combine = async (a, b) => { if (!res && a === 'f2_girl' && b === 'm2_split_register') { await D.page.waitForTimeout(1500); res = await D.ev(() => ({ auto: M.GS.notes.indexOf('f2_bus') >= 0 && !!M.GS.flags['auto.f2_bus'], q: !!M.questionFor('f2_bus') })); } return c0(a, b); };
  const r = await C.runPath('walkthrough2', D, {});
  if (!res) return { ok: false, detail: 'Stelle nicht erreicht: ' + r.err };
  return { ok: res.auto && !res.q && r.ok, detail: 'im Finale von selbst gezogen=' + res.auto + '; Kapitel ' + (r.ok ? 'bis zum Ende gespielt' : 'abgebrochen: ' + r.err) };
} };

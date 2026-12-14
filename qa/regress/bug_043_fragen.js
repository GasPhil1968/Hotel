// BUG-043 (Spielerkritik 12/2026, design/SCHLUESSE.md): Schlüsse durch Kombinieren waren „Errate, was der Designer denkt“.
// Jetzt: 13 Fragen mit Lückensatz im Notizbuch (Reiter „Fragen“), alle anderen Schlüsse zieht Marko von selbst.
// (1) Daten: jede Frage hat ihre Zielnotiz, mindestens ein gültiges Paar und genau zwei Lücken (auch übersetzt, Kapitel 1).
// (2) Kapitel 1, „Hatte Ivka wirklich niemanden?“: Frage sichtbar; falsches Paar gibt die alte Antwort und keinen Schluss; das richtige Paar löst sie.
//     Marko sagt den Satz zum Schluss nach dem Schließen des Notizbuchs.
// (3) Im Reiter „Offen“ entsteht durch zwei Tipps kein Schluss mehr.
// (4) Automatisch: „Foto: die ANKICA“ + „21:40: die ANKICA kentert“ → „Beide auf der ANKICA“, ohne Zutun, mit Markos Satz.
// (5) Fragen laufen nie von selbst: „Das Boot um sieben“ + „Die Fähre fiel aus“ bleibt offen.
// (6) Kapitel 3: das Ordnen der Nacht startet nicht von selbst; Marko verweist einmal auf Zlatas Küchentisch. (7) Keine JS-Fehler.
const { open } = require('../vmdriver'); const FX = require('./fixtures/lib');
module.exports = { id: 'BUG-043', title: 'Schlüsse: 13 Fragen mit Lückensatz, alles andere zieht Marko selbst', async run(html) {
  const D = await open({ seed: 43, html, turbo: 25 }); const out = []; let ok = true;
  const ck = (c, m) => { if (!c) ok = false; out.push((c ? '' : 'FEHL ') + m); };
  const poll = async (fn, ms) => { for (let t = 0; t < ms; t += 50) { if (await D.ev(fn)) return true; await D.page.waitForTimeout(50); } return false; };
  const calm = () => poll(() => { const E = M.E; if (E.speech) E.endSpeech(); return E.screen === 'game' && !E.busy && !E.dlg && !E.speech && !E.transitioning; }, 60000);
  const wait = (ms) => D.page.waitForTimeout(ms);
  // (1) Daten
  const dat = await D.ev(() => M.QUESTIONS.map(q => { const pairs = M.questionPairs(q.to), gaps = M.questionParts(q).filter(p => p.gap !== undefined).length;
    let gb = 2; if (M.I18N.bhs && M.I18N.bhs[q.s]) gb = (M.I18N.bhs[q.s].match(/\[[^\]]+\]/g) || []).length;
    return { to: q.to, note: !!M.NOTES[q.to], pairs: pairs.length, gaps, gb }; }));
  ck(dat.length === 13, 'dreizehn Fragen (' + dat.length + ')');
  const badDat = dat.filter(x => !x.note || !x.pairs || x.gaps !== 2 || x.gb !== 2);
  ck(!badDat.length, 'jede Frage: Zielnotiz, gültiges Paar, zwei Lücken' + (badDat.length ? ' (' + JSON.stringify(badDat) + ')' : ''));
  // (2) Kapitel 1: Ivka
  await FX.load(D, 'k1_09_ivka.json', { addNotes: ['pro_list'] }); await calm();
  const v = await D.ev(() => M.questionsVisible().map(q => q.to + ':' + M.questionState(q)));
  ck(v.indexOf('pro_people:open') >= 0, 'Frage „Hatte Ivka wirklich niemanden?“ offen (' + v.join(',') + ')');
  await D.ev(() => { M.E.openNotes(); }); await wait(200);
  const tab0 = await D.ev(() => M.E.nbQState().tab); ck(tab0 === 'q', 'Notizbuch öffnet bei neuer Frage auf „Fragen“ (' + tab0 + ')');
  await D.ev(() => M.E.nbQuestion('pro_people'));
  const c0 = await D.ev(() => M.E.nbQState().cands); ck(c0.indexOf('pro_list') >= 0 && c0.indexOf('pro_noone') >= 0, 'Auswahl enthält die passenden Notizen (' + c0.join(',') + ')');
  await D.ev(() => M.E.nbQTap('qc:pro_noone')); await D.ev(() => M.E.nbQTap('qc:pro_knit')); await D.ev(() => M.E.nbQTap('qchk'));
  const w = await D.ev(() => ({ s: M.E.nbQState(), has: M.GS.notes.indexOf('pro_people') >= 0 }));
  ck(!w.has && /Ivka selbst geschrieben/.test(w.s.msg || ''), 'falsches Paar: alte Antwort, kein Schluss (' + (w.s.msg || '') + ')');
  await D.ev(() => M.E.nbQTap('qg:1')); await D.ev(() => M.E.nbQTap('qg:1')); await D.ev(() => M.E.nbQTap('qc:pro_list')); await D.ev(() => M.E.nbQTap('qchk'));
  const r = await D.ev(() => ({ has: M.GS.notes.indexOf('pro_people') >= 0, pair: M.GS.flags['q.pair.pro_people'], st: M.questionState(M.questionFor('pro_people')) }));
  ck(r.has && r.st === 'done' && r.pair && r.pair.indexOf('pro_list') >= 0, 'richtiges Paar löst die Frage (' + JSON.stringify(r) + ')');
  await D.ev(() => { M.__speechLog = []; M.E.closeOverlay(null); }); await wait(600); await calm();
  const said2 = await FX.said(D); ck(/Verwandte gezählt/.test(said2), 'Marko sagt den Schluss nach dem Schließen (' + said2.slice(0, 90) + ')');
  // (3) Offen: zwei Tipps verbinden nichts mehr
  await FX.load(D, 'k1_09_ivka.json', { addNotes: ['pro_list'] }); await calm();
  await D.ev(() => { M.E.openNotes(); M.E.nbTab('open'); }); await wait(150);
  const rows = await D.ev(() => (M.E.overlay.lay.rows || []).map(x => [x.id, x.r[0] + 4, x.r[1] + 4]));
  const tapRow = (id) => { const x = rows.find(q => q[0] === id); return x ? D.ev(([a, b]) => M.E.nbTapAt(a, b), [x[1], x[2]]) : null; };
  const hasTap = rows.length >= 2;
  if (hasTap) { await tapRow('pro_noone'); await tapRow('pro_list'); }
  const r3 = await D.ev(() => M.GS.notes.indexOf('pro_people') >= 0);
  ck(!r3, 'Reiter „Offen“: zwei Tipps ergeben keinen Schluss' + (hasTap ? '' : ' (ohne Tipp-Zugang nur Zustand geprüft)'));
  await D.ev(() => M.E.closeOverlay(null)); await calm();
  // (4) automatisch
  await FX.load(D, 'k1_29_mole.json', { addNotes: ['c1_ankica', 'c1_capsized'], delNotes: ['c1_aboard', 'c1_came'] }); await D.ev(() => { M.__speechLog = []; });
  await poll(() => M.GS.notes.indexOf('c1_aboard') >= 0, 30000); await wait(300); await calm();
  const a = await D.ev(() => ({ has: M.GS.notes.indexOf('c1_aboard') >= 0, flag: !!M.GS.flags['auto.c1_aboard'] })); const said4 = await FX.said(D);
  ck(a.has && a.flag && /Dasselbe/.test(said4), 'automatisch: „Beide auf der ANKICA“, Marko sagt es (' + said4.slice(0, 80) + ')');
  // (5) Fragen nie automatisch
  await FX.load(D, 'k1_29_mole.json', { addNotes: ['c1_boat7', 'c1_ferry'], delNotes: ['c1_came', 'c1_aboard', 'c1_ankica'] }); await calm(); await wait(2500); await calm();
  const q5 = await D.ev(() => ({ has: M.GS.notes.indexOf('c1_came') >= 0, st: M.questionState(M.questionFor('c1_came')) }));
  ck(!q5.has && q5.st === 'open', 'Frage „Wie ist Tonći gekommen?“ bleibt offen (' + JSON.stringify(q5) + ')');
  ck(await D.ev(() => M.TA.combine('c1_boat7', 'c1_ferry').then(r => r.ok && M.GS.notes.indexOf('c1_came') >= 0)), 'Testzugang: combine löst die Frage weiterhin');
  // (6) Kapitel 3: das Ordnen
  await FX.load(D, 'k3_069_lichtfolge.json', { addNotes: ['a3_lightseq', 'v3_part1'], delNotes: ['a3_lightroom'], delFlags: ['k3.d3.order'] }); await D.ev(() => { M.__speechLog = []; });
  await wait(2500); await calm(); await wait(1500); await calm();
  const o = await D.ev(() => ({ ov: M.E.overlay && M.E.overlay.kind, has: M.GS.notes.indexOf('a3_lightroom') >= 0, f: !!M.GS.flags['auto.say.a3_lightseq+v3_part1'] })); const said6 = await FX.said(D);
  ck(o.ov !== 'arrange' && !o.has && (o.f ? /Küchentisch/.test(said6) : true), 'K3: Ordnen startet nicht von selbst' + (o.f ? ', Hinweis auf den Küchentisch' : '') + ' (' + JSON.stringify(o) + ')');
  // (7)
  const errs = (D.errors || []).filter(e => !/^console\.error: .*Kunst fehlt/.test(e)); ck(!errs.length, 'keine JS-Fehler' + (errs.length ? ' (' + errs.slice(0, 3).join(' | ') + ')' : ''));
  return { ok, detail: out.join('; ') };
} };

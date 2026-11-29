// BUG-040 (design/KANON_MALA.md, design/UMBAU_VERTRAG.md, Kanon 11/2026): Kapitel 4 nach dem neuen Kanon.
// Mala und Marko waren keine Kinderfreunde; Malas Name (Lana Delić) und ihre Mutter (Nada) sind in Kapitel 4 unbekannt.
// (1) Die ganze Musterlösung (QA-Pfad walkthrough4): im Sprechprotokoll fällt kein „Lana“, „Nada“, „vom Neunten“ und kein „Mali“ als Anrede.
// (2) Frau Kolars Anruf enthält die Saat für Kapitel 5: „Zuerst dachten wir, er heißt Delić. Bei ihm lagen zwei Flaschen mit diesem Namen.“
// (3) Der Prolog endet erst mit Mostar (k4.p.mostar, Notiz u4_grab „Ein Grab ohne Namen“), nicht mehr mit Lana.
// (4) Wiesn: Papa hat Ana 1990 die Straßenbahn gemalt (Nachhall „Die gelben Stiefel“, z4_stiefel), Ana hat sie noch.
// (5) Alte Spielstände (Fixtures mit k4_c_lana, u4_klopfen, k4.p.lana) werden beim Laden umgestellt (k4.rules 2) und bleiben spielbar.
// (6) keine JS-Fehler.
const { open } = require('../vmdriver'); const FX = require('./fixtures/lib'); const C = require('../lib/common');
module.exports = { id: 'BUG-040', title: 'K4: Kanon 11/2026 (keine Lana/Nada, Kolars „Delić“, Prolog mit Mostar, Papas Straßenbahn, alte Stände umgestellt)', async run(html) {
  const D = await open({ seed: 40, html }); const out = []; let all = true;
  const check = (name, ok, extra) => { out.push(name + '=' + ok + (ok || !extra ? '' : ' (' + extra + ')')); if (!ok) all = false; };
  // (1)–(4) die ganze Musterlösung, das Protokoll wird mitgeschrieben
  await C.tapTitle(D, 'Kapitel 4: München'); await C.tapTitle(D, 'Platz 1');
  const LOG = []; let last = 0; const snaps = {};
  const grab = async () => { const L = await D.ev(() => (M.__speechLog || []).map(x => x[1])); if (L.length < last) last = 0; for (let i = last; i < L.length; i++) LOG.push(L[i]); last = L.length; };
  const r = await C.runPath('walkthrough4', D, {}, null, { afterStep: async (l) => { await grab();
    if (/^Mama kommt heim/.test(l) && !snaps.pro) snaps.pro = await D.ev(() => { const G = JSON.parse(JSON.stringify(M.GS)); const yes = M.k4DayDone(Object.assign({}, G, { phase: 'k4_pro' })); delete G.flags['k4.p.mostar']; const no = M.k4DayDone(Object.assign({}, G, { phase: 'k4_pro' })); return { mo: !!M.GS.flags['k4.p.mostar'], grab: M.GS.notes.indexOf('u4_grab') >= 0, yes, no }; });
    if (/^Spaziergang mit Ana/.test(l) && !snaps.wiesn) snaps.wiesn = await D.ev(() => ({ st: M.GS.notes.indexOf('z4_stiefel') >= 0, dr: !!M.GS.flags['k4.d1.drawing'], walk: !!M.GS.flags['k4.d1.walk'] })); } });
  await grab();
  check('Musterlösung bis zum Abspann', r.ok, r.err);
  const bad = LOG.filter(t => /\b(Lana|Nada|Nadas)\b|vom Neunten|\bMali\b|Mala i Mali/.test(t));
  check('kein „Lana“, „Nada“, „vom Neunten“, „Mali“ in ' + LOG.length + ' Zeilen', LOG.length > 500 && !bad.length, bad.slice(0, 3).join(' | '));
  check('Kolar: „Zuerst dachten wir, er heißt Delić“', LOG.some(t => /Zuerst dachten wir, er heißt Delić\. Bei ihm lagen zwei Flaschen mit diesem Namen/.test(t)));
  check('Saaten: „Ich kenne die Stimme“, „Du hattest noch die hohe“, „Jemand hat mich festgehalten“', LOG.some(t => /Ich kenne die Stimme/.test(t)) && LOG.some(t => /Du hattest noch die hohe/.test(t)) && LOG.some(t => /Jemand hat mich festgehalten/.test(t)));
  check('Klopfen um 11:10 ohne Wiedererkennen', LOG.some(t => /Zweimal kurz, einmal lang/.test(t)) && LOG.some(t => /Ich weiß auch nicht, für wen/.test(t)));
  const p = snaps.pro || {}; check('Prolog endet erst mit Mostar', p.mo && p.grab && p.yes === true && p.no === false && LOG.some(t => /Dann hat sie wenigstens eins/.test(t)), JSON.stringify(p));
  const wz = snaps.wiesn || {}; check('Wiesn: Papas Straßenbahn', wz.st && wz.dr && wz.walk && LOG.some(t => /Papa hat dir eine Straßenbahn gemalt/.test(t)) && LOG.some(t => /Die nächste nimmt dich mit/.test(t)), JSON.stringify(wz));
  check('Epilog: Dragicas Dose voll zurück, Kolars SMS aus Skela', LOG.some(t => /Dragica wartet auch/.test(t)) && LOG.some(t => /Bring sie ihr zurück\. Voll/.test(t)) && LOG.some(t => /Skela: Exhumierung am zehnten Januar/.test(t)));
  const c4 = await D.ev(() => JSON.parse(localStorage.getItem('mala.c4end') || 'null'));
  check('mala.c4end mit allen Schlüsseln (nada = Dose voll zurück)', !!c4 && ['sample', 'sample2', 'kurve', 'slippers', 'nada', 'fake', 'davor', 'consent2'].every(k => k in c4) && c4.nada === true, JSON.stringify(c4));
  // (5) alte Stände (Fixtures aus der Zeit vor dem Umbau), nach der Musterlösung geladen
  for (const fx of ['k4_012_kaffee.json', 'k4_018_wiesn.json', 'k4_060_nach_versuch1.json']) {
    await FX.load(D, fx, {}); await D.settle();
    const m = await D.ev(() => ({ r: M.GS.flags['k4.rules'], ph: M.GS.phase, mo: !!M.GS.flags['k4.p.mostar'], la: M.GS.flags['k4.p.lana'], n: M.GS.notes.filter(n => /^(k4_c|u4)_/.test(n)) }));
    const okm = m.r === 2 && m.n.indexOf('k4_c_grab') >= 0 && !m.n.some(n => /lana|klopfen/.test(n)) && m.la === undefined && (m.ph === 'k4_pro' || (m.mo && m.n.indexOf('u4_grab') >= 0));
    check('alter Stand ' + fx.replace('.json', '') + ' umgestellt', okm, JSON.stringify(m));
  }
  // alter Stand am Christtag: die Wiesn läuft mit dem neuen Ablauf (Foto, Nachhall, Straßenbahn)
  await FX.load(D, 'k4_018_wiesn.json', {}); await D.settle();
  await D.ev(() => { M.__speechLog = []; }); await D.act('talk', 'ana'); await D.choose('Zeigst du mir'); await D.drain();
  const w = await D.ev(() => ({ st: M.GS.notes.indexOf('z4_stiefel') >= 0, opts: (M.E.dlg && M.E.dlg.opts.map(o => o.t)) || [] }));
  await D.choose('Papa hat dir eine Straßenbahn'); await D.drain(); for (let i = 0; i < 6; i++) { const s = await D.st(); if (!s.dlg) break; if (s.dlg.some(t => /Ich weiß es eben/.test(t))) await D.choose('Ich weiß es eben'); else break; await D.drain(); }
  const wt = await FX.said(D); await FX.closeMenu(D); await D.drain();
  check('alter Stand: Wiesn mit Papas Straßenbahn', w.st && w.opts.some(t => /Papa hat dir eine Straßenbahn/.test(t)) && /Ein Mann mit Schnurrbart|Und dein Vater/.test(wt) && /Die habe ich noch/.test(wt) && !/Lana|Nada/.test(wt), wt.slice(0, 200));
  const errs = (D.errors || []).filter(e => !/^console\.error: .*Kunst fehlt/.test(e)); check('keine JS-Fehler', !errs.length, errs.slice(0, 3).join(' | '));
  return { ok: all, detail: out.join('; ') };
} };

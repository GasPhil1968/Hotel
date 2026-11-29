// BUG-011 (ANALYSE_GILBERT.md K5-B04, K5-B02, K5-B01, Muster 7):
// (1) Nach einem Abschnittswechsel aus einem Gespräch heraus blieb das alte Menü offen (Nedžads Optionen in Nadas Wohnung).
// (2) „Ein Vorschlag“ stand ohne „Zwei Hälften“ im Menü und wurde abgelehnt; der Hinweis riet genau dazu (Schleife).
// (3) Plausible Paare bekamen Pool-Sätze, fallübergreifende sogar „nicht ineinanderschieben“. Seit dem Kanon 11/2026 (design/K5_ENTHUELLUNG.md)
//     gibt es die Kette „Wem gehören die Fahrscheine?“ nicht mehr; geprüft werden die Beinahe-Treffer der neuen Ketten (Flaschen, Senada).
const { open } = require('../vmdriver'); const FX = require('./fixtures/lib');
module.exports = { id: 'BUG-011', title: 'K5: kein Menü nach Abschnittswechsel; Vorschlag erst mit „Zwei Hälften“; Beinahe-Treffer (Flaschen, Senada)', async run(html) {
  const D = await open({ seed: 11, html }); const out = [];
  // (1) Brauerei schon erledigt, dann Nedžad „Nadas Tafel …“ → Abend; danach darf kein Menü Nedžads mehr offen sein
  await FX.load(D, 'k5n_021_brauerei.json', { addNotes: ['b5_reihe'], delNotes: ['s5_frist'], pos: 'kazandziluk5' }); await D.settle();
  await D.act('talk', 'nedzad'); await D.choose('Nadas Tafel');
  for (let i = 0; i < 40; i++) { const s = await D.settle(120000); if (s.overlay && !s.dlg) { await D.ev(() => M.TA.closeOverlay()); continue; } break; }
  const s1 = await D.ev(() => ({ phase: M.GS.phase, room: M.API.room && M.API.room.id, dlg: M.E.dlg ? M.E.dlg.opts.map(o => o.t) : [] }));
  const ok1 = s1.phase === 'k5_n1' && !s1.dlg.some(t => /Stemmeisen|Bis später, Nedžad/.test(t)); out.push('Menü nach Abendwechsel weg=' + ok1 + ' (' + s1.room + ', ' + JSON.stringify(s1.dlg) + ')');
  // (2) Beide Sätze gesagt, „Zwei Hälften“ fehlt: kein Vorschlag, Hinweis zeigt aufs Notizbuch; mit dem Schluss ist der Vorschlag da
  await FX.load(D, 'k5n_050_zwei_namen.json', { delFlags: ['k5.s.agreed'], delNotes: ['s5_teile'], pos: 'stanb5' }); await D.settle();
  await D.act('talk', 'nada'); await D.until(s => s.dlg, 20000, 'Nadas Menü'); const m1 = await D.ev(() => M.E.dlg.opts.map(o => o.t)); await FX.closeMenu(D); await D.drain();
  const hint = await D.ev(() => { const h = M.hintsOpen(M.GS).find(x => x.id === 'h5j'); return h ? M.hintText(h, 3, M.GS, 'marko') : ''; });
  const c = await D.ev(() => M.TA.combine('s5_beide', 's5_brett'));
  await D.act('talk', 'nada'); await D.until(s => s.dlg, 20000, 'Nadas Menü'); const m2 = await D.ev(() => M.E.dlg.opts.map(o => o.t)); await FX.closeMenu(D); await D.drain();
  const ok2 = !m1.some(t => /Ein Vorschlag/.test(t)) && /Notizbuch/.test(hint) && c && c.ok && m2.some(t => /Ein Vorschlag/.test(t)); out.push('Vorschlag erst mit Zwei Hälften, Hinweis aufs Notizbuch=' + ok2);
  // (3) Flaschen und Senada: plausible Paare zeigen auf das fehlende Stück; fallfremde Absage neutral
  await FX.load(D, 'k5n_040_hamdija_weg.json', { addNotes: ['b5_amra', 'b5_kovaci'] }); await D.settle();
  const r = await D.ev(async () => ({ hand: await M.TA.combine('b5_flaschen', 'b5_hand'), dorf: await M.TA.combine('b5_amra', 'b5_kovaci'), liste: await M.TA.combine('b5_amra', 'b5_liste'), quer: await M.TA.combine('f5_page', 's5_brett') }));
  const t = (x) => (x && x.t) || '';
  const ok3 = /Der Tag an der Brauerei/.test(t(r.hand)) && /Hausbuch/.test(t(r.dorf)) && /Hajra/.test(t(r.liste)) && !/ineinanderschieben|verschiedene Geschichten/.test(t(r.quer)); out.push('Beinahe-Treffer und neutrale Absage=' + ok3 + ' („' + t(r.quer) + '“)');
  return { ok: ok1 && ok2 && ok3, detail: out.join('; ') };
} };

// BUG-014 (ANALYSE_GILBERT.md K2-B04, K2-B03, K2-B02):
// (1) Emina ging nur, wenn Mala ein zweites Mal lauschte (unsichtbarer Auslöser). Jetzt geht sie beim nächsten Betreten sichtbar.
// (2) Ein Schluss muss auf mehreren Wegen gehen. Damals „Lana Delić?“; seit dem Kanon 11/2026 (design/K2_UMBAU.md) gibt es ihn nicht mehr.
//     Jetzt: „Da habe ich gewohnt“ (Alipašino Polje) über Foto + Rades Uhr oder über die alte Haltestelle + Rades Uhr, und erst dann ist Alipašino frei.
// (3) Ältere Stände: Fall 3 beendet → der Karton öffnet sich ohne Notizbuch-Schloss (auch aus einem Stand der alten Fassung).
const { open } = require('../vmdriver'); const FX = require('./fixtures/lib');
module.exports = { id: 'BUG-014', title: 'K2: Emina geht sichtbar; „Da habe ich gewohnt“ auf zwei Wegen; Karton ohne Notizbuch-Schloss', async run(html) {
  const D = await open({ seed: 14, html }); const out = [];
  // (1) Brief korrigiert, Halid-Versteck bekannt, Emina noch da: von der Kula in die Kafana
  await FX.load(D, 'k2_22_kafana.json', { delNotes: ['s1_away'], delFlags: ['k2.s1.eminaAway'], pos: 'kula' }); await D.settle();
  await D.exit('kafana_door'); await D.drain();
  const s1 = await D.ev(() => ({ away: !!M.GS.flags['k2.s1.eminaAway'], room: M.API.room.id })); const t1 = await FX.said(D);
  const ok1 = s1.room === 'kafana' && s1.away && /Tante Sabira/.test(t1); out.push('Emina geht beim Betreten=' + ok1);
  // (2) Wege zu „Da habe ich gewohnt“
  await FX.load(D, 'k2_22_kafana.json', { addNotes: ['m2_clocktower'], delNotes: ['m2_marko7', 'm2_stop'] }); await D.settle();
  const n0 = await D.ev(() => !!M.GS.map.neboder);
  const a = await D.ev(() => M.TA.combine('m2_photo', 'm2_clocktower')); const n1 = await D.ev(() => !!M.GS.map.neboder);
  await FX.load(D, 'k2_22_kafana.json', { addNotes: ['m2_stop', 'm2_clocktower'], delNotes: ['m2_marko7'] }); await D.settle();
  const b = await D.ev(() => M.TA.combine('m2_stop', 'm2_clocktower')); const n2 = await D.ev(() => !!M.GS.map.neboder);
  const ok2 = !n0 && a && a.ok && a.to === 'm2_marko7' && n1 && b && b.ok && b.to === 'm2_marko7' && n2;
  out.push('vorher zu=' + !n0 + ', Foto+Uhr=' + !!(a && a.ok) + '/frei=' + n1 + ', Haltestelle+Uhr=' + !!(b && b.ok) + '/frei=' + n2);
  // (3) Finale, älterer Stand: Karton öffnen
  await FX.load(D, 'k2_58_finale.json', { addInv: ['karton'], delFlags: ['k2.f2.opened'] }); await D.settle();
  await D.item('open', 'karton'); await D.drain();
  const s3 = await D.ev(() => ({ photo: M.GS.inv.indexOf('photo_full') >= 0, note: M.GS.notes.indexOf('f2_photo') >= 0, opened: !!M.GS.flags['k2.f2.opened'] }));
  const ok3 = s3.photo && s3.note && s3.opened; out.push('Karton ohne Notizbuch-Schloss=' + ok3);
  return { ok: ok1 && ok2 && ok3, detail: out.join('; ') };
} };

// Ortsgalerie für das Grafik-Audit: verketteter Durchlauf K1→K5 in der Node-VM; von jedem Ort (je Tageszeit) wird das erste
// ruhige Bild nach dem Betreten gespeichert – ohne Sprechblase, Menü, Overlay oder Abblende. Unskaliert 320×200 (Szene = obere 144 Zeilen).
//   node design/tools/ortsgalerie.js OUTDIR [--max-ch 5]
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.join(__dirname, '..', '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'design', 'evidence', 'orte')); fs.mkdirSync(OUT, { recursive: true });
const MAXCH = +((process.argv.indexOf('--max-ch') > 0 && process.argv[process.argv.indexOf('--max-ch') + 1]) || 5);
const { open, writePNG } = require(path.join(ROOT, 'qa', 'vmdriver')); const C = require(path.join(ROOT, 'qa', 'lib', 'common'));
const seen = {}, log = []; let cur = null, since = 0;
function onFrame(M, t) {
  const E = M.E; if (!E || E.screen !== 'game' || !E.room) { cur = null; return; }
  const key = E.room.id + '|' + (M.GS.tod || '') + '|' + (M.GS.active || '');
  if (key !== cur) { cur = key; since = t; return; }
  if (seen[key] || t - since < 1500) return;
  if (E.speech || E.dlg || E.overlay || E.menu || E.fade || E.pop) return;
  seen[key] = 1; const f = Object.keys(seen).length.toString().padStart(3, '0') + '_' + key.replace(/\|/g, '_') + '.png';
  writePNG(path.join(OUT, f), M); log.push({ file: f, room: E.room.id, tod: M.GS.tod, active: M.GS.active, phase: M.GS.phase, w: E.room.w || 320 });
}
(async () => {
  const D = await open({ seed: 1, onFrame });
  await D.ev(() => { window.__QA_CHAINED = true; });
  await C.tapTitle(D, 'Kapitel 1: Split'); await C.tapTitle(D, 'Platz 1');
  for (let ch = 1; ch <= MAXCH; ch++) {
    const r = await C.runPath(ch === 1 ? 'walkthrough' : 'walkthrough' + ch, D, {});
    console.log('K' + ch + (r.ok ? ' ok' : ' Abbruch: ' + r.err) + ', Orte bisher ' + log.length);
    if (!r.ok || ch === MAXCH) break;
    await C.waitTitleNext(D); await C.tapTitle(D, 'Weiter mit Kapitel ' + (ch + 1));
  }
  fs.writeFileSync(path.join(OUT, 'orte.json'), JSON.stringify(log, null, 1)); console.log('Bilder: ' + log.length);
})().catch(e => { console.error(e); process.exit(1); });

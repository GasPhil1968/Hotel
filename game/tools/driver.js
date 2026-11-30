// Gemeinsame Helfer für automatische Durchläufe (Playwright)
const { chromium } = require('playwright');
const path = require('path');
// Aufnahme (für Videos eines ganzen Kapitels): MALA_REC=<datei.webm> schneidet Spielbild und Ton mit (MediaRecorder, Teile werden laufend
// in die Datei geschrieben), MALA_TURBO=<faktor> setzt die Spielgeschwindigkeit (1 = wie gespielt), MALA_KINO=1 zeigt die Zwischenfilme.
const REC = process.env.MALA_REC || null;
// bei langsamerem Spiel (MALA_TURBO unter 25) wachsen alle Wartezeiten der Durchläufe mit, sonst brechen sie mitten in einer Szene ab
const SLOW = process.env.MALA_TURBO ? Math.max(1, 25 / Math.max(0.1, +process.env.MALA_TURBO)) : 1;
async function open(opts = {}) {
  const browser = await chromium.launch(REC ? { args: ['--autoplay-policy=no-user-gesture-required'] } : {});
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', e => errors.push('PAGEERROR ' + e.message + '\n' + (e.stack || '')));
  page.on('console', m => { if (m.type() === 'error') errors.push('console.error: ' + m.text()); });
  await page.goto('file://' + (process.env.MALA_HTML || path.join(__dirname, '..', '..', 'web', 'index.html')));
  await page.waitForTimeout(200);
  await page.evaluate((t) => { M.TEST = true; M.TURBO = t; try { localStorage.clear(); } catch (e) {} }, process.env.MALA_TURBO ? +process.env.MALA_TURBO : (opts.turbo || 10));
  if (process.env.MALA_KINO) await page.evaluate(() => { M.KINO_FORCE = true; });
  let recTimer = null, recBusy = false;
  const recDrain = async () => { if (!REC || recBusy) return; recBusy = true; try { const b64 = await page.evaluate(async () => { const ch = (window.__ch || []).splice(0); if (!ch.length) return ''; const buf = await new Blob(ch).arrayBuffer(); let s = '', u = new Uint8Array(buf); for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(s); }); if (b64) require('fs').appendFileSync(REC, Buffer.from(b64, 'base64')); } catch (e) {} recBusy = false; };
  if (REC) { require('fs').writeFileSync(REC, Buffer.alloc(0));
    await page.evaluate(() => { M.audioInit(); M.audioResume(); M.setMusic(true); M.setSound(true);
      const cv = document.getElementById('game'), st = cv.captureStream(30), au = M.audioStream(); if (au) au.getAudioTracks().forEach(t => st.addTrack(t));
      const mt = ['video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)); const r = new MediaRecorder(st, { mimeType: mt, videoBitsPerSecond: 3e6, audioBitsPerSecond: 128000 });
      window.__ch = []; r.ondataavailable = e => { if (e.data && e.data.size) window.__ch.push(e.data); }; window.__r = r; r.start(1000); });
    recTimer = setInterval(recDrain, 15000); }
  const D = {
    page, browser, errors,
    // offener Stadtplan zählt für die Tests als „room: 'map'“ (der Raum darunter steht in realRoom)
    st: () => page.evaluate(() => { const s = M.TA.status(); s.realRoom = s.room; if (s.map) s.room = 'map'; return s; }),
    async until(pred, ms = 20000, what = '') { ms *= SLOW; const t0 = Date.now(); let s; while (Date.now() - t0 < ms) { s = await D.st(); if (pred(s)) return s; await page.waitForTimeout(40); } throw new Error('Zeitüberschreitung: ' + what + ' | ' + JSON.stringify(s)); },
    // wartet, bis das Spiel wieder auf den Spieler wartet (oder eine Auswahl/ein Overlay offen ist)
    async settle(ms = 30000) { const s = await D.until(s => (s.screen === 'game' && !s.busy && !s.speech && !s.card && !s.acting && !s.walk) || s.dlg || (s.overlay && !(s.map && (s.mapActing || s.speech))), ms, 'settle'); if (process.env.MALA_HINTLOG) await D.hintNote(s); return s; },
    // MALA_HINTLOG=datei: nach jeder Aktion festhalten, welche Hinweisthemen offen sind (für hintcheck)
    hintLog: { seen: {}, gaps: [] },
    async hintNote(s) { if (s.screen !== 'game' || s.dlg || (s.overlay && !s.map) || s.busy && !s.map) return; const r = await page.evaluate(() => ({ ids: M.hintsOpen(M.GS).map(h => h.id), ph: M.GS.phase, room: M.TA.status().room, ended: !!M.GS.ended })); if (r.ended) return; r.ids.forEach(id => { D.hintLog.seen[id] = (D.hintLog.seen[id] || 0) + 1; }); if (!r.ids.length) D.hintLog.gaps.push(r.ph + '@' + r.room); },
    async idle(ms = 30000) { const s = await D.settle(ms); if (s.dlg || s.overlay) throw new Error('Unerwartet offen: ' + JSON.stringify(s)); return s; },
    async act(verb, id, item) { if (item) { const s0 = await D.st(); if (s0.inv.indexOf(item) < 0 && s0.active === 'marko') throw new Error('Gegenstand nicht im Inventar: ' + item); } await page.evaluate(([v, i, it]) => M.TA.act(v, i, it), [verb, id, item]); await page.waitForTimeout(60); return D.settle(); },
    async exit(id) { await page.evaluate((i) => M.TA.exit(i), id); await page.waitForTimeout(60); return D.settle(); },
    async item(verb, id, other) { const s0 = await D.st(); [id, other].forEach(x => { if (x && s0.inv.indexOf(x) < 0 && s0.active === 'marko') throw new Error('Gegenstand nicht im Inventar: ' + x); }); await page.evaluate(([v, i, o]) => M.TA.item(v, i, o), [verb, id, other]); await page.waitForTimeout(60); return D.settle(); },
    async choose(sub) { await D.until(s => s.dlg, 20000, 'Auswahl für ' + sub); await page.evaluate((x) => M.TA.choose(x), sub); await page.waitForTimeout(60); return D.settle(); },
    async pickNote(id) { await D.until(s => s.overlay === 'notebook' || s.dlg, 20000, 'Notizbuch'); await page.evaluate((x) => M.TA.pickNote(x), id); await page.waitForTimeout(60); return D.settle(); },
    async close(v) { await D.until(s => s.overlay, 20000, 'Overlay'); await page.evaluate((x) => M.TA.closeOverlay(x), v); await page.waitForTimeout(60); return D.settle(); },
    // schließt alle Dokumente/Erinnerungen, bis nichts mehr offen ist (Auswahl bleibt offen)
    async drain(max = 12) { for (let i = 0; i < max; i++) { const s = await D.settle(); if (s.overlay && ['notebook', 'puzzle', 'arrange', 'halves', 'glyphs', 'map', 'peil', 'foto65', 'karte85', 'evidence', 'obit'].indexOf(s.overlay) < 0) { await page.evaluate(() => M.TA.closeOverlay()); await page.waitForTimeout(60); continue; } return s; } return D.st(); },
    async combine(a, b) { return page.evaluate(([x, y]) => M.TA.combine(x, y), [a, b]); },
    async travel(loc) { await page.evaluate((l) => M.TA.travel(l), loc); await page.waitForTimeout(60); return D.drain(); },
    async switchTo(w) { await page.evaluate((x) => M.TA.switchTo(x), w); await page.waitForTimeout(100); return D.settle(); },
    async shot(file) { await page.screenshot({ path: file }); },
    async ev(fn, arg) { return page.evaluate(fn, arg); },
    hasNote: (id) => page.evaluate((x) => M.GS.notes.indexOf(x) >= 0, id),
    flag: (k) => page.evaluate((x) => M.GS.flags[x], k),
    async close2() { if (process.env.MALA_HINTLOG) require('fs').writeFileSync(process.env.MALA_HINTLOG, JSON.stringify(D.hintLog));
      if (REC) { clearInterval(recTimer); try { await page.waitForTimeout(2500); await page.evaluate(() => new Promise(res => { const r = window.__r; if (!r || r.state === 'inactive') return res(); r.onstop = () => setTimeout(res, 200); r.stop(); })); } catch (e) {} while (recBusy) await new Promise(r => setTimeout(r, 200)); await recDrain(); }
      await browser.close(); }
  };
  return D;
}
module.exports = { open };

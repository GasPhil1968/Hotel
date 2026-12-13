// Browser-Test Redesign 12/2026 (design/REDESIGN_KATHY.md): Inventar rund ums Benutzen, Gespräche (Zeile, Wahl, Übergang), Beleg im Bild.
// Desktop mit Maus (1280×800) und Telefon quer mit Touch-Emulation (844×390, Chromium). Keine echten Geräte – siehe Testbericht im Dokument.
//   node qa/ui/phase6.js [--shots <ordner>]        (Exitcode 1 bei Fehlern)
'use strict';
const path = require('path'), fs = require('fs');
const { pw, ROOT, checker, HTML } = require('./lib');
const a = process.argv.slice(2), SHOTS = a.indexOf('--shots') >= 0 ? path.resolve(a[a.indexOf('--shots') + 1]) : null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const DESK = { viewport: { width: 1280, height: 800 } };
const PHONE = { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
const FIX = (n) => JSON.parse(fs.readFileSync(path.join(ROOT, 'qa', 'regress', 'fixtures', n + '.json'))).GS;
async function openFix(br, fix, ctx, mut) {
  const c = await br.newContext(ctx), p = await c.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.goto('file://' + HTML + '?intro=0'); await p.waitForFunction(() => window.M && M.E && M.E.screen === 'title', null, { timeout: 30000 });
  const g = FIX(fix); if (mut) mut(g);
  await p.evaluate((g) => { M.TEST = true; M.PRESETS.__x = { GS: g }; M.E.loadPreset('__x', 1); }, g);
  await p.waitForFunction(() => M.E.screen === 'game' && !M.E.busy && !M.E.transitioning, null, { timeout: 30000 }); await p.waitForTimeout(600); return p; }
const idle = (p, ms) => p.waitForFunction(() => { const E = M.E; if (E.speech && E.gt() - E.speech.at > 250) E.endSpeech(); return !E.busy && !E.speech && !E.dlg; }, null, { timeout: ms || 30000, polling: 60 });
// Punkt in einem Hotspot (Szenenkoordinaten) → Seitenkoordinaten
const hsXY = (p, id) => p.evaluate((id) => { const E = M.E, h = E.room.hotspots.find(h => h.id === id), q = E.hsRect(h), pts = [];
  for (let y = q[1]; y < q[1] + q[3]; y++) for (let x = q[0]; x < q[0] + q[2]; x++) { const t = E.hotspotAt(x, y); if (t && t.id === id) pts.push([x - E.camX, y]); }
  pts.sort((a, b) => a[1] - b[1] || a[0] - b[0]); const s = pts[Math.floor(pts.length / 2)], c = M.sceneRect().getBoundingClientRect(), k = c.width / 320; return { x: c.left + (s[0] + 0.5) * k, y: c.top + (s[1] + 0.5) * k }; }, id);
const slotXY = (p, id) => p.evaluate((id) => { const i = M.GS.inv.indexOf(id) - M.E.invTop * 6; if (M.isWide()) { const L = M.wide(), I = L.inv, h = document.getElementById('hud').getBoundingClientRect(), k = h.width / M.wideGeo().Wh; return { x: h.left + (I.x + I.aw + i * I.sw + I.sw / 2) * k, y: h.top + (I.y + I.sh / 2) * k }; }
  const r = document.getElementById('game').getBoundingClientRect(), s = r.width / 320; return { x: r.left + (51 + i * 40 + 19) * s, y: r.top + (161 + 18) * s }; }, id);
const toPage = (p, x, y) => p.evaluate(([x, y]) => { const r = document.getElementById('game').getBoundingClientRect(), s = r.width / 320; return { x: r.left + (x + 0.5) * s, y: r.top + (y + 0.5) * s }; }, [x, y]);
const LIST = (n) => { window.__ch = undefined; M.E.busy = true; const labs = []; for (let i = 0; i < n; i++) labs.push(i === n - 1 ? 'Auf Wiedersehen.' : (i === 1 ? 'Ich habe hier ein Foto gefunden, auf dem ein Paar im Salon tanzt – kennen Sie die beiden vielleicht?' : 'Antwort ' + (i + 1)));
  M.API.choose(labs.map((t, i) => ({ t, silent: true, bye: i === labs.length - 1 })), { conv: false }).then(id => { window.__ch = id; M.E.busy = false; }); };
async function shot(p, n) { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, n + '.png') }); }
(async () => {
  const T = checker('Phase 6'); const br = await pw.chromium.launch(); const errs = [];
  const done = async (p) => { errs.push(...p.errs); await p.context().close(); };
  try {
    T.section('Desktop: Gegenstand in die Hand, benutzen, Fehlversuch, Erfolg');
    let p = await openFix(br, 'k1_55_bruno', DESK);
    let s = await slotXY(p, 'photo2'); await p.mouse.click(s.x, s.y); await p.waitForTimeout(200);
    T.ck(await p.evaluate(() => M.E.pending === 'photo2' && !!M.E.pop && M.E.pop.soft && !M.E.pop.opts.some(o => o.pend)), 'ein Klick: Tanzfoto in der Hand, kein „Benutze“-Menü, „Schau an“ klein in der Satzzeile');
    T.ck(await p.evaluate(() => !!(M.E.pop.rects && M.E.pop.by >= 144)), 'das kleine Menü liegt in der Leiste, nicht über der Szene');
    // Fehlversuch: Topfpalmen reagieren nicht auf das Foto → Gegenstand liegt danach wieder in der Hand
    let c = await hsXY(p, 'palms'); await p.mouse.move(c.x, c.y); await p.waitForTimeout(150); await p.mouse.click(c.x, c.y);
    await p.waitForFunction(() => M.E.busy, null, { timeout: 5000 }).catch(() => {}); await idle(p);
    await p.waitForTimeout(200); T.ck(await p.evaluate(() => M.E.lastUse && M.E.lastUse.hit === false && M.E.pending === 'photo2'), 'Fehlversuch (Topfpalmen): Tanzfoto bleibt in der Hand – nochmal versuchen ohne neu zu wählen');
    // Erfolg: Bruno → „Danica.“, Beleg im Bild während seines Satzes, danach leere Hand
    c = await hsXY(p, 'bruno'); await p.mouse.click(c.x, c.y);
    await p.waitForFunction(() => M.E.speech && /Danica/.test(M.E.speech.text), null, { timeout: 20000 });
    await p.waitForTimeout(500); await shot(p, 'p6_desk_danica');
    const ev = await p.evaluate(() => { const L = []; const t0 = M.text; M.text = function (b, s, x, y) { L.push({ s: String(s), x, y }); return t0.apply(this, arguments); }; try { M.renderFrame(); } finally { M.text = t0; } return { ev: M.E.evidence && M.E.evidence.item, line: L.find(l => /Danica/.test(l.s)) }; });
    T.ck(ev.ev === 'photo2', 'während Brunos Antwort liegt das Tanzfoto sichtbar neben dem Satz (Beleg im Bild)');
    T.ck(!!ev.line && ev.line.x > 160 && ev.line.y < 40, 'der Satz steht oben auf Brunos Seite, direkt neben seinem Brustbild (x=' + (ev.line && ev.line.x) + ')');
    await idle(p, 40000); await p.waitForTimeout(200);
    T.ck(await p.evaluate(() => !M.E.pending && !!M.GS.flags['c3.ins.danica']), 'Erfolg: Hand leer, Einsicht „Danica“ gewonnen (Rätsellogik unverändert)');
    // Kombinieren ohne passendes Paar: Schlüsselring auf Kurbel → bleibt in der Hand
    s = await slotXY(p, 'keyring'); await p.mouse.click(s.x, s.y); await p.waitForTimeout(150); s = await slotXY(p, 'crank'); await p.mouse.click(s.x, s.y);
    await p.waitForFunction(() => M.E.busy, null, { timeout: 5000 }).catch(() => {}); await idle(p); await p.waitForTimeout(200);
    T.ck(await p.evaluate(() => M.E.pending === 'keyring' && M.E.lastUse && M.E.lastUse.other === 'crank' && !M.E.lastUse.hit), 'Kombinieren ohne Ergebnis: Schlüsselring bleibt in der Hand');
    await p.mouse.click(5, 5, { button: 'right' }); await p.waitForTimeout(100); T.ck(await p.evaluate(() => !M.E.pending), 'Rechtsklick legt ihn zurück');
    // „Schau an“ aus dem kleinen Menü
    s = await slotXY(p, 'keyring'); await p.mouse.click(s.x, s.y); await p.waitForTimeout(150);
    const r0 = await p.evaluate(() => M.E.pop.rects[0]); const rp = await toPage(p, r0[0] + r0[2] / 2, r0[1] + r0[3] / 2); await p.mouse.click(rp.x, rp.y);
    await p.waitForFunction(() => M.E.busy || M.E.speech, null, { timeout: 5000 }).catch(() => {});
    T.ck(await p.evaluate(() => !M.E.pending && !!(M.E.speech || M.E.busy)), '„Schau an“ im kleinen Menü: Marko betrachtet den Schlüsselring, Hand leer'); await idle(p);
    // Längster Satz: bleibt am Brustbild, im Bild, umbrochen
    await p.evaluate(() => { M.E.busy = true; M.API.npc('bruno').say('Svaku nedjelju poslije ponoći dolazila je u salon, sjela za klavir i svirala dok nisam zaboravio da sam samo portir u hotelu koji nitko više ne voli, a ja sam stajao na vratima i slušao.').then(() => { M.E.busy = false; }); });
    await p.waitForTimeout(500); await shot(p, 'p6_desk_lang');
    const lg = await p.evaluate(() => { const L = []; const t0 = M.text; M.text = function (b, s, x, y) { L.push({ s: String(s), x, y, w: M.textWidth(String(s)) }); return t0.apply(this, arguments); }; try { M.renderFrame(); } finally { M.text = t0; } return L.filter(l => l.y < 100 && l.s.length > 6); });
    T.ck(lg.length >= 3 && lg.every(l => l.x >= 4 && l.x + l.w <= 320 - 56 - 8), 'langer Satz: ' + lg.length + ' Zeilen, alle zwischen Bildrand und Brustbild');
    await p.evaluate(() => M.E.endSpeech()); await idle(p);
    // Antwortliste: Tipp/Klick gleich nach dem Erscheinen wählt nichts (T04), danach schon
    await p.evaluate(LIST, 4); await p.waitForTimeout(60);
    let row = await p.evaluate(() => { const L = M.E.dlg.lay || (M.renderFrame(), M.E.dlg.lay); return L.rows[0].r; }); let rr = await toPage(p, row[0] + 20, row[1] + row[3] / 2);
    await p.mouse.click(rr.x, rr.y); await p.waitForTimeout(80); T.ck(await p.evaluate(() => !!M.E.dlg && window.__ch === undefined), 'Klick in die gerade erschienene Liste wählt nichts (kein Durchklicken vom Satz in die Antwort)');
    await p.waitForTimeout(600); await p.mouse.click(rr.x, rr.y); await p.waitForTimeout(150); T.ck(await p.evaluate(() => window.__ch === 0), 'eine halbe Sekunde später wählt derselbe Klick die Antwort');
    await done(p);

    T.section('Desktop: Themen – gefragt, neu, wieder interessant');
    p = await openFix(br, 'k1_55_bruno', DESK, (g) => { g.seen['ask:Welches Jahr ist heute?'] = 1; g.seen['askN:bruno'] = 0; });
    c = await hsXY(p, 'bruno'); await p.mouse.click(c.x, c.y); await p.waitForTimeout(250);
    if (await p.evaluate(() => !!M.E.pop)) { const k = await p.evaluate(() => M.E.pop.opts.findIndex(o => /Rede/.test(o.t))); const q = await p.evaluate(() => [M.E.pop.bx, M.E.pop.by, M.E.pop.bw, M.E.pop.rh || 13]); const pp = await toPage(p, q[0] + q[2] / 2, q[1] + 2 + (k + 1) * q[3] + q[3] / 2); await p.mouse.click(pp.x, pp.y); }
    await p.waitForFunction(() => M.E.dlg && !M.E.speech, null, { timeout: 30000, polling: 60 }).catch(() => {});
    await p.evaluate(() => { for (let i = 0; i < 30 && M.E.speech; i++) M.E.endSpeech(); }); await p.waitForFunction(() => M.E.dlg && !M.E.speech, null, { timeout: 30000 });
    await p.mouse.move(5, 5); await p.waitForTimeout(400); await shot(p, 'p6_desk_themen');
    const v = await p.evaluate(() => M.dlgView().opts);
    // Interview-Ansicht: zuerst die Notizbuchseite mit Themen; das Thema mit einer gefragten und einer offenen Frage trägt den Punkt
    // design/SYSTEME.md: keine Zeile „Etwas anderes aus dem Notizbuch …“ mehr – Notizen mit Antwort stehen als Fragen in den Themen
    T.ck(!v.some(o => o.ask || /aus dem Notizbuch/.test(o.t)), 'keine Notizbuch-Zeile auf der Themenseite (' + v.map(o => o.t).join(' / ') + ')');
    // Bruno: „Welches Jahr ist heute?“ ist die einzige Frage im Thema „Bruno“ – das Thema ist gedämpft, die anderen nicht
    T.ck(v.some(o => o.asked && o.t === 'Bruno'), 'Thema mit schon gestellter Frage gedämpft („Bruno“: „Welches Jahr ist heute?“)');
    const rest = v.filter(o => !o.ask && !o.bye && o.t !== 'Bruno');
    T.ck(rest.length > 0 && rest.every(o => !o.asked), 'Themen mit offenen Fragen nicht gedämpft (' + rest.map(o => o.t).join(', ') + ')');
    await done(p);

    T.section('Telefon quer (Touch-Emulation): zwei Tipps zum Benutzen, kompakte Antwortliste');
    p = await openFix(br, 'k1_55_bruno', PHONE);
    s = await slotXY(p, 'photo2'); await p.touchscreen.tap(s.x, s.y); await p.waitForTimeout(200);
    T.ck(await p.evaluate(() => M.E.pending === 'photo2'), 'ein Tipp: Tanzfoto in der Hand');
    c = await hsXY(p, 'bruno'); await p.touchscreen.tap(c.x, c.y); await p.waitForTimeout(200);
    T.ck(await p.evaluate(() => !M.E.pop), 'Tipp direkt auf Bruno mit Gegenstand in der Hand: keine Nachfrage „Welches?“ (Figur geht vor, für jeden Gegenstand)');
    await p.waitForFunction(() => M.E.speech && /Danica/.test(M.E.speech.text), null, { timeout: 20000 }); await p.waitForTimeout(400); await shot(p, 'p6_phone_danica');
    T.ck(await p.evaluate(() => M.E.evidence && M.E.evidence.item === 'photo2'), 'Beleg im Bild auch auf dem Telefon');
    await idle(p, 40000);
    await p.evaluate(LIST, 9); await p.waitForTimeout(500); await shot(p, 'p6_phone_liste9');
    const g = await p.evaluate(() => { const e = document.querySelector('#subs .sb-cho'), r = e.getBoundingClientRect(), c = M.sceneRect().getBoundingClientRect(), b = e.querySelector('.sb-o').getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, h: r.height, sh: e.scrollHeight, ch: e.clientHeight, cl: c.left, cw: c.width, ct: c.top, chh: c.height, row: b.height, side: M.convSide && M.convSide() }; });
    T.ck(g.r - g.l <= g.cw * 0.75 + 1, 'Antwortliste höchstens drei Viertel so breit wie die Szene (' + Math.round((g.r - g.l) / g.cw * 100) + ' %)');
    T.ck(g.h <= 4.5 * Math.max(44, g.row) + 30 && g.sh > g.ch, 'neun Antworten: höchstens viereinhalb Zeilen sichtbar, der Rest blättert');
    T.ck(g.row >= 44, 'Antwortzeilen ≥ 44 CSS-px hoch (' + Math.round(g.row) + ')');
    await p.evaluate(() => M.E.chooseDone(8)); await done(p);

    T.section('Zweite Szene: Kafana (Kapitel 2), andere Bildaufteilung');
    p = await openFix(br, 'k2_22_kafana', DESK);
    const npc = await p.evaluate(() => { const E = M.E, h = E.room.hotspots.find(h => h.npc && E.hsRect(h) && E.ACT[h.npc] && E.actorShown(E.ACT[h.npc])); return h ? h.id : null; });
    T.ck(!!npc, 'Figur in der Kafana gefunden (' + npc + ')');
    if (npc) {
      await shot(p, 'p6_kafana_1_erkunden');
      s = await slotXY(p, 'photo_stop'); await p.mouse.click(s.x, s.y); await p.waitForTimeout(200); await shot(p, 'p6_kafana_2_inventar');
      T.ck(await p.evaluate(() => M.E.pending === 'photo_stop'), 'Foto in der Hand mit einem Klick');
      c = await hsXY(p, npc); await p.mouse.move(c.x, c.y); await p.waitForTimeout(250); await shot(p, 'p6_kafana_2b_hand'); await p.mouse.click(c.x, c.y);
      await p.waitForFunction(() => M.E.speech, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(500); await shot(p, 'p6_kafana_3_spricht');
      const hit = await p.evaluate(() => M.E.lastUse); await idle(p, 40000); await p.waitForTimeout(200);
      T.ck(hit && (hit.hit ? !(await p.evaluate(() => M.E.pending)) : (await p.evaluate(() => M.E.pending === 'photo_stop'))), 'Zeigen in der Kafana: ' + (hit && hit.hit ? 'Treffer, Hand leer' : 'Fehlversuch, Foto bleibt in der Hand'));
      await p.evaluate(() => { M.E.pending = null; }); c = await hsXY(p, npc); await p.mouse.click(c.x, c.y); await p.waitForTimeout(250);
      if (await p.evaluate(() => !!M.E.pop)) { const k = await p.evaluate(() => M.E.pop.opts.findIndex(o => /Rede|Sprich/.test(o.t))); if (k >= 0) { const q = await p.evaluate(() => [M.E.pop.bx, M.E.pop.by, M.E.pop.bw, M.E.pop.rh || 13]); const pp = await toPage(p, q[0] + q[2] / 2, q[1] + 2 + (k + 1) * q[3] + q[3] / 2); await p.mouse.click(pp.x, pp.y); } }
      await p.waitForFunction(() => { if (M.E.speech && M.E.gt() - M.E.speech.at > 250) M.E.endSpeech(); return M.E.dlg && !M.E.speech; }, null, { timeout: 30000, polling: 80 }).catch(() => {});
      await p.mouse.move(5, 5); await p.waitForTimeout(400); await shot(p, 'p6_kafana_4_wahl');
      T.ck(await p.evaluate(() => !!M.E.dlg), 'Gespräch in der Kafana bis zur Antwortwahl');
    }
    await done(p);
  } catch (e) { T.ck(false, 'Ausnahme: ' + (e && e.stack || e)); }
  T.ck(errs.length === 0, 'keine JS-Fehler' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  await br.close(); console.log('\n' + (T.n - T.fails) + '/' + T.n + ' bestanden'); process.exit(T.fails ? 1 : 0);
})();

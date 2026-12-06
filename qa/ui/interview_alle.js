// node qa/ui/interview_alle.js — Themenseite und Fragenfeld in je einem Gespräch pro Kapitel (Desktop), Bilder nach design/interview/alle/
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const HTML = process.env.MALA_HTML || path.join(__dirname, '../../web/index.html'), OUT = process.argv[2] || path.join(__dirname, '../../design/interview/alle');
const CASES = [['k1_43_nina', null], ['k1_19_riva', null], ['k2_22_kafana', 'lejla'], ['k3_031_kafic', null], ['k3_037_kata', null], ['k4_018_wiesn', null], ['k4_035_ausweis', null], ['k5_030_freitag', null], ['k5n_021_brauerei', null], ['k5_042_totenmahl', null]];
(async () => { const b = await chromium.launch(); const rep = [];
  for (const [fx, want] of CASES) { const p = await (await b.newContext({ viewport: { width: 960, height: 600 } })).newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto('file://' + HTML + '?intro=0'); await p.waitForFunction(() => window.M && M.E && M.E.screen === 'title', null, { timeout: 30000 });
    const g = JSON.parse(fs.readFileSync(path.join(__dirname, '../regress/fixtures/' + fx + '.json'))).GS;
    await p.evaluate(g => { M.TEST = true; M.PRESETS.__x = { GS: g }; M.E.loadPreset('__x', 1); }, g); await p.waitForTimeout(2500);
    await p.evaluate(() => { if (M.GS.active !== 'marko') M.TA.switchTo('marko'); }); await p.waitForTimeout(800);
    const waitDlg = async (ms = 30000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await p.evaluate(() => !!M.E.dlg && !M.E.speech)) return true; await p.evaluate(() => { if (M.E.speech) M.E.endSpeech(); }); await p.waitForTimeout(150); } return false; };
    const npcs = await p.evaluate(() => M.E.room.hotspots.filter(h => h.npc && !h.hidden && (!h.if || h.if())).map(h => h.id));
    const r = { fx, room: await p.evaluate(() => M.E.room.id), npcs, errs };
    for (const id of (want ? [want] : npcs)) { if (await p.evaluate(() => !!M.E.dlg)) break; await p.evaluate(id => M.TA.act('talk', id), id); if (!(await waitDlg())) continue;
      const v = await p.evaluate(() => ({ style: M.E.dlg.style, title: M.E.dlg.title, opts: M.E.dlg.opts.map(o => o.t + (o.n > 1 ? ' (' + o.n + ')' : '') + (o.st ? ' [' + o.st + ']' : '')) }));
      r.npc = id; r.seite = v; if (v.style !== 'topics') { r.hinweis = 'keine Themenseite'; break; }
      await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, fx + '_1_themen.png') });
      const multi = await p.evaluate(() => { const o = M.E.dlg.opts.find(o => o.n > 1 && !o.bye && !o.ask); return o ? o.t : null; });
      if (multi) { await p.evaluate(t => { const d = M.E.dlg, k = d.opts.findIndex(o => o.t === t); M.E.chooseDone(k); }, multi); await waitDlg();
        r.feld = await p.evaluate(() => ({ style: M.E.dlg.style, opts: M.E.dlg.opts.map(o => o.t + (o.st ? ' [' + o.st + ']' : '')) })); await p.waitForTimeout(300); await p.screenshot({ path: path.join(OUT, fx + '_2_fragen.png') }); }
      break; }
    r.ohneThema = await p.evaluate(() => Object.keys(M.ivNoTopic || {})); rep.push(r); await p.context().close(); }
  console.log(JSON.stringify(rep, null, 1)); await b.close(); })();

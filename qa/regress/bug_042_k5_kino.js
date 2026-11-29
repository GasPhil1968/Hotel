// BUG-042 (Wunsch 11/2026): Die Wahrheit über den 19. April wird in Kapitel 5 gezeigt, nicht als Text erzählt.
// Geprüft: (1) die Filme k5_vorn (Brauerei: Flaschen, Tausch, Einschlag, Hand über den Augen) und k5_tor (Ružas Tor, Klopfen,
// „Hvala, mala.“) sind da und alle halbe Sekunde ohne Fehler zeichenbar; das Szenenbild ist nie leer; (2) die Figuren zoran93 und
// marko93 sind definiert; (3) ohne Filme (Einstellung aus) zeigen die Szenen weiter die Erinnerungsbilder (Rückfall über M.k5PlayApril).
// Der Ablauf im Spiel mit laufendem Film: game/tools/k5kino.js (Browser).
const { open } = require('../vmdriver');
module.exports = { id: 'BUG-042', title: 'K5: der 19. April als Filmszenen (Brauerei, Ružas Tor), Rückfall ohne Filme', async run(html) {
  const D = await open({ seed: 42, html }); const out = []; let all = true;
  const check = (name, ok, extra) => { out.push(name + '=' + ok + (ok || !extra ? '' : ' (' + extra + ')')); if (!ok) all = false; };
  const r = await D.ev(() => { const res = {}; ['k5_vorn', 'k5_tor'].forEach((id) => { const seq = M.KINO[id]; if (!seq) { res[id] = { missing: true }; return; }
      const fb = new M.Buf(320, 200, M.P.k0); let err = null, empty = 0, n = 0;
      for (let t = 0.2; t < seq.len; t += 0.5) { n++; const edge = t < 1.8 || t > seq.len - 1.8; try { M.kinoFrameAt(id, t, fb); let seen = {}, k = 0; for (let y = 40; y < 160; y += 4) for (let x = 0; x < 320; x += 4) { const c = fb.d[y * 320 + x]; if (!seen[c]) { seen[c] = 1; k++; } } if (k < 4 && !edge) empty++; } catch (e) { err = String(e && e.message || e); break; } }
      res[id] = { len: seq.len, shots: seq.shots.length, n, empty, err }; });
    res.chars = !!(M.CHARS.zoran93 && M.CHARS.marko93); res.play = typeof M.k5PlayApril === 'function'; return res; });
  ['k5_vorn', 'k5_tor'].forEach((id) => { const x = r[id] || {}; check(id + ': vorhanden, ' + (x.shots || 0) + ' Einstellungen, ' + Math.round(x.len || 0) + ' s', !x.missing && x.shots >= 3);
    check(id + ': ' + (x.n || 0) + ' Bilder ohne Fehler, keins leer', !x.err && x.empty === 0, x.err || ('leer: ' + x.empty)); });
  check('Figuren zoran93 und marko93', r.chars);
  // Rückfall: ohne Filme kommt das Erinnerungsbild
  const fb = await D.ev(async () => { const seen = []; const A = { memory: async (m) => { seen.push(m.title); } }; const ran = await M.k5PlayApril(A, 'k5_vorn', { title: '19. April, vorn' }); return { ran, seen }; });
  check('ohne Filme: Erinnerungsbild „19. April, vorn“', fb.ran === false && fb.seen[0] === '19. April, vorn', JSON.stringify(fb));
  const errs = (D.errors || []).filter(e => !/^console\.error: .*Kunst fehlt/.test(e)); check('keine JS-Fehler', !errs.length, errs.slice(0, 3).join(' | '));
  return { ok: all, detail: out.join('; ') };
} };

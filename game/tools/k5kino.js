// Kapitel 5: die Filme vom 19. April im laufenden Spiel (Brauerei: k5_vorn, Ružas Tor: k5_tor). Lädt die Stände kurz davor, erzwingt
// die Filme (sonst in Testläufen aus), löst die Szene aus und prüft, dass danach das Gespräch weitergeht und die Notizen gesetzt sind.
//   node game/build.js && node game/tools/k5kino.js
const { open } = require('./driver'); const fs=require('fs');
const FXD=require('path').join(__dirname,'..','..','qa','regress','fixtures');
const gs=(f)=>JSON.parse(fs.readFileSync(require('path').join(FXD,f))).GS;
(async()=>{ const D=await open({turbo:4}); let ok=true; const say=(c,m)=>{ console.log((c?'ok   ':'FEHL ')+m); if(!c) ok=false; };
 const load=async(g)=>{ await D.page.evaluate((g)=>{ M.KINO_FORCE=true; M.PRESETS.__x={GS:g}; M.E.loadPreset('__x',1); },g); await D.page.waitForTimeout(400); await D.settle(60000); };
 const sawKino=async(fn)=>{ let seen=false; const iv=setInterval(async()=>{ try{ const s=await D.page.evaluate(()=>M.E.screen); if(s==='kino') seen=true; }catch(e){} },100); await fn(); clearInterval(iv); return seen; };
 // 1. Brauerei: Malas Nachhall vorn
 await load(gs('k5n_045_senada_weg.json')); await D.switchTo('mala'); await D.settle();
 let seen=await sawKino(async()=>{ await D.page.evaluate(()=>M.TA.act('sense','middle')); await D.page.waitForTimeout(200); await D.settle(180000); });
 say(seen,'Brauerei: der Film „k5_vorn“ läuft');
 let s=await D.st(); say(s.dlg && s.dlg.some(t=>/gerettet/.test(t)),'danach geht das Gespräch weiter (Auswahl „Vorn“)');
 await D.choose('Er hat dich gerettet.'); s=await D.settle(60000);
 say(await D.page.evaluate(()=>M.GS.notes.indexOf('b5_tausch')>=0)&&s.screen==='game','Notiz b5_tausch, zurück im Spiel ('+s.screen+', '+s.room+')');
 // 2. Ružas Tor
 await load(gs('k5n_061_tor.json')); await D.switchTo('mala'); await D.settle();
 seen=await sawKino(async()=>{ await D.page.evaluate(()=>M.TA.act('sense','ruza_gate')); await D.page.waitForTimeout(200); await D.settle(180000); });
 say(seen,'Vratnik: der Film „k5_tor“ läuft');
 for (const c of ['Was siehst du im Licht?','Nein.','(Sie schief lassen.)','(Loslassen.)']){ try{ await D.choose(c); }catch(e){ say(false,'Auswahl '+c+': '+e.message.split('\n')[0]); break; } }
 s=await D.settle(90000); say(await D.page.evaluate(()=>M.GS.notes.indexOf('f5_tor')>=0),'Notiz f5_tor nach dem Film ('+s.screen+', '+s.room+')');
 say(D.errors.length===0, D.errors.length?'JS-Fehler: '+D.errors.join(' | ').slice(0,600):'keine JS-Fehler');
 await D.browser.close(); process.exit(ok?0:1); })().catch(e=>{ console.error(e); process.exit(1); });

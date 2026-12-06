// node save.js — Folgefragen, gedämpfte und erledigte Fragen und der Platz im Notizbuch überstehen Speichern und Laden (Desktop)
const { chromium } = require('playwright'); const fs=require('fs');
const HTML=process.argv[2]||(process.env.MALA_HTML||require('path').join(__dirname,'../../web/index.html'));
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:960,height:600}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); const R={};
 const boot=async()=>{ await p.goto('file://'+HTML+'?intro=0'); await p.waitForFunction(()=>window.M&&M.E&&M.E.screen==='title',null,{timeout:30000}); };
 const waitDlg=async(ms=40000)=>{ const t0=Date.now(); while(Date.now()-t0<ms){ if(await p.evaluate(()=>!!M.E.dlg && !M.E.speech)) return; await p.evaluate(()=>{ if(M.E.speech && M.E.gt()-M.E.speech.at>400) M.E.endSpeech(); }); await p.waitForTimeout(200);} throw new Error('keine Auswahl'); };
 const idle=async()=>{ const t0=Date.now(); while(Date.now()-t0<30000){ if(await p.evaluate(()=>!M.E.busy&&!M.E.dlg)) return; await p.evaluate(()=>{ if(M.E.speech) M.E.endSpeech(); }); await p.waitForTimeout(200);} };
 const view=()=>p.evaluate(()=>({style:M.E.dlg.style,focus:M.E.dlg.kf!=null?M.E.dlg.opts[M.E.dlg.kf].t:null,opts:M.E.dlg.opts.map(o=>o.t+(o.st?' ['+o.st+']':''))}));
 await boot(); const g=JSON.parse(fs.readFileSync(require('path').join(__dirname,'../regress/fixtures/k2_14_zwei_siebenen.json'))).GS;
 await p.evaluate(g=>{M.TEST=true; M.PRESETS.__x={GS:g}; M.E.loadPreset('__x',1);},g); await p.waitForTimeout(2000); await p.evaluate(()=>M.gotoRoom('pansion')); await p.waitForTimeout(1500); await p.evaluate(()=>{ if(M.GS.active!=='marko') M.TA.switchTo('marko'); }); await p.waitForTimeout(600);
 await p.evaluate(()=>M.TA.act('talk','hajra')); await waitDlg(); R.vorher=await view();
 await p.evaluate(()=>M.TA.choose('Telefon')); await waitDlg(); R.nachTelefon=await view();   // einmalige Bitte: erledigt, Thema verschwindet
 await p.evaluate(()=>M.TA.choose('Großmutter Ruža')); await waitDlg(); await p.evaluate(()=>M.TA.choose('Wie war meine')); await waitDlg(); R.folge=await view();
 await p.evaluate(()=>M.TA.choose('Zurück')); await waitDlg(); await p.evaluate(()=>M.TA.choose('Danke, teta Hajra')); await idle();
 R.gespeichert=await p.evaluate(()=>{ const ok=M.API.save(); return {ok, seen:Object.keys(M.GS.seen).filter(k=>/hj|ivTop|Wie war|Telefon/.test(k)).map(k=>k+'='+M.GS.seen[k])}; });
 await boot(); R.geladen=await p.evaluate(()=>{ M.TEST=true; return M.loadGame(1); }); await p.waitForTimeout(2200);
 await p.evaluate(()=>{ if(M.E.room.id!=='pansion') M.gotoRoom('pansion'); }); await p.waitForTimeout(1500); await p.evaluate(()=>{ if(M.GS.active!=='marko') M.TA.switchTo('marko'); }); await p.waitForTimeout(500);
 await p.evaluate(()=>M.TA.act('talk','hajra')); await waitDlg(); R.nachLaden=await view();
 await p.evaluate(()=>M.TA.choose('Großmutter Ruža')); await waitDlg(); R.feldNachLaden=await view();
 R.ok = !R.nachTelefon.opts.some(t=>/^Telefon/.test(t)) && !R.nachLaden.opts.some(t=>/^Telefon/.test(t)) && R.nachLaden.focus==='Großmutter Ruža' && /\[new\]/.test(R.nachLaden.opts[0])
   && R.feldNachLaden.opts.some(t=>/Wie war meine Großmutter\? \[asked\]/.test(t)) && R.feldNachLaden.opts.some(t=>/^Wie ist sie gestorben\?/.test(t)) && R.feldNachLaden.opts[R.feldNachLaden.opts.length-1]==='Zurück';
 R.errs=errs; console.log(JSON.stringify(R,null,1)); await b.close(); })();

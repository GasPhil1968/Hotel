// node phone.js OUTDIR [HTML] — Telefon quer (iPhone 13, 844×390, Emulation): Notizbuch → Thema → Feld → Frage → Antwort, Durchtipp-Schutz, längste Frage, Scrollen
const { chromium, devices } = require('playwright'); const fs=require('fs'), path=require('path'); const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const HTML=process.argv[3]||(process.env.MALA_HTML||require('path').join(__dirname,'../../web/index.html'));
(async()=>{ const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPhone 13'],viewport:{width:844,height:390},isMobile:true,hasTouch:true}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 const R={checks:{},log:[]}; const ck=(k,v)=>{R.checks[k]=v;};
 await p.goto('file://'+HTML+'?intro=0'); await p.waitForFunction(()=>window.M&&M.E&&M.E.screen==='title',null,{timeout:30000});
 const load=async(fx)=>{ const g=JSON.parse(fs.readFileSync(require('path').join(__dirname,'../regress/fixtures/')+'/'+fx+'.json')).GS; await p.evaluate(g=>{M.TEST=true; M.PRESETS.__x={GS:g}; M.E.loadPreset('__x',1);},g); await p.waitForTimeout(2200);
   await p.evaluate(()=>{ if(M.E.room.id!=='pansion') M.gotoRoom('pansion'); }); await p.waitForTimeout(1500); await p.evaluate(()=>{ if(M.GS.active!=='marko') M.TA.switchTo('marko'); }); await p.waitForTimeout(700); };
 await load('k2_14_zwei_siebenen');
 await p.touchscreen.tap(400,200); await p.waitForTimeout(300);   // letzte Eingabe = Finger
 let n=0; const shot=async(nm)=>p.screenshot({path:path.join(OUT,(++n<10?'0':'')+n+'_'+nm+'.png')});
 const rows=()=>p.evaluate(()=>[...document.querySelectorAll('#subs .sb-o')].map(b=>{ const r=b.getBoundingClientRect(); return {t:b.textContent.trim(),x:r.left,y:r.top,w:r.width,h:r.height,cls:b.className}; }));
 const box=()=>p.evaluate(()=>{ const c=document.querySelector('#subs .sb-cho'); if(!c||c.style.display==='none') return null; const r=c.getBoundingClientRect(); return {x:r.left,y:r.top,w:r.width,h:r.height,cls:c.className,sh:c.scrollHeight,ch:c.clientHeight}; });
 const actorsCss=()=>p.evaluate(()=>{ const sc=M.sceneRect().getBoundingClientRect(), k=sc.width/320; return ['marko','hajra'].map(id=>{ const a=M.E.ACT[id]; const x=(a.x-M.E.camX)*k+sc.left, y=a.y*k+sc.top; return {id,x0:x-10*k,x1:x+10*k,y0:y-50*k,y1:y}; }); });
 const tapRow=async(sub)=>{ const L=await rows(); const r=L.find(q=>q.t.indexOf(sub)>=0); if(!r) throw new Error('Zeile fehlt: '+sub+' | '+L.map(q=>q.t).join(' / ')); await p.evaluate((s)=>{ const b=[...document.querySelectorAll('#subs .sb-o')].find(x=>x.textContent.indexOf(s)>=0); b.scrollIntoView({block:'nearest'}); },sub); await p.waitForTimeout(150); const L2=await rows(); const r2=L2.find(q=>q.t.indexOf(sub)>=0); await p.touchscreen.tap(r2.x+r2.w-12,r2.y+r2.h-6); return r2; };   // bewusst am Rand der Zeile: die ganze Zeile zählt
 const waitDlg=async(ms=30000)=>{ await p.waitForFunction(()=>!!M.E.dlg && !M.E.speech,null,{timeout:ms}); await p.waitForTimeout(600); };
 const scene=await p.evaluate(()=>{ const r=M.sceneRect().getBoundingClientRect(); return [r.left,r.top,r.width,r.height]; });
 const tapScene=async()=>{ await p.touchscreen.tap(scene[0]+scene[2]*0.5,scene[1]+scene[3]*0.25); };
 await p.evaluate(()=>{ M.__speechLog=[]; M.TA.act('talk','hajra'); }); await waitDlg(); await shot('notizbuch'); ck('seite',{box:await box(),rows:(await rows()).map(r=>r.t+' '+Math.round(r.h))});
 await tapRow('Großmutter Ruža'); await p.waitForTimeout(900); await shot('setz_dich');
 await waitDlg(); await shot('fragenfeld'); const b1=await box(), A1=await actorsCss(); ck('feld',b1); ck('figuren',A1);
 ck('feldVerdecktNichts', A1.every(a=>a.x1<b1.x||a.x0>b1.x+b1.w||a.y1<b1.y));
 const first=(await rows())[0]; ck('ersteZeile',first);
 await tapRow('Wie war meine'); await p.waitForTimeout(120); await shot('ausblenden'); await p.waitForTimeout(500); await shot('marko_fragt');
 ck('markoFragt',await p.evaluate(()=>M.E.speech&&[M.E.speech.who,M.E.speech.text]));
 // Antwort durchtippen – immer genau dort, wo gleich die erste Zeile des Feldes erscheint
 let taps=0; for(let i=0;i<20;i++){ const s=await p.evaluate(()=>({sp:!!M.E.speech,dlg:!!M.E.dlg,who:M.E.speech&&M.E.speech.who,t:M.E.speech&&M.E.speech.text})); if(s.dlg) break; if(s.sp && i===1) await shot('hajra_antwortet');
   await p.waitForTimeout(450); await p.touchscreen.tap(first.x+first.w/2,first.y+first.h/2); taps++; }
 await p.waitForTimeout(800); const after=await p.evaluate(()=>({dlg:!!M.E.dlg,opts:M.E.dlg&&M.E.dlg.opts.map(o=>o.t+(o.st?' ['+o.st+']':'')),sp:M.E.speech&&M.E.speech.text,log:M.__speechLog.slice(-3)}));
 ck('durchtippSchutz',{taps,after,ok:after.dlg && !after.sp}); await shot('folgefrage');
 await tapRow('Zurück'); await waitDlg(); await shot('zurueck_notizbuch'); ck('zurueck',await p.evaluate(()=>({style:M.E.dlg.style,kf:M.E.dlg.kf,focus:M.E.dlg.opts[M.E.dlg.kf]&&M.E.dlg.opts[M.E.dlg.kf].t})));
 // längste vorhandene deutsche Frage (K4, 90 Zeichen) + längste Antwortzeile (K2, 114 Zeichen) in einem Feld: Umbruch, ganze Zeile tippbar, Scrollen im Feld
 await tapRow('Danke, teta Hajra'); await p.waitForFunction(()=>!M.E.busy,null,{timeout:20000}); await p.waitForTimeout(500);
 await p.evaluate(()=>{ M.E.busy=true; M.E.convStart('hajra'); M.__long=M.API.choose([{t:'Frau Delić. Ist Lana am neunzehnten April dreiundneunzig ohne Wasser nach Hause gekommen?',id:1,silent:true},{t:'Ich suche einen Fahrer. Er ist im Krieg Mehl gefahren, in die Dörfer am Fluss. Er hat geraucht und nichts gesagt.',id:2,silent:true},{t:'Erinnern Sie sich an den August neunundneunzig? An ein Mädchen, das hier gewartet hat?',id:3,silent:true},{t:'Großmutter hat meine Schülerkarte immer getragen. Wissen Sie, wo sie ist?',id:4,silent:true},{t:'Wie hat sie ihren Kaffee gekocht?',id:5,silent:true},{t:'Zurück',id:6,silent:true,bye:true,back:true}],{style:'q'}).then(v=>{ M.__longPick=v; M.E.busy=false; }); });
 await p.waitForTimeout(900); await shot('laengste_frage'); const LB=await box(), LR=await rows(); ck('laengste',{box:LB,rows:LR.map(r=>({t:r.t.slice(0,24),h:Math.round(r.h),w:Math.round(r.w)})),scrollt:LB.sh>LB.ch});
 // Tipp ganz rechts unten in der zweizeiligen Zeile (außerhalb des Textes) wählt sie trotzdem
 const lr=LR.find(r=>r.t.indexOf('Frau Delić')>=0); await p.touchscreen.tap(lr.x+lr.w-6,lr.y+lr.h-5); await p.waitForTimeout(500); ck('ganzeZeile',await p.evaluate(()=>M.__longPick));
 R.errs=errs; console.log(JSON.stringify(R,null,1)); await b.close(); })();

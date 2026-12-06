// node record.js OUTDIR — Aufnahme aus dem spielbaren Build (Desktop mit Maus, Telefon quer mit Fingertipps, Emulation)
const { chromium, devices } = require('playwright'); const fs=require('fs'), path=require('path'); const OUT=process.argv[2]; fs.mkdirSync(OUT,{recursive:true});
const HTML=(process.env.MALA_HTML||require('path').join(__dirname,'../../web/index.html')), FX=require('path').join(__dirname,'../regress/fixtures/k2_14_zwei_siebenen.json');
async function run(b,tag,ctxOpt){ const ctx=await b.newContext({...ctxOpt,recordVideo:{dir:OUT,size:ctxOpt.viewport}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); const T=[]; const t0=Date.now(); const mark=(s)=>T.push([((Date.now()-t0)/1000).toFixed(1),s]);
  await p.goto('file://'+HTML+'?intro=0'); await p.waitForFunction(()=>window.M&&M.E&&M.E.screen==='title',null,{timeout:30000});
  const g=JSON.parse(fs.readFileSync(FX)).GS; await p.evaluate(g=>{M.TEST=true; M.PRESETS.__x={GS:g}; M.E.loadPreset('__x',1);},g); await p.waitForTimeout(1800);
  await p.evaluate(()=>{ M.gotoRoom('pansion'); }); await p.waitForTimeout(1400); await p.evaluate(()=>{ if(M.GS.active!=='marko') M.TA.switchTo('marko'); M.API.placeM(158,112,'R'); }); await p.waitForTimeout(500);
  const touch=tag==='telefon'; const tapXY=async(x,y)=>{ if(touch) await p.touchscreen.tap(x,y); else { await p.mouse.move(x,y,{steps:8}); await p.waitForTimeout(250); await p.mouse.click(x,y); } };
  const sc=await p.evaluate(()=>{ const r=M.sceneRect().getBoundingClientRect(); return [r.left,r.top,r.width,r.height]; }); const scene=(fx,fy)=>[sc[0]+sc[2]*fx,sc[1]+sc[3]*fy];
  // Zeile finden: Canvas (Maus) über dlg.lay, Telefon über die HTML-Liste
  const rowXY=async(sub)=>p.evaluate((sub)=>{ const d=M.E.dlg; if(!d) return null; const k=d.opts.findIndex(o=>o.t.indexOf(sub)>=0); if(k<0) return null;
      const b=document.querySelector('#subs .sb-o[data-k="'+k+'"]'); if(b && b.offsetParent){ b.scrollIntoView({block:'nearest'}); const r=b.getBoundingClientRect(); return [r.left+r.width*0.6,r.top+r.height/2]; }
      M.renderFrame(); const L=d.lay; const row=L&&L.rows.find(x=>x.k===k); if(!row) return null; const c=document.getElementById('game').getBoundingClientRect(), s=c.width/320; return [c.left+(row.r[0]+row.r[2]*0.4)*s,c.top+(row.r[1]+row.r[3]/2)*s]; },sub);
  const waitDlg=async()=>p.waitForFunction(()=>!!M.E.dlg && !M.E.speech,null,{timeout:40000});
  const pick=async(sub,hold)=>{ await waitDlg(); await p.waitForTimeout(hold||1200); const xy=await rowXY(sub); if(!xy) throw new Error('Zeile fehlt '+sub); if(!touch){ await p.mouse.move(xy[0],xy[1],{steps:10}); await p.waitForTimeout(700); } mark('wählt: '+sub); await tapXY(xy[0],xy[1]); };
  // Sätze: jeweils nach Lesezeit weitertippen (auf die Szene, oben), bis die nächste Auswahl offen ist
  const readOn=async(lastTapOnRow)=>{ for(let i=0;i<40;i++){ const s=await p.evaluate(()=>({dlg:!!M.E.dlg&&!M.E.speech,sp:M.E.speech&&{w:M.E.speech.who,t:M.E.speech.text,left:Math.max(0,M.E.speech.until-M.E.gt())}})); if(s.dlg) return;
      if(!s.sp){ await p.waitForTimeout(150); continue; } mark(s.sp.w+': '+s.sp.t.slice(0,48)); const read=Math.min(3200,900+s.sp.t.length*28); await p.waitForTimeout(read);
      const still=await p.evaluate((t)=>!!M.E.speech&&M.E.speech.text===t,s.sp.t); if(!still) continue;
      const xy=lastTapOnRow?lastTapOnRow:scene(0.5,0.62); await tapXY(xy[0],xy[1]); await p.waitForTimeout(120); } };
  if (!touch) await p.mouse.move(...scene(0.42,0.5)); else await p.touchscreen.tap(...scene(0.2,0.9));   // Finger als letzte Eingabe (Telefon: HTML-Liste)
  await p.waitForTimeout(600); mark('Rede mit Hajra'); await p.evaluate(()=>M.TA.act('talk','hajra'));
  await waitDlg(); mark('Notizbuch: Themen'); await pick('Großmutter Ruža',1800);
  await readOn(); mark('Fragenfeld'); await pick('Wie war meine',1700);
  const first=await (async()=>{ return null; })();
  await readOn(touch?await (async()=>{ /* Telefon: die letzten Tipps landen genau dort, wo gleich die erste Zeile des Feldes steht */ return [sc[0]+sc[2]*0.2, sc[1]+sc[3]*0.74]; })():null);
  mark('Folgefrage da'); await waitDlg(); await p.waitForTimeout(touch?400:200);
  const chk=await p.evaluate(()=>({opts:M.E.dlg.opts.map(o=>o.t+(o.st?' ['+o.st+']':'')),marko:(M.__speechLog||[]).length}));
  if(!touch){ const xy=await rowXY('Wie ist sie'); await p.mouse.move(xy[0],xy[1],{steps:12}); await p.waitForTimeout(1500); }
  await pick('Zurück',touch?1800:900); await waitDlg(); mark('zurück im Notizbuch'); await p.waitForTimeout(2200);
  const fin=await p.evaluate(()=>({style:M.E.dlg.style,focus:M.E.dlg.opts[M.E.dlg.kf]&&M.E.dlg.opts[M.E.dlg.kf].t}));
  const vid=p.video(); await ctx.close(); const src=await vid.path(); return {tag,src,T,chk,fin,errs}; }
(async()=>{ const b=await chromium.launch(); const res=[];
  res.push(await run(b,'desktop',{viewport:{width:960,height:600}}));
  res.push(await run(b,'telefon',{...devices['iPhone 13'],viewport:{width:844,height:390},isMobile:true,hasTouch:true}));
  console.log(JSON.stringify(res,null,1)); await b.close(); })();

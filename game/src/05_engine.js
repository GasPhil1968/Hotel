/* ===== 05_engine.js — Spielstand, Räume, Figuren, Wegfindung, Marko/Mala-Wechsel, Geister, Skript-API, Dialoge, Notizbuch =====
   Marko ist lebendig: er nimmt, benutzt, öffnet, redet mit Lebenden. Mala ist ein Geist: sie geht durch Wände,
   sieht Verborgenes, spürt Nachhall, spricht mit Geistern, lauscht Lebenden. Sie ist an Marko gebunden. */
(function(M){
'use strict';
var P=M.P, T=M.T, Buf=M.Buf, A_=M.ANIMS;
var W=320, H=200, SH=144;
M.W=W; M.H=H;
M.ROOMS={}; M.ART={}; M.ITEMS={}; M.COMBOS={}; M.NOTES={}; M.DEDUCE={}; M.OVERLAYS={}; M.PHASES={}; M.MAPLOCS=[];
M.defineArt=function(id,def){ def.id=id; M.ART[id]=def; return def; };
M.defineRoom=function(def){ def.width=def.width||W; def.hotspots=def.hotspots||[]; def.byId={}; def.hotspots.forEach(function(h){ def.byId[h.id]=h; h.room=def.id; }); M.ROOMS[def.id]=def; return def; };
M.defineItems=function(o){ Object.keys(o).forEach(function(k){ if (M.ITEMS[k]) throw new Error('Gegenstand doppelt: '+k); o[k].id=k; M.ITEMS[k]=o[k]; }); };
M.defineCombos=function(o){ Object.keys(o).forEach(function(k){ M.COMBOS[k]=o[k]; }); };
M.defineNotes=function(o){ Object.keys(o).forEach(function(k){ if (M.NOTES[k]) throw new Error('Notiz doppelt: '+k); var v=o[k]; M.NOTES[k]=typeof v==='string'?{t:v}:v; M.NOTES[k].id=k; }); };
M.defineDeductions=function(o){ Object.keys(o).forEach(function(k){ M.DEDUCE[k]=o[k]; }); };
M.defineOverlay=function(k,fn){ M.OVERLAYS[k]=fn; };
M.definePhases=function(o){ Object.keys(o).forEach(function(k){ M.PHASES[k]=o[k]; }); };

// ---------------------------------------------------------------- Spielstand
function freshGame(){ return { v:1, phase:'pro', tod:'day', active:'marko', malaOn:false, pos:{marko:{room:null,x:160,y:120,f:'R'},mala:{room:null,x:150,y:120,f:'R'}},
  flags:{}, inv:[], notes:[], noteNew:{}, rooms:{}, seen:{}, cyc:{}, playMs:0, map:{}, mapKnown:{}, hints:{}, ended:false }; }
M.freshGame=freshGame;
var GS=freshGame(); M.GS=GS;
var room=null, S={};
function RS(id){ var r=M.ROOMS[id]; if (!r) throw new Error('kein Raum '+id); if (!GS.rooms[id]) GS.rooms[id]=r.state?r.state(GS):{}; return GS.rooms[id]; }
M.RS=RS;
M.E={}; var E=M.E;   // geteilter Engine-Zustand für die UI-Datei
E.get=function(){ return {room:room,S:S,GS:GS}; };

// ---------------------------------------------------------------- Bildspeicher
var bg=null, layers=[], dirty=true;
function rebuild(){ if (!room) return; var tod=todOf(); M.PAL3=!!(M.k3Fx && M.k3Fx('pal',room,GS));   // Mostar: feinere, farbverschobene Rampen (21_k3_look.js)
  try{ bg=room.paint(S,GS,tod); layers=room.layers?room.layers(S,GS,tod):[]; } finally{ M.PAL3=false; } dirty=false; if (M.k3AfterRebuild) M.k3AfterRebuild(room,S,GS,tod,bg,layers); }
function todOf(){ return (room && room.tod) ? (typeof room.tod==='function'?room.tod(GS):room.tod) : GS.tod; }
M.todOf=todOf;

// ---------------------------------------------------------------- Wegfindung (2-px-Raster, A*, String-Pulling), je Figur eine Karte
var NW=160, NH=72, navs={marko:null,mala:null}, navDirty=true;
function walkFor(who){ return function(x,y){ if (!room||!room.walk) return false; if (x<0||y<0||x>=room.width||y>=SH) return false; var m=!!room.walk(x,y,S,GS); if (who==='mala' && !m && room.walkG) m=!!room.walkG(x,y,S,GS); return m; }; }
function buildNav(){ NW=Math.ceil(room.width/2); ['marko','mala'].forEach(function(w){ var f=walkFor(w), n=new Uint8Array(NW*NH); for (var j=0;j<NH;j++) for (var i=0;i<NW;i++) n[j*NW+i]=f(i*2+1,j*2+1)?1:0; navs[w]=n; }); navDirty=false; }
function cellOk(n,i,j){ return i>=0&&j>=0&&i<NW&&j<NH&&n[j*NW+i]===1; }
function nearestCell(n,x,y){ var ci=Math.floor(x/2), cj=Math.floor(y/2); if (cellOk(n,ci,cj)) return [ci,cj];
  for (var r=1;r<160;r++) for (var dj=-r;dj<=r;dj++) for (var di=-r;di<=r;di++){ if (Math.max(Math.abs(di),Math.abs(dj))!==r) continue; if (cellOk(n,ci+di,cj+dj)) return [ci+di,cj+dj]; } return [ci,cj]; }
function nearestPoint(who,x,y){ if (navDirty) buildNav(); if (walkFor(who)(x,y)) return [x,y]; var c=nearestCell(navs[who],x,y); return [c[0]*2+1,c[1]*2+1]; }
M.nearestPoint=nearestPoint;
function los(n,ax,ay,bx,by){ var d=Math.max(Math.abs(bx-ax),Math.abs(by-ay)); for (var k=0;k<=d;k++){ var t=d?k/d:0, x=ax+(bx-ax)*t, y=ay+(by-ay)*t; if (!cellOk(n,Math.floor(x/2),Math.floor(y/2))) return false; } return true; }
function Heap(){ this.a=[]; }
Heap.prototype.push=function(p,v){ var a=this.a; a.push([p,v]); var i=a.length-1; while (i>0){ var j=(i-1)>>1; if (a[j][0]<=a[i][0]) break; var t=a[i]; a[i]=a[j]; a[j]=t; i=j; } };
Heap.prototype.pop=function(){ var a=this.a, top=a[0], last=a.pop(); if (a.length){ a[0]=last; var i=0; for(;;){ var l=i*2+1, r=l+1, m=i; if (l<a.length&&a[l][0]<a[m][0]) m=l; if (r<a.length&&a[r][0]<a[m][0]) m=r; if (m===i) break; var t=a[i]; a[i]=a[m]; a[m]=t; i=m; } } return top; };
function findPath(who,sx,sy,tx,ty){ if (navDirty) buildNav(); var n=navs[who];
  var s=nearestCell(n,sx,sy), t=nearestCell(n,tx,ty), tgt=walkFor(who)(tx,ty)?[tx,ty]:[t[0]*2+1,t[1]*2+1];
  if (los(n,sx,sy,tgt[0],tgt[1])) return [tgt];
  var N=NW*NH, g=new Float32Array(N).fill(1e9), came=new Int32Array(N).fill(-1), open=new Heap(), closed=new Uint8Array(N), si=s[1]*NW+s[0], ti=t[1]*NW+t[0];
  g[si]=0; open.push(0,si);
  while (open.a.length){ var cur=open.pop()[1]; if (cur===ti) break; if (closed[cur]) continue; closed[cur]=1; var ci=cur%NW, cj=(cur/NW)|0;
    for (var dj=-1;dj<=1;dj++) for (var di=-1;di<=1;di++){ if (!di&&!dj) continue; var ni=ci+di, nj=cj+dj; if (!cellOk(n,ni,nj)) continue; if (di&&dj&&(!cellOk(n,ci+di,cj)||!cellOk(n,ci,cj+dj))) continue;
      var k=nj*NW+ni, ng=g[cur]+(di&&dj?1.414:1); if (ng<g[k]){ g[k]=ng; came[k]=cur; open.push(ng+Math.hypot(ni-t[0],nj-t[1]),k); } } }
  if (came[ti]<0 && ti!==si) return [tgt];
  var cells=[]; for (var c=ti;c!==si&&c>=0;c=came[c]) cells.push(c); cells.reverse();
  var pts=cells.map(function(c){ return [(c%NW)*2+1,((c/NW)|0)*2+1]; }); if (pts.length) pts[pts.length-1]=tgt; else pts=[tgt];
  var out=[], cx=sx, cy=sy, i=0; while (i<pts.length){ var far=i; for (var q=pts.length-1;q>i;q--){ if (los(n,cx,cy,pts[q][0],pts[q][1])){ far=q; break; } } out.push(pts[far]); cx=pts[far][0]; cy=pts[far][1]; i=far+1; }
  return out; }
function inPoly(x,y,pts){ var c=false; for (var i=0,j=pts.length-1;i<pts.length;j=i++){ var a=pts[i], b=pts[j]; if (((a[1]>y)!==(b[1]>y)) && (x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])) c=!c; } return c; }
M.inPoly=inPoly;
// Lauffläche aus Polygonen minus Löcher (Rechtecke [x,y,w,h] oder Polygone); holes darf eine Funktion von S,GS sein
M.walkPolys=function(polys,holes){ return function(x,y,S,GS){ var ok=false; for (var i=0;i<polys.length;i++) if (inPoly(x,y,polys[i])){ ok=true; break; } if (!ok) return false;
  var hs=typeof holes==='function'?holes(S,GS):(holes||[]); for (i=0;i<hs.length;i++){ var h=hs[i]; if (typeof h[0]==='number'){ if (x>=h[0]&&x<h[0]+h[2]&&y>=h[1]&&y<h[1]+h[3]) return false; } else if (inPoly(x,y,h)) return false; } return true; }; };

// ---------------------------------------------------------------- Uhr, Timer
var gt=0, paused=false, timers=[];
function wait(ms){ return new Promise(function(r){ timers.push({t:gt+ms,r:r}); }); }
function tickTimers(){ var due=[]; for (var i=timers.length-1;i>=0;i--){ if (gt>=timers[i].t){ due.push(timers[i].r); timers.splice(i,1); } } due.forEach(function(r){ r(); }); }
E.gt=function(){ return gt; };

// ---------------------------------------------------------------- Figuren
function Actor(id,o){ this.id=id; this.ch=o.ch||id; this.x=o.x===undefined?160:o.x; this.y=o.y===undefined?120:o.y; this.f=o.f||'R'; this.mode='idle'; this.anim=null; this.fi=0; this.ft=0; this.path=[]; this.res=null; this.hooks=null;
  this.idleT=0; this.visible=o.visible!==false; this.idle=o.idle||null; this.talk=o.talk||null; this.color=o.color===undefined?(M.CAST_COLORS[this.ch]||P.s6):o.color; this.name=o.name||id;
  this.step=o.step||4; this.speed=o.speed||85; this.frozen=null; this.base=o.base||0; this.ghost=!!o.ghost; this.player=!!o.player; this.speechY=o.speechY||null; this.scale=o.scale||1; this.noShadow=!!o.noShadow||this.ghost; this.alpha=o.alpha; this.who=o.who||null; this.reveal=!!o.reveal; this.anchor=o.anchor||null; }   // reveal: Marko sieht einen Geist erst, wenn Mala ihn gefunden hat (A.found)
var ACT={}; M.ACT=ACT;
function player(){ return ACT[GS.active]; }
E.player=player;
// Mala hält inne, wenn ein Fährhorn oder eine Glocke im Raumklang ertönt, und dreht sich zum Geräusch (nicht blockierend)
var REACT_EV=/^(horn|hornNear|bellFar|bellSmall|bellBig)$/;
M.onAmbient=function(name,p){ if (!REACT_EV.test(name)) return; var a=ACT.mala; if (!a||!GS.malaOn||!a.visible) return; var now=gt; if (now-(E.lastReact||-1e9)<14000) return;
  setTimeout(function(){ if (!ACT.mala||ACT.mala!==a||a.mode!=='idle'||E.busy||E.dlg||E.overlay||E.screen!=='game') return; E.lastReact=gt; if (p<-0.25) a.f='L'; else if (p>0.25) a.f='R'; playAnimOn(a,'look'); },500); };
function charAnim(a,name){ var ch=M.CHARS[a.ch]; return (ch&&ch.anims&&ch.anims[name])||A_[name]; }
function idleSetFor(a){ if (a.idle){ var an=charAnim(a,a.idle); if (an) return an; } if (a.ghost && a.id==='mala') return a.f==='F'?A_.floatF:(a.f==='B'?A_.idleB:A_.floatS); return a.f==='F'?A_.idleF:(a.f==='B'?A_.idleB:A_.idleS); }
function setIdle(a){ a.mode='idle'; a.fid=null; a.anim=idleSetFor(a); a.fi=0; a.ft=0; a.idleT=0; }
function cancelRes(a){ if (a.res){ var r=a.res; a.res=null; r(false); } }
// Fußspuren im Schnee (Räume mit snowPrints in der Kunst): je Schrittkontakt ein Abdruck von Marko, der nach einer Weile wieder verweht (06_ui.js zeichnet sie); Mala als Geist hinterlässt keine
E.prints=[];
function addPrint(a,side){ var dir=a.f==='L'?-1:1; E.prints.push({room:room&&room.id,x:Math.round(a.x+side*2*dir),y:Math.round(a.y-(side<0?0:1)),at:gt,g:!!a.ghost,dir:dir}); if (E.prints.length>240) E.prints.splice(0,E.prints.length-240); }
// Telefonate (alle Kapitel): beim ersten Satz eines Gesprächs nimmt Marko das Handy aus der Tasche und wählt (Tastentöne, Freizeichen) – oder nimmt nur ab, wenn es
// eben geklingelt hat (A.sfx('phone')). Er hält es am Ohr, bis drei Sekunden lang kein Telefonsatz mehr kam (M.update). Die Person am anderen Ende spricht mit Porträt (06_ui.js).
var PH={with:null,last:0,rang:0,on:false,prevIdle:null,prevTalk:null};
function phoneIntro(who){ var a=ACT.marko; if (!a||!actorShown(a)||GS.active!=='marko'||a.mode==='walk'||a.sit) return Promise.resolve();
  var incoming=(gt-PH.rang)<7000; PH.on=true; PH.with=who; PH.last=gt; PH.prevIdle=a.idle||null; PH.prevTalk=a.talk||null;
  if (!incoming) wait(560).then(function(){ if (PH.on) M.sfx('dialpad'); });
  return playAnimOn(a,incoming?'answer':'dial',null,false).then(function(){ a.idle='phoneHold'; a.talk='phoneTalk'; setIdle(a); PH.last=gt; if (incoming) return wait(160); M.sfx('ringback'); return wait(2300).then(function(){ PH.last=gt; }); }); }
function phoneEnd(){ if (!PH.on) return; PH.on=false; PH.with=null; var a=ACT.marko; if (a){ a.idle=PH.prevIdle; a.talk=PH.prevTalk; if (a.mode==='idle') setIdle(a); } }
E.phoneEnd=phoneEnd; E.phoneOn=function(){ return PH.on; };
function walkActor(a,x,y){ cancelRes(a); var who=a.id==='mala'?'mala':'marko'; var p=nearestPoint(who,x,y);
  if (Math.abs(p[0]-a.x)<2&&Math.abs(p[1]-a.y)<2){ a.x=p[0]; a.y=p[1]; if (a.mode==='walk') setIdle(a); return Promise.resolve(true); }
  a.path=findPath(who,a.x,a.y,p[0],p[1]); if (a.mode!=='walk'){ a.mode='walk'; a.fi=0; a.ft=0; } a.frozen=null;
  return new Promise(function(r){ a.res=r; }); }
function playAnimOn(a,name,hook,hold){ var an=charAnim(a,name); if (!an){ if (hook) hook(); return Promise.resolve(); } cancelRes(a);
  a.mode='anim'; a.anim=an; a.fi=0; a.ft=0; a.hold=!!hold; a.frozen=null; a.hooks={i:M.CONTACT[name]===undefined?-1:M.CONTACT[name],fn:hook,done:false};
  var v=an[0][0].v; if (v==='S'&&(a.f==='F'||a.f==='B')) a.f='R'; if (v==='B') a.f='B'; if (v==='F') a.f='F';
  if (a.hooks.i===0&&hook){ a.hooks.done=true; hook(); }
  return new Promise(function(r){ a.res=r; }); }
// ---------------------------------------------------------------- Eigenleben: Sprechgesten, Gesten im Leerlauf, Hinsehen, Umdrehen
// Sprechen: je Satz eine von mehreren Gesten (erklären mit einer oder beiden Händen, ruhig mit Nicken, offene Hand); eigene talkS einer Figur gehen vor
var TALK_S=['talkS','talkS2','talkS3','talkS4'], TALK_F=['talkF','talkF2','talkF3'];
function talkSet(a,v){ var ch=M.CHARS[a.ch], own=ch&&ch.anims&&ch.anims[v==='F'?'talkF':'talkS']; if (own) return own;
  if (a._sp!==E.speech){ a._sp=E.speech; a._tv=Math.floor(Math.random()*12); } var L=v==='F'?TALK_F:TALK_S; return A_[L[a._tv%L.length]]||A_[L[0]]; }
// Gesten im Leerlauf: wer ohne eigene Tätigkeit dasteht, tut ab und zu etwas (Hände in die Taschen, über die Schulter sehen, auf die Uhr,
// Nacken reiben, seufzen, Arme verschränken, Gewicht verlagern …). Marko erst, wenn der Spieler ihn ein paar Sekunden stehen lässt.
// Nie während einer Szene, eines Gesprächs oder eines Menüs; eine Geste ist nur eine vorübergehende Leerlauffolge (a.fid), der Modus bleibt 'idle'.
var FID={ mk:{S:[['fgPockets',4],['fgLookBack',2],['fgWatch',1],['fgChin',2],['fgSigh',2],['fgCollar',1],['fgShift',2],['fgArms',1]], F:[['fgPocketsF',2],['fgLookF',3],['fgShiftF',2],['fgArmsF',1]], B:[['fgShiftB',1],['fgLookB',1]]},
  mala:{S:[['malaLookBack',2],['malaHug',2],['malaPeer',1]], F:[['malaLookF',2]], B:[]},
  npc:{S:[['look',2],['fgShift',3],['fgChin',1],['fgArms',2],['fgBehind',2],['fgWatch',1],['fgSigh',1],['fgYawn',1],['fgLookBack',1],['fgPockets',2]], F:[['fgLookF',3],['fgShiftF',2],['fgArmsF',2],['rubHands',1],['fgScratchF',1],['fgPocketsF',1]], B:[['fgShiftB',1],['fgLookB',1]]} };
M.FIDGETS=FID;
var PAUSE_RE=/^pause/;
function chatPartner(a){ var best=null, bd=1e9; Object.keys(ACT).forEach(function(k){ var o=ACT[k]; if (o===a||o.player||o.id==='mala'||o.id==='marko'||!o.visible||o.ghost||o.mode!=='idle'||o.frozen||o.sit||!actorShown(o)||(E.speech&&E.speech.who===o.id)) return;
    var dx=o.x-a.x, dy=Math.abs(o.y-a.y); if (Math.abs(dx)>52||Math.abs(dx)<8||dy>24) return;
    var aOk=a.f==='F'||(a.f==='R'&&dx>0)||(a.f==='L'&&dx<0), oOk=o.f==='F'||(o.f==='R'&&dx<0)||(o.f==='L'&&dx>0); if (!aOk||!oOk) return; if (Math.abs(dx)<bd){ bd=Math.abs(dx); best=o; } }); return best; }
function quiet(){ return E.screen==='game' && !E.busy && !E.dlg && !E.overlay && !E.pick; }
function fidgetTick(a){ if (a.frozen || a.mode!=='idle' || a.fid || a.sit || (a.idle && !PAUSE_RE.test(a.idle)) || (a.ghost && a.id!=='mala') || a.noFidget) return;
  if (!quiet() || (E.conv && E.conv.npc===a.id)){ a.fidAt=Math.max(a.fidAt||0,gt+2500); return; }
  if (!a.fidAt){ a.fidAt=gt+3000+Math.random()*7000; return; }
  if (gt<a.fidAt) return;
  if (a.player && a.idleT<4000){ a.fidAt=gt+1200; return; }
  var cur=idleSetFor(a), v0=cur&&cur[0]&&cur[0][0]&&cur[0][0].v, view=v0==='F'?'F':(v0==='B'?'B':'S');   // Ansicht der laufenden Leerlauffolge, nicht a.f
  // zwei, die nah beieinander stehen und sich zugewandt sind, reden ab und zu miteinander (stumm, nur Mund und Hände); der andere sieht zu
  if (!a.player && a.id!=='mala' && view!=='B' && Math.random()<0.4){ var pt=chatPartner(a); if (pt){ var chT=M.CHARS[a.ch], own=chT&&chT.anims&&chT.anims[view==='F'?'talkF':'talkS'], L0=view==='F'?TALK_F:TALK_S, ts=own||A_[L0[Math.floor(Math.random()*L0.length)]]||A_.talkS;
    var rep=ts.concat(ts,ts), dur=0; rep.forEach(function(f){ dur+=f[1]; }); a.fid=rep; a.fidLast='chat'; a.anim=rep; a.fi=0; a.ft=0; pt.listenTo=a; pt.listenUntil=gt+dur+600; a.fidAt=gt+dur+5000+Math.random()*9000; return; } }
  var ch=M.CHARS[a.ch], set=(ch&&ch.fidgets)||(a.id==='marko'?FID.mk:(a.id==='mala'?FID.mala:FID.npc)), pool=set[view];
  if (!pool||!pool.length){ a.fidAt=gt+5000; return; }
  var tot=0, i; for (i=0;i<pool.length;i++) if (pool[i][0]!==a.fidLast) tot+=pool[i][1]; var r=Math.random()*tot, name=pool[0][0];
  for (i=0;i<pool.length;i++){ if (pool[i][0]===a.fidLast) continue; r-=pool[i][1]; if (r<=0){ name=pool[i][0]; break; } }
  var an=charAnim(a,name), v=an&&an[0][0].v; if (!an || v!==view){ a.fidAt=gt+2000; return; }
  a.fid=an; a.fidLast=name; a.anim=an; a.fi=0; a.ft=0; a.fidAt=gt+(a.player?10000:7000)+Math.random()*(a.player?12000:12000); }
// Hinsehen: Nebenfiguren sehen zu dem, der gerade spricht, oder zu Marko (Mala), wenn er nah vorbeigeht. Von vorn wandern die Augen,
// in der Seitenansicht dreht sich eine Figur ohne eigene Tätigkeit um, wenn er hinter ihr stehen bleibt, und nach einer Weile wieder zurück.
function attentionTick(a){ if (a.id==='mala' || a.id==='marko' || !a.visible || a.noLook || a.ghost){ a.glance=null; a.lookF=null; a.headBack=false; return; }
  var tgt=null, sp=E.speech&&E.speech.who&&ACT[E.speech.who], pl=player(), lis=(a.listenTo && gt<a.listenUntil && a.listenTo.visible)?a.listenTo:null;
  if (sp && sp!==a && Math.abs(sp.x-a.x)<140 && actorShown(sp)) tgt=sp;
  else if (lis) tgt=lis;
  else if (pl && pl!==a && actorShown(pl) && Math.abs(pl.x-a.x)<70 && Math.abs(pl.y-a.y)<46) tgt=pl;
  // wer spricht, wird angesehen; Marko im Vorbeigehen nur mit Blicken, die kommen und gehen (ein paar Sekunden hin, dann wieder zur Sache)
  if (tgt && tgt===pl && tgt!==sp){ if (!a.glT || gt>=a.glT){ a.glOn=!a.glOn; a.glT=gt+(a.glOn?2200+Math.random()*2200:2600+Math.random()*4400); } } else { a.glOn=!!tgt; a.glT=0; }
  a.glance=(tgt && a.glOn && !(E.speech&&E.speech.who===a.id))?(tgt.x<a.x-4?'l':(tgt.x>a.x+4?'r':null)):null;
  var side=a.f==='L'||a.f==='R', act=!!(a.idle && !PAUSE_RE.test(a.idle)), calm=quiet() && a.mode==='idle' && !a.frozen && !a.sit && !(E.conv&&E.conv.npc===a.id);
  var near=pl && actorShown(pl) && Math.abs(pl.x-a.x)<54 && Math.abs(pl.y-a.y)<40, behind=!!(near && ((a.f==='R'&&pl.x<a.x-3)||(a.f==='L'&&pl.x>a.x+3)));
  // mit eigener Tätigkeit (auch im Sitzen): nur der Kopf dreht sich über die Schulter, die Hände arbeiten weiter
  if (side && act && calm){ if (behind && !a.headBack && gt>(a.lookCool||0)){ if (!a.lookWant) a.lookWant=gt+300+Math.random()*600; else if (gt>=a.lookWant){ a.headBack=true; a.lookUntil=gt+2200+Math.random()*2400; } }
    else if (!behind) a.lookWant=0;
    if (a.headBack && (gt>a.lookUntil || !near)){ a.headBack=false; a.lookWant=0; a.lookCool=gt+5000+Math.random()*5000; } }
  else if (a.headBack){ a.headBack=false; }
  // ohne Tätigkeit (oder in einer Pause): ganz umdrehen, nach einer Weile wieder zurück
  if (!side || act || !calm){ if (a.lookF) a.lookF=null; return; }
  if (behind && !a.lookF && gt>(a.lookCool||0)){ if (!a.lookWant) a.lookWant=gt+350+Math.random()*600; else if (gt>=a.lookWant){ a.lookF=a.f==='R'?'L':'R'; a.lookUntil=gt+4000+Math.random()*3000; a.fid=null; } }
  else if (!behind && !a.lookF) a.lookWant=0;
  if (a.lookF){ if (near && pl.mode==='walk') a.lookUntil=Math.max(a.lookUntil,gt+2500); if (gt>a.lookUntil || !near){ if (!near && gt<a.lookUntil-1500) a.lookUntil=gt+1500; else { a.lookF=null; a.lookWant=0; a.lookCool=gt+4000+Math.random()*4000; } } } }
E.faceOf=function(a){ return a.lookF||a.f; };
function faceOn(a,f){ if (!a||a.f===f) return Promise.resolve(); a.f=f; if (a.mode!=='anim'&&a.mode!=='walk') setIdle(a); return Promise.resolve(); }
function updateActor(a,dt){ var ef=a.lookF||a.f; if (ef!==a._pf){ if ((ef==='L'&&a._pf==='R')||(ef==='R'&&a._pf==='L')) a.turnAt=gt; a._pf=ef; }
  if (a.frozen) return;
  if (a.mode==='walk'){ a.ft+=dt; var spd=a.speed*(M.k3SpeedK?M.k3SpeedK(a):1);   // Kapitel 3: eigene Gangarten (21_k3_look.js)
    while (a.ft>=spd && a.mode==='walk'){ a.ft-=spd; var tg=a.path[0]; if (!tg){ arrive(a); break; }
      var dx=tg[0]-a.x, dy=tg[1]-a.y, side=Math.abs(dx)>=Math.abs(dy)*0.8, step=side?a.step:2.4, dist=side?Math.abs(dx):Math.abs(dy);
      if (dist<=0.01 && Math.hypot(dx,dy)>0.01){ step=Math.hypot(dx,dy); }
      a.f=side?(dx<0?'L':'R'):(dy<0?'B':'F');
      var d2=Math.hypot(dx,dy); if (d2<=step){ a.x=tg[0]; a.y=tg[1]; a.path.shift(); if (!a.path.length){ arrive(a); break; } } else { var k=step/d2; a.x+=dx*k; a.y+=dy*k; }
      a.fi=(a.fi+1)%8; if ((a.fi===0||a.fi===4) && !a.ghost && a.id==='marko' && room && !room.noActor) M.footstep((a.x-E.camX-160)/160);
      if ((a.fi===0||a.fi===4) && room && room.snowPrints && a.id==='marko') addPrint(a,a.fi===0?-1:1); } }   // nur Marko: Mala ist ein Geist und hinterlässt keine Spuren
  else if (a.mode==='anim'){ a.ft+=dt; var an=a.anim;
    while (a.mode==='anim' && a.ft>=an[a.fi][1]){ a.ft-=an[a.fi][1]; a.fi++;
      if (a.hooks&&!a.hooks.done&&a.fi===a.hooks.i){ a.hooks.done=true; if (a.hooks.fn) a.hooks.fn(); }
      if (a.fi>=an.length){ if (a.hooks&&!a.hooks.done&&a.hooks.fn){ a.hooks.done=true; a.hooks.fn(); } var last=an[an.length-1][0]; setIdle(a); if (a.hold){ a.frozen=last; a.hold=false; } var r=a.res; a.res=null; if (r) r(true); break; } } }
  else { var talking=E.speech && E.speech.who===a.id, set;
    if (talking){ a.fid=null; var tn=a.talk?charAnim(a,a.talk):null; set=tn||(a.f==='B'?idleSetFor(a):talkSet(a,a.f==='F'?'F':'S')); if (a.idle && /sit|mend|cards|guitar/.test(a.idle) && !tn){ set=charAnim(a,'sitTalk')||idleSetFor(a); } }
    else if (a.fid) set=a.fid;
    else set=idleSetFor(a);
    if (a.anim!==set){ a.anim=set; a.fi=0; a.ft=0; }
    a.ft+=dt; a.idleT+=dt; var guard=0; while (a.ft>=a.anim[a.fi][1] && guard++<50){ a.ft-=a.anim[a.fi][1]; a.fi++; if (a.fi>=a.anim.length){ a.fi=0; if (a.fid && a.anim===a.fid){ a.fid=null; a.anim=idleSetFor(a); } } }
    if (!talking) fidgetTick(a);
    if (!a.player) attentionTick(a);
    if (a.routine && !a.player) routineTick(a);
    // Mala folgt Marko, wenn sie nicht gespielt wird
    // nicht, wenn sie sitzt oder die Szene sie festhält (Bank an der Riva, Sustipan, Busbahnhof)
    if (a.id==='mala' && GS.active==='marko' && GS.malaOn && ACT.marko && !E.busy && room && !room.noFollow && !GS.flags['mala.lock'] && !(a.idle && /sit/.test(a.idle))){ var mk=ACT.marko, tx=mk.x+(mk.f==='L'?18:-18), ty=mk.y-2;
      if (Math.hypot(a.x-tx,a.y-ty)>34 && a.mode==='idle'){ walkActor(a,tx,ty); } } } }
function arrive(a){ a.mode='idle'; setIdle(a); var r=a.res; a.res=null; if (r) r(true); }
// ---------------------------------------------------------------- Erkenntnis eines Geistes: die Gestalt wird für 5 s instabil und fängt sich wieder
// Phasen: 0–0,8 s Erstarren (Augen weit, Mund offen, kleiner Ruck), 0,8–2,6 s Flackern und Wabern, 2,6–3,6 s Höhepunkt, 3,6–5 s Stabilisieren.
// Danach blickt der Geist traurig (Stimmung 'sad'). Zeichnen: 06_ui.js (drawRealize), Klang: 04_audio.js ('realize').
var REAL_MS=5000;
function playGhostRealization(id,onComplete){ var a=ACT[id], fin=false;
  return new Promise(function(res){
    var end=function(){ if (fin) return; fin=true;
      try{ if (a && ACT[id]===a && a.realize){ a.realize=null; a.frozen=a.realizePrev||null; a.realizePrev=null; if (!a.frozen) setIdle(a); a.rtUntil=gt+4000; a.mood='sad'; } }catch(e){ console.error(e); }
      if (onComplete){ try{ onComplete(); }catch(e){ console.error(e); } } res(); };
    try{
      if (!a || !a.ghost || GS.flags['realized.'+id]){ end(); return; }    // nur einmal je Geist; fehlt die Figur, geht es einfach weiter
      GS.flags['realized.'+id]=true;
      if (a.mode==='walk'){ cancelRes(a); a.path=[]; a.mode='idle'; setIdle(a); }
      var pose=actorPose(a); cancelRes(a); a.realizePrev=a.frozen||null; a.frozen=Object.assign({},pose,{hd:'w'}); a.realize={t0:gt,seed:Math.floor(Math.random()*997)};
      try{ M.sfx('realize'); }catch(e){}
      timers.push({t:gt+REAL_MS,r:end});
    }catch(e){ console.error(e); end(); } }); }
M.playGhostRealization=playGhostRealization; E.REAL_MS=REAL_MS;
// ---------------------------------------------------------------- Tagesablauf der Nebenfiguren: Tätigkeiten wechseln, kurze Wege, umdrehen
// Schritte: ['idle',anim|null,minS,maxS] ['face',f,minS,maxS] ['anim',name] ['walk',dx,dy] (relativ zum Platz) ['home',anim] ['skip',p,n] (mit Wahrscheinlichkeit 1-p n Schritte überspringen)
function glideActor(a,x,y){ cancelRes(a); a.path=[[x,y]]; if (a.mode!=='walk'){ a.mode='walk'; a.fi=0; a.ft=0; } a.frozen=null; return new Promise(function(r){ a.res=r; }); }
function routineSteps(a){ var r=a.routine; if (typeof r==='function') r=r(S,GS,room); return (r&&r.length)?r:null; }
function routineTick(a){ if (E.busy || E.dlg || E.overlay || E.screen!=='game' || a.frozen || a.mode!=='idle' || a.rtHold) return; if (E.conv && E.conv.npc===a.id) return;
  if (gt<(a.rtUntil||0)) return; var r=routineSteps(a); if (!r){ a.rtUntil=gt+2000; return; } if (a.rtI===undefined||a.rtI>=r.length) a.rtI=0;
  var st=r[a.rtI]; a.rtI=(a.rtI+1)%r.length; var dur=function(lo,hi){ lo=lo||3; hi=hi||lo; return (lo+Math.random()*(hi-lo))*1000; }, h=a.home||[a.x,a.y,a.f];
  switch(st[0]){
    case 'idle': a.idle=st[1]||null; setIdle(a); a.rtUntil=gt+dur(st[2],st[3]); break;
    case 'face': a.f=st[1]; setIdle(a); a.rtUntil=gt+dur(st[2],st[3]); break;
    case 'anim': a.rtUntil=gt+400; playAnimOn(a,st[1]); break;
    case 'walk': a.idle=null; a.rtUntil=gt+200; glideActor(a,h[0]+st[1],h[1]+(st[2]||0)); break;
    case 'home': a.idle=null; a.rtUntil=gt+200; var an=st[1]; glideActor(a,h[0],h[1]).then(function(ok){ if (!ok) return; a.f=h[2]||a.f; if (an!==undefined) a.idle=an; setIdle(a); }); break;
    case 'skip': if (Math.random()>st[1]) a.rtI=(a.rtI+st[2])%r.length; break;
    default: a.rtUntil=gt+1000; } }
// eine Figur, die gerade angesprochen wird, bleibt stehen und unterbricht ihren Ablauf eine Weile
function holdNpc(a){ if (!a||!a.routine) return; if (a.mode==='walk'){ cancelRes(a); a.path=[]; a.mode='idle'; setIdle(a); } a.rtUntil=gt+9000; }
E.holdNpc=holdNpc;
var MOODHD={sad:'s',shock:'w'}, MOODC=new WeakMap();   // Posen sind Cache-Schlüssel (JSON), deshalb keine Zusatzfelder an ihnen
var GLC=new WeakMap();
function actorPose(a){ var p=actorPose0(a); var m=a.mood&&MOODHD[a.mood];
  if (a.glance && p && p.v==='F' && !m && (!p.hd||p.hd==='n')){ var cg=GLC.get(p); if (!cg){ cg={}; GLC.set(p,cg); } p=cg[a.glance]||(cg[a.glance]=Object.assign({},p,{hd:a.glance})); }
  if (a.headBack && p && p.v==='S' && !p.hb){ var ch2=GLC.get(p); if (!ch2){ ch2={}; GLC.set(p,ch2); } p=ch2.hb||(ch2.hb=Object.assign({},p,{hb:1})); }
  if (m && p && !(p.hd&&p.hd!=='n')){ var c=MOODC.get(p); if (!c){ c={}; MOODC.set(p,c); } p=c[m]||(c[m]=Object.assign({},p,{hd:m})); }
  var u=p?umbrellaStage(a):0; if (u>=2){ var c2=UMBC.get(p); if (!c2){ c2={}; UMBC.set(p,c2); } p=c2[u]||(c2[u]=Object.assign({},p,{um:u})); }
  if (p && M.k3Pose) p=M.k3Pose(a,p);   // Kapitel 3: Folgebewegung, Ausdruck (21_k3_look.js)
  return p; }
// Regenschirm (Wunsch des Autors: Ankunft in Mostar im Regen): Marko trägt einen, wo das Wetter der Phase Regen ist und der Raum es sagt
// (room.rain aus der Kunst: true, oder (x,y) → im Regen?). Im Regen offen (Stufe 5), unter einem Dach zu und weggesteckt (Stufe 1, nicht
// gemalt); dazwischen geht er in vier Stufen zu 75 ms auf oder zu. Beim Raumwechsel gilt der neue Zustand sofort.
var UMBC=new WeakMap();
function umbrellaWant(a){ if (a.id!=='marko' || !room || !room.rain || !GS || a.ghost) return 0;
  var w=(M.scn&&M.scn.weather)?M.scn.weather(GS):'calm'; if (w!=='rain') return 0;
  return (typeof room.rain==='function'?room.rain(a.x,a.y,GS):room.rain)?5:1; }
function umbrellaStage(a){ var want=umbrellaWant(a); if (!want){ a.umK=0; a.umRoom=null; return 0; }
  if (a.umRoom!==room || !a.umK){ a.umRoom=room; a.umK=want; a.umT=gt; return want; }
  var dt=Math.max(0,gt-(a.umT||gt)); a.umT=gt;
  if (a.umK<want) a.umK=Math.min(want,a.umK+dt/75); else if (a.umK>want) a.umK=Math.max(want,a.umK-dt/75);
  return Math.round(a.umK); }
E.umbrellaStage=umbrellaStage;
var TURN_MS=95;
function actorPose0(a){ if (a.frozen) return a.frozen;
  // beim Umdrehen von links nach rechts (oder zurück) ein kurzes Bild von vorn
  if (a.turnAt && gt-a.turnAt<TURN_MS && a.mode!=='anim' && !a.sit && !(a.idle&&/sit|mend|cards|guitar|knit/i.test(a.idle))){ var chT=M.CHARS[a.ch], anT=(chT&&chT.anims)||{};
    if (a.ghost && a.id==='mala' && a.mode!=='walk') return (A_.floatF)[0][0]; return a.mode==='walk'?((anT.walkF||A_.walkF)[a.fi%8]):A_.idleF[0][0]; }
  if (a.mode==='walk'){ var ch=M.CHARS[a.ch], anims=(ch&&ch.anims)||{};
    if (a.ghost){ var fl=a.f==='F'?A_.floatF:(a.f==='B'?A_.idleB:A_.floatS); if (a.id==='mala'){ var wS=anims.walkS||A_.walkS, wF=anims.walkF||A_.walkF, wB=anims.walkB||A_.walkB; return (a.f==='F'?wF:(a.f==='B'?wB:wS))[a.fi%8]; } return fl[0][0]; }
    var wS2=anims.walkS||A_.walkS, wF2=anims.walkF||A_.walkF, wB2=anims.walkB||A_.walkB; return (a.f==='F'?wF2:(a.f==='B'?wB2:wS2))[a.fi%8]; }
  var fr=a.anim&&a.anim[a.fi]; return fr?fr[0]:A_.idleS[0][0]; }
E.actorPose=actorPose; E.ACT=ACT;

// dunkle Räume: Marko sieht nur, was in Malas Schein oder in einem festen Licht liegt (room.dark(S,GS), room.darkLights: [[x,y,r],…])
function darkOn(){ return !!(room && room.dark && room.dark(S,GS) && GS.active==='marko'); }
function litAt(x,y){ var best=0, ma=ACT.mala; if (ma && GS.malaOn && GS.pos.mala.room===room.id && ma.visible){ var d=Math.hypot(x-ma.x,(y-(ma.y-24))*1.15); best=Math.max(best,1-d/(room.glowR||48)); }
  var L=typeof room.darkLights==='function'?room.darkLights(S,GS):(room.darkLights||[]); for (var i=0;i<L.length;i++){ var d2=Math.hypot(x-L[i][0],y-L[i][1]); best=Math.max(best,(1-d2/L[i][2])*(L[i][3]||1)); } return Math.max(0,Math.min(1,best)); }
E.darkOn=darkOn; E.litAt=litAt;
// Geister: für Marko erst sichtbar, wenn Mala sie gefunden hat
function ghostVisible(a){ if (!a.ghost||a.id==='mala') return true; if (GS.active==='mala') return true; if (a.reveal) return !!GS.flags['found.'+a.id]; return true; }
E.ghostVisible=ghostVisible;
function actorShown(a){ if (!a.visible) return false; if (a.id==='mala'){ return GS.malaOn && GS.pos.mala.room===room.id; } if (a.id==='marko') return GS.pos.marko.room===room.id && !room.noActor; return ghostVisible(a); }
E.actorShown=actorShown;

// ---------------------------------------------------------------- Sicherungspunkt für Szenen
// Läuft eine Szene (E.busy), wird beim Speichern der Stand von ihrem Beginn geschrieben, oder vom letzten A.save() darin.
// So landet beim Titelbild, beim App-Wechsel oder beim Schließen nie ein halber Ablauf im Spielstand (etwa: Handschuhe schon übergeben, Schluss noch nicht gesichert).
var busyV=false, safeGS=null;
Object.defineProperty(E,'busy',{configurable:true,enumerable:true,get:function(){ return busyV; },
  set:function(v){ v=!!v; if (v && !busyV && GS && room && !room.noSave && E.screen==='game'){ try{ syncPos(); safeGS=JSON.parse(JSON.stringify(GS)); }catch(e){} } busyV=v; }});
// ---------------------------------------------------------------- Sprechen, Overlays, Auswahl
E.speech=null; E.overlay=null; E.dlg=null; E.busy=false; E.screen='title'; E.fade=0; E.shake=0; E.card=null; E.camX=0; E.conv=null; E.msg=null; E.pick=null; E.headache=0;
var textSpeed=1, tapText=false, SPEED=[1.5,1,0.7];
try{ textSpeed=+(localStorage.getItem('mala.tspeed')||1); tapText=localStorage.getItem('mala.tap')==='1'; }catch(e){}
E.textSpeed=function(){ return textSpeed; }; E.tapText=function(){ return tapText; };
E.setText=function(sp,tap){ textSpeed=sp; tapText=tap; try{ localStorage.setItem('mala.tspeed',String(sp)); localStorage.setItem('mala.tap',tap?'1':'0'); }catch(e){} };
// Sprachfassung: wer spricht, und mit wem spricht Marko gerade? (Mit Mala spricht er Bosnisch, sonst Kroatisch)
E.trLast=null;
function trTo(w){ if (w==='marko'||w==='@marko') return (E.conv&&E.conv.npc)||((E.trLast&&gt-(E.trLastAt||0)<9000)?E.trLast:null); return null; }
function say(text,who,opt){ if (E.speech){ var prev=E.speech.res; E.speech=null; prev(); }
  var src=text, w0=who||GS.active; if (M.__speechLog) M.__speechLog.push([String(w0||''),String(src)]);   // nur Tests: wer sagt was
  if (M.lang!=='de' && M.tr){ text=M.tr(text,{who:w0,to:(opt&&opt.to!==undefined)?opt.to:trTo(w0),cat:'speech',log:true}); }
  // Interview-Ansicht (Vergleichsclip 1:50–2:30): Lange Antworten laufen in mehreren Abschnitten, getrennt an Satzgrenzen. Das Brustbild bleibt stehen,
  // nur der Text wechselt; jeder Abschnitt hat höchstens drei Zeilen im Streifen neben dem Gesicht.
  var parts=passages(text,w0,opt); if (parts.length>1){ var chain=Promise.resolve(); parts.forEach(function(t,i){ chain=chain.then(function(){ return sayOne(t,i?null:src,who,Object.assign({},opt||{},{part:i,parts:parts.length})); }); }); return chain; }
  return sayOne(text,src,who,opt); }
var PASS_W=234, PASS_L=3;   // Streifenbreite in 06_ui.js (W − Brustbild − Ränder)
function passages(text,w0,opt){ var o=opt||{}; if (!M.wrap || !text || w0==='#' || w0==='@' || o.x!==undefined || o.y!==undefined || o.from || o.voice || o.song || o.noSplit) return [text];
  if (M.wrap(text,PASS_W).length<=PASS_L) return [text];
  var sn=text.match(/[^.!?…]+(?:[.!?…]+[“”"»«)]*|$)\s*/g); if (!sn || sn.length<2) return [text];
  var out=[], cur=''; sn.forEach(function(x){ var t=(cur+x); if (cur && M.wrap(t.trim(),PASS_W).length>PASS_L){ out.push(cur.trim()); cur=x; } else cur=t; }); if (cur.trim()) out.push(cur.trim()); return out.length?out:[text]; }
function sayOne(text,src,who,opt){ var w0=who||GS.active;
  if (src!==null && M.__caps && !M.__capNext){ var ck=(w0==='marko'||w0==='@marko')&&trTo(w0)==='mala'?'marko_an_mala':String(w0||'').replace(/^@/,'')||'x'; if (ck==='#') ck='erzaehler'; if (!M.__caps[ck]) M.__capNext=ck; }   // nur Tests: erster Satz je Sprecher als Bild
  if (w0 && w0!=='marko' && w0!=='@marko' && w0!=='#' && w0!=='@'){ E.trLast=String(w0).replace(/^@/,''); E.trLastAt=gt; }
  if (E.speech){ var prev=E.speech.res; E.speech=null; prev(); }
  return new Promise(function(res){ var dur=Math.max(1400,800+text.length*52)*SPEED[textSpeed]; E.speech={text:text,src:src===null?text:src,until:gt+dur,res:res,who:who||GS.active,at:gt,opt:opt||{}};
    if (M.k3OnSay) try{ M.k3OnSay(E.speech.who,src===null?text:src,dur); }catch(e){}   // Kapitel 3: Gesichtsausdruck zum Satz (21_k3_look.js)
    var sa=ACT[E.speech.who]; if (sa && sa.id!==GS.active && E.conv && E.conv.room===room) E.conv.npc=sa.id; }); }
function endSpeech(){ if (!E.speech) return; var r=E.speech.res; E.speech=null; r(); }
E.endSpeech=endSpeech;
function showOverlay(kind,data){ return new Promise(function(res){ E.overlay={kind:kind,data:data||{},res:res,at:gt,step:0}; M.sfx('paper'); }); }
function closeOverlay(v){ if (!E.overlay) return; var r=E.overlay.res; E.overlay=null; r(v); }
E.closeOverlay=closeOverlay; E.showOverlay=showOverlay;
var faders=[];
function fadeTo(v,ms){ var from=E.fade, t0=gt; return new Promise(function(res){ faders.push({f:function(){ var k=Math.min(1,(gt-t0)/(ms||500)); E.fade=from+(v-from)*k; if (k>=1){ E.fade=v; return true; } return false; },res:res}); }); }
// Auswahl: Strings oder {t,id,silent}; liefert die id
function choose(opts,o){ o=o||{}; opts=opts.map(function(x,i){ return typeof x==='string'?{t:x,id:i}:Object.assign({id:i},x); });
  // Prüfbericht K3: Eine Auswahl liegt nie unter dem Stadtplan. Fragt eine Reiseprüfung nach (z. B. „Allein gehen / Bei ihr bleiben“),
  // schließt sich der Plan; die Auswahl bekommt die Eingaben. (Der Plan fängt sonst jeden Klick ab, solange er „unterwegs“ ist.)
  if (E.overlay && E.overlay.kind==='map'){ if (E.overlay.data) E.overlay.data.acting=false; closeOverlay(null); E.busy=true; }   // die Szene läuft weiter gesperrt; M.mapGo gibt frei
  if (o.conv!==false) convStart(null);
  var to0=trTo(GS.active);   // Sprachfassung: an wen die Antwort geht, steht fest, wenn die Auswahl aufgeht – nicht erst nach langer Bedenkzeit
  // Redesign 2: Platz merken – o.keep {t, top}: die Liste öffnet an derselben Stelle, die zuletzt gewählte Zeile hat den Fokus
  var top0=0, kf0=null; if (o.keep){ var ki=-1; opts.forEach(function(x,i){ if (ki<0 && x.t===o.keep.t) ki=i; }); if (ki>=0){ kf0=ki; top0=Math.max(0,Math.min(ki,o.keep.top||0)); } }
  return new Promise(function(res){ E.dlg={opts:opts,res:res,top:top0,kf:kf0,title:o.title||null,free:o.free,to:to0,atR:nowR(),style:o.style||null,iv:o.iv||null}; }).then(async function(op){ if (!op.bye && !op.noGray) GS.seen['ask:'+(op.sk||op.t)]=1; if (!op.silent) await say(op.t,GS.active,{to:to0}); return op.id; }); }
E.chooseDone=function(i){ var d=E.dlg; if (!d) return; E.dlg=null; E.lastDlgTop=d.top||0; E.dlgOut={d:d,k:i,at:nowR()}; d.res(d.opts[i]); };   // dlgOut: die Liste blendet aus, während die Frage oben erscheint (06_ui.js)
function convStart(npc){ if (!E.conv||E.conv.room!==room) E.conv={room:room,npc:null}; if (npc && ACT[npc]) E.conv.npc=npc; }
E.convStart=convStart;

// ---------------------------------------------------------------- Notizen
function hasNote(id){ return GS.notes.indexOf(id)>=0; }
function shownNotes(){ var n=0; GS.notes.forEach(function(id){ if (M.NOTES[id]&&M.NOTES[id].show) n++; }); return n; }
E.shownNotes=shownNotes;
function addNote(id,quiet){ if (!M.NOTES[id]) throw new Error('unbekannte Notiz '+id); if (hasNote(id)) return false; GS.notes.push(id); if (!M.NOTES[id].show) return true; GS.noteNew[id]=1; if (!quiet){ M.sfx('note'); M.sfx('pen'); E.msg={t:'Neue Notiz: '+(M.NOTES[id].s||M.NOTES[id].t),until:gt+3200,note:1,at:gt}; } return true; }
E.hasNote=hasNote; E.addNote=addNote;
// zwei Notizen verbinden: unter „Fragen“ (06_ui.js) oder von selbst (autoDeduce)
async function combineNotes(a,b){ var d=M.DEDUCE[a+'+'+b]||M.DEDUCE[b+'+'+a];
  if (!d){ M.sfx('nope'); return {ok:false,t:M.noCombo?M.noCombo(a,b,GS):'Das hängt nicht zusammen.'}; }
  if (typeof d==='function'){ return await d(API)||{ok:true}; }
  if (d.if && !d.if(GS)) { M.sfx('nope'); return {ok:false,t:(typeof d.no==='function'?d.no(GS):d.no)||'Da fehlt noch etwas.'}; }
  if (hasNote(d.to)) return {ok:false,t:'Das habe ich schon verstanden.'};
  addNote(d.to,true); M.sfx('deduce'); if (M.stampFx) M.stampFx('GELÖST'); GS.flags['deduced.'+d.to]=true; if (M.onDeduce) try{ M.onDeduce(d.to,GS); }catch(e){ console.error(e); } return {ok:true,t:M.NOTES[d.to].t,to:d.to,say:d.say}; }
E.combineNotes=combineNotes;
// Schlüsse, die Marko selbst zieht (design/SCHLUESSE.md): Sobald er beide Notizen eines gültigen Paars hat und gerade nichts läuft,
// sagt er den Schluss. Ausgenommen sind die Fragen mit Lückensatz (13_zfragen.js); die beantwortet der Spieler im Notizbuch.
// Funktionen in M.DEDUCE sind Antworten auf Fehlgriffe und laufen nie von selbst. Das Ordnen der Nacht in Kapitel 3 ist ein eigenes Rätsel
// am Küchentisch (rooms/zlata_k.js); Marko sagt nur einmal, dass es sich ordnen lässt.
var AUTO_SAY={'a3_lightseq+v3_part1':{done:'a3_lightroom',t:'Vlados Zeiten, Malas Läuten, das Licht. Das lässt sich ordnen. Am besten an Zlatas Küchentisch.'}}, autoNext=0;
function autoFind(){ var keys=Object.keys(M.DEDUCE);
  for (var i=0;i<keys.length;i++){ var k=keys[i], d=M.DEDUCE[k], p=k.split('+');
    if (!d || !hasNote(p[0]) || !hasNote(p[1])) continue;
    if (typeof d==='function'){ var sy=AUTO_SAY[k]; if (sy && !hasNote(sy.done) && !GS.flags['auto.say.'+k]) return {k:k,say:sy.t}; continue; }
    if (!d.to || hasNote(d.to) || (M.questionFor && M.questionFor(d.to))) continue;
    if (d.if && !d.if(GS)) continue;
    return {k:k,a:p[0],b:p[1]}; }
  return null; }
E.autoFind=autoFind;
async function autoDeduce(){ var f=autoFind(); if (!f) return false; var wb=E.busy; E.busy=true;
  try{ if (f.say){ GS.flags['auto.say.'+f.k]=true; await API.m(f.say); return true; }
    var res=await combineNotes(f.a,f.b); if (!res.ok) return false; GS.flags['auto.'+res.to]=true;
    var n=M.NOTES[res.to]; E.msg={t:'Schlussfolgerung: '+(n.s||n.t),until:gt+3600,note:1,at:gt};
    await API.m(res.say||n.t); return true; }
  catch(e){ console.error(e); return false; }
  finally{ E.busy=wb; } }
E.autoDeduce=autoDeduce;
// im Gespräch eine Notiz auswählen
// opt.also: Notizen, die in diesem Gespräch gültige Antworten sind; sie stehen zur Wahl, sobald man sie hat, auch wenn das Notizbuch sie sonst ausblendet
function pickNote(title,opt){ var also=(opt&&opt.also)||null; return new Promise(function(res){ E.overlay={kind:'notebook',data:{mode:'ask',title:title||'Wonach fragen?',also:also},res:res,at:gt,page:'notes'}; M.sfx('page'); }); }

// ---------------------------------------------------------------- Interaktions-Helfer
var lastClick=null;
function nsKey(key){ return (room?room.id:'')+':'+key; }
function firstTime(key){ var k=key.indexOf('!')===0?key.slice(1):nsKey(key); if (GS.seen[k]) return false; GS.seen[k]=1; return true; }
function cycle(key,arr){ var k=nsKey(key), i=GS.cyc[k]||0; GS.cyc[k]=(i+1)%arr.length; return arr[i%arr.length]; }
function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function has(id){ return GS.inv.indexOf(id)>=0; }
function give(id){ if (!M.ITEMS[id]) throw new Error('unbekannter Gegenstand '+id); if (!has(id)){ GS.inv.push(id); E.invNew=id; E.invTop=Math.max(0,Math.ceil(GS.inv.length/6)-1); } M.sfx('pickup'); }
function take(id){ var i=GS.inv.indexOf(id); if (i>=0) GS.inv.splice(i,1); if (E.pending===id) E.pending=null; var pages=Math.max(1,Math.ceil(GS.inv.length/6)); if (E.invTop>=pages) E.invTop=pages-1; }
function setR(k,v){ S[k]=v; dirty=true; navDirty=true; }
function flag(k){ return GS.flags[k]; }
function setFlag(k,v){ GS.flags[k]=(v===undefined?true:v); dirty=true; navDirty=true; }
function npcHandle(id){ var a=ACT[id]; if (!a){ var nop=function(){ return Promise.resolve(); }; return { x:160,y:120,f:'F',actor:null,say:function(t,o){ return say(t,'@'+id,Object.assign({color:M.CAST_COLORS[id]||P.s5},o||{})); },walk:nop,face:nop,anim:function(n,h){ if (h) h(); return nop(); },show:function(){},hide:function(){},place:function(){},idle:function(){},freeze:function(){},set:function(){},mood:function(){},agitate:function(){} }; }
  return { get x(){ return a.x; }, get y(){ return a.y; }, get f(){ return a.f; }, actor:a,
    say:function(t,opt){ return say(t,id,opt); }, walk:function(x,y){ a.rtUntil=gt+12000; return walkActor(a,x,y); }, face:function(f){ return faceOn(a,f); },
    routine:function(v){ if (v===false){ a.rtHold=true; } else { a.rtHold=false; if (v) a.routine=v; a.rtUntil=gt+3000; } }, home:function(x,y,f){ a.home=[x,y,f||a.f]; },
    anim:function(n,h,hold){ return playAnimOn(a,n,h,hold); }, show:function(){ a.visible=true; }, hide:function(){ a.visible=false; },
    place:function(x,y,f){ cancelRes(a); a.x=x; a.y=y; if (f) a.f=f; a.rtHold=true; setIdle(a); }, idle:function(n){ a.idle=n; setIdle(a); }, freeze:function(p){ a.frozen=p||null; }, set:function(k,v){ a[k]=v; },
    mood:function(m){ a.mood=m||null; }, agitate:function(ms){ a.agit=gt+(ms||1600); },   // Geister: Gesichtsausdruck ('sad', 'shock'), aufgewühlt (stärkeres Flimmern)
    faceMe:function(){ var p=player(); if (!p) return Promise.resolve(); return faceOn(a,p.x<a.x?'L':'R'); } }; }

// ---------------------------------------------------------------- Mala: Beitreten, Gehen, Wechseln
function malaPlaceNear(){ var mk=GS.pos.marko; var p=nearestPoint('mala',mk.x-16,mk.y-2); GS.pos.mala={room:mk.room,x:p[0],y:p[1],f:mk.f}; }
function syncPos(){ ['marko','mala'].forEach(function(k){ var a=ACT[k]; if (a && GS.pos[k].room===room.id){ GS.pos[k].x=a.x; GS.pos[k].y=a.y; GS.pos[k].f=a.f; } }); }
// nach Ivka: Mala ist bekannt, aber für Marko vorübergehend nicht wahrnehmbar – dann kommt sie nur über die Wiederkehr in der Bar zurück (o.force)
function malaJoin(o){ o=o||{}; if (GS.flags['split.afterIvka.away'] && !o.force){ E.gSuppressed=(E.gSuppressed||0)+1; return; } GS.malaOn=true; if (o.x!==undefined) GS.pos.mala={room:room.id,x:o.x,y:o.y,f:o.f||'L'}; else malaPlaceNear(); placePlayers(); var a=ACT.mala; if (a && o.fadeIn!==false){ a.fadeIn=gt; } }
function malaLeave(o){ o=o||{}; if (GS.active==='mala') switchTo('marko',true); GS.malaOn=false; var a=ACT.mala; if (a){ a.fadeOut=gt; } }
function canSwitch(){ if (!GS.malaOn||E.busy||E.dlg||E.overlay||E.screen!=='game'||GS.flags['mala.lock']||GS.flags['mala.unknown']||GS.flags['mala.noSwitch']||GS.flags['split.afterIvka.away']) return false; if (room && (room.noMala||room.noSwitch)) return false; return true; }
E.canSwitch=canSwitch;
async function switchTo(who,silent){ if (GS.active===who) return; E.pending=null; E.pop=null;   // Touch-Konzept T09: eine Gegenstandswahl oder ein offenes Verb-Menü gehört der vorigen Figur
  syncPos(); GS.active=who; M.setGhostAudio(who==='mala'); if (!silent) M.sfx('whoosh');
  var target=GS.pos[who].room; if (target && target!==room.id){ await gotoRoom(target,{x:GS.pos[who].x,y:GS.pos[who].y,f:GS.pos[who].f,noEnter:true,fadeMs:250,keepPos:true}); }
  else { placePlayers(); E.switchFx=gt; }
  snapCamera();
  // Raum darf auf den Wechsel reagieren (z. B. Mala hört unten, was Marko oben ausgelöst hat): läuft direkt danach, der Wechsel wartet nicht darauf
  var rr=room; if (rr && rr.onSwitch && !E.busy){ Promise.resolve().then(async function(){ if (E.busy || room!==rr) return; E.busy=true; try{ await rr.onSwitch(API,who); } catch(e){ console.error(e); } finally{ E.busy=false; } }); } }
E.switchChar=function(){ if (!canSwitch()) return; switchTo(GS.active==='marko'?'mala':'marko'); };
E.switchTo=switchTo;

// ---------------------------------------------------------------- Skript-API
var API={
  // Sprechen: say = gerade gespielte Figur, m = Marko, g = Mala, narrate = Erzähler
  say:function(t,o){ return say(t,GS.active,o); }, m:function(t,o){ return say(t,ACT.marko?'marko':'@marko',Object.assign({color:M.CAST_COLORS.marko},o||{})); },
  // Mala spricht. Solange sie nach Ivka für Marko nicht wahrnehmbar ist, kommt keine Zeile durch – auch keine aus verzögerten Abläufen (für Tests gezählt).
  // In der Stimmenphase ist sie nur eine Stimme ohne Porträt; die steigenden Kopfschmerzen gibt es nur noch für alte Spielstände.
  g:function(t,o){ if (GS.flags['split.afterIvka.away']){ E.gSuppressed=(E.gSuppressed||0)+1; return Promise.resolve(); }
    o=Object.assign({color:M.CAST_COLORS.mala},o||{}); if ((GS.flags['mala.voice']||GS.flags['mk.outline']) && GS.active==='marko'){ o.voice=true; o.noPortrait=true;
      if (GS.flags['split.intro.legacy']){ GS.flags['mk.ache']=Math.min(9,(GS.flags['mk.ache']||0)+1); E.headache=gt+1500+GS.flags['mk.ache']*120; } else E.headache=Math.max(E.headache||0,gt+1200); M.sfx('static'); }
    return say(t,(ACT.mala&&actorShown(ACT.mala))?'mala':'@mala',o); },
  // die Schwelle: ein Licht, durch das Mala die Geister hinüberbringt (x,y in Weltkoordinaten, y = Fußpunkt)
  crossOpen:function(x,y,o){ o=o||{}; E.crossing={x:x,y:y,w:o.w||16,h:o.h||70,at:gt,close:0}; M.sfx('shimmer'); return API.wait(o.wait===undefined?1400:o.wait); },
  crossClose:function(){ if (E.crossing){ E.crossing.close=gt; } return API.wait(1300).then(function(){ E.crossing=null; }); },
  narrate:function(t){ return say(t,'#',{color:P.l0}); }, /* Erzähler: heller als Beige; über hellem Grund wechselt 06_ui.js auf dunkle Schrift */ voice:function(t,col,x,y){ return say(t,'@',{color:col,x:x,y:y}); },
  phoneVoice:function(t,who){ who=who||'vesna'; var pre=PH.on?Promise.resolve():phoneIntro(who); PH.with=who;
    return pre.then(function(){ return say(t,'@'+who,{color:M.CAST_COLORS[who]||P.y5,phone:1}); }).then(function(r){ PH.last=gt; return r; }); },
  phoneHangUp:function(){ phoneEnd(); },
  wait:wait, face:function(f){ return faceOn(player(),f); }, walk:function(x,y){ return walkActor(player(),x,y); },
  walkM:function(x,y){ return ACT.marko?walkActor(ACT.marko,x,y):Promise.resolve(); }, walkG:function(x,y){ return ACT.mala?walkActor(ACT.mala,x,y):Promise.resolve(); },
  anim:function(n,h,hold){ return playAnimOn(player(),n,h,hold); }, animM:function(n,h,hold){ return ACT.marko?playAnimOn(ACT.marko,n,h,hold):Promise.resolve(); }, animG:function(n,h,hold){ return ACT.mala?playAnimOn(ACT.mala,n,h,hold):Promise.resolve(); },
  faceM:function(f){ return faceOn(ACT.marko,f); }, faceG:function(f){ return faceOn(ACT.mala,f); },
  sfx:function(n){ if (n==='phone') PH.rang=gt; M.sfx(n); }, music:function(n){ M.music(n); }, ambient:function(n,p,v){ M.ambientEvent(n,p,v); },
  set:setR, has:has, give:give, take:take, first:firstTime, cycle:cycle, pick:pick, flag:flag, setFlag:setFlag, npc:npcHandle, R:RS,
  note:function(id,q){ return addNote(id,q); }, hasNote:hasNote, askNote:pickNote,
  choose:choose, overlay:showOverlay,
  doc:function(d){ return showOverlay('doc',d); }, memory:function(d){ M.sfx('shimmer'); return showOverlay('memory',d); }, puzzle:function(d){ return showOverlay('puzzle',d); }, arrange:function(d){ return showOverlay('arrange',d); }, halves:function(d){ return showOverlay('halves',d); }, glyphs:function(d){ return showOverlay('glyphs',d); },
  card:function(c){ return showCard(c); }, fade:function(v,ms){ return fadeTo(v,ms); }, shake:function(ms){ E.shake=ms||300; },
  goto:function(id,o){ return gotoRoom(id,o); }, unlock:function(loc){ GS.map[loc]=true; }, unlocked:function(loc){ return !!GS.map[loc]; },
  phase:function(p){ setPhase(p); }, get phaseId(){ return GS.phase; },
  found:function(id){ if (!GS.flags['found.'+id]){ GS.flags['found.'+id]=true; M.sfx('shimmer'); } }, isFound:function(id){ return !!GS.flags['found.'+id]; },
  malaJoin:malaJoin, malaLeave:malaLeave, get active(){ return GS.active; }, switchTo:function(w){ return switchTo(w,true); }, isMala:function(){ return GS.active==='mala'; },
  malaHere:function(){ return GS.malaOn && GS.pos.mala.room===room.id; },
  save:function(){ return saveGame(true); }, rebuild:function(){ dirty=true; navDirty=true; }, busy:function(v){ E.busy=v; },
  hide:function(){ var p=player(); if (p) p.visible=false; }, show:function(){ var p=player(); if (p) p.visible=true; },
  place:function(x,y,f){ var p=player(); if (!p) return; cancelRes(p); p.x=x; p.y=y; if (f) p.f=f; setIdle(p); syncPos(); },
  placeM:function(x,y,f){ GS.pos.marko.x=x; GS.pos.marko.y=y; if (f) GS.pos.marko.f=f; var a=ACT.marko; if (a){ cancelRes(a); a.x=x; a.y=y; if (f) a.f=f; setIdle(a); } },
  placeG:function(x,y,f){ GS.pos.mala.x=x; GS.pos.mala.y=y; if (f) GS.pos.mala.f=f; var a=ACT.mala; if (a){ cancelRes(a); a.x=x; a.y=y; if (f) a.f=f; setIdle(a); } },
  freezeM:function(p){ if (ACT.marko) ACT.marko.frozen=p||null; }, idleM:function(n){ if (ACT.marko){ ACT.marko.idle=n||null; setIdle(ACT.marko); } }, idleG:function(n){ if (ACT.mala){ ACT.mala.idle=n||null; setIdle(ACT.mala); } },
  menuLoop:menuLoop, endChapter:function(){ return M.endChapter(API); },
  spawn:function(o){ var a=new Actor(o.id,o); ACT[o.id]=a; setIdle(a); if (o.fadeIn!==false) a.fadeIn=gt; return npcHandle(o.id); },
  despawn:function(id){ delete ACT[id]; },
  flash:function(t){ E.msg={t:t,until:gt+2400}; },
  realize:function(id,cb){ return playGhostRealization(id,cb); },
  headache:function(ms){ E.headache=gt+(ms||2500); M.sfx('static'); },
  get S(){ return S; }, get G(){ return GS; }, get gt(){ return gt; }, get room(){ return room; }, get isBusy(){ return E.busy; }, get actor(){ return player(); }, get marko(){ return ACT.marko; }, get mala(){ return ACT.mala; }
};
M.API=API;
// Gesprächsschleife: getOpts() -> [{t, go:async fn(A), once:'key', if:bool, bye:true, silent:true, ask:fn(A,noteId)}]
async function menuLoop(getOpts){
  // Analyse K5-B04: Hat eine Option den Raum, den Abschnitt oder den Bildschirm gewechselt, ist das Gespräch vorbei.
  // Vorher stand danach das alte Menü weiter offen, z. B. Nedžads Optionen in Nadas Wohnung.
  var r0=room, p0=GS.phase, moved=function(){ return room!==r0 || GS.phase!==p0 || E.screen!=='game'; };
  for (var guard=0;guard<80;guard++){
    var opts=getOpts().filter(function(o){ return o && !(('if' in o) && !o.if) && !(o.once && GS.seen['dlg:'+o.once]) && !(o.ask && o.table && !askKnown(o).length); });
    if (!opts.length) return;
    if (guard===0 && opts.some(function(o){ return o.topic; }) && !M.ivFlat) return await interview(getOpts,moved);   // M.ivFlat: Prüfwerkzeuge, die die flache Liste lesen (qa/vmdriver.js)   // Interview-Ansicht: Themen → Fragen → Zurück
    var keepKey=(room&&room.id)+':'+((E.conv&&E.conv.npc)||''), i; E.dlgKeep=E.dlgKeep||{};
    i=await choose(opts.map(function(o,k){ return {t:o.t,id:k,silent:o.silent||!!o.ask,bye:!!o.bye,ask:!!o.ask,noGray:!!(o.ask||o.noGray)}; }),{keep:E.dlgKeep[keepKey]});
    var o=opts[i]; if (!o) return; if (o.once) GS.seen['dlg:'+o.once]=1; if (o.key) GS.seen['dlg:'+o.key]=1; if (!o.bye) E.dlgKeep[keepKey]={t:o.t,top:E.lastDlgTop||0};
    if (o.ask){ GS.seen['askN:'+((E.conv&&E.conv.npc)||room.id)]=shownNotes();   // Redesign 12/2026: „wieder interessant“, sobald danach neue Notizen dazukommen (06_ui.js)
      // Redesign 2: Notizbuch-Themen, zu denen diese Figur etwas sagt, stehen gleich als Fragen da (ohne Suchen im Notizbuch);
      // nach jeder Antwort öffnet die Themenliste wieder an derselben Stelle, „Zurück“ führt ins Gespräch
      if (o.table){ var rt=await askTopics(o); if (rt==='bye' || moved()) return; continue; }
      var nid=await pickNote(o.askTitle); if (nid){ var ra=await o.ask(API,nid); if (ra==='bye' || moved()) return; } continue; }
    if (o.go){ var r=await o.go(API); if (r==='bye' || moved()) return; }
    if (o.bye) return; }
}
// ---------------------------------------------------------------- Interview-Ansicht (Vergleichsclip „Kathy Rain“, Lieferwagen 0:31 / 1:32 / 1:34 / 1:37 / 2:44 / 3:42 / 3:57)
// Optionen mit topic:'Kurzname' werden zu Themen. Ansicht 1: das Notizbuch zeigt kurze Namen (Personen, Orte, Dinge, Spuren), nur was bekannt ist (if bleibt).
// Ansicht 2: Hat ein Thema mehr als eine Frage, steht ein kompaktes Feld mit den ausgeschriebenen Fragen und „Zurück“ da. Hat es nur eine, fragt Marko
// sie gleich (genau dieser Wortlaut). Ansicht 3: Frage oben neben Markos Brustbild, Antwort neben dem des Gegenübers (06_ui.js).
// key:'x' = Informationsfrage, bleibt wählbar und wird nach dem Fragen gedämpft (GS.seen['dlg:x'], für Folgefragen); once:'x' = einmalige Bitte, verschwindet.
// enter:fn(A) = Inszenierung beim ersten Öffnen des Themas in diesem Gespräch. Alles, was zählt, steht in GS.seen und übersteht Speichern und Laden.
function ivAsked(o){ return !!(GS.seen['ask:'+(o.sk||o.t)] || (o.key && GS.seen['dlg:'+o.key])); }
function ivGroups(opts){ var G=[], by={}, bye=[];
  opts.forEach(function(o){ if (o.bye){ bye.push({label:o.t,opts:[o],bye:true}); return; } if (o.ask || o.nbRow){ G.push({label:o.t,opts:[o],ask:true}); return; }   // nbRow: eigene Notizbuch-Zeile (K4), steht unten wie „Etwas anderes …“
    var k=o.topic||o.ivTopic||o.t; if (!by[k]){ by[k]={label:k,opts:[]}; G.push(by[k]); } by[k].opts.push(o); });
  // das Notizbuch: Themen, dann „Etwas anderes aus dem Notizbuch …“, ganz unten der Abschied
  return G.filter(function(g){ return !g.ask; }).concat(G.filter(function(g){ return g.ask; }),bye); }
// Notizbuch-Themen, zu denen das Gegenüber etwas sagt (askOpt-Tabelle), stehen als Themen auf der Seite: gruppiert wie im Notizbuch (Person, Ort, Ding),
// je Notiz eine Frage. Ein Thema mit demselben Namen wie ein geschriebenes Thema wird damit zusammengelegt. „Etwas anderes …“ bleibt für alle übrigen Notizen.
function ivNotes(opts,npc){ var out=[], tail=[];
  opts.forEach(function(o){ if (!o.ask || !o.table){ out.push(o); return; }
    var all=E.nbAll?E.nbAll(true,o.also):GS.notes.slice(), tm=o.topics||{};
    all.forEach(function(id){ var h=o.table[id]; if (h===undefined) return; var n=M.NOTES[id]||{}, fn=typeof h==='function';
      tail.push({t:topicQ(id)+' – was ist damit?',topic:tm[id]||n.g||topicLabel(id),sk:'topic:'+(npc||room.id)+':'+id,silent:fn,nid:id,go:function(A){ return o.ask(A,id); }}); });
    /* design/SYSTEME.md: keine Zeile „Etwas anderes aus dem Notizbuch …“ mehr – zu allem, wozu die Person etwas weiß, steht schon eine Frage da; der Rest gab nur „Weiß ich nicht“ */ });
  // vor der Notizbuch-Zeile und dem Abschied einreihen; ivGroups legt gleiche Namen zusammen
  var cut=out.findIndex(function(o){ return o.ask||o.bye; }); if (cut<0) cut=out.length;
  return out.slice(0,cut).concat(tail,out.slice(cut)); }
function ivName(npc){ var h=room&&room.hotspots.find(function(q){ return q.npc===npc; }); var n=h?nameOf(h):''; return (n && n!==h.uname)?n:''; }
async function interview(getOpts,moved){
  var npc=(E.conv&&E.conv.npc)||'', key='ivTop:'+room.id+':'+npc, avail=function(){ return ivNotes(getOpts().filter(function(o){ return o && !(('if' in o) && !o.if) && !(o.once && GS.seen['dlg:'+o.once]); }),npc); };
  E.ivKeep=E.ivKeep||{}; var cur=null, entered={}, shown={}, title=ivName(npc);
  var all=function(G){ var L=[]; G.forEach(function(g,gi){ g.opts.forEach(function(o,oi){ L.push({t:o.t,g:gi,o:oi,nid:o.nid,ask:!!(g.ask&&o.ask)}); }); }); return L; };   // für M.TA.choose: Fragen innerhalb der Themen
  var run=async function(g,o,spoken){ if (o.once) GS.seen['dlg:'+o.once]=1; if (o.key) GS.seen['dlg:'+o.key]=1;
    if (!spoken){ if (!o.bye && !o.noGray) GS.seen['ask:'+(o.sk||o.t)]=1; if (!o.silent) await say(o.t,GS.active,{to:trTo(GS.active)}); }
    var r=o.go?await o.go(API):undefined; return r; };
  var enter=async function(g){ if (entered[g.label]) return; entered[g.label]=1; for (var i=0;i<g.opts.length;i++) if (g.opts[i].enter){ await g.opts[i].enter(API); break; } };
  for (var guard=0;guard<160;guard++){
    var opts=avail(); if (!opts.length) return; var G=ivGroups(opts);
    if (M.TEST) opts.forEach(function(o){ if (!o.topic && !o.ivTopic && !o.bye && !o.ask && !o.nbRow){ M.ivNoTopic=M.ivNoTopic||{}; var kk=room.id+':'+npc+':'+o.t; if (!M.ivNoTopic[kk]){ M.ivNoTopic[kk]=1; console.error('Interview: Frage ohne Thema – '+kk); } } });   // Prüfhilfe: Frage ohne Thema
    // Test-Hilfe (M.TA.choose): eine Frage, die in einem Thema steckt, wird direkt gestellt
    var want=E.__ivWant; E.__ivWant=null;
    var nbq=E.__ivNb; E.__ivNb=null;   // Test-Hilfe: eine Notiz ohne eigenes Thema → „Etwas anderes aus dem Notizbuch …“
    if (nbq){ var ga=G.find(function(x){ return x.ask; }); if (ga){ GS.seen['askN:'+(npc||room.id)]=shownNotes(); var rn=await ga.opts[0].ask(API,nbq); if (rn==='bye' || moved()) return; cur=null; continue; } }
    if (want){ var hit=null; G.forEach(function(g){ g.opts.forEach(function(o){ if (!hit && o.t===want) hit={g:g,o:o}; }); });
      if (hit){ if (hit.g.bye){ await run(hit.g,hit.o); return; } await enter(hit.g); if (moved()) return; var rw=await run(hit.g,hit.o); if (rw==='bye' || moved()) return; cur=hit.g.opts.length>1?hit.g.label:null; continue; } }
    if (cur){ var g=G.find(function(x){ return x.label===cur && !x.bye && !x.ask; });
      if (!g){ cur=null; continue; }
      var prev=shown[cur]; shown[cur]=g.opts.map(function(o){ return o.t; });
      var rows=g.opts.map(function(o,k){ var st=ivAsked(o)?'asked':((prev && prev.indexOf(o.t)<0)?'fresh':''); return {t:o.t,id:k,sk:o.sk,noGray:o.noGray,silent:o.silent,st:st}; });
      rows.push({t:'Zurück',id:'__back',silent:true,noGray:true,bye:true,back:true,st:''});
      var kq=E.ivKeep[npc+'|'+cur], pick=await choose(rows,{style:'q',keep:kq,iv:{all:all(G),G:G}});
      if (pick==='__want') continue;
      if (pick==='__back'){ cur=null; continue; }   // zurück auf die Notizbuchseite, das Thema hat dort den Fokus (3:57)
      var o=g.opts[pick]; if (!o) return; E.ivKeep[npc+'|'+cur]={t:o.t,top:E.lastDlgTop||0};
      var r=await run(g,o,true); if (r==='bye' || moved()) return; if (o.bye) return; continue; }
    // Ansicht 1: Notizbuchseite
    var trows=G.map(function(g,k){ var st='';
      if (!g.bye && !g.ask){ var na=g.opts.filter(ivAsked).length; st=na===g.opts.length?'asked':(na?'new':''); }
      if (g.ask){ var kk=GS.seen['askN:'+(npc||room.id)]; st=(kk!==undefined && shownNotes()>kk)?'fresh':''; }
      return {t:g.label,id:g.ask?'__nb':k,silent:!g.bye,noGray:true,bye:!!g.bye,ask:!!g.ask,st:st,n:g.opts.length}; });
    var keep=E.ivKeep[npc]||(GS.seen[key]?{t:GS.seen[key],top:0}:null);
    var k=await choose(trows,{style:'topics',title:title,keep:keep,iv:{all:all(G),G:G}});
    if (k==='__want') continue;
    var gi=k==='__nb'?G.findIndex(function(x){ return x.ask; }):k, gg=G[gi]; if (!gg) return;
    E.ivKeep[npc]={t:gg.label,top:E.lastDlgTop||0}; if (!gg.bye) GS.seen[key]=gg.label;
    if (gg.bye){ var ob=gg.opts[0]; if (ob.go) await ob.go(API); return; }
    if (gg.ask && !gg.opts[0].ask){ var rg=await run(gg,gg.opts[0]); if (rg==='bye' || moved()) return; continue; }
    if (gg.ask){ var oa=gg.opts[0]; GS.seen['askN:'+(npc||room.id)]=shownNotes(); var nid;
      if (E.__qaPick){ nid=E.__qaPick; E.__qaPick=null; } else nid=await pickNote(oa.askTitle);
      if (nid){ var ra=await oa.ask(API,nid); if (ra==='bye' || moved()) return; } continue; }
    await enter(gg); if (moved()) return;
    if (gg.opts.length===1){   // nur eine Frage: keine Liste, Marko fragt gleich – danach Liste nur, wenn eine neue Frage dazugekommen ist
      var r1=await run(gg,gg.opts[0]); if (r1==='bye' || moved()) return;
      var g2=ivGroups(avail()).find(function(x){ return x.label===gg.label && !x.bye; });
      if (g2 && g2.opts.some(function(o){ return !ivAsked(o); })){ shown[gg.label]=[gg.opts[0].t]; cur=gg.label; }
      continue; }
    cur=gg.label; }
}
E.ivWant=function(t){ var d=E.dlg; if (!d||!d.iv) return false; var hit=d.iv.all.find(function(x){ return x.t===t; })||d.iv.all.find(function(x){ return x.t.indexOf(t)>=0; }); if (!hit) return false;
  E.__ivWant=hit.t; var dd=E.dlg; E.dlg=null; E.lastDlgTop=dd.top||0; dd.res({id:'__want',t:'',silent:true,noGray:true}); return true; };
// Für Prüfwerkzeuge: alle wählbaren Zeilen eines Interviews flach (Fragen mit Notiz-ID, Abschied); außerhalb die sichtbare Liste
M.ivFlatOpts=function(){ var d=E.dlg; if (!d) return null; if (!d.iv) return d.opts.map(function(o){ return {t:o.t,id:o.id}; });
  var L=d.iv.all.map(function(x){ return {t:x.ask?'Nach etwas aus dem Notizbuch fragen …':x.t,id:x.nid||null,iv:true}; });
  if (!d.iv.all.some(function(x){ return x.ask; }) && d.iv.all.some(function(x){ return x.nid; })) L.push({t:'Nach etwas aus dem Notizbuch fragen …',id:null,iv:true});   // Werkzeuge: Notiz-Fragen über den alten Namen
  return L; };
M.ivPickFlat=function(t,id){ var d=E.dlg; if (!d) throw new Error('keine Auswahl offen'); if (!d.iv){ var k=d.opts.findIndex(function(o){ return o.t===t; }); if (k<0) throw new Error('Zeile fehlt: '+t); E.chooseDone(k); return; }
  if (id) return M.TA.pickNote(id); if (/^Nach etwas aus dem Notizbuch/.test(t)) return M.TA.choose(t); if (!E.ivWant(t)) throw new Error('Frage fehlt: '+t); };
// Für Tests (M.TA.status().dlg): sichtbare Zeilen und alle Fragen in den Themen; die Notizbuch-Zeile heißt dort auch wie früher
function ivStatus(d){ var L=d.opts.map(function(o){ return o.t; }); if (!d.iv) return L;
  d.iv.all.forEach(function(x){ if (x.ask||x.nid){ if (L.indexOf('Nach etwas aus dem Notizbuch fragen …')<0) L.push('Nach etwas aus dem Notizbuch fragen …'); if (x.ask) return; } if (L.indexOf(x.t)<0) L.push(x.t); }); return L; }
function topicLabel(id){ var n=M.NOTES[id]; return n?(n.s||n.t):id; }
function topicQ(id){ var t=topicLabel(id); return /^[„"»]/.test(t)?t:'„'+t+'“'; }   // Zitat-Notizen haben ihre Anführungszeichen schon
// Notizen, zu denen diese Antworttabelle etwas sagt (nur was der Spieler kennt; o.also: Kapitel 4, sonst ausgeblendete Notizen)
function askKnown(o){ var all=E.nbAll?E.nbAll(true,o.also):GS.notes.slice(); return all.filter(function(id){ return o.table[id]!==undefined; }); }
async function askTopics(o){ var npc=(E.conv&&E.conv.npc)||room.id; E.topicKeep=E.topicKeep||{};
  var topics=askKnown(o); if (!topics.length) return;
  var rows=topics.map(function(id){ return {t:topicQ(id),id:id,silent:true,sk:'topic:'+npc+':'+id}; });
  rows.push({t:'Zurück',id:null,silent:true,bye:true,noGray:true});
  var nid2=await choose(rows,{title:ivName(npc)||'Wonach fragen?',style:'topics',keep:E.topicKeep[npc]}); if (nid2===null || nid2===undefined) return;   // Notizbuchseite wie im Interview (06_ui.js drawNotebook)
  var k=rows.findIndex(function(x){ return x.id===nid2; }); E.topicKeep[npc]={t:rows[k].t,top:E.lastDlgTop||0};
  // ausgeschriebene Frage: nur wenn die Antwort ein fertiger Satz ist (Antwort-Funktionen stellen ihre Frage selbst)
  var h=o.table[nid2]; if (h===undefined || typeof h==='string' || Array.isArray(h)) await say(topicQ(nid2)+' – was ist damit?',GS.active);
  return await o.ask(API,nid2); }
// Standard-"Frag nach"-Option für eine Person: ask-Tabelle {notizId: handler}, sonst askAny
// Antworten als Text spricht das Gegenüber (vorher sprach sie die gespielte Figur, also mit falschem Porträt)
API.askOpt=function(table,fallback,label,topics){ return {t:label||'Nach etwas aus dem Notizbuch fragen …',table:table,topics:topics||null,ask:async function(A,nid){ var h=table[nid]; if (h===undefined) h=fallback; if (typeof h==='function') return await h(A,nid);
  var line=Array.isArray(h)?pick(h):h; if (typeof line!=='string') return; var who=E.conv&&E.conv.npc; if (who && who!==GS.active && ACT[who]) return await say(line,who); return await API.say(line); }}; };

// ---------------------------------------------------------------- Hotspots, Verben
// Marko-Verben und Mala-Verben, mit Anzeige-Text
var VLABEL={look:'Schau an',take:'Nimm',use:'Benutze',open:'Öffne',push:'Schiebe',talk:'Rede mit',read:'Lies',walk:'Hingehen',give:'Gib',
  glook:'Schau an',gtalk:'Sprich mit',sense:'Spüre',listen:'Lausche',pass:'Hindurchgehen',cross:'Hinüberbringen',draw:'Zeichne'};
E.VLABEL=VLABEL;
var M_VERBS=['talk','take','open','use','push','read'], G_VERBS=['talk','sense','listen','draw'];
function hsRect(h){ if (h.npc){ var a=ACT[h.npc]; if (!a||!actorShown(a)) return null; if (h.r) return typeof h.r==='function'?h.r(S,GS,a):h.r; var hh=h.hgt||48; return [Math.round(a.x)-8,Math.round(a.y)-hh,16,hh]; }
  return typeof h.r==='function'?h.r(S,GS):h.r; }
E.hsRect=hsRect; E.hsStand=function(h){ return hsStand(h); };
function hsVisible(h){ if (h.vis && !h.vis(S,GS)) return false; if (h.who==='m' && GS.active!=='marko') return false; if (h.who==='g' && GS.active!=='mala') return false; if (h.exit && GS.active==='mala' && !h.exit.gok && !h.g && !h.glook) { /* Mala sieht Ausgänge trotzdem */ } return true; }
function hsStand(h){ var isG=GS.active==='mala'; var st=isG&&h.gst!==undefined?h.gst:h.st; st=typeof st==='function'?st(S,GS):st; if (st) return st;
  if (h.npc){ var a=ACT[h.npc], p=player(); if (!a||!p) return null; var side=p.x<a.x?-1:1; return [a.x+side*(h.talkDist||24),a.y,side<0?'R':'L']; }
  if (st===null||!room||room.noActor) return null; var r=hsRect(h); if (!r) return null; var cx=r[0]+r[2]/2, p2=nearestPoint(GS.active,cx,Math.min(SH-4,r[1]+r[3]+6)), dx=cx-p2[0];
  return [p2[0],p2[1],Math.abs(dx)<14?'B':(dx<0?'L':'R')]; }
function hsLit(h,r){ if (!h.dark || !darkOn()) return true; return litAt(r[0]+r[2]/2,r[1]+r[3]/2)>0.15; }
E.hsLit=hsLit;
function hotspotAt(x,y){ var best=null, ba=1e9; room.hotspots.forEach(function(h){ if (!hsVisible(h)) return; var r=hsRect(h); if (!r) return; if (!hsLit(h,r)) return;
  if (x>=r[0]&&x<r[0]+r[2]&&y>=r[1]&&y<r[1]+r[3]){ var a=r[2]*r[3]*(h.pri||1); if (a<ba){ ba=a; best=h; } } });
  // Mala als Ziel (für Marko: Gegenstände zeigen, mit ihr reden). Steht sie auf einer anderen Figur oder einem Ausgang, gehen diese vor.
  var ml=ACT.mala; if (GS.active==='marko' && ml && actorShown(ml)){ var r2=[Math.round(ml.x)-8,Math.round(ml.y)-46,16,46]; if (x>=r2[0]&&x<r2[0]+r2[2]&&y>=r2[1]&&y<r2[1]+r2[3]){ var a2=r2[2]*r2[3]; if (a2<ba && !(best&&(best.npc||best.exit||best.gexit))) best=MALA_HS; } }
  var mk=ACT.marko; if (GS.active==='mala' && mk && actorShown(mk)){ var r3=[Math.round(mk.x)-8,Math.round(mk.y)-48,16,48]; if (x>=r3[0]&&x<r3[0]+r3[2]&&y>=r3[1]&&y<r3[1]+r3[3]){ var a3=r3[2]*r3[3]; if (a3<ba && !(best&&(best.npc||best.exit||best.gexit))) best=MARKO_HS; } }
  return best; }
E.hotspotAt=hotspotAt;
// Touch-Konzept T01 (Fangradius): Hotspots, deren Rechteck höchstens r Spielpixel vom Punkt entfernt ist – mit denselben Filtern wie hotspotAt
// (sichtbar, Rechteck vorhanden, im Licht) und den Figuren als Ziel; nach Abstand sortiert. Nur für Fingertipps, die nichts direkt treffen.
function hotspotNear(x,y,r){ var out=[];
  var dist=function(R){ var dx=Math.max(R[0]-x,0,x-(R[0]+R[2]-1)), dy=Math.max(R[1]-y,0,y-(R[1]+R[3]-1)); return Math.sqrt(dx*dx+dy*dy); };
  room.hotspots.forEach(function(h){ if (!hsVisible(h)) return; var R=hsRect(h); if (!R||!hsLit(h,R)) return; var d=dist(R); if (d<=r) out.push({hs:h,d:d}); });
  var ml=ACT.mala; if (GS.active==='marko' && ml && actorShown(ml)){ var d2=dist([Math.round(ml.x)-8,Math.round(ml.y)-46,16,46]); if (d2<=r) out.push({hs:MALA_HS,d:d2}); }
  var mk=ACT.marko; if (GS.active==='mala' && mk && actorShown(mk)){ var d3=dist([Math.round(mk.x)-8,Math.round(mk.y)-48,16,48]); if (d3<=r) out.push({hs:MARKO_HS,d:d3}); }
  out.sort(function(a,b){ return a.d-b.d; }); return out; }
E.hotspotNear=hotspotNear;
function unmetNpc(o){ return !!(o && o.npc && o.npc!=='mala' && o.npc!=='marko' && M.INTRO && M.isMet && M.INTRO[(M.METKEY&&M.METKEY[o.npc])||o.npc] && !M.isMet(GS,o.npc)); }
E.unmetNpc=unmetNpc;
function nameOf(o){ if (!o) return ''; if (o.item) return M.ITEMS[o.item].name; var ga=o.npc&&ACT[o.npc]; if (ga && ga.ghost && GS.active!=='mala' && !ghostVisible(ga)) return o.uname||'Leere Stelle';   // ungefundener Geist: Marko sieht nur die Stelle
  if (unmetNpc(o)) return '???'; var n=(GS.active==='mala'&&o.gname)?o.gname:o.name; return typeof n==='function'?n(S,GS):n; }
E.nameOf=nameOf;
// Mala und Marko als Gesprächsziele
var MALA_HS={id:'_mala',name:function(S,G){ return G.flags['mala.unknown']?'Schimmer':'Mala'; },npc:'mala',hgt:46,talk:function(A){ return M.talkToMala?M.talkToMala(A):A.g('…'); },look:function(A){ return M.lookAtMala?M.lookAtMala(A):A.m('Mala. Durchscheinend, wenn das Licht von hinten kommt.'); }};
var MARKO_HS={id:'_marko',name:'Marko',npc:'marko',hgt:48,g:{talk:function(A){ return M.malaToMarko?M.malaToMarko(A):A.g('Er hört mich. Das reicht.'); },look:function(A){ return M.malaLooksAtMarko?M.malaLooksAtMarko(A):A.g('Er sieht müde aus. Er sieht immer müde aus.'); }}};
E.MALA_HS=MALA_HS; E.MARKO_HS=MARKO_HS;
async function respond(val,ctx){ if (val===undefined||val===null) return false; if (typeof val==='function'){ await val(API,ctx); return true; }
  if (Array.isArray(val)){ await say(cycle(ctx.key,val),GS.active); return true; } if (typeof val==='string'){ await say(val,GS.active); return true; } return false; }
async function approach(hs){ var st=hsStand(hs); if (!st) return true; var p=player(); if (!p) return true; var ok=await walkActor(p,st[0],st[1]); if (!ok) return false;
  var f=st[2]; if (!f && hs.npc){ var a=ACT[hs.npc]; if (a) f=a.x<p.x?'L':'R'; } await faceOn(p,f||p.f); return true; }
var actionTok=0;
function verbHandler(hs,v){ var isG=GS.active==='mala';
  if (isG){ var g=hs.g||{}; if (v==='look') return g.look!==undefined?g.look:hs.glook; return g[v]; }
  return hs[v]; }
E.verbHandler=verbHandler;
// Standardsätze, wenn niemand etwas Besonderes geschrieben hat
var DEF={
  m:{ look:['Nichts Besonderes.','Ich sehe es an. Es bleibt, was es ist.','Da ist nichts, was mir weiterhilft.'], take:['Das lasse ich, wo es ist.','Das brauche ich nicht.'], use:['Ich wüsste nicht, wie.','Damit kann ich nichts anfangen.'],
      open:['Das lässt sich nicht öffnen.'], push:['Es bewegt sich nicht.'], talk:['Es antwortet nicht. Zum Glück.'], read:['Da steht nichts.'],
      usewith:['Das passt nicht zusammen.','So nicht.','Damit erreiche ich nichts.'], give:['Das will hier niemand.'], itemitem:['Die beiden haben nichts miteinander zu tun.','Das ergibt nichts.'] },
  g:{ look:['Für mich ist das nur ein Ding.','Da ist nichts, das sich an etwas erinnert.','Stumm. Wie fast alles.'], talk:['Dinge antworten nicht. Nicht einmal mir.'], sense:['Da ist nichts. Kein Nachhall.','Kalt, aber leer.'], listen:['Nur das Meer.','Nichts, was gesagt wird.'],
      notouch:['Ich kann es nicht anfassen. Das weißt du.','Meine Hand geht hindurch.'], living:['Er hört mich nicht.','Sie hört mich nicht. Niemand von ihnen.'] }
};
M.DEF=DEF;
async function doVerb(v,hs,withItem){ E.acting=(E.acting||0)+1; try{ return await doVerb0(v,hs,withItem); } finally { E.acting--; } }
async function doVerb0(v,hs,withItem){ var tok=++actionTok, isG=GS.active==='mala';
  if (room.noActor){ E.busy=true; try{ if (hs.go) await hs.go(API); else await respond(verbHandler(hs,v==='walk'?'look':v),{key:hs.id+':'+v,hs:hs}); } finally { E.busy=false; } return; }
  var ex=isG?(hs.gexit||(hs.exit&&(hs.exit.gok||(M.malaFree&&M.malaFree(GS,hs)))?hs.exit:null)):hs.exit; if (typeof ex==='function') ex=ex(S,GS);   // M.malaFree: ein Kapitel lässt Mala allein durch Ausgänge (Kapitel 4)
  if (v==='walk' && ex) return takeExit(hs,ex);
  if (v==='pass' && hs.gexit) return takeExit(hs,typeof hs.gexit==='function'?hs.gexit(S,GS):hs.gexit);
  if (v==='walk' && isG && hs.exit && !ex){ E.busy=true; try{ await say(pick(['Ohne Marko komme ich nicht weit.','Dorthin gehe ich nicht ohne ihn.']),'mala'); } finally{ E.busy=false; } return; }
  if (v==='walk'){ if (lastClick && !hs.st && !hs.npc){ await walkActor(player(),lastClick[0],lastClick[1]); return; } if (hsStand(hs)) await approach(hs); return; }
  if (hs.npc && ACT[hs.npc]) holdNpc(ACT[hs.npc]);
  // QA BUG-008: während des Zudrehens (E.busy noch nicht gesetzt) kann ein Tipp aufs Porträt die Figur wechseln → Aktion verwerfen
  var gone=function(){ return tok!==actionTok || !player() || GS.active!==(isG?'mala':'marko'); };
  var ok=await approach(hs); if (!ok||gone()) return;
  if (hs.npc && ACT[hs.npc]) holdNpc(ACT[hs.npc]);
  if (hs.npc && ACT[hs.npc] && hs.npc!=='mala' && hs.npc!=='marko'){ var na=ACT[hs.npc]; if (!hs.noTurn && na.mode!=='anim' && !na.frozen && !na.idle) await faceOn(na,na.x<player().x?'R':'L'); if (gone()) return; var tf=player().x<na.x?'R':'L'; if (player().f!==tf && !(isG&&hs.noTurn)) await faceOn(player(),tf); }
  if (gone()) return;
  E.busy=true;
  if ((v==='talk') && hs.npc) convStart(hs.npc);
  try{ var ctx={key:hs.id+':'+v+(withItem?':'+withItem:'')+(isG?':g':''),hs:hs,item:withItem};
    if (isG && v==='sense' && !withItem && M.atmoPulse){ var pr=hsRect(hs), pl=player(); if (pl) M.atmoPulse(pl.x+(pl.f==='L'?-4:4),pl.y-26,pr?pr[0]+pr[2]/2:undefined,pr?pr[1]+pr[3]/2:undefined); }   // Malas Leuchten (22_atmo.js)
    if (unmetNpc(hs)){ if ((v==='talk'||withItem) && M.introduce) await M.introduce(API,hs.npc); else if (v==='look' && !isG && M.lookUnknown && M.lookUnknown(hs.npc)){ await say(M.lookUnknown(hs.npc),GS.active); return; } }
    API.reach=function(fn){ var an=reachFor(hs); if (!an||isG){ if (fn) fn(); return Promise.resolve(); } return playAnimOn(player(),an,fn); };
    if (withItem){
      // Redesign 12/2026: Wer das Ding gerade in der Hand hatte, zeigt es; das Gespräch zeigt es neben dem Satz (06_ui.js, Beleg im Bild)
      if (isG){ E.lastUse={item:withItem,hs:hs.id,hit:false}; await say(withItem==='tin'?pick(['Nein.','Die bleibt bei mir.']):pick(DEF.g.notouch),'mala'); }
      else { if (hs.npc) E.evidence={item:withItem,npc:hs.npc}; try{ await useWithItem(hs,withItem,ctx); } finally{ E.evidence=null; } } }
    else { var val=verbHandler(hs,v);
      if (val!==undefined) await respond(val,ctx);
      else if (isG && hs.npc && ACT[hs.npc] && !ACT[hs.npc].ghost && hs.npc!=='marko' && v==='talk') await say(pick(DEF.g.living),'mala');
      else if (ex && v==='look') await say(isG?'Dort geht es hinaus.':'Da geht es hinaus.',GS.active);
      else if (isG && v==='sense' && M.senseNeutral && M.senseNeutral(hs,room.id)) await say(M.senseLine(hs,room),'mala');   // Analyse P21: fester Leertext je Ding (08_sense.js)
      else await say(pick((isG?DEF.g:DEF.m)[v]||(isG?DEF.g.look:DEF.m.look)),GS.active); }
    if (room.check) await room.check(API);
  } finally { E.busy=false; } }
async function useWithItem(hs,withItem,ctx){ var it=M.ITEMS[withItem], h=hs.with&&hs.with[withItem];
        if (h===undefined && hs.give && hs.give[withItem]!==undefined){ h=hs.give[withItem];
          // Reaktion als Text: spricht die beschenkte Figur selbst (vorher sprach sie Marko, mit seinem Porträt)
          if (hs.npc && hs.npc!==GS.active && ACT[hs.npc] && (typeof h==='string'||Array.isArray(h))){ var gt0=h, gid=hs.npc; h=function(A,c){ return say(Array.isArray(gt0)?cycle((c&&c.key)||gid,gt0):gt0,gid); }; } }
        if (h===undefined && it.on && it.on[hs.id]!==undefined) h=it.on[hs.id];
        if (h===undefined && hs===MALA_HS){ h=it.mala!==undefined?it.mala:(M.showToMalaDefault||null); if (typeof h==='string'){ var mt=h; h=function(A){ return A.g(mt); }; }
          if (GS.flags['mala.voice'] && h){ var h0=h; h=async function(A,c){ await A.m('Ich halte einem Lichtfleck etwas hin. So weit ist es schon.'); return h0(A,c); }; } }
        if (h===undefined) h=hs.withAny;
        // Redesign 12/2026: Treffer oder Fehlversuch – bei einem Fehlversuch bleibt der Gegenstand danach in der Hand (06_ui.js, nochmal versuchen)
        E.lastUse={item:withItem,hs:hs.id,hit:h!==undefined&&h!==null};
        // Redesign 2: Zeigen ist eine Handlung – Marko dreht sich zur Figur und hält ihr das Ding hin, erst dann antwortet sie
        if (E.lastUse.hit && hs.npc && GS.active==='marko' && ACT.marko && ACT[hs.npc] && hs.npc!=='marko' && actorShown(ACT.marko) && actorShown(ACT[hs.npc]) && Math.abs(ACT[hs.npc].x-ACT.marko.x)>4){
          await faceOn(ACT.marko,ACT[hs.npc].x<ACT.marko.x?'L':'R'); await playAnimOn(ACT.marko,'give'); }
        if (h!==undefined && h!==null) await respond(h,ctx); else await say(pick(hs.npc?DEF.m.give:DEF.m.usewith),'marko'); }
E.doVerb=doVerb;
function reachFor(hs){ var mode=hs.reach||'M'; if (mode==='none') return null; var r=hsRect(hs), st=hsStand(hs); if (!r||!st) return 'reachM';
  var h=st[1]-(r[1]+r[3]/2); if (r[1]>st[1]-30) h=Math.min(h,st[1]-r[1]-2); var back=st[2]==='B';
  if (mode==='floor'||h<10) return 'kneelF'; if (back) return h<38?'reachB':'reachBH'; return h<22?'reachL':(h<37?'reachM':'reachH'); }
// ---------------------------------------------------------------- Ortswechsel: ein Weg für Ausgang, Doppelklick und Stadtplan
// Jeder Wechsel endet in transition(): höchstens einer zur Zeit, kein direktes Setzen des Raums. Ein neuer Klick, ein anderer Raum oder
// ein schon laufender Wechsel machen einen älteren Auftrag ungültig (exitTok), sein Rückruf tut dann nichts mehr.
var exitTok=0; E.exitWalk=null; E.transitioning=false; E.sceneBlockUntil=0; M.DBL_MS=M.DBL_MS||350;
async function transition(to,o){ if (E.transitioning||!M.ROOMS[to]) return false; E.transitioning=true; ++exitTok; E.exitWalk=null; E.pop=null; E.pending=null;
  E.busy=true; try{ await gotoRoom(to,o||{}); } finally{ E.busy=false; E.transitioning=false; E.sceneBlockUntil=gt+M.DBL_MS; E.transitions=(E.transitions||0)+1; } return true; }
E.transition=transition; M.transition=transition;
// Laden, neues Spiel, Titelbild: „Übergang läuft“ und „zweiter Klick erwartet“ gelten nur in der laufenden Szene (nie im Spielstand, nie als Dauersperre)
function resetTransient(){ ++exitTok; E.transitioning=false; E.exitWalk=null; E.sceneBlockUntil=0; }
E.resetTransient=resetTransient;
// QA BUG-009: wer den Ausgang gewählt hat, geht auch hindurch – wechselt die Figur unterwegs (Porträt), wird der Ausgang verworfen
async function takeExit(hs,ex,opt){ opt=opt||{}; if (!ex||E.transitioning) return false; var my=++exitTok, rid=room.id, key=rid+'/'+hs.id, who=GS.active;
  if (hs.canExit){ E.busy=true; var ok; try{ ok=await hs.canExit(API); } finally{ E.busy=false; } if (!ok){ E.exitDenied={key:key,t:gt}; return false; } }
  if (my!==exitTok||!room||room.id!==rid||GS.active!==who) return false;
  var st=hsStand(hs), p=player();
  if (st && p){ E.exitWalk={key:key,tok:my,st:st}; var ok2=await walkActor(p,st[0],st[1]); var skipped=E.exitWalk&&E.exitWalk.tok===my&&E.exitWalk.skipped; if (E.exitWalk&&E.exitWalk.tok===my) E.exitWalk=null; if (!ok2&&!skipped) return false; }
  if (my!==exitTok||!room||room.id!==rid||E.transitioning||GS.active!==who) return false;
  if (ex.to==='map' && M.openMap){ M.openMap({exit:hs.id,room:rid}); return true; }   // Stadtplan: keine Fahrt in einen eigenen Raum, erst die Wahl löst den einen Wechsel aus
  return transition(ex.to,ex); }
// Doppelklick: den Rest des Weges zum schon gewählten Ausgang überspringen. Die Prüfungen (canExit) sind dann schon gelaufen, sie laufen nicht noch einmal.
E.skipExitWalk=function(key){ var w=E.exitWalk, p=player(); if (!w||w.key!==key||!p||p.mode!=='walk'||!p.res||E.transitioning) return false;
  w.skipped=true; p.path=[]; p.x=w.st[0]; p.y=w.st[1]; if (w.st[2]) p.f=w.st[2]; var r=p.res; p.res=null; setIdle(p); syncPos(); r(true); return true; };
E.exitKey=function(hs){ return (room?room.id:'')+'/'+hs.id; };
async function doItem(v,id,other){ E.acting=(E.acting||0)+1; try{ return await doItem0(v,id,other); } finally { E.acting--; } }
async function doItem0(v,id,other){ E.busy=true;
  try{ var it=M.ITEMS[id], ctx={key:'inv:'+id+':'+v,item:id}; API.reach=function(fn){ if (fn) fn(); return Promise.resolve(); };
    // Analyse K1-B11 (P24): Mala sah Gegenstände mit Markos Worten (und seiner Stimme). Jetzt zuerst ihr eigener Blick (glook),
    // sonst ihr Satz, wenn man ihr das Ding zeigt (nur Text; Handlungen wie „Mala liest den Brief“ bleiben beim Zeigen).
    if (GS.active==='mala'){ if (v==='look'){ var gl=it.glook!==undefined?it.glook:((typeof it.mala==='string'||Array.isArray(it.mala))?it.mala:undefined);
        if (gl===undefined) await respond(it.look,ctx); else if (typeof gl==='function') await respond(gl,ctx); else await say(Array.isArray(gl)?pick(gl):gl,'mala'); }
      else await say(pick(['Nein.','Die bleibt bei mir.']),'mala'); return; }
    if (other){ var h=M.COMBOS[id+'+'+other]; if (h===undefined) h=M.COMBOS[other+'+'+id]; E.lastUse={item:id,other:other,hit:h!==undefined&&id!==other};
      if (id===other){ await say('Das ist ein und dasselbe.','marko'); }
      else if (h!==undefined) await respond(h,ctx); else await say(pick(DEF.m.itemitem),'marko'); }
    else if (v==='look'||v==='walk') await respond(it.look||('Das ist '+it.name+'.'),ctx);
    else if (it[v]!==undefined) await respond(it[v],ctx);
    else await say(pick(DEF.m[v]||DEF.m.use),'marko');
  } finally { E.busy=false; } }
E.doItem=doItem;
E.setLastClick=function(p){ lastClick=p; };
E.walkPlayerTo=function(x,y){ var p=player(); if (p) walkActor(p,x,y); };
E.actionTok=function(){ return ++actionTok; };

// ---------------------------------------------------------------- Räume betreten
function placePlayers(){ ['marko','mala'].forEach(function(k){ var pos=GS.pos[k]; var here=pos.room===room.id && (k==='marko'||GS.malaOn);
    if (here){ var a=ACT[k]; if (!a){ a=new Actor(k,{ch:k,x:pos.x,y:pos.y,f:pos.f,player:true,ghost:k==='mala',name:k==='mala'?'Mala':'Marko',speed:k==='mala'?78:85,step:k==='mala'?3.5:4}); ACT[k]=a; setIdle(a); }
      else { a.x=pos.x; a.y=pos.y; a.f=pos.f; } a.visible=!(k==='marko'&&room.noActor); }
    else if (ACT[k]){ if (ACT[k].mode==='walk') cancelRes(ACT[k]); delete ACT[k]; } }); }   // QA BUG-002: ein laufender Weg endet als abgebrochen, statt ewig offen zu bleiben
// QA BUG-002: Spielerfiguren, die beim Raumwechsel noch unterwegs sind, beenden ihren Weg als abgebrochen (sonst bliebe die Aktion ewig offen)
function placeActors(){ Object.keys(ACT).forEach(function(k){ var a=ACT[k]; if (a && a.player && a.mode==='walk') cancelRes(a); delete ACT[k]; }); var list=room.actors?room.actors(S,GS):[];
  list.forEach(function(o){ if (o.vis===false) return; var a=new Actor(o.id,o); a.home=[a.x,a.y,a.f]; if (o.routine!==false){ var rt=o.routine||(M.ROUTINES&&M.ROUTINES[o.id]); if (!rt && M.autoRoutine) rt=M.autoRoutine(o,a); if (rt) a.routine=rt; } a.rtUntil=gt+1500+Math.random()*4000; ACT[o.id]=a; setIdle(a); }); placePlayers(); }
function loadRoom(id){ E.crossing=null; PH.on=false; PH.with=null; room=M.ROOMS[id]; if (!room) throw new Error('kein Raum '+id); S=RS(id); dirty=true; navDirty=true; lastClick=null; E.room=room;
  placeActors(); E.camX=0; var mus=typeof room.music==='function'?room.music(GS):room.music; if (mus!==undefined && mus!==null) M.music(mus);
  if (room.load) room.load(API); var sc=room.scape||room.id; M.scape(sc,{tod:todOf(),S:S,GS:GS}); }
M.loadRoom=loadRoom;
async function gotoRoom(id,o){ o=o||{}; var cur=room?room.id:null, from=o.via||cur; syncPos();   // via: Herkunft für Eingänge und enter (Stadtplan = 'map')
  if (cur && room.leave) await room.leave(API,id);
  if (o.fade!==false && E.screen==='game') await fadeTo(8,o.fadeMs||320);
  if (E.speech) endSpeech(); E.speech=null; E.pop=null; E.conv=null; E.trLast=null;
  var who=GS.active;
  var tgt=M.ROOMS[id]; if (!tgt) throw new Error('kein Raum '+id);
  var ent=o.x!==undefined?[o.x,o.y,o.f]:((tgt.entries&&tgt.entries[from])||tgt.start||[160,120,'R']);
  GS.pos[who]={room:id,x:ent[0],y:ent[1],f:ent[2]||'R'};
  // Mala kommt mit, wenn Marko einen normalen Ausgang nimmt (außer sie bleibt: o.leaveMala oder die Geschichte will es, M.malaStays)
  var stayM=!!o.leaveMala || !!(M.malaStays && who==='marko' && GS.malaOn && M.malaStays(GS,cur,id,o));
  if (who==='marko' && GS.malaOn && !o.keepPos && !stayM){ GS.pos.mala={room:id,x:ent[0]-14,y:ent[1]-2,f:ent[2]||'R'}; }
  loadRoom(id);
  if (M.onRoomChange) try{ M.onRoomChange(GS,id,cur,o); }catch(e){ console.error(e); }
  if (who==='marko' && GS.malaOn && !o.keepPos && !stayM){ var p=nearestPoint('mala',ent[0]+(ent[2]==='L'?16:-16),ent[1]-2); GS.pos.mala={room:id,x:p[0],y:p[1],f:ent[2]||'R'}; placePlayers(); }
  var pl=player(); if (pl){ cancelRes(pl); setIdle(pl); }
  snapCamera(); if (E.screen!=='game') E.screen='game';
  if (o.fade!==false) await fadeTo(0,o.fadeMs||320);
  if (!o.noEnter && room.enter){ var wb=E.busy; E.busy=true; try{ await room.enter(API,from); } finally{ E.busy=wb; } }
  if (!o.noEnter && M.autoIntro && GS.active==='marko' && E.screen==='game'){ var wb2=E.busy; E.busy=true; try{ await M.autoIntro(API); } finally{ E.busy=wb2; } }
  if (!o.noSave) autosave(); }
M.gotoRoom=gotoRoom;
function snapCamera(){ var p=player(); var tgt=Math.round((p?p.x:160)-160); E.camX=Math.max(0,Math.min(room.width-W,tgt)); if (room.camX!==undefined) E.camX=room.camX; }
function updateCamera(dt){ if (!room||room.width<=W){ E.camX=0; return; } if (room.camLock!==undefined){ E.camX=room.camLock; return; } var p=player(); if (!p) return;
  var tgt=p.x-160; if (Math.abs(tgt-E.camX)>36){ var d=tgt-E.camX; E.camX+=(d-(d>0?36:-36))*Math.min(1,dt/170); } E.camX=Math.max(0,Math.min(room.width-W,E.camX)); }
E.snapCamera=snapCamera;

// ---------------------------------------------------------------- Phasen (Tage, Tageszeiten)
function setPhase(p){ var ph=M.PHASES[p]; if (!ph) throw new Error('keine Phase '+p); GS.phase=p; if (ph.tod) GS.tod=ph.tod; dirty=true; navDirty=true; if (room) M.scape(room.scape||room.id,{tod:todOf(),S:S,GS:GS}); }
M.setPhase=setPhase;
function showCard(c){ return new Promise(function(res){ E.card=Object.assign({at:gt,res:res},c); var prev=E.screen; E.card.prev=prev; E.screen='card'; var ms=c.ms||4200; timers.push({t:gt+ms,r:function(){ if (E.card&&E.card.res===res) closeCard(); }}); }); }
function closeCard(){ if (!E.card) return; var r=E.card.res, p=E.card.prev; E.card=null; E.screen=(p==='card'?'game':p)||'game'; r(); }
E.closeCard=closeCard;

// ---------------------------------------------------------------- Speichern / Laden
// Modell (UI-Konzept D6/D7): je Platz N ein automatischer Stand (mala.save.N, jeder Ortswechsel, A.save, Titelbild, App-Wechsel) und drei
// Lesezeichen (mala.mark.N.k), die nur der Spieler schreibt. Hülle: {GS, at, sv:2, meta:{chapter, phase, phaseShort, room, roomName, playMs, kind}, thumb}.
// Ältere Stände ohne sv laden unverändert. Am Kapitelende bleibt der Platz belegt: {sv:2, kind:'chapterEnd', chapter, next, at, meta}.
var SAVE='mala.save.', MARK='mala.mark.', SLOTS=24, MARKS=3, SV=2, slot=1;   // SLOTS: Obergrenze der Spiele (Spiele statt Plätze, design/KAPITELWAHL.md Abschnitt 4)
try{ slot=Math.max(1,Math.min(SLOTS,+localStorage.getItem('mala.slot')||1)); }catch(e){}
function LS(){ return M.storage||localStorage; }
E.SLOTS=SLOTS; E.MARKS=MARKS; E.SV=SV;
E.slot=function(){ return slot; }; E.setSlot=function(n){ slot=n; try{ localStorage.setItem('mala.slot',String(n)); }catch(e){} };
E.keyAuto=function(n){ return SAVE+(n||slot); }; E.keyMark=function(n,k){ return MARK+(n||slot)+'.'+k; };
function slotInfo(n){ try{ var raw=LS().getItem(SAVE+n); if (!raw) return null; var d=JSON.parse(raw); if (d.kind==='chapterEnd') return {phase:null,ms:d.playMs||0,at:d.at||0,chapterEnd:d.chapter}; return {phase:d.GS.phase,ms:d.GS.playMs||0,at:d.at||0}; }catch(e){ return null; } }
E.slotInfo=slotInfo;
function roomNameOf(id){ var R=id&&M.ROOMS[id]; if (!R) return id||''; var n=R.name; if (typeof n==='function'){ try{ n=n(RS(id),GS); }catch(e){ n=id; } } return typeof n==='string'?n:id; }
function metaOf(g){ var ph=M.PHASES[g.phase]||{}, rid=g.pos&&g.pos[g.active]&&g.pos[g.active].room; return {chapter:M.chapterOf?M.chapterOf(g):1, phase:g.phase, phaseShort:ph.short||ph.title||g.phase, room:rid||null, roomName:roomNameOf(rid), playMs:Math.round(g.playMs||0)}; }
E.metaOf=metaOf;
function envOf(g,kind){ var e={GS:g,at:Date.now(),sv:SV,meta:metaOf(g)}; e.meta.kind=kind; if (M.makeThumb && room && E.screen==='game'){ try{ var t=M.makeThumb(); if (t) e.thumb=t; }catch(err){} } return e; }
function quota(e){ return !!(e && (e.name==='QuotaExceededError' || e.code===22 || e.code===1014 || /quota/i.test(String(e.message||'')))); }
// live: ein ausdrücklicher Sicherungspunkt im Skript (A.save) – sonst gilt während einer Szene der Stand von ihrem Beginn
function saveGame(live){ E.saveReason=null; if (!room||E.screen!=='game'){ E.saveReason='screen'; return false; } if (room.noSave){ E.saveReason='nosave'; return false; } if (GS.ended){ E.saveReason='ended'; return false; } var g=GS;
  if (busyV && live!==true && safeGS) g=safeGS; else syncPos();
  try{ var js=JSON.stringify(envOf(g,'auto')); if (busyV && g===GS) safeGS=JSON.parse(JSON.stringify(g)); LS().setItem(SAVE+slot,js); return true; }catch(e){ E.saveReason=quota(e)?'quota':'error'; return false; } }
// Lesezeichen: nur, wenn nichts läuft (keine Szene, kein Gespräch, kein Overlay, kein Ortswechsel); Rückmeldung erst nach erfolgreichem Schreiben
E.saveMark=function(k){ E.saveReason=null; if (!room||E.screen!=='game'){ E.saveReason='screen'; return false; } if (room.noSave){ E.saveReason='nosave'; return false; } if (GS.ended){ E.saveReason='ended'; return false; }
  if (busyV||E.dlg||E.overlay||E.transitioning){ E.saveReason='busy'; return false; }
  syncPos(); try{ LS().setItem(MARK+slot+'.'+k,JSON.stringify(envOf(GS,'mark'))); return true; }catch(e){ E.saveReason=quota(e)?'quota':'error'; return false; } };
// Kapitel 5, Punkt ohne Rückkehr: ein eigener Stand neben den drei Lesezeichen (mala.mark.N.sat, „Vor dem Samstag“). Ihn schreibt die Szene selbst,
// mitten im Ablauf (die Lesezeichen des Spielers bleiben unberührt); der Stand ist der des Augenblicks vor der Wahl.
E.saveSpecial=function(k){ if (!room||room.noSave||GS.ended) return false; syncPos(); try{ LS().setItem(MARK+slot+'.'+k,JSON.stringify(envOf(GS,'mark'))); return true; }catch(e){ return false; } };
// Stand lesen, ohne zu laden: Art (auto, mark, chapterEnd, damaged, incompatible), Metadaten, Vorschaubild
E.readEnv=function(key){ var raw=null; try{ raw=LS().getItem(key); }catch(e){ return {kind:'damaged',key:key,at:0}; } if (!raw) return null;
  var d; try{ d=JSON.parse(raw); }catch(e){ return {kind:'damaged',key:key,at:0}; } if (!d||typeof d!=='object') return {kind:'damaged',key:key,at:0};
  if (d.sv && d.sv>SV) return {kind:'incompatible',key:key,at:d.at||0,meta:d.meta||null};
  if (d.kind==='chapterEnd') return {kind:'chapterEnd',key:key,at:d.at||0,chapter:d.chapter||1,next:d.next||null,meta:d.meta||{chapter:d.chapter||1,playMs:d.playMs||0}};
  if (!d.GS||typeof d.GS!=='object'||!M.PHASES[d.GS.phase]) return {kind:'damaged',key:key,at:d.at||0};
  var meta=d.meta||metaOf(d.GS); return {kind:key.indexOf(MARK)===0?'mark':'auto',key:key,at:d.at||0,meta:meta,thumb:(typeof d.thumb==='string'&&/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(d.thumb))?d.thumb:null,name:(typeof d.name==='string'&&d.name)?d.name.slice(0,24):null}; };
// Kapitelende: der Platz bleibt belegt, „Fortsetzen“ führt zur Weiter-Karte (UI-Konzept D3)
E.markChapterEnd=function(ch){ try{ var ms=Math.round(GS.playMs||0); LS().setItem(SAVE+slot,JSON.stringify({sv:SV,kind:'chapterEnd',chapter:ch,next:ch<5?ch+1:null,at:Date.now(),playMs:ms,meta:{chapter:ch,kind:'chapterEnd',playMs:ms,roomName:'',phaseShort:''}})); }catch(e){} };
function autosave(){ if (E.busy){ E.pendingSave=true; return; } saveGame(); }
function hasSave(n){ try{ return !!LS().getItem(SAVE+(n||slot)); }catch(e){ return false; } }
E.hasSave=hasSave; E.saveGame=saveGame; M.saveGame=saveGame;
E.anySave=function(){ for (var n=1;n<=SLOTS;n++) if (hasSave(n)) return true; return false; };
// Spiele statt Plätze: belegt ist jede Nummer, unter der ein Stand oder ein Lesezeichen liegt; die nächste freie Nummer wird das neue Spiel (0: Obergrenze erreicht)
E.usedSlots=function(){ var out={}, L; try{ L=LS(); }catch(e){ return []; } if (!L) return [];
  try{ if (typeof L.length==='number' && typeof L.key==='function'){ for (var i=0;i<L.length;i++){ var k=L.key(i), m=k&&String(k).match(/^mala\.(save|mark)\.(\d+)(\.|$)/); if (m && +m[2]>=1 && +m[2]<=SLOTS) out[+m[2]]=1; } }
    else for (var n=1;n<=SLOTS;n++){ if (L.getItem(SAVE+n) || L.getItem(MARK+n+'.sat')) { out[n]=1; continue; } for (var j=1;j<=MARKS;j++) if (L.getItem(MARK+n+'.'+j)){ out[n]=1; break; } } }catch(e2){}
  return Object.keys(out).map(Number).sort(function(a,b){ return a-b; }); };
E.freeSlot=function(){ var u=E.usedSlots(); for (var n=1;n<=SLOTS;n++) if (u.indexOf(n)<0) return n; return 0; };
function setGame(ns){ GS=ns; M.GS=ns; }
// Nachzüge für ältere Spielstände: eine Liste, unabhängig davon, wer M.migrateSave zuletzt gesetzt hat (Karte, Hinweise …)
M.MIGRATE=M.MIGRATE||[];
M.migrateAll=function(G){ if (M.migrateSave) try{ M.migrateSave(G); }catch(e){ console.error(e); } M.MIGRATE.forEach(function(fn){ try{ fn(G); }catch(e){ console.error(e); } }); };
function validate(d){ var base=freshGame(); Object.keys(base).forEach(function(k){ if (d.GS[k]!==undefined) base[k]=d.GS[k]; });
  base.inv=(base.inv||[]).filter(function(id,i,a){ return M.ITEMS[id] && a.indexOf(id)===i; }); base.notes=(base.notes||[]).filter(function(id){ return M.NOTES[id]; });
  if (!M.PHASES[base.phase]) return null; ['marko','mala'].forEach(function(k){ if (!base.pos[k]||!M.ROOMS[base.pos[k].room]) base.pos[k]={room:base.pos.marko&&M.ROOMS[base.pos.marko.room]?base.pos.marko.room:'flat',x:160,y:120,f:'R'}; });
  if (M.ROOMS[base.pos[base.active].room].noSave) return null; return base; }
function loadGame(n){ try{ var raw=LS().getItem(SAVE+(n||slot)); if (!raw) return false; var d=JSON.parse(raw); if (d.kind==='chapterEnd'||(d.sv&&d.sv>SV)) return false; return loadData(d); }catch(e){ console.error(e); return false; } }
// beliebigen Stand laden (automatisch, Lesezeichen, Sicherung); opt.undo: vorher den laufenden Stand als mala.undo sichern (10 s „Rückgängig“)
E.loadKey=function(key,opt){ opt=opt||{}; E.loadReason=null; var raw; try{ raw=LS().getItem(key); }catch(e){ E.loadReason='read'; return false; } if (!raw){ E.loadReason='empty'; return false; }
  var d; try{ d=JSON.parse(raw); }catch(e){ E.loadReason='damaged'; return false; } if (!d||!d.GS){ E.loadReason=d&&d.kind==='chapterEnd'?'chapterEnd':'damaged'; return false; } if (d.sv&&d.sv>SV){ E.loadReason='incompatible'; return false; }
  if (opt.undo && room && E.screen==='game' && !GS.ended && !room.noSave){ try{ syncPos(); LS().setItem('mala.undo',JSON.stringify({GS:busyV&&safeGS?safeGS:GS,at:Date.now(),sv:SV,slot:slot})); }catch(e){} }
  var ok=loadData(d); if (!ok) E.loadReason='damaged'; return ok; };
// mitgelieferter Spielstand: in den gewählten Platz laden und dort gleich speichern
E.loadPreset=function(name,n){ var p=M.PRESETS&&M.PRESETS[name]; if (!p) return false; if (n) E.setSlot(n); var ok=loadData({GS:JSON.parse(JSON.stringify(p.GS))}); if (ok) saveGame(); return ok; };
// Kapitelmodule hängen hier ein, was beim Laden, beim neuen Spiel und beim Titelbild zurückgesetzt werden muss (z. B. Kapitel 3: Warteschlange und Leerlaufsperre)
function gameReset(){ (M.RESET_HOOKS||[]).forEach(function(f){ try{ f(); }catch(e){ console.error(e); } }); }
// Schlägt das Laden nach dem Austausch des Zustands fehl, kehrt das laufende Spiel unverändert zurück (UI-Konzept B1-11)
function loadData(d){ var prevGS=GS, prevRoom=room&&room.id, prevScreen=E.screen, swapped=false; try{ var base=validate(d); if (!base) return false;
    M.migrateAll(base); swapped=true;   // ältere Spielstände an den neuen Ablauf anpassen (90_story.js, dann die Nachzüge aus M.MIGRATE)
    setGame(base); safeGS=null; Object.keys(GS.rooms||{}).forEach(function(r){ ['ferryAt','ferryGo','radioT','steam','nudge','taxiGo'].forEach(function(k){ delete GS.rooms[r][k]; }); }); // Spielzeit-Stempel gelten nur in der laufenden Sitzung (QA BUG-004: auch Dampf und Stimmen-Takt)
    timers.length=0; faders.length=0; E.speech=null; E.overlay=null; E.dlg=null; E.card=null; E.busy=false; E.acting=0; E.menu=null; paused=false; E.fade=0; E.pop=null; E.crossing=null;   // eine abgebrochene Szene bleibt stehen, sie läuft nicht weiter
    resetTransient(); gameReset();
    M.setGhostAudio(GS.active==='mala'); loadRoom(GS.pos[GS.active].room); var pl=player(); if (pl) setIdle(pl); snapCamera(); E.screen='game'; if (room.resume) room.resume(API); if (M.resumePending) Promise.resolve().then(function(){ return M.resumePending(API); }); return true; }
  catch(e){ console.error(e); if (swapped){ try{ setGame(prevGS); safeGS=null; if (prevScreen==='game' && prevRoom){ loadRoom(prevRoom); var p2=player(); if (p2) setIdle(p2); snapCamera(); E.screen='game'; } else E.screen=prevScreen; }catch(e2){ console.error(e2); } } return false; } }
E.loadGame=loadGame; M.loadGame=loadGame;
E.newGame=function(ch){ setGame(freshGame()); safeGS=null; resetTransient(); gameReset(); timers.length=0; faders.length=0; E.speech=null; E.overlay=null; E.dlg=null; E.card=null; E.busy=false; E.acting=0; E.menu=null; E.pop=null; M.setGhostAudio(false);
  if (ch===5 && M.startChapter5) M.startChapter5(API); else if (ch===4 && M.startChapter4) M.startChapter4(API); else if (ch===3 && M.startChapter3) M.startChapter3(API); else if (ch===2 && M.startChapter2) M.startChapter2(API); else if (M.startGame) M.startGame(API); };
E.toTitle=function(){ E.lastSaveOk=saveGame(); M.scapeStop(); resetTransient(); gameReset(); E.screen='title'; E.titleMode='main'; timers.length=0; faders.length=0; E.speech=null; E.overlay=null; E.dlg=null; E.card=null; E.busy=false; E.acting=0; E.fade=0; E.menu=null; E.pop=null; M.setGhostAudio(false); M.music('title'); };

// ---------------------------------------------------------------- Taktgeber
M.TURBO=1;
function nowR(){ try{ return performance.now(); }catch(e){ return Date.now(); } }
// Touch-Konzept T13: zusätzlich speichern, sobald nach einer Handlung wieder Ruhe ist (höchstens alle 10 s, nie mitten in einer Szene):
// iOS meldet einen App-Wechsel nicht immer (visibilitychange fehlt manchmal, pagehide nie), und ein beendeter Prozess bekommt nichts
var wasBusy=false, idleSaveAt=0;
function idleSave(){ var b=!!(E.busy||E.dlg||E.overlay||E.transitioning||E.screen!=='game'||E.menu||E.acting); if (wasBusy && !b && room && !GS.ended && !room.noSave){ var t=Date.now(); if (t-idleSaveAt>=10000){ idleSaveAt=t; saveGame(); } } wasBusy=b; }
// Schnellvorlauf (UI-Konzept D2, B3-5): Solange er gehalten wird (99_main.js: Esc gedrückt halten), enden Sätze sofort, Wartezeiten, Wege
// und Blenden laufen zehnmal so schnell. Derselbe Ablauf mit allen Sätzen, Flags und Speicherpunkten – kein Sprung. Wirkt nur, während eine
// Szene läuft und keine Auswahl offen ist.
var FF_K=10; E.ff=false;
M.fastForward=function(on){ E.ff=!!on; };
M.ffActive=function(){ return !!(E.ff && E.busy && !E.dlg && !E.overlay && !paused && E.screen==='game'); };
M.update=function(dt){ if (dt>60 && !M.TEST) dt=60; var ffk=M.ffActive()?FF_K:1; dt*=M.TURBO*ffk;
  if (PH.on && !E.speech && !E.dlg && gt-PH.last>3000) phoneEnd();
  // Spielzeit steht beim Lesen (Notizbuch, Karte, Dokumente; UI-Konzept B1-14); der Schnellvorlauf zählt als Echtzeit
  if (!paused){ gt+=dt; if (E.screen==='game' && !GS.ended && !E.overlay) GS.playMs+=dt/(M.TURBO*ffk); if (E.shake>0) E.shake-=dt; tickTimers();
    for (var f=faders.length-1;f>=0;f--){ var F=faders[f]; if (F.f()){ faders.splice(f,1); F.res(); } }
    if (E.speech && (gt>=E.speech.until || (ffk>1 && gt>E.speech.at)) && !(tapText && E.busy && E.screen==='game' && !M.TEST && ffk===1)) endSpeech();   // Schnellvorlauf: Satz endet sofort, auch bei „Weiter erst nach Tippen“
    if (E.conv && ((!E.busy && !E.dlg) || E.conv.room!==room || E.screen!=='game')) E.conv=null;
    if (!E.busy && !E.dlg && !E.speech) E.trLast=null;
    if (room && E.screen==='game'){ Object.keys(ACT).forEach(function(k){ updateActor(ACT[k],dt); }); updateCamera(dt); if (room.tick) room.tick(API,dt); if (M.ambientTick) M.ambientTick(API,dt); syncPos(); }
    if (E.pendingSave && !E.busy){ E.pendingSave=false; saveGame(); }
    idleSave();
    // Leerlauf: ein Kapitel darf hier ausstehende Szenen anstoßen (nur wenn nichts läuft)
    if (E.screen==='game' && room && !E.busy && !E.dlg && !E.overlay && !E.card && !E.speech && !E.transitioning && !E.menu && !GS.ended && !PH.on && !E.noAuto && gt>=autoNext){ autoNext=gt+400; if (E.qSay){ var qs=E.qSay; E.qSay=null; E.busy=true; API.m(qs).then(function(){ E.busy=false; },function(){ E.busy=false; }); } else if (autoFind()) autoDeduce(); }
    if (M.idleHook && E.screen==='game' && room && !E.busy && !E.dlg && !E.overlay && !E.card && !E.speech && !E.transitioning && !E.menu && !GS.ended) M.idleHook(API); }
  if (M.shellSync) M.shellSync();   // HTML-Schicht (Titel, Pause) folgt dem Spielzustand
  M.scheduleMusic(); };
E.gtAdd=function(ms){ gt+=ms; };
E.rebuildIfDirty=function(){ if (dirty && room) rebuild(); return {bg:bg,layers:layers}; };
E.markDirty=function(){ dirty=true; navDirty=true; };
E.room=null;
E.todOf=todOf;
E.paused=function(v){ if (v!==undefined) paused=v; return paused; };

// ---------------------------------------------------------------- Testzugang (für den automatischen Durchlauf)
M.TA={
  status:function(){ var pl=player(); return {trn:!!E.transitioning,map:!!(E.overlay&&E.overlay.kind==='map'),mapActing:!!(E.overlay&&E.overlay.kind==='map'&&E.overlay.data.acting),transitions:E.transitions||0,acting:E.acting||0,walk:!!(pl&&pl.mode==='walk'),screen:E.screen,room:room&&room.id,busy:E.busy,dlg:E.dlg?ivStatus(E.dlg):null,overlay:E.overlay?E.overlay.kind:null,speech:!!E.speech,card:!!E.card,active:GS.active,phase:GS.phase,inv:GS.inv.slice(),notes:GS.notes.slice()}; },
  hs:function(id){ return room.byId[id]; },
  act:function(verb,id,item){ if (E.overlay && E.overlay.kind==='map' && /^loc2?_/.test(id)){ M.mapGo(id.replace(/^loc2?_/,'')); return; } var hs=id==='_mala'?MALA_HS:(id==='_marko'?MARKO_HS:room.byId[id]); if (!hs) throw new Error('kein Hotspot '+id+' in '+room.id); E.pop=null; doVerb(verb,hs,item); },
  exit:function(id){ var hs=room.byId[id]; if (!hs) throw new Error('kein Ausgang '+id); E.pop=null; doVerb(hs.gexit&&GS.active==='mala'?'pass':'walk',hs); },
  item:function(verb,id,other){ doItem(verb,id,other); },
  choose:function(sub){ if (!E.dlg) throw new Error('keine Auswahl offen'); if (E.dlg.iv && /^Nach etwas aus dem Notizbuch/.test(sub) && E.dlg.iv.all.some(function(x){ return x.ask||x.nid; })){ E.__ivAskNext=true; return; }   // Interview: die nächste Notiz kommt mit pickNote
    if (E.dlg.iv && E.ivWant(sub)) return;   // Interview: Tests nennen Fragen, nicht Themen – erst in den Fragen suchen
    var i=E.dlg.opts.findIndex(function(o){ return o.t.indexOf(sub)>=0; }); if (i<0) throw new Error('Option nicht gefunden: '+sub+' | '+E.dlg.opts.map(function(o){ return o.t; }).join(' / ')); E.chooseDone(i); },
  pickNote:function(id){ if (E.dlg && E.dlg.iv && !id){ E.__ivAskNext=false; return; }
    if (E.dlg && E.dlg.iv && id){ var hn=E.dlg.iv.all.find(function(x){ return x.nid===id; }), dd=E.dlg; E.__ivAskNext=false;
      if (!hn){ var al1=E.nbAll?E.nbAll(true):GS.notes; if (al1.indexOf(id)<0) throw new Error('Notiz steht im Notizbuch nicht zur Wahl: '+id); if (!dd.iv.all.some(function(x){ return x.ask; })) throw new Error('Zu dieser Notiz gibt es in diesem Gespräch keine Frage (design/SYSTEME.md): '+id); E.__ivNb=id; }
      else E.__ivWant=hn.t;
      E.dlg=null; E.lastDlgTop=dd.top||0; dd.res({id:'__want',t:'',silent:true,noGray:true}); return; }
    if (E.dlg){ var k=E.dlg.opts.findIndex(function(o){ return o.id===id; }), kn=E.dlg.opts.findIndex(function(o){ return o.id==='__nb'; });
      if (k<0 && kn>=0 && id){ var al0=E.nbAll?E.nbAll(true):GS.notes; if (al0.indexOf(id)<0) throw new Error('Notiz steht im Notizbuch nicht zur Wahl: '+id); E.__qaPick=id; E.chooseDone(kn); return; }
      if (k<0 && kn>=0 && !id){ E.chooseDone(E.dlg.opts.length-1); return; }
      if (k<0) throw new Error('Gedanke nicht in der Auswahl: '+id); E.chooseDone(k); return; } if (!E.overlay||E.overlay.kind!=='notebook') throw new Error('kein Notizbuch offen');
    if (id && E.nbOpen){ var al=E.overlay.data&&E.overlay.data.also, L=E.nbAll?E.nbAll(true,al):E.nbOpen(true,al); if (L.indexOf(id)<0) throw new Error('Notiz steht im Notizbuch nicht zur Wahl: '+id);   // Tests wählen nur, was ein Spieler sehen kann
      if (E.nbOpen(true,al).indexOf(id)<0){ (M.__nbOlder=M.__nbOlder||[]).push(GS.phase+':'+id); if (E.nbTab) E.nbTab(E.nbLists(true,al).done.indexOf(id)>=0?'done':'heard'); } }   // Analyse P22: auf einer anderen Seite als „Offen“ (für die Prüfung gezählt)
    closeOverlay(id); },
  closeOverlay:function(v){ closeOverlay(v); },
  // Schluss ziehen; hat Marko ihn schon von selbst gezogen, gilt das als gelungen (für die Durchläufe)
  combine:function(a,b){ var d=M.DEDUCE[a+'+'+b]||M.DEDUCE[b+'+'+a]; if (d && typeof d!=='function' && d.to && hasNote(d.to) && hasNote(a) && hasNote(b) && GS.flags['auto.'+d.to]) return Promise.resolve({ok:true,t:M.NOTES[d.to].t,to:d.to,auto:true}); return E.combineNotes(a,b); },
  autoDeduce:function(){ return autoDeduce(); },
  switchTo:function(w){ return switchTo(w,true); },
  skip:function(){ if (E.speech) endSpeech(); if (E.card) closeCard(); },
  // Reisen wie ein Spieler: über den Stadtplan (öffnet ihn bei Bedarf wie der Knopf „Karte“), mit allen Prüfungen. Kein Teleport.
  travel:function(loc){ if (!M.mapLoc(loc)) throw new Error('kein Ort '+loc+' in diesem Kapitel'); M.mapGo(loc); return true; },
  map:function(){ M.openMap(); return true; }, mapStates:function(){ return E.overlay&&E.overlay.kind==='map'?E.overlay.data.st:null; },
  get GS(){ return GS; }
};
})(M);
/* ---- M.room: Logik-Raum aus einer Kunst-Definition (M.ART[id]) zusammensetzen ----
   Hotspots ohne r/st bekommen Rechteck und Standpunkt aus ART.spots/ART.stands. Fehlt die Kunst, gibt es einen schlichten Ersatzraum. */
(function(M){
'use strict';
var P=M.P;
function fallbackArt(id,w){ return { width:w||320, paint:function(S,GS,tod){ var b=new M.Buf(w||320,144,P.k1); for (var y=0;y<144;y++) for (var x=0;x<b.w;x++) b.px(x,y,y<100?(((x>>3)+(y>>3))&1?P.m1:P.m0):P.s1); M.text(b,'['+id+']',8,8,P.s5); return b; },
  walk:function(x,y){ return y>104&&y<140&&x>6&&x<(w||320)-6; }, spots:{}, stands:{}, actorPos:{}, start:[160,120,'R'], entries:{} }; }
M.room=function(id,def){ var A=M.ART[id]; if (!A){ console.warn('Kunst fehlt für '+id); A=fallbackArt(id,def.width); }
  var spots=A.spots||{}, stands=A.stands||{};
  var hs=(def.hotspots||[]).map(function(h){ if (h.r===undefined && spots[h.id]) h.r=spots[h.id]; if (h.st===undefined && stands[h.id]) h.st=stands[h.id]; if (!h.r && !h.npc){ console.warn('Spot fehlt: '+id+'.'+h.id); h.r=[0,0,0,0]; }
      // Prüfbericht K3-01 (Nebenbefund): Rechtecke aus perspektivischen Ecken können eine negative Breite oder Höhe haben (K4 Zug, K1 Schuppenfenster) – dann trifft sie kein Klick
      if (Array.isArray(h.r) && h.r.length===4 && !Object.getOwnPropertyDescriptor(h.r,0).get && (h.r[2]<0||h.r[3]<0)){ var q=h.r; h.r=[q[2]<0?q[0]+q[2]:q[0], q[3]<0?q[1]+q[3]:q[1], Math.abs(q[2]), Math.abs(q[3])]; }
      return h; });
  var base={id:id,width:A.width||320,paint:A.paint,layers:A.layers,walk:A.walk,walkG:A.walkG,dynamic:A.dynamic,front:A.front,ghost:A.ghost,actorLut:A.actorLut,start:A.start,entries:A.entries||{},snowPrints:!!A.snowPrints,rain:A.rain,farSky:A.farSky,fx:A.fx};   // farSky/fx: Kapitel-3-Grafik (21_k3_look.js)
  var r=M.defineRoom(Object.assign(base,def,{hotspots:hs}));
  if (def.entries) r.entries=Object.assign({},A.entries||{},def.entries);
  return r; };
// Position eines NPC aus der Kunst: M.apos('varos','zdenka') -> [x,y,f]
M.apos=function(room,id,fb){ var A=M.ART[room]; var p=A&&A.actorPos&&A.actorPos[id]; return p||fb||[160,120,'L']; };
M.spot=function(room,id){ var A=M.ART[room]; return (A&&A.spots&&A.spots[id])||[0,0,0,0]; };
M.stand=function(room,id){ var A=M.ART[room]; return (A&&A.stands&&A.stands[id])||null; };
})(M);

/* ===== 97_k5_mem.js — Kapitel 5 (Kanon 11/2026, design/K5_ENTHUELLUNG.md): neue Erinnerungsbilder, je 232 × 104 Pixel =====
   Wie 97_k4_mem.js in natürlichen Farben gemalt; das Spiel färbt selbst ({tint:'ghost'} kalt für Malas Erinnerungen, {tint:'memory'}
   sepia für Markos). Der Rand (10 px) wird beim Einblenden ausgedithert.
   - k5_vorn  „19. April, vorn“ (Mala): die Spitze der Schlange an der Brauerei. Lana vorn mit zwei Flaschen, ein Mann in blauer Jacke
              mit Brille streckt die Hand nach den Flaschen aus; dahinter die Frau mit dem Kinderwagen; weit hinten, an der Brücke, ein
              Junge mit zwei blauen Kanistern. Der Moment davor: keine Verletzten, keine Waffen.
   - k5_tor   „Ružas Tor, 19. April 1993“ (Marko): das grüne Tor in der Mauer in Vratnik, Frühling. Der Junge mit zwei Kanistern, das
              Mädchen mit dem Zeichenblock hebt die Hand und klopft.
   - k5_seite die Seite aus Lanas Skizzenbuch: ein Junge von hinten mit zwei Kanistern, Bleistift; „Pivara, 19. 4. 93. Mali. Pazi na njega.“
   Keine religiösen oder nationalen Zeichen. */
(function(M){
'use strict';
var P=M.P, T=M.T, hash=M.hash, bayer=M.bayer, R=M.R, S=M.poseS;
M.mem=M.mem||{};
function fill(b,x0,y0,w,h,fn){ for (var y=y0;y<y0+h;y++) for (var x=x0;x<x0+w;x++){ var c=fn(x,y); if (c!==undefined) b.px(x,y,c); } }
function fig(b,x,y,pose,face,id,opt){ if (!id || !M.CHARS[id]) return false; try{ M.drawPose(b,x,y,pose,face,id,opt||{}); return true; }catch(e){ console.error(e); return false; } }
function edgeDark(b,amt){ M.light(b,M.lf.vignette(b.w,b.h,amt||2.4)); }
function cl(v,a,z){ return v<a?a:(v>z?z:v); }
function ra(r,v,x,y){ return M.rampAt(r,v,x,y); }
function rnd(v){ return Math.round(v); }
function vn(x,y,s,sd){ var gx=Math.floor(x/s), gy=Math.floor(y/s), fx=x/s-gx, fy=y/s-gy, o=sd*57.31;
  var a=hash(gx+o,gy), c=hash(gx+1+o,gy), d=hash(gx+o,gy+1), e=hash(gx+1+o,gy+1), ux=fx*fx*(3-2*fx), uy=fy*fy*(3-2*fy);
  return a+(c-a)*ux+(d-a)*uy+(a-c-d+e)*ux*uy; }
function fbm(x,y,s,sd){ return vn(x,y,s,sd)*0.55+vn(x,y,s/2,sd+3)*0.3+vn(x,y,s/4,sd+7)*0.15; }
function limb(b,a,c,r,col){ var minx=Math.floor(Math.min(a[0],c[0])-r-1), maxx=Math.ceil(Math.max(a[0],c[0])+r+1), miny=Math.floor(Math.min(a[1],c[1])-r-1), maxy=Math.ceil(Math.max(a[1],c[1])+r+1);
  var vx=c[0]-a[0], vy=c[1]-a[1], L2=vx*vx+vy*vy||1, len=Math.sqrt(L2), nx=-vy/len, ny=vx/len; if (nx>0){ nx=-nx; ny=-ny; }
  for (var y=miny;y<=maxy;y++) for (var x=minx;x<=maxx;x++){ var px=x+0.5-a[0], py=y+0.5-a[1], t=cl((px*vx+py*vy)/L2,0,1), qx=px-t*vx, qy=py-t*vy, d=Math.sqrt(qx*qx+qy*qy);
    if (d<=r){ var s=(qx*nx+qy*ny)/r, k=s>0.4?1:(s<-0.4?2:0); b.px(x,y,col[k]); } } }
// Mensch von Hand (klein): Füße bei (x,y), Höhe h, Blick dir (1 rechts, -1 links); gibt die Lage der nahen Hand zurück
function person(b,x,y,h,o){ var dir=o.dir||1, k=h/40, coat=o.coat||[P.c1,P.c2,P.c0], trou=o.trou||[P.m1,P.m2,P.m0], skin=o.skin||[P.p3,P.p4,P.p2], hair=o.hair||P.h2;
  var hip=y-rnd(19*k), sh=y-rnd(31*k), hd=y-rnd(36.5*k), hw=Math.max(2,2.6*k), cw=Math.max(3,rnd(5*k));
  limb(b,[x-1,hip],[x-1-dir*(o.step||1),y-1],Math.max(1,1.4*k),trou); limb(b,[x+1,hip],[x+1+dir*(o.step||1),y-1],Math.max(1,1.4*k),trou);
  b.hl(x-2-dir,x,y,P.k2); b.hl(x+1,x+3+dir,y,P.k2);
  b.poly([[x-cw+1,sh],[x+cw-1,sh],[x+cw+(o.long?1:0),hip+(o.long?rnd(8*k):2)],[x-cw-(o.long?1:0),hip+(o.long?rnd(8*k):2)]],function(xx,yy){ return (xx-x)*dir>cw*0.4?coat[2]:((xx-x)*dir<-cw*0.4?coat[1]:coat[0]); });
  b.ellipse(x+0.5,sh+0.5,cw-0.5,1.4,coat[0]);
  b.rect(x-1,sh-2,3,2,skin[2]);
  b.ellipse(x+dir*0.6+0.5,hd+0.5,hw,hw+0.7,skin[0]); b.px(rnd(x+dir*(hw+0.6)),hd+1,skin[0]); b.px(rnd(x+dir*hw*0.5),hd,skin[1]);
  if (o.hat){ b.ellipse(x+0.5,hd-hw*0.55,hw+0.6,hw*0.55,o.hat); b.hl(rnd(x-hw),rnd(x+hw+dir),rnd(hd-hw*0.2),o.hat); }
  else { b.ellipse(x-dir*0.8+0.5,hd-1,hw+0.2,hw*0.7,hair); b.px(rnd(x-dir*hw),hd,hair); b.px(rnd(x-dir*hw),hd+1,hair); }
  if (o.glasses){ b.px(rnd(x+dir*hw*0.6),hd,P.k1); b.px(rnd(x+dir*hw*0.6)-dir,hd,P.k1); }
  var hy=hip-rnd(1*k)-(o.lift||0); limb(b,[x+dir*(cw-1),sh+1],[x+dir*(cw-1+(o.reach||0)),hy],Math.max(1,1.1*k),coat); b.px(x+dir*(cw-1+(o.reach||0)),hy+1,skin[0]);
  return [x+dir*(cw-1+(o.reach||0)),hy]; }
function canister(b,x,y,w,h,col,o){ o=o||{}; var x0=x-(w>>1), y0=y-h, i, j;
  for (j=0;j<h;j++) for (i=0;i<w;i++){ var u=i/(w-1), c=col[1]; if (u<0.18) c=col[2]; else if (u>0.8) c=col[0]; if (j===0) c=col[2]; if ((j%Math.max(4,rnd(h/4)))===0 && j>2 && u>0.1 && u<0.9) c=M.DN[c]; b.px(x0+i,y0+j,c); }
  var gw=Math.max(3,rnd(w*0.45)); for (i=0;i<gw;i++){ b.px(x0+2+i,y0-2,col[1]); } b.px(x0+2,y0-1,col[1]); b.px(x0+1+gw,y0-1,col[1]); b.hl(x0+3,x0+gw,y0-1,P.k1);
  b.rect(x0+w-3,y0-3,2,3,o.cap||P.r2); b.hl(x0,x0+w-1,y,P.k1); if (o.red){ b.hl(x0+2,x0+w-3,y0+rnd(h*0.45),P.r2); } }
// Plastikflasche (anderthalb Liter): Füße bei (x,y), mit rotem Strich (die Aufschrift)
function bottle(b,x,y,h){ var i, j, w=4; for (j=0;j<h;j++) for (i=0;i<w;i++){ var c=i===0?P.s6:(i===w-1?P.b3:P.b5); if (j<3 && (i===0||i===w-1)) continue; b.px(x+i,y-h+j,c); }
  b.rect(x+1,y-h-2,2,2,P.b1); b.hl(x,x+w-1,y-rnd(h*0.5),P.r2); b.px(x+1,y-rnd(h*0.5)-1,P.r3); }
// Graphit (wie 97_k3_mem.js)
var GR=[P.s3,P.s2,P.s1,P.m0];
function pl(b,x0,y0,x1,y1,pr){ pr=pr===undefined?2:pr; var n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)));
  for (var i=0;i<=n;i++){ var t=i/n, x=Math.round(x0+(x1-x0)*t), y=Math.round(y0+(y1-y0)*t), c=GR[pr]; if (hash(x*1.7,y*2.3)<0.14) c=GR[Math.max(0,pr-1)]; b.px(x,y,c); } }
function pp(b,pts,pr){ for (var i=0;i<pts.length-1;i++) pl(b,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],pr); }
function hatch(b,pts,sp,ang,pr){ var m=new M.Buf(b.w,b.h,0); m.poly(pts,1); var ca=Math.cos(ang), sa=Math.sin(ang);
  for (var y=0;y<b.h;y++) for (var x=0;x<b.w;x++){ if (!m.get(x,y)) continue; var u=Math.round(x*ca+y*sa); if (((u%sp)+sp)%sp===0 && hash(x,y*3)>0.08) b.px(x,y,GR[pr===undefined?0:pr]); } }
function scrawl(b,s,x,y,c){ var cx=x; for (var i=0;i<s.length;i++){ var ch=s[i]; M.text(b,ch,cx,y+((i%3===1)?1:0),c); cx+=M.textWidth(ch)+(ch===' '?2:1); } return cx; }

// ================================================================ 1. „19. April, vorn“ (ghost): die Spitze der Schlange, der Moment davor
M.mem.k5_vorn=function(b){ var w=b.w,h=b.h, x, y, i, rg=M.rng(4193), WT=14, FL=74;
  fill(b,0,0,w,WT+8,function(x,y){ return ra(R('b3 b4 b5 s6'),0.45+y/30+(fbm(x,y*2,24,5)-0.5)*0.2,x,y); });
  // die Mauer der Brauerei: gelber Backstein, hohe Bogenfenster, oben eine Linde
  fill(b,40,WT,w-40,FL-WT,function(x,y){ var c=M.tex.bricks(x,y,R('t3 y2 t4 y3'),8,4); if (y>FL-5) c=M.DN[c]; return c; });
  for (i=0;i<3;i++){ var ax=70+i*46; for (y=WT+8;y<WT+34;y++) for (x=ax;x<ax+16;x++){ var top=WT+8+Math.round(8-Math.sqrt(Math.max(0,64-(x-ax-8)*(x-ax-8)))); if (y<top) continue; b.px(x,y,(x===ax||x===ax+15||y===top)?P.t1:(((x-ax)%5===2||(y-WT)%7===0)?P.m1:P.n2)); } }
  for (y=WT;y<FL;y++) b.px(40,y,P.t1);
  fill(b,0,WT+8,40,FL-WT-8,function(x,y){ return ra(R('s3 s4 s5'),0.5+(fbm(x,y,10,2)-0.5)*0.3,x,y); });   // der Brückenkopf links, heller Stein
  for (i=0;i<360;i++){ var lx=8+rg()*70, ly=2+rg()*16; if (Math.hypot((lx-40)/34,(ly-8)/9)>1) continue; b.px(rnd(lx),rnd(ly),rg()<0.6?P.g3:(rg()<0.5?P.g4:P.g2)); }   // Linde, frisches Grün
  // die Nische mit dem Hahn rechts
  var TX=206; for (y=36;y<FL;y++) for (x=TX-8;x<TX+8;x++) b.px(x,y,(x===TX-8||x===TX+7)?P.t1:P.s2); b.rect(TX-2,46,4,3,P.y3); b.hl(TX-2,TX+1,46,P.y4); b.px(TX,49,P.b4); b.px(TX,51,P.b4);
  fill(b,TX-10,FL-6,20,6,function(x,y){ return y===FL-6?P.s5:P.s3; });                                   // der Trog
  fill(b,0,FL,w,h-FL,function(x,y){ return M.tex.cobble(x,y,R('s2 s3 s3 s4'),7); }); b.hl(0,w-1,FL,P.s2);
  // weit hinten an der Brücke: die Schlange, klein; ganz hinten ein Junge mit zwei blauen Kanistern
  var BACK=[[34,26,[P.e1,P.e2,P.e0]],[46,28,[P.m2,P.m3,P.m1]],[56,27,[P.g1,P.g2,P.g0]],[66,29,[P.c1,P.c2,P.c0]],[78,28,[P.r1,P.r2,P.r0]]];
  BACK.forEach(function(q,k){ person(b,q[0],FL-6,q[1],{dir:1,coat:q[2]}); canister(b,q[0]+4,FL-6,5,6,[[P.g1,P.g2,P.g3],[P.s2,P.s3,P.s4],[P.e1,P.e2,P.e3]][k%3],{cap:P.k2}); });
  person(b,16,FL-4,24,{dir:1,coat:[P.c2,P.c3,P.c1],hair:P.h1}); canister(b,10,FL-4,6,7,[P.b1,P.b2,P.b3],{red:true}); canister(b,23,FL-4,6,7,[P.b1,P.b2,P.b3],{red:true});
  // weiter vorn: zwei, die warten; die Frau mit dem Kinderwagen ohne Kind
  person(b,98,FL+4,36,{dir:1,coat:[P.e1,P.e2,P.e0],hat:P.m1}); canister(b,106,FL+4,7,9,[P.s2,P.s3,P.s4],{cap:P.k2});
  person(b,116,FL+6,38,{dir:1,coat:[P.g1,P.g2,P.g0],hat:P.e2,reach:4});
  var KX=130; b.rect(KX-2,FL-10,17,8,P.m1); b.hl(KX-2,KX+14,FL-10,P.m2); b.line(KX-2,FL-10,KX-6,FL-18,P.m2); b.hl(KX-8,KX-5,FL-18,P.k2);
  [KX+1,KX+11].forEach(function(wx){ b.ellipse(wx+0.5,FL+3,2.6,2.6,P.k1); b.px(wx,FL+3,P.m3); }); canister(b,KX+3,FL-11,5,6,[P.b1,P.b2,P.b3],{cap:P.k2}); canister(b,KX+10,FL-11,5,5,[P.s2,P.s3,P.s4],{cap:P.k2});
  // der Mann in blauer Jacke, Brille, ein Rechenschieber in der Brusttasche: er streckt die Hand nach den Flaschen aus
  var ZX=156, ZY=FL+14; var zh=person(b,ZX,ZY,48,{dir:1,coat:[P.b1,P.b2,P.b0],trou:[P.m0,P.m1,P.k2],hair:P.h1,glasses:true,reach:7,lift:6});
  b.vl(ZX+2,ZY-36,ZY-32,P.s5); b.px(ZX+2,ZY-37,P.s6);                                                                       // Rechenschieber in der Brusttasche
  // vorn: das Mädchen mit den zwei Flaschen, ihr Name in Rot
  var LX=184, LY=FL+16; if (!fig(b,LX,LY,S({nh:[-6,-24],fh:[-4,-25],ho:[0,0]}),'L','mala')) person(b,LX,LY,44,{dir:-1,coat:[P.r1,P.r2,P.r0],reach:5});
  bottle(b,LX-10,LY-17,9); bottle(b,LX-5,LY-18,9);
  // Sonne, der erste warme Tag
  M.light(b,M.lf.sum(M.lf.k(0.06),M.lf.xband(0,w,-0.1,0.2),M.lf.pool(176,70,70,30,0.25)));
  edgeDark(b,1.7); };

// ================================================================ 2. „Ružas Tor, 19. April 1993“ (memory): das Mädchen klopft für den Jungen
M.mem.k5_tor=function(b){ var w=b.w,h=b.h, x, y, i, rg=M.rng(1993), G=84;
  fill(b,0,0,w,G,function(x,y){ return ra(R('b3 b4 b5 s6'),0.4+y/90+(fbm(x,y*2,26,4)-0.5)*0.2,x,y); });
  // die Mauer aus Bruchstein, darüber ein Quittenbaum in Blüte, rechts das Dach von Ružas Haus
  fill(b,0,30,w,G-30,function(x,y){ var f=fbm(x,y,9,6), c=ra(R('s2 s3 s4 s5'),0.55+(f-0.5)*0.5,x,y); if (((x+((y>>3)&1)*6)%12===0)||(y%8===0)) c=P.s1; if (y>G-4) c=M.DN[c]; return c; });
  b.hl(0,w-1,30,P.s5); b.hl(0,w-1,31,P.s2);
  for (y=6;y<22;y++) for (x=176;x<232;x++){ if (y<6+Math.round((x-176)*0.25)) continue; b.px(x,y,((x+y)%4===0)?P.t1:(y%3===0?P.t2:P.t3)); } b.line(176,6,232,20,P.t1);
  for (y=22;y<30;y++) for (x=180;x<232;x++) b.px(x,y,ra(R('s4 s5 s6'),0.6,x,y));
  for (y=10;y<32;y++){ b.px(52,y,P.w1); b.px(53,y,P.w0); } b.line(52,18,38,8,P.w1); b.line(53,16,68,6,P.w1); b.line(52,22,66,14,P.w1);
  for (i=0;i<420;i++){ var bx=52+(rg()-0.5)*56, by=10+(rg()-0.5)*20; if (Math.hypot((bx-52)/28,(by-10)/11)>1) continue; var bc=rg()<0.65?(rg()<0.5?P.s6:P.d6):(rg()<0.5?P.g4:P.g3); b.px(rnd(bx),rnd(by),bc); }
  // das Tor: grün, Bretter, die Farbe blättert; eine Klinke
  var GX0=136, GX1=172, GY0=40; for (y=GY0;y<G;y++) for (x=GX0;x<GX1;x++){ var c2=((x-GX0)%6===0)?P.g1:ra(R('g2 g3 g3 g4'),0.5+(fbm(x,y,4,8)-0.5)*0.4,x,y); if (fbm(x,y,3,9)>0.72) c2=P.w2; b.px(x,y,c2); }
  for (x=GX0-2;x<GX1+2;x++){ b.px(x,GY0-2,P.s5); b.px(x,GY0-1,P.s2); } for (y=GY0-2;y<G;y++){ b.px(GX0-2,y,P.s2); b.px(GX1+1,y,P.s2); }
  b.rect(GX0+4,62,4,2,P.m3); b.px(GX0+4,62,P.m4);
  fill(b,0,G,w,h-G,function(x,y){ return M.tex.cobble(x,y,R('s2 s3 s3 s4'),6); }); b.hl(0,w-1,G,P.s1);
  // der Junge mit zwei blauen Kanistern, er steht da und kann nicht klopfen
  var BX=96; fig(b,BX,G+8,S({nh:[3,-15],fh:[-2,-15],ho:[1,0]}),'R','k3m_mali') || person(b,BX,G+8,40,{dir:1,coat:[P.c2,P.c3,P.c1]});
  canister(b,BX+9,G+9,11,13,[P.b1,P.b2,P.b3],{red:true}); canister(b,BX-8,G+9,11,13,[P.b1,P.b2,P.b3],{red:true});
  // das Mädchen mit dem Zeichenblock: die Hand erhoben, sie klopft an das Tor
  var MX=124; if (!fig(b,MX,G+6,S({nh:[10,-40],fh:[-3,-24],ho:[1,-1]}),'R','mala')) person(b,MX,G+6,44,{dir:1,coat:[P.r1,P.r2,P.r0],reach:8,lift:16});
  b.rect(MX-6,G-22,7,9,P.s6); b.hl(MX-6,MX,G-22,P.s5); b.vl(MX-6,G-22,G-14,P.s4); b.hl(MX-5,MX-1,G-19,P.s3); b.hl(MX-5,MX-2,G-17,P.s3);   // der Block unter dem Arm
  for (i=0;i<3;i++){ var kx=GX0-1, ky=48+i*3; b.px(kx-3-i,ky,P.s6); b.px(kx-5-i,ky,P.s5); }                                           // das Klopfen: kleine Striche am Holz
  M.light(b,M.lf.sum(M.lf.k(0.04),M.lf.xband(0,w,0.12,-0.12),M.lf.band(0,104,0.05,-0.2)));
  edgeDark(b,1.8); };

// ================================================================ 3. Die Seite aus Lanas Skizzenbuch: ein Junge von hinten mit zwei Kanistern
M.mem.k5_seite=function(b){ var w=b.w,h=b.h, x, y, i, k;
  fill(b,0,0,w,h,function(x,y){ return ra(R('k1 w0 w1'),0.4+(fbm(x,y,10,3)-0.5)*0.3,x,y); });
  // das Blatt: zweimal gefaltet, weich, mit einem ausgefransten Rand links (herausgerissen)
  for (y=6;y<99;y++) for (x=40;x<192;x++){ var tear=40+Math.round(Math.sin(y*0.9)*1.5+hash(1,y)*2.5); if (x<tear) continue; var c=ra(R('s3 s4 s5 s6'),0.78+(fbm(x,y,8,4)-0.5)*0.12,x,y);
    if (y===52||y===53) c=y===52?P.s3:P.s6; if (x===116||x===117) c=x===116?P.s3:P.s6; b.px(x,y,c); }
  for (x=40;x<192;x++){ b.px(x,99,P.s2); } for (y=6;y<99;y++) b.px(191,y,P.s2);
  // die Schlange, angedeutet: ein paar Rücken weiter vorn, klein
  for (k=0;k<4;k++){ var qx=146+k*10, qy=42-k*2; pp(b,[[qx,qy],[qx-2,qy+8],[qx+2,qy+8],[qx,qy]],1); b.ellipse(qx,qy-2,1.5,1.5,GR[1]); }
  pl(b,60,74,186,60,0);
  // der Junge, von hinten: Hinterkopf, Schultern, die Arme lang nach unten, an jeder Hand ein Kanister
  var cx=100, top=20;
  pp(b,[[cx-6,top+4],[cx-7,top],[cx-4,top-4],[cx+2,top-5],[cx+6,top-2],[cx+7,top+3],[cx+5,top+7]],2);                         // Hinterkopf
  hatch(b,[[cx-6,top-3],[cx+6,top-3],[cx+6,top+4],[cx-6,top+4]],2,0.8,1);                                                     // Haar
  pp(b,[[cx-3,top+8],[cx-12,top+11],[cx-15,top+15],[cx-16,top+33]],2); pp(b,[[cx+3,top+8],[cx+12,top+11],[cx+15,top+15],[cx+16,top+33]],2);   // Schultern, Arme
  pp(b,[[cx-11,top+13],[cx-10,top+38],[cx+10,top+38],[cx+11,top+13]],2); hatch(b,[[cx-10,top+15],[cx+10,top+15],[cx+10,top+38],[cx-10,top+38]],3,-0.7,0);   // Jacke
  pp(b,[[cx-5,top+38],[cx-6,top+54]],2); pp(b,[[cx+5,top+38],[cx+6,top+54]],2); pp(b,[[cx-9,top+55],[cx-3,top+55]],2); pp(b,[[cx+3,top+55],[cx+9,top+55]],2);   // Beine
  [[cx-25,top+33],[cx+12,top+33]].forEach(function(q){ pp(b,[[q[0],q[1]],[q[0]+13,q[1]],[q[0]+13,q[1]+18],[q[0],q[1]+18],[q[0],q[1]]],2); pp(b,[[q[0]+3,q[1]],[q[0]+5,q[1]-3],[q[0]+8,q[1]-3],[q[0]+10,q[1]]],1);
    hatch(b,[[q[0],q[1]],[q[0]+13,q[1]],[q[0]+13,q[1]+18],[q[0],q[1]+18]],2,1.2,0); });
  scrawl(b,'VUK',cx+13,top+38,GR[2]);                                                                                          // auf dem einen Kanister
  // darunter, klein: die Zeile
  scrawl(b,'Pivara, 19. 4. 93.',58,81,GR[3]); scrawl(b,'Mali. Pazi na njega.',58,90,GR[2]);
  edgeDark(b,1.4); };

// ================================================================ 4. „Der Aufbruch“ (Kapitel 3, ghost): Hotel Palma, Nacht auf den 14. Januar 1994
// Das Treppenhaus, links die Treppe, in der Loge das Radio (warmes Licht), rechts die Glastür, draußen zwei Scheinwerfer und Abgas:
// Vlados Lastwagen mit laufendem Motor. Das Mädchen steht unten an der Treppe, die Dose unter dem Arm, und sieht zur Tür.
M.mem.k3_aufbruch=function(b){ var w=b.w,h=b.h, x, y, i, FL=86;
  fill(b,0,0,w,FL,function(x,y){ return ra(R('k1 w0 w1 w2'),0.18+y/220+(fbm(x,y,14,5)-0.5)*0.16,x,y); });
  fill(b,0,FL,w,h-FL,function(x,y){ var c=(((x>>3)+(y>>2))&1)?P.w1:P.w0; return bayer(x,y)<0.2?P.k1:c; }); b.hl(0,w-1,FL,P.k1);
  // die Treppe links, nach oben ins Dunkel
  for (i=0;i<9;i++){ var sx=8+i*11, sy=FL-6-i*7; b.rect(sx,sy,w>0?120-i*11:0,7,i%2?P.w2:P.w1); b.hl(sx,sx+120-i*11-1,sy,P.w3); }
  for (i=0;i<9;i++){ var px=10+i*11, py=FL-14-i*7; b.vl(px,py,py+8,P.w3); } b.line(10,FL-14,98,FL-70,P.w3); b.line(10,FL-15,98,FL-71,P.w4);
  // die Loge: ein Fenster mit warmem Licht, auf dem Brett das Radio
  for (y=26;y<58;y++) for (x=128;x<170;x++) b.px(x,y,ra(R('y1 y2 y3 y4'),0.5-(y-26)/90+(fbm(x,y,6,2)-0.5)*0.2,x,y));
  b.rect(126,24,46,2,P.w3); b.rect(126,58,46,3,P.w3); b.vl(126,24,60,P.w2); b.vl(171,24,60,P.w2);
  b.rect(140,49,14,9,P.w1); b.rect(141,50,8,7,P.w0); b.px(151,52,P.y5); b.px(151,54,P.y4); b.hl(142,147,52,P.s3); b.vl(152,44,49,P.m2);   // das Radio
  // die Glastür rechts, draußen Nacht, zwei Scheinwerfer und Abgas
  var DX0=186, DX1=226, DY0=18;
  for (y=DY0;y<FL;y++) for (x=DX0;x<DX1;x++){ var g=ra(R('n0 n1 n2'),0.3+(fbm(x,y,8,7)-0.5)*0.3,x,y);
    [[198,60],[214,60]].forEach(function(q){ var d=Math.hypot(x-q[0],(y-q[1])*1.3); if (d<3) g=P.y5; else if (d<7 && bayer(x,y)<1-(d-3)/4) g=P.y4; else if (d<13 && bayer(x,y)<0.35*(1-(d-7)/6)) g=P.y3; });
    var sm=fbm(x+3,y*1.6,7,11); if (y<56 && y>30 && sm>0.62 && bayer(x,y)<(sm-0.62)*3) g=P.m2; b.px(x,y,g); }
  b.rect(DX0-3,DY0-3,DX1-DX0+6,3,P.w3); b.vl(DX0-3,DY0,FL,P.w3); b.vl(DX1+2,DY0,FL,P.w3); b.vl(DX0+19,DY0,FL,P.w2); b.hl(DX0,DX1-1,48,P.w2);
  // ein Lichtstreifen der Scheinwerfer auf dem Boden
  for (y=FL+1;y<h;y++) for (x=150;x<232;x++){ var k2=(x-150)/82-(y-FL)/40; if (k2>0.35 && k2<0.75 && bayer(x,y)<0.28) b.px(x,y,P.y2); }
  // das Mädchen unten an der Treppe, die Dose unter dem Arm, der Blick zur Tür
  var MX=158; if (!fig(b,MX,FL+10,S({nh:[3,-20],fh:[2,-21],ho:[1,0]}),'R','mala')) person(b,MX,FL+10,44,{dir:1,coat:[P.c1,P.c2,P.c0]});
  b.rect(MX+1,FL-12,6,5,P.m3); b.hl(MX+1,MX+6,FL-12,P.m4); b.px(MX+5,FL-10,P.m1);                                                   // die Dose
  M.light(b,M.lf.sum(M.lf.k(-0.08),M.lf.xband(120,232,0.16,-0.1)));
  edgeDark(b,2.2); };
})(M);

/* ===== rooms/art/stiegeb5.js — Kapitel 5 (Kanon 11/2026): Treppenhaus eines Altbaus in Bistrik, dritter Stock, vor Nadas Tür (320 px) =====
   Nach dem Treppenhaus von Haus 7 (stiege5.js) gebaut, aber älter: abgetretene Holzdielen, die Wände unten ochsenblutrot gestrichen,
   oben gelblich gekalkt, eine Stuckleiste. Links das hohe Bogenfenster mit Sprossen; dahinter, am Hang darüber, der gelbe Backstein der
   Brauerei und ihr Schornstein; darunter der Abgang nach unten. Links der Mitte Nadas Tür: zweiflügelig, Holz, Kassetten, ein Messing-
   schild DELIĆ, ein Klingelknopf, der nicht geht. In der Mitte eine Nische mit dem Zählerkasten und einer Bank. Rechts die Tür der
   Nachbarn, ganz rechts die Holztreppe hinauf mit gedrechseltem Geländer. An der Wand eine große gemalte 3. Eine Glühbirne.
   Zustände: S.chain (Nadas Tür steht einen Spalt offen, an der Kette), S.openN (Nadas Tür steht offen). */
(function(M){
'use strict';
var P=M.P, T=M.T, hash=M.hash, bayer=M.bayer, R=M.R;
var W=320, H=144, FL=112;
function ra(r,v,x,y){ return M.rampAt(r,v,x,y); }
var WIN={x0:18,x1:62,y0:20,y1:86}, DN={x0:86,x1:126,y0:42,y1:FL}, NI={x0:146,x1:186,y0:52,y1:FL}, DB={x0:202,x1:236,y0:44,y1:FL}, ST={x0:250};
var REG=new Uint8Array(W*H), RG={none:0,wall:1,floor:2,win:3,door:4,niche:5,stair:6,view:7};
function RW(b,id){ var o={w:W,h:H};
  o.px=function(x,y,c){ x|=0; y|=0; if (x<0||y<0||x>=W||y>=H||c===undefined||c===T) return; b.d[y*W+x]=c; REG[y*W+x]=id; };
  o.rect=function(x,y,w,h,c){ for (var j=y;j<y+h;j++) for (var i=x;i<x+w;i++) o.px(i,j,c); };
  o.hl=function(x0,x1,y,c){ if (x0>x1){ var t=x0; x0=x1; x1=t; } for (var i=x0;i<=x1;i++) o.px(i,y,c); };
  o.vl=function(x,y0,y1,c){ if (y0>y1){ var t=y0; y0=y1; y1=t; } for (var j=y0;j<=y1;j++) o.px(x,j,c); };
  ['line','poly','ellipse','fn'].forEach(function(k){ o[k]=function(){ return M.Buf.prototype[k].apply(o,arguments); }; });
  return o; }
function paintWall(b){ var w=RW(b,RG.wall), x, y;
  for (y=0;y<FL;y++) for (x=0;x<W;x++){ var c;
    if (y<5) c=y<2?P.e3:P.s4;                                               // Decke
    else if (y<9) c=(y===5||y===8)?P.s3:P.s5;                               // Stuckleiste
    else if (y<60) c=ra(R('e3 e4 s5 e4'),0.55+(hash(x>>2,y>>2)-0.5)*0.14,x,y);   // gelblich gekalkt
    else if (y===60) c=P.s5; else if (y===61) c=P.t1;                      // Kante des Sockels
    else c=ra(R('r0 t1 r1 t1'),0.5+(hash(x>>1,y>>1)-0.5)*0.2+(y>FL-4?-0.2:0),x,y);   // ochsenblutrot geölt, abgestoßen
    if (y>62 && hash(x*7,y*3)<0.01) c=P.t2; if (y>10 && y<58 && hash(x*3,y*11)<0.005) c=P.e2;
    w.px(x,y,c); }
  // die gemalte Drei (Schablone) über der Nische
  var sx=160, sy=20; for (var i=0;i<9;i++){ w.px(sx+i,sy,P.t1); w.px(sx+i,sy+1,P.t1); w.px(sx+i,sy+8,P.t1); w.px(sx+i,sy+16,P.t1); w.px(sx+i,sy+17,P.t1); }
  for (var k=0;k<16;k++){ w.px(sx+8,sy+1+k,P.t1); w.px(sx+7,sy+1+k,P.t1); } for (var k2=2;k2<9;k2++) w.px(sx+3+((k2/3)|0),sy+8,P.t1);
  w.rect(138,70,5,7,P.s5); w.hl(138,142,70,P.s6); w.vl(142,70,76,P.s3); w.px(140,72,P.t4); }        // Lichtschalter mit Lämpchen
function paintFloor(b){ var w=RW(b,RG.floor), x, y;
  for (y=FL;y<H;y++) for (x=0;x<W;x++){ var d=(y-FL)/(H-FL), bx=Math.floor((x-160)/(1+d*0.4)), c=(((bx+400)%22)===0)?P.w1:ra(R('w1 w2 w3 w2'),0.5+(hash(bx>>1,y>>1)-0.5)*0.3+d*0.1,x,y);
    if (y===FL) c=P.w0; if (y===FL+1) c=P.w4; if (Math.abs(x-106)<22 && y>FL+2 && y<FL+18 && bayer(x,y)<0.35) c=M.UP[c];   // vor der Tür abgetreten
    w.px(x,y,c); } }
function paintWindow(b,tod){ var v=RW(b,RG.view), w=RW(b,RG.win), x, y;
  for (y=WIN.y0;y<WIN.y1;y++) for (x=WIN.x0;x<WIN.x1;x++){ var top=WIN.y0+Math.round(10-Math.sqrt(Math.max(0,100-((x-40)*(x-40))/4.84))); if (y<top) continue; var c, u=(x-WIN.x0)/(WIN.x1-WIN.x0), q=(y-WIN.y0)/(WIN.y1-WIN.y0);
    if (tod==='night') c=ra(R('k1 n0 n1'),0.3+(1-q)*0.3,x,y); else c=ra(R('n4 b3 b4 b5 s6'),0.35+(1-q)*0.4,x,y);
    // der gelbe Backstein der Brauerei am Hang, der Schornstein
    if (q>0.42 && u>0.1){ var bu=x-WIN.x0, bv=y-WIN.y0; c=tod==='night'?P.k2:(((bv%3)===0||((bu+((bv/3|0)%2)*2)%5)===0)?P.t2:P.t3); if ((bu%9)>=3 && (bu%9)<=5 && bv>36 && bv<50) c=tod==='night'?(hash(bu,bv)<0.3?P.y3:P.k1):P.n2; }
    if (u>0.56 && u<0.66 && q>0.08 && q<=0.42){ c=tod==='night'?P.k1:(((y-WIN.y0)%3===0)?P.t1:P.t3); if (u<0.59) c=tod==='night'?P.k1:P.t2; }
    if (q>0.86) c=tod==='night'?P.k2:((x+y)%4===0?P.t1:P.t2);
    v.px(x,y,c); }
  // Rahmen, Sprossen, Bogen
  for (y=WIN.y0;y<WIN.y1+2;y++) for (x=WIN.x0-3;x<WIN.x1+3;x++){ var top2=WIN.y0+Math.round(10-Math.sqrt(Math.max(0,100-((x-40)*(x-40))/4.84))); var edge=(x<WIN.x0||x>=WIN.x1||y>=WIN.y1)||(y<top2&&y>=top2-3);
    if (edge && (y>=top2-3)) w.px(x,y,(x<WIN.x0-1||x>WIN.x1)?P.w1:P.w3); }
  var mx=(WIN.x0+WIN.x1)>>1; for (y=WIN.y0;y<WIN.y1;y++) w.px(mx,y,P.w2); for (x=WIN.x0;x<WIN.x1;x++){ w.px(x,52,P.w2); }
  for (x=WIN.x0-4;x<WIN.x1+4;x++){ w.px(x,WIN.y1+1,P.s5); w.px(x,WIN.y1+2,P.s3); } }
function door(b,D,dbl,open,chain,named){ var w=RW(b,RG.door), x, y, dw=D.x1-D.x0;
  for (y=D.y0-4;y<D.y1;y++){ w.px(D.x0-3,y,P.w1); w.px(D.x0-2,y,P.w3); w.px(D.x1+1,y,P.w3); w.px(D.x1+2,y,P.w1); } for (x=D.x0-3;x<=D.x1+2;x++){ w.px(x,D.y0-4,P.w3); w.px(x,D.y0-3,P.w1); }
  if (open || chain){ var gap=open?dw:6;
    for (y=D.y0;y<D.y1;y++) for (x=D.x0;x<D.x0+gap;x++){ var c=ra(R('e2 e3 e4'),0.45+(x-D.x0)/dw*0.3,x,y); if (y>D.y1-14) c=ra(R('w2 w3 w4'),0.5+hash(x,y)*0.2,x,y); w.px(x,y,c); }   // Nadas Flur, warmes Licht
    if (chain){ for (var k=0;k<5;k++) w.px(D.x0+1+k,D.y0+30+((k%2)?1:0),P.m4); } if (open) return; }
  for (y=D.y0;y<D.y1;y++) for (x=(chain?D.x0+6:D.x0);x<D.x1;x++){ var half=dbl?((x-D.x0)<(dw>>1)?0:1):0, lx=dbl?((x-D.x0)%(dw>>1)):(x-D.x0), pw=dbl?(dw>>1):dw, c2;
    var inP=(lx>3 && lx<pw-4) && ((y>D.y0+5 && y<D.y0+28)||(y>D.y0+34 && y<D.y1-6));
    c2=ra(R('w1 w2 w3'),0.5+(inP?0.15:-0.05)+(hash(x>>1,y)-0.5)*0.1,x,y); if (inP && (lx===4||y===D.y0+6||y===D.y0+35)) c2=P.w1; if (inP && (lx===pw-5||y===D.y0+27||y===D.y1-7)) c2=P.w4;
    if (dbl && lx===0) c2=P.w0; w.px(x,y,c2); }
  // Klinke, Schlüsselloch, Messingschild
  w.rect(D.x0+(dbl?(dw>>1)-5:dw-7),D.y0+32,4,2,P.y3); w.px(D.x0+(dbl?(dw>>1)-5:dw-7),D.y0+32,P.y4); w.px(D.x0+(dbl?(dw>>1)-4:dw-6),D.y0+36,P.k1);
  if (dbl){ w.rect(D.x0+6,D.y0+13,25,7,P.y3); w.hl(D.x0+6,D.x0+30,D.y0+13,P.y4); w.hl(D.x0+6,D.x0+30,D.y0+19,P.y1); if (named) M.microText(w,'DELIĆ',D.x0+9,D.y0+15,P.k1); else { w.hl(D.x0+10,D.x0+26,D.y0+16,P.y2); } } }
function paintDoors(b,S){ door(b,DN,true,!!S.openN,!!S.chain,!!S.named); door(b,DB,false,false,false);
  var w=RW(b,RG.door); w.rect(DN.x1+5,DN.y0+28,3,4,P.s5); w.px(DN.x1+6,DN.y0+29,P.k1);                                   // Klingel
  w.rect(DN.x0-4,FL-3,DN.x1-DN.x0+8,3,P.e1); w.hl(DN.x0-4,DN.x1+3,FL-3,P.e2);                                         // Fußabtreter
  w.rect(DB.x0-4,FL-3,DB.x1-DB.x0+8,3,P.m1); w.hl(DB.x0-4,DB.x1+3,FL-3,P.m2);
  w.px(DB.x1-3,DB.y0+18,P.g3); w.px(DB.x1-4,DB.y0+17,P.g4); }
function paintNiche(b){ var w=RW(b,RG.niche), x, y;
  for (y=NI.y0;y<NI.y1;y++) for (x=NI.x0;x<NI.x1;x++) w.px(x,y,ra(R('e2 e3 e3'),0.4+(y-NI.y0)/120,x,y));
  for (x=NI.x0-2;x<NI.x1+2;x++){ w.px(x,NI.y0-2,P.s5); w.px(x,NI.y0-1,P.e2); } for (y=NI.y0;y<FL;y++){ w.px(NI.x0-1,y,P.e2); w.px(NI.x1,y,P.s4); }
  w.rect(NI.x0+6,NI.y0+4,14,18,P.m2); w.hl(NI.x0+6,NI.x0+19,NI.y0+4,P.m4); w.vl(NI.x0+19,NI.y0+4,NI.y0+21,P.m1); w.rect(NI.x0+9,NI.y0+8,8,4,P.s6); w.px(NI.x0+12,NI.y0+15,P.k1);   // Zählerkasten
  w.rect(NI.x0+4,FL-14,NI.x1-NI.x0-8,3,P.w3); w.hl(NI.x0+4,NI.x1-5,FL-14,P.w4); w.vl(NI.x0+6,FL-11,FL-1,P.w1); w.vl(NI.x1-7,FL-11,FL-1,P.w1); }                         // eine Bank
function paintStairs(b){ var w=RW(b,RG.stair), x, y;
  for (x=ST.x0;x<W;x++){ var k=Math.floor((x-ST.x0)/6), top=FL-(k+1)*7, edge=(x-ST.x0)%6===0;
    for (y=Math.max(0,top);y<FL;y++){ var c, dy=y-top; if (dy<2) c=dy===0?P.w4:P.w3; else c=ra(R('w1 w2 w2'),0.5+(hash(x,y)-0.5)*0.2-(edge?0.25:0),x,y); w.px(x,y,c); } }
  for (x=ST.x0-6;x<W;x++){ var yy=Math.round(FL-30-(x-ST.x0)*7/6); if (yy<0) continue; w.px(x,yy,P.w1); w.px(x,yy+1,P.w3); w.px(x,yy+2,P.w1); if ((x-ST.x0)%8===0) for (var q=yy+3;q<yy+30&&q<FL;q++) w.px(x,q,(q%4===0)?P.w3:P.w2); } }
var LAST=null;
function paint(S,GS,tod){ var b=new M.Buf(W,H,P.k0); REG.fill(0); if (tod!=='night') tod='day';
  paintWall(b); paintFloor(b); paintWindow(b,tod); paintDoors(b,S); paintNiche(b); paintStairs(b);
  M.light(b,function(x,y){ var r=REG[y*W+x]; if (r===RG.view) return 0; var dx=(x-40)/170, d=Math.sqrt(dx*dx)*0.35, lb=Math.max(0,1-Math.hypot(x-160,y-30)/170)*0.25, door=(S.openN||S.chain)&&Math.abs(x-106)<40&&y>DN.y0?0.15:0; return (tod==='night'?-0.35+lb*1.4:0.08-d+lb+door)-(y>FL?((y-FL)/40)*0.1:0); });
  b.vl(160,0,8,P.k2); b.rect(158,9,5,4,tod==='night'?P.y5:P.s6); b.px(160,13,P.y4);
  LAST=M.finishTOD(b,tod,{ sky:function(x,y){ return REG[y*W+x]===RG.view; } }); return LAST; }
function dynamic(fb,v,S,GS){ if (S.blink){ var on=Math.floor(v.t*2)%2; if (on) fb.px(140,72,P.y4); } }
M.defineArt('stiegeb5',{
  width:W, paint:paint, dynamic:dynamic,
  walk:function(x,y,S,GS){ return y>=116 && y<=138 && x>=6 && x<=300; }, walkG:function(){ return false; },
  spots:{ doorN:[DN.x0-3,DN.y0-4,DN.x1-DN.x0+6,DN.y1-DN.y0+4], plate:[DN.x0+5,DN.y0+12,27,9], bell:[DN.x1+3,DN.y0+26,7,8], doorB:[DB.x0-3,DB.y0-3,DB.x1-DB.x0+6,DB.y1-DB.y0+3],
    niche:[NI.x0-2,NI.y0-2,NI.x1-NI.x0+4,NI.y1-NI.y0+2], window:[WIN.x0-3,WIN.y0,WIN.x1-WIN.x0+6,WIN.y1-WIN.y0+3], up:[ST.x0+18,26,W-ST.x0-18,FL-26], down:[0,FL,14,32], three:[158,18,14,22], light:[136,68,9,11], mat:[DN.x0-5,FL-4,DN.x1-DN.x0+10,6] },
  stands:{ doorN:[106,121,'B'], plate:[106,121,'B'], bell:[130,121,'B'], doorB:[219,121,'B'], niche:[166,121,'B'], window:[40,122,'B'], up:[262,118,'R'], down:[10,128,'L'], three:[164,121,'B'], light:[140,121,'B'], mat:[106,123,'B'] },
  actorPos:{ kolar:[150,121,'L'], mala:[180,120,'L'], malaStairs:[268,112,'L'], nada:[100,119,'R'] }, start:[30,126,'R'], entries:{ map:[30,126,'R'], stanb5:[106,122,'F'] }
});
})(M);

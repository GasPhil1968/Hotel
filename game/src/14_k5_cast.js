/* ===== 14_k5_cast.js — Besetzung Kapitel 5: Hamdija Selimović, Abfüller der Brauerei, 1993 der Mann am Hahn (Geist).
   Kopfform und Proportionen eines Mannes um die fünfzig aus Kapitel 2 (Šehić), eigene Farben: dunkles, grau meliertes Haar,
   dunkler Schnurrbart, blaues Arbeitshemd mit nassen, dunkleren Ärmeln, braune Gummischürze, Gummistiefel.
   Geister sind in natürlichen Farben gemalt; das Spiel färbt sie über M.ghostLut ein. Alle anderen Figuren kommen aus Kapitel 2 bis 4.
   Kanon 11/2026: Senada Hodžić (Geist, 'senadaH'), etwa dreißig, eine der drei Namenlosen der Liste: Strickmütze, verwaschener grüner
   Mantel, sie schiebt einen leeren Kinderwagen voller Kanister zwei Schritte vor und zurück. Körper und Wiegen nach Selma aus Kapitel 2. ===== */
(function(M){
'use strict';
var P=M.P;
function L(o){ var l={k:P.k1,e:P.k0,w:P.s6}; for (var k in o) l[k]=o[k]; return l; }
var base=M.CHARS && M.CHARS.sehic;
M.defineChar('hamdija',{
  legend:L({h:P.s1,H:P.s0,j:P.s2,g:P.s0,b:P.s0,S:P.p4,s:P.p3,t:P.p2,m:P.p1}),
  heads:base?base.heads:{}, neck:base?base.neck:undefined,
  torso:{w:12,len:13,col:[P.n2,P.n3,P.n1],buttons:P.n1,side:8},
  cols:{trou:[P.m1,P.m2,P.m0],trouF:[P.m0,P.m1,P.k1],sleeve:[P.n1,P.n2,P.n0],sleeveF:[P.n0,P.n1,P.k1],hand:[P.p4,P.p3],handF:[P.p3,P.p2],shoe:P.k1},
  // die Gummischürze bis über die Knie, mit Halsband; in der Seitenansicht ein Streifen vor dem Bauch
  post:function(b,p,X,Y,hx,hy){ var t=Y+hy-12, x;
    if (p.v==='F'){ for (var y=t;y<=Y+hy+7;y++) for (x=X+hx-4;x<=X+hx+4;x++) b.px(x,y,(x===X+hx-4)?P.e2:((y-t)%5===4?P.e0:P.e1)); b.px(X+hx-3,t-2,P.e1); b.px(X+hx+3,t-2,P.e1); b.px(X+hx-2,t-3,P.e1); b.px(X+hx+2,t-3,P.e1); }
    else if (p.v==='S'){ for (var y2=t+1;y2<=Y+hy+7;y2++){ b.px(X+hx+3,y2,P.e1); b.px(X+hx+4,y2,P.e2); } b.px(X+hx+2,t,P.e1); }
    else if (p.v==='B'){ b.hl(X+hx-4,X+hx+4,Y+hy-6,P.e0); } }
});
if (M.PORTRAIT_GHOSTS) M.PORTRAIT_GHOSTS.hamdija=true;
if (M.CAST_COLORS.hamdija===undefined) M.CAST_COLORS.hamdija=P.v4;
// Fra Ivo, Franziskaner von Sveti Ante (Bistrik), hält Zorans Begräbnis am Montag: braune Kutte bis zum Boden, darüber das weiße
// Chorhemd bis über die Hüfte, eine violette Stola. Kopf wie Šehić, kurzes dunkelgraues Haar.
M.defineChar('fra',{
  legend:L({h:P.m2,H:P.m1,j:P.m3,g:P.m1,b:P.m2,S:P.p4,s:P.p3,t:P.p2,m:P.p1}),
  heads:base?base.heads:{}, neck:base?base.neck:undefined,
  torso:{w:12,len:13,col:[P.s5,P.s6,P.s4],buttons:P.s4,side:8},
  cols:{trou:[P.e1,P.e2,P.e0],trouF:[P.e0,P.e1,P.k1],sleeve:[P.s5,P.s6,P.s4],sleeveF:[P.s4,P.s5,P.s3],hand:[P.p4,P.p3],handF:[P.p3,P.p2],shoe:P.k1},
  // unten die braune Kutte bis knapp über die Füße (über den Beinen, nach unten weiter), darüber die violette Stola
  post:function(b,p,X,Y,hx,hy){ var t=Y+hy-12, y, x, y0=Y+hy+1, y1=Y-2, n=Math.max(1,y1-y0);
    if (p.v==='F'||p.v==='B'){ for (y=y0;y<=y1;y++){ var hw=4+Math.round((y-y0)/n*2); for (x=X+hx-hw;x<=X+hx+hw;x++) b.px(x,y,(x===X+hx-hw)?P.e2:((x===X+hx+hw)?P.e0:((x+y)%5===0?P.e0:P.e1))); }
      if (p.v==='F'){ for (y=t;y<=Y+hy+8;y++){ b.px(X+hx-2,y,P.v2); b.px(X+hx+2,y,P.v2); } b.px(X+hx-2,Y+hy+9,P.v3); b.px(X+hx+2,Y+hy+9,P.v3); }
      else b.hl(X+hx-3,X+hx+3,t,P.v2); }
    else if (p.v==='S'){ for (y=y0;y<=y1;y++){ var sw=3+Math.round((y-y0)/n); for (x=X+hx-sw;x<=X+hx+sw;x++) b.px(x,y,(x===X+hx+sw)?P.e0:P.e1); }
      for (y=t+1;y<=Y+hy+8;y++) b.px(X+hx+3,y,P.v2); } }
});
if (M.CAST_COLORS.fra===undefined) M.CAST_COLORS.fra=P.e5;
// Senada Hodžić: der Kinderwagen gehört zur Figur (sie lässt ihn nie los). Seitenansicht: Griff in Höhe der Hände, Korb mit zwei Kanistern,
// zwei Räder; von vorn steht er neben ihr. In natürlichen Farben, die Geisterfärbung macht den Rest.
var sel=M.CHARS && M.CHARS.selma;
function pram(b,X,Y,x0){ var x, y, bx=X+x0, c0=bx+3, c1=bx+17;
  for (var k=0;k<=6;k++) b.px(bx+Math.round(k*0.5),Y-27+k,P.m2);                           // Griffstange schräg nach unten
  b.hl(bx-1,bx+1,Y-27,P.k2);                                                               // Griff
  for (y=Y-20;y<=Y-10;y++) for (x=c0;x<=c1;x++){ var e=(y===Y-20||y===Y-10||x===c0||x===c1); b.px(x,y,e?P.m1:((y-Y+20)%4===1?P.m2:P.m3)); }
  for (y=Y-26;y<Y-20;y++){ var w=Math.round((y-Y+26)*1.4); for (x=0;x<=w;x++) b.px(c1-x,y,x===w?P.m1:P.e1); }   // Verdeck hinten
  b.rect(c0+3,Y-24,4,4,P.b2); b.hl(c0+3,c0+6,Y-24,P.b3); b.px(c0+5,Y-25,P.r2);           // ein blauer Kanister
  b.rect(c0+8,Y-23,4,3,P.s3); b.hl(c0+8,c0+11,Y-23,P.s4);                                 // ein heller Kanister
  [c0+2,c1-2].forEach(function(wx){ for (var a=0;a<12;a++){ var t=a/12*Math.PI*2; b.px(Math.round(wx+Math.cos(t)*2.5),Math.round(Y-3+Math.sin(t)*2.5),P.k2); } b.px(wx,Y-3,P.m3); b.vl(wx,Y-9,Y-6,P.m1); }); }
M.defineChar('senadaH',{
  legend:L({c:P.e1,C:P.e2,H:P.h1,h:P.h2,S:P.p4,s:P.p3,t:P.p2,m:P.d3}),
  heads:sel?sel.heads:(base?base.heads:{}), neck:sel?sel.neck:undefined,
  torso:{w:12,len:12,col:[P.g1,P.g2,P.g0],open:P.g1,collar:[P.s3,P.s4],side:8},
  coat:{c:[P.g1,P.g2,P.g0],hem:7,w:6},
  bones:[10,10,7,7], hipY:22, shoulder:5, armR:[1.5,1.2],
  cols:{trou:[P.m1,P.m2,P.m0],trouF:[P.m0,P.m1,P.k1],sleeve:[P.g1,P.g2,P.g0],sleeveF:[P.g0,P.g1,P.k1],hand:[P.p4,P.p3],handF:[P.p3,P.p2],shoe:P.w1},
  anims:sel?sel.anims:{},
  post:function(b,p,X,Y,hx,hy){ if (p.v==='S') pram(b,X,Y,9); else if (p.v==='F') pram(b,X,Y,7); }
});
if (M.PORTRAIT_GHOSTS) M.PORTRAIT_GHOSTS.senadaH=true;
if (M.CAST_COLORS.senadaH===undefined) M.CAST_COLORS.senadaH=P.v5;
})(M);

/* ===== 89_kinoszenen5.js — Kapitel 5: der 19. April 1993 als gespielte Filmszenen (statt Textbild)
   Kanon 11/2026 (design/K5_ENTHUELLUNG.md). Zwei Folgen im Ablauf der Zwischenfilme (89_kino.js):
   - k5_vorn  Malas Nachhall an der Brauerei (kalt getönt): die Schlange am Hahn, Lana vorn mit zwei Flaschen DELIĆ, Zoran nimmt sie
              ihr ab und schickt sie nach hinten zu seinem Sohn, sie stellt sich neben den Jungen mit den zwei blauen Kanistern, der
              Einschlag vorn (Blitz, Staub, keine Verletzten im Bild), Lanas Hand über den Augen des Jungen.
   - k5_tor   Markos Erinnerung in Vratnik (Sepia): Lana trägt ihm einen Kanister nach, klopft an Ružas Tor (zweimal kurz, einmal
              lang), „Hvala, mala.“, das Versprechen der ersten Drei.
   Neue Figuren nur für diese Filme: zoran93 (Markos Vater, blaue Jacke, graue Schläfen) und marko93 (Marko mit vierzehn, zu warme
   Jacke). Keine Waffen, keine Verletzten, keine religiösen oder nationalen Zeichen. Ohne Filme (Einstellung aus, Testläufe) zeigt
   das Spiel weiter die Erinnerungsbilder aus 97_k5_mem.js. ===== */
(function(M){
'use strict';
var P=M.P, bayer=M.bayer, KH=M.KH, Y0=28, SH=144;
function cl(v,a,b){ return v<a?a:(v>b?b:v); }
function ease(k){ k=cl(k,0,1); return k*k*(3-2*k); }
// Hintergrund tönen, Figuren in ihren Farben lassen (die Figurenmaske des Szenenbilds)
function tintBg(fb,t){ var AM=M.kinoActorMask?M.kinoActorMask():null; M.tintApply(fb,t,0,Y0,320,SH,AM?function(x,y){ return !AM[(y-Y0)*320+x]; }:null); }
// Nahaufnahme: Ausschnitt um (cx, cy) des Szenenbilds, z-fach vergrößert (ohne Glättung)
var ZB=null;
function zoom(fb,cx,cy,z){ if (!(z>1.001)) return; if (!ZB) ZB=new Uint8Array(320*SH); var x, y;
  for (y=0;y<SH;y++) for (x=0;x<320;x++) ZB[y*320+x]=fb.d[(y+Y0)*320+x];
  var w=320/z, h=SH/z, x0=cl(cx-w/2,0,320-w), y0=cl(cy-h/2,0,SH-h);
  for (y=0;y<SH;y++){ var sy=Math.min(SH-1,Math.floor(y0+y/z)); for (x=0;x<320;x++) fb.d[(y+Y0)*320+x]=ZB[sy*320+Math.min(319,Math.floor(x0+x/z))]; } }
function shotDraw(tint,cx,cy,z){ return function(fb,u){ tintBg(fb,tint); var zz=typeof z==='function'?z(u):(z||1), xx=typeof cx==='function'?cx(u):cx; zoom(fb,xx,cy,zz); }; }

// ---------------------------------------------------------------- Figuren
(function(){ var mk=M.CHARS.marko; if (!mk) return;
  var grey=Object.assign({},mk.legend,{H:P.m2,h:P.m3,j:P.m4,b:P.q3,S:P.q4,s:P.q3,t:P.q2}), boy=Object.assign({},mk.legend,{b:P.q4,m:P.q2,S:P.q4,s:P.q3,t:P.q2});   // Zoran: graue Haare, rasiert; der Junge ohne Bartschatten
  M.defineChar('zoran93',{ legend:grey, heads:mk.heads, neck:mk.neck, headAuto:mk.headAuto,
    torso:{w:12,len:13,col:[P.b1,P.b2,P.b0],collar:[P.s4,P.s3],buttons:P.b0,side:8},
    cols:{trou:[P.m1,P.m2,P.m0],trouF:[P.m0,P.m1,P.k1],sleeve:[P.b1,P.b2,P.b0],sleeveF:[P.b0,P.b1,P.k1],hand:mk.cols.hand,handF:mk.cols.handF,shoe:P.w1} });
  M.defineChar('marko93',{ legend:boy, heads:mk.heads, neck:mk.neck, headAuto:mk.headAuto,
    torso:{w:11,len:11,col:[P.w2,P.w3,P.w1],collar:[P.w4,P.w3],side:7}, bones:[9,9,7,6], hipY:20, shoulder:5,
    cols:{trou:[P.c1,P.c2,P.c0],trouF:[P.c0,P.c1,P.k1],sleeve:[P.w2,P.w3,P.w1],sleeveF:[P.w1,P.w2,P.w0],hand:mk.cols.hand,handF:mk.cols.handF,shoe:P.w1} });
})();

// ---------------------------------------------------------------- Dinge in der Hand und am Boden (Szenenpuffer)
// Dinge zeichnen und wie Figuren markieren (die Tönung lässt sie in ihren Farben)
var MK=null;
function put(b,x,y,c){ if (x<0||x>=320||y<0||y>=SH) return; b.px(x,y,c); if (MK) MK[y*320+x]=1; }
function box(b,x,y,w,h,c){ for (var j=0;j<h;j++) for (var i=0;i<w;i++) put(b,x+i,y+j,c); }
function bottle(b,x,y){ x=Math.round(x); y=Math.round(y); box(b,x,y-1,1,2,P.x4); box(b,x-1,y+1,3,8,P.x3); box(b,x-1,y+2,1,6,P.x5); box(b,x-1,y+4,3,3,P.r3); put(b,x,y+5,P.s6); }
function canister(b,x,y,hang){ x=Math.round(x); y=Math.round(y); var t=hang?y:y-8;
  if (hang){ put(b,x,t,P.m2); t+=1; }
  box(b,x-3,t,7,8,P.b1); box(b,x-3,t,7,1,P.b2); box(b,x+2,t+1,1,7,P.b0); box(b,x-2,t+3,4,1,P.r3); put(b,x-1,t-1,P.m2); put(b,x,t-1,P.m2); }
// Hand einer Seitenpose: pose.nh relativ zu den Füßen, gespiegelt nach Blickrichtung
function handAt(a,which){ var d=a.f==='L'?-1:1, h=(a.pose&&a.pose[which||'nh'])||[1,-21]; return [a.x+d*h[0],a.y+h[1]]; }
function S(o){ return M.poseS(o||{}); }

// Staub und Blitz des Einschlags (k: 0 … 1 seit dem Einschlag), Mitte cx
function dust(b,cx,k,t){ if (k<=0) return; var al=k<0.6?1:cl(1-(k-0.6)/0.6,0.3,1);
  for (var i=0;i<9;i++){ var a=i*0.7, rise=ease(k*1.3)*(18+i*7), px=cx+Math.sin(a*2.1)*(6+ease(k*1.5)*26), py=124-rise, R=5+ease(k*1.8)*(12+(i%3)*4);
    for (var y=Math.max(0,Math.floor(py-R));y<Math.min(SH,py+R);y++) for (var x=Math.max(0,Math.floor(px-R*1.3));x<Math.min(320,px+R*1.3);x++){
      var dx=(x-px)/(R*1.3), dy=(y-py)/R, dd=dx*dx+dy*dy; if (dd>=1) continue;
      if (bayer(x+Math.floor(t*7)+i*3,y+Math.floor(t*4))<al*(1-dd*0.6)) b.px(x,y,dd<0.3?P.s3:(dd<0.65?P.s2:P.s1)); } } }

// ---------------------------------------------------------------- Folge 1: „19. April, vorn“ (Malas Nachhall)
var V={};                                   // Lage der Hände und Dinge im laufenden Bild (actors → extra)
var QUEUE=[['komsija',120,'R'],['susjeda',104,'R'],['babica',90,'R'],['fikret',76,'R']];
function queue(u,H,skip){ return QUEUE.map(function(q,i){ return skip?null:H.stand(q[0],q[1],121,q[2],u+i*0.7,'waitS'); }); }
function boyStand(u,H,f){ return H.stand('marko93',54,122,f||'R',u,null,{pose:S({nh:[2,-16],fh:[-1,-16]})}); }
function hamdija(u,H){ return H.stand('hamdija',214,119,'L',u,'waitS'); }
function vornExtra(b,cam,t,c){ var L=V.lana, Z=V.zoran, B=V.boy; MK=M.kinoActorMask?M.kinoActorMask():null;
  if (B){ canister(b,B.x+8,B.y,false); canister(b,B.x-7,B.y,false); }
  if (V.bottles==='lana' && L){ var h=handAt(L); bottle(b,h[0],h[1]-6); bottle(b,h[0]+(L.f==='L'?-3:3),h[1]-6); }
  if (V.bottles==='zoran' && Z){ var g=handAt(Z); bottle(b,g[0],g[1]-6); bottle(b,g[0]+(Z.f==='L'?-3:3),g[1]-6); }
  MK=null;
  if (V.flash>0){ var k=V.flash; for (var i=0;i<320*SH;i++){ if (bayer(i%320,(i/320)|0)<k) b.d[i]=P.s6; } }
  if (V.dust>0) dust(b,186,V.dust,t); }

M.defineKino('k5_vorn',{music:'silence',noSkipHint:false,shots:[
  // 1. Die Schlange am Hahn, früher Morgen; Zoran geht vom Jungen hinten nach vorn
  {dur:8, room:'pivara', ph:'k5_d2', st:{flow:true}, cam:0, fade:[1.6,0.4],
   actors:function(u,H){ var L=H.stand('mala',176,121,'R',u,null,{pose:S({nh:[5,-19],fh:[4,-19]})}), Z=H.walk('zoran93',62,160,121,15,u,1.2,{fEnd:'R'}), B=boyStand(u,H);
     V={lana:L,zoran:Z,boy:B,bottles:'lana'}; return queue(u,H).concat([H.stand('senadaH',138,121,'R',u),L,Z,B,hamdija(u,H)]); },
   extra:vornExtra, draw:shotDraw(M.TINT.ghost,165,96,function(u){ return 1+ease((u-3.6)/3.2)*0.7; }),
   lines:[['19. April 1993. Der erste warme Tag.',1.4,4.6],['Lana steht vorn, seit es hell ist.',4.9,7.8]]},
  // 2. Er nimmt ihr die Flaschen ab
  {dur:7, room:'pivara', ph:'k5_d2', st:{flow:true}, cam:0, fade:[0.3,0.3],
   actors:function(u,H){ var swap=u>2.2, L=H.stand('mala',176,121,'L',u,null,{pose:swap?S({}):S({nh:[6,-20],fh:[5,-20]})}),
       Z=H.stand('zoran93',162,121,'R',u,u<1.6?null:(u<2.6?null:'talkS'),{pose:u<1.4?S({}):(u<2.6?S({nh:[9,-21],fh:[7,-21]}):S({nh:[5,-20],fh:[4,-20]}))}), B=boyStand(u,H);
     if (u>=1.4 && u<2.6) Z.pose=S({nh:[9,-21],fh:[7,-21]}); else if (u>=2.6) Z.pose=Object.assign({},Z.pose||S({}),{nh:[5,-20],fh:[4,-20]});
     V={lana:L,zoran:Z,boy:B,bottles:swap?'zoran':'lana'}; return queue(u,H).concat([H.stand('senadaH',138,121,'R',u),L,Z,B,hamdija(u,H)]); },
   extra:vornExtra, draw:shotDraw(M.TINT.ghost,170,94,2.2),
   lines:[['„Idi nazad. Tamo je moj mali. Pazi na njega.“',2.8,6.8,174,M.P.x5],['Geh nach hinten. Da steht mein Kleiner. Pass auf ihn auf.',2.8,6.8,186]]},
  // 3. „Nije moj.“ – „Sad jeste.“
  {dur:6, room:'pivara', ph:'k5_d2', st:{flow:true}, cam:0, fade:[0.3,0.3],
   actors:function(u,H){ var L=H.stand('mala',176,121,'L',u,u<2.8?'talkS':null), Z=H.stand('zoran93',162,121,'R',u,u>2.8?'talkS':null,{pose:S({nh:[5,-20],fh:[4,-20]})}), B=boyStand(u,H);
     if (u>2.8) Z.pose=Object.assign({},Z.pose,{nh:[5,-20],fh:[4,-20]});
     V={lana:L,zoran:Z,boy:B,bottles:'zoran'}; return queue(u,H).concat([H.stand('senadaH',138,121,'R',u),L,Z,B,hamdija(u,H)]); },
   extra:vornExtra, draw:shotDraw(M.TINT.ghost,170,94,2.4),
   lines:[['„Nije moj.“ – Er ist nicht meiner.',0.4,2.9,181],['„Sad jeste.“ – Jetzt schon.',3.1,5.7,181]]},
  // 4. Lana geht nach hinten zum Jungen, Zoran tritt an ihren Platz
  {dur:9, room:'pivara', ph:'k5_d2', st:{flow:true}, cam:0, fade:[0.3,0.3],
   actors:function(u,H){ var L=H.walk('mala',172,66,121,22,u,0.4,{fEnd:'L'}), Z=H.walk('zoran93',162,178,121,8,u,1.6,{fEnd:'R',endPose:S({nh:[5,-20],fh:[4,-20]})}), B=boyStand(u,H,u>6.4?'L':'R');
     if (Z.pose && !Z.pose.nh) Z.pose.nh=[5,-20];
     V={lana:L,zoran:Z,boy:B,bottles:'zoran'}; return queue(u,H).concat([H.stand('senadaH',138,121,'R',u),L,Z,B,hamdija(u,H)]); },
   extra:vornExtra, draw:shotDraw(M.TINT.ghost,function(u){ return 172-ease((u-0.4)/5.2)*96; },98,1.6),
   lines:[['Sie geht nach hinten. Zu einem Jungen mit zwei blauen Kanistern.',1.2,5.4],['Er steht jetzt vorn. Mit ihren Flaschen.',5.8,8.6]]},
  // 5. Der Einschlag vorn: Blitz, Stille, Staub. Keine Verletzten im Bild.
  {dur:6, room:'pivara', ph:'k5_d2', st:{flow:true}, cam:0, fade:[0,0.6], sfx:[[1.3,'thud'],[2.6,'heart']],
   actors:function(u,H){ var hit=u>1.3, L=H.stand('mala',66,121,'R',u,null,{pose:S({})}), B=boyStand(u,H,'R'), Z=hit?null:H.stand('zoran93',178,121,'R',u,null,{pose:S({nh:[5,-20],fh:[4,-20]})});
     V={lana:L,zoran:Z,boy:B,bottles:hit?null:'zoran',flash:hit?cl(1-(u-1.3)/0.5,0,1):0,dust:hit?cl((u-1.3)/3.2,0,1):0};
     return queue(u,H,hit).concat([hit?null:H.stand('senadaH',138,121,'R',u),L,Z,B,hit?null:hamdija(u,H)]); },
   extra:vornExtra, draw:shotDraw(M.TINT.ghost,160,90,1), lines:[]},
  // 6. „Nemoj gledati, mali.“ – Lanas Hand über seinen Augen
  {dur:8, room:'pivara', ph:'k5_d2', st:{flow:true}, cam:0, fade:[0,1.4], dim:function(u){ return 2; },
   actors:function(u,H){ var k=ease(u/1.2), L=H.stand('mala',Math.round(66-k*0)+0,121,'L',u,null,{pose:S({nh:[cl(4+k*9,4,13),-21-k*12],fh:[2,-20]})}), B=boyStand(u,H,'R');
     B.x=54; V={lana:L,boy:B,bottles:null,flash:0,dust:cl(0.9+u*0.02,0,1)};
     return [L,B]; },
   extra:vornExtra, draw:shotDraw(M.TINT.ghost,60,96,function(u){ return 1.6+ease(u/1.6)*1.0; }),
   lines:[['„Nemoj gledati, mali.“',1.4,4.4,174,M.P.x5],['Schau nicht hin, Kleiner.',1.4,4.4,186],['Sie wusste, wer da vorn lag.',4.8,7.6]]}
]});

// ---------------------------------------------------------------- Folge 2: „Ružas Tor, 19. April 1993“ (Markos Erinnerung)
var W2={};
function laneY(x){ return Math.round(125.8-x*0.03); }
function torExtra(b,cam,t,c){ var L=W2.lana, B=W2.boy; MK=M.kinoActorMask?M.kinoActorMask():null;
  if (B){ var hb=handAt(B), fb2=handAt(B,'fh'); if (W2.boyCarry){ canister(b,hb[0]-cam,hb[1],true); canister(b,fb2[0]-cam-2,fb2[1],true); } else { canister(b,B.x-cam+8,B.y,false); canister(b,B.x-cam-8,B.y,false); } }
  if (L && W2.lanaCarry){ var hl=handAt(L); canister(b,hl[0]-cam,hl[1],true); } }
function walkY(H,ch,x0,x1,v,u,u0,o){ var a=H.walk(ch,x0,x1,0,v,u,u0,o); a.y=laneY(a.x); return a; }

M.defineKino('k5_tor',{music:'k2_sjecanje',shots:[
  // 1. Die Gasse hinauf: sie trägt einen Kanister, er zwei
  {dur:8, room:'vratnik5', ph:'k5_sat', cam:function(u){ return KH.lerp(0,130,ease(u/8)); }, fade:[1.4,0.4],
   actors:function(u,H){ var L=walkY(H,'mala',70,226,22,u,0.2,{fEnd:'R'}), B=walkY(H,'marko93',40,206,22,u,0.6,{fEnd:'R'});
     L.pose=Object.assign({},L.pose,{nh:[2,-17]}); B.pose=Object.assign({},B.pose,{nh:[2,-15],fh:[-1,-15]});
     W2={lana:L,boy:B,lanaCarry:true,boyCarry:true}; return [B,L]; },
   extra:torExtra, draw:shotDraw(M.TINT.memory,160,90,1),
   lines:[['Vratnik, am selben Nachmittag.',1.2,4.4],['Sie trägt ihm einen Kanister den Berg hinauf.',4.7,7.8]]},
  // 2. Er kann nicht klopfen. Sie klopft für ihn.
  {dur:7, room:'vratnik5', ph:'k5_sat', cam:130, fade:[0.3,0.3], sfx:[[2.4,'knock'],[2.7,'knock'],[3.4,'knock']],
   actors:function(u,H){ var L=H.stand('mala',250,laneY(250)-3,u<1.8?'L':'B',u,u>=1.8&&u<4.2?'knock':null), B=H.stand('marko93',230,laneY(230),'R',u,null,{pose:S({nh:[2,-15],fh:[-1,-15]})});
     W2={lana:L,boy:B,lanaCarry:false,boyCarry:false}; return [B,L]; },
   extra:torExtra, draw:shotDraw(M.TINT.memory,112,92,1.8),
   lines:[['Zweimal kurz, einmal lang.',4.4,6.8]]},
  // 3. „Hvala, mala.“ – das Versprechen
  {dur:9, room:'vratnik5', ph:'k5_sat', cam:130, fade:[0.3,1.6],
   actors:function(u,H){ var L=H.stand('mala',246,laneY(246)-2,'L',u,u>3.4&&u<7.4?'talkS':null), B=H.stand('marko93',230,laneY(230),'R',u,u>0.6&&u<2.6?'talkS':null,{pose:S({})});
     W2={lana:L,boy:B,lanaCarry:false,boyCarry:false}; return [B,L]; },
   extra:torExtra, draw:shotDraw(M.TINT.memory,108,92,2.2),
   lines:[['„Hvala, mala.“ – Danke, Kleine.',0.6,3.0],['„Kad prođe rat, vozimo se prvom trojkom.“',3.4,7.6,174,M.P.s5],['Wenn der Krieg vorbei ist, fahren wir die erste Drei.',3.4,7.6,186]]}
]});

// ---------------------------------------------------------------- Abspielen im Spiel: Film, sonst das Erinnerungsbild
M.k5PlayApril=async function(A,id,mem){ var ran=false; try{ ran=await M.playKino(A,id); }catch(e){ console.error(e); ran=false; }
  if (!ran && mem) await A.memory(mem); return ran; };
})(M);

/* ===== portraits/bekir.js — Bekir Omerović, Busfahrer der Busnacht (Kapitel 2, Geist): aus Damirs Bild – dunkelgraues Haar, Schnurrbart,
   braune Lederjacke, grauer Hemdkragen. Die Zigarette hinter dem Ohr bleibt: Fahrer rauchen an der Endstation. ===== */
(function(M){
'use strict';
var P=M.P;
M.derivePortrait('bekir','damir',{ maps:[
  {r:[0,0,56,44], map:{h0:'k2', h1:'m1', h2:'m2', h3:'m3'}},
  {r:[0,41,56,23], map:{n0:'e0', n1:'e1', n2:'e2', n3:'e3', n4:'e4', b1:'s2', b2:'s3', b3:'s4', b4:'s5', b5:'s6', r3:'e3'}}
], after:function(b,v){ b.rect(35,31,5,1,P.m1); b.px(34,32,P.m1); b.px(40,32,P.m1); b.px(36,30,P.m2); b.px(38,30,P.m2); } });
})(M);

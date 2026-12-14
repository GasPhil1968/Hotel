/* ===== 13_zfragen.js — Fragen mit Lückensatz (design/SCHLUESSE.md).
   Nur an diesen Stellen zieht der Spieler selbst einen Schluss. Der Satz zeigt, was gesucht wird: zwei Lücken, in jede kommt eine Notiz.
   Geprüft wird über M.DEDUCE (05_engine.js combineNotes): jedes gültige Paar zählt, falsche Paare bekommen dieselben Antworten wie bisher.
   Alle anderen Schlüsse zieht Marko von selbst, sobald er beide Notizen hat (05_engine.js autoDeduce). ===== */
(function(M){
'use strict';
// to: die Notiz, die der Schluss ergibt; q: die Frage; s: der Satz, [Beschriftung] = Lücke
M.QUESTIONS=[
  {to:'pro_people',q:'Hatte Ivka wirklich niemanden?',s:'Die Stadt sagt das eine: [was über Ivka gesagt wird]. Ivka selbst sagt etwas anderes: [was sie hinterlassen hat].'},
  {to:'c1_came',q:'Wie ist Tonći an dem Abend gekommen?',s:'Verabredet war: [wie er kommen wollte]. Aber an dem Abend: [was dazwischenkam].'},
  {to:'c2_waited',q:'Wo war Nina an dem Abend?',s:'Von Ninas Abend ist geblieben: [eine Spur von Nina]. Verabredet waren die beiden: [wo sie sich treffen wollten].'},
  {to:'s1_missed',q:'Wie knapp haben sich die beiden verpasst?',s:'Er ging: [wann er ging]. Sie kam: [wann sie kam].'},
  {to:'s2_noreturn',q:'Warum hat er das Buch nie zurückgebracht?',s:'Das Buch musste zurück: [was die Frist sagt]. Aber dann: [was mit der Bibliothek geschah].'},
  {to:'l3_notbridge',q:'Welche Brücke meint Mala?',s:'Malas Brücke: [was Mala von ihrer Brücke weiß]. Die Alte Brücke: [was nicht dazu passt].'},
  {to:'l3_person',q:'Sucht die Leine einen Ort?',s:'Die Spur führte zuerst: [wohin die Spur zuerst führte]. Heute aber: [wohin die Leine jetzt zeigt].'},
  {to:'a3_awake',q:'Hat Bato in der Nacht geschlafen?',s:'Gesagt wird: [was über Batos Nacht gesagt wird]. Dagegen spricht: [was nicht dazu passt].'},
  {to:'s4_name',q:'Wie hieß der Sepp wirklich?',s:'Für alle war er: [wer er für die anderen war]. Aber: [was seinen wahren Namen zeigt].'},
  {to:'g4_beides',q:'Was braucht Herr Lechner, um zu gehen?',s:'Beim ersten Versuch: [wie der erste Versuch war]. Beim zweiten: [wie der zweite Versuch war].'},
  {to:'z4_zweistaedte',q:'Was hieß „Nije se vratio“?',s:'In München: [was man dort daraus las]. In Sarajevo: [was man dort damit meinte].'},
  {to:'b5_wer',q:'Wer hat mich festgehalten?',s:'Was ich nicht mehr weiß: [die offene Frage]. Wo die Antwort liegt: [der Tag am Wasser].'},
  {to:'s5_teile',q:'Was gehört auf Lanas Grab?',s:'Beide wollen dasselbe: [warum beide den Namen schreiben]. Und doch ist es zweierlei: [eines der beiden Schilder].'}
];
var BY={}; M.QUESTIONS.forEach(function(q){ BY[q.to]=q; });
M.questionFor=function(to){ return BY[to]||null; };
// Satz in Stücke zerlegen: Text und Lücken, nach der Übersetzung (die Lücken bleiben in ihrer Reihenfolge)
M.questionParts=function(q){ var s=M.tr?M.tr(q.s):q.s, out=[], re=/\[([^\]]+)\]/g, m, at=0, g=0;
  while ((m=re.exec(s))){ if (m.index>at) out.push({t:s.slice(at,m.index)}); out.push({gap:g++,label:m[1]}); at=re.lastIndex; }
  if (at<s.length) out.push({t:s.slice(at)}); return out; };
// gültige Paare je Frage (aus M.DEDUCE; Funktionen sind Antworten auf Fehlgriffe)
M.questionPairs=function(to){ var r=[]; Object.keys(M.DEDUCE).forEach(function(k){ var d=M.DEDUCE[k]; if (d && typeof d!=='function' && d.to===to) r.push(k.split('+')); }); return r; };
// Eine Frage steht im Notizbuch, sobald eine ihrer Notizen bekannt ist; gelöst bleibt sie mit Haken stehen
M.questionState=function(q,G){ G=G||M.GS; var has=function(id){ return G.notes.indexOf(id)>=0; };
  if (has(q.to)) return 'done';
  var any=M.questionPairs(q.to).some(function(p){ return has(p[0])||has(p[1]); });
  return any?'open':null; };
M.questionsVisible=function(G){ G=G||M.GS; return M.QUESTIONS.filter(function(q){ return !!M.questionState(q,G); }); };
// Notizen, die in eine Lücke dieser Frage passen könnten (alles, was man hat und was nicht selbst eine Frage beantwortet)
M.questionValid=function(q,G){ G=G||M.GS; var s={}; M.questionPairs(q.to).forEach(function(p){ p.forEach(function(id){ if (G.notes.indexOf(id)>=0) s[id]=1; }); }); return s; };
})(M);

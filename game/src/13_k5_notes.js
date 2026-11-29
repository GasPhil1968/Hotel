/* ===== 13_k5_notes.js — Kapitel 5: Notizen, Schlussfolgerungen, Antworten bei falschen Verbindungen =====
   Kanon geändert 11/2026 (design/K5_ENTHUELLUNG.md, Fassung 2): Lana und Marko kannten sich nicht. Am 19. April 1993 stand Lana
   vorn in der Schlange; Papa hat ihr die Flaschen abgenommen und sie zu mir nach hinten geschickt. Die Wahrheit kommt in fünf Schlägen.
   Fälle: j5 Mama (Rückkehr) · s5 Der Stein (Lanas Grabzeichen) · b5 Die Brauerei (Hamdija, Senada, der Tausch) · f5 Lana (Name, Seite, Klopfen, Tor).
   Schlüsse: s5_nh_brett + s5_nh_mappe → s5_beide; s5_beide + s5_brett/s5_tafel → s5_teile; b5_hand + b5_tag → b5_wer (eine kleine Hand);
   b5_flaschen + b5_liste → b5_haende (die Flaschen in seinen Händen). ===== */
(function(M){
'use strict';
var N={};
function n(id,c,g,s,t,o){ N[id]=Object.assign({c:c,g:g,s:s,t:t,show:true},o||{}); }
function has(G,id){ return G.notes.indexOf(id)>=0; }
// ---------------------------------------------------------------- Aus München
n('k5_c_muenchen','j5','Aus München','Im März','Aus München: Papa ist gefunden. „Im März fahre ich hin“, hat Mama gesagt. „Ich setze mich ans Fenster.“ Jetzt ist März.',{p:'p:jasna'});
n('k5_c_mala','f5','Die Dose','Nach dem Begräbnis','Aus München, Malas Satz: „Nach dem Begräbnis frage ich mich selbst noch einmal. Und dann sagst du mir ehrlich, was du willst. Nicht ‚nur müde‘.“ Den richtigen Satz.',{p:'p:mala'});
// ---------------------------------------------------------------- Mama
n('j5_wo','j5','Vratnik','„Wo es war“','Mama unter Ružas Dach, vor den Kanistern: „Ich will sehen, wo es war.“',{p:'p:jasna'});
n('j5_nichtdrei','j5','Haus 7','Nicht die Drei','Mama will nicht mit der Drei fahren. „Nicht die Drei. Noch nicht.“ Wir nehmen ein Taxi, quer durch die Stadt.',{p:'p:jasna'});
n('j5_pazi','j5','Haus 7','„Pazi na njega“','Mama an unserer alten Tür im siebten Stock: Zweiundneunzig, als ihr Bus fuhr, hat sie Papa aus dem Fenster zugerufen: „Pazi na njega.“ Pass auf ihn auf. Das Letzte, was sie zu ihm gesagt hat.',{p:'p:jasna'});
// ---------------------------------------------------------------- Der Stein
n('s5_tafel','s5','Die Tafel','Nadas Tafel','Nada hat bei Nedžad eine Messingtafel für Lanas Grab bestellt. Den Text hat sie offengelassen: „Bis Freitag. Heute Abend kommt noch eine Frau aus Skela.“',{p:'p:nada'});
n('s5_frist','s5','Die Tafel','Bis Freitag, zwölf','Nedžad: „Ich graviere, was man mir sagt. Nicht, was man meint.“ Er braucht den Text bis Freitag, zwölf Uhr.',{p:'p:nedzad'});
n('s5_brett','s5','Das Brett','Zlatas Brett','Zlatas Brett aus Skela, in eine Wolldecke gewickelt: MALA · 15.1.1994. Bato hat es mit dem Taschenmesser geschnitten. Zlata: „Bei mir hieß sie Mala. So wollte sie es.“ Nada: „Auf dem Grab meiner Tochter steht, wie sie heißt.“',{p:'p:zlata'});
n('s5_nh_brett','s5','Das Brett','Die Lampennacht','Malas Nachhall am Brett: Januar 1994, Skela, im Schuppen. Bato schneidet, Zlata hält die Lampe: „Piši kako je rekla. Mala. Da je nađu.“ – „Schreib, wie sie gesagt hat. Mala. Damit man sie findet.“',{p:'p:mala'});
n('s5_mappe','s5','Nadas Briefe','Siebzehn Januare','In Lanas Zimmer Nadas Mappe: siebzehn Durchschläge an den Suchdienst, einer für jeden Januar. Jeder fängt gleich an: „Tražim svoju kćer Lanu Delić, rođenu 3. 3. 1976.“ – „Ich suche meine Tochter Lana Delić, geboren am 3. 3. 1976.“',{p:'p:nada'});
n('s5_nh_mappe','s5','Nadas Briefe','Den Namen laut','Malas Nachhall an der Mappe: Jeden Januar sitzt Nada am Küchentisch und sagt den Namen laut, bevor sie schreibt. „Lana Delić. Da je nađu.“ – „Damit man sie findet.“',{p:'p:mala'});
// ---------------------------------------------------------------- Die Brauerei
n('b5_hand','b5','Die Hand','Wer hat mich festgehalten?','Malas Nachhall an Papas Kanistern: Papa malt am Küchentisch VUKOVIĆ darauf. Dann eine Schlange am Wasser, ein Knall. Eine Hand auf meinen Augen, ein nasser Ärmel. Eine Stimme, jung, nicht viel älter als ich: „Nemoj gledati, mali.“ Wer hat mich festgehalten?',{p:'p:mala'});
n('b5_reihe','b5','Der Hahn','Kanister in die Reihe','Malas Nachhall am Hahn der Brauerei: Nacht, Kanister klappern, eine Männerstimme: „Kanisteri u red! Jedan po jedan!“ – „Kanister in die Reihe! Einer nach dem anderen!“ Er zeigt sich nicht. Er wartet auf Kanister.',{p:'p:mala'});
n('b5_hamdija','b5','Hamdija','Der Mann am Hahn','An der Brauerei, mit dem blauen Kanister: ein Mann in Gummischürze, die Ärmel nass bis zum Ellbogen. Hamdija, von der Abfüllung. Für ihn ist April 1993. An den Kasten hinter dem Hahn lässt er keinen.');
n('b5_kasten','b5','Hamdija','Im Kasten','Mala im Blechkasten hinter dem Hahn: ein Einmachglas, darin Papier, zusammengerollt. Und ein Nachhall: Kerzenlicht, ein Mann schreibt und zählt halblaut. „Sedam.“ Sieben.',{p:'p:mala'});
n('b5_tag','b5','Der Hahn','Der neunzehnte April','Malas Nachhall an drei Stellen. Am Hahn hebt Hamdija die Hand: „Ima pritiska!“, der Druck ist da. Ganz vorn steht eine mit zwei Flaschen. Ein Mann in blauer Jacke geht zu ihr und sieht dann nach hinten, zu mir. In der Mitte ist nur ein Ton. Hinten an der Brücke zeichnet einer meinen Rücken, dann ist es laut, und eine kleine Hand legt sich auf meine Augen. Später füllt mir der Mann am Hahn beide Kanister.',{p:'p:mala'});
n('b5_drei','b5','Die Liste','Drei ohne Namen','Frau Kolar: Im Grab an der Brauerei lagen sieben. Vier haben einen Namen, drei nicht. „Eine Liste mit Beschreibungen? Dann hätten wir eine Spur.“',{p:'p:kolar'});
n('b5_flaschen','b5','Die Flaschen','Zwei Flaschen DELIĆ','In der Gerichtsmedizin, im Beutel neben Papas Rechenschieber: zwei Plastikflaschen, mit rotem Filzstift beschriftet: DELIĆ. Sie lagen bei ihm. Im Grab meines Vaters. Mala hat gesagt: „Das sind meine.“',{p:'p:kolar'});
n('b5_liste','b5','Die Liste','Sieben Zeilen','Hamdijas Liste aus dem Einmachglas: sieben Tote an der Mauer unter der Linde. Nummer drei: „Mann, etwa 40, blaue Jacke, Brille. Rechenschieber ‚Z. V.‘ in der Tasche. In den Händen zwei Flaschen ‚DELIĆ‘.“ Nummer fünf: „Frau, etwa 30. Kinderwagen ohne Kind. Nichts in der Tasche.“',{p:'i:liste'});
n('b5_amra','b5','Der Kinderwagen','„Amra“','Mala am Griff des leeren Kinderwagens: eingeritzt, mit einer Nadel, ein Name. AMRA. Darunter acht kleine Striche. Das ist der Name des Kindes, nicht der der Frau.',{p:'p:mala'});
n('b5_kovaci','b5','Der Kinderwagen','Die Mutter der kleinen Amra','Hajra: Die kleine Amra ist im Winter zweiundneunzig gestorben, acht Monate alt. Die Mutter, Senada, hat in der Kovači über dem Bäcker gewohnt und ist danach jeden Tag mit dem Kinderwagen zum Wasser. „Sie kam aus Alipašino. Aus den Hochhäusern. Wie sie weiter hieß, weiß ich nicht.“',{p:'p:hajra'});
n('b5_senada','b5','Der Kinderwagen','Senada Hodžić','Im Hausbuch von Haus 7, fünfter Stock: Hodžić (Senad, Fata, Senada). Dragica: „Senada Hodžić. Senads Tochter. Sie hat dann in die Kovači geheiratet.“ Nummer fünf hat einen Namen.',{p:'p:dragica'});
n('b5_tausch','b5','Der Tausch','„Sad jeste“','Mein Vater hat Mala vorn in der Schlange die Flaschen abgenommen und sie zu mir nach hinten geschickt. „Pazi na njega.“ – „Nije moj.“ – „Sad jeste.“ Er hat sich an ihren Platz gestellt. Dort ist er gestorben.',{p:'p:mala'});
// ---------------------------------------------------------------- Lana
n('f5_name','f5','Der Name','Lana Delić','Bistrik, Nadas Küche. Der oberste Brief aus siebzehn: „DELIĆ, LANA · rođena 3. 3. 1976. · zadnji put viđena: Split, decembar 1993.“ Nada am Fenster: „Lana.“ Mala in der Küchentür: „…Ja.“ Sie will, dass ich weiter Mala sage. „Das andere ist ihrs.“',{p:'p:nada'});
n('f5_page','f5','Der Name','Die fehlende Seite','In Lanas letztem Skizzenbuch: Straßenbahnen, Gesichter in den Fenstern, eine Brücke. Hinten ist eine Seite herausgerissen. Der Rand ist noch da, ausgefranst.',{p:'p:nada'});
n('f5_klopf','f5','Der Name','Zehn nach elf','Nada: „Rodila se u jedanaest i deset. Na rođendan je uvijek kucala na moja vrata u jedanaest i deset. Dvaput kratko, jednom dugo.“ Sie ist um zehn nach elf geboren und hat an jedem Geburtstag so an Nadas Tür geklopft. Zweimal kurz, einmal lang. Mala hat in München so geklopft.',{p:'p:nada'});
n('f5_seite','f5','Der Name','„Pazi na njega“','Die Seite aus Nadas Portemonnaie, zweimal gefaltet: ein Junge von hinten, zwei Kanister. Darunter, klein: „Pivara, 19. 4. 93. Mali. Pazi na njega.“ Nada wusste nie, wer das ist. Das bin ich.',{p:'i:seite_1993'});
n('f5_dose','f5','Die Dose','Zwei Fahrscheine','Mala über ihre Dose: zwei Fahrscheine der Linie 3. „Einer ist für mich. Der andere für einen, dem ich etwas versprochen habe. Ich weiß nicht mehr, wem.“',{p:'p:mala'});
n('f5_schuld','f5','Mama','Mamas Satz','Malas Nachhall an Mama, beim Totenmahl: „Pazi na njega, habe ich gerufen. Und er hat es weitergegeben. An ein Kind.“ Mama weiß nicht, ob sie stolz sein darf oder wütend.',{p:'p:mala'});
n('f5_faden','f5','Die Dose','Den Faden haben wir gemacht','Žuta tabija, Freitagnacht. Mala: „Den Faden haben wir gemacht. Den hat er nicht gemacht. Er hat nur einen Satz gesagt.“ Morgen will sie ihr eigenes Versprechen halten. Danach geht sie.',{p:'p:mala'});
n('f5_wach','f5','Die Dose','Warum jetzt','Mala: Am 11. November 2011 hat das Institut den Mann aus dem Grab an der Brauerei mit ihrer Mutter verglichen, nicht verwandt. Achtzehn Jahre hat ihre Mutter sie überall gesucht, wo sie nicht war. Jetzt fragt zum ersten Mal jemand an der Stelle, an der sie hätte liegen sollen; davon ist sie aufgewacht. Zwei Tage später hat sie geklopft, zweimal kurz, einmal lang: Markos Kopfweh, die Heizung in Split.',{p:'p:mala'});
n('f5_stigla','f5','Mama','„Stigla si.“','Nadas Küche, Samstag, zehn nach elf: Mala hat in meinem Atem ihre Straßenbahn auf die Balkontür gezeichnet, ich die Räder. Nada hat sich umgedreht und es gesehen. „Stigla si.“ Du bist angekommen.',{p:'p:nada'});
n('f5_tor','f5','Das Tor','Die erste Drei','Ružas Tor, 19. April 1993. Lana hat für mich geklopft, zweimal kurz, einmal lang: „Damit deine Baka weiß, dass du es bist. Und nicht die Nachricht.“ Ich habe „Hvala, mala“ gesagt. Sie hat mir die erste Drei nach dem Krieg versprochen. Achtzehn Jahre später hat sie beides gehalten.');
n('f5_rad','f5','Der Atem','Mit Rädern','Auf der beschlagenen Scheibe in Ružas Küche: eine Straßenbahn mit einer Drei, zwei Gesichter im Fenster. Ich habe sie gemalt. Mit Rädern.');
n('a5_atem','f5','Der Atem','In meinem Atem','In meinem Atem kann sie zeichnen, auf einer kalten Scheibe. Nur in meinem: auf dem Spiegel nicht, bei Mia nicht. Die Linie hält ein paar Sekunden. Buchstaben schreibt sie nicht. „Buchstaben sind eine Nachricht.“',{p:'p:mala'});
// ---------------------------------------------------------------- Schlüsse (Notizen, die erst durch Verbinden entstehen)
n('s5_beide','s5','Zusammen','Damit man sie findet','Beide haben ihren Namen geschrieben, damit man sie findet. Zlata „Mala“, weil Lana es selbst gesagt hat. Nada „Lana Delić“, siebzehn Januare lang. Jede einen anderen.');
n('s5_teile','s5','Zusammen','Zwei Hälften','Das Brett hat den Tod: den Fünfzehnten und den Namen, den sie am Ende selbst gesagt hat. Nadas Tafel braucht nur den Namen, mit dem sie gerufen wurde, und die Geburt. Oben das Messing, unten das Holz.');
n('b5_wer','b5','Die Hand','Eine kleine Hand','Der Mann am Hahn war vorn, er hat gefüllt. Gehalten hat mich eine kleine Hand, mit einem Stift darin. Ein Mädchen, nicht viel älter als ich. Sie stand hinter mir und hat meinen Rücken gezeichnet.');
n('b5_haende','b5','Die Flaschen','In den Händen','Papa hatte die Flaschen DELIĆ nicht in der Tasche. Er hatte sie in den Händen, als es einschlug. Er hat sie getragen. Malas Flaschen. Vorn, wo sie stand.');
M.defineNotes(N);
M.NOTE_GROUPS.j5=['Aus München','Vratnik','Haus 7'];
M.NOTE_GROUPS.s5=['Die Tafel','Das Brett','Nadas Briefe','Zusammen'];
M.NOTE_GROUPS.b5=['Die Hand','Der Hahn','Hamdija','Die Flaschen','Die Liste','Der Kinderwagen','Der Tausch'];
M.NOTE_GROUPS.f5=['Der Name','Die Dose','Mama','Das Tor','Der Atem'];
function by(id,list){ var x=M.NOTES[id]; x.doneBy=(x.doneBy||[]).concat(list); }
function done(id,fn){ M.NOTES[id].doneIf=fn; }
function after(fl){ return function(G){ return !!G.flags[fl]; }; }
by('s5_nh_brett',['s5_beide']); by('s5_nh_mappe',['s5_beide']); by('s5_beide',['s5_teile']); by('b5_hand',['b5_wer']); by('b5_tag',['b5_wer']); by('b5_flaschen',['b5_haende']);
done('j5_wo',after('k5.e.water')); done('s5_tafel',after('k5.s.mounted')); done('s5_frist',after('k5.s.mounted')); done('s5_brett',after('k5.s.mounted')); done('s5_mappe',after('k5.s.mounted'));
done('b5_hamdija',after('k5.b.gone')); done('b5_kasten',after('k5.b.gone')); done('b5_drei',after('k5.b.gone')); done('b5_liste',after('k5.b.gone')); done('b5_reihe',function(G){ return has(G,'b5_hamdija'); });
done('b5_amra',after('k5.sen.gone')); done('b5_kovaci',after('k5.sen.gone')); done('b5_senada',after('k5.sen.gone')); done('b5_wer',function(G){ return has(G,'b5_tausch'); }); done('b5_haende',function(G){ return has(G,'b5_tausch'); });
done('f5_page',function(G){ return has(G,'f5_seite'); }); done('f5_klopf',after('k5.sat.knock')); done('f5_dose',after('k5.n2.done'));
done('k5_c_muenchen',after('k5.e.funeral')); done('k5_c_mala',after('k5.n2.done')); done('j5_pazi',after('k5.sat.gate'));
// ---------------------------------------------------------------- Schlüsse
M.defineDeductions({
  's5_nh_brett+s5_nh_mappe':{to:'s5_beide',say:'„Damit man sie findet“, hat Zlata gesagt. „Damit man sie findet“, sagt Nada jeden Januar. Beide haben ihren Namen geschrieben, damit man sie findet. Jede einen anderen.'},
  's5_beide+s5_brett':{to:'s5_teile',say:'Das Brett hat den Tod: der Fünfzehnte, und der Name, den sie am Ende selbst gesagt hat. Nadas Tafel braucht nur, was nur Nada hat: den Namen, mit dem sie gerufen wurde, und die Geburt. Zwei Hälften.'},
  's5_beide+s5_tafel':{to:'s5_teile',say:'Nadas Tafel, der Text offen bis Freitag. Und beide wollten, dass man sie findet. Die Tafel braucht nur, was nur Nada hat: den Namen, mit dem sie gerufen wurde, und die Geburt. Den Tod und „Mala“ hat das Brett. Zwei Hälften.'},   // Analyse K5-B03 (P16)
  'b5_hand+b5_tag':{to:'b5_wer',say:'Der Mann am Hahn war vorn. Er hat gefüllt, nicht gehalten. Die Hand auf meinen Augen war klein, und vorher hat hinter mir ein Stift gekratzt. Ein Mädchen. Nicht viel älter als ich.'},
  'b5_flaschen+b5_liste':{to:'b5_haende',say:'„In den Händen zwei Flaschen DELIĆ.“ Nicht in der Tasche. In den Händen. Papa hat Malas Flaschen getragen, als es einschlug. Vorn. Warum hatte er ihre Flaschen?'}
});
var NEAR={
  's5_brett+s5_tafel':'Zwei Frauen, zwei Namen. Beide haben recht. Das hilft mir noch nicht. Warum hat jede ihren geschrieben?',
  's5_nh_brett+s5_brett':'Zlata wollte, dass man sie findet. Und Nada? Was sie wollte, steht in ihren Briefen. Die habe ich noch nicht gespürt.',
  's5_mappe+s5_brett':'Siebzehn Briefe mit „Lana“, ein Brett mit „Mala“. Das ist der Streit. Noch nicht die Lösung.',
  'b5_hand+b5_reihe':'Ein Mann, der Kanister ordnet. Und eine Hand auf meinen Augen. Derselbe? Das weiß nur der Tag selbst. Mala soll ihn spüren.',
  'b5_hamdija+b5_drei':'Drei ohne Namen. Und ein Mann, der an einem Kasten wacht. Was ist im Kasten?',
  'b5_flaschen+b5_hand':'Malas Flaschen im Grab meines Vaters. Und eine Hand auf meinen Augen, eine junge Stimme. Ich will das nicht zu Ende denken. Der Tag an der Brauerei weiß es.',
  'b5_flaschen+f5_name':'DELIĆ. Lana Delić. Ihr Name, in Rot, im Grab meines Vaters. Wie kamen ihre Flaschen zu ihm? Hamdija hat ihn begraben. Er hat aufgeschrieben, was er fand.',
  'b5_flaschen+b5_drei':'Drei ohne Namen. Und zwei Flaschen mit einem Namen, der nicht seiner war. Wer hat das alles damals gesehen? Der Mann, der gegraben hat.',
  'b5_wer+b5_flaschen':'Ein Mädchen hat mich hinten festgehalten. Ihre Flaschen lagen vorn, bei Papa. Wie kann sie hinten gewesen sein, wenn ihre Flaschen vorn waren?',
  'b5_haende+b5_wer':'Er hatte ihre Flaschen vorn. Sie war hinten bei mir. Einer hat es gesehen. Hamdija hat gesagt: Frag sie.',
  'b5_amra+b5_liste':'Nummer fünf: nichts in der Tasche. „Amra“ ist der Name des Kindes, nicht ihrer. Wer kannte eine Mutter, deren Kind Amra hieß? Hajra kennt die halbe Kovači.',
  'b5_amra+b5_drei':'Eine der drei ohne Namen. Am Griff steht der Name ihres Kindes. Wer weiß, wessen Kind Amra war?',
  'b5_amra+b5_kovaci':'Senada. Aus der Kovači, vorher aus den Hochhäusern in Alipašino. Den Nachnamen weiß Hajra nicht. In Haus 7 kennt eine jeden, der je im Hausbuch stand.',
  'b5_kovaci+b5_liste':'Senada, die mit dem Kinderwagen. Nummer fünf. Fehlt der Nachname. Aus den Hochhäusern, hat Hajra gesagt.',
  'f5_page+f5_klopf':'Eine fehlende Seite und ein Klopfen. Nada erzählt, was sie weiß. Die Seite weiß sie vielleicht auch.',
  'f5_page+b5_wer':'Hinter mir hat einer gezeichnet. In Lanas Skizzenbuch fehlt eine Seite. Wer hat die Seite? Nada vielleicht. Ich muss sie richtig fragen.',
  'f5_dose+f5_name':'Zwei Fahrscheine, einer für Lana. Und der andere? „Für einen, dem ich etwas versprochen habe.“ Sie weiß es nicht mehr.',
  'j5_pazi+b5_tausch':'„Pazi na njega.“ Mama hat es Papa zugerufen. Papa hat es Lana gesagt. Derselbe Satz. Er hat ihn weitergegeben.'
};
Object.keys(NEAR).forEach(function(k){ var t=NEAR[k]; if (!M.DEDUCE[k] && !M.DEDUCE[k.split('+').reverse().join('+')]) M.DEDUCE[k]=function(A){ M.sfx&&M.sfx('nope'); return {ok:false,t:t}; }; });
// nach Schlüssen: Reaktionen (laufen nach dem Schließen des Notizbuchs, 96_k5_story.js)
var od0=M.onDeduce;
M.onDeduce=function(to,G){ if (M.chapterOf(G)!==5){ if (od0) return od0(to,G); return; } if (M.k5Queue) M.k5Queue('ded:'+to); };
// ---------------------------------------------------------------- Antworten bei falschen Verbindungen
// Analyse Muster 7 (P09): Absagen bleiben neutral. Sie behaupten keine Richtung, weil sie sonst gerade die richtige Idee abweisen; Beinahe-Treffer bekommen eigene Sätze.
var POOL={
  same:['Zwei Dinge, die nebeneinander liegen. Mehr sagen sie mir nicht.','Ich drehe es hin und her. Es greift nicht.','So komme ich nicht weiter. Noch nicht.'],
  cross:['Das bringt mich hier nicht weiter.','Noch nicht. Etwas fehlt dazwischen.'],
  again:['Das habe ich schon versucht.','Noch einmal dasselbe. Es wird nicht richtiger.']
};
var nc0=M.noCombo;
M.noCombo=function(a,b,G){ if (M.chapterOf(G)!==5) return nc0?nc0(a,b,G):'Das hängt nicht zusammen.';
  var A=M.NOTES[a]||{}, B=M.NOTES[b]||{}, key='nc.'+[a,b].sort().join('+'); G.cyc=G.cyc||{};
  if (G.flags[key]){ var k0=G.cyc.nc5A=(G.cyc.nc5A||0)+1; return POOL.again[k0%POOL.again.length]; } G.flags[key]=true;
  var pool=(A.c===B.c)?POOL.same:POOL.cross, k=G.cyc['nc5_'+pool.length]=(G.cyc['nc5_'+pool.length]||0)+1;
  return pool[k%pool.length]; };
// alte Notizen der ersten Fassung (Kette „Wem gehören die Fahrscheine?“): Kennungen bleiben definiert, damit alte Stände sauber laden; 96_k5_story.js entfernt sie
M.K5_OLD_NOTES=['f5_eursamstag','f5_plaetze','f5_tuer','f5_bild','f5_wem','f5_jasna','j5_treppe','j5_samstag'];
})(M);

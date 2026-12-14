/* ===== 15_hints_k4.js — Hinweise Kapitel 4 (München): je Rätselabschnitt vier Stufen =====
   Stufen: 1 Problem einordnen · 2 Denkrichtung · 3 Konkreter Ansatz · 4 Nächster Schritt.
   Texte sind so geschrieben, dass Mala und Marko sie sprechen können. {m,g}: g ist Malas Fassung.
   Titel nennen nur, was Marko schon weiß; ein Thema geht erst auf, wenn seine Voraussetzungen erfüllt sind (open).
   Von Donnerstagabend bis Freitagnacht ist Mala fort: Dann ordnet Marko seine Gedanken allein (15_hints.js). */
(function(M){
'use strict';
function F(G,k){ return !!G.flags[k]; } function N(G,id){ return G.notes.indexOf(id)>=0; } function I(G,id){ return G.inv.indexOf(id)>=0; }
function P(G,list){ return list.indexOf(G.phase)>=0; }
// abends geht Marko nicht mehr aus dem Haus (96_k4_story.js, travelWhy): Schritte an anderen Orten erst morgen (Hinweisprobe, P12)
function later(G){ return ['k4_pro_n','k4_d1_n','k4_d2_n','k4_d4_n','k4_d5_n'].indexOf(G.phase)>=0; }
// Nachmittag im Heim schon verbraucht (wie rooms/heim_flur.js: gilt nur im selben Abschnitt)
function pmUsed(G){ return G.flags['k4.g.pmPhase']===G.phase && (F(G,'k4.g.pmUsed')||F(G,'k4.g.pmBlunt')); }
function room(G){ return (G.pos&&G.pos.marko&&G.pos.marko.room)||''; }
function no(G){ return M.k4Variant && M.k4Variant(G)==='no'; }
// Schlüsse ohne Frage zieht Marko selbst, sobald beide Notizen da sind (05_engine.js autoDeduce); der Hinweis sagt nur: warten
var WAIT='Wenn beide Notizen da sind, zieht Marko den Schluss selbst. Einen Moment warten, nichts anderes anfangen.';
M.HINTS_K4=[
 // ---------------- Prolog: Ankunft und Hansi
 {id:'h4a',t:'Der Kopf pocht',open:function(G){ return G.phase==='k4_pro' && !F(G,'k4.h.found'); },
  s:['Am Bussteig pocht Markos Kopf. Das kennt er.',
     'So fühlt es sich an, wenn ein Geist in der Nähe ist, den Mala noch nicht gefunden hat.',
     {m:'Mala kann sich am Busbahnhof umsehen. Der Druck ist am Rand am stärksten, wo nichts mehr steht.',g:'Ich sehe mich um. Da, wo nichts mehr steht.'},
     'Zu Mala wechseln und am Pfeiler am Rand des Busbahnhofs nachsehen.']},
 {id:'h4b',t:'Eine Ablösung',open:function(G){ return G.phase==='k4_pro' && F(G,'k4.h.found') && !F(G,'k4.p.hansi'); },
  s:['Der alte Mann am Pfeiler wartet auf seine Ablösung.',
     'Markos Hochdeutsch nimmt er nicht an: „Sie san ned vo do.“ Es fehlt nicht der richtige Satz. Es fehlt die richtige Stimme.',
     'Jemand von hier, der ihn kannte. Am Taxistand lehnt ein alter Münchner.',
     // Analyse K4-B11: die nötige Vorfrage an Wastl fehlte; Wastl hilft erst, wenn Marko von Hansi weiß, worauf er wartet
     function(G){ return F(G,'k4.h.local')?'Den Taxifahrer am Taxistand fragen, ob er Hansi kannte, und ihn bitten, etwas für ihn zu tun: „Feierabend“ zum Mann am Pfeiler sagen.':'Mit dem Mann am Pfeiler reden: worauf er wartet und wer ihn ablösen darf.'; }]},
 {id:'h4c',t:'Der Schlüssel',open:function(G){ return G.phase==='k4_pro' && N(G,'u4_sms') && !F(G,'k4.p.key'); },
  s:['Mama arbeitet bis zwei. Den Schlüssel hat die Nachbarin.',
     'Anas SMS: „Schlüssel bei Frau Huber, unten links.“',
     'Im Westend, in Mamas Haus.',
     'Im Treppenhaus bei Frau Huber klingeln.']},
 // Kette 1 „Mucki wartet auch“ (design/K4_RAETSEL.md)
 {id:'h4m',t:'Die Katze auf der Treppe',open:function(G){ return G.phase==='k4_pro' && F(G,'k4.p.catBlock') && !F(G,'k4.p.catMoved'); },
  s:['Mucki liegt quer auf der Treppe und lässt Marko nicht vorbei.',
     'Frau Huber sagt: Sie mag keine Mannsbilder. Sie wartet auf Frau Vuković.',
     {m:'Katzen sehen Mala. Auf Mala hört Mucki vielleicht.',g:'Katzen sehen mich. Vielleicht kommt sie mit, wenn ich vorgehe.'},
     'Zu Mala wechseln und mit der Katze reden.']},
 {id:'h4d',t:'Warten auf Mama',open:function(G){ return G.phase==='k4_pro' && F(G,'k4.p.key') && !F(G,'k4.p.jasna') && !F(G,'k4.p.coffee'); },
  s:['Mama kommt um zwei. Bis dahin ist Zeit.',
     'Die Wohnung erzählt einiges. Und man kann Kaffee kochen.',
     'Großmutters Džezva ist im Gepäck. In der Küche steht ein Herd.',
     'In der Küche den Herd benutzen und in Großmutters Džezva Kaffee kochen.']},   // Hinweisprobe (P12): die Džezva ist keine Stelle im Raum, gekocht wird am Herd
 {id:'h4e',t:'Mama',open:function(G){ return G.phase==='k4_pro' && F(G,'k4.p.coffee') && !F(G,'k4.p.jasna'); },
  s:['Mama ist da. Marko hat ihr einiges mitgebracht.',
     'Dragicas Gruß aus Haus 7. Und eine Geschichte aus Mostar.',
     'Die Dose von Dragica geben. Von Mostar erzählen. Und das mit der Probe.',
     'Mit Mama reden: ihr Dragicas Dose geben, von Mostar erzählen, die Probe ansprechen.']},
 {id:'h4e2',t:'Mostar',open:function(G){ return G.phase==='k4_pro' && F(G,'k4.p.jasna') && !F(G,'k4.p.mostar'); },   // Analyse K4-B04 (P14), Kanon 11/2026
  s:['Mama weiß noch nicht, was in Mostar war.',
     'Den ganzen Herbst war Marko unterwegs. Mama hat gefragt, was er sucht.',
     'Mama von Mostar erzählen, von dem Grab ohne Namen. Sie ist noch in der Küche.',
     'Mit Mama reden: „Ich muss dir etwas erzählen. Von Mostar.“ – „Ich war in Mostar. An einem Grab.“']},
 // ---------------- Heiligabend
 {id:'p4a',t:'Heiligabend',open:function(G){ return G.phase==='k4_pro_n' && !F(G,'k4.p.eve'); },
  s:['Heiligabend bei Ana. Die ganze Familie an einem Tisch.',
     'Jeder hier will etwas: Ana reden, Tobias dazugehören, die Kinder Geschenke.',
     'Ana ruft: Wer nicht sitzt, kriegt keine. Der Tisch ist gedeckt.',
     'Mit allen reden, wer mag; dann sich an den Tisch setzen (Tisch benutzen).']},
 {id:'p4b',t:'Die Nacht',open:function(G){ return G.phase==='k4_pro_n' && F(G,'k4.p.eve') && !F(G,'k4.p.talk1'); },
  s:['Es ist spät. Mala hat etwas auf dem Herzen.',{m:'Sie wartet darauf, dass Marko zuhört.',g:'Ich will mit dir reden.'},'In Mamas Wohnzimmer.','Mit Mala reden.']},
 {id:'p4c',t:'Schlafen',open:function(G){ return G.phase==='k4_pro_n' && F(G,'k4.p.eve') && F(G,'k4.p.talk1'); },
  s:['Heiligabend ist vorbei.','Marko schläft auf Mamas Couch. Sie ist zu kurz.','Die Couch im Wohnzimmer.','Auf der Couch schlafen.']},
 // ---------------- Erster Tag
 {id:'d4a',t:'Ana und die Kinder',open:function(G){ return G.phase==='k4_d1' && !N(G,'z4_stiefel'); },
  s:['Ana wollte heute mit den Kindern raus. Mit uns.',
     'Auf eine große Wiese, zum Rodeln.',
     'Die Theresienwiese.',
     'Zur Theresienwiese gehen und mit Ana spazieren.']},
 {id:'d4f',t:'Ana und die Straßenbahn',open:function(G){ return G.phase==='k4_d1' && !F(G,'k4.d1.walk') && !!(M.k4DayDone && M.k4DayDone(G)) && !(M.k4DayReady && M.k4DayReady(G)); },   // Analyse K4-B04 (P14): zuletzt auf der Wiesn
  s:['Ana ist noch da. Mit den Kindern.',
     function(G){ return !F(G,'k4.d1.anaLana')?'Ana hat ein Foto auf dem Handy. Von Papa und dem Auto.':(!F(G,'k4.d1.drawing')?'Papas Straßenbahn aus Malas Nachhall. Ana hat sie aufgehoben.':'Zwanzig Jahre hat Ana die Zeichnung aufgehoben. Warum?'); },
     function(G){ return !F(G,'k4.d1.anaLana')?'Ana nach dem Foto fragen.':(!F(G,'k4.d1.drawing')?'Ana von der Straßenbahn erzählen.':'Ana fragen, warum sie die Zeichnung aufgehoben hat. Wer geht, beendet den Tag.'); },
     function(G){ return !F(G,'k4.d1.anaLana')?'Mit Ana reden: „Zeigst du mir das Foto?“':(!F(G,'k4.d1.drawing')?'Mit Ana reden: „Papa hat dir eine Straßenbahn gemalt.“':'Mit Ana reden: „Warum hast du sie aufgehoben?“'); }]},
 {id:'d4b',t:'Wieder der Druck',open:function(G){ return G.phase==='k4_d1' && !N(G,'s4_peppino'); },
  s:['Markos Kopf pocht. Irgendwo in der Stadt wartet einer, den Mala noch nicht gefunden hat.',
     'Wo kommen in München Menschen an und fahren ab?',
     {m:'Der Hauptbahnhof. Mala kann sich dort umsehen.',g:'Am Bahnhof. Ich sehe mich um.'},
     // Hinweisprobe (P12): nach Malas Fund nennt Stufe 4 die nächsten Schritte, nicht wieder den ersten
     function(G){ if (F(G,'k4.s.told')) return 'An Gleis 11 mit dem Mann reden: Wie heißt er weiter?'; if (F(G,'k4.s.found')) return 'Als Marko zum Hauptbahnhof fahren: Mala zeigt ihm den Mann an Gleis 11.'; return 'Als Mala zum Hauptbahnhof gehen und sich an Gleis 11 umsehen. Dann mit Marko hin und mit dem Mann reden.'; }]},
 {id:'d4c',t:'Mamas Brot',open:function(G){ return G.phase==='k4_d1' && !F(G,'k4.d1.bread'); },
  s:['Mama ist bei der Arbeit. Sie war heute Morgen in Eile.',
     'In der Küche liegt etwas, das sie vergessen hat.',
     'Auf dem Tisch, neben ihrem Zettel.',
     'In Mamas Wohnküche die Brotdose vom Tisch nehmen.']},
 {id:'d4d',t:'Ins Heim',open:function(G){ return P(G,['k4_d1']) && F(G,'k4.d1.bread') && !F(G,'k4.g.bread'); },
  s:['Mama hat ihr Brot vergessen.','Sie arbeitet im Haus am Bavariapark.','Im Wohnbereich, oben.','Im Heim Mama die Brotdose geben.']},
 {id:'d4e',t:'Im Heim',open:function(G){ return P(G,['k4_d1','k4_d2']) && F(G,'k4.g.bread') && !N(G,'g4_gerda'); },
  s:['Auch im Heim pocht Markos Kopf.','Ein Geist, den Mala noch nicht gefunden hat.',{m:'Mala kann sich im Flur umsehen. Am Aufzug.',g:'Ich sehe mich im Flur um. Am Aufzug.'},'Als Mala im Flur bei der Bank am Aufzug nachsehen.']},
 // ---------------- Christtag-Abend
 {id:'n4a',t:'Mamas Küche',open:function(G){ return G.phase==='k4_d1_n' && !F(G,'k4.d1.dzezva'); },
  s:['Mama sitzt in der Küche.','Großmutters Džezva steht auf dem Herd.','Mit Mama am Tisch reden.','Mit Mama in der Küche reden.']},
 {id:'n4b',t:'Die Kiste',open:function(G){ return G.phase==='k4_d1_n' && F(G,'k4.d1.dzezva') && !F(G,'k4.d1.box'); },
  s:[{m:'Marko schläft bald. Mala nicht.',g:'Er schläft. Ich nicht.'},
     {m:'Im Schlafzimmer steht eine Kiste, die Marko nicht öffnet.',g:'Im Schlafzimmer steht eine Kiste. Er öffnet sie nicht.'},
     {m:'Mala braucht keinen Schlüssel.',g:'Ich brauche keinen Schlüssel.'},
     'Zu Mala wechseln, ins Schlafzimmer gehen und die Kiste im Schrank ansehen.']},
 {id:'n4c',t:'Schlafen',open:function(G){ return G.phase==='k4_d1_n' && F(G,'k4.d1.dzezva') && F(G,'k4.d1.box'); },
  s:['Der Christtag ist vorbei.','Die Couch.','Im Wohnzimmer.','Auf der Couch schlafen.']},
 // ---------------- Sepp (Fall A)
 {id:'s4a',t:'Wer war der Mann an Gleis 11?',open:function(G){ return P(G,['k4_d1','k4_d2']) && N(G,'s4_peppino') && !N(G,'s4_fluch') && !N(G,'s4_bairisch'); },
  s:['Peppino hat am Bahnhof gearbeitet. Jemand muss ihn gekannt haben.',
     'Leute, die jeden Tag am Gleis sind.',
     'Die Bahnhofsmission an Gleis 11. Und der Kiosk.',
     'Frau Wimmer in der Bahnhofsmission und die Kioskfrau nach dem Gepäckträger fragen.']},
 {id:'s4b',t:'Bairisch oder Italienisch',open:function(G){ return N(G,'s4_fluch') && N(G,'s4_bairisch') && !N(G,'s4_tarnung'); },
  s:['Die Kioskfrau sagt: ein Urmünchner. Frau Wimmer sagt: Er hat italienisch geflucht.','Einer von beiden irrt. Oder keiner.','„A Urmünchner“ und „Italienisch geflucht“ sind beide da.',WAIT]},
 {id:'s4c',t:'Die Akte',open:function(G){ return P(G,['k4_d2','k4_d3']) && F(G,'k4.s.wimmer') && !N(G,'s4_ausweis') && !N(G,'s4_name'); },   // am Christtag hat kein Amt offen; Analyse K4-B11: mit dem Namen erledigt
  s:['Wer ohne Angehörige stirbt, wird von Amts wegen bestattet.','Dafür hat die Stadt eine Akte.','Städtische Friedhöfe, die Verwaltung.','Bei Herrn Obermaier nach der Akte zum Gepäckträger fragen.']},
 {id:'s4d',t:'Nummer 17',open:function(G){ return N(G,'s4_peppino') && N(G,'s4_ausweis') && !N(G,'s4_derselbe') && !N(G,'s4_name'); },
  s:['Peppino an Gleis 11. Josef Rugiero in der Akte.','Beide tragen dieselbe Nummer.','„Mi chiamo Peppino“ und „Josef Rugiero“ sind beide da.',WAIT]},
 {id:'s4e',t:'Wie aus einem Namen ein anderer wird',open:function(G){ return N(G,'s4_peppino') && !N(G,'s4_name') && (N(G,'s4_derselbe')||N(G,'s4_genommen')); },
  s:['Peppino und Josef Rugiero: derselbe Mann? Eine Nummer allein ist noch kein Name. Im Notizbuch steht dazu eine Frage: „Wie hieß der Sepp wirklich?“',
     '„Me l\'hanno preso qui.“ Den Namen hat man ihm hier genommen, an Gleis 11.',
     {m:'Unter Gleis 11 liegt etwas, wo nur Mala hinkommt. Oder in seinem Koffer liegt Post.',g:'Unter dem Gleis ist etwas. Ich komme da hin, du nicht. Oder du liest seine Post.'},
     // Hinweisprobe (P12): Ist der Bunker schon gesehen, fehlt nur der Satz unter „Fragen“; in die Lücken passt jedes gültige Paar (13_k4_notes.js)
     function(G){ var a=N(G,'s4_derselbe')?'„Peppino ist der Sepp (?)“':(N(G,'s4_ausweis')?'„Josef Rugiero“':null), b=N(G,'s4_bunker')?'„Nachhall im Bunker“':(N(G,'s4_umschlag')?'„Briefe aus dem Süden“':null);
       if (!a && N(G,'s4_bunker') && N(G,'s4_umschlag')){ a='„Nachhall im Bunker“'; b='„Briefe aus dem Süden“'; }
       if (a && b) return 'Im Notizbuch unter „Fragen“: „Wie hieß der Sepp wirklich?“ In die Lücken gehören '+a+' und '+b+'.';
       if (N(G,'s4_bunker')) return 'Frau Wimmer den Koffer öffnen lassen und die Umschläge ansehen. Dann im Notizbuch unter „Fragen“ den Satz füllen.';
       if (N(G,'s4_umschlag')) return 'Als Mala durch die Luke an Gleis 11 gehen. Dann im Notizbuch unter „Fragen“ den Satz füllen.';
       return 'Als Mala durch die Luke an Gleis 11 gehen. Oder Frau Wimmer den Koffer öffnen lassen und die Umschläge ansehen. Dann im Notizbuch unter „Fragen“ den Satz füllen.'; }]},
 {id:'s4f',t:'Sein Name',open:function(G){ return N(G,'s4_name') && !N(G,'s4_bitte') && !F(G,'k4.s.crossed'); },
  // Kann-Liste (Hinweisprobe, Simulationslauf): Endet der Tag mit dem Schluss, ist er abends nicht an Gleis 11; dann sagt der Hinweis „morgen“
  s:['Wir kennen jetzt seinen Namen.','Das muss er hören. In seiner Sprache.',function(G){ return M.k4SeppHere&&!M.k4SeppHere(G)?'Morgen, an Gleis 11. Heute Abend ist er nicht dort.':'An Gleis 11.'; },function(G){ return M.k4SeppHere&&!M.k4SeppHere(G)?'Morgen den Mann an Gleis 11 mit seinem richtigen Namen ansprechen.':'Den Mann an Gleis 11 mit seinem richtigen Namen ansprechen.'; }]},
 // Kette 2 „Der nasse Brief“ (design/K4_RAETSEL.md)
 {id:'s4n',t:'Eine Nummer in Italien',open:function(G){ return N(G,'s4_wusste') && N(G,'s4_bitte') && !N(G,'s4_nummer') && !F(G,'k4.s.call'); },
  s:['Carmela anrufen, bei ihm am Gleis. Aber ihre Briefe haben eine Adresse, keine Nummer.',
     'Sepp hatte etwas bei sich, als er erfror. Die Stadt hat es aufgehoben.',
     function(G){ if (!F(G,'k4.s.kuvert')) return 'Herr Obermaier hat ein nasses Kuvert aus der Manteltasche. Er gibt es nur, wenn er weiß, wem es gehört: dem richtigen Namen und der Schwester.';
       if (I(G,'kuvert')) return 'Aufreißen zerreißt es. Papier, das nass war, geht mit Dampf auf. Wo kocht Wasser?';
       if (!N(G,'s4_ziffern')) return {m:'Unter der verlaufenen Tinte ist noch eine Stimme. Mala kann sie hören.',g:'In dem Brief ist noch eine Stimme. Zeig ihn mir.'};
       return 'Die Vorwahl steht im Brief. Die Ziffern hat Mala gehört, auf Italienisch.'; },
     function(G){ var m=later(G)?'Morgen: ':''; if (!F(G,'k4.s.kuvert')) return m+'Bei Herrn Obermaier nach dem Kuvert aus seiner Manteltasche fragen.';
       if (I(G,'kuvert')) return m+'Das Kuvert auf Frau Wimmers Teekessel in der Bahnhofsmission benutzen (oder auf Mamas Herd).';
       if (!N(G,'s4_ziffern')) return 'Mala den Dezemberbrief geben.';
       return WAIT; }]},
 {id:'s4g',t:'Peppinos Bitte',open:function(G){ return N(G,'s4_bitte') && !F(G,'k4.s.call'); },
  s:['Er will, dass Marko für ihn schreibt: „Cara Carmela, sto bene.“',
     'Was hat Carmela ihm all die Jahre geschrieben? Und was wusste sie?',
     'Die Briefe im Koffer, besonders einer von 1979. Frau Wimmer gibt sie nur heraus, wenn sie weiß, dass sie ihm gehören. Mala liest mehr darin als Marko.',
     // Hinweisprobe (P12): Frau Wimmer hat keine Notizfrage; abends geht Marko nicht mehr aus dem Haus
     function(G){ var m=later(G)?'Morgen: ':''; if (!F(G,'k4.s.letters')) return m+'Frau Wimmer fragen, ob ich den Koffer sehen kann, und die Briefe lesen.'; if (!N(G,'s4_carmela_hall')) return m+'Als Mala in der Bahnhofsmission den Koffer mit den Briefen spüren.'; if (!N(G,'s4_wusste')) return WAIT; return m+'An Gleis 11 mit Peppino reden: „Ich rufe Carmela an.“'; }]},
 {id:'s4h',t:'Was Carmela wusste',open:function(G){ return N(G,'s4_brief79') && N(G,'s4_carmela_hall') && !N(G,'s4_wusste'); },
  s:['Ein Brief von 1979. Und eine Frau, die beim Schreiben weint.','Was sagt das über Carmela?','„Carmela, 1979“ und „Eine Frau, die weint“ sind beide da.',WAIT]},
 {id:'s4i',t:'Er kann gehen',open:function(G){ return F(G,'k4.s.call') && !F(G,'k4.s.crossed'); },
  s:['Carmela hat es die ganze Zeit gewusst. Jetzt kann er gehen.',{m:'Hinübergehen kann er nur mit Mala.',g:'Ich kann ihn hinüberbringen.'},'An Gleis 11, bei ihm.','Als Mala Peppino hinüberbringen.']},
 {id:'s4j',t:'Sepps Donnerstag',open:function(G){ return G.phase==='k4_d4' && !F(G,'k4.s.farewell'); },
  s:['Heute ist Donnerstag.','Frau Wimmer richtet einen Abschied aus. Die Stadt will ihn heute von Amts wegen bestatten.',function(G){ return F(G,'k4.s.amtOff')?'In der Bahnhofsmission.':'Herr Obermaier muss den Termin absagen, unter dem richtigen Namen.'; },function(G){ return F(G,'k4.s.amtOff')?'In die Bahnhofsmission gehen.':'Bei Herrn Obermaier die Bestattung absagen lassen, dann in die Bahnhofsmission gehen.'; }]},
 // ---------------- Gerda (Fall B)
 {id:'g4a',t:'Drei Uhr',open:function(G){ return P(G,['k4_d2','k4_d3']) && N(G,'g4_gerda') && !N(G,'g4_drei'); },
  s:['Gerda kommt jeden Tag. Aber wann?','„Bis ich da bin“, sagt sie. Am Nachmittag.','Im Flur am Aufzug kann man warten.','Im Heim im Flur bis drei warten und zusehen.']},
 {id:'g4b',t:'Was macht ihn unruhig?',open:function(G){ return N(G,'g4_drei') && !N(G,'g4_versuch1') && !N(G,'g4_versuch2'); },
  s:['Um drei: der Gong, Gerda, das „später“, der Kaffee. Was davon macht Alois unruhig?',
     'Zuschauen reicht nicht. Man muss eins weglassen und sehen, was passiert.',
     {m:'Herr Kraus kann den Gong abstellen. Und Mala kann Gerda bitten, woanders zu warten.',g:'Kraus kann den Gong abstellen. Und ich kann Gerda bitten, woanders zu warten.'},
     // Hinweisprobe (P12): abends, nach drei und mit abgestelltem Gong nennt Stufe 4, was jetzt geht
     function(G){ var alt=(N(G,'g4_depot')?' Oder als Mala Gerda an das Depot erinnern, damit sie am Fenster wartet.':' Gerda dagegen wartet nur woanders, wenn sie an früher denkt: an die Fotos in Zimmer 214.');
       if (later(G)) return 'Morgen: Herrn Kraus bitten, den Gong abzustellen, und bis drei warten.'+alt; if (F(G,'k4.g.chimeOff')&&!pmUsed(G)) return 'Bis drei warten: die Uhr im Flur benutzen.';
       if (pmUsed(G)) return 'An einem neuen Nachmittag (an der Uhr „Später wiederkommen“) Herrn Kraus bitten, den Gong abzustellen, und bis drei warten.'+alt;
       return 'Herrn Kraus bitten, den Gong abzustellen, und bis drei warten.'+alt; }]},
 // Kette 3 „Die Lampe am Tor“ (design/K4_RAETSEL.md)
 {id:'g4l',t:'Ein Licht am Fenster',open:function(G){ return F(G,'k4.g.lampAsk') && !F(G,'k4.g.lamp') && !F(G,'k4.g.decided'); },
  s:['Gerda würde am Fenster warten. Aber da ist es finster.','Am Depot hing eine Lampe über dem Tor. Unter der Lampe hat er sie gesehen.',
     function(G){ return I(G,'stern')?'Marko hat ein Licht dabei.':'Im Heim leuchtet es hier und da, es ist ja Weihnachten. Im Gemeinschaftsraum zum Beispiel.'; },
     function(G){ return I(G,'stern')?'Den Papierstern auf das Fenster am Ende des Flurs benutzen. Dann als Mala Gerda noch einmal bitten.':'Im Gemeinschaftsraum den Papierstern vom Fenster nehmen und an das Fenster am Ende des Flurs hängen. Dann als Mala Gerda noch einmal bitten.'; }]},
 {id:'g4c',t:'Der zweite Versuch',open:function(G){ return N(G,'g4_drei') && (N(G,'g4_versuch1')!==N(G,'g4_versuch2')); },
  s:['Ein Versuch zeigt nur die Hälfte. Für den zweiten braucht es einen neuen Nachmittag.','Jetzt das andere weglassen. Wer geht und wiederkommt, hat wieder drei Uhr vor sich.',
     function(G){ return N(G,'g4_versuch1')?{m:'Diesmal mit Gong. Aber Gerda wartet woanders. Bitten hilft nicht; erinnern schon: wo hat sie früher gewartet?',g:'Diesmal mit Gong. Ich bitte Gerda, am Fenster zu warten. Sie hört nur auf das, was früher war.'}:'Diesmal ohne Gong, und Gerda sitzt bei ihm. Herr Kraus.'; },
     function(G){ if (!N(G,'g4_versuch1')) return 'An einem neuen Nachmittag (an der Uhr „Später wiederkommen“ oder einmal hinaus und wieder herein) Herrn Kraus bitten, den Gong abzustellen, und bis drei warten.'; if (!N(G,'g4_depot')) return 'Nach drei, wenn Herr Lechner im Flur ist: als Mala in Zimmer 214 das Foto am Tor spüren. Dann als Mala Gerda an das Depot erinnern.';
       if (F(G,'k4.g.hall')) return 'Bis drei warten: die Uhr im Flur benutzen.';   // Hinweisprobe (P12): Gerda wartet schon am Fenster
       if (F(G,'k4.g.lampAsk') && !F(G,'k4.g.lamp')) return 'Den Papierstern aus dem Gemeinschaftsraum an das Fenster am Ende des Flurs hängen, dann als Mala Gerda noch einmal bitten.';   // Kette 3
       return 'An einem neuen Nachmittag (an der Uhr „Später wiederkommen“ oder einmal hinaus und wieder herein) als Mala Gerda an das Depot erinnern, dann bis drei warten.'; }]},
 {id:'g4d',t:'Gong und Hand',open:function(G){ return N(G,'g4_versuch1') && N(G,'g4_versuch2') && !N(G,'g4_beides'); },
  s:['Zwei Versuche, zwei Ergebnisse.','Was hat jeder Versuch gezeigt? Im Notizbuch steht dazu eine Frage: „Was braucht Herr Lechner, um zu gehen?“','Der Satz zeigt, was fehlt: wie der erste Versuch war, und wie der zweite.',
     'Im Notizbuch unter „Fragen“: „Was braucht Herr Lechner, um zu gehen?“ In die Lücken gehören „Gong aus, Gerda bei ihm“ und „Gong an, Gerda im Flur“.']},
 {id:'g4e',t:'Sein Leben',open:function(G){ return N(G,'g4_drei') && !N(G,'g4_depot') && (N(G,'g4_versuch1') || F(G,'k4.g.blunt')); },
  s:['„Tot“ vergisst er. Jeden Tag neu.','Was war sein Leben? Welche Wörter hat er? Und wo hat Gerda auf ihn gewartet?','Die Fotos in seinem Zimmer, Nummer 214. Ansehen allein sagt wenig; Mala kann sie spüren, wenn er nicht im Zimmer ist.',
     'Nach drei, wenn Herr Lechner im Flur ist: als Mala in Zimmer 214 das Foto am Tor spüren.']},   // Hinweisprobe (P12): Ansehen als Marko bringt nichts
 {id:'g4f',t:'Wie man es ihm sagt',open:function(G){ return N(G,'g4_beides') && N(G,'g4_depot') && !N(G,'g4_worte'); },
  s:['Der Gong holt ihn, ihre Hand hält ihn. Und auf den Fotos wartet sie am Depot.','Feierabend, Endstation.','„Gong und Nähe“ und „Am Depot“ sind beide da.',WAIT]},
 {id:'g4g',t:'Gerda',open:function(G){ return N(G,'g4_beides') && !F(G,'k4.g.decided'); },
  s:['Gerda glaubt, sie beruhigt ihn.',{m:'Das muss ihr jemand sagen. Jemand, den sie hört.',g:'Das muss ihr jemand sagen. Mich hört sie.'},{m:'Mala.',g:'Ich.'},'Als Mala mit Gerda reden.']},
 {id:'g4h',t:'Endstation',open:function(G){ return G.phase==='k4_d4' && F(G,'k4.g.decided') && !F(G,'k4.g.thermos') && !I(G,'kanne'); },
  s:['Gerda geht heute. Alois muss es hören.','In seiner Sprache: Endstation, Feierabend, das Depot.','Um drei, im Flur.',
     function(G){ return F(G,'k4.g.goodbye')?'In der Zwischenwelt mit Gerda reden und ihr die hohe Stufe hinaufhelfen.':'Bis drei warten und Alois in Trambahnersprache sagen, wo Gerda wartet.'; }]},   // Hinweisprobe (P12): nach „Endstation“ geht es in der Zwischenwelt weiter
 {id:'g4i',t:'Die Kanne',open:function(G){ return I(G,'kanne') && !F(G,'k4.g.thermos'); },
  s:['Gerda hat ihre Kanne hergegeben.','Für wen?','Alois.','Alois die Kanne geben.']},
 // Kette 4 „Winterschlaf“ (freiwillig, design/K4_RAETSEL.md)
 {id:'v4w',t:'Ein Mantel für den Zweig',open:function(G){ return F(G,'k4.v.jute') && !F(G,'k4.v.wrapped') && P(G,['k4_d1','k4_d2','k4_d3','k4_d4','k4_d5']); },
  s:['Jela sagt: Der Zweig gehört in Jute, wie die Feigen in Mostar.',
     {m:'Mala weiß, wie man so etwas macht. Von ihrer Mutter.',g:'Mama hat den Oleander in Kaffeesäcke gewickelt. Mit Schnur.'},
     function(G){ if (I(G,'wintermantel')) return 'Der Mantel ist fertig.'; return 'Kaffeesäcke gibt es, wo Kaffee nach etwas riecht. Schnur gibt es, wo jeden Morgen Zeitungsbündel ankommen.'; },
     function(G){ if (I(G,'wintermantel')) return 'In Moosach den Wintermantel auf den Feigenzweig benutzen.'; var a=[]; if (!I(G,'jute')) a.push('In der Bar Sport Enzo nach einem leeren Kaffeesack fragen'); if (!I(G,'schnur')) a.push('am Kiosk an Gleis 11 nach der Schnur von den Zeitungsbündeln fragen'); a.push('Jutesack und Schnur verbinden und in Moosach auf den Zweig benutzen'); return a.join('; ')+'.'; }]},
 // ---------------- Familie: Dienstag bis Freitag
 {id:'z4a',t:'Ana, 2004',open:function(G){ return G.phase==='k4_d2' && F(G,'k4.d2.kolar') && !N(G,'z4_ana2004'); },
  s:['Frau Kolar hat von einer Probe aus München gesprochen.','Ana weiß etwas, das Mama nicht weiß.','In Giesing, bei Ana.','Zu Ana gehen und sie auf die Probe von Frau Kolar ansprechen.']},
 {id:'z4b',t:'Die Probenkarte',open:function(G){ return G.phase==='k4_d3' && no(G) && !F(G,'k4.e.sample2'); },
  s:['Frau Kolar hat eine Probenkarte geschickt.','Abgeben geht nur bei einer Behörde.','Das Generalkonsulat.','Im Generalkonsulat die Probe abgeben.']},
 {id:'z4c',t:'Ana',open:function(G){ return G.phase==='k4_d5' && !F(G,'k4.d5.ana'); },
  s:['Mala ist fort. Ana hat geschrieben.','Ana weiß Dinge über Mama, die Marko nicht weiß.','Giesing.','Zu Ana gehen und mit ihr reden.']},
 {id:'z4d',t:'Wo ist Mala? Ein Satz',open:function(G){ return P(G,['k4_d4_n','k4_d5']) && F(G,'k4.r.shared') && !N(G,'z4_zweistaedte'); },
  s:[function(G){ return G.phase==='k4_d5'?'Mala ist an keinem Ort, den man absuchen kann. Sie kommt wieder, wenn Marko etwas zu Ende denkt: Alle in der Familie sagen denselben Satz über Papa.':'Alle in der Familie sagen denselben Satz über Papa.'; },
     'Hat er für alle dasselbe bedeutet? Im Notizbuch steht dazu eine Frage: Was hieß „Nije se vratio“?',
     'Was hat Frau Kolar über die Akten von dreiundneunzig gesagt? Und wie hat Mama die Nachricht gelesen?',
     function(G){ if (!N(G,'z4_vermisst')) return (N(G,'z4_lesart')&&N(G,'z4_antrag'))?WAIT:'Was Mama aus Ružas Satz gemacht hat, steht in ihrem Suchantrag. Mama nach dem Suchdienst fragen.';
       if (!N(G,'z4_tot')) return (N(G,'z4_nachricht')&&N(G,'z4_kode'))?WAIT:'Was der Satz in Sarajevo hieß, weiß Frau Kolar. Ružas Nachricht liegt in Mamas Kiste.';
       return 'Im Notizbuch unter „Fragen“: Was hieß „Nije se vratio“? In die Lücken gehören „In München hieß es vermisst“ und „In Sarajevo hieß es tot“.'; }]},
 // ---------------- Silvester
 {id:'f4a',t:'Silvester',open:function(G){ return G.phase==='k4_fin_a' && !F(G,'k4.fin.gone'); },
  s:['Silvester bei Ana. Mama ist still.','Jeder feiert anders. Mama sieht oft zur Tür.','Um elf gießen wir Blei. Am Tisch.','Mit allen reden, wer mag; dann am Tisch Blei gießen (Tisch benutzen).']},
 {id:'f4b',t:'Wohin?',open:function(G){ return G.phase==='k4_fin_n' && !F(G,'k4.fin.trail'); },
  s:['Mama ist gegangen, als die ersten Raketen kamen.','Wo verbringt sie sonst Silvester?',{m:'Ana weiß es. Und Mala kann ihrer Spur folgen.',g:'Ana weiß es. Und ich kann ihrer Spur folgen.'},'Als Mala an der Wohnungstür der Spur folgen.']},
 {id:'f4c',t:'Zum Heim',open:function(G){ return G.phase==='k4_fin_n' && F(G,'k4.fin.trail') && !/^heim/.test(room(G)); },
  s:['Mama ist im Heim.','Haus am Bavariapark.',function(G){ return F(G,'k4.v.car')?'Mit der Nachttram, zu Fuß oder mit Davor, der es angeboten hat.':'Mit der Nachttram oder zu Fuß.'; },'Über den Stadtplan zum Haus am Bavariapark fahren.']},
 {id:'f4d',t:'Zimmer 214',open:function(G){ return G.phase==='k4_fin_n' && F(G,'k4.fin.trail') && /^heim/.test(room(G)) && !F(G,'k4.fin.talk'); },
  s:['Kevin weiß, wo sie ist.','Bei Herrn Lechner.','Zimmer 214, im Flur oben.','In Zimmer 214 gehen.']},
 {id:'f4e',t:'Das Gespräch',open:function(G){ return G.phase==='k4_fin_n' && F(G,'k4.fin.talk') && !F(G,'k4.fin.done'); },
  s:['Mama sitzt am Fenster.',{m:'Wo fängt man an?',g:'Fang bei dir an.'},
     function(G){ var n=G.flags['k4.fin.step']||0; if (n<1) return 'Bei dem, was Marko auf der Brücke erzählt hat.'; if (n<3) return 'Bei dem Satz, den Ruža geschrieben hat.'; if (n<5) return 'Bei dem, was Mama am Busfenster getan hat.'; return 'Bei dem, was Frau Kolar gefunden hat.'; },
     function(G){ var n=G.flags['k4.fin.step']||0; if (n<1) return '„Ich war dabei.“ sagen.'; if (n<3) return '„Derselbe Satz, zwei Städte“ wählen.'; if (n<5) return '„Sie hat zurückgesehen“ wählen, wenn Marko es weiß.'; return 'Mama sagen, dass sie ihn gefunden haben.'; }]},
 // ---------------- Epilog
 {id:'e4a',t:'Neujahr',open:function(G){ return G.phase==='k4_epi' && !F(G,'k4.e.done'); },
  s:['Neujahrsmorgen in Mamas Küche.','Zwei Dinge sind heute noch dran: Dragica wartet auf ein Wort aus München, und Vesna hält eine Seite frei.',function(G){ return !F(G,'k4.e.nada')?'Mama kann Dragica anrufen.':(!F(G,'k4.e.obit')?'Der Nachruf. Am Küchentisch, mit dem Notizbuch.':'Mala wartet am Fenster.'); },
     function(G){ return !F(G,'k4.e.nada')?'Mit Mama reden: „Dragica wartet auch.“':(!F(G,'k4.e.obit')?'Mit Mama reden und den Nachruf schreiben.':'Einen Moment warten.'); }]},
 // ---------------- Abende, die von selbst beginnen (der Spieler wartet nur, bis die Szene anfängt)
 {id:'x4fight',t:'Donnerstagabend',open:function(G){ return G.phase==='k4_d4_n' && !F(G,'k4.d4.fight'); },
  s:['Zwei Abschiede an einem Tag. Es wird Abend.','Mama ist zu Hause, in der Küche.','Nichts suchen.','Einen Moment warten: Der Abend beginnt von selbst.']},
 {id:'x4bridge',t:'Die Brücke',open:function(G){ return G.phase==='k4_d5_n' && !F(G,'k4.d5.bridge'); },
  s:['Mala sitzt auf dem Geländer der Hackerbrücke.',{m:'Sie ist zurück. Sie wartet, dass Marko etwas sagt.',g:'Ich warte, dass du etwas sagst.'},'Hier, auf der Brücke. Nirgendwo sonst hin.','Einen Moment warten: Das Gespräch beginnt von selbst.']},
 // ---------------- zwischen zwei Abschnitten: alles erledigt, der Wechsel kommt von selbst (96_k4_story.js, M.k4DayReady)
 {id:'x4day',t:'Der Tag geht zu Ende',open:function(G){ return P(G,['k4_pro','k4_d1','k4_d2','k4_d3','k4_d4','k4_d5']) && !!(M.k4DayReady && M.k4DayReady(G)); },
  s:[function(G){ return ({k4_pro:'Hansi hat Feierabend, Mama ist da. Es wird Abend.',k4_d1:'Für den Christtag ist alles getan.',k4_d2:'Für den Dienstag ist alles getan.',k4_d3:'Sepp ist gegangen, Gerda hat sich entschieden. Morgen ist Donnerstag.',k4_d4:'Zwei Abschiede. Es wird Abend.',k4_d5:'Ein Satz, zwei Städte. Es wird Nacht.'})[G.phase]||'Für heute ist alles getan.'; },
     'Der Rest des Tages kommt von selbst.','Nichts mehr suchen.','Einen Moment warten: Der nächste Abschnitt beginnt von selbst.']}
];
})(M);

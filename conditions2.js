// daily.workout — kiné-module deel 2: heup, dij, knie, onderbeen/enkel/voet, algemeen.
(function () {
  const add = window.CND.add;
  const RF_HIP = 'Rode vlaggen: (stress)fractuur van de collum femoris (pijn bij belasten, vooral bij lopers of osteoporose), avasculaire necrose, septische artritis, pijn gerefereerd vanuit buik, bekken of lumbale wervelkolom, maligniteit.';
  const RF_KN = 'Rode vlaggen: septische artritis (warm, rood, koorts), fractuur (Ottawa knee rules), slotklachten met onmogelijkheid tot extensie (verplaatste meniscusscheur), trombose, bij kinderen heupaandoening met gerefereerde kniepijn.';
  const RF_FT = 'Rode vlaggen: fractuur (Ottawa ankle rules), achillespeesruptuur (Thompson-test), compartimentsyndroom, trombose, infectie, neurologische oorzaak.';

  // ============ HEUP EN LIES ============
  add({ id: 'heup_oa', r: 'heu', n: 'Heupartrose', en: 'Hip osteoarthritis', t: 'OA', s: 'Liespijn en stijfheid, beperkte endorotatie. Eerste lijn: educatie, oefentherapie (kracht en neuromusculair) en gewichtsbeheer; pas daarna eventueel een prothese.', h: 'Chronisch; oefentherapie geeft verbetering na 6–12 weken.', rf: RF_HIP,
    ex: [[['bridge', [3, 12, 'd', 'p5'], 'B'], ['clam', [3, 12, 'd'], 'B'], ['walk', [1, '20m', 'd', 'talk'], 'B']],
      [['sit_stand', [3, 10, '3w', 'prog'], 'A'], ['step_up', [3, 10, '3w'], 'B'], ['hip_abd_side', [3, 12, '3w'], 'B'], ['monster', [3, 10, '3w'], 'C'], ['balance_sl', [3, '30s', 'd'], 'B']],
      [['goblet', [3, 10, '2w', 'prog'], 'B'], ['split_squat', [3, 8, '2w'], 'C'], ['bike', [1, '30m', '3w'], 'B']]],
    ev: [['Oefentherapie vermindert pijn en verbetert functie bij heupartrose.', 'A', 'Fransen e.a., 2014 (Cochrane)'], ['Oefentherapie en educatie worden als kernbehandeling aanbevolen.', 'A', 'Bannuru e.a., 2019 (OARSI-richtlijn)'], ['Het GLA:D-programma (educatie + 12 neuromusculaire sessies) verminderde pijn en pijnmedicatie.', 'B', 'Skou & Roos, 2017 (BMC Musculoskelet Disord)']] });
  add({ id: 'gtps', r: 'heu', n: 'Gluteale tendinopathie (GTPS)', en: 'Gluteal tendinopathy (GTPS)', t: 'TEND', s: 'Laterale heuppijn, pijnlijk liggen op de zij, pijn bij traplopen en staan op één been. Educatie over compressie (benen kruisen, heup laten hangen, liggen op de pijnlijke zij vermijden) plus progressieve abductorbelasting.', h: 'Verbetering in 8 weken, verder tot 1 jaar.', rf: RF_HIP,
    ex: [[['hip_abd_iso', [5, '45s', 'd', 'p3'], 'B'], ['bridge', [3, 10, 'd'], 'B']],
      [['hip_abd_side', [3, 10, '3w', 'p5,slow'], 'B'], ['step_up', [3, 10, '3w'], 'B'], ['sit_stand', [3, 10, '3w'], 'B'], ['bridge_sl', [3, 10, '3w'], 'B']],
      [['split_squat', [3, 8, '3w', 'prog'], 'C'], ['lat_lunge', [3, 8, '3w'], 'C'], ['monster', [3, 10, '3w'], 'C']],
      [['run_prog', [1, '20m', '3w'], 'D']]],
    ev: [['Educatie plus oefentherapie (LEAP-programma) was na 8 weken en 1 jaar beter dan een corticosteroïdinjectie of afwachten.', 'A', 'Mellor e.a., 2018 (BMJ, RCT)']] });
  add({ id: 'fai', r: 'heu', n: 'Femoroacetabulair impingement (FAI) en labrumletsel', en: 'Femoroacetabular impingement (FAI) and labral injury', t: 'GEN', s: 'Liespijn bij diepe flexie en rotatie bij jonge, actieve patiënten. Oefentherapie gericht op heupkracht, rompcontrole en belastingsadvies; arthroscopie gaf iets betere resultaten, maar conservatief blijft een eerste optie.', h: 'Evaluatie na 3 maanden oefentherapie.', rf: RF_HIP,
    ex: [[['bridge', [3, 12, 'd'], 'C'], ['clam', [3, 12, 'd'], 'C'], ['dead_bug', [3, 8, 'd'], 'C']],
      [['hip_abd_side', [3, 12, '3w'], 'C'], ['side_plank_k', [3, '20s', '3w'], 'C'], ['step_up', [3, 10, '3w'], 'C'], ['monster', [3, 10, '3w'], 'C']],
      [['split_squat', [3, 8, '3w'], 'C'], ['slrdl', [3, 8, '3w'], 'C'], ['copenhagen_s', [3, 8, '2w'], 'D']]],
    ev: [['Heuparthroscopie gaf na 1 jaar een klein maar significant beter resultaat dan gestructureerde kinesitherapie.', 'B', 'Griffin e.a., 2018 (Lancet, FASHIoN)'], ['Consensus: conservatieve zorg (educatie, oefentherapie) is een volwaardige eerste optie.', 'D', 'Griffin e.a., 2016 (BJSM, Warwick-consensus)']] });
  add({ id: 'lies_add', r: 'heu', n: 'Adductorgerelateerde liespijn (chronisch)', en: 'Adductor-related groin pain (long-standing)', t: 'TEND', s: 'Pijn bij de aanhechting van de adductoren, gevoelig bij knijptest. Actieve, progressieve krachttraining van adductoren en romp is effectiever dan passieve behandeling.', h: 'Terugkeer naar sport na 8–16 weken.', rf: RF_HIP + ' Liesbreuk, intra-articulaire heuppathologie.',
    ex: [[['adduct_squeeze', [5, '30s', 'd', 'p3'], 'B'], ['bridge', [3, 12, 'd'], 'C']],
      [['adduct_side', [3, 12, '3w', 'p5'], 'B'], ['copenhagen_s', [3, 8, '3w'], 'B'], ['side_plank_k', [3, '20s', '3w'], 'B'], ['lat_lunge', [3, 8, '3w'], 'C']],
      [['copenhagen', [3, 8, '3w', 'prog'], 'B'], ['hop_sl', [3, 6, '2w', 'expl'], 'D']],
      [['copenhagen', [2, 8, '2w'], 'A']]],
    ev: [['Een actief trainingsprogramma (adductoren en romp) gaf veel betere resultaten dan passieve fysiotherapie bij langdurige adductorpijn.', 'B', 'Hölmich e.a., 1999 (Lancet, RCT)'], ['Het Copenhagen-adductieprogramma verminderde de prevalentie van liesklachten bij voetballers met 41%.', 'A', 'Harøy e.a., 2019 (BJSM, RCT)'], ['Indeling van liespijn in adductor-, iliopsoas-, inguinaal- en pubisgerelateerd.', 'D', 'Weir e.a., 2015 (BJSM, Doha-consensus)']] });
  add({ id: 'iliopsoas', r: 'heu', n: 'Iliopsoasgerelateerde liespijn', en: 'Iliopsoas-related groin pain', t: 'TEND', s: 'Liespijn bij heupflexie tegen weerstand en bij rek. Progressieve heupflexorbelasting en rompcontrole.', h: '6–12 weken.', rf: RF_HIP,
    ex: [[['hip_flex_iso', [5, '30s', 'd', 'p3'], 'D'], ['dead_bug', [3, 8, 'd'], 'D']],
      [['hip_flex_band', [3, 12, '3w', 'p5'], 'D'], ['hip_flexor_str', [3, '30s', 'd'], 'D'], ['step_up', [3, 10, '3w'], 'D']],
      [['hip_flex_band', [4, 10, '3w', 'prog'], 'D'], ['lunge', [3, 10, '3w'], 'D']],
      [['run_prog', [1, '20m', '3w'], 'D']]],
    ev: [['Weinig specifiek onderzoek; volgt principes van tendinopathie en de Doha-indeling.', 'D', 'Weir e.a., 2015 (BJSM, Doha-consensus)']] });
  add({ id: 'lies_ing', r: 'heu', n: 'Inguinaalgerelateerde liespijn (sportlies)', en: 'Inguinal-related groin pain (sports hernia)', t: 'GEN', s: 'Liespijn rond het lieskanaal, verergerd door hoesten of sit-ups, zonder palpabele hernia. Eerst conservatief (romp- en heupkracht), bij falen chirurgisch advies.', h: 'Evaluatie na 6–12 weken.', rf: RF_HIP + ' Palpabele liesbreuk: verwijzen.',
    ex: [[['dead_bug', [3, 8, 'd'], 'D'], ['adduct_squeeze', [3, '10s', 'd'], 'D']],
      [['side_plank_k', [3, '20s', '3w'], 'D'], ['pallof', [3, 10, '3w'], 'D'], ['copenhagen_s', [3, 8, '3w'], 'D']],
      [['copenhagen', [3, 8, '3w'], 'D'], ['lat_lunge', [3, 8, '3w'], 'D']]],
    ev: [['Weinig vergelijkend onderzoek; conservatieve behandeling eerst, volgens consensus.', 'D', 'Weir e.a., 2015 (BJSM, Doha-consensus)']] });
  add({ id: 'prox_ham', r: 'heu', n: 'Proximale hamstringtendinopathie', en: 'Proximal hamstring tendinopathy', t: 'TEND', s: 'Diepe pijn in de bil bij zitten, sprinten en heupflexie. Vermijd compressie (lang zitten, diepe heupflexie met rek); progressieve belasting van de hamstrings van isometrisch naar zware en snelle belasting.', h: '3–6 maanden.', rf: RF_HIP + ' Ischiasirritatie (n. ischiadicus) kan samengaan.',
    ex: [[['ham_iso', [5, '45s', 'd', 'p3'], 'C'], ['bridge', [3, 10, 'd'], 'D']],
      [['ham_bridge_long', [3, 10, '3w', 'p5'], 'C'], ['rdl_db', [3, 10, '3w', 'slow'], 'C'], ['leg_curl', [3, 10, '3w'], 'C']],
      [['slrdl', [3, 8, '3w', 'prog'], 'D'], ['nordic', [3, 5, '2w'], 'D']],
      [['run_prog', [1, '20m', '3w'], 'D']]],
    ev: [['Klinische aanbeveling: compressie vermijden, isometrie, daarna progressieve belasting in steeds meer heupflexie.', 'D', 'Goom e.a., 2016 (JOSPT, klinisch commentaar)']] });
  add({ id: 'postop_tha', r: 'heu', n: 'Na totale heupprothese', en: 'After total hip replacement', t: 'POSTOP', post: 1, s: 'Vroeg mobiliseren (dag 0–1), voorzorgen volgens de chirurg en de benadering. Progressieve kracht van abductoren en extensoren, gangpatroon, trappen.', h: 'Functie verbetert sterk in 3 maanden, verder tot 1 jaar.', wk: ['0–2', '2–6', '6–12', '12+'], rf: 'Rode vlaggen: luxatie, trombose of longembolie, infectie, periprothetische fractuur.',
    ex: [[['quad_set', [3, '10s', '3d'], 'D'], ['heel_slide', [3, 10, '2d'], 'D'], ['walk', [1, '10m', '3d'], 'C']],
      [['bridge', [3, 10, 'd'], 'C'], ['hip_abd_side', [3, 10, 'd'], 'C'], ['sit_stand', [3, 10, 'd'], 'C'], ['stairs', [2, 5, 'd'], 'D']],
      [['step_up', [3, 10, '3w', 'prog'], 'C'], ['balance_sl', [3, '30s', 'd'], 'C'], ['bike', [1, '20m', '3w'], 'C']],
      [['split_squat', [3, 8, '2w'], 'D'], ['walk', [1, '30m', 'd'], 'D']]],
    ev: [['Richtlijn: bied revalidatie aan, vroeg mobiliseren en progressieve oefeningen; volg de voorzorgen van de chirurg.', 'B', 'NICE NG157, 2020']] });
  add({ id: 'heupfract', r: 'heu', n: 'Na heupfractuur (ouderen)', en: 'After hip fracture (older adults)', t: 'POSTOP', post: 1, s: 'Vroege mobilisatie en progressieve krachttraining met balans verbeteren mobiliteit. Valpreventie en botgezondheid meenemen.', h: 'Herstel van mobiliteit over 6–12 maanden.', wk: ['0–2', '2–8', '8–16', '16+'], rf: 'Rode vlaggen: delier, trombose, infectie, nieuwe val.',
    ex: [[['quad_set', [3, '10s', '3d'], 'D'], ['heel_slide', [3, 10, '2d'], 'D'], ['walk', [1, '10m', '3d'], 'C']],
      [['sit_stand', [3, 10, 'd', 'prog'], 'A'], ['bridge', [3, 10, 'd'], 'C'], ['hip_abd_side', [3, 10, 'd'], 'C']],
      [['step_up', [3, 10, '3w', 'prog'], 'A'], ['tandem', [3, '30s', 'd'], 'A'], ['balance_sl', [3, '20s', 'd'], 'A']],
      [['walk', [1, '30m', 'd'], 'B'], ['stairs', [3, 5, 'd'], 'C']]],
    ev: [['Gestructureerde oefentherapie, vooral progressieve krachttraining en balans, verbetert de mobiliteit na een heupfractuur.', 'A', 'Diong e.a., 2016 (BJSM, meta-analyse)']] });

  // ============ DIJ ============
  add({ id: 'ham_strain', r: 'dij', n: 'Hamstringletsel (acuut)', en: 'Acute hamstring strain', t: 'MUSC', s: 'Plotse pijn achter in de dij bij sprinten of rekken. Het L-protocol (Askling) met belasting in verlengde positie geeft een snellere terugkeer dan conventionele oefeningen. Preventie met Nordic hamstrings.', h: 'Terugkeer gemiddeld 3–8 weken; letsels met peesbetrokkenheid langer.', rf: 'Rode vlaggen: proximale avulsie (grote ecchymose, krachtverlies, "pop" bij heupflexie met gestrekte knie): snel verwijzen voor beeldvorming.',
    ex: [[['ham_iso', [5, '10s', 'd', 'pf'], 'C'], ['walk', [1, '15m', 'd'], 'D'], ['bridge', [3, 10, 'd', 'pf'], 'C']],
      [['askling_ext', [3, 12, '2d', 'pf'], 'B'], ['askling_div', [3, 6, 'ad', 'pf'], 'B'], ['askling_gli', [3, 4, 'ad', 'pf'], 'B'], ['ham_bridge_long', [3, 10, '3w'], 'C']],
      [['nordic', [3, 5, '2w', 'prog'], 'B'], ['slrdl', [3, 8, '3w'], 'C'], ['run_prog', [1, '20m', '3w'], 'C']],
      [['nordic', [2, 6, '2w'], 'A']]],
    ev: [['Het L-protocol (belasting in verlengde positie) gaf een kortere terugkeer naar sport dan het conventionele protocol (28 vs. 51 dagen).', 'B', 'Askling e.a., 2013 (BJSM, RCT)'], ['Het Nordic hamstringprogramma verminderde het aantal hamstringletsels bij amateurvoetballers.', 'A', 'van der Horst e.a., 2015 (Am J Sports Med, RCT)'], ['PEACE & LOVE: geen ontstekingsremmers in de vroege fase, vroeg belasten.', 'D', 'Dubois & Esculier, 2020 (BJSM)']] });
  add({ id: 'quad_strain', r: 'dij', n: 'Quadricepsletsel (rectus femoris)', en: 'Quadriceps strain (rectus femoris)', t: 'MUSC', s: 'Pijn voor in de dij bij schieten of sprinten. Progressieve belasting van de quadriceps, ook in verlengde positie (heupextensie met knieflexie).', h: '2–6 weken; centrale peesbetrokkenheid langer.', rf: 'Rode vlaggen: groot hematoom met toenemende pijn (compartiment), myositis ossificans na contusie.',
    ex: [[['quad_set', [5, '10s', 'd', 'pf'], 'D'], ['walk', [1, '15m', 'd'], 'D']],
      [['leg_ext', [3, 12, '3w', 'pf'], 'D'], ['split_squat', [3, 10, '3w'], 'D'], ['hip_flexor_str', [3, '30s', 'd', 'str'], 'D']],
      [['squat_load', [3, 8, '3w'], 'D'], ['jump_land', [3, 6, '2w'], 'D'], ['run_prog', [1, '20m', '3w'], 'D']],
      [['lunge', [3, 10, '2w'], 'D']]],
    ev: [['Weinig specifiek onderzoek; volgt de principes van spierrevalidatie (PEACE & LOVE, progressieve belasting).', 'D', 'Dubois & Esculier, 2020 (BJSM)']] });
  add({ id: 'add_strain', r: 'dij', n: 'Adductorletsel (acuut)', en: 'Acute adductor strain', t: 'MUSC', s: 'Plotse liespijn bij een splitbeweging of schot. Vroege pijnvrije isometrie, daarna progressieve adductorbelasting tot Copenhagen.', h: '2–8 weken.', rf: 'Rode vlaggen: avulsie van de peesaanhechting, liesbreuk.',
    ex: [[['adduct_squeeze', [5, '10s', 'd', 'pf'], 'C'], ['walk', [1, '15m', 'd'], 'D']],
      [['adduct_side', [3, 12, '3w', 'pf'], 'C'], ['copenhagen_s', [3, 8, '3w'], 'C'], ['lat_lunge', [3, 8, '3w'], 'D']],
      [['copenhagen', [3, 8, '3w', 'prog'], 'C'], ['hop_sl', [3, 6, '2w'], 'D']],
      [['copenhagen', [2, 8, '2w'], 'A']]],
    ev: [['Copenhagen-adductieprogramma als preventie verminderde liesklachten bij voetballers.', 'A', 'Harøy e.a., 2019 (BJSM, RCT)']] });

  // ============ KNIE ============
  add({ id: 'knie_oa', r: 'kni', n: 'Knieartrose', en: 'Knee osteoarthritis', t: 'OA', s: 'Kniepijn bij belasten, startstijfheid, crepitaties. Educatie, oefentherapie en gewichtsbeheer zijn kernbehandeling; een prothese pas als dit onvoldoende helpt.', h: 'Oefentherapie geeft effect na 6–12 weken, zolang men blijft oefenen.', rf: RF_KN,
    ex: [[['quad_set', [3, '10s', 'd'], 'B'], ['bridge', [3, 12, 'd'], 'B'], ['walk', [1, '20m', 'd', 'talk'], 'A']],
      [['sit_stand', [3, 10, '3w', 'p5,prog'], 'A'], ['step_up', [3, 10, '3w'], 'A'], ['leg_ext', [3, 12, '3w'], 'B'], ['balance_sl', [3, '30s', 'd'], 'B'], ['monster', [3, 10, '3w'], 'C']],
      [['goblet', [3, 10, '2w', 'prog'], 'B'], ['step_down', [3, 10, '2w'], 'C'], ['bike', [1, '30m', '3w'], 'B']]],
    ev: [['Oefentherapie vermindert pijn en verbetert functie bij knieartrose.', 'A', 'Fransen e.a., 2015 (Cochrane)'], ['Een prothese gevolgd door niet-chirurgische zorg gaf meer verbetering dan niet-chirurgische zorg alleen, maar ongeveer 3 op 4 in de niet-chirurgische groep hadden na 1 jaar geen operatie ondergaan.', 'A', 'Skou e.a., 2015 (NEJM)'], ['Oefentherapie, educatie en gewichtsbeheer zijn kernbehandelingen.', 'A', 'Bannuru e.a., 2019 (OARSI-richtlijn)']] });
  add({ id: 'pfp', r: 'kni', n: 'Patellofemorale pijn', en: 'Patellofemoral pain', t: 'GEN', s: 'Pijn rond of achter de knieschijf bij trappen, hurken en lang zitten. Gecombineerde heup- en knieoefeningen, educatie over belastingsmanagement; tape of voetorthesen kortdurend als ondersteuning.', h: 'Verbetering in 6–12 weken; klachten kunnen jaren aanslepen zonder behandeling.', rf: RF_KN,
    ex: [[['clam', [3, 15, 'd'], 'A'], ['hip_abd_side', [3, 12, 'd'], 'A'], ['leg_ext_iso', [5, '30s', 'd', 'p3'], 'C'], ['wall_sit', [3, '30s', 'd', 'p3'], 'C']],
      [['step_up', [3, 10, '3w', 'p3'], 'A'], ['sit_stand', [3, 10, '3w'], 'A'], ['leg_ext', [3, 12, '3w', 'prog'], 'A'], ['monster', [3, 10, '3w'], 'B'], ['bridge_sl', [3, 10, '3w'], 'B']],
      [['step_down', [3, 10, '3w'], 'B'], ['split_squat', [3, 8, '3w'], 'B'], ['run_prog', [1, '20m', '3w'], 'C']]],
    ev: [['Oefentherapie, en vooral de combinatie van heup- en knieoefeningen, wordt aanbevolen om pijn te verminderen en functie te verbeteren.', 'A', 'Crossley e.a., 2016 (BJSM, consensus); Willy e.a., 2019 (JOSPT-richtlijn)'], ['Patellatape en voetorthesen kunnen kortdurend pijn verminderen.', 'B', 'Crossley e.a., 2016']] });
  add({ id: 'pat_tend', r: 'kni', n: 'Patellatendinopathie (jumper\'s knee)', en: 'Patellar tendinopathy (jumper\'s knee)', t: 'TEND', s: 'Gelokaliseerde pijn aan de onderpool van de patella bij springen en hurken. Progressieve peesbelasting (isometrie → zwaar en traag → energie-opslag → sport).', h: 'Herstel 3–6 maanden; recidieven als de belasting te snel stijgt.', rf: RF_KN,
    ex: [[['leg_ext_iso', [5, '45s', 'd', 'iso70,p3'], 'B'], ['spanish', [5, '45s', 'd', 'p3'], 'C']],
      [['leg_ext', [4, 8, '3w', 'hsr,p5'], 'B'], ['squat_load', [4, 8, '3w', 'hsr,p5'], 'B'], ['split_squat', [3, 8, '3w', 'hsr'], 'B'], ['decline_squat', [3, 15, 'd', 'ecc,p5'], 'B']],
      [['jump_land', [3, 8, '2w', 'expl'], 'C'], ['pogo', [3, 20, '2w'], 'C'], ['hop_sl', [3, 6, '2w'], 'D']],
      [['squat_load', [3, 6, '2w', 'prog'], 'D']]],
    ev: [['Zware, trage weerstandstraining (HSR) gaf even goede of betere resultaten dan excentrische training, met meer patiënttevredenheid.', 'B', 'Kongsgaard e.a., 2009 (Scand J Med Sci Sports, RCT)'], ['Isometrische contracties (5 × 45 s aan ±70%) gaven directe pijnreductie bij patellatendinopathie.', 'C', 'Rio e.a., 2015 (BJSM)'], ['Een progressief peesbelastend programma gaf betere resultaten dan excentrische training op 24 weken.', 'B', 'Breda e.a., 2021 (BJSM, RCT)']] });
  add({ id: 'quad_tend', r: 'kni', n: 'Quadricepstendinopathie', en: 'Quadriceps tendinopathy', t: 'TEND', s: 'Pijn aan de bovenpool van de patella. Principes zoals bij patellatendinopathie.', h: '3–6 maanden.', rf: RF_KN,
    ex: [[['leg_ext_iso', [5, '45s', 'd', 'p3'], 'D']],
      [['leg_ext', [4, 8, '3w', 'hsr'], 'D'], ['squat_load', [4, 8, '3w', 'hsr'], 'D']],
      [['jump_land', [3, 8, '2w'], 'D']],
      [['squat_load', [3, 6, '2w'], 'D']]],
    ev: [['Weinig specifiek onderzoek; principes van patellatendinopathie worden toegepast.', 'D', 'Expertopinie']] });
  add({ id: 'itbs', r: 'kni', n: 'Iliotibiaal-bandsyndroom', en: 'Iliotibial band syndrome', t: 'TEND', s: 'Laterale kniepijn bij lopers en fietsers, vaak na een vaste afstand. Belastingsaanpassing (bv. tempo, bergaf), heupkracht, geleidelijke opbouw.', h: '6–12 weken.', rf: RF_KN + ' Laterale meniscus of LCL uitsluiten.',
    ex: [[['clam', [3, 15, 'd'], 'C'], ['hip_abd_side', [3, 12, 'd'], 'C']],
      [['monster', [3, 10, '3w'], 'C'], ['bridge_sl', [3, 10, '3w'], 'C'], ['step_down', [3, 10, '3w'], 'C'], ['side_plank', [3, '20s', '3w'], 'D']],
      [['split_squat', [3, 8, '3w'], 'D'], ['hop_sl', [3, 6, '2w'], 'D']],
      [['run_prog', [1, '30m', '3w'], 'D']]],
    ev: [['Beperkt bewijs; belastingsmanagement en heupkracht worden aanbevolen in klinische reviews.', 'C', 'Baker & Fredericson, 2016 (Phys Med Rehabil Clin N Am)']] });
  add({ id: 'vkb_cons', r: 'kni', n: 'Voorste kruisbandruptuur (conservatief of vóór beslissing)', en: 'ACL rupture (non-operative or before decision)', t: 'LIG', s: 'Een gestructureerde revalidatie met optionele uitgestelde reconstructie gaf even goede resultaten als vroege reconstructie; veel patiënten hebben geen operatie nodig. Copers vs. non-copers bepalen.', h: 'Revalidatie 3–6 maanden; terugkeer naar pivoterende sport ten vroegste na 9 maanden en criteria-gebaseerd.', rf: RF_KN + ' Bijkomende letsels: verplaatste meniscusscheur (slot), multiligamentair letsel.',
    ex: [[['quad_set', [3, '10s', '3d'], 'B'], ['heel_slide', [3, 10, '2d'], 'C'], ['slr', [3, 12, 'd'], 'C'], ['bike', [1, '15m', 'd'], 'C']],
      [['leg_ext', [3, 12, '3w', 'prog'], 'B'], ['squat_load', [3, 10, '3w'], 'B'], ['leg_curl', [3, 10, '3w'], 'B'], ['balance_sl', [3, '30s', 'd'], 'B'], ['step_down', [3, 10, '3w'], 'B']],
      [['jump_land', [3, 8, '2w'], 'B'], ['hop_sl', [3, 6, '2w'], 'B'], ['lat_lunge', [3, 8, '2w'], 'C']],
      [['hop_sl', [3, 8, '2w', 'expl'], 'B'], ['nordic', [2, 6, '2w'], 'B']]],
    ev: [['Revalidatie met optionele uitgestelde reconstructie gaf na 2 en 5 jaar dezelfde resultaten als vroege reconstructie; ongeveer de helft had nooit een operatie nodig.', 'A', 'Frobell e.a., 2010 (NEJM) en 2013 (BMJ), KANON'], ['Terugkeer naar sport na 9 maanden of later en na het behalen van criteria verlaagde het risico op een nieuw knieletsel sterk.', 'B', 'Grindem e.a., 2016 (BJSM, Delaware-Oslo cohort)']] });
  add({ id: 'vkb_preop', r: 'kni', n: 'Prehabilitatie vóór VKB-reconstructie', en: 'Prehabilitation before ACL reconstruction', t: 'PREOP', pre: 1, s: 'Voor de operatie: zwelling weg, volledige extensie, sterke quadriceps en goede neuromusculaire controle. Een uitgebreide preoperatieve revalidatie verbetert de uitkomst na 2 jaar.', h: 'Doorgaans 4–6 weken of langer.', rf: RF_KN,
    ex: [[['quad_set', [3, '10s', '3d'], 'B'], ['prone_hang', [3, '2m', '2d'], 'C'], ['heel_slide', [3, 10, '2d'], 'C'], ['bike', [1, '15m', 'd'], 'C']],
      [['leg_ext', [3, 10, '3w', 'prog'], 'B'], ['squat_load', [3, 8, '3w'], 'B'], ['leg_curl', [3, 10, '3w'], 'B'], ['step_down', [3, 10, '3w'], 'B'], ['balance_sl', [3, '30s', 'd'], 'B']]],
    ev: [['Een uitgebreide preoperatieve revalidatie (Delaware-Oslo) gaf na 2 jaar betere knie-functie dan zonder.', 'B', 'Failla e.a., 2016 (Am J Sports Med)'], ['Evidence statement: preoperatief volledige ROM, geen zwelling en goede quadricepskracht.', 'B', 'van Melick e.a., 2016 (BJSM)']] });
  add({ id: 'vkb_postop', r: 'kni', n: 'Na VKB-reconstructie', en: 'After ACL reconstruction', t: 'POSTOP', post: 1, s: 'Criteria-gebaseerde revalidatie: vroeg volledige extensie en quadricepsactivatie, progressieve kracht (open keten vanaf ±4 weken in beperkt bereik), neuromusculaire training, en terugkeer naar sport ten vroegste na 9 maanden met een testbatterij.', h: 'Graftrijping tot 12 maanden; terugkeer naar pivoterende sport ≥ 9 maanden.', wk: ['0–2', '2–12', '12–24', '24–40+'], rf: 'Rode vlaggen: infectie, trombose, cyclopsletsel (extensieverlies), arthrofibrose, nieuwe instabiliteit.',
    ex: [[['quad_set', [3, '10s', '3d'], 'B'], ['slr', [3, 10, '2d'], 'C'], ['heel_slide', [3, 10, '2d'], 'C'], ['prone_hang', [3, '2m', '2d'], 'C']],
      [['leg_ext', [3, 12, '3w', 'prog'], 'B'], ['squat_bw', [3, 12, '3w'], 'B'], ['bridge', [3, 12, '3w'], 'C'], ['balance_sl', [3, '30s', 'd'], 'B'], ['bike', [1, '20m', '3w'], 'C']],
      [['squat_load', [4, 8, '3w', 'prog'], 'B'], ['split_squat', [3, 8, '3w'], 'B'], ['leg_curl', [3, 10, '3w'], 'B'], ['step_down', [3, 10, '3w'], 'B'], ['run_prog', [1, '20m', '3w'], 'C']],
      [['jump_land', [3, 8, '2w'], 'B'], ['hop_sl', [3, 6, '2w'], 'B'], ['lat_lunge', [3, 8, '2w'], 'C'], ['nordic', [2, 6, '2w'], 'B']]],
    ev: [['Evidence statement: criteria-gebaseerde revalidatie; open-ketenoefeningen vanaf ±4 weken in een beperkt bereik zijn veilig; neuromusculaire training toevoegen.', 'B', 'van Melick e.a., 2016 (BJSM)'], ['Elke maand later terugkeren tot 9 maanden verminderde het risico op een nieuw letsel met ±51%; het behalen van RTS-criteria verlaagde het risico sterk.', 'B', 'Grindem e.a., 2016 (BJSM)']] });
  add({ id: 'men_degen', r: 'kni', n: 'Degeneratieve meniscusscheur', en: 'Degenerative meniscal tear', t: 'OA', s: 'Bij middelbare leeftijd, zonder slot. Oefentherapie is eerste keus; arthroscopische partiële meniscectomie geeft geen meerwaarde.', h: 'Verbetering na 12 weken oefentherapie.', rf: RF_KN,
    ex: [[['quad_set', [3, '10s', 'd'], 'B'], ['bridge', [3, 12, 'd'], 'B'], ['bike', [1, '15m', 'd'], 'B']],
      [['leg_ext', [3, 12, '3w', 'prog'], 'B'], ['sit_stand', [3, 10, '3w'], 'B'], ['step_up', [3, 10, '3w'], 'B'], ['balance_sl', [3, '30s', 'd'], 'B']],
      [['squat_load', [3, 10, '2w'], 'B'], ['step_down', [3, 10, '2w'], 'C']]],
    ev: [['Een oefenprogramma van 12 weken was even effectief als arthroscopische partiële meniscectomie en gaf meer kracht.', 'A', 'Kise e.a., 2016 (BMJ, RCT)'], ['Arthroscopische partiële meniscectomie was niet beter dan placebochirurgie.', 'A', 'Sihvonen e.a., 2013 (NEJM)'], ['Sterke aanbeveling tegen arthroscopie bij degeneratieve knieaandoeningen.', 'A', 'Siemieniuk e.a., 2017 (BMJ Rapid Recommendation)']] });
  add({ id: 'men_hecht', r: 'kni', n: 'Na meniscushechting', en: 'After meniscal repair', t: 'POSTOP', post: 1, s: 'Beperkingen van de chirurg voor belasting en flexie (vaak geen belaste diepe flexie in de eerste 6–12 weken). Daarna progressieve kracht en neuromusculaire training.', h: 'Terugkeer naar sport meestal na 4–6 maanden.', wk: ['0–4', '4–8', '8–16', '16+'], rf: 'Rode vlaggen: infectie, trombose, slotklachten (herscheur).',
    ex: [[['quad_set', [3, '10s', '3d'], 'D'], ['slr', [3, 10, '2d'], 'D'], ['heel_slide', [3, 10, '2d', 'pf'], 'D']],
      [['leg_ext', [3, 12, '3w'], 'D'], ['bridge', [3, 12, '3w'], 'D'], ['balance_sl', [3, '30s', 'd'], 'D']],
      [['squat_bw', [3, 12, '3w'], 'D'], ['step_up', [3, 10, '3w'], 'D'], ['leg_curl', [3, 10, '3w'], 'D']],
      [['jump_land', [3, 8, '2w'], 'D'], ['run_prog', [1, '20m', '3w'], 'D']]],
    ev: [['Er is weinig vergelijkend onderzoek naar protocollen; volg het protocol van de chirurg.', 'D', 'Expertopinie']] });
  add({ id: 'mcl', r: 'kni', n: 'Mediaal collateraal bandletsel (graad I–II)', en: 'Medial collateral ligament injury (grade I–II)', t: 'LIG', s: 'Valgustrauma met mediale kniepijn. Conservatief met functionele brace bij graad II, vroeg bewegen en progressieve belasting.', h: 'Graad I: 1–3 weken; graad II: 3–6 weken; graad III: 6–12 weken.', rf: RF_KN + ' Bijkomend VKB-letsel of graad III met instabiliteit in extensie.',
    ex: [[['quad_set', [3, '10s', '2d'], 'D'], ['heel_slide', [3, 10, '2d'], 'D'], ['bike', [1, '15m', 'd'], 'D']],
      [['leg_ext', [3, 12, '3w'], 'D'], ['squat_bw', [3, 12, '3w'], 'D'], ['balance_sl', [3, '30s', 'd'], 'D']],
      [['lat_lunge', [3, 8, '3w'], 'D'], ['hop_sl', [3, 6, '2w'], 'D']],
      [['jump_land', [3, 8, '2w'], 'D']]],
    ev: [['Conservatieve behandeling van geïsoleerde graad I–II MCL-letsels geeft goede resultaten; bewijs vooral uit cohortstudies.', 'C', 'Expertopinie en cohortstudies']] });
  add({ id: 'pat_lux', r: 'kni', n: 'Patellaluxatie (eerste episode)', en: 'Patellar dislocation (first episode)', t: 'INSTL', s: 'Meestal conservatief na een eerste luxatie zonder osteochondraal fragment. Quadriceps- en heupkracht, neuromusculaire controle, eventueel brace.', h: 'Terugkeer naar sport na 6–12 weken; recidiefrisico hoger bij jonge leeftijd en anatomische factoren.', rf: RF_KN + ' Osteochondraal fragment of hemartros: beeldvorming.',
    ex: [[['quad_set', [3, '10s', '3d'], 'C'], ['slr', [3, 12, 'd'], 'C'], ['clam', [3, 12, 'd'], 'C']],
      [['leg_ext', [3, 12, '3w'], 'C'], ['step_up', [3, 10, '3w'], 'C'], ['hip_abd_side', [3, 12, '3w'], 'C'], ['balance_sl', [3, '30s', 'd'], 'C']],
      [['step_down', [3, 10, '3w'], 'C'], ['split_squat', [3, 8, '3w'], 'C'], ['jump_land', [3, 6, '2w'], 'D']],
      [['hop_sl', [3, 6, '2w'], 'D']]],
    ev: [['Chirurgie verminderde het recidiefrisico na een eerste luxatie, maar de kwaliteit van het bewijs is laag; conservatieve behandeling blijft gangbaar.', 'B', 'Smith e.a., 2015 (Cochrane)']] });
  add({ id: 'osgood', r: 'kni', n: 'Osgood-Schlatter', en: 'Osgood-Schlatter disease', t: 'TEND', s: 'Apofysitis van de tuberositas tibiae bij adolescente sporters. Activiteitsaanpassing op basis van pijn, daarna geleidelijke opbouw van kniebelasting en terugkeer naar sport.', h: 'Meestal goed binnen 12 weken met een gestructureerde aanpak; verdwijnt bij sluiten van de groeischijf.', rf: RF_KN + ' Avulsiefractuur bij acute pijn na springen.',
    ex: [[['leg_ext_iso', [5, '30s', 'd', 'p3'], 'C'], ['bridge', [3, 12, 'd'], 'C']],
      [['wall_sit', [3, '30s', 'd'], 'C'], ['leg_ext', [3, 12, '3w'], 'C'], ['step_up', [3, 10, '3w'], 'C'], ['hip_abd_side', [3, 12, '3w'], 'C']],
      [['squat_bw', [3, 12, '3w'], 'C'], ['jump_land', [3, 6, '2w'], 'C']],
      [['run_prog', [1, '20m', '3w'], 'C']]],
    ev: [['Activiteitsaanpassing gevolgd door progressieve knieoefeningen en geleidelijke terugkeer gaf na 12 weken bij veel adolescenten herstel.', 'C', 'Rathleff e.a., 2020 (Orthop J Sports Med, cohort)']] });
  add({ id: 'tka_preop', r: 'kni', n: 'Prehabilitatie vóór knie- of heupprothese', en: 'Prehabilitation before knee or hip replacement', t: 'PREOP', pre: 1, s: 'Kracht, mobiliteit en conditie vóór de operatie. Verbetert pijn en functie vóór de operatie en geeft een vlotter vroeg herstel.', h: '4–8 weken voor de operatie.', rf: RF_KN,
    ex: [[['quad_set', [3, '10s', 'd'], 'B'], ['heel_slide', [3, 10, 'd'], 'C'], ['bike', [1, '15m', 'd'], 'B']],
      [['sit_stand', [3, 10, '3w', 'prog'], 'B'], ['leg_ext', [3, 12, '3w'], 'B'], ['step_up', [3, 10, '3w'], 'B'], ['bridge', [3, 12, '3w'], 'B'], ['balance_sl', [3, '30s', 'd'], 'C']]],
    ev: [['Prehabilitatie verbeterde pijn en functie vóór de operatie en gaf een kleine verbetering in het vroege herstel na knie- en heupprothese.', 'B', 'Moyer e.a., 2017 (JBJS Rev, meta-analyse)']] });
  add({ id: 'tka_postop', r: 'kni', n: 'Na totale knieprothese', en: 'After total knee replacement', t: 'POSTOP', post: 1, s: 'Vroeg mobiliseren, extensie en flexie (doel ≥ 110°) winnen, progressieve quadricepskracht. Krachtverlies van de quadriceps is de grootste beperking.', h: 'Functie verbetert sterk in 3 maanden, verder tot 1 jaar.', wk: ['0–2', '2–6', '6–12', '12+'], rf: 'Rode vlaggen: infectie, trombose of longembolie, wondproblemen, arthrofibrose (flexie < 90° na 6 weken).',
    ex: [[['quad_set', [3, '10s', '3d'], 'C'], ['heel_slide', [3, 10, '3d'], 'C'], ['prone_hang', [3, '2m', '2d'], 'D'], ['walk', [1, '10m', '3d'], 'C']],
      [['slr', [3, 12, 'd'], 'C'], ['sit_stand', [3, 10, 'd'], 'C'], ['bike', [1, '15m', 'd'], 'C'], ['leg_ext', [3, 12, '3w'], 'C']],
      [['step_up', [3, 10, '3w', 'prog'], 'B'], ['balance_sl', [3, '30s', 'd'], 'C'], ['squat_bw', [3, 10, '3w'], 'C']],
      [['step_down', [3, 10, '2w'], 'C'], ['walk', [1, '30m', 'd'], 'C']]],
    ev: [['Kinesitherapie met oefeningen gaf op korte termijn kleine tot matige verbeteringen in functie en bewegingsbereik na een knieprothese.', 'B', 'Artz e.a., 2015 (BMC Musculoskelet Disord, SR)'], ['Richtlijn: bied revalidatie aan na gewrichtsvervanging.', 'B', 'NICE NG157, 2020']] });

  // ============ ONDERBEEN, ENKEL EN VOET ============
  add({ id: 'ach_mid', r: 'voe', n: 'Midportion achillestendinopathie', en: 'Mid-portion Achilles tendinopathy', t: 'TEND', s: 'Pijn en verdikking 2–6 cm boven de hiel, ochtendstijfheid. Progressieve kuitbelasting (excentrisch of zwaar en traag) met het pijnmonitoringmodel; geen volledige rust.', h: 'Verbetering na 12 weken; volledige adaptatie 6–12 maanden.', rf: RF_FT,
    ex: [[['calf_iso', [5, '45s', 'd', 'p3'], 'C'], ['calf_bil', [3, 15, 'd', 'p5'], 'B']],
      [['heel_drop', [3, 15, '2d', 'p5,ecc'], 'A'], ['heel_drop_bent', [3, 15, '2d', 'p5,ecc'], 'A'], ['calf_sl', [4, 8, '3w', 'hsr,p5'], 'A'], ['calf_seated', [4, 8, '3w', 'hsr'], 'B']],
      [['pogo', [3, 20, '2w'], 'C'], ['skip_rope', [3, '1m', '2w'], 'C'], ['hop_sl', [3, 8, '2w'], 'C']],
      [['run_prog', [1, '30m', '3w'], 'B'], ['calf_sl', [3, 8, '2w', 'prog'], 'B']]],
    ev: [['Zware excentrische kuittraining (3 × 15, 2× per dag, 12 weken) verminderde pijn sterk.', 'B', 'Alfredson e.a., 1998 (Am J Sports Med)'], ['Zware, trage weerstandstraining was even effectief als excentrische training met betere therapietrouw.', 'B', 'Beyer e.a., 2015 (Am J Sports Med, RCT)'], ['Doorgaan met lopen met het pijnmonitoringmodel gaf dezelfde resultaten als actieve rust.', 'B', 'Silbernagel e.a., 2007 (Am J Sports Med, RCT)'], ['Richtlijn: progressieve belastingsoefeningen zijn de eerste behandeling.', 'A', 'Martin e.a., 2018 (JOSPT-richtlijn)']] });
  add({ id: 'ach_ins', r: 'voe', n: 'Insertie-achillestendinopathie', en: 'Insertional Achilles tendinopathy', t: 'TEND', s: 'Pijn op de aanhechting aan de calcaneus. Vermijd compressie in dorsaalflexie: excentrische belasting tot vloerniveau, hielverhoging tijdelijk.', h: '3–6 maanden of langer.', rf: RF_FT + ' Haglund-deformiteit, retrocalcaneale bursitis, systemische artritis (spondyloartritis).',
    ex: [[['calf_iso', [5, '45s', 'd', 'p3'], 'D'], ['calf_bil', [3, 15, 'd', 'p5'], 'D']],
      [['heel_drop_floor', [3, 15, 'd', 'p5,ecc'], 'C'], ['calf_seated', [4, 8, '3w', 'hsr'], 'D'], ['calf_sl', [3, 10, '3w'], 'D']],
      [['pogo', [3, 15, '2w'], 'D'], ['skip_rope', [3, '1m', '2w'], 'D']],
      [['run_prog', [1, '30m', '3w'], 'D']]],
    ev: [['Excentrische training zonder dorsaalflexie (tot vloerniveau) verminderde pijn bij insertietendinopathie.', 'C', 'Jonsson e.a., 2008 (BJSM)'], ['Richtlijn: belastingsoefeningen, aangepast om compressie te beperken.', 'B', 'Martin e.a., 2018 (JOSPT-richtlijn)']] });
  add({ id: 'ach_rupt', r: 'voe', n: 'Achillespeesruptuur (functioneel conservatief of na hechting)', en: 'Achilles tendon rupture (functional non-operative or after repair)', t: 'POSTOP', post: 1, s: 'Functionele revalidatie met vroege belasting in een loopschoen met hielwiggen. Conservatief en operatief geven vergelijkbare functie; chirurgie verlaagt het herscheurrisico licht.', h: 'Pees verlengt makkelijk in de eerste 12 weken: geen rek in dorsaalflexie. Terugkeer naar sport na 6–12 maanden.', wk: ['0–2', '2–8', '8–16', '16+'], rf: 'Rode vlaggen: trombose (hoog risico), herscheur, wondproblemen na chirurgie.',
    ex: [[['ankle_rom', [2, 10, 'd', 'pf'], 'D'], ['quad_set', [3, '10s', 'd'], 'D'], ['hip_abd_side', [3, 12, 'd'], 'D']],
      [['calf_seated', [3, 15, 'd'], 'C'], ['inv_band', [3, 15, 'd'], 'D'], ['ev_band', [3, 15, 'd'], 'D'], ['bike', [1, '15m', 'd'], 'D']],
      [['calf_bil', [3, 15, '3w', 'prog'], 'C'], ['calf_sl', [3, 10, '3w'], 'C'], ['balance_sl', [3, '30s', 'd'], 'C']],
      [['pogo', [3, 20, '2w'], 'D'], ['run_prog', [1, '20m', '3w'], 'D']]],
    ev: [['Met functionele revalidatie gaven conservatieve en operatieve behandeling vergelijkbare resultaten.', 'A', 'Willits e.a., 2010 (J Bone Joint Surg Am, RCT)'], ['Chirurgie verminderde het herscheurrisico (± 2,3% vs. 3,9%) maar gaf meer complicaties.', 'A', 'Ochen e.a., 2019 (BMJ, meta-analyse)']] });
  add({ id: 'enkel_lat', r: 'voe', n: 'Laterale enkelverstuiking (acuut)', en: 'Acute lateral ankle sprain', t: 'LIG', s: 'Inversietrauma. Functionele behandeling (brace of tape) met vroege belasting en oefentherapie; geen gipsimmobilisatie bij graad I–II. Neuromusculaire training voorkomt recidieven.', h: 'Ligamentgenezing 6–12 weken; terugkeer naar sport vaak na 1–6 weken.', rf: RF_FT + ' Syndesmoseletsel (pijn hoger, squeeze-test), osteochondraal letsel bij aanhoudende diepe pijn.',
    ex: [[['ankle_rom', [3, 10, '3d', 'pf'], 'B'], ['walk', [1, '10m', '2d'], 'B'], ['calf_bil', [2, 15, 'd', 'pf'], 'C']],
      [['ev_band', [3, 15, 'd', 'prog'], 'B'], ['inv_band', [3, 15, 'd'], 'B'], ['calf_sl', [3, 12, '3w'], 'B'], ['balance_sl', [3, '30s', 'd'], 'A']],
      [['star_ex', [3, 6, '3w'], 'B'], ['hop_sl', [3, 6, '3w'], 'B'], ['lat_lunge', [3, 8, '3w'], 'C']],
      [['balance_sl', [3, '30s', '3w'], 'A'], ['hop_sl', [3, 8, '2w', 'expl'], 'B']]],
    ev: [['Richtlijn: functionele behandeling (brace/tape) en oefentherapie; geen rigide immobilisatie.', 'A', 'Vuurberg e.a., 2018 (BJSM, richtlijn)'], ['Een onbegeleid thuisprogramma van 8 weken met balansoefeningen na een verstuiking verminderde het recidiefrisico.', 'A', 'Hupperets e.a., 2009 (BMJ, RCT)'], ['Oefentherapie vermindert recidieven en verbetert functie.', 'A', 'Doherty e.a., 2017 (BJSM, SR)']] });
  add({ id: 'enkel_chron', r: 'voe', n: 'Chronische enkelinstabiliteit', en: 'Chronic ankle instability', t: 'INSTL', s: 'Herhaalde verstuikingen en een gevoel van doorzakken. Neuromusculaire training, kracht (evertoren, kuit) en balans gedurende minstens 6 weken.', h: 'Verbetering in 4–6 weken training.', rf: RF_FT,
    ex: [[['balance_sl', [3, '30s', 'd'], 'A'], ['ev_band', [3, 15, 'd'], 'B'], ['ankle_rom', [2, 10, 'd'], 'C']],
      [['star_ex', [3, 6, '3w'], 'A'], ['calf_sl', [3, 12, '3w'], 'B'], ['inv_band', [3, 15, '3w'], 'B']],
      [['hop_sl', [3, 8, '3w'], 'B'], ['lat_lunge', [3, 8, '3w'], 'C']],
      [['hop_sl', [3, 8, '2w', 'expl'], 'B']]],
    ev: [['Neuromusculaire en balanstraining verbetert functie en vermindert recidieven bij chronische enkelinstabiliteit.', 'A', 'Doherty e.a., 2017 (BJSM, SR)']] });
  add({ id: 'syndesmose', r: 'voe', n: 'Syndesmoseletsel (hoge enkelverstuiking)', en: 'Syndesmotic injury (high ankle sprain)', t: 'LIG', s: 'Externe rotatie of dorsaalflexietrauma. Stabiele letsels conservatief met bescherming en geleidelijke belasting; instabiel: verwijzen.', h: 'Duidelijk langer herstel dan een laterale verstuiking: vaak 6–12 weken.', rf: RF_FT + ' Instabiele syndesmose op beeldvorming: chirurgisch advies.',
    ex: [[['ankle_rom', [2, 10, 'd', 'pf'], 'D'], ['quad_set', [3, '10s', 'd'], 'D']],
      [['calf_bil', [3, 15, '3w'], 'D'], ['ev_band', [3, 15, 'd'], 'D'], ['balance_sl', [3, '30s', 'd'], 'D']],
      [['calf_sl', [3, 12, '3w'], 'D'], ['star_ex', [3, 6, '3w'], 'D']],
      [['hop_sl', [3, 6, '2w'], 'D']]],
    ev: [['Weinig vergelijkend onderzoek; behandeling volgens stabiliteit en expertopinie.', 'D', 'Expertopinie']] });
  add({ id: 'plant_heel', r: 'voe', n: 'Plantaire hielpijn (fasciopathie)', en: 'Plantar heel pain (plantar fasciopathy)', t: 'TEND', s: 'Pijn onder de hiel bij de eerste stappen \'s ochtends. Educatie, rek van de fascia en kuit, zware hielheffingen met handdoek onder de tenen, tape of inlegzolen kortdurend.', h: 'Meestal verbetering binnen 6–12 maanden; oefentherapie versnelt dit.', rf: RF_FT + ' Stressfractuur calcaneus, neuropathie (Baxter), systemische artritis.',
    ex: [[['calf_bil', [3, 12, 'd', 'p5'], 'C'], ['short_foot', [3, '10s', 'd'], 'C']],
      [['calf_towel', [3, 12, 'ad', 'hsr,p5'], 'B'], ['calf_seated', [3, 12, '3w'], 'C'], ['toe_yoga', [2, 10, 'd'], 'D']],
      [['calf_towel', [4, 8, 'ad', 'prog'], 'B'], ['pogo', [3, 15, '2w'], 'D']],
      [['run_prog', [1, '30m', '3w'], 'D']]],
    ev: [['Zware hielheffingen met een handdoek onder de tenen (om de dag) gaven na 3 maanden een betere functie dan alleen rekken.', 'B', 'Rathleff e.a., 2015 (Scand J Med Sci Sports, RCT)'], ['Richtlijn: manuele therapie, rek, tape, inlegzolen en educatie worden aanbevolen.', 'A', 'Koc e.a., 2023 (JOSPT-richtlijn hielpijn)']] });
  add({ id: 'mtss', r: 'voe', n: 'Mediaal tibiaal stresssyndroom (shin splints)', en: 'Medial tibial stress syndrome (shin splints)', t: 'GEN', s: 'Diffuse pijn langs de mediale tibiarand bij lopen. Belastingsaanpassing en geleidelijke opbouw; kuit- en heupkracht. Geen enkele behandeling is duidelijk superieur.', h: 'Weken tot maanden.', rf: RF_FT + ' Stressfractuur (gelokaliseerde, puntige pijn, nachtpijn), compartimentsyndroom.',
    ex: [[['calf_bil', [3, 15, 'd'], 'C'], ['tib_raise', [3, 15, 'd'], 'D'], ['bike', [1, '20m', '3w'], 'D']],
      [['calf_sl', [3, 12, '3w', 'prog'], 'D'], ['calf_seated', [3, 12, '3w'], 'D'], ['hip_abd_side', [3, 12, '3w'], 'D']],
      [['pogo', [3, 20, '2w'], 'D'], ['run_prog', [1, '20m', '3w'], 'C']]],
    ev: [['Geen enkele interventie was duidelijk effectiever; belastingsaanpassing en geleidelijke opbouw zijn de basis.', 'C', 'Winters e.a., 2013 (Sports Med, SR)']] });
  add({ id: 'stressfract', r: 'voe', n: 'Botstressletsel (laag risico: bv. metatarsaal, posteromediale tibia)', en: 'Bone stress injury (low risk: e.g. metatarsal, posteromedial tibia)', t: 'FRACT', s: 'Belastingsgebonden puntpijn op bot. Relatieve rust tot pijnvrij wandelen, daarna gefaseerde terugkeer naar lopen; energietekort (RED-S) en botgezondheid nagaan.', h: 'Laag risico: terugkeer naar lopen na 6–12 weken.', rf: RF_FT + ' Hoogrisicolocaties (collum femoris, anterieure tibia, naviculare, basis MT5): verwijzen. Signalen van RED-S.',
    ex: [[['bike', [1, '20m', '3w', 'pf'], 'D'], ['hip_abd_side', [3, 12, '3w'], 'D'], ['calf_seated', [3, 12, '3w', 'pf'], 'D']],
      [['calf_bil', [3, 15, '3w'], 'D'], ['walk', [1, '30m', 'd'], 'D'], ['split_squat', [3, 8, '3w'], 'D']],
      [['run_prog', [1, '20m', '3w'], 'C'], ['pogo', [3, 15, '2w'], 'D'], ['calf_sl', [3, 10, '3w'], 'D']]],
    ev: [['Klinische aanbeveling: indeling naar risico, relatieve rust, gefaseerde terugkeer naar lopen en aandacht voor energiebeschikbaarheid.', 'C', 'Warden e.a., 2014 (JOSPT)']] });
  add({ id: 'kuit_strain', r: 'voe', n: 'Kuitspierletsel (gastrocnemius of soleus)', en: 'Calf muscle strain (gastrocnemius or soleus)', t: 'MUSC', s: 'Plotse pijn in de kuit bij afzetten. Vroege pijnvrije belasting, daarna progressieve kuitkracht met gestrekte (gastrocnemius) en gebogen knie (soleus).', h: '2–6 weken; soleusletsels duren vaak langer.', rf: 'Rode vlaggen: trombose (zwelling, warmte, geen trauma), achillespeesruptuur.',
    ex: [[['ankle_rom', [3, 10, 'd', 'pf'], 'D'], ['calf_iso', [5, '20s', 'd', 'pf'], 'D'], ['walk', [1, '10m', 'd'], 'D']],
      [['calf_bil', [3, 15, 'd'], 'D'], ['calf_seated', [3, 15, 'd'], 'D'], ['bike', [1, '15m', 'd'], 'D']],
      [['calf_sl', [3, 12, '3w', 'prog'], 'D'], ['pogo', [3, 15, '2w'], 'D'], ['run_prog', [1, '20m', '3w'], 'D']],
      [['skip_rope', [3, '1m', '2w'], 'D']]],
    ev: [['Weinig specifiek onderzoek; volgt PEACE & LOVE en progressieve belasting.', 'D', 'Dubois & Esculier, 2020 (BJSM)']] });
  add({ id: 'ptt', r: 'voe', n: 'Tibialis posterior-disfunctie (stadium I–II)', en: 'Posterior tibial tendon dysfunction (stage I–II)', t: 'TEND', s: 'Mediale enkelpijn en afvlakkend voetgewelf. Orthese plus progressieve concentrische en excentrische tibialis posterior-training.', h: '10–12 weken.', rf: RF_FT + ' Progressieve, rigide platvoet (stadium III–IV): verwijzen.',
    ex: [[['inv_band', [3, 15, 'd', 'p3'], 'B'], ['short_foot', [3, '10s', 'd'], 'C']],
      [['inv_band', [3, 15, 'd', 'prog'], 'B'], ['calf_bil', [3, 15, '3w'], 'B'], ['calf_sl', [3, 10, '3w'], 'C']],
      [['balance_sl', [3, '30s', 'd'], 'D'], ['star_ex', [3, 6, '3w'], 'D']],
      [['walk', [1, '30m', 'd'], 'D']]],
    ev: [['Orthese plus excentrische en concentrische oefeningen gaven minder pijn en betere functie.', 'B', 'Kulig e.a., 2009 (Phys Ther, RCT)']] });
  add({ id: 'enkel_fract', r: 'voe', n: 'Enkelfractuur (na immobilisatie of osteosynthese)', en: 'Ankle fracture (after immobilisation or fixation)', t: 'FRACT', s: 'Na gips of operatie. Actieve ROM, gangpatroon herstellen, kuitkracht en balans. Een gestructureerd oefenprogramma na immobilisatie is zinvol.', h: 'Consolidatie 6–8 weken; functie verbetert tot 1 jaar.', rf: RF_FT + ' Complex regionaal pijnsyndroom, wondproblemen.',
    ex: [[['quad_set', [3, '10s', 'd'], 'D'], ['hip_abd_side', [3, 12, 'd'], 'D'], ['toe_yoga', [2, 10, 'd'], 'D']],
      [['ankle_rom', [3, 10, '3d'], 'C'], ['calf_bil', [3, 15, 'd'], 'C'], ['walk', [1, '15m', 'd'], 'C']],
      [['calf_sl', [3, 10, '3w', 'prog'], 'C'], ['balance_sl', [3, '30s', 'd'], 'C'], ['step_up', [3, 10, '3w'], 'C']]],
    ev: [['Er is beperkt bewijs dat een oefenprogramma na immobilisatie de activiteiten verbetert; vroege belasting kan versnellen.', 'C', 'Lin e.a., 2012 (Cochrane)']] });
  add({ id: 'hallux', r: 'voe', n: 'Hallux rigidus / pijnlijke grote teen', en: 'Hallux rigidus / painful big toe', t: 'OA', s: 'Pijn en stijfheid van het eerste MTP-gewricht. Schoenadvies (stijve zool, rocker), mobiliteit, voetkracht.', h: 'Chronisch.', rf: RF_FT + ' Jicht (acute rode, warme teen).',
    ex: [[['toe_yoga', [2, 10, 'd'], 'D'], ['short_foot', [3, '10s', 'd'], 'D']],
      [['calf_bil', [3, 15, '3w'], 'D'], ['balance_sl', [3, '30s', 'd'], 'D']],
      [['walk', [1, '30m', 'd'], 'D']]],
    ev: [['Weinig onderzoek naar oefentherapie; schoenaanpassingen en mobiliteit volgens expertopinie.', 'D', 'Expertopinie']] });
  add({ id: 'peroneus', r: 'voe', n: 'Peroneustendinopathie', en: 'Peroneal tendinopathy', t: 'TEND', s: 'Laterale enkelpijn achter de malleolus, vaak na verstuikingen. Progressieve evertorbelasting en balanstraining.', h: '6–12 weken.', rf: RF_FT + ' Peroneus-subluxatie of -scheur.',
    ex: [[['ev_band', [5, '30s', 'd', 'p3'], 'D']],
      [['ev_band', [3, 15, 'd', 'prog'], 'D'], ['calf_sl', [3, 10, '3w'], 'D'], ['balance_sl', [3, '30s', 'd'], 'D']],
      [['hop_sl', [3, 8, '2w'], 'D'], ['lat_lunge', [3, 8, '2w'], 'D']],
      [['run_prog', [1, '30m', '3w'], 'D']]],
    ev: [['Weinig onderzoek; principes van tendinopathie en enkelrevalidatie.', 'D', 'Expertopinie']] });
  add({ id: 'cecs', r: 'voe', n: 'Chronisch exertioneel compartimentsyndroom (anterieur)', en: 'Chronic exertional compartment syndrome (anterior)', t: 'GEN', s: 'Opbouwende druk en pijn in het onderbeen tijdens lopen die snel verdwijnt in rust. Aanpassing van looptechniek (voorvoetlanding, kortere pas) kan klachten verminderen en een operatie voorkomen.', h: '6 weken looptechniektraining.', rf: RF_FT + ' Acuut compartimentsyndroom is een spoedgeval.',
    ex: [[['calf_bil', [3, 15, 'd'], 'D'], ['tib_raise', [3, 15, 'd'], 'D']],
      [['pogo', [3, 20, '3w'], 'C'], ['skip_rope', [3, '1m', '3w'], 'C']],
      [['run_prog', [1, '20m', '3w'], 'C']]],
    ev: [['Training naar een voorvoetlanding verminderde compartimentdruk en pijn, en de meeste deelnemers vermeden een operatie.', 'C', 'Diebal e.a., 2012 (Am J Sports Med)']] });

  // ============ ALGEMEEN ============
  add({ id: 'valpreventie', r: 'alg', n: 'Valpreventie bij ouderen', en: 'Falls prevention in older adults', t: 'GEN', s: 'Balans- en functionele oefeningen (bv. Otago) minstens 3 uur per week verminderen het aantal valincidenten. Combineer met kracht.', h: 'Effect na 12 weken; blijven oefenen.', rf: 'Rode vlaggen: syncope, orthostatische hypotensie, medicatie, plotse cognitieve achteruitgang.',
    ex: [[['sit_stand', [3, 10, 'd'], 'A'], ['tandem', [3, '30s', 'd'], 'A'], ['walk', [1, '20m', 'd'], 'B']],
      [['step_up', [3, 10, '3w', 'prog'], 'A'], ['balance_sl', [3, '20s', 'd'], 'A'], ['calf_bil', [3, 15, '3w'], 'B'], ['hip_abd_side', [3, 12, '3w'], 'B']],
      [['stairs', [3, 5, 'd'], 'C'], ['lat_lunge', [3, 8, '3w'], 'C']]],
    ev: [['Oefenprogramma\'s, vooral balans- en functionele oefeningen, verminderen het aantal vallen met ongeveer 23%.', 'A', 'Sherrington e.a., 2019 (Cochrane)']] });
  add({ id: 'fibro', r: 'alg', n: 'Fibromyalgie / chronische wijdverspreide pijn', en: 'Fibromyalgia / chronic widespread pain', t: 'GEN', s: 'Oefentherapie is de enige behandeling met een sterke aanbeveling. Start laag en bouw heel geleidelijk op (aerobe en krachttraining).', h: 'Chronisch; verbetering na 6–12 weken.', rf: 'Rode vlaggen: inflammatoire of systemische ziekte, depressie met suïcidaliteit.',
    ex: [[['walk', [1, '10m', 'd', 'talk'], 'A'], ['breath', [1, '5m', 'd'], 'D']],
      [['aerobic', [1, '20m', '3w', 'talk'], 'A'], ['sit_stand', [2, 10, '2w'], 'B'], ['band_row', [2, 12, '2w'], 'B'], ['bridge', [2, 12, '2w'], 'B']],
      [['aerobic', [1, '30m', '3w'], 'A'], ['goblet', [3, 10, '2w'], 'B']]],
    ev: [['Aerobe training verbetert levenskwaliteit, pijn en functie bij fibromyalgie.', 'B', 'Bidonde e.a., 2017 (Cochrane)'], ['EULAR: oefentherapie is de enige therapie met een sterke aanbeveling.', 'A', 'Macfarlane e.a., 2017 (Ann Rheum Dis, EULAR)']] });
  add({ id: 'hypermob', r: 'alg', n: 'Hypermobiliteit (HSD / hEDS)', en: 'Hypermobility (HSD / hEDS)', t: 'GEN', s: 'Gewrichtspijn, vermoeidheid, subluxaties. Progressieve krachttraining met controle in het middenbereik, proprioceptie, conditie en pacing.', h: 'Langdurig; geleidelijke opbouw over maanden.', rf: 'Rode vlaggen: vasculaire EDS-kenmerken, POTS, neurologische klachten.',
    ex: [[['dead_bug', [2, 8, 'd'], 'D'], ['bridge', [3, 10, 'd'], 'D'], ['scap_set', [3, '10s', 'd'], 'D']],
      [['band_row', [3, 12, '3w'], 'D'], ['sit_stand', [3, 10, '3w'], 'D'], ['balance_sl', [3, '30s', 'd'], 'D'], ['side_plank_k', [3, '20s', '3w'], 'D']],
      [['goblet', [3, 10, '2w'], 'D'], ['aerobic', [1, '30m', '3w'], 'D']]],
    ev: [['Consensus: kinesitherapie met krachttraining, proprioceptie, conditie en educatie, geleidelijk opgebouwd.', 'D', 'Engelbert e.a., 2017 (Am J Med Genet C, consensus)']] });
})();

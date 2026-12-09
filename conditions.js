// daily.workout — kiné-module: aandoeningen per regio, fasen van weefselherstel, oefeningen met dosering en bewijsniveau.
// Bewijsniveau: A = sterk (richtlijn of meerdere consistente RCT's/SR), B = matig (≥1 RCT of SR met beperkingen),
// C = beperkt (cohort, kleine studies, EMG/biomechanica), D = expertopinie of consensus.
// Oefening in een fase: [id uit rehab.js, [sets, herh./'Ns'/'Nm', frequentie, noten], bewijsniveau]
window.CND = (function () {
  const REG = { nek: 'Nek en kaak', sch: 'Schouder', ell: 'Elleboog', pol: 'Pols en hand', rug: 'Rug en bekken', heu: 'Heup en lies', dij: 'Dij', kni: 'Knie', voe: 'Onderbeen, enkel en voet', alg: 'Algemeen' };
  const REG_EN = { nek: 'Neck and jaw', sch: 'Shoulder', ell: 'Elbow', pol: 'Wrist and hand', rug: 'Back and pelvis', heu: 'Hip and groin', dij: 'Thigh', kni: 'Knee', voe: 'Lower leg, ankle and foot', alg: 'General' };
  const LV = { A: 'Sterk bewijs', B: 'Matig bewijs', C: 'Beperkt bewijs', D: 'Expertopinie' };
  // Fasesjablonen per weefseltype: naam, standaardweken, doelen, criteria om door te gaan
  const T = {
    TEND: { n: 'Tendinopathie', ph: [
      { n: 'Pijnmodulatie en belastingsmanagement', wk: '0–2', g: ['Belasting aanpassen in plaats van volledige rust', 'Isometrische oefeningen voor pijnreductie en behoud van kracht', 'Uitleg over het pijnmonitoringmodel'], c: ['Pijn bij de belastingstest ≤ 3/10', 'Ochtendstijfheid stabiel of dalend'] },
      { n: 'Isotone kracht (zwaar en traag)', wk: '2–12', g: ['Progressieve krachttraining van de pees-spiereenheid', 'Volume eerst, daarna intensiteit opbouwen', 'Kinetische keten mee trainen'], c: ['Kracht ≥ 80% van de andere zijde', 'Pijn ≤ 3/10 bij functionele tests (bv. eenbenig of tegen weerstand)', 'Geen toename van klachten de dag erna'] },
      { n: 'Energie-opslag en snelheid', wk: '8–16', g: ['Snelle of plyometrische belasting geleidelijk invoeren (sprongen, werpen of snelle bewegingen, afhankelijk van de regio)', 'Afwisselen met zware krachtdagen (48–72 u herstel)'], c: ['Snelle en plyometrische belasting pijn ≤ 3/10', 'Kracht en functionele prestaties ≥ 90% van de andere zijde'] },
      { n: 'Terugkeer naar sport of werk', wk: '12+', g: ['Sport- of werkspecifieke belasting opbouwen', 'Krachttraining 2× per week behouden', 'Belasting blijven monitoren'], c: ['Volledige training zonder toename van pijn de volgende ochtend'] }] },
    MUSC: { n: 'Spierletsel', ph: [
      { n: 'Bescherming en vroege belasting', wk: '0–1', g: ['PEACE: beschermen, hoog leggen, geen ontstekingsremmers de eerste dagen, compressie, uitleg', 'Pijnvrije isometrische aanspanning vanaf dag 1–2', 'Normaal stappen herstellen'], c: ['Pijnvrij wandelen', 'Pijnvrije isometrische contractie'] },
      { n: 'Kracht en verlengde posities', wk: '1–3', g: ['LOVE: belasten, optimisme, doorbloeding (aerobe training), oefenen', 'Excentrische belasting in steeds langere spierlengte', 'Askling-oefeningen (bij hamstrings)'], c: ['Volledig, pijnvrij bewegingsbereik', 'Kracht ≥ 80% van de andere zijde'] },
      { n: 'Excentrisch, snelheid en sportspecifiek', wk: '3–6', g: ['Zware excentrische oefeningen (bv. Nordic)', 'Sprint- en snelheidsopbouw'], c: ['Kracht ≥ 90% en pijnvrij sprinten aan maximale snelheid'] },
      { n: 'Terugkeer naar sport en preventie', wk: '4–12', g: ['Volledige training', 'Preventief excentrisch programma blijven doen'], c: ['Volledige training zonder klachten, akkoord van speler, kiné en coach'] }] },
    LIG: { n: 'Ligamentair letsel (onderste lidmaat)', ph: [
      { n: 'Acuut: bescherming en vroege mobilisatie', wk: '0–1', g: ['PEACE & LOVE', 'Functionele ondersteuning (brace of tape) in plaats van immobilisatie', 'Vroeg en pijnvrij bewegen en belasten'], c: ['Zwelling daalt', 'Pijnvrij stappen'] },
      { n: 'Herstel van beweeglijkheid, kracht en balans', wk: '1–6', g: ['Volledig bewegingsbereik', 'Kracht van de omliggende spieren', 'Proprioceptie en balans op één been'], c: ['Volledig bewegingsbereik', 'Eenbenige balans 30 s zonder compensatie'] },
      { n: 'Neuromusculaire training en sportspecifiek', wk: '4–12', g: ['Hoppen, landen, richtingsveranderingen', 'Sportspecifieke drills'], c: ['Hoptests ≥ 90% van de andere zijde', 'Geen gevoel van doorzakken'] },
      { n: 'Terugkeer en preventie', wk: '6+', g: ['Balans- en neuromusculaire training tot 1 jaar na het letsel om herhaling te voorkomen'], c: ['Volledige sportparticipatie'] }] },
    OA: { n: 'Artrose', ph: [
      { n: 'Educatie en starten met bewegen', wk: '0–2', g: ['Uitleg: bewegen is veilig en de eerste behandeling', 'Pijnmonitoring: pijn tot 5/10 is aanvaardbaar als ze binnen 24 u zakt', 'Gewichtsbeheer indien relevant'], c: ['Patiënt begrijpt de pijnregels en oefent zelfstandig'] },
      { n: 'Progressieve kracht en neuromusculaire training', wk: '2–8', g: ['Kracht van de omliggende spieren (2–3× per week)', 'Neuromusculaire controle en functionele oefeningen (bv. GLA:D)', 'Aerobe activiteit opbouwen'], c: ['Verbetering in functionele tests (bv. opstaan uit stoel, 40 m snelwandelen of knijpkracht)'] },
      { n: 'Onderhoud en zelfmanagement', wk: '8+', g: ['Blijven oefenen en actief blijven (150 min/week)', 'Opflakkeringen opvangen met tijdelijke aanpassing, niet met stoppen'], c: ['Zelfstandig onderhoudsprogramma'] }] },
    NSP: { n: 'Aspecifieke pijn', ph: [
      { n: 'Geruststelling en actief blijven', wk: '0–2', g: ['Uitleg: goede prognose, pijn ≠ schade', 'Zo normaal mogelijk actief blijven', 'Eenvoudige bewegingsoefeningen'], c: ['Dagelijkse activiteiten grotendeels hervat'] },
      { n: 'Graduele activiteit en oefentherapie', wk: '2–12', g: ['Algemene oefentherapie naar voorkeur van de patiënt (kracht, stabiliteit, aerobe training)', 'Geleidelijke opbouw op basis van tijd/quota, niet op basis van pijn', 'Aandacht voor bewegingsangst en slaap'], c: ['Toename van activiteitenniveau en zelfvertrouwen'] },
      { n: 'Zelfmanagement en terugkeer', wk: '12+', g: ['Zelfstandig blijven trainen', 'Terugkeer naar werk, sport en hobby\'s', 'Plan voor opflakkeringen'], c: ['Zelfstandig actief, opflakkeringen zelf opvangen'] }] },
    NEUR: { n: 'Zenuwgerelateerde klachten', ph: [
      { n: 'Symptoomcontrole en neurodynamiek', wk: '0–4', g: ['Uitleg en geruststelling: meestal gunstig natuurlijk beloop', 'Houdingen en bewegingen die de symptomen centraliseren of verminderen', 'Zenuwglijders binnen verdraagbare grens'], c: ['Uitstralende klachten stabiel of afnemend', 'Geen progressieve neurologische uitval'] },
      { n: 'Kracht en stabiliteit', wk: '4–8', g: ['Progressieve kracht van romp en extremiteit', 'Algemene activiteit opbouwen'], c: ['Dagelijkse activiteiten zonder toename van uitstraling'] },
      { n: 'Functioneel herstel en terugkeer', wk: '8+', g: ['Werk- en sportspecifieke belasting', 'Zelfstandig onderhoud'], c: ['Volledige participatie'] }] },
    STIFF: { n: 'Stijfheid (bv. frozen shoulder)', ph: [
      { n: 'Hoge irriteerbaarheid: pijn beheersen', wk: '0–12', g: ['Uitleg over het natuurlijke beloop (vaak 1–3 jaar)', 'Overweeg verwijzing voor een corticosteroïdinjectie in de vroege fase', 'Pijnvrije, korte rek- en slingeroefeningen'], c: ['Nachtpijn en rustpijn nemen af'] },
      { n: 'Matige irriteerbaarheid: bewegingsbereik winnen', wk: '12–26', g: ['Actief geassisteerde mobiliteit tot een lichte eindstandrek', 'Mobilisaties van de kiné'], c: ['Toename van exorotatie en elevatie', 'Pijn verdwijnt na de oefeningen'] },
      { n: 'Lage irriteerbaarheid: eindstand en kracht', wk: '26+', g: ['Langer aangehouden eindstandrek', 'Kracht en functie in de nieuwe ROM'], c: ['Functioneel bewegingsbereik voor dagelijkse activiteiten'] }] },
    LIGU: { n: 'Ligamentair letsel (bovenste lidmaat)', ph: [
      { n: 'Acuut: bescherming en vroege mobilisatie', wk: '0–1', g: ['PEACE & LOVE', 'Kort beschermen (sling, spalk of tape) waar nodig, geen langdurige immobilisatie', 'Pijnvrij bewegen van aangrenzende gewrichten'], c: ['Pijn en zwelling dalen', 'Pijnvrij actief bewegen in het middenbereik'] },
      { n: 'Herstel van beweeglijkheid en kracht', wk: '1–6', g: ['Volledig bewegingsbereik', 'Kracht van de omliggende spieren', 'Gewrichtspositiezin en gesloten-ketenbelasting (steunen)'], c: ['Volledig bewegingsbereik', 'Pijnvrij steunen op de arm'] },
      { n: 'Functionele en sportspecifieke kracht', wk: '4–12', g: ['Belasting in eindstanden en aan snelheid', 'Sport- of werkspecifieke taken (werpen, heffen, steunen)'], c: ['Kracht ≥ 90% van de andere zijde', 'Geen pijn of instabiliteit bij sport- of werkspecifieke tests'] },
      { n: 'Terugkeer en preventie', wk: '6+', g: ['Volledige participatie met onderhoudsprogramma'], c: ['Volledige sport- of werkparticipatie'] }] },
    INST: { n: 'Instabiliteit (schouder)', ph: [
      { n: 'Bescherming en dynamische stabiliteit', wk: '0–3', g: ['Vermijden van de kwetsbare positie', 'Isometrische kracht en schouderbladcontrole', 'Pijnvrij bewegingsbereik'], c: ['Pijnvrije isometrie', 'Geen gevoel van subluxatie in dagelijkse activiteiten'] },
      { n: 'Kracht in het middenbereik', wk: '3–8', g: ['Progressieve kracht van cuff en schouderblad', 'Gesloten keten en ritmische stabilisatie'], c: ['Kracht exo/endorotatie ≥ 80% van de andere zijde'] },
      { n: 'Kracht en controle in kwetsbare posities', wk: '6–12', g: ['Belasting richting eindstanden', 'Snelheid en reactiviteit'], c: ['Geen apprehensie bij functionele tests'] },
      { n: 'Sportspecifiek en terugkeer', wk: '10+', g: ['Sportspecifieke en plyometrische belasting'], c: ['Kracht ≥ 90% en volledige training zonder instabiliteit'] }] },
    INSTL: { n: 'Instabiliteit (onderste lidmaat)', ph: [
      { n: 'Bescherming en activatie', wk: '0–3', g: ['Zwelling beheersen, eventueel brace of tape', 'Activatie van de stabiliserende spieren (quadriceps, heup, peronei)', 'Pijnvrij bewegingsbereik'], c: ['Geen of minimale zwelling', 'Normaal gangpatroon'] },
      { n: 'Kracht en balans', wk: '3–8', g: ['Progressieve kracht van knie- of enkelstabilisatoren en heup', 'Balans en proprioceptie op één been'], c: ['Kracht ≥ 80% van de andere zijde', 'Eenbenige balans 30 s zonder compensatie'] },
      { n: 'Neuromusculaire controle en reactiviteit', wk: '6–12', g: ['Landen, hoppen en richtingsveranderingen', 'Verstoringstraining'], c: ['Hoptests ≥ 90% van de andere zijde', 'Geen gevoel van doorzakken'] },
      { n: 'Sportspecifiek en terugkeer', wk: '10+', g: ['Sportspecifieke drills', 'Preventieve balans- en neuromusculaire training blijven doen'], c: ['Volledige training zonder instabiliteit'] }] },
    POSTOP: { n: 'Postoperatief', ph: [
      { n: 'Bescherming en wondgenezing', wk: '0–2', g: ['Het protocol van de chirurg volgen (beperkingen in belasting en bewegingsbereik)', 'Zwelling en pijn beheersen', 'Aangrenzende gewrichten bewegen, spieren activeren'], c: ['Wonde genezen, zwelling onder controle', 'Toestemming chirurg voor de volgende fase'] },
      { n: 'Herstel van bewegingsbereik en activatie', wk: '2–6', g: ['Bewegingsbereik volgens protocol opbouwen', 'Neuromusculaire activatie'], c: ['Doel-ROM van deze fase bereikt', 'Normaal gangpatroon (onderste lidmaat)'] },
      { n: 'Progressieve kracht', wk: '6–12', g: ['Progressieve krachttraining', 'Functionele oefeningen'], c: ['Kracht ≥ 70–80% van de andere zijde'] },
      { n: 'Functioneel herstel en terugkeer', wk: '12+', g: ['Sport- of werkspecifieke belasting', 'Criteria-gebaseerde terugkeer'], c: ['Testbatterij behaald, akkoord van het team'] }] },
    PREOP: { n: 'Prehabilitatie', ph: [
      { n: 'Zwelling, bewegingsbereik en activatie', wk: '0–2', g: ['Zwelling weg, volledige extensie, normaal stappen', 'Quadriceps- of doelspieractivatie'], c: ['Geen of minimale zwelling', 'Volledige extensie, quadriceps-lag weg'] },
      { n: 'Kracht en neuromusculaire training voor de operatie', wk: '2–6', g: ['Progressieve kracht', 'Neuromusculaire training en balans', 'Uitleg over het postoperatieve traject'], c: ['Kracht ≥ 80% van de andere zijde (indien haalbaar)', 'Patiënt is goed voorbereid'] }] },
    FRACT: { n: 'Fractuur en immobilisatie', ph: [
      { n: 'Immobilisatie: aangrenzende gewrichten', wk: '0–6', g: ['Aangrenzende gewrichten actief bewegen', 'Zwelling beheersen', 'Algemene conditie behouden'], c: ['Consolidatie bevestigd, toestemming arts om te belasten'] },
      { n: 'Mobilisatie na immobilisatie', wk: '6–10', g: ['Actief bewegingsbereik', 'Geleidelijke belasting'], c: ['Functioneel bewegingsbereik'] },
      { n: 'Kracht en functie', wk: '8+', g: ['Progressieve kracht', 'Functionele en werk- of sportspecifieke taken'], c: ['Kracht ≥ 80% en functionele zelfstandigheid'] }] },
    GEN: { n: 'Algemeen', ph: [
      { n: 'Starten en vertrouwen opbouwen', wk: '0–4', g: ['Veilige start op maat', 'Uitleg en doelen samen bepalen'], c: ['Oefent zelfstandig en veilig'] },
      { n: 'Progressieve opbouw', wk: '4–12', g: ['Belasting en moeilijkheid progressief opbouwen', 'Minstens 2–3× per week'], c: ['Doelen in functionele tests behaald'] },
      { n: 'Onderhoud', wk: '12+', g: ['Levenslang actief blijven', 'Zelfstandig onderhoudsprogramma'], c: ['Zelfstandig'] }] }
  };
  // Korte uitleg voor de patiënt per sjabloon (NL, EN)
  const EDU = {
    TEND: ['Pezen houden van belasting, niet van rust. Een beetje pijn tijdens het oefenen (tot 5/10) mag, zolang de pijn de volgende ochtend niet hoger is dan normaal. Herstel duurt meestal 3 maanden of langer.', 'Tendons need load, not rest. Some pain during exercise (up to 5/10) is fine, as long as it is no worse the next morning. Recovery usually takes 3 months or more.'],
    MUSC: ['Een spierletsel herstelt het best met vroege, geleidelijke belasting. Pijnvrij oefenen is de regel in de eerste weken. Blijf ook na het herstel je preventieve oefeningen doen.', 'A muscle injury heals best with early, gradual loading. Pain-free exercise is the rule in the first weeks. Keep doing your prevention exercises after you recover.'],
    LIG: ['Vroeg bewegen en belasten helpt het ligament sterker herstellen dan rust. Balansoefeningen verkleinen de kans op een nieuwe verstuiking; blijf ze een jaar doen.', 'Early movement and loading help the ligament heal stronger than rest. Balance exercises reduce the risk of another sprain; keep doing them for a year.'],
    OA: ['Artrose is geen slijtage die je moet sparen: bewegen en krachttraining verminderen pijn en verbeteren functie. Pijn tot 5/10 tijdens het oefenen is aanvaardbaar als ze binnen 24 uur zakt.', 'Osteoarthritis is not wear and tear you need to protect: movement and strength training reduce pain and improve function. Pain up to 5/10 during exercise is acceptable if it settles within 24 hours.'],
    NSP: ['Pijn betekent niet dat er schade is. De meeste klachten verbeteren binnen enkele weken. Actief blijven en geleidelijk opbouwen werkt beter dan rust.', 'Pain does not mean damage. Most episodes improve within a few weeks. Staying active and building up gradually works better than rest.'],
    NEUR: ['Geïrriteerde zenuwen herstellen meestal vanzelf in weken tot maanden. Oefeningen mogen licht gevoelig zijn, maar mogen de uitstraling niet laten toenemen. Meld krachtverlies of gevoelloosheid die toeneemt meteen.', 'Irritated nerves usually recover within weeks to months. Exercises may feel slightly sensitive but should not increase pain spreading down the limb. Report increasing weakness or numbness straight away.'],
    LIGU: ['Vroeg en gecontroleerd bewegen helpt het ligament sterker herstellen dan lange rust. Bouw kracht geleidelijk op en vermijd pijnlijke eindstanden tot je kiné groen licht geeft.', 'Early, controlled movement helps the ligament heal stronger than prolonged rest. Build strength gradually and avoid painful end positions until your physio says it is safe.'],
    INSTL: ['Sterke spieren en goede balans geven stabiliteit aan je knie of enkel. Blijf de balansoefeningen doen, ook als je weer volledig sport.', 'Strong muscles and good balance stabilise your knee or ankle. Keep doing the balance exercises, even when you are back to full sport.'],
    STIFF: ['Een stijve schouder doorloopt fasen en herstelt meestal, maar dat kan lang duren. Oefen binnen je verdraagbare grens; forceren maakt het niet sneller.', 'A frozen shoulder goes through phases and usually recovers, but it can take a long time. Exercise within your tolerance; forcing it does not speed things up.'],
    INST: ['Sterke spieren rond het gewricht geven stabiliteit. Bouw rustig op en vermijd de positie waarin het gewricht uit de kom ging, tot je kiné groen licht geeft.', 'Strong muscles around the joint provide stability. Build up gradually and avoid the position in which the joint dislocated until your physio says it is safe.'],
    POSTOP: ['Volg de beperkingen van je chirurg. Je oefeningen helpen zwelling verminderen en beweging en kracht terug te winnen. De volgende fase start pas als de criteria behaald zijn.', 'Follow your surgeon\'s restrictions. Your exercises help reduce swelling and regain movement and strength. The next phase starts only when the criteria are met.'],
    PREOP: ['Hoe sterker en soepeler je knie of gewricht vóór de operatie, hoe vlotter je herstel erna. Sommige mensen hebben na een goed prehab-programma zelfs geen operatie meer nodig.', 'The stronger and more mobile your joint before surgery, the smoother your recovery afterwards. Some people no longer need surgery after a good prehab programme.'],
    FRACT: ['Na een breuk worden gewricht en spieren stijf en zwak. Geleidelijk bewegen en belasten, binnen wat je arts toelaat, brengt functie terug.', 'After a fracture, joints and muscles become stiff and weak. Gradual movement and loading, within what your doctor allows, restores function.'],
    GEN: ['Regelmatig oefenen is de basis. Begin rustig, bouw geleidelijk op en blijf het doen: het effect verdwijnt als je stopt.', 'Regular exercise is the foundation. Start gently, build up gradually and keep going: the benefit fades when you stop.']
  };
  const C = [];
  const add = o => C.push(o);
  const RF_SPINE = 'Rode vlaggen: cauda-equinasyndroom (zadelanesthesie, blaas- of darmstoornissen), progressieve neurologische uitval, vermoeden van fractuur, maligniteit of infectie (koorts, onverklaard gewichtsverlies, nachtpijn die niet verandert met houding).';
  const RF_NECK = 'Rode vlaggen: cervicale myelopathie (onhandigheid van handen, gangstoornis), vasculaire klachten (5 D\'s en 3 N\'s), instabiliteit na trauma (Canadian C-spine rule), maligniteit of infectie.';

  // ============ NEK EN KAAK ============
  add({ id: 'nek_asp', r: 'nek', n: 'Aspecifieke nekpijn', en: 'Non-specific neck pain', t: 'NSP', s: 'Meest voorkomende vorm van nekpijn zonder specifieke structurele oorzaak. Oefentherapie (diepe nekflexoren, schoudergordel, algemene kracht) gecombineerd met manuele therapie en educatie is de kern.', h: 'Acute episodes verbeteren grotendeels in 6–12 weken; recidieven komen vaak voor.', rf: RF_NECK,
    ex: [[['neck_rot', [2, 10, 'd', 'pf'], 'B'], ['chin_tuck', [3, '10s', 'd'], 'B'], ['scap_set', [2, '10s', 'd'], 'C']],
      [['cco_lift', [3, '10s', 'd', 'prog'], 'B'], ['neck_iso', [3, '10s', 'd'], 'B'], ['band_row', [3, 12, '3w', 'rir2'], 'B'], ['prone_y', [3, 10, '3w'], 'B'], ['open_book', [2, 10, 'd'], 'C']],
      [['face_pull', [3, 12, '3w', 'prog'], 'B'], ['neck_ext4', [3, 10, '3w'], 'C'], ['ohp_db', [3, 10, '2w', 'rir2'], 'C'], ['aerobic', [1, '30m', '3w', 'talk'], 'B']]],
    ev: [['Oefentherapie gecombineerd met manuele therapie wordt aanbevolen voor nekpijn met mobiliteitsbeperking en voor chronische nekpijn.', 'A', 'Blanpied e.a., 2017 (JOSPT-richtlijn nekpijn)'], ['Kracht- en uithoudingstraining van diepe nekflexoren en schoudergordel vermindert pijn op korte en middellange termijn.', 'B', 'Blanpied e.a., 2017'], ['Gerichte schoudergordelkracht (bv. trapezius) verminderde nekpijn bij kantoorwerkers.', 'B', 'Andersen e.a., 2008']] });
  add({ id: 'nek_mob', r: 'nek', n: 'Nekpijn met mobiliteitsbeperking', en: 'Neck pain with mobility deficits', t: 'NSP', s: 'Centrale nekpijn met beperkte, pijnlijke eindstanden. Thoracale manipulatie of mobilisatie plus mobiliteits- en krachtoefeningen.', h: 'Bij acute klachten snelle verbetering in 2–4 weken verwacht.', rf: RF_NECK,
    ex: [[['neck_rot', [2, 10, '2d', 'pf'], 'B'], ['neck_snag', [2, 6, '2d', 'pf'], 'C'], ['thor_ext', [2, 8, 'd'], 'B']],
      [['open_book', [2, 10, 'd'], 'C'], ['chin_tuck', [3, '10s', 'd'], 'B'], ['neck_iso', [3, '10s', 'd'], 'B'], ['band_row', [3, 12, '3w'], 'B']],
      [['cco_lift', [3, '10s', '3w'], 'B'], ['face_pull', [3, 12, '3w'], 'C'], ['aerobic', [1, '30m', '3w', 'talk'], 'B']]],
    ev: [['Thoracale manipulatie, cervicale mobilisatie en oefeningen voor bewegingsbereik en kracht verbeteren pijn en functie.', 'A', 'Blanpied e.a., 2017 (JOSPT-richtlijn nekpijn)']] });
  add({ id: 'whiplash', r: 'nek', n: 'Whiplash-geassocieerde aandoening (WAD I–II)', en: 'Whiplash-associated disorder (WAD I–II)', t: 'NSP', s: 'Nekpijn na een acceleratie-deceleratietrauma zonder neurologische uitval of fractuur. Geruststelling, actief blijven en oefenen; vermijd een halskraag.', h: 'Meeste mensen herstellen in 3 maanden; hoge initiële pijn en angst voorspellen een trager herstel.', rf: RF_NECK + ' Na trauma eerst fractuur uitsluiten volgens de Canadian C-spine rule.',
    ex: [[['neck_rot', [2, 10, '2d', 'pf'], 'B'], ['chin_tuck', [3, '10s', 'd'], 'B'], ['walk', [1, '20m', 'd', 'talk'], 'C']],
      [['cco_lift', [3, '10s', 'd'], 'B'], ['neck_iso', [3, '10s', 'd'], 'B'], ['band_row', [3, 12, '3w'], 'C'], ['prone_t', [3, 10, '3w'], 'C']],
      [['neck_ext4', [3, 10, '3w'], 'C'], ['face_pull', [3, 12, '3w'], 'C'], ['aerobic', [1, '30m', '3w'], 'C']]],
    ev: [['Educatie, geruststelling en een actief oefenprogramma worden aanbevolen; een halskraag wordt afgeraden.', 'B', 'Blanpied e.a., 2017 (JOSPT-richtlijn nekpijn)']] });
  add({ id: 'cerv_hoofdpijn', r: 'nek', n: 'Cervicogene hoofdpijn', en: 'Cervicogenic headache', t: 'NSP', s: 'Eenzijdige hoofdpijn vanuit de nek, uitgelokt door nekbewegingen of houdingen, met beperkte rotatie (flexie-rotatietest).', h: 'Verbetering verwacht in 6–12 weken met oefentherapie en manuele therapie.', rf: RF_NECK + ' Verwijs bij nieuwe ernstige hoofdpijn, neurologische tekens of "donderslaghoofdpijn".',
    ex: [[['chin_tuck', [3, '10s', 'd'], 'B'], ['neck_snag', [2, 6, '2d', 'pf'], 'C'], ['scap_set', [2, '10s', 'd'], 'B']],
      [['cco_lift', [3, '10s', 'd', 'prog'], 'B'], ['neck_iso', [3, '10s', 'd'], 'B'], ['prone_y', [3, 10, '3w'], 'B'], ['band_row', [3, 12, '3w'], 'B']],
      [['neck_ext4', [3, 10, '3w'], 'C'], ['face_pull', [3, 12, '3w'], 'C']]],
    ev: [['Training van diepe nekflexoren en schoudergordel (lage belasting), al dan niet met manipulatie, verminderde hoofdpijnfrequentie, ook na 12 maanden.', 'B', 'Jull e.a., 2002 (Spine)'], ['Manuele therapie en oefentherapie van nek en bovenrug worden aanbevolen.', 'A', 'Blanpied e.a., 2017']] });
  add({ id: 'cerv_radic', r: 'nek', n: 'Cervicale radiculopathie', en: 'Cervical radiculopathy', t: 'NEUR', s: 'Uitstralende armpijn met dermatomale klachten, eventueel met sensibele of motorische uitval. Meestal gunstig natuurlijk beloop.', h: 'Grote meerderheid verbetert binnen 4–6 maanden zonder operatie.', rf: RF_NECK + ' Progressief krachtverlies of tekenen van myelopathie: verwijzen.',
    ex: [[['ulnt_slider', [2, 10, '2d', 'tol'], 'C'], ['chin_tuck', [3, '10s', 'd'], 'B'], ['neck_rot', [2, 10, 'd', 'pf'], 'C']],
      [['cco_lift', [3, '10s', 'd'], 'B'], ['scap_set', [3, '10s', 'd'], 'C'], ['band_row', [3, 12, '3w'], 'C'], ['prone_t', [3, 10, '3w'], 'C']],
      [['neck_iso', [3, '10s', 'd'], 'C'], ['face_pull', [3, 12, '3w'], 'C'], ['aerobic', [1, '30m', '3w'], 'C']]],
    ev: [['Multimodale behandeling met manuele therapie, nekoefeningen en neurodynamische technieken wordt aanbevolen; bewijs is beperkt tot matig.', 'B', 'Thoomes e.a., 2013 (Clin J Pain, SR)'], ['Mobilisatie, neurodynamische technieken en oefentherapie worden aanbevolen bij nekpijn met uitstralende armpijn.', 'B', 'Blanpied e.a., 2017']] });
  add({ id: 'tmd', r: 'nek', n: 'Temporomandibulaire disfunctie (kaakklachten)', en: 'Temporomandibular disorder (jaw pain)', t: 'NSP', s: 'Pijn rond kaakgewricht en kauwspieren, beperkte of afwijkende mondopening. Oefentherapie, manuele therapie en educatie (parafuncties, stress).', h: 'Meestal goedaardig verloop in weken tot maanden.', rf: 'Rode vlaggen: onverklaarde zwelling, sensibele uitval in het gezicht, koorts, voorgeschiedenis van kanker in hoofd-halsgebied.',
    ex: [[['jaw_ctrl', [3, 10, '2d', 'pf'], 'B'], ['breath', [1, '5m', 'd'], 'C'], ['chin_tuck', [3, '10s', 'd'], 'C']],
      [['jaw_ctrl', [3, 10, '2d', 'slow'], 'B'], ['cco_lift', [3, '10s', 'd'], 'C'], ['neck_rot', [2, 10, 'd'], 'C']],
      [['jaw_ctrl', [2, 10, 'd'], 'C'], ['scap_set', [2, '10s', 'd'], 'D']]],
    ev: [['Oefentherapie en manuele therapie, alleen of gecombineerd, verminderen pijn en verbeteren mondopening bij TMD.', 'B', 'Armijo-Olivo e.a., 2016 (Phys Ther, SR)']] });

  // ============ SCHOUDER ============
  const RF_SH = 'Rode vlaggen: onverklaarde vervorming of massa, koorts of systemische klachten, verdenking van een (traumatische) volledige cuffruptuur met acuut krachtverlies (snel verwijzen), uitstralende pijn vanuit nek of thorax, cardiale pijn.';
  add({ id: 'rcrsp', r: 'sch', n: 'Subacromiaal pijnsyndroom / rotator-cuff-gerelateerde schouderpijn', en: 'Rotator cuff related shoulder pain', t: 'TEND', s: 'Pijn lateraal in de schouder bij heffen en belasten, pijnlijke boog, behouden passieve ROM. Progressieve belasting van de rotator cuff en schoudergordel is eerste keus; een subacromiale decompressie biedt geen meerwaarde boven placebochirurgie.', h: 'Peesadaptatie vraagt 12 weken of langer progressieve belasting.', rf: RF_SH,
    ex: [[['er_iso', [5, '30s', '2d', 'p3'], 'C'], ['abd_iso', [5, '30s', '2d', 'p3'], 'C'], ['scap_set', [2, '10s', 'd'], 'D']],
      [['er_side', [3, 15, 'd', 'p5,prog'], 'B'], ['scaption', [3, 12, 'd', 'p5,slow'], 'B'], ['band_row', [3, 12, '3w'], 'B'], ['prone_y', [3, 10, '3w'], 'C'], ['serratus_punch', [3, 12, '3w'], 'C']],
      [['er_90', [3, 12, '3w', 'prog'], 'C'], ['ohp_db', [3, 10, '3w', 'rir2'], 'C'], ['pushup_plus', [3, 10, '3w'], 'C']],
      [['ohp_db', [4, 8, '2w', 'prog'], 'D'], ['face_pull', [3, 12, '2w'], 'D']]],
    ev: [['Een eenvoudig, zelf uitgevoerd belastend oefenprogramma was even effectief als gebruikelijke kinesitherapie.', 'B', 'Littlewood e.a., 2016 (Clin Rehabil, SELF-trial)'], ['Arthroscopische subacromiale decompressie was niet beter dan diagnostische arthroscopie (placebochirurgie).', 'A', 'Beard e.a., 2018 (Lancet, CSAW)'], ['Oefentherapie gericht op cuff en scapula wordt als eerste behandeling aanbevolen.', 'A', 'Diercks e.a., 2014 (Nederlandse richtlijn, Acta Orthop)'], ['Pijn tijdens oefenen is aanvaardbaar en leidt niet tot slechtere uitkomsten op korte termijn.', 'B', 'Smith e.a., 2017 (BJSM, SR)']] });
  add({ id: 'ssp_degen', r: 'sch', n: 'Degeneratieve supraspinatustendinopathie en partiële ruptuur', en: 'Degenerative supraspinatus tendinopathy and partial tear', t: 'TEND', s: 'Atraumatische, degeneratieve pees- of partiële rupturen bij 40+. Conservatieve progressieve belasting is eerste keus; chirurgie biedt bij atraumatische rupturen geen meerwaarde op 1–2 jaar.', h: 'Degeneratieve pees: adaptatie over 3–6 maanden; het letsel zelf herstelt structureel beperkt, de functie wel.', rf: RF_SH + ' Acute traumatische ruptuur bij een jongere patiënt met duidelijk krachtverlies: snel verwijzen naar de orthopeed.',
    ex: [[['er_iso', [5, '45s', '2d', 'p3,iso70'], 'C'], ['abd_iso', [5, '45s', '2d', 'p3'], 'C'], ['table_slide', [2, 10, 'd', 'pf'], 'D']],
      [['er_side', [3, 15, 'd', 'p5,prog'], 'B'], ['scaption', [3, 12, 'd', 'p5,slow'], 'B'], ['ir_band', [3, 15, '3w'], 'C'], ['band_row', [3, 12, '3w'], 'B'], ['wall_slide', [2, 10, 'd'], 'C']],
      [['side_raise', [3, 10, '3w', 'hsr'], 'C'], ['ohp_db', [3, 10, '3w', 'rir2'], 'C'], ['er_90', [3, 12, '3w'], 'C']],
      [['ohp_db', [4, 8, '2w', 'prog'], 'D'], ['face_pull', [3, 12, '2w'], 'D']]],
    ev: [['Bij atraumatische, niet-traumatische supraspinatusrupturen gaf kinesitherapie alleen even goede resultaten als hechting of acromioplastiek na 1 en 2 jaar.', 'A', 'Kukkonen e.a., 2014 (Bone Joint J) en 2015 (J Bone Joint Surg Am), RCT'], ['Progressief belastende oefentherapie is eerste keus bij cuff-tendinopathie.', 'A', 'Diercks e.a., 2014'], ['Zelfgestuurde belastende oefeningen zijn even effectief als gebruikelijke kinesitherapie.', 'B', 'Littlewood e.a., 2016']] });
  add({ id: 'rc_massief', r: 'sch', n: 'Massieve, niet-herstelbare cuffruptuur', en: 'Massive irreparable rotator cuff tear', t: 'TEND', s: 'Vaak oudere patiënt met pseudoparalyse of zwakke elevatie. Een anterieur deltoïdprogramma kan functie herstellen door compensatie van de voorste deltoïd.', h: 'Functionele verbetering over 3 maanden.', rf: RF_SH,
    ex: [[['pendulum', [2, '1m', '2d'], 'D'], ['ant_delt', [3, 10, 'd', 'slow'], 'C'], ['scap_set', [2, '10s', 'd'], 'D']],
      [['ant_delt', [3, 15, 'd', 'prog'], 'C'], ['er_band', [3, 12, 'd'], 'C'], ['wall_slide', [2, 10, 'd'], 'D']],
      [['scaption', [3, 12, '3w'], 'C'], ['ohp_db', [3, 10, '3w'], 'D']],
      [['scaption', [3, 12, '2w', 'prog'], 'D']]],
    ev: [['Een gestructureerd anterieur deltoïdprogramma verbeterde functie en elevatie bij ouderen met een massieve cuffruptuur.', 'C', 'Levy e.a., 2008 (J Shoulder Elbow Surg)']] });
  add({ id: 'calcif', r: 'sch', n: 'Calcificerende tendinopathie', en: 'Calcific tendinopathy', t: 'TEND', s: 'Kalkdepot in de cuff (meestal supraspinatus), soms met zeer acute resorptiepijn. Belastende oefentherapie zoals bij cuffpijn; bij persisterende klachten ESWT of echogeleide barbotage overwegen.', h: 'Resorptiefase kan zeer pijnlijk zijn maar is vaak het begin van spontaan herstel.', rf: RF_SH,
    ex: [[['pendulum', [2, '1m', '2d'], 'D'], ['er_iso', [5, '30s', '2d', 'p3'], 'D'], ['table_slide', [2, 10, 'd', 'pf'], 'D']],
      [['er_side', [3, 15, 'd', 'p5'], 'C'], ['scaption', [3, 12, 'd', 'p5'], 'C'], ['band_row', [3, 12, '3w'], 'C']],
      [['er_90', [3, 12, '3w'], 'D'], ['ohp_db', [3, 10, '3w'], 'D']],
      [['ohp_db', [4, 8, '2w'], 'D']]],
    ev: [['Hoge-energie ESWT verbetert pijn en functie en bevordert resorptie van het kalkdepot.', 'B', 'Bannuru e.a., 2014 (Ann Intern Med, SR)'], ['Echogeleide barbotage gaf betere resultaten dan alleen een subacromiale injectie.', 'B', 'de Witte e.a., 2013 (Am J Sports Med, RCT)']] });
  add({ id: 'frozen', r: 'sch', n: 'Frozen shoulder (capsulitis adhaesiva)', en: 'Frozen shoulder (adhesive capsulitis)', t: 'STIFF', s: 'Progressief globaal verlies van actieve én passieve ROM, vooral exorotatie. Behandeling op basis van irriteerbaarheid: vroeg corticosteroïdinjectie, daarna mobiliteit en kracht.', h: 'Natuurlijk beloop in fasen (pijnlijk, stijf, ontdooiend) over 1–3 jaar; behandeling versnelt de functie.', rf: RF_SH + ' Diabetes en schildklierproblemen komen vaker voor; let op tumoren of infectie bij atypisch beloop.',
    ex: [[['pendulum', [2, '1m', '3d'], 'C'], ['table_slide', [2, 10, '2d', 'str'], 'C'], ['stick_er', [2, 10, '2d', 'str'], 'C']],
      [['stick_flex', [3, 10, '2d', 'str'], 'B'], ['stick_er', [3, 10, '2d', 'str'], 'B'], ['cross_body', [3, '30s', 'd', 'str'], 'C'], ['wall_slide', [2, 10, 'd'], 'C']],
      [['sleeper', [3, '30s', 'd', 'str'], 'C'], ['er_band', [3, 15, '3w'], 'C'], ['scaption', [3, 12, '3w'], 'C'], ['band_row', [3, 12, '3w'], 'D']]],
    ev: [['Intra-articulaire corticosteroïden in de vroege fase geven sneller pijnverlichting en functie; combineer met mobiliteitsoefeningen.', 'A', 'Kelley e.a., 2013 (JOSPT-richtlijn); Challoumas e.a., 2020 (JAMA Netw Open, SR)'], ['Rekintensiteit afstemmen op irriteerbaarheid: lage intensiteit bij hoge irriteerbaarheid gaf betere resultaten dan agressief rekken.', 'B', 'Kelley e.a., 2013']] });
  add({ id: 'inst_ant', r: 'sch', n: 'Traumatische anterieure instabiliteit (na luxatie)', en: 'Traumatic anterior shoulder instability', t: 'INST', s: 'Na een eerste traumatische luxatie. Hoog recidiefrisico bij jonge, actieve patiënten (bespreek chirurgische optie). Conservatief: dynamische stabiliteit en kracht.', h: 'Kapsel-labrumgenezing 6–12 weken; terugkeer naar contactsport vaak na 3 maanden of later.', rf: RF_SH + ' Zenuwletsel (n. axillaris), fractuur (Hill-Sachs, Bankart-fractuur) of cuffruptuur bij 40+.',
    ex: [[['er_iso', [5, '10s', 'd', 'pf'], 'D'], ['abd_iso', [5, '10s', 'd', 'pf'], 'D'], ['scap_set', [3, '10s', 'd'], 'D']],
      [['er_band', [3, 15, 'd', 'prog'], 'C'], ['ir_band', [3, 15, 'd'], 'C'], ['band_row', [3, 12, '3w'], 'C'], ['serratus_punch', [3, 12, '3w'], 'C'], ['rhythmic', [3, '30s', '3w'], 'D']],
      [['er_90', [3, 12, '3w'], 'D'], ['pushup_plus', [3, 10, '3w'], 'D'], ['ball_wall', [3, '30s', '3w'], 'D']],
      [['pushup', [3, 12, '2w'], 'D'], ['ohp_db', [3, 10, '2w'], 'D']]],
    ev: [['Immobilisatie in exorotatie gaf geen lager recidiefrisico dan in endorotatie; de duur van immobilisatie beïnvloedde het recidief niet duidelijk.', 'B', 'Hanchard e.a., 2014 (Cochrane)'], ['Bij jonge, actieve patiënten is het recidiefrisico hoog; bespreek een chirurgische stabilisatie.', 'B', 'Hanchard e.a., 2014']] });
  add({ id: 'mdi', r: 'sch', n: 'Multidirectionele instabiliteit', en: 'Multidirectional instability', t: 'INST', s: 'Atraumatische instabiliteit in meerdere richtingen, vaak bij hypermobiliteit. Lange, gestructureerde oefentherapie gericht op scapulaire controle en cuffkracht is de eerste keus.', h: 'Verbetering over 3–6 maanden; consistentie is cruciaal.', rf: RF_SH,
    ex: [[['scap_set', [3, '10s', 'd'], 'C'], ['er_iso', [5, '10s', 'd'], 'C'], ['wall_slide', [2, 10, 'd'], 'C']],
      [['er_band', [3, 15, 'd', 'prog'], 'C'], ['band_row', [3, 12, '3w'], 'C'], ['serratus_punch', [3, 12, '3w'], 'C'], ['prone_y', [3, 10, '3w'], 'C']],
      [['rhythmic', [3, '30s', '3w'], 'C'], ['pushup_plus', [3, 10, '3w'], 'C'], ['er_90', [3, 12, '3w'], 'C']],
      [['ohp_db', [3, 10, '2w'], 'D'], ['pushup', [3, 10, '2w'], 'D']]],
    ev: [['Oefentherapie is de eerste behandeling; bewijs bestaat vooral uit kleine studies.', 'C', 'Warby e.a., 2014 (J Shoulder Elbow Surg, SR)']] });
  add({ id: 'ac', r: 'sch', n: 'AC-gewrichtsletsel (Rockwood I–III)', en: 'Acromioclavicular joint injury (Rockwood I–III)', t: 'LIGU', s: 'Val op de schouder. Type I–II en de meeste type III worden conservatief behandeld: kort sling, vroeg bewegen, progressieve belasting.', h: 'Type I–II: terugkeer naar sport in 2–6 weken; type III: 6–12 weken.', rf: RF_SH + ' Type IV–VI of open letsel: verwijzen.',
    ex: [[['pendulum', [2, '1m', '2d'], 'D'], ['table_slide', [2, 10, 'd', 'pf'], 'D'], ['scap_set', [2, '10s', 'd'], 'D']],
      [['er_band', [3, 15, 'd'], 'D'], ['band_row', [3, 12, '3w'], 'D'], ['wall_slide', [2, 10, 'd'], 'D'], ['scaption', [3, 12, '3w'], 'D']],
      [['pushup_plus', [3, 10, '3w'], 'D'], ['ohp_db', [3, 10, '3w'], 'D']],
      [['bench_db', [3, 10, '2w'], 'D'], ['pushup', [3, 12, '2w'], 'D']]],
    ev: [['Voor type III-letsels is er geen duidelijk voordeel van chirurgie boven conservatieve behandeling.', 'B', 'Tamaoki e.a., 2019 (Cochrane)']] });
  add({ id: 'scap_dysk', r: 'sch', n: 'Scapulaire dyskinesie', en: 'Scapular dyskinesis', t: 'GEN', s: 'Afwijkende scapulabeweging, vaak als factor bij schouderpijn. Train controle (serratus, onderste trapezius) en kracht in functionele posities.', h: 'Verbetering van controle in 6–12 weken.', rf: RF_SH + ' Uitgesproken scapula alata: zenuwletsel (n. thoracicus longus, n. accessorius) uitsluiten.',
    ex: [[['scap_set', [3, '10s', 'd'], 'C'], ['wall_slide', [2, 10, 'd'], 'C'], ['pec_str', [3, '30s', 'd', 'str'], 'C']],
      [['prone_y', [3, 10, '3w'], 'C'], ['prone_t', [3, 10, '3w'], 'C'], ['serratus_punch', [3, 12, '3w'], 'C'], ['er_side', [3, 15, '3w'], 'C']],
      [['pushup_plus', [3, 12, '3w'], 'C'], ['face_pull', [3, 12, '3w'], 'C']]],
    ev: [['Consensus: scapulaire revalidatie richt zich op flexibiliteit (pectoralis minor), activatie van serratus anterior en onderste trapezius, en integratie in de kinetische keten.', 'D', 'Kibler e.a., 2013 (BJSM, consensus)'], ['Oefeningen zoals zijlig-exorotatie en buiklig-horizontale abductie activeren de trapezius met weinig bovenste trapezius.', 'C', 'Cools e.a., 2007 (Am J Sports Med, EMG)']] });
  add({ id: 'lhb', r: 'sch', n: 'Tendinopathie lange bicepspees', en: 'Long head of biceps tendinopathy', t: 'TEND', s: 'Anterieure schouderpijn, vaak samen met cuffpathologie. Belastingsmanagement en progressieve belasting van biceps en cuff.', h: 'Zoals andere tendinopathieën: 12 weken of langer.', rf: RF_SH + ' "Popeye-teken" na ruptuur: meestal conservatief, bespreek bij jonge sporters.',
    ex: [[['er_iso', [5, '30s', 'd', 'p3'], 'D'], ['curl_db', [5, '30s', 'd', 'p3'], 'D']],
      [['curl_db', [3, 12, '3w', 'p5,slow'], 'D'], ['er_side', [3, 15, '3w'], 'D'], ['band_row', [3, 12, '3w'], 'D']],
      [['curl_db', [4, 8, '3w', 'hsr'], 'D'], ['ohp_db', [3, 10, '3w'], 'D']],
      [['pushup', [3, 12, '2w'], 'D']]],
    ev: [['Er zijn geen kwalitatieve trials over oefentherapie; behandeling volgt de principes van tendinopathie en cuffrevalidatie.', 'D', 'Expertopinie']] });
  add({ id: 'slap', r: 'sch', n: 'SLAP-letsel / labrumletsel bij bovenhandse sporters', en: 'SLAP / labral lesion in overhead athletes', t: 'INST', s: 'Diepe schouderpijn bij werpen of bovenhandse belasting. Eerst conservatief: GIRD en posterieure stijfheid aanpakken, cuff- en scapulakracht, werpprogressie.', h: 'Terugkeer naar werpen na 3–6 maanden.', rf: RF_SH,
    ex: [[['sleeper', [3, '30s', 'd', 'str'], 'C'], ['cross_body', [3, '30s', 'd', 'str'], 'C'], ['er_iso', [5, '10s', 'd'], 'D']],
      [['er_band', [3, 15, 'd'], 'C'], ['band_row', [3, 12, '3w'], 'C'], ['prone_y', [3, 10, '3w'], 'C']],
      [['er_90', [3, 12, '3w'], 'C'], ['rhythmic', [3, '30s', '3w'], 'D'], ['pushup_plus', [3, 10, '3w'], 'D']],
      [['ohp_db', [3, 10, '2w'], 'D']]],
    ev: [['Een deel van de bovenhandse sporters kon na niet-operatieve behandeling terugkeren naar sport.', 'C', 'Edwards e.a., 2010 (Am J Sports Med)']] });
  add({ id: 'humfract', r: 'sch', n: 'Proximale humerusfractuur (conservatief)', en: 'Proximal humerus fracture (non-operative)', t: 'FRACT', s: 'Meestal oudere patiënt na val. Bij de meeste verplaatste fracturen geen beter resultaat met chirurgie. Vroeg slingeren, daarna geleidelijk ROM en kracht.', h: 'Consolidatie 6–8 weken; functie verbetert tot 1 jaar.', rf: 'Rode vlaggen: neurovasculair letsel (n. axillaris), pathologische fractuur, valoorzaak (syncope).',
    ex: [[['pendulum', [3, '1m', '3d'], 'C'], ['elbow_rom', [2, 10, '2d'], 'D'], ['grip', [3, 10, '2d'], 'D']],
      [['table_slide', [3, 10, '2d'], 'D'], ['stick_flex', [3, 10, '2d'], 'D'], ['stick_er', [3, 10, '2d'], 'D'], ['wall_slide', [2, 10, 'd'], 'D']],
      [['er_band', [3, 15, '3w'], 'D'], ['scaption', [3, 12, '3w'], 'D'], ['band_row', [3, 12, '3w'], 'D']]],
    ev: [['Bij verplaatste proximale humerusfracturen gaf chirurgie geen beter resultaat dan conservatieve behandeling na 2 jaar.', 'A', 'Rangan e.a., 2015 (JAMA, PROFHER)']] });
  add({ id: 'postop_rc', r: 'sch', n: 'Na rotator-cuffhechting', en: 'After rotator cuff repair', t: 'POSTOP', post: 1, s: 'Protocol van de chirurg volgt de grootte en kwaliteit van de hechting. Passieve ROM vroeg is veilig; actieve belasting en kracht volgen de genezing van pees op bot.', h: 'Pees-botgenezing: 6–12 weken voor basisstevigheid, rijping tot 6–12 maanden.', wk: ['0–6', '6–12', '12–20', '20+'], rf: 'Rode vlaggen: infectie (koorts, roodheid, wondlekkage), trombose, plots krachtverlies (herruptuur), complex regionaal pijnsyndroom.',
    ex: [[['pendulum', [3, '1m', '3d'], 'B'], ['elbow_rom', [2, 10, '3d'], 'D'], ['grip', [3, 10, '3d'], 'D'], ['scap_set', [3, '10s', 'd'], 'D']],
      [['stick_flex', [3, 10, '2d'], 'B'], ['stick_er', [3, 10, '2d'], 'B'], ['table_slide', [3, 10, '2d'], 'D'], ['er_iso', [5, '10s', 'd', 'pf'], 'D']],
      [['er_band', [3, 15, '3w'], 'D'], ['scaption', [3, 12, '3w'], 'D'], ['band_row', [3, 12, '3w'], 'D'], ['wall_slide', [2, 10, 'd'], 'D']],
      [['er_90', [3, 12, '3w'], 'D'], ['ohp_db', [3, 10, '2w'], 'D']]],
    ev: [['Vroege mobilisatie gaf geen hoger herscheurrisico en soms sneller herstel van ROM dan uitgestelde mobilisatie.', 'B', 'Mazuquin e.a., 2018 (BJSM, overzicht van SR)'], ['Het protocol van de chirurg gaat altijd voor.', 'D', 'Expertopinie']] });
  add({ id: 'postop_stab', r: 'sch', n: 'Na schouderstabilisatie (Bankart / Latarjet)', en: 'After shoulder stabilisation (Bankart / Latarjet)', t: 'POSTOP', post: 1, s: 'Bescherm de herstelling (exorotatielimiet volgens chirurg), daarna progressieve dynamische stabiliteit en sportspecifieke belasting.', h: 'Terugkeer naar contactsport doorgaans na 4–6 maanden (Latarjet vaak iets sneller dan Bankart).', wk: ['0–6', '6–12', '12–16', '16+'], rf: 'Rode vlaggen: infectie, zenuwletsel, herluxatie.',
    ex: [[['pendulum', [2, '1m', '2d'], 'D'], ['elbow_rom', [2, 10, '2d'], 'D'], ['scap_set', [3, '10s', 'd'], 'D']],
      [['stick_flex', [3, 10, '2d'], 'D'], ['stick_er', [3, 10, '2d', 'pf'], 'D'], ['er_iso', [5, '10s', 'd'], 'D'], ['band_row', [3, 12, '3w'], 'D']],
      [['er_band', [3, 15, '3w'], 'D'], ['serratus_punch', [3, 12, '3w'], 'D'], ['rhythmic', [3, '30s', '3w'], 'D']],
      [['er_90', [3, 12, '3w'], 'D'], ['pushup', [3, 12, '2w'], 'D'], ['ohp_db', [3, 10, '2w'], 'D']]],
    ev: [['Er is weinig vergelijkend onderzoek naar revalidatieprotocollen; volg het protocol van de chirurg en werk criteria-gebaseerd.', 'D', 'Expertopinie']] });
  add({ id: 'postop_tsa', r: 'sch', n: 'Na schouderprothese (anatomisch of omgekeerd)', en: 'After shoulder replacement (anatomic or reverse)', t: 'POSTOP', post: 1, s: 'Anatomisch: subscapularis beschermen (exorotatielimiet). Omgekeerd: deltoïd is de motor, vermijd combinatie van extensie-adductie-endorotatie in de vroege fase (luxatierisico).', h: 'Functie verbetert tot 12 maanden.', wk: ['0–6', '6–12', '12–20', '20+'], rf: 'Rode vlaggen: infectie, luxatie, zenuwletsel, periprothetische fractuur.',
    ex: [[['pendulum', [2, '1m', '3d'], 'D'], ['elbow_rom', [2, 10, '3d'], 'D'], ['grip', [3, 10, '3d'], 'D']],
      [['stick_flex', [3, 10, '2d'], 'D'], ['table_slide', [3, 10, '2d'], 'D'], ['ant_delt', [3, 10, 'd'], 'D']],
      [['scaption', [3, 12, '3w'], 'D'], ['er_band', [3, 12, '3w'], 'D'], ['band_row', [3, 12, '3w'], 'D']],
      [['ohp_db', [3, 10, '2w'], 'D']]],
    ev: [['Richtlijn: bied revalidatie aan op maat van het type prothese en het protocol van de chirurg.', 'D', 'NICE NG157, 2020 (gewrichtsvervanging)']] });

  // ============ ELLEBOOG ============
  const RF_EL = 'Rode vlaggen: zwelling na trauma (fractuur, distale bicepsruptuur met "hook test" positief), neurologische uitval (n. ulnaris, n. radialis), radiculaire uitstraling vanuit de nek, systemische artritis.';
  add({ id: 'lat_epi', r: 'ell', n: 'Laterale epicondylalgie (tenniselleboog)', en: 'Lateral elbow tendinopathy (tennis elbow)', t: 'TEND', s: 'Pijn laterale epicondyl bij grijpen en polsextensie. Progressieve belasting van de polsextensoren met educatie; corticosteroïdinjecties geven slechtere resultaten op lange termijn.', h: 'Natuurlijk beloop 6–12 maanden; oefentherapie versnelt het herstel.', rf: RF_EL,
    ex: [[['wrist_iso', [5, '45s', '2d', 'p3,iso70'], 'C'], ['grip', [3, 10, 'd', 'p3'], 'C']],
      [['wrist_ecc', [3, 15, 'd', 'p5,ecc'], 'B'], ['tyler', [3, 15, 'd', 'p5'], 'B'], ['wrist_hsr', [3, 12, '3w', 'hsr'], 'C'], ['pro_sup', [3, 12, '3w'], 'C']],
      [['wrist_hsr', [4, 8, '3w', 'hsr,prog'], 'C'], ['band_row', [3, 12, '3w'], 'D'], ['curl_db', [3, 10, '3w'], 'D']],
      [['grip', [3, 10, '2w'], 'D']]],
    ev: [['Corticosteroïdinjectie gaf op 1 jaar slechtere resultaten en meer recidieven dan placebo; kinesitherapie gaf geen duidelijk extra voordeel boven placebo op 1 jaar.', 'A', 'Coombes e.a., 2013 (JAMA, RCT)'], ['Kinesitherapie (mobilisatie en oefeningen) was op 6 weken beter dan afwachten en injectie op lange termijn.', 'B', 'Bisset e.a., 2006 (BMJ, RCT)'], ['De Tyler twist met een FlexBar toegevoegd aan standaard behandeling verminderde pijn sterk.', 'B', 'Tyler e.a., 2010 (J Shoulder Elbow Surg, RCT)']] });
  add({ id: 'med_epi', r: 'ell', n: 'Mediale epicondylalgie (golferselleboog)', en: 'Medial elbow tendinopathy (golfer\'s elbow)', t: 'TEND', s: 'Pijn mediale epicondyl bij grijpen, polsflexie en pronatie. Principes van peesbelasting zoals bij laterale epicondylalgie.', h: '3–6 maanden.', rf: RF_EL + ' Let op n. ulnaris-klachten.',
    ex: [[['grip', [5, '30s', '2d', 'p3'], 'D']],
      [['wrist_flex_ecc', [3, 15, 'd', 'p5'], 'D'], ['pro_sup', [3, 12, '3w'], 'D']],
      [['wrist_flex_ecc', [4, 8, '3w', 'hsr'], 'D'], ['curl_db', [3, 10, '3w'], 'D']],
      [['grip', [3, 10, '2w'], 'D']]],
    ev: [['Weinig specifiek onderzoek; principes van progressieve peesbelasting worden toegepast.', 'D', 'Expertopinie']] });
  add({ id: 'dist_bic', r: 'ell', n: 'Distale bicepstendinopathie', en: 'Distal biceps tendinopathy', t: 'TEND', s: 'Pijn in de elleboogplooi bij supinatie en flexie tegen weerstand. Sluit een (partiële) ruptuur uit.', h: '3–6 maanden.', rf: RF_EL,
    ex: [[['curl_db', [5, '30s', 'd', 'p3'], 'D']],
      [['curl_db', [3, 12, '3w', 'slow,p5'], 'D'], ['pro_sup', [3, 12, '3w'], 'D']],
      [['curl_db', [4, 8, '3w', 'hsr'], 'D']],
      [['band_row', [3, 12, '2w'], 'D']]],
    ev: [['Weinig onderzoek; volgt de principes van tendinopathie.', 'D', 'Expertopinie']] });
  add({ id: 'elb_stiff', r: 'ell', n: 'Stijve elleboog na fractuur of immobilisatie', en: 'Stiff elbow after fracture or immobilisation', t: 'FRACT', s: 'Flexie- en vooral extensiebeperking. Frequent, actief bewegen; kortdurende statische eindstandrek.', h: 'ROM-winst vooral in de eerste 3–6 maanden.', rf: RF_EL + ' Heterotope ossificatie bij harde eindstand en toenemende stijfheid.',
    ex: [[['elbow_rom', [3, 10, '3d'], 'D'], ['grip', [3, 10, '3d'], 'D'], ['wrist_rom', [2, 10, '2d'], 'D']],
      [['elbow_rom', [3, 10, '3d', 'str'], 'D'], ['pro_sup', [3, 12, 'd'], 'D']],
      [['curl_db', [3, 12, '3w'], 'D'], ['triceps_ext', [3, 12, '3w'], 'D']]],
    ev: [['Er zijn weinig trials; actieve mobiliteit en geleidelijke belasting zijn de basis.', 'D', 'Expertopinie']] });
  add({ id: 'ucl', r: 'ell', n: 'Mediale collaterale ligamentoverbelasting (werpers)', en: 'Ulnar collateral ligament overload (throwers)', t: 'LIGU', s: 'Mediale elleboogpijn bij werpen. Rust van werpen, kracht van flexor-pronatormassa, schouder en romp, daarna gestructureerd werpprogramma.', h: 'Terugkeer naar werpen na 6–12 weken bij partieel letsel.', rf: RF_EL,
    ex: [[['grip', [3, 10, 'd'], 'D'], ['wrist_flex_ecc', [3, 12, 'd'], 'D']],
      [['pro_sup', [3, 12, '3w'], 'D'], ['er_band', [3, 15, '3w'], 'D'], ['band_row', [3, 12, '3w'], 'D']],
      [['er_90', [3, 12, '3w'], 'D'], ['pallof', [3, 10, '3w'], 'D']],
      [['face_pull', [3, 12, '2w'], 'D']]],
    ev: [['Conservatieve behandeling met gefaseerde werpopbouw is eerste keus bij partiële letsels; bewijs vooral uit cohortstudies.', 'C', 'Expertopinie en cohortstudies']] });

  // ============ POLS EN HAND ============
  const RF_HA = 'Rode vlaggen: scafoïdfractuur (pijn in de tabatière na val), thenaratrofie of progressieve uitval, infectie (flexorpeesschede), systemische artritis.';
  add({ id: 'cts', r: 'pol', n: 'Carpaletunnelsyndroom', en: 'Carpal tunnel syndrome', t: 'NEUR', s: 'Tintelingen in duim tot ringvinger, vaak \'s nachts. Licht tot matig: nachtspalk in neutrale pols, educatie en eventueel zenuw- en peesglijders. Ernstig of progressief: verwijzen.', h: 'Licht tot matig verbetert vaak in 6–12 weken.', rf: RF_HA,
    ex: [[['median_glide', [2, 5, '2d', 'tol'], 'C'], ['tendon_glide', [2, 5, '2d'], 'C']],
      [['grip', [3, 10, 'd'], 'D'], ['wrist_rom', [2, 10, 'd'], 'D']],
      [['grip', [3, 10, '3w'], 'D']]],
    ev: [['Nachtspalken in neutrale positie worden aanbevolen bij licht tot matig carpaletunnelsyndroom.', 'B', 'Erickson e.a., 2019 (JOSPT-richtlijn CTS)'], ['Bewijs voor zenuw- en peesglijders is beperkt en van lage kwaliteit.', 'C', 'Page e.a., 2012 (Cochrane)']] });
  add({ id: 'dequervain', r: 'pol', n: 'Tendinopathie van De Quervain', en: 'De Quervain\'s tenosynovitis', t: 'TEND', s: 'Pijn radiale pols bij duimbewegingen (test van Finkelstein/Eichhoff). Duimspalk, belastingsadvies (bv. jonge ouders), corticosteroïdinjectie, daarna geleidelijke belasting.', h: '6–12 weken.', rf: RF_HA,
    ex: [[['wrist_rom', [2, 10, 'd', 'pf'], 'D'], ['thumb_abd', [5, '20s', 'd', 'p3'], 'D']],
      [['thumb_abd', [3, 15, 'd', 'p3'], 'D'], ['pinch', [3, 10, 'd'], 'D']],
      [['wrist_hsr', [3, 12, '3w'], 'D'], ['grip', [3, 10, '3w'], 'D']],
      [['grip', [3, 10, '2w'], 'D']]],
    ev: [['Injectie met corticosteroïden, al dan niet met spalk, is het best onderbouwd; oefentherapie volgt expertopinie.', 'C', 'Expertopinie']] });
  add({ id: 'dist_radius', r: 'pol', n: 'Distale radiusfractuur (na immobilisatie)', en: 'Distal radius fracture (after immobilisation)', t: 'FRACT', s: 'Na gips of osteosynthese. Vroeg vingers en schouder bewegen; na immobilisatie actief ROM, daarna kracht en functie.', h: 'Consolidatie 6 weken; functie verbetert tot 6–12 maanden.', rf: RF_HA + ' Complex regionaal pijnsyndroom: buitenproportionele pijn, zwelling en kleurverandering.',
    ex: [[['tendon_glide', [3, 5, '3d'], 'D'], ['elbow_rom', [2, 10, '2d'], 'D'], ['wall_slide', [2, 10, 'd'], 'D']],
      [['wrist_rom', [3, 10, '3d'], 'C'], ['pro_sup', [3, 10, '2d'], 'C'], ['dart', [3, 10, '2d'], 'D']],
      [['grip', [3, 10, 'd', 'prog'], 'C'], ['wrist_hsr', [3, 12, '3w'], 'D'], ['pushup', [2, 10, '3w'], 'D']]],
    ev: [['Er is onvoldoende bewijs om één revalidatieaanpak boven een andere te verkiezen; een thuisprogramma met instructie is vaak voldoende.', 'C', 'Handoll e.a., 2015 (Cochrane)']] });
  add({ id: 'cmc1_oa', r: 'pol', n: 'Duimbasisartrose (CMC-1)', en: 'Thumb base osteoarthritis (CMC-1)', t: 'OA', s: 'Pijn aan de duimbasis bij knijpen en draaien. Educatie, gewrichtsbescherming, oefentherapie en eventueel een orthese.', h: 'Chronisch, met wisselend verloop; oefentherapie verbetert pijn en functie.', rf: RF_HA,
    ex: [[['thumb_abd', [3, 10, 'd', 'p5'], 'B'], ['tendon_glide', [2, 5, 'd'], 'C']],
      [['thumb_abd', [3, 15, 'd', 'prog'], 'B'], ['pinch', [3, 10, 'd'], 'B'], ['grip', [3, 10, 'd'], 'B'], ['finger_ext', [3, 12, 'd'], 'C']],
      [['pinch', [3, 10, '3w'], 'C']]],
    ev: [['Oefentherapie geeft een kleine verbetering van pijn, functie en stijfheid bij handartrose.', 'B', 'Østerås e.a., 2017 (Cochrane)']] });
  add({ id: 'trigger', r: 'pol', n: 'Triggervinger', en: 'Trigger finger', t: 'TEND', s: 'Haperen of vastzitten van een vinger bij buigen. Spalk en corticosteroïdinjectie zijn eerste keus; peesglijders en belastingsadvies ondersteunen.', h: 'Weken tot maanden.', rf: RF_HA,
    ex: [[['tendon_glide', [3, 5, '2d', 'pf'], 'D']],
      [['tendon_glide', [3, 5, 'd'], 'D'], ['finger_ext', [3, 12, 'd'], 'D']],
      [['grip', [3, 10, '3w'], 'D']],
      [['grip', [3, 10, '2w'], 'D']]],
    ev: [['Spalk en corticosteroïdinjectie zijn het best onderbouwd; oefeningen volgen expertopinie.', 'D', 'Expertopinie']] });
  add({ id: 'tfcc', r: 'pol', n: 'Ulnaire polspijn / TFCC-letsel', en: 'Ulnar wrist pain / TFCC injury', t: 'LIGU', s: 'Pijn aan de pinkzijde van de pols bij steunen en draaien. Belastingsaanpassing, eventueel spalk, daarna progressieve kracht en proprioceptie.', h: '6–12 weken conservatief.', rf: RF_HA + ' Instabiliteit van het distale radio-ulnaire gewricht: verwijzen.',
    ex: [[['wrist_rom', [2, 10, 'd', 'pf'], 'D'], ['grip', [3, 10, 'd', 'p3'], 'D']],
      [['pro_sup', [3, 12, 'd'], 'D'], ['dart', [3, 10, 'd'], 'D'], ['wrist_hsr', [3, 12, '3w'], 'D']],
      [['pushup', [3, 10, '3w'], 'D'], ['carry', [3, '30s', '3w'], 'D']],
      [['pushup', [3, 12, '2w'], 'D']]],
    ev: [['Weinig onderzoek; conservatieve behandeling met belastingsopbouw is gangbaar.', 'D', 'Expertopinie']] });

  // ============ RUG EN BEKKEN ============
  add({ id: 'lrp_acuut', r: 'rug', n: 'Acute aspecifieke lage rugpijn', en: 'Acute non-specific low back pain', t: 'NSP', s: 'Geruststelling, actief blijven en terugkeer naar normale activiteiten. Geen beeldvorming zonder rode vlaggen.', h: 'Groot deel verbetert sterk in de eerste 6 weken; recidieven komen vaak voor.', rf: RF_SPINE,
    ex: [[['walk', [1, '20m', 'd', 'talk'], 'A'], ['cat_camel', [2, 10, '2d', 'pf'], 'C'], ['knee_chest', [3, '20s', 'd'], 'D']],
      [['bird_dog', [3, '8s', 'd'], 'C'], ['bridge', [3, 12, 'd'], 'C'], ['side_plank_k', [3, '15s', 'd'], 'C'], ['hinge_dowel', [2, 10, 'd'], 'D']],
      [['goblet', [3, 10, '3w', 'rir2'], 'C'], ['rdl_db', [3, 10, '3w', 'rir2'], 'C'], ['aerobic', [1, '30m', '3w'], 'B']]],
    ev: [['Richtlijnen bevelen geruststelling, actief blijven en zelfmanagement aan; geen routinematige beeldvorming.', 'A', 'NICE NG59, 2016; Oliveira e.a., 2018 (Eur Spine J, overzicht van richtlijnen)']] });
  add({ id: 'lrp_chron', r: 'rug', n: 'Chronische aspecifieke lage rugpijn', en: 'Chronic non-specific low back pain', t: 'NSP', s: 'Klachten > 12 weken. Oefentherapie in welke vorm dan ook is effectief; kies wat de patiënt graag doet. Combineer met pijneducatie en aandacht voor psychosociale factoren.', h: 'Wisselend verloop; doel is functie en zelfmanagement.', rf: RF_SPINE,
    ex: [[['walk', [1, '30m', 'd', 'talk'], 'B'], ['cat_camel', [2, 10, 'd'], 'C'], ['bird_dog', [3, '8s', 'd'], 'B']],
      [['curl_up', [3, '8s', 'd'], 'B'], ['side_plank_k', [3, '20s', 'd'], 'B'], ['bridge', [3, 12, '3w'], 'B'], ['goblet', [3, 10, '3w', 'rir2'], 'B'], ['rdl_db', [3, 10, '3w', 'rir2'], 'B']],
      [['deadlift', [4, 6, '2w', 'prog'], 'B'], ['carry', [3, '40s', '2w'], 'C'], ['aerobic', [1, '30m', '3w'], 'B']]],
    ev: [['Oefentherapie vermindert pijn en verbetert functie bij chronische lage rugpijn in vergelijking met geen behandeling of gebruikelijke zorg.', 'A', 'Hayden e.a., 2021 (Cochrane)'], ['Pilates, stabilisatie/motorische controle en krachttraining scoorden het best; de keuze mag volgen wat de patiënt graag doet.', 'B', 'Owen e.a., 2020 (BJSM, netwerkmeta-analyse)']] });
  add({ id: 'lrs', r: 'rug', n: 'Lumbosacraal radiculair syndroom (hernia)', en: 'Lumbar radicular syndrome (sciatica)', t: 'NEUR', s: 'Uitstralende beenpijn onder de knie in een dermatoom, eventueel met uitval. Meestal gunstig beloop. Houdingen en bewegingen die centraliseren, zenuwglijders, actief blijven.', h: 'De meerderheid verbetert in 6–12 weken; vroege chirurgie versnelt het herstel maar geeft na 1 jaar vergelijkbare resultaten.', rf: RF_SPINE,
    ex: [[['prone_ext', [3, 10, '2d', 'tol'], 'C'], ['sciatic_slider', [2, 10, '2d', 'tol'], 'C'], ['walk', [1, '15m', '2d'], 'C']],
      [['bird_dog', [3, '8s', 'd'], 'C'], ['bridge', [3, 12, 'd'], 'C'], ['side_plank_k', [3, '15s', 'd'], 'C']],
      [['hinge_dowel', [2, 10, 'd'], 'D'], ['goblet', [3, 10, '3w'], 'D'], ['aerobic', [1, '30m', '3w'], 'C']]],
    ev: [['Vroege chirurgie gaf sneller pijnverlichting, maar na 1 jaar waren de resultaten gelijk aan langdurige conservatieve behandeling.', 'A', 'Peul e.a., 2007 (NEJM)'], ['Richtlijn: oefenprogramma en actief blijven; overweeg verwijzing bij aanhoudende ernstige radiculaire pijn.', 'B', 'NICE NG59, 2016']] });
  add({ id: 'stenose', r: 'rug', n: 'Lumbale stenose (neurogene claudicatio)', en: 'Lumbar spinal stenosis', t: 'NEUR', s: 'Beenklachten bij staan en wandelen, verlichting bij voorover buigen of zitten. Flexiegerichte oefeningen, fietsen en algemene conditie.', h: 'Chronisch; kinesitherapie geeft vergelijkbare resultaten als decompressie bij een deel van de patiënten.', rf: RF_SPINE + ' Vasculaire claudicatio uitsluiten (pulsaties, rustpijn).',
    ex: [[['knee_chest', [3, '20s', '2d'], 'C'], ['pelvic_tilt', [2, 10, 'd'], 'C'], ['bike', [1, '15m', 'd', 'talk'], 'B']],
      [['bridge', [3, 12, 'd'], 'C'], ['bird_dog', [3, '8s', 'd'], 'C'], ['sit_stand', [3, 10, 'd'], 'C'], ['walk', [1, '20m', 'd'], 'C']],
      [['goblet', [3, 10, '3w'], 'C'], ['step_up', [3, 10, '3w'], 'C'], ['bike', [1, '30m', '3w'], 'B']]],
    ev: [['Chirurgische decompressie en kinesitherapie gaven vergelijkbare resultaten na 2 jaar.', 'B', 'Delitto e.a., 2015 (Ann Intern Med, RCT)']] });
  add({ id: 'spondylolyse', r: 'rug', n: 'Spondylolyse / spondylolisthesis (jonge sporter)', en: 'Spondylolysis / spondylolisthesis (young athlete)', t: 'GEN', s: 'Extensiegebonden lage rugpijn bij jonge sporters (turnen, cricket, voetbal). Relatieve rust van extensie- en rotatiebelasting, daarna rompstabiliteit en geleidelijke terugkeer.', h: 'Terugkeer naar sport meestal na 3–6 maanden.', rf: RF_SPINE + ' Neurologische uitval of hooggradige slip: verwijzen.',
    ex: [[['dead_bug', [3, 8, 'd'], 'D'], ['curl_up', [3, '8s', 'd'], 'D'], ['walk', [1, '20m', 'd'], 'D']],
      [['side_plank_k', [3, '20s', 'd'], 'D'], ['bird_dog', [3, '8s', 'd'], 'D'], ['bridge', [3, 12, 'd'], 'D'], ['pallof', [3, 10, '3w'], 'D']],
      [['goblet', [3, 10, '3w'], 'D'], ['carry', [3, '30s', '3w'], 'D']]],
    ev: [['Conservatieve behandeling met activiteitsaanpassing en rompoefeningen is gangbaar; bewijs komt vooral uit cohortstudies.', 'C', 'Expertopinie en cohortstudies']] });
  add({ id: 'bekkenpijn', r: 'rug', n: 'Zwangerschapsgerelateerde bekkengordelpijn', en: 'Pregnancy-related pelvic girdle pain', t: 'NSP', s: 'Pijn rond SI-gewrichten en/of symfyse tijdens of na de zwangerschap. Educatie, belastingsadvies, individuele oefentherapie, eventueel bekkenband.', h: 'Grootste deel herstelt binnen 3 maanden postpartum.', rf: RF_SPINE + ' Bij zwangerschap: pre-eclampsie, trombose, vroeggeboorte-signalen.',
    ex: [[['pelvic_tilt', [2, 10, 'd'], 'C'], ['breath', [1, '5m', 'd'], 'D'], ['walk', [1, '15m', 'd'], 'C']],
      [['clam', [3, 12, 'd'], 'C'], ['bridge', [3, 10, 'd'], 'C'], ['adduct_squeeze', [3, '10s', 'd'], 'C'], ['bird_dog', [3, '8s', 'd'], 'C']],
      [['sit_stand', [3, 10, 'd'], 'D'], ['side_plank_k', [3, '15s', '3w'], 'D']]],
    ev: [['Europese richtlijn: individuele oefentherapie, educatie en eventueel een bekkengordel worden aanbevolen.', 'B', 'Vleeming e.a., 2008 (Eur Spine J, Europese richtlijn)']] });
  add({ id: 'thor_pijn', r: 'rug', n: 'Aspecifieke thoracale rugpijn', en: 'Non-specific thoracic back pain', t: 'NSP', s: 'Pijn in de bovenrug zonder specifieke oorzaak. Mobiliteit, kracht van schoudergordel en romp, algemene activiteit.', h: 'Meestal goedaardig verloop in weken.', rf: 'Rode vlaggen: cardiale of pulmonale pijn, osteoporotische wervelfractuur, maligniteit, infectie, aortadissectie.',
    ex: [[['open_book', [2, 10, 'd'], 'C'], ['thor_ext', [2, 8, 'd'], 'C'], ['cat_camel', [2, 10, 'd'], 'D']],
      [['band_row', [3, 12, '3w'], 'D'], ['prone_t', [3, 10, '3w'], 'D'], ['prone_y', [3, 10, '3w'], 'D']],
      [['face_pull', [3, 12, '3w'], 'D'], ['aerobic', [1, '30m', '3w'], 'D']]],
    ev: [['Beperkt onderzoek; thoracale manipulatie kan op korte termijn helpen, oefentherapie volgt expertopinie.', 'C', 'Expertopinie']] });
  add({ id: 'osteoporose', r: 'rug', n: 'Osteoporose en preventie van wervelfracturen', en: 'Osteoporosis and vertebral fracture prevention', t: 'GEN', s: 'Progressieve krachttraining (ook zwaar, onder begeleiding), impactoefeningen, balans en houdingstraining. Vermijd herhaald diep buigen met belasting bij een recente wervelfractuur.', h: 'Botadaptatie vraagt maanden (6–12 maanden training).', rf: 'Rode vlaggen: acute rugpijn na minimaal trauma (wervelfractuur), lengteverlies, valincidenten.',
    ex: [[['sit_stand', [3, 10, '3w'], 'B'], ['back_ext', [3, 10, '3w'], 'C'], ['balance_sl', [3, '30s', 'd'], 'B']],
      [['goblet', [5, 5, '2w', 'prog'], 'B'], ['deadlift', [5, 5, '2w', 'prog'], 'B'], ['ohp_db', [5, 5, '2w', 'prog'], 'B'], ['jump_land', [5, 5, '2w'], 'B']],
      [['step_up', [3, 10, '2w'], 'C'], ['tandem', [3, '30s', 'd'], 'B'], ['walk', [1, '30m', 'd'], 'C']]],
    ev: [['Begeleide zware krachttraining en impacttraining (5×5 aan ±85% 1RM) verbeterde botdensiteit zonder ernstige bijwerkingen bij vrouwen met lage botmassa.', 'B', 'Watson e.a., 2018 (J Bone Miner Res, LIFTMOR)'], ['Consensus: progressieve krachttraining en balanstraining worden aanbevolen bij osteoporose, ook na een wervelfractuur.', 'D', 'Giangregorio e.a., 2014 (Osteoporos Int, Too Fit To Fracture)']] });
  add({ id: 'axspa', r: 'rug', n: 'Axiale spondyloartritis (ziekte van Bechterew)', en: 'Axial spondyloarthritis', t: 'GEN', s: 'Inflammatoire rugpijn (ochtendstijfheid > 30 min, beter bij bewegen). Regelmatige oefentherapie (mobiliteit, kracht, conditie) naast medicamenteuze behandeling.', h: 'Chronisch; levenslang bewegen.', rf: 'Rode vlaggen: uveïtis, plots verergerende rugpijn (fractuur in stijve wervelkolom na minimaal trauma).',
    ex: [[['cat_camel', [2, 10, 'd'], 'B'], ['open_book', [2, 10, 'd'], 'B'], ['thor_ext', [2, 8, 'd'], 'B']],
      [['back_ext', [3, 10, '3w'], 'B'], ['bird_dog', [3, '8s', '3w'], 'C'], ['goblet', [3, 10, '2w'], 'C'], ['aerobic', [1, '30m', '3w'], 'B']],
      [['hip_flexor_str', [3, '30s', 'd'], 'C'], ['bike', [1, '30m', '3w'], 'C']]],
    ev: [['Educatie en regelmatige oefentherapie worden aanbevolen bij axiale spondyloartritis.', 'A', 'Ramiro e.a., 2023 (Ann Rheum Dis, ASAS-EULAR 2022)']] });
  add({ id: 'postop_disc', r: 'rug', n: 'Na lumbale discectomie', en: 'After lumbar discectomy', t: 'POSTOP', post: 1, s: 'Actieve revalidatie vanaf ongeveer 4–6 weken na de operatie is effectiever dan geen behandeling. Vroeg wandelen.', h: 'Terugkeer naar werk vaak na 4–8 weken.', wk: ['0–4', '4–8', '8–12', '12+'], rf: RF_SPINE + ' Recidief hernia, wondinfectie, liquorlek.',
    ex: [[['walk', [1, '15m', '2d'], 'C'], ['pelvic_tilt', [2, 10, 'd'], 'D']],
      [['bird_dog', [3, '8s', 'd'], 'B'], ['bridge', [3, 12, 'd'], 'B'], ['side_plank_k', [3, '15s', 'd'], 'B'], ['curl_up', [3, '8s', 'd'], 'B']],
      [['goblet', [3, 10, '3w'], 'C'], ['rdl_db', [3, 10, '3w'], 'C'], ['aerobic', [1, '30m', '3w'], 'C']],
      [['deadlift', [3, 8, '2w'], 'D'], ['carry', [3, '30s', '2w'], 'D']]],
    ev: [['Oefenprogramma\'s die 4–6 weken na de operatie starten, verminderen pijn en beperkingen meer dan geen behandeling; er is geen bewijs dat ze het reoperatierisico verhogen.', 'B', 'Oosterhuis e.a., 2014 (Cochrane)']] });

  return { REG, REG_EN, LV, T, EDU, C, add };
})();

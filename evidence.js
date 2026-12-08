// daily.workout: extra, motiverende evidentie per oefening.
// Elke bron is online gecontroleerd. Tiers: A = groeistudie/RCT of meta-analyse daarvan,
// B = EMG of biomechanica, O = bevolkingsonderzoek (verband, geen oorzaak).
window.WEVX = (function () {
  const F = {
    longevity: ['O', '30 tot 60 minuten krachttraining per week hing samen met 10–20% minder kans op vroegtijdig overlijden, hart- en vaatziekten en kanker.', 'Momma e.a., 2022 (BJSM)'],
    mood: ['A', 'Krachttraining verminderde depressieve klachten duidelijk, ook bij mensen die weinig kracht wonnen.', 'Gordon e.a., 2018 (JAMA Psychiatry)'],
    early: ['A', 'Na ongeveer 3 weken trainen was spiergroei al meetbaar. Volhouden loont dus snel.', 'Seynnes e.a., 2007'],
    volume: ['A', 'Wie 10 of meer sets per spiergroep per week deed, kreeg meer spiergroei dan wie minder deed.', 'Schoenfeld, Ogborn & Krieger, 2017'],
    light: ['A', 'Lichte belasting tot falen gaf evenveel spiergroei als zware belasting. Je hebt dus geen zware gewichten nodig.', 'Schoenfeld e.a., 2015'],
    loads: ['A', 'Zwaar en licht gaven vergelijkbare spiergroei; zwaarder trainen gaf wel meer maximale kracht.', 'Schoenfeld e.a., 2017 (JSCR)'],
    pushup: ['A', 'Push-ups gaven na 8 weken evenveel groei van borst en triceps als bankdrukken op 40% van het maximum.', 'Kikuchi & Nakazato, 2017'],
    bandpush: ['A', 'Push-ups met een elastiek (6RM) gaven na 5 weken evenveel krachtwinst als bankdrukken.', 'Calatayud e.a., 2015'],
    overhead: ['A', 'Triceps trainen met de arm boven je hoofd gaf ongeveer 1,4 keer meer tricepsgroei dan met de arm naast je lichaam.', 'Maeo e.a., 2023'],
    chinpull: ['B', 'Chin-ups vroegen meer van de biceps en borst, pull-ups meer van de onderste trapezius.', 'Youdas e.a., 2010'],
    invrow: ['B', 'De inverted row gaf hoge activatie van lats en bovenrug bij een lage belasting van de lage rug.', 'Fenwick, Brown & McGill, 2009'],
    neck: ['A', 'Krachttraining voor nek en schouders (onder andere laterale raises, reverse flies, rows en shrugs) verminderde nekpijn bij vrouwen met computerwerk met ongeveer 79%.', 'Andersen e.a., 2008'],
    cuff: ['A', 'Een gericht programma voor rotatorcuff en schouderbladspieren hield bij schouderpijn veel mensen weg van een operatie (20% tegenover 63% die alsnog opereerden).', 'Holmgren e.a., 2012 (BMJ)'],
    scap: ['B', 'Buiklig en zijliggend trainen activeerde de middelste en onderste trapezius met weinig bovenste trapezius.', 'Cools e.a., 2007'],
    abs: ['A', 'Buikoefeningen alleen deden het buikvet niet verdwijnen, maar maakten de buikspieren wel duidelijk sterker en taaier.', 'Vispute e.a., 2011'],
    back: ['A', 'Oefentherapie verminderde pijn en beperkingen bij chronische lage rugpijn.', 'Hayden e.a., 2021 (Cochrane)'],
    backtype: ['A', 'Krachttraining en stabilisatie-oefeningen behoorden tot de meest effectieve oefenvormen bij chronische lage rugpijn.', 'Owen e.a., 2020'],
    nordic: ['A', 'Programma’s met Nordic hamstring curls halveerden het aantal hamstringblessures.', 'van Dyk e.a., 2019'],
    seated: ['A', 'Zittende leg curls gaven meer hamstringgroei dan liggende (+14% tegenover +9%).', 'Maeo e.a., 2021'],
    glutes: ['A', 'Hip thrusts en squats gaven na 9 weken vergelijkbare bilspiergroei.', 'Plotkin e.a., 2023'],
    thrust: ['B', 'De hip thrust activeerde de gluteus maximus sterker dan de back squat.', 'Contreras e.a., 2015'],
    deep: ['A', 'Diepe squats lieten bilspieren en adductoren meer groeien dan halve squats.', 'Kubo e.a., 2019'],
    rf: ['A', 'Kniestrekkingen lieten de rectus femoris groeien; squats deden dat nauwelijks.', 'Zabaleta-Korta e.a., 2021'],
    groin: ['A', 'Een programma met de Copenhagen-adductie verminderde liesklachten met 41%.', 'Harøy e.a., 2019'],
    calf: ['A', 'Kuitheffen in het onderste deel van de beweging (kuit op rek) gaf meer kuitgroei dan het bovenste deel.', 'Kassiano e.a., 2023'],
    hiit: ['A', 'Intervaltraining verbeterde de VO2max meer dan rustige duurtraining.', 'Milanović, Sporiš & Weston, 2015'],
    sit: ['A', 'Drie keer 20 seconden all-out in 10 minuten gaf na 12 weken dezelfde conditiewinst als 45 minuten matige duurtraining.', 'Gillen e.a., 2016'],
    who: ['A', 'Volwassenen hebben baat bij 150–300 minuten matige of 75–150 minuten intensieve beweging per week.', 'WHO; Bull e.a., 2020'],
    jull: ['A', 'Training van de diepe nekflexoren verminderde cervicogene hoofdpijn, met effect tot 12 maanden.', 'Jull e.a., 2002'],
    tyler: ['A', 'Excentrische polstraining bovenop de standaardbehandeling verbeterde een chronische tennisarm duidelijk.', 'Tyler e.a., 2010'],
  };
  const R = [
    [e => /^(c_push|c_plyo|s_pike)$/.test(e.id), ['pushup', 'light']],
    [e => e.id === 'c_bandpress', ['bandpush', 'light']],
    [e => /^c_(press|incline|bench|machine|cable|fly)$/.test(e.id), ['loads', 'volume']],
    [e => e.id === 'c_dip', ['pushup', 'volume']],
    [e => e.id === 't_oh', ['volume']],
    [e => /^t_(skull|pushdown)$/.test(e.id), ['overhead', 'volume']],
    [e => /^u_(pull|chin)$/.test(e.id), ['chinpull', 'volume']],
    [e => /^u_(inv|door)$/.test(e.id), ['invrow', 'light']],
    [e => /^(u_pulldown|u_straight|u_pullover|u_meadows|u_highrow|b_curl|b_reverse)$/.test(e.id), ['volume', 'light']],
    [e => /^(s_lat|s_rear|u_shrug|u_single|m_row|m_chest|m_bandrow|s_press|s_front)$/.test(e.id), ['neck', 'volume']],
    [e => /^(s_er|s_cuban|s_pushplus|s_wallslide|s_face|m_scappush|m_scappull|s_waiter|s_tgu)$/.test(e.id), ['cuff', 'scap']],
    [e => /^(m_t|m_y|m_apart|m_angel|m_cobra|m_renegade)$/.test(e.id), ['scap', 'cuff']],
    [e => /^(l_curlup|l_side|l_plank|l_deadbug|l_hollow|l_bear|l_pallof|l_wheel|l_kneeraise|x_climb)$/.test(e.id), ['abs', 'back']],
    [e => /^(l_birddog|l_super|l_rhyper|l_gm)$/.test(e.id), ['back', 'backtype']],
    [e => /^(l_rdl|l_dl|l_swing)$/.test(e.id), ['backtype', 'volume']],
    [e => /^(g_nordic|g_slider)$/.test(e.id), ['nordic', 'volume']],
    [e => e.id === 'g_legcurl', ['seated']],
    [e => /^(g_bridge|g_thrust|g_abd|g_monster)$/.test(e.id), ['glutes', 'thrust']],
    [e => /^(g_squat|g_back|g_bulg|g_legpress|g_lunge|g_step|g_box|g_jump|g_pistol)$/.test(e.id), ['deep', 'glutes']],
    [e => /^(g_legext|g_sissy|g_revnordic|g_stepdown|g_spanish|g_wallsit)$/.test(e.id), ['rf', 'volume']],
    [e => /^(g_copen|g_adduct|g_lateral)$/.test(e.id), ['groin']],
    [e => e.id === 'g_calf', ['calf']],
    [e => e.d === 'ca', ['hiit', 'sit', 'who']],
    [e => e.id === 'n_chin', ['jull', 'neck']],
    [e => e.id === 'n_wrist', ['tyler']],
  ];
  const GEN = ['longevity', 'mood', 'early'];
  const MOB = /^(s_pass|m_thor|m_rot|l_cat|l_dowel|u_hang|g_tib|u_carry)$/;
  return function (e) {
    const keys = [];
    R.forEach(([t, ks]) => { if (t(e)) ks.forEach(k => { if (!keys.includes(k)) keys.push(k); }); });
    if (e.d !== 'ca' && !MOB.test(e.id)) {
      let h = 0; for (const c of e.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
      keys.push(GEN[h % GEN.length]);
    }
    return keys.map(k => F[k]).filter(Boolean)
      .filter(f => !String(e.cite || '').includes(f[2].split(',')[0].split(' e.a.')[0]))
      .slice(0, 3).map(f => ({ t: f[0], x: f[1], c: f[2] }));
  };
})();

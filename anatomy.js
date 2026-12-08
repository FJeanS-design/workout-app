// daily.workout: schematische 2D-anatomie (voor- en achteraanzicht), linkerhelft wordt gespiegeld.
// o = origo, i = insertie (schematische markers op de figuur), f = functie.
window.WANAT = (function () {
  const OUT = [[100, 13], [91, 15], [86, 24], [86, 37], [90, 46], [90, 54], [80, 60], [66, 64], [56, 70], [50, 82], [48, 98], [47, 116], [45, 134], [43, 152], [42, 172], [43, 196], [41, 210], [43, 222], [49, 222], [52, 208], [53, 196], [55, 176], [58, 156], [61, 138], [63, 120], [66, 104], [68, 118], [70, 138], [72, 156], [69, 176], [65, 196], [63, 222], [64, 250], [68, 282], [66, 300], [66, 330], [72, 366], [74, 388], [67, 400], [70, 404], [88, 404], [91, 390], [90, 366], [92, 330], [93, 300], [94, 284], [96, 252], [98, 222], [100, 204]];
  const M = {
    // voorzijde
    pec: { v: 'f', n: 'Grote borstspier (m. pectoralis major)', p: [[98, 72], [84, 70], [70, 72], [62, 82], [63, 96], [70, 106], [84, 112], [98, 110]], o: [96, 82], i: [57, 92], O: 'Mediale helft van de clavicula, sternum, ribkraakbeen 1–6 en aponeurose van de m. obliquus externus', I: 'Crista tuberculi majoris van de humerus', f: 'Horizontale adductie, endorotatie en anteflexie van de arm' },
    dant: { v: 'f', n: 'Deltaspier, voorste deel', p: [[69, 66], [61, 68], [57, 76], [57, 94], [61, 100], [65, 86], [71, 72]], o: [74, 64], i: [55, 104], O: 'Laterale derde van de clavicula', I: 'Tuberositas deltoidea van de humerus', f: 'Anteflexie en endorotatie van de arm' },
    dlat: { v: 'f', n: 'Deltaspier, middelste deel', p: [[58, 68], [51, 76], [48, 92], [50, 106], [55, 100], [55, 82]], o: [61, 66], i: [52, 104], O: 'Acromion', I: 'Tuberositas deltoidea van de humerus', f: 'Abductie van de arm' },
    bic: { v: 'f', n: 'Biceps brachii', p: [[57, 104], [63, 104], [65, 118], [63, 134], [57, 138], [52, 130], [51, 114]], o: [66, 76], i: [55, 142], O: 'Lange kop: tuberculum supraglenoidale; korte kop: processus coracoideus', I: 'Tuberositas radii en aponeurosis bicipitalis', f: 'Flexie van de elleboog en supinatie van de onderarm' },
    fflex: { v: 'f', n: 'Onderarmbuigers', p: [[49, 142], [57, 140], [58, 156], [54, 180], [48, 192], [45, 176], [45, 156]], o: [57, 142], i: [46, 206], O: 'Epicondylus medialis van de humerus', I: 'Os pisiforme, ossa metacarpalia en vingerkootjes', f: 'Palmaire flexie van pols en vingers' },
    serr: { v: 'f', n: 'Serratus anterior', p: [[66, 104], [72, 110], [74, 122], [70, 130], [66, 120]], o: [71, 124], i: [70, 98], O: 'Buitenzijde van rib 1–9', I: 'Margo medialis van de scapula (ventrale zijde)', f: 'Protractie en opwaartse rotatie van de scapula' },
    rect: { v: 'f', n: 'Rechte buikspier (m. rectus abdominis)', p: [[92, 116], [99, 116], [99, 182], [93, 182], [90, 160], [90, 130]], o: [97, 190], i: [95, 112], O: 'Crista pubica en symphysis pubica', I: 'Ribkraakbeen 5–7 en processus xiphoideus', f: 'Flexie van de romp; gaat hyperextensie van de wervelkolom tegen' },
    obl: { v: 'f', n: 'Schuine buikspieren (m. obliquus externus en internus)', p: [[72, 116], [88, 120], [89, 160], [84, 180], [76, 172], [73, 150]], o: [77, 122], i: [80, 182], O: 'Externus: buitenzijde rib 5–12; internus: fascia thoracolumbalis, crista iliaca, lig. inguinale', I: 'Crista iliaca, linea alba, lig. inguinale; internus ook rib 10–12', f: 'Rotatie en lateroflexie van de romp, anti-rotatie' },
    scm: { v: 'f', n: 'Nekflexoren (m. sternocleidomastoideus en diepe nekflexoren)', p: [[90, 44], [93, 46], [97, 64], [94, 66], [90, 56]], o: [96, 66], i: [89, 41], O: 'SCM: manubrium sterni en mediale clavicula; diepe flexoren (longus colli/capitis): voorzijde van de hals- en bovenste borstwervels', I: 'SCM: processus mastoideus; diepe flexoren: atlas en os occipitale', f: 'Flexie van de nek; de diepe flexoren trekken de kin in (cervicale stabiliteit)' },
    trapuf: { v: 'f', n: 'Trapezius, dalend deel', p: [[90, 56], [70, 62], [80, 64], [92, 60]], o: [96, 48], i: [70, 63], O: 'Os occipitale (linea nuchalis superior) en ligamentum nuchae', I: 'Laterale derde van de clavicula', f: 'Elevatie en opwaartse rotatie van de scapula' },
    quad: { v: 'f', n: 'Quadriceps femoris', p: [[68, 198], [84, 200], [94, 214], [92, 250], [86, 276], [76, 278], [70, 262], [66, 230]], o: [80, 192], i: [80, 290], O: 'Rectus femoris: spina iliaca anterior inferior; vasti: voor-, binnen- en buitenzijde van het femur', I: 'Via patella en ligamentum patellae op de tuberositas tibiae', f: 'Extensie van de knie; rectus femoris ook heupflexie' },
    add: { v: 'f', n: 'Adductoren', p: [[95, 206], [99, 206], [98, 236], [94, 252], [93, 230]], o: [98, 206], i: [90, 262], O: 'Os pubis en ramus ischii; adductor magnus ook tuber ischiadicum', I: 'Linea aspera van het femur; adductor magnus ook tuberculum adductorium', f: 'Adductie van de heup, stabilisatie van het bekken' },
    tib: { v: 'f', n: 'Scheenspier (m. tibialis anterior)', p: [[74, 296], [82, 294], [84, 316], [80, 350], [78, 370], [75, 350], [72, 316]], o: [76, 300], i: [86, 396], O: 'Laterale zijde van de tibia en membrana interossea', I: 'Os cuneiforme mediale en basis van metatarsale I', f: 'Dorsaalflexie en inversie van de voet' },
    gastf: { v: 'f', n: 'Gastrocnemius (mediale kop)', p: [[86, 296], [92, 300], [92, 330], [88, 346], [86, 320]], o: [90, 288], i: [86, 392], O: 'Condylus medialis van het femur', I: 'Calcaneus via de achillespees', f: 'Plantairflexie van de enkel, flexie van de knie' },
    // achterzijde
    trapu: { v: 'b', n: 'Trapezius, dalend deel', p: [[96, 48], [92, 54], [70, 62], [64, 68], [80, 72], [100, 66], [100, 48]], o: [100, 50], i: [66, 66], O: 'Os occipitale en ligamentum nuchae', I: 'Laterale derde van de clavicula', f: 'Elevatie en opwaartse rotatie van de scapula' },
    trapm: { v: 'b', n: 'Trapezius, middelste deel', p: [[100, 66], [80, 72], [66, 72], [76, 84], [100, 92]], o: [100, 76], i: [70, 72], O: 'Processus spinosi C7–T3', I: 'Acromion en spina scapulae', f: 'Retractie van de scapula' },
    trapl: { v: 'b', n: 'Trapezius, stijgend deel', p: [[100, 92], [82, 86], [88, 104], [96, 124], [100, 132]], o: [100, 124], i: [84, 87], O: 'Processus spinosi T4–T12', I: 'Mediale deel van de spina scapulae', f: 'Depressie en opwaartse rotatie van de scapula' },
    rhom: { v: 'b', n: 'Rhomboïden (diep, onder de trapezius)', p: [[99, 74], [86, 80], [86, 98], [99, 104]], o: [100, 86], i: [86, 92], O: 'Processus spinosi C7–T5', I: 'Margo medialis van de scapula', f: 'Retractie en neerwaartse rotatie van de scapula' },
    dpost: { v: 'b', n: 'Deltaspier, achterste deel', p: [[64, 68], [56, 72], [51, 84], [51, 98], [56, 100], [62, 86], [68, 76]], o: [76, 74], i: [53, 104], O: 'Spina scapulae', I: 'Tuberositas deltoidea van de humerus', f: 'Retroflexie, horizontale abductie en exorotatie' },
    dlatb: { v: 'b', n: 'Deltaspier, middelste deel', p: [[56, 70], [50, 78], [48, 94], [50, 106], [53, 98], [53, 82]], o: [61, 66], i: [52, 104], O: 'Acromion', I: 'Tuberositas deltoidea van de humerus', f: 'Abductie van de arm' },
    infra: { v: 'b', n: 'Rotatorcuff: infraspinatus en teres minor', p: [[70, 80], [84, 86], [86, 102], [76, 106], [68, 96]], o: [78, 96], i: [56, 80], O: 'Fossa infraspinata (infraspinatus) en laterale rand van de scapula (teres minor)', I: 'Tuberculum majus van de humerus (middelste en onderste facet)', f: 'Exorotatie en centrering van de humeruskop' },
    lat: { v: 'b', n: 'Latissimus dorsi', p: [[70, 104], [84, 108], [98, 126], [99, 150], [88, 164], [78, 150], [72, 128]], o: [96, 160], i: [64, 100], O: 'Processus spinosi T7–L5, fascia thoracolumbalis, crista iliaca en rib 9/10–12', I: 'Crista tuberculi minoris van de humerus', f: 'Extensie, adductie en endorotatie van de arm' },
    erec: { v: 'b', n: 'Rugstrekkers (m. erector spinae)', p: [[92, 124], [99, 124], [99, 192], [92, 194], [89, 170], [89, 140]], o: [98, 196], i: [96, 126], O: 'Sacrum, crista iliaca en processus spinosi van de lendenwervels', I: 'Ribben, processus transversi en spinosi hoger in de wervelkolom, os occipitale', f: 'Extensie en lateroflexie van de wervelkolom; houdt de rug neutraal' },
    tri: { v: 'b', n: 'Triceps brachii', p: [[52, 102], [60, 100], [64, 116], [62, 134], [56, 138], [49, 128], [48, 114]], o: [62, 82], i: [53, 142], O: 'Lange kop: tuberculum infraglenoidale; laterale en mediale kop: achterzijde van de humerus', I: 'Olecranon van de ulna', f: 'Extensie van de elleboog; lange kop ook retroflexie van de schouder' },
    fext: { v: 'b', n: 'Onderarmstrekkers', p: [[45, 142], [54, 140], [56, 156], [53, 182], [47, 192], [44, 176], [43, 156]], o: [52, 140], i: [46, 206], O: 'Epicondylus lateralis van de humerus', I: 'Basis van metacarpale II en III (polsstrekkers) en de vingers', f: 'Dorsale flexie van de pols; belast bij een tennisarm' },
    glmed: { v: 'b', n: 'Gluteus medius', p: [[70, 176], [90, 178], [86, 188], [70, 190], [66, 184]], o: [78, 178], i: [66, 196], O: 'Buitenzijde van het os ilium', I: 'Trochanter major van het femur', f: 'Abductie van de heup en stabilisatie van het bekken' },
    glmax: { v: 'b', n: 'Gluteus maximus', p: [[68, 190], [88, 188], [99, 194], [99, 214], [90, 224], [74, 222], [66, 208]], o: [97, 198], i: [70, 226], O: 'Achterzijde van het os ilium, sacrum, coccyx en lig. sacrotuberale', I: 'Tractus iliotibialis en tuberositas glutea van het femur', f: 'Extensie en exorotatie van de heup' },
    ham: { v: 'b', n: 'Hamstrings', p: [[68, 226], [92, 226], [94, 246], [90, 276], [82, 282], [74, 278], [68, 256]], o: [90, 224], i: [80, 288], O: 'Tuber ischiadicum (korte kop van de biceps femoris: linea aspera)', I: 'Caput fibulae (biceps femoris); mediale tibia via pes anserinus en posteromediale condylus (semitendinosus, semimembranosus)', f: 'Flexie van de knie en extensie van de heup' },
    gast: { v: 'b', n: 'Gastrocnemius', p: [[70, 292], [90, 292], [93, 312], [88, 336], [80, 344], [72, 336], [68, 312]], o: [80, 290], i: [82, 394], O: 'Condylus medialis en lateralis van het femur', I: 'Calcaneus via de achillespees', f: 'Plantairflexie van de enkel (vooral met gestrekte knie)' },
    sol: { v: 'b', n: 'Soleus', p: [[74, 340], [88, 340], [88, 364], [82, 370], [76, 364]], o: [80, 322], i: [82, 394], O: 'Achterzijde van tibia en caput fibulae', I: 'Calcaneus via de achillespees', f: 'Plantairflexie van de enkel (vooral met gebogen knie)' },
  };
  const MAP = { 'Borst': ['pec'], 'Triceps': ['tri'], 'Biceps': ['bic'], 'Schouders voor': ['dant'], 'Schouders zij': ['dlat', 'dlatb'], 'Schouders achter': ['dpost'], 'Rotator cuff': ['infra'], 'Serratus': ['serr'], 'Lats': ['lat'], 'Trapezius boven': ['trapu', 'trapuf'], 'Midden-rug': ['trapm', 'trapl', 'rhom'], 'Onderrug': ['erec'], 'Core': ['rect', 'obl'], 'Bilspieren': ['glmax', 'glmed'], 'Quadriceps': ['quad'], 'Hamstrings': ['ham'], 'Adductoren': ['add'], 'Kuiten': ['gast', 'sol', 'gastf'], 'Nek': ['scm'], 'Onderarm': ['fext', 'fflex'], 'Scheenspier': ['tib'] };
  // Catmull-Rom naar Bézier voor zachte vormen
  function smooth(pts, closed) {
    const n = pts.length, P = i => pts[(i + n) % n];
    let d = `M${pts[0][0]},${pts[0][1]}`;
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = closed ? P(i - 1) : pts[Math.max(0, i - 1)], p1 = P(i), p2 = P(i + 1), p3 = closed ? P(i + 2) : pts[Math.min(n - 1, i + 2)];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
    }
    return d + (closed ? 'Z' : '');
  }
  const mir = pts => pts.map(([x, y]) => [200 - x, y]);
  const outline = (() => { const r = mir(OUT).reverse().slice(1, -1); return smooth(OUT.concat(r), true); })();
  function view(v, W, sel) {
    let g = `<path d="${outline}" class="an-body"/>`;
    for (const k in M) {
      const m = M[k]; if (m.v !== v) continue;
      const w = W[k] || 0, cls = 'an-m' + (w ? ' on' : '') + (sel === k ? ' sel' : '') + (k === 'rhom' ? ' deep' : '');
      const st = w ? ` style="fill-opacity:${(.22 + .7 * w).toFixed(2)}"` : '';
      g += `<g data-mu="${k}" class="${cls}"${st}><path d="${smooth(m.p, true)}"/><path d="${smooth(mir(m.p), true)}"/></g>`;
    }
    if (sel && M[sel] && M[sel].v === v) {
      const m = M[sel];
      g += `<g class="an-oi"><line x1="${m.o[0]}" y1="${m.o[1]}" x2="${m.i[0]}" y2="${m.i[1]}"/><circle class="o" cx="${m.o[0]}" cy="${m.o[1]}" r="3.2"/><circle class="i" cx="${m.i[0]}" cy="${m.i[1]}" r="3.2"/></g>`;
    }
    return `<svg viewBox="30 4 140 406" class="an-svg" role="img" aria-label="${v === 'f' ? 'Vooraanzicht' : 'Achteraanzicht'}">${g}</svg>`;
  }
  return { M, MAP, view };
})();

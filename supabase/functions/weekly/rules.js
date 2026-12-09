// daily.workout: gedeelde regels voor het weekscorebord, de classics en de challenges.
// Wordt gebruikt door de app en door de Supabase-functie "weekly" (zelfde code = zelfde uitslag).
(function (g) {
  const CLASSICS = [
    ['Push-ups', ['push', 'c_push', 'c_plyo'], 'reps'], ['Pull-ups', ['u_pull'], 'reps'], ['Chin-ups', ['u_chin'], 'reps'],
    ['Squats', ['squat', 'g_squat', 'g_back', 'g_jump'], 'reps'], ['Lunges', ['lunge', 'g_lunge'], 'reps'], ['Dips', ['c_dip'], 'reps'],
    ['Bridges', ['bridge', 'g_bridge'], 'reps'], ['Plank', ['plank', 'l_plank'], 'sec'],
  ];
  const pd = s => { const [a, b, c] = String(s).split('-').map(Number); return new Date(Date.UTC(a, b - 1, c)); };
  const iso = d => d.toISOString().slice(0, 10);
  const mondayOf = s => { const d = pd(s); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return iso(d); };
  const addDays = (s, n) => { const d = pd(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
  const inWeek = (d, wk) => d >= wk && d <= addDays(wk, 6);
  const sum = a => a.reduce((x, y) => x + (+y || 0), 0);
  // Weekscore: 30 punten per workout (max 5 per week) + 1 punt per afgewerkte oefening.
  function weekStats(doc, wk) {
    const S = (doc.sessions || []).filter(s => s && s.s && inWeek(s.d, wk));
    const days = new Set(S.map(s => s.d)).size, workouts = Math.min(S.length, 5);
    const exercises = S.reduce((a, s) => a + Object.keys(s.s).filter(k => Array.isArray(s.s[k]) && s.s[k].length).length, 0);
    const sets = S.reduce((a, s) => a + Object.values(s.s).reduce((x, v) => x + (Array.isArray(v) ? v.length : 0), 0), 0);
    const cls = {}; CLASSICS.forEach(([n, ids]) => { cls[n] = sum(S.flatMap(s => ids.flatMap(id => Array.isArray(s.s[id]) ? s.s[id] : []))); });
    const classicsReps = CLASSICS.filter(c => c[2] === 'reps').reduce((a, c) => a + cls[c[0]], 0);
    const cardio = sum((doc.acts || []).filter(a => a && inWeek(a.d, wk)).map(a => a.min));
    const checkins = S.filter(s => s.x && s.x.rpe != null).length;
    return { workouts: S.length, days, exercises, sets, cls, classicsReps, cardio, checkins, score: 30 * workouts + exercises };
  }
  const POOL = [
    { id: 'w3', n: '3 workouts deze week', goal: 3, cr: 1, v: s => s.workouts },
    { id: 'push100', n: '100 push-ups', goal: 100, cr: 1, v: s => s.cls['Push-ups'] },
    { id: 'squat150', n: '150 squats', goal: 150, cr: 1, v: s => s.cls['Squats'] },
    { id: 'plank300', n: '5 minuten plank in totaal', goal: 300, cr: 1, v: s => s.cls['Plank'], u: 's' },
    { id: 'pull30', n: '30 pull-ups of chin-ups', goal: 30, cr: 1, v: s => s.cls['Pull-ups'] + s.cls['Chin-ups'] },
    { id: 'cardio90', n: '90 minuten sport naast je workouts', goal: 90, cr: 1, v: s => s.cardio, u: 'min' },
    { id: 'lunge120', n: '120 lunges', goal: 120, cr: 1, v: s => s.cls['Lunges'] },
    { id: 'ck3', n: '3 keer je check-in invullen', goal: 3, cr: 1, v: s => s.checkins },
    { id: 'sets60', n: '60 sets deze week', goal: 60, cr: 1, v: s => s.sets },
  ];
  // Elke week: "3 workouts" + 2 wisselende challenges, voor iedereen dezelfde.
  function challengesFor(wk) {
    const n = Math.round(pd(wk).getTime() / (7 * 864e5)), rest = POOL.slice(1);
    return [POOL[0], rest[n % rest.length], rest[(n + 3) % rest.length]];
  }
  function weekResult(athletes, wk) {
    const rows = Object.entries(athletes).map(([id, doc]) => ({ id, ...weekStats(doc, wk) })).filter(r => r.workouts > 0 || r.cardio > 0);
    const best = (f, t) => rows.filter(r => f(r) > 0).sort((a, b) => f(b) - f(a) || t(b) - t(a))[0] || null;
    const w = best(r => r.score, r => r.sets), c = best(r => r.classicsReps, r => r.score);
    const ch = challengesFor(wk), done = {};
    rows.forEach(r => { done[r.id] = ch.filter(x => x.v(r) >= x.goal).map(x => x.id); });
    return { rows, winner: w && w.id, score: w ? w.score : 0, classicsWinner: c && c.id, classics: c ? c.classicsReps : 0, challenges: ch.map(x => x.id), done };
  }
  g.WRULES = { CLASSICS, POOL, mondayOf, addDays, weekStats, challengesFor, weekResult, WIN_CR: 3, CLS_CR: 1 };
})(typeof window !== 'undefined' ? window : globalThis);

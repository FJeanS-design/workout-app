// daily.workout — kiné-module: inloggen (Supabase Auth), aandoeningen, programmabouwer, delen, opvolging, en het patiëntscherm (#rx=token).
(function () {
  const W = window.__WD; if (!W) return;
  const { $, esc, flash, fig, L, LAD, SB } = W;
  const R = window.RHB, D = window.CND;
  if (!R || !D) return;
  const LVC = { A: 'lvA', B: 'lvB', C: 'lvC', D: 'lvD' };
  const LVN = { A: 'Sterk', B: 'Matig', C: 'Beperkt', D: 'Expert' };
  const IRR = { laag: 'Laag', matig: 'Matig', hoog: 'Hoog' };
  const LVL = { dag: 'Dagelijks leven', rec: 'Recreatief', sport: 'Sporter' };
  const CBY = {}; D.C.forEach(c => CBY[c.id] = c);
  const FC = {};
  const pic = (id, anim) => { const e = R.EX[id]; if (!e || !e.p || !L.P[e.p]) return '<span class="kfx">' + esc((e && e.n.nl || '?').slice(0, 1)) + '</span>'; const k = id + (anim ? 'a' : 's'); return FC[k] || (FC[k] = fig(L.P[e.p], anim)) };
  const lv = x => x ? `<span class="klv ${LVC[x]}" title="${esc(D.LV[x])}">${x}</span>` : '';
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d } catch (e) { return d } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) { } } };

  // ---------- Stijl ----------
  const css = document.createElement('style');
  css.textContent = `
.kh{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.kh h2{margin:0}
.ksub{color:var(--mut);font-size:13px}
.kcard{background:var(--sf);border-radius:20px;padding:16px;box-shadow:0 0 0 1px var(--line);margin-top:12px}
.kcard h3{margin:0 0 6px;font-size:16px}
.kauth{max-width:420px;margin:18px auto 0}.kauth input{margin:6px 0}.kauth .tabs2{grid-template-columns:repeat(3,minmax(0,1fr));position:static}.kauth #kPin{text-align:center;letter-spacing:.5em;font-size:22px}.kauth #kPin::placeholder{letter-spacing:normal;font-size:16px}.kauth .kfg{display:block;text-align:right;font-size:12.5px;color:var(--mut);margin-top:8px}
.ksearch{position:relative;margin-top:14px}.ksearch input{margin:0;padding-left:40px;min-height:52px;font-size:16px}.ksearch svg{position:absolute;left:14px;top:16px;width:20px;height:20px;stroke:var(--mut);fill:none;stroke-width:2}
.kreg{display:flex;gap:6px;overflow-x:auto;margin:10px 0 0;scrollbar-width:none}.kreg::-webkit-scrollbar{display:none}.kreg button{flex:none;border-radius:999px;min-height:36px;font-size:13px}.kreg button[aria-pressed=true]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.kres{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;margin-top:12px}
.kc{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:12px 14px;border-radius:16px;background:var(--sf);border:0;box-shadow:0 0 0 1px var(--line);min-height:76px}
.kc b{font-size:14.5px;font-weight:600;line-height:1.25}.kc span{font-size:12px;color:var(--mut)}.kc .klv{color:#fff}.kc:hover{box-shadow:0 0 0 1.5px var(--bt)}
.ktag{display:inline-block;font-size:11px;padding:2px 8px;border-radius:999px;background:var(--blue2);color:var(--bt);font-weight:600}
.ktag.po{background:#F6E2D8;color:#8A4A35}
.klv{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:6px;font-size:11px;font-weight:700;color:#fff;flex:none}
.lvA{background:#2F6B4A}.lvB{background:#5C8F6F}.lvC{background:#B39A5B}.lvD{background:#9A8F89}
.kgrid{display:grid;gap:14px;margin-top:12px}
@media(min-width:980px){.kgrid{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);align-items:start}.kside{position:sticky;top:0}}
.kpar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.kpar label{font-size:12.5px;color:var(--mut);display:grid;gap:4px}
.kseg{display:flex;gap:4px;background:var(--card);padding:3px;border-radius:12px}.kseg button{flex:1;min-height:34px;border:0;background:none;font-size:13px;border-radius:9px;padding:0 4px}.kseg button[aria-pressed=true]{background:var(--sf);box-shadow:0 0 0 1px var(--line);color:var(--bt);font-weight:600}
.kpar input{margin:0;min-height:38px}
.kph{display:flex;gap:4px;margin-top:12px}.kph button{flex:1;text-align:left;border:0;border-radius:12px;padding:8px 9px;background:var(--card);min-height:58px;display:flex;flex-direction:column;gap:2px;font-size:12px;line-height:1.2}
.kph button{overflow-wrap:anywhere;hyphens:auto}.kph button b{font-size:12.5px}.kph button span{color:var(--mut);font-size:11px}.kph button[aria-pressed=true]{background:var(--blue);color:#fff}.kph button[aria-pressed=true] span{color:rgba(255,255,255,.75)}
.kph button.sug{box-shadow:inset 0 0 0 1.5px var(--ok)}
.kgoal{margin:10px 0 0;padding:0;list-style:none;display:grid;gap:4px;font-size:13.5px}.kgoal li{padding-left:16px;position:relative}.kgoal li::before{content:"";position:absolute;left:3px;top:8px;width:6px;height:6px;border-radius:50%;background:var(--ok)}
.kgoal.cr li::before{border-radius:2px;background:var(--acc)}
.kev{display:grid;gap:8px;margin-top:8px}.kev div{display:grid;grid-template-columns:20px minmax(0,1fr);gap:10px;font-size:13.5px;line-height:1.4}.kev cite{display:block;color:var(--mut);font-size:12px;font-style:normal;margin-top:2px}
.kdet{margin-top:10px;font-size:13.5px}.kdet summary{cursor:pointer;font-weight:600;font-size:14px}.kdet p{margin:6px 0 0;line-height:1.45}
.kit{display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px;border-radius:16px;background:var(--sf);box-shadow:0 0 0 1px var(--line);margin-top:8px}
.kit .pic,.kfxw{width:76px;aspect-ratio:5/3;border-radius:10px;background:var(--card);display:grid;place-items:center;overflow:hidden}.kit .pic svg{width:100%;height:100%}
.kfx{font-family:Fraunces,serif;font-size:22px;color:var(--mut)}
.kit b{font-size:14px;font-weight:600;display:flex;gap:6px;align-items:center}.kit .kd{font-size:12.5px;color:var(--mut);margin-top:2px;line-height:1.35}
.kit .kac{display:flex;gap:2px}.kit .kac button{width:32px;height:32px;min-height:0;padding:0;border-radius:10px;border:0;background:var(--card);font-size:14px}
.ked{grid-column:1/-1;display:grid;gap:8px;padding-top:6px;border-top:1px solid var(--line)}.ked .row{gap:8px;flex-wrap:wrap}.ked input,.ked select{margin:0;min-height:36px;width:auto}.ked input.n{width:64px}.ked input.r{width:84px}
.knotes{display:flex;flex-wrap:wrap;gap:4px}.knotes button{min-height:30px;font-size:12px;border-radius:999px;padding:0 10px}.knotes button[aria-pressed=true]{background:var(--blue2);color:var(--bt);border-color:var(--bt)}
.kbar{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.kadd{margin-top:8px}.kadd input{margin:0}.kaddl{display:grid;gap:6px;margin-top:8px;max-height:320px;overflow-y:auto}.kaddl button{display:grid;grid-template-columns:60px minmax(0,1fr);gap:10px;align-items:center;text-align:left;padding:6px;border-radius:12px;min-height:0}
.kaddl .pic{width:60px;aspect-ratio:5/3;border-radius:8px;background:var(--card);display:grid;place-items:center;overflow:hidden}.kaddl .pic svg{width:100%;height:100%}
.kpl{display:grid;gap:8px;margin-top:10px}
.kp{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;align-items:center;text-align:left;padding:12px 14px;border-radius:16px;background:var(--sf);border:0;box-shadow:0 0 0 1px var(--line)}
.kp b{font-size:15px}.kp .ksub{grid-column:1}.kst{grid-row:1/3;grid-column:2;display:flex;align-items:center;gap:6px;font-size:12px;color:var(--mut)}
.kdot{width:10px;height:10px;border-radius:50%;display:inline-block;background:var(--line)}.kdot.g{background:#3E7A57}.kdot.o{background:#C9A13B}.kdot.r{background:#B8574A}
.kshare{display:grid;gap:12px;justify-items:center;text-align:center}.kqr{width:200px;height:200px;background:#fff;border-radius:14px;padding:10px;display:grid;place-items:center;box-shadow:0 0 0 1px var(--line)}.kqr svg,.kqr img{width:100%;height:100%}
.klink{font-size:12px;word-break:break-all;color:var(--mut);background:var(--card);padding:8px 10px;border-radius:10px;width:100%}
.kbtns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;width:100%}.kbtns a,.kbtns button{display:grid;place-items:center;min-height:44px;border-radius:14px;text-decoration:none;font-size:14px;font-weight:500}
.kbtns a{background:var(--card);color:var(--ink)}
.kadv{border-radius:16px;padding:12px 14px;font-size:14px;line-height:1.45;margin-top:10px}.kadv.g{background:#E3F1E8;color:#24533A}.kadv.o{background:#F7EBD2;color:#6E5417}.kadv.r{background:#F6DEDA;color:#7A2F25}.kadv b{display:block;margin-bottom:2px}
.kch svg{width:100%;height:auto;display:block}.kleg{display:flex;gap:14px;font-size:12px;color:var(--mut);margin-top:4px}.kleg i{display:inline-block;width:14px;height:3px;border-radius:2px;margin-right:5px;vertical-align:middle}
.klog{display:grid;gap:6px;margin-top:8px}.klog div{background:var(--card);border-radius:12px;padding:8px 10px;font-size:13px}.klog b{font-weight:600}.klog q{display:block;margin-top:3px;font-style:italic;quotes:none}
.rxh{background:var(--blue);color:#fff;border-radius:22px;padding:18px;margin-top:4px}.rxh h2{color:#fff;margin:4px 0 0}.rxh p{margin:6px 0 0;opacity:.85;font-size:14px;line-height:1.45}
.rxi{display:grid;grid-template-columns:96px minmax(0,1fr) 40px;gap:12px;align-items:start;padding:12px;border-radius:18px;background:var(--sf);box-shadow:0 0 0 1px var(--line);margin-top:10px}
.rxi .pic{width:96px;aspect-ratio:5/3;border-radius:12px;background:var(--card);display:grid;place-items:center;overflow:hidden}.rxi .pic svg{width:100%;height:100%}
.rxi b{font-size:15px}.rxi .kd{font-size:13px;color:var(--bt);font-weight:600;margin-top:3px}.rxi p{margin:6px 0 0;font-size:13.5px;line-height:1.45;color:var(--mut)}
.rxi .chk{width:40px;height:40px;border-radius:12px;border:1.5px solid var(--line);background:var(--sf);font-size:18px;padding:0;min-height:0}.rxi .chk[aria-pressed=true]{background:var(--ok);border-color:var(--ok);color:#fff}
.rxlog textarea{width:100%;min-height:80px;margin-top:8px}
#rxCard .rxt{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;padding:14px 16px;border-radius:18px;background:var(--blue);color:#fff;border:0;margin-top:4px}
#rxCard .rxt span{font-size:13px;opacity:.8}
.kcard textarea,.rxlog textarea{font-family:inherit;font-size:15px}
@media(max-width:560px){.rxi{grid-template-columns:minmax(0,1fr) 44px}.rxi .pic{grid-column:1/-1;width:100%;max-width:none}}
body.kw #store,body.rxonly #store,body.rxonly #meBtn{display:none}
.kdis{font-size:12px;color:var(--mut);margin-top:10px;line-height:1.4}
`;
  document.head.appendChild(css);

  // ---------- Kiné-sessie (Supabase Auth via REST) ----------
  let KS = store.get('hw-kine', null), ME = null, LIST = null, LOGS = {}, K = { v: 'home', q: '', reg: 'all', c: null, par: { wk: 2, irr: 'matig', lvl: 'rec', lang: 'nl' }, ph: 0, items: [], label: '', notes: '', edit: null, openEd: -1, addQ: '', share: null, pat: null, auth: 'pin', err: '', busy: false };
  // Voorlopig: gedeeld kiné-account, te openen met een pincode (wachtwoord = 'dw-kine-' + pincode).
  const KINE_TEAM = 'team@kine.dailyworkout.app';
  const AU = p => SB.url + '/auth/v1/' + p;
  async function authReq(p, body) {
    const r = await fetch(AU(p), { method: 'POST', headers: { apikey: SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const t = await r.text(); let j = {}; try { j = t ? JSON.parse(t) : {} } catch (e) { }
    if (!r.ok) throw new Error(j.msg || j.error_description || j.message || j.error || ('Fout ' + r.status)); return j;
  }
  function setSess(j) { K.tried = false; KS = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000, uid: j.user && j.user.id, email: j.user && j.user.email, meta: (j.user && j.user.user_metadata) || {} }; store.set('hw-kine', KS); tabs() }
  async function tok() {
    if (!KS) return null;
    if (Date.now() > KS.exp - 60000) { try { setSess(await authReq('token?grant_type=refresh_token', { refresh_token: KS.rt })) } catch (e) { out(true); return null } }
    return KS.at;
  }
  async function api(path, opt = {}) {
    const t = await tok(); if (!t) throw new Error('auth');
    const r = await fetch(SB.url + '/rest/v1/' + path, { method: opt.method || 'GET', headers: { apikey: SB.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json', Prefer: opt.prefer || 'return=representation' }, body: opt.body ? JSON.stringify(opt.body) : undefined });
    const x = await r.text(); if (r.status === 401) { out(true); throw new Error('auth') } if (!r.ok) throw new Error(x); return x ? JSON.parse(x) : null;
  }
  function out(silent) { const at = KS && KS.at; KS = null; ME = null; LIST = null; LOGS = {}; store.set('hw-kine', null); tabs(); if (at) fetch(AU('logout'), { method: 'POST', headers: { apikey: SB.key, Authorization: 'Bearer ' + at } }).catch(() => { }); if (!silent) flash('Uitgelogd uit de kiné-module'); render() }
  function tabs() { const t = document.getElementById('tabKine'); if (!t) return; t.hidden = false; document.getElementById('tabs').style.setProperty('--nt', 7) }
  async function loadMe() {
    const r = await api('kines?select=*'); ME = r && r[0];
    if (!ME) { const m = KS.meta || {}; const ins = await api('kines', { method: 'POST', body: { id: KS.uid, name: (m.name || KS.email || 'Kiné').slice(0, 80), practice: (m.practice || '').slice(0, 120) || null } }); ME = ins && ins[0] }
  }
  async function loadList() {
    K.at = Date.now(); LIST = await api('rx?select=id,label,condition,phase,lang,items,notes,token,active,params,created_at,updated_at&order=updated_at.desc');
    const ids = LIST.map(x => x.id); LOGS = {};
    if (ids.length) { const lg = await api('rx_logs?select=*&rx_id=in.(' + ids.join(',') + ')&order=created_at.asc&limit=2000'); lg.forEach(l => (LOGS[l.rx_id] = LOGS[l.rx_id] || []).push(l)) }
  }
  async function ensure() { if (!KS) return false; try { if (!ME) await loadMe(); if (!LIST) await loadList(); return true } catch (e) { if (KS) K.err = 'Kon de gegevens niet laden. Controleer je verbinding.'; return !!KS } }

  // ---------- Fasen en dosering ----------
  const wkr = s => { const m = String(s).match(/(\d+)\s*[–-]\s*(\d+)/); if (m) return [+m[1], +m[2]]; const p = String(s).match(/(\d+)\+/); return p ? [+p[1], 999] : [0, 999] };
  const phases = c => D.T[c.t].ph.map((p, i) => ({ ...p, wk: (c.wk && c.wk[i]) || p.wk }));
  function sugPhase(c, par) { const P = phases(c).slice(0, c.ex.length); let i = P.findIndex(p => { const [a, b] = wkr(p.wk); return par.wk >= a && par.wk < b }); if (i < 0) i = par.wk <= 0 ? 0 : P.length - 1; if (par.irr === 'hoog') i = Math.max(0, i - 1); if (par.lvl !== 'sport' && i === P.length - 1 && P.length > 3 && /sport|terugkeer/i.test(P[i].n) && !c.post) i = Math.max(0, i - 1); return i }
  function fill(c, ph, par) {
    return (c.ex[ph] || []).map(([id, ds, l]) => {
      const d = ds.slice(); if (par.irr === 'hoog') { d[0] = Math.max(1, (d[0] || 1) - 1); const n = String(d[3] || '').split(',').filter(Boolean); if (!n.some(k => /^p\d|pf/.test(k))) n.push('p3'); d[3] = n.join(',') }
      return { id, ds: d, lv: l, x: '' };
    });
  }
  const dtxt = (it, lang) => { let t = R.dose(it.ds, lang); if (it.x) t += ' · ' + it.x; return t };

  // ---------- Weergave kiné ----------
  const B = () => document.getElementById('kineB');
  function render() {
    tabs(); const b = B(); if (!b) return;
    if (!SB) { b.innerHTML = '<h2>Kiné-module</h2><p class="mut">De kiné-module heeft een databankverbinding nodig.</p>'; return }
    if (!KS) { b.innerHTML = authHTML(); return }
    if ((!ME || !LIST) && !K.tried) { K.tried = true; b.innerHTML = '<h2>Kiné-module</h2><p class="mut">Laden…</p>'; ensure().then(() => render()); return }
    if (LIST && K.v !== 'cond' && Date.now() - (K.at || 0) > 20000) { K.at = Date.now(); loadList().then(() => { if (W.view() === 'kine' && K.v !== 'cond') render() }).catch(() => { }) }
    b.innerHTML = K.v === 'cond' ? condHTML() : K.v === 'pat' ? patHTML() : K.v === 'share' ? shareHTML() : homeHTML();
    if (K.v === 'share') qr();
  }
  function authHTML() {
    const m = K.auth;
    if (m === 'pin') return `<div class="kauth"><h2>Kiné-module</h2><p class="ksub">Voer de pincode in.</p>
<form id="kForm" autocomplete="off"><input class="tin" id="kPin" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="Pincode" aria-label="Pincode" required>
<p class="small" style="color:var(--acc);min-height:18px;margin:6px 0 0" role="alert">${esc(K.err || '')}</p>
<button class="pri" style="width:100%;margin-top:6px" ${K.busy ? 'disabled' : ''}>Openen</button></form>
<p class="kdis" style="text-align:center"><a href="#kine" data-ka="in" style="color:var(--mut)">Inloggen met e-mail</a></p>
<p class="kdis">Gedeeld testaccount: iedereen met de pincode ziet dezelfde programma's. Gebruik geen echte patiëntgegevens.</p></div>`;
    return `<div class="kauth"><h2>Kiné-module</h2><p class="ksub">Stel evidence-based oefenprogramma's op voor 87 aandoeningen, deel ze met je patiënt en volg pijn en belasting op.</p>
<div class="tabs2" style="margin:16px 0 6px">${[['pin', 'Pincode'], ['in', 'Inloggen'], ['up', 'Account maken']].map(([k, n]) => `<button data-ka="${k}" aria-pressed="${m === k}">${n}</button>`).join('')}</div>
<form id="kForm" autocomplete="on">
${m === 'up' ? `<input class="tin" id="kNm" placeholder="Naam" autocomplete="name" required maxlength="80"><input class="tin" id="kPr" placeholder="Praktijk (optioneel)" maxlength="120" autocomplete="organization">` : ''}
<input class="tin" id="kEm" type="email" placeholder="E-mailadres" autocomplete="email" required>
${m !== 'pw' ? `<input class="tin" id="kPw" type="password" placeholder="Wachtwoord${m === 'up' ? ' (minstens 8 tekens)' : ''}" minlength="${m === 'up' ? 8 : 1}" autocomplete="${m === 'up' ? 'new-password' : 'current-password'}" required>` : ''}
<p class="small" style="color:var(--acc);min-height:18px;margin:6px 0 0" role="alert">${esc(K.err || '')}</p>
${m === 'in' ? '<a href="#kine" class="kfg" data-ka="pw">Wachtwoord vergeten?</a>' : ''}
<button class="pri" style="width:100%;margin-top:6px" ${K.busy ? 'disabled' : ''}>${m === 'in' ? 'Inloggen' : m === 'up' ? 'Account maken' : 'Stuur herstellink'}</button></form>
<p class="kdis">Patiëntgegevens worden alleen getoond aan de kiné die het programma aanmaakte. Patiënten hebben geen account nodig: ze openen hun programma met een persoonlijke link.</p></div>`;
  }
  function homeHTML() {
    const q = K.q.trim().toLowerCase(), reg = K.reg;
    const res = D.C.filter(c => (reg === 'all' || c.r === reg) && (!q || (c.n + ' ' + c.en + ' ' + D.REG[c.r] + ' ' + D.T[c.t].n).toLowerCase().includes(q)));
    const act = (LIST || []).filter(x => x.active), arc = (LIST || []).filter(x => !x.active);
    return `<div class="kh"><div><h2>Kiné</h2><span class="ksub">${esc(ME ? ME.name : '')}${ME && ME.practice ? ' · ' + esc(ME.practice) : ''}</span></div><button type="button" data-k="out">Uitloggen</button></div>
${K.err ? `<p class="small" style="color:var(--acc)">${esc(K.err)}</p>` : ''}
<div class="ksearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input class="tin" id="kQ" type="search" placeholder="Nieuw programma: zoek een aandoening, bv. supraspinatus, VKB, achilles" value="${esc(K.q)}" autocomplete="off"></div>
<div class="kreg">${[['all', 'Alle regio\'s'], ...Object.entries(D.REG)].map(([k, n]) => `<button data-kr="${k}" aria-pressed="${reg === k}">${n}</button>`).join('')}</div>
${q || reg !== 'all' ? `<div class="kres">${res.map(c => `<button class="kc" data-kc="${c.id}"><b>${esc(c.n)}</b><span>${D.REG[c.r]} · ${c.post ? 'postoperatief' : c.pre ? 'prehab' : D.T[c.t].n.toLowerCase()}</span><span>${c.ev.map(e => lv(e[1])).join(' ')}</span></button>`).join('') || '<p class="mut">Geen aandoening gevonden. Probeer een andere zoekterm.</p>'}</div>` : ''}
<div class="kcard"><div class="kh"><h3>Mijn patiënten</h3><span class="ksub">${act.length} actief</span></div>
<div class="kpl">${act.length ? act.map(patRow).join('') : '<p class="mut small" style="margin:4px 0 0">Nog geen programma\'s. Zoek hierboven een aandoening om te starten.</p>'}</div>
${arc.length ? `<details class="kdet"><summary>Gearchiveerd (${arc.length})</summary><div class="kpl">${arc.map(patRow).join('')}</div></details>` : ''}</div>`;
  }
  function status(x) {
    const lg = LOGS[x.id] || [], last = lg[lg.length - 1];
    if (!last) return ['', 'Nog geen log'];
    const days = Math.floor((Date.now() - new Date(last.created_at)) / 864e5), a = adv(x, lg);
    return [a.k, (days === 0 ? 'vandaag' : days === 1 ? 'gisteren' : days + ' d geleden') + (last.pain != null ? ' · pijn ' + last.pain : '')];
  }
  function patRow(x) { const c = CBY[x.condition], [k, t] = status(x); return `<button class="kp" data-kp="${x.id}"><b>${esc(x.label)}</b><span class="ksub">${c ? esc(c.n) : 'Eigen programma'} · fase ${x.phase + 1}</span><span class="kst"><i class="kdot ${k}"></i>${esc(t)}</span></button>` }

  function condHTML() {
    const c = K.c, P = phases(c).slice(0, c.ex.length), sg = sugPhase(c, K.par), p = P[K.ph];
    return `<div class="kh"><button type="button" data-k="home">← Terug</button><span class="ksub">${K.edit ? 'Programma aanpassen' : 'Nieuw programma'}</span></div>
<div class="kgrid"><div class="kside">
<div class="kcard"><span class="ktag ${c.post || c.pre ? 'po' : ''}">${D.REG[c.r]} · ${c.post ? 'postoperatief' : c.pre ? 'prehab' : D.T[c.t].n}</span><h2 style="margin:8px 0 0">${esc(c.n)}</h2>
<p style="margin:8px 0 0;font-size:14px;line-height:1.5">${esc(c.s)}</p>
<p class="ksub" style="margin:8px 0 0"><b>Herstel:</b> ${esc(c.h)}</p>
${c.post ? '<p class="kadv o" style="margin-top:10px"><b>Chirurgvoorbehoud</b>Het protocol en de beperkingen van de chirurg gaan altijd voor op dit schema.</p>' : ''}
<details class="kdet"><summary>Rode vlaggen en differentiaaldiagnose</summary><p>${esc(c.rf)}</p></details>
<details class="kdet" open><summary>Evidentie</summary><div class="kev">${c.ev.map(e => `<div>${lv(e[1])}<span>${esc(e[0])}<cite>${esc(e[2])}</cite></span></div>`).join('')}</div></details>
<p class="kdis">A sterk · B matig · C beperkt · D expertopinie. Dosering en keuze blijven klinische beslissingen van de kiné.</p></div>
<div class="kcard"><h3>Parameters</h3><div class="kpar">
<label>${c.post ? 'Weken na operatie' : c.pre ? 'Weken tot operatie' : 'Weken sinds begin klachten'}<input class="tin" id="kWk" type="number" inputmode="numeric" min="0" max="520" value="${K.par.wk}"></label>
<label>Taal patiënt<div class="kseg">${[['nl', 'NL'], ['en', 'EN']].map(([k, n]) => `<button data-kp-lang="${k}" aria-pressed="${K.par.lang === k}">${n}</button>`).join('')}</div></label>
<label style="grid-column:1/-1">Irriteerbaarheid<div class="kseg">${Object.entries(IRR).map(([k, n]) => `<button data-kp-irr="${k}" aria-pressed="${K.par.irr === k}">${n}</button>`).join('')}</div></label>
<label style="grid-column:1/-1">Belastingsniveau<div class="kseg">${Object.entries(LVL).map(([k, n]) => `<button data-kp-lvl="${k}" aria-pressed="${K.par.lvl === k}">${n}</button>`).join('')}</div></label></div>
<div class="kph">${P.map((x, i) => `<button data-kph="${i}" aria-pressed="${K.ph === i}" class="${i === sg ? 'sug' : ''}"><b>Fase ${i + 1}</b><span>${esc(x.n)}</span><span>wk ${esc(x.wk)}</span></button>`).join('')}</div>
<p class="ksub" style="margin:8px 0 0">Voorgesteld: fase ${sg + 1}${K.par.irr === 'hoog' ? ' (aangepast voor hoge irriteerbaarheid: één set minder en een pijngrens van 3/10)' : ''}.</p>
<p style="margin:12px 0 0;font-weight:600;font-size:14px">Doelen</p><ul class="kgoal">${p.g.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<p style="margin:10px 0 0;font-weight:600;font-size:14px">Criteria voor de volgende fase</p><ul class="kgoal cr">${p.c.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
</div><div>
<div class="kcard"><div class="kh"><h3>Programma · fase ${K.ph + 1}</h3><span class="ksub">${K.items.length} oefeningen</span></div>
<input class="tin" id="kLab" placeholder="Patiënt (naam of initialen)" maxlength="80" value="${esc(K.label)}" style="margin-top:8px">
<div id="kItems">${K.items.map(itHTML).join('')}</div>
<div class="kadd"><input class="tin" id="kAdd" type="search" placeholder="+ Oefening toevoegen (zoek in ${Object.keys(R.EX).length} oefeningen)" value="${esc(K.addQ)}" autocomplete="off"><div class="kaddl" id="kAddL">${addList()}</div></div>
<textarea class="tin" id="kNotes" placeholder="Notitie voor de patiënt (optioneel), bv. pijnregels of wat te vermijden" maxlength="2000" style="margin-top:10px;min-height:70px">${esc(K.notes)}</textarea>
<p class="small" style="color:var(--acc);margin:6px 0 0" role="alert">${esc(K.err || '')}</p>
<div class="kbar"><button class="pri" data-k="save" ${K.busy ? 'disabled' : ''}>${K.edit ? 'Opslaan' : 'Opslaan en delen'}</button><button type="button" data-k="reset">Standaard fase ${K.ph + 1} herstellen</button></div></div>
</div></div>`;
  }
  function itHTML(it, i) {
    const e = R.EX[it.id], L2 = K.par.lang;
    return `<div class="kit"><div class="pic">${pic(it.id, false)}</div><div><b>${esc(e.n.nl)} ${lv(it.lv)}</b><div class="kd">${esc(dtxt(it, 'nl'))}</div></div>
<div class="kac"><button data-ki="up" data-i="${i}" aria-label="Omhoog">↑</button><button data-ki="ed" data-i="${i}" aria-label="Bewerk dosering">✎</button><button data-ki="rm" data-i="${i}" aria-label="Verwijder">✕</button></div>
${K.openEd === i ? `<div class="ked"><div class="row"><label class="ksub">Sets <input class="tin n" type="number" min="1" max="20" data-ke="s" data-i="${i}" value="${it.ds[0] || ''}"></label>
<label class="ksub">Herh. of tijd <input class="tin r" data-ke="r" data-i="${i}" value="${esc(String(it.ds[1] || ''))}" placeholder="12 of 45s"></label>
<label class="ksub">Frequentie <select class="tin" data-ke="f" data-i="${i}"><option value="">–</option>${Object.entries(R.FREQ).map(([k, v]) => `<option value="${k}" ${it.ds[2] === k ? 'selected' : ''}>${v[0]}</option>`).join('')}</select></label></div>
<div class="knotes">${Object.entries(R.NOTE).map(([k, v]) => `<button data-kn="${k}" data-i="${i}" aria-pressed="${String(it.ds[3] || '').split(',').includes(k)}">${esc(v[0])}</button>`).join('')}</div>
<input class="tin" data-ke="x" data-i="${i}" maxlength="140" placeholder="Eigen aanwijzing voor deze oefening (${L2 === 'en' ? 'in het Engels' : 'optioneel'})" value="${esc(it.x || '')}">
<p class="ksub" style="margin:0">Patiënt ziet: ${esc(dtxt(it, L2))}</p></div>` : ''}</div>`;
  }
  function addList() {
    const q = K.addQ.trim().toLowerCase(); if (!q) return '';
    return Object.values(R.EX).filter(e => (e.n.nl + ' ' + e.n.en).toLowerCase().includes(q)).slice(0, 12).map(e => `<button data-kadd="${e.id}"><span class="pic">${pic(e.id, false)}</span><span><b style="font-size:13.5px;font-weight:600">${esc(e.n.nl)}</b><br><span class="ksub">${esc(e.n.en)}</span></span></button>`).join('') || '<p class="ksub">Geen oefening gevonden.</p>';
  }
  function openCond(id, rx) {
    const c = CBY[id]; if (!c) return; K.c = c; K.err = ''; K.openEd = -1; K.addQ = '';
    if (rx) { K.edit = rx.id; K.label = rx.label; K.notes = rx.notes || ''; K.par = { ...K.par, ...(rx.params || {}), lang: rx.lang }; K.ph = Math.min(rx.phase, c.ex.length - 1); K.items = (rx.items || []).map(x => ({ ...x, ds: x.ds.slice() })) }
    else { K.edit = null; K.label = ''; K.notes = ''; K.par = { wk: 2, irr: 'matig', lvl: 'rec', lang: K.par.lang || 'nl' }; K.ph = sugPhase(c, K.par); K.items = fill(c, K.ph, K.par) }
    K.v = 'cond'; render(); scrollTop();
  }
  const scrollTop = () => { const s = document.getElementById('sc'); if (s) s.scrollTop = 0 };
  async function save() {
    if (K.busy) return; K.label = ($('#kLab') || {}).value || K.label; K.notes = ($('#kNotes') || {}).value || '';
    if (!K.label.trim()) { K.err = 'Vul een naam of initialen van de patiënt in.'; render(); $('#kLab') && $('#kLab').focus(); return }
    if (!K.items.length) { K.err = 'Voeg minstens één oefening toe.'; render(); return }
    K.busy = true; K.err = ''; render();
    const body = { label: K.label.trim().slice(0, 80), condition: K.c.id, phase: K.ph, lang: K.par.lang, params: { wk: K.par.wk, irr: K.par.irr, lvl: K.par.lvl }, items: K.items.map(x => ({ id: x.id, ds: x.ds, lv: x.lv || '', x: (x.x || '').slice(0, 140) })), notes: K.notes.trim().slice(0, 2000) || null };
    try {
      let row;
      if (K.edit) row = (await api('rx?id=eq.' + K.edit, { method: 'PATCH', body }))[0];
      else row = (await api('rx', { method: 'POST', body }))[0];
      const i = LIST.findIndex(x => x.id === row.id); if (i >= 0) LIST[i] = row; else LIST.unshift(row);
      K.busy = false; if (K.edit) { flash('Programma opgeslagen; de patiënt ziet de nieuwe versie via dezelfde link'); K.pat = row.id; K.v = 'pat' } else { K.share = row.id; K.v = 'share' }
      render(); scrollTop();
    } catch (e) { K.busy = false; K.err = 'Opslaan lukte niet. Probeer opnieuw.'; render() }
  }
  const link = x => location.origin + location.pathname + '#rx=' + x.token;
  function msg(x) { const en = x.lang === 'en', c = CBY[x.condition]; return en ? `Hi ${x.label}, here is your exercise programme${c ? ' for ' + c.en.toLowerCase() : ''} from ${ME ? ME.name : 'your physio'}. Open it on your phone: ${link(x)}` : `Dag ${x.label}, hier is je oefenprogramma${c ? ' voor ' + c.n.toLowerCase() : ''} van ${ME ? ME.name : 'je kiné'}. Open het op je smartphone: ${link(x)}` }
  function shareHTML() {
    const x = (LIST || []).find(r => r.id === K.share); if (!x) return homeHTML();
    const m = msg(x), sub = x.lang === 'en' ? 'Your exercise programme' : 'Je oefenprogramma';
    return `<div class="kh"><button type="button" data-k="home">← Overzicht</button></div>
<div class="kcard kshare" style="max-width:460px;margin:12px auto 0"><h2 style="margin:0">Delen met ${esc(x.label)}</h2><p class="ksub" style="margin:0">De patiënt opent het programma zonder account, via deze persoonlijke link.</p>
<div class="kqr" id="kQr"><span class="ksub">QR-code laden…</span></div>
<div class="klink" id="kLink">${esc(link(x))}</div>
<div class="kbtns"><button type="button" data-k="copy">Kopieer link</button>${navigator.share ? '<button type="button" data-k="nshare">Delen…</button>' : ''}
<a href="https://wa.me/?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">WhatsApp</a><a href="mailto:?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(m)}">E-mail</a></div>
<button type="button" data-kp="${x.id}" style="width:100%">Opvolging bekijken</button></div>`;
  }
  let QRL = null;
  function qrLib() { if (window.qrcode) return Promise.resolve(window.qrcode); if (QRL) return QRL; QRL = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js'; s.onload = () => ok(window.qrcode); s.onerror = no; document.head.appendChild(s) }); return QRL }
  function qr() { const x = (LIST || []).find(r => r.id === K.share); if (!x) return; qrLib().then(q => { const el = document.getElementById('kQr'); if (!el || !q) return; const g = q(0, 'M'); g.addData(link(x)); g.make(); el.innerHTML = g.createSvgTag({ cellSize: 4, margin: 0, scalable: true }) }).catch(() => { const el = document.getElementById('kQr'); if (el) el.innerHTML = '<span class="ksub">QR-code kon niet laden. Gebruik de link.</span>' }) }

  // ---------- Opvolging en progressie-advies ----------
  function adv(x, lg) {
    if (!lg.length) return { k: '', t: 'Nog geen logs', d: 'De patiënt heeft nog geen sessie ingevuld.' };
    const r = lg.slice(-3), pa = r.filter(l => l.pain != null).map(l => l.pain), rp = r.filter(l => l.rpe != null).map(l => l.rpe);
    const avg = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : null, mp = avg(pa), mr = avg(rp), max = pa.length ? Math.max(...pa) : 0;
    const first = lg.slice(0, 3).filter(l => l.pain != null).map(l => l.pain), up = first.length && pa.length ? avg(pa) - avg(first) : 0;
    const wk = lg.filter(l => Date.now() - new Date(l.created_at) < 7 * 864e5).length;
    const c = CBY[x.condition], P = c ? phases(c).slice(0, c.ex.length) : [], nxt = P[x.phase + 1];
    if (max >= 6 || up >= 2) return { k: 'r', t: 'Belasting verlagen', d: `Pijn ${max >= 6 ? 'tot ' + max + '/10' : 'stijgt met ' + up.toFixed(1) + ' punten'} in de laatste sessies. Verlaag volume of intensiteit, of ga terug naar isometrie, en bespreek de pijn de dag erna (pijnmonitoringmodel: ≤ 5/10 en de volgende ochtend terug op het basisniveau).` };
    if (r.length >= 3 && mp != null && mp <= 2 && (mr == null || mr <= 6)) return { k: 'g', t: nxt ? 'Klaar om op te bouwen' : 'Klaar om verder op te bouwen', d: `Gemiddelde pijn ${mp.toFixed(1)}/10${mr != null ? ' en RPE ' + mr.toFixed(1) : ''} over de laatste 3 sessies. Verhoog de belasting${nxt ? `, of ga naar fase ${x.phase + 2} (${nxt.n.toLowerCase()}) als de criteria behaald zijn: ${P[x.phase].c.join('; ').toLowerCase()}` : ''}.` };
    return { k: 'o', t: 'Behouden', d: `Pijn${mp != null ? ' gemiddeld ' + mp.toFixed(1) + '/10' : ''}${mr != null ? ', RPE ' + mr.toFixed(1) : ''}. Behoud de huidige belasting en evalueer opnieuw na 3 sessies. ${wk} sessie${wk === 1 ? '' : 's'} in de laatste 7 dagen.` };
  }
  function chart(lg) {
    const pts = lg.filter(l => l.pain != null || l.rpe != null); if (pts.length < 2) return '<p class="ksub">De grafiek verschijnt vanaf 2 logs.</p>';
    const w = 600, h = 180, pl = 26, pr = 10, pt = 10, pb = 22, n = pts.length, X = i => pl + (w - pl - pr) * (n === 1 ? 0 : i / (n - 1)), Y = v => pt + (h - pt - pb) * (1 - v / 10);
    const line = (k, col) => { const p = pts.map((l, i) => l[k] != null ? [X(i), Y(l[k])] : null).filter(Boolean); return p.length ? `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>${p.map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="${col}"/>`).join('')}` : '' };
    const fmt = d => new Date(d).toLocaleDateString('nl-BE', { day: 'numeric', month: 'short' });
    return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Pijn en RPE per sessie">${[0, 5, 10].map(v => `<line x1="${pl}" x2="${w - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${pl - 6}" y="${Y(v) + 4}" font-size="11" text-anchor="end" fill="var(--mut)">${v}</text>`).join('')}
<line x1="${pl}" x2="${w - pr}" y1="${Y(5)}" y2="${Y(5)}" stroke="#B8574A" stroke-dasharray="3 4" opacity=".5"/>
${line('rpe', '#5C8F6F')}${line('pain', '#B8574A')}<text x="${pl}" y="${h - 4}" font-size="11" fill="var(--mut)">${fmt(pts[0].created_at)}</text><text x="${w - pr}" y="${h - 4}" font-size="11" text-anchor="end" fill="var(--mut)">${fmt(pts[n - 1].created_at)}</text></svg>
<div class="kleg"><span><i style="background:#B8574A"></i>Pijn (NRS)</span><span><i style="background:#5C8F6F"></i>RPE (CR-10)</span><span>Stippellijn: pijngrens 5/10</span></div>`;
  }
  function patHTML() {
    const x = (LIST || []).find(r => r.id === K.pat); if (!x) return homeHTML();
    const c = CBY[x.condition], lg = LOGS[x.id] || [], a = adv(x, lg), P = c ? phases(c).slice(0, c.ex.length) : [];
    return `<div class="kh"><button type="button" data-k="home">← Overzicht</button><span class="row" style="gap:8px"><span class="ksub">${x.active ? '' : 'Gearchiveerd'}</span><button type="button" data-k="ref">↻ Vernieuwen</button></span></div>
<div class="kgrid"><div class="kside"><div class="kcard"><h2 style="margin:0">${esc(x.label)}</h2><p class="ksub" style="margin:4px 0 0">${c ? esc(c.n) : ''} · fase ${x.phase + 1}${P[x.phase] ? ' · ' + esc(P[x.phase].n) : ''} · ${x.lang.toUpperCase()}</p>
<div class="kadv ${a.k}"><b>${esc(a.t)}</b>${esc(a.d)}</div>
<div class="kbar"><button class="pri" data-k="edit">Programma aanpassen</button>${c && x.phase + 1 < P.length ? `<button type="button" data-k="next">Naar fase ${x.phase + 2}</button>` : ''}<button type="button" data-k="resh">Link en QR</button><button type="button" data-k="arch">${x.active ? 'Archiveren' : 'Heractiveren'}</button></div></div>
<div class="kcard"><h3>Programma</h3>${(x.items || []).map(it => { const e = R.EX[it.id]; return e ? `<div class="kit" style="grid-template-columns:76px minmax(0,1fr)"><div class="pic">${pic(it.id, false)}</div><div><b>${esc(e.n.nl)} ${lv(it.lv)}</b><div class="kd">${esc(dtxt(it, 'nl'))}</div></div></div>` : '' }).join('')}${x.notes ? `<p class="ksub" style="margin:10px 0 0">Notitie: ${esc(x.notes)}</p>` : ''}</div></div>
<div><div class="kcard kch"><div class="kh"><h3>Pijn en RPE</h3><span class="ksub">${lg.length} log${lg.length === 1 ? '' : 's'}</span></div>${chart(lg)}</div>
<div class="kcard"><h3>Logs en opmerkingen</h3><div class="klog">${lg.length ? lg.slice().reverse().map(l => `<div><b>${new Date(l.created_at).toLocaleDateString('nl-BE', { weekday: 'short', day: 'numeric', month: 'short' })}</b> · fase ${(l.phase ?? x.phase) + 1} · pijn ${l.pain ?? '–'}/10 · RPE ${l.rpe ?? '–'}${Array.isArray(l.done) ? ' · ' + l.done.length + '/' + (x.items || []).length + ' oefeningen' : ''}${l.comment ? `<q>“${esc(l.comment)}”</q>` : ''}</div>`).join('') : '<p class="ksub">Nog geen logs. Deel de link met je patiënt.</p>'}</div></div></div></div>`;
  }

  // ---------- Interactie kiné ----------
  document.addEventListener('click', async ev => {
    const root = B(); if (!root || !root.contains(ev.target)) return;
    const t = ev.target.closest('button,a'); if (!t) return;
    if (t.dataset.ka) { ev.preventDefault(); K.auth = t.dataset.ka; K.err = ''; render(); return }
    if (t.dataset.kr) { K.reg = t.dataset.kr; render(); return }
    if (t.dataset.kc) { openCond(t.dataset.kc); return }
    if (t.dataset.kp && !t.dataset.kpLang) { K.pat = t.dataset.kp; K.v = 'pat'; render(); scrollTop(); return }
    if (t.dataset.kpLang) { K.par.lang = t.dataset.kpLang; render(); return }
    if (t.dataset.kpIrr || t.dataset.kpLvl) { if (t.dataset.kpIrr) K.par.irr = t.dataset.kpIrr; else K.par.lvl = t.dataset.kpLvl; if (!K.edit) { K.ph = sugPhase(K.c, K.par); K.items = fill(K.c, K.ph, K.par) } render(); return }
    if (t.dataset.kph != null) { K.ph = +t.dataset.kph; K.items = fill(K.c, K.ph, K.par); K.openEd = -1; render(); return }
    if (t.dataset.ki) { const i = +t.dataset.i; if (t.dataset.ki === 'rm') { K.items.splice(i, 1); K.openEd = -1 } else if (t.dataset.ki === 'up' && i > 0) { [K.items[i - 1], K.items[i]] = [K.items[i], K.items[i - 1]]; K.openEd = -1 } else if (t.dataset.ki === 'ed') K.openEd = K.openEd === i ? -1 : i; render(); return }
    if (t.dataset.kn) { const it = K.items[+t.dataset.i], n = String(it.ds[3] || '').split(',').filter(Boolean), k = t.dataset.kn, j = n.indexOf(k); if (j >= 0) n.splice(j, 1); else n.push(k); it.ds[3] = n.join(','); render(); return }
    if (t.dataset.kadd) { K.items.push({ id: t.dataset.kadd, ds: [3, 10, '3w', ''], lv: '', x: '' }); K.addQ = ''; K.openEd = K.items.length - 1; render(); return }
    const k = t.dataset.k; if (!k) return;
    if (k === 'out') out();
    else if (k === 'home') { K.v = 'home'; K.err = ''; render(); scrollTop() }
    else if (k === 'save') save();
    else if (k === 'ref') { try { await loadList(); render(); flash('Bijgewerkt') } catch (e) { flash('Vernieuwen lukte niet') } }
    else if (k === 'reset') { K.items = fill(K.c, K.ph, K.par); K.openEd = -1; render() }
    else if (k === 'copy') { const x = LIST.find(r => r.id === K.share); try { await navigator.clipboard.writeText(link(x)); flash('Link gekopieerd') } catch (e) { flash('Kopiëren lukte niet; selecteer de link') } }
    else if (k === 'nshare') { const x = LIST.find(r => r.id === K.share); try { await navigator.share({ title: 'daily.workout', text: msg(x) }) } catch (e) { } }
    else if (k === 'edit' || k === 'next') { const x = LIST.find(r => r.id === K.pat); if (!x) return; const c = CBY[x.condition]; if (!c) return; openCond(c.id, x); if (k === 'next') { K.ph = Math.min(x.phase + 1, c.ex.length - 1); K.items = fill(c, K.ph, K.par); render() } }
    else if (k === 'resh') { K.share = K.pat; K.v = 'share'; render(); scrollTop() }
    else if (k === 'arch') { const x = LIST.find(r => r.id === K.pat); try { const row = (await api('rx?id=eq.' + x.id, { method: 'PATCH', body: { active: !x.active } }))[0]; Object.assign(x, row); flash(x.active ? 'Programma heractiveerd' : 'Programma gearchiveerd; de link werkt niet meer'); render() } catch (e) { flash('Dat lukte niet') } }
  });
  document.addEventListener('input', ev => {
    const root = B(); if (!root || !root.contains(ev.target)) return; const t = ev.target;
    if (t.id === 'kQ') { K.q = t.value; const p = t.selectionStart; render(); const n = $('#kQ'); n.focus(); n.setSelectionRange(p, p); return }
    if (t.id === 'kAdd') { K.addQ = t.value; const l = $('#kAddL'); if (l) l.innerHTML = addList(); return }
    if (t.id === 'kLab') { K.label = t.value; return } if (t.id === 'kNotes') { K.notes = t.value; return }
    if (t.id === 'kWk') { K.par.wk = Math.max(0, Math.min(520, +t.value || 0)); return }
    if (t.dataset.ke) { const it = K.items[+t.dataset.i], k = t.dataset.ke; if (k === 's') it.ds[0] = Math.max(1, Math.min(20, +t.value || 1)); else if (k === 'r') it.ds[1] = /^\d+(s|m)?$/.test(t.value.trim()) ? (/[sm]$/.test(t.value.trim()) ? t.value.trim() : +t.value.trim()) : it.ds[1]; else if (k === 'x') it.x = t.value; const d = t.closest('.kit'); if (d) d.querySelector('.kd').textContent = dtxt(it, 'nl'); return }
  });
  document.addEventListener('change', ev => {
    const root = B(); if (!root || !root.contains(ev.target)) return; const t = ev.target;
    if (t.id === 'kWk') { if (!K.edit) { K.ph = sugPhase(K.c, K.par); K.items = fill(K.c, K.ph, K.par) } render(); return }
    if (t.dataset.ke === 'f') { K.items[+t.dataset.i].ds[2] = t.value; render(); return }
    if (t.dataset.ke) render();
  });
  document.addEventListener('submit', async ev => {
    if (ev.target.id !== 'kForm') return; ev.preventDefault(); if (K.busy) return;
    if (K.auth === 'pin') {
      const pin = (($('#kPin') || {}).value || '').trim(); K.err = ''; K.busy = true; render();
      try { setSess(await authReq('token?grant_type=password', { email: KINE_TEAM, password: 'dw-kine-' + pin })); await loadMe(); await loadList(); K.v = 'home' }
      catch (e) { K.err = /invalid|credentials/i.test(String(e.message)) ? 'Pincode klopt niet.' : 'Dat lukte niet. Probeer opnieuw.' }
      K.busy = false; render(); const f = $('#kPin'); if (f) f.focus(); return;
    }
    const em = ($('#kEm').value || '').trim(), pw = ($('#kPw') || {}).value || ''; K.err = ''; K.busy = true; render();
    $('#kEm') && ($('#kEm').value = em);
    try {
      if (K.auth === 'in') { setSess(await authReq('token?grant_type=password', { email: em, password: pw })); await loadMe(); await loadList(); K.v = 'home' }
      else if (K.auth === 'up') {
        const nm = ($('#kNm') || {}).value || '', pr = ($('#kPr') || {}).value || '';
        const j = await fetch(AU('signup') + '?redirect_to=' + encodeURIComponent(location.origin + location.pathname + '#kine'), { method: 'POST', headers: { apikey: SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ email: em, password: pw, data: { name: nm.trim(), practice: pr.trim() } }) }).then(async r => { const x = await r.json().catch(() => ({})); if (!r.ok) throw new Error(x.msg || x.error_description || x.message || 'Account maken lukte niet'); return x });
        if (j.access_token) { setSess(j); await loadMe(); await loadList(); K.v = 'home' } else { K.auth = 'in'; K.err = 'Bijna klaar: bevestig je e-mailadres via de link in je mailbox en log daarna hier in.' }
      } else { await authReq('recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname + '#kine'), { email: em }); K.auth = 'in'; K.err = 'Als dit adres bekend is, ontvang je een e-mail om je wachtwoord te herstellen.' }
    } catch (e) { const m = String(e.message || ''); K.err = /invalid login|invalid_credentials|Invalid/i.test(m) ? 'E-mailadres of wachtwoord klopt niet.' : /not confirmed/i.test(m) ? 'Bevestig eerst je e-mailadres via de link in je mailbox.' : /already registered|exists/i.test(m) ? 'Er bestaat al een account met dit e-mailadres.' : /password/i.test(m) ? 'Het wachtwoord moet minstens 8 tekens hebben.' : 'Dat lukte niet: ' + m.slice(0, 120) }
    K.busy = false; render(); if (K.err && $('#kEm')) $('#kEm').value = em;
  });
  // Terugkeer na e-mailbevestiging of wachtwoordherstel: tokens in de URL-hash
  function hashSession() {
    const h = location.hash; if (!/access_token=/.test(h)) return false;
    const q = new URLSearchParams(h.slice(h.indexOf('access_token'))); const at = q.get('access_token'); if (!at) return false;
    let uid = '', email = '', meta = {}; try { const p = JSON.parse(atob(at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))); uid = p.sub; email = p.email; meta = p.user_metadata || {} } catch (e) { }
    setSess({ access_token: at, refresh_token: q.get('refresh_token'), expires_in: +q.get('expires_in') || 3600, user: { id: uid, email, user_metadata: meta } });
    const rec = q.get('type') === 'recovery'; history.replaceState(null, '', location.pathname + '#kine');
    if (rec) setTimeout(async () => { const pw = prompt('Kies een nieuw wachtwoord (minstens 8 tekens):'); if (pw && pw.length >= 8) { try { const t = await tok(); const r = await fetch(AU('user'), { method: 'PUT', headers: { apikey: SB.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify({ password: pw }) }); flash(r.ok ? 'Nieuw wachtwoord ingesteld' : 'Wachtwoord wijzigen lukte niet') } catch (e) { } } }, 300);
    return true;
  }

  // ---------- Patiëntscherm (#rx=token) ----------
  const TX = {
    nl: { from: 'Je oefenprogramma van', phase: (a, b) => `Fase ${a} van ${b}`, ex: 'Oefeningen', how: 'Uitleg', log: 'Hoe ging het vandaag?', pain: 'Pijn tijdens of na het oefenen', rpe: 'Hoe zwaar voelde het?', com: 'Opmerking voor je kiné (optioneel)', send: 'Versturen naar je kiné', sent: 'Bedankt! Je kiné ziet je antwoord.', hist: 'Vorige keren', none: 'Dit programma is niet (meer) beschikbaar. Vraag je kiné om een nieuwe link.', load: 'Je programma laden…', note: 'Notitie van je kiné', done: 'oefeningen gedaan', tip: 'Tip', open: 'Programma van je kiné', err: 'Versturen lukte niet. Probeer later opnieuw.', rpeL: W.RPEL || [], painL: ['Geen pijn', '', '', 'Licht', '', 'Matig', '', 'Fel', '', '', 'Ergst denkbaar'] },
    en: { from: 'Your exercise programme from', phase: (a, b) => `Phase ${a} of ${b}`, ex: 'Exercises', how: 'How to', log: 'How did it go today?', pain: 'Pain during or after exercise', rpe: 'How hard did it feel?', com: 'Comment for your physio (optional)', send: 'Send to your physio', sent: 'Thanks! Your physio can see your answer.', hist: 'Previous entries', none: 'This programme is not available (any more). Ask your physio for a new link.', load: 'Loading your programme…', note: 'Note from your physio', done: 'exercises done', tip: 'Tip', open: 'Programme from your physio', err: 'Sending failed. Please try again later.', rpeL: ['Rest', 'Very easy', 'Easy', 'Moderate', 'Somewhat hard', 'Hard', 'Hard', 'Very hard', 'Very hard', 'Very hard', 'Maximal'], painL: ['No pain', '', '', 'Mild', '', 'Moderate', '', 'Severe', '', '', 'Worst imaginable'] }
  };
  let RX = null, RXT = null, RXS = { pain: null, rpe: null, done: [], sent: false, busy: false, err: '' };
  const tokens = () => store.get('hw-rxs', []);
  function curToken() { const m = location.hash.match(/^#rx=([A-Za-z0-9_-]{20,})/); if (m) { const l = tokens().filter(x => x.t !== m[1]); l.unshift({ t: m[1] }); store.set('hw-rxs', l.slice(0, 5)); return m[1] } const l = tokens(); return l[0] && l[0].t }
  async function loadRx(t) { try { const r = await fetch(SB.url + '/rest/v1/rpc/rx_get', { method: 'POST', headers: { apikey: SB.key, Authorization: 'Bearer ' + SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: t }) }); RX = r.ok ? await r.json() : null } catch (e) { RX = undefined } RXT = t; if (RX) { const l = tokens(); const i = l.findIndex(x => x.t === t); if (i >= 0) { l[i].k = RX.kine && RX.kine.name; l[i].c = RX.condition; l[i].lang = RX.lang; store.set('hw-rxs', l) } } }
  function renderRx() {
    const b = document.getElementById('rxB'); if (!b || !SB) return; const t = curToken();
    if (!t) { b.innerHTML = '<p class="mut">Geen programma gevonden. Open de link die je van je kiné kreeg.</p>'; return }
    if (RXT !== t) { b.innerHTML = '<p class="mut" style="margin-top:20px">' + TX.nl.load + '</p>'; RXS = { pain: null, rpe: null, done: [], sent: false, busy: false, err: '' }; loadRx(t).then(renderRx); RXT = t; return }
    const T = TX[(RX && RX.lang) || 'nl'], en = RX && RX.lang === 'en';
    if (RX === undefined) { b.innerHTML = `<p class="mut" style="margin-top:20px">${en ? 'No connection. Try again.' : 'Geen verbinding. Probeer opnieuw.'}</p>`; return }
    if (!RX) { b.innerHTML = `<p class="mut" style="margin-top:20px">${T.none}</p>`; return }
    const c = CBY[RX.condition], P = c ? phases(c).slice(0, c.ex.length) : [], lang = RX.lang;
    const sc = (k, lab, labels) => `<div class="ck"><div class="ckh"><b>${lab}</b><span>${RXS[k] != null ? RXS[k] + (labels[RXS[k]] ? ' · ' + labels[RXS[k]] : '') : ''}</span></div><div class="scale" data-rxs="${k}">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button data-n="${n}" aria-pressed="${RXS[k] === n}">${n}</button>`).join('')}</div></div>`;
    b.innerHTML = `<div class="rxh"><span style="font-size:13px;opacity:.8">${T.from} ${esc(RX.kine && RX.kine.name || '')}${RX.kine && RX.kine.practice ? ' · ' + esc(RX.kine.practice) : ''}</span>
<h2>${c ? esc(en ? c.en : c.n) : esc(RX.label)}</h2><p>${P.length ? T.phase(RX.phase + 1, P.length) + ' · ' : ''}${c ? esc(D.EDU[c.t][en ? 1 : 0]) : ''}</p></div>
${RX.notes ? `<div class="kcard"><b>${T.note}</b><p style="margin:6px 0 0;font-size:14px;line-height:1.45">${esc(RX.notes)}</p></div>` : ''}
<h3 style="margin:18px 0 0">${T.ex}</h3>
${(RX.items || []).map(it => { const e = R.EX[it.id]; if (!e) return ''; const on = RXS.done.includes(it.id); return `<div class="rxi"><button class="pic" data-rxz="${it.id}" style="padding:0;border:0">${pic(it.id, true)}</button><div><b>${esc(e.n[lang])}</b><div class="kd">${esc(dtxt(it, lang))}</div><p>${esc(e.d[lang])}</p></div><button class="chk" data-rxd="${it.id}" aria-pressed="${on}" aria-label="${en ? 'Done' : 'Gedaan'}">${on ? '✓' : ''}</button></div>` }).join('')}
<div class="kcard rxlog"><h3>${T.log}</h3>${RXS.sent ? `<p style="margin:6px 0 0">${T.sent}</p>` : `<div class="cks" style="margin-top:8px">${sc('pain', T.pain, T.painL)}${sc('rpe', T.rpe, T.rpeL)}</div>
<textarea class="tin" id="rxCom" maxlength="1000" placeholder="${T.com}">${esc(RXS.com || '')}</textarea>
<p class="small" style="color:var(--acc);margin:6px 0 0">${esc(RXS.err)}</p>
<button class="pri" data-rxsend style="width:100%;margin-top:8px" ${RXS.busy || RXS.pain == null ? 'disabled' : ''}>${T.send}</button>`}</div>
${(RX.logs || []).length ? `<div class="kcard"><h3>${T.hist}</h3><div class="klog">${RX.logs.slice(0, 10).map(l => `<div><b>${new Date(l.at).toLocaleDateString(en ? 'en-GB' : 'nl-BE', { weekday: 'short', day: 'numeric', month: 'short' })}</b> · ${en ? 'pain' : 'pijn'} ${l.pain ?? '–'}/10 · RPE ${l.rpe ?? '–'}${l.comment ? `<q>“${esc(l.comment)}”</q>` : ''}</div>`).join('')}</div></div>` : ''}
<p class="kdis">${en ? 'Stop and contact your physio if pain increases sharply, or if you notice new numbness, weakness or swelling.' : 'Stop en neem contact op met je kiné als de pijn sterk toeneemt, of bij nieuwe gevoelloosheid, krachtverlies of zwelling.'}</p>`;
  }
  document.addEventListener('click', async ev => {
    const b = document.getElementById('rxB'); if (!b || !b.contains(ev.target)) return; const t = ev.target.closest('button'); if (!t) return;
    if (t.dataset.rxd) { const i = RXS.done.indexOf(t.dataset.rxd); if (i >= 0) RXS.done.splice(i, 1); else RXS.done.push(t.dataset.rxd); RXS.com = ($('#rxCom') || {}).value || RXS.com; renderRx(); return }
    if (t.dataset.n != null) { const g = t.closest('[data-rxs]'); if (!g) return; RXS[g.dataset.rxs] = +t.dataset.n; RXS.com = ($('#rxCom') || {}).value || RXS.com; renderRx(); return }
    if (t.dataset.rxz) { const e = R.EX[t.dataset.rxz], z = document.getElementById('zoom'); if (!e || !z || !e.p) return; const lang = RX.lang; z.innerHTML = `<div class="zin"><div class="pic">${pic(e.id, true)}</div><h2>${esc(e.n[lang])}</h2><p>${esc(e.d[lang])}</p></div>`; z.hidden = false; return }
    if (t.hasAttribute('data-rxsend')) {
      const T = TX[RX.lang || 'nl']; RXS.com = ($('#rxCom') || {}).value || ''; RXS.busy = true; RXS.err = ''; renderRx();
      try { const r = await fetch(SB.url + '/rest/v1/rpc/rx_log', { method: 'POST', headers: { apikey: SB.key, Authorization: 'Bearer ' + SB.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_token: RXT, p_pain: RXS.pain, p_rpe: RXS.rpe, p_comment: RXS.com.trim(), p_done: RXS.done }) }); const ok = r.ok && await r.json(); if (!ok) throw 0; RXS.sent = true; RXS.busy = false; await loadRx(RXT); renderRx() } catch (e) { RXS.busy = false; RXS.err = T.err; renderRx() }
    }
  });
  function todayCard() {
    const el = document.getElementById('rxCard'); if (!el) return; const l = tokens(); if (!l.length) { el.innerHTML = ''; return }
    const x = l[0], c = CBY[x.c], en = x.lang === 'en';
    el.innerHTML = `<a class="rxt" href="#rx=${esc(x.t)}" style="text-decoration:none"><span style="display:grid;gap:2px"><b style="font-size:15px;opacity:1">${en ? 'Programme from your physio' : 'Programma van je kiné'}</b><span>${c ? esc(en ? c.en : c.n) : ''}${x.k ? ' · ' + esc(x.k) : ''}</span></span><span style="font-size:20px">›</span></a>`;
  }

  function boot() { hashSession(); tabs(); todayCard(); const v = W.view(); if (v === 'kine' || v === 'rx') W.route() }
  window.KINE = { render, renderRx, todayCard, boot, refresh: () => loadList().then(render) };
  boot();
})();

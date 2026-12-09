// Sluit elke maandag de vorige week af: winnaar (+3 credits), classics-winnaar (+1) en challenges (+1 per challenge).
import { createClient } from "npm:@supabase/supabase-js@2";
import "./rules.js";
const R = (globalThis as any).WRULES;
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
const localDate = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Brussels", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

Deno.serve(async (req) => {
  const { data: sec } = await sb.from("app_secrets").select("k,v");
  const S = Object.fromEntries((sec || []).map((r: any) => [r.k, r.v]));
  if (!S.fn_key || req.headers.get("x-fn-key") !== S.fn_key) return json({ error: "forbidden" }, 403);
  const body = await req.json().catch(() => ({}));
  const wk = body.week || R.addDays(R.mondayOf(localDate()), -7);
  const { data: done } = await sb.from("weekly_results").select("week").eq("week", wk).maybeSingle();
  if (done) return json({ already: wk });
  const { data: rows } = await sb.from("athletes").select("id,name,data");
  const A: Record<string, any> = {}, N: Record<string, string> = {};
  (rows || []).forEach((r: any) => { A[r.id] = r.data || {}; N[r.id] = r.name; });
  const res = R.weekResult(A, wk);
  const cr: any[] = [];
  if (res.winner) cr.push({ athlete_id: res.winner, delta: R.WIN_CR, reason: "winner", ref: wk });
  if (res.classicsWinner) cr.push({ athlete_id: res.classicsWinner, delta: R.CLS_CR, reason: "classics", ref: wk });
  for (const [id, list] of Object.entries(res.done)) for (const c of list as string[]) cr.push({ athlete_id: id, delta: 1, reason: "ch:" + c, ref: wk });
  if (cr.length) await sb.from("credits").upsert(cr, { onConflict: "athlete_id,reason,ref", ignoreDuplicates: true });
  await sb.from("weekly_results").insert({ week: wk, winner: res.winner, score: res.score, classics_winner: res.classicsWinner, classics: res.classics,
    detail: { rows: res.rows.map((r: any) => ({ id: r.id, score: r.score, classics: r.classicsReps, workouts: r.workouts })), challenges: res.challenges, done: res.done } });
  if (res.winner) await sb.from("events").insert({ athlete_id: res.winner, kind: "winner",
    body: `${N[res.winner]} wint de week met ${res.score} punten en krijgt ${R.WIN_CR} credits 🎵` + (res.classicsWinner ? ` · Classics: ${N[res.classicsWinner]} (${res.classics} reps)` : "") });
  return json({ week: wk, winner: res.winner, credits: cr.length });
});

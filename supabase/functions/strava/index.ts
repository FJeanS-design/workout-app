// Strava-koppeling voor daily.workout. Werkt zodra strava_client_id en strava_client_secret in app_secrets staan.
import { createClient } from "npm:@supabase/supabase-js@2";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const TYPE: Record<string, [string, string]> = { Run: ["run", "v"], TrailRun: ["run", "v"], VirtualRun: ["run", "v"], Walk: ["walk", "m"], Hike: ["hike", "m"], Ride: ["bike", "m"], VirtualRide: ["bike", "m"], EBikeRide: ["bike", "m"], GravelRide: ["bike", "m"], MountainBikeRide: ["bike", "v"], Swim: ["swim", "v"], Soccer: ["team", "v"], Tennis: ["racket", "v"], Padel: ["racket", "v"], Badminton: ["racket", "v"], Squash: ["racket", "v"] };

async function token(S: Record<string, string>, body: Record<string, string>) {
  const r = await fetch("https://www.strava.com/oauth/token", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ client_id: S.strava_client_id, client_secret: S.strava_client_secret, ...body }) });
  if (!r.ok) throw new Error("token");
  return await r.json();
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const { data: sec } = await sb.from("app_secrets").select("k,v");
  const S = Object.fromEntries((sec || []).map((r: any) => [r.k, r.v]));
  if (!S.strava_client_id || !S.strava_client_secret) return json({ error: "not_configured" }, 503);
  const b = await req.json().catch(() => ({}));
  const { data: ok, error } = await sb.rpc("login_athlete", { p_id: b.p_id, p_pin: b.p_pin });
  if (error || !ok) return json({ error: "auth" }, 401);

  if (b.action === "exchange") {
    const t = await token(S, { code: String(b.code || ""), grant_type: "authorization_code" }).catch(() => null);
    if (!t) return json({ error: "exchange" }, 400);
    await sb.from("strava_links").upsert({ athlete_id: b.p_id, access_token: t.access_token, refresh_token: t.refresh_token, expires_at: t.expires_at, strava_athlete: t.athlete?.id ?? null });
    return json({ ok: true });
  }
  if (b.action === "sync") {
    const { data: L } = await sb.from("strava_links").select("*").eq("athlete_id", b.p_id).maybeSingle();
    if (!L) return json({ error: "not_linked" }, 404);
    let at = L.access_token;
    if (L.expires_at < Date.now() / 1000 + 60) {
      const t = await token(S, { refresh_token: L.refresh_token, grant_type: "refresh_token" }).catch(() => null);
      if (!t) return json({ error: "not_linked" }, 404);
      at = t.access_token;
      await sb.from("strava_links").update({ access_token: t.access_token, refresh_token: t.refresh_token, expires_at: t.expires_at }).eq("athlete_id", b.p_id);
    }
    const after = Math.floor(Date.now() / 1000) - 60 * 86400;
    const r = await fetch(`https://www.strava.com/api/v3/athlete/activities?after=${after}&per_page=100`, { headers: { Authorization: "Bearer " + at } });
    if (!r.ok) return json({ error: "strava" }, 502);
    const list = await r.json();
    const { data: a } = await sb.from("athletes").select("data").eq("id", b.p_id).single();
    const d = a?.data || {}, acts = Array.isArray(d.acts) ? d.acts : [], have = new Set(acts.map((x: any) => x.id));
    let added = 0;
    for (const x of list) {
      const id = "s" + x.id; if (have.has(id)) continue;
      const [type, int] = TYPE[x.sport_type] || TYPE[x.type] || ["other", "m"];
      acts.push({ id, d: String(x.start_date_local || x.start_date).slice(0, 10), type, int, min: Math.max(1, Math.round((x.moving_time || x.elapsed_time || 60) / 60)), ...(x.distance ? { km: Math.round(x.distance / 10) / 100 } : {}), ...(x.average_heartrate ? { hr: Math.round(x.average_heartrate) } : {}), src: "strava" });
      added++;
    }
    if (added) await sb.from("athletes").update({ data: { ...d, acts: acts.slice(-500) }, updated_at: new Date().toISOString() }).eq("id", b.p_id);
    await sb.from("strava_links").update({ last_sync: new Date().toISOString() }).eq("athlete_id", b.p_id);
    return json({ added });
  }
  return json({ error: "bad request" }, 400);
});

// Voeg een nummer toe aan de teamplaylist: kost 1 credit.
import { createClient } from "npm:@supabase/supabase-js@2";
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
const meta = (html: string, p: string) => (html.match(new RegExp(`<meta[^>]+property=["']${p}["'][^>]+content=["']([^"']+)`, "i")) || [])[1];
const unesc = (s?: string) => s?.replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"');

function parse(url: string) {
  let u: URL; try { u = new URL(url.trim()); } catch { return null; }
  if (u.hostname === "open.spotify.com") { const m = u.pathname.match(/\/track\/([A-Za-z0-9]{22})/); return m ? { provider: "spotify", id: m[1], url: `https://open.spotify.com/track/${m[1]}` } : null; }
  if (u.hostname === "music.apple.com") { const i = u.searchParams.get("i") || (u.pathname.match(/\/song\/[^/]*\/(\d+)/) || [])[1]; return i && /^\d+$/.test(i) ? { provider: "apple", id: i, url: u.origin + u.pathname + (u.searchParams.get("i") ? "?i=" + i : "") } : null; }
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const b = await req.json().catch(() => ({}));
  const { data: ok, error } = await sb.rpc("login_athlete", { p_id: b.p_id, p_pin: b.p_pin });
  if (error || !ok) return json({ error: "auth" }, 401);
  const t = parse(String(b.url || ""));
  if (!t) return json({ error: "bad_link" }, 400);
  const { data: bal } = await sb.from("credits").select("delta").eq("athlete_id", b.p_id);
  const balance = (bal || []).reduce((a: number, r: any) => a + r.delta, 0);
  if (balance < 1) return json({ error: "no_credits" }, 402);
  const { data: dup } = await sb.from("playlist").select("id").eq("provider", t.provider).eq("track_id", t.id).maybeSingle();
  if (dup) return json({ error: "already" }, 409);
  let title = "", artist = "", thumb = "";
  try {
    if (t.provider === "spotify") {
      const r = await fetch("https://open.spotify.com/oembed?url=" + encodeURIComponent(t.url)); const j = await r.json();
      title = j.title || ""; thumb = j.thumbnail_url || "";
      const h = await (await fetch(t.url, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
      artist = unesc((meta(h, "og:description") || "").split("·")[0]?.trim()) || "";
    } else {
      const h = await (await fetch(t.url, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
      title = unesc(meta(h, "og:title")) || ""; thumb = meta(h, "og:image") || "";
    }
  } catch { /* metadata is optioneel */ }
  if (!title) title = t.provider === "spotify" ? "Spotify-nummer" : "Apple Music-nummer";
  const { data: row, error: e2 } = await sb.from("playlist").insert({ athlete_id: b.p_id, provider: t.provider, track_id: t.id, url: t.url, title: title.slice(0, 120), artist: artist.slice(0, 120), thumb: thumb.slice(0, 500) }).select("id").single();
  if (e2) return json({ error: "already" }, 409);
  await sb.from("credits").insert({ athlete_id: b.p_id, delta: -1, reason: "song", ref: "song:" + row.id });
  const { data: a } = await sb.from("athletes").select("name").eq("id", b.p_id).single();
  await sb.from("events").insert({ athlete_id: b.p_id, kind: "song", body: `${a?.name} zette “${title}” in de teamplaylist 🎵` });
  return json({ ok: true, balance: balance - 1, title });
});

// Web push voor daily.workout: dagelijkse herinneringen (pg_cron) en meldingen bij records/sessies (trigger op events).
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });

const NUDGES = [
  ["💪 Tijd om te bewegen", "Je spieren vroegen net of je nog langskomt vandaag."],
  ["🔥 Workout o'clock", "Even je sportkleren aan en de rest volgt vanzelf."],
  ["🏋️ Klaar voor een setje?", "Eén korte workout houdt je reeks levend."],
  ["🌱 Kleine stap, grote winst", "Tien minuten is beter dan nul. Zullen we?"],
  ["⏰ Geplande trainingsdag", "Je buddies kijken mee. Laat je niet kennen!"],
  ["🎧 Muziek aan, gaan!", "Je workout staat klaar in daily.workout."],
];

function local(tz: string) {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short" });
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
  return { date: `${p.year}-${p.month}-${p.day}`, min: +p.hour * 60 + +p.minute, dow };
}

async function send(subs: any[], payload: object) {
  let ok = 0;
  for (const s of subs) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(payload), { TTL: 3600 });
      ok++;
    } catch (e: any) {
      if (e?.statusCode === 404 || e?.statusCode === 410) await sb.from("push_subs").delete().eq("endpoint", s.endpoint);
    }
  }
  return ok;
}

Deno.serve(async (req) => {
  const { data: sec } = await sb.from("app_secrets").select("k,v");
  const S = Object.fromEntries((sec || []).map((r: any) => [r.k, r.v]));
  if (!S.fn_key || req.headers.get("x-fn-key") !== S.fn_key) return json({ error: "forbidden" }, 403);
  webpush.setVapidDetails("mailto:noreply@daily-workout.app", S.vapid_public, S.vapid_private);
  const body = await req.json().catch(() => ({}));

  if (body.kind === "remind") {
    const { data: subs } = await sb.from("push_subs").select("*").eq("remind", true);
    let sent = 0;
    for (const s of subs || []) {
      let L; try { L = local(s.tz); } catch { L = local("Europe/Brussels"); }
      const [h, m] = String(s.at_time).split(":").map(Number), at = h * 60 + m;
      if (!s.days.includes(L.dow) || L.min < at || L.min >= at + 60 || s.last_remind === L.date) continue;
      await sb.from("push_subs").update({ last_remind: L.date }).eq("endpoint", s.endpoint);
      const { data: a } = await sb.from("athletes").select("name,data").eq("id", s.athlete_id).single();
      const done = (a?.data?.sessions || []).some((x: any) => x.d === L.date);
      if (done) continue; // vandaag al getraind: geen herinnering
      const n = NUDGES[Math.floor(Math.random() * NUDGES.length)];
      sent += await send([s], { title: n[0], body: (a?.name ? a.name + ", " : "") + n[1].charAt(0).toLowerCase() + n[1].slice(1), url: "./#vandaag", tag: "remind" });
    }
    return json({ sent });
  }

  if (body.kind === "event" && Number.isInteger(body.id)) {
    const { data: ev } = await sb.from("events").update({ sent: true }).eq("id", body.id).eq("sent", false).select("*").maybeSingle();
    if (!ev) return json({ sent: 0 });
    const col = ev.kind === "session" || ev.kind === "song" ? "buddies" : "records";
    const { data: subs } = await sb.from("push_subs").select("*").eq(col, true).neq("athlete_id", ev.kind === "winner" ? "00000000-0000-0000-0000-000000000000" : ev.athlete_id);
    const title = ({ team_record: "🏆 Nieuw teamrecord!", pr: "🎉 Persoonlijk record", winner: "🏆 Winnaar van de week", song: "🎵 Nieuw in de teamplaylist", challenge: "⚡ Challenge gehaald" } as Record<string, string>)[ev.kind] || "👟 Buddy in actie";
    return json({ sent: await send(subs || [], { title, body: ev.body, url: "./#buddies", tag: "ev" + ev.id }) });
  }
  return json({ error: "bad request" }, 400);
});

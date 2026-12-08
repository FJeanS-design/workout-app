-- Workout-app (Supabase-project "Workout App"). Al toegepast; alleen nodig voor een nieuw project.
create extension if not exists pgcrypto with schema extensions;

create table public.athletes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 24),
  pin_hash text not null,
  data jsonb not null default '{}'::jsonb,
  failed_attempts int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index athletes_name_lower on public.athletes (lower(btrim(name)));

alter table public.athletes enable row level security;
revoke all on public.athletes from anon, authenticated;
grant select (id, name, data, updated_at) on public.athletes to anon, authenticated;
create policy "ploeg lezen" on public.athletes for select to anon, authenticated using (true);

-- Schrijven kan alleen via deze functies, die de pincode (bcrypt) controleren.
-- Na 5 foute pogingen is een account 10 minuten geblokkeerd.
-- Zie de migratie "athletes_with_pin" voor de volledige functies:
-- _check_pin, create_athlete, login_athlete, save_athlete, change_pin.


-- ===== Pushmeldingen (Workout buddies) =====
-- Vul de geheime waarden zelf in; ze staan niet in deze repo.

create extension if not exists pg_net;
create extension if not exists pg_cron;

create table if not exists public.app_secrets (k text primary key, v text not null);
alter table public.app_secrets enable row level security;
revoke all on public.app_secrets from anon, authenticated;
insert into public.app_secrets(k,v) values
 ('vapid_public','<VAPID_PUBLIC>'),('vapid_private','<VAPID_PRIVATE>'),('fn_key','<RANDOM_KEY>'),
 ('fn_url','https://jvpcezxkpvutatdulvzt.supabase.co/functions/v1/push')
on conflict (k) do update set v=excluded.v;

create table if not exists public.push_subs (
  endpoint text primary key,
  athlete_id uuid not null references public.athletes(id) on delete cascade,
  p256dh text not null, auth text not null,
  tz text not null default 'Europe/Brussels',
  days int[] not null default '{1,3,5}',
  at_time text not null default '18:00',
  remind boolean not null default true,
  records boolean not null default true,
  buddies boolean not null default false,
  last_remind date,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
revoke all on public.push_subs from anon, authenticated;

create table if not exists public.events (
  id bigserial primary key,
  athlete_id uuid not null references public.athletes(id) on delete cascade,
  kind text not null check (kind in ('session','pr','team_record')),
  body text not null,
  created_at timestamptz not null default now(),
  sent boolean not null default false
);
alter table public.events enable row level security;
revoke all on public.events from anon, authenticated;

create or replace function public.save_push_sub(p_id uuid, p_pin text, p_sub jsonb, p_prefs jsonb)
returns boolean language plpgsql security definer set search_path to 'public','extensions' as $$
declare ep text := p_sub->>'endpoint'; d int[]; t text := coalesce(p_prefs->>'time','18:00');
begin
  if not public._check_pin(p_id,p_pin) then return false; end if;
  if ep is null or ep !~ '^https://' or length(ep) > 1000 then raise exception 'bad_sub'; end if;
  if t !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' then raise exception 'bad_time'; end if;
  select coalesce(array_agg(x::int),'{}') into d from jsonb_array_elements_text(coalesce(p_prefs->'days','[]')) x where x ~ '^[0-6]$';
  insert into public.push_subs(endpoint,athlete_id,p256dh,auth,tz,days,at_time,remind,records,buddies)
  values (ep,p_id,p_sub->'keys'->>'p256dh',p_sub->'keys'->>'auth',left(coalesce(p_prefs->>'tz','Europe/Brussels'),60),d,t,
    coalesce((p_prefs->>'remind')::boolean,true),coalesce((p_prefs->>'records')::boolean,true),coalesce((p_prefs->>'buddies')::boolean,false))
  on conflict (endpoint) do update set athlete_id=excluded.athlete_id,p256dh=excluded.p256dh,auth=excluded.auth,tz=excluded.tz,days=excluded.days,
    at_time=excluded.at_time,remind=excluded.remind,records=excluded.records,buddies=excluded.buddies;
  return true;
end $$;

create or replace function public.delete_push_sub(p_endpoint text)
returns void language sql security definer set search_path to 'public' as $$
  delete from public.push_subs where endpoint = p_endpoint;
$$;

create or replace function public.vapid_public_key()
returns text language sql security definer set search_path to 'public' as $$
  select v from public.app_secrets where k='vapid_public';
$$;

create or replace function public.post_event(p_id uuid, p_pin text, p_kind text, p_body text)
returns boolean language plpgsql security definer set search_path to 'public','extensions' as $$
begin
  if not public._check_pin(p_id,p_pin) then return false; end if;
  if p_kind not in ('session','pr','team_record') then raise exception 'bad_kind'; end if;
  if (select count(*) from public.events where athlete_id=p_id and created_at > now() - interval '1 hour') >= 12 then return false; end if;
  insert into public.events(athlete_id,kind,body) values (p_id,p_kind,left(btrim(p_body),160));
  return true;
end $$;

create or replace function public._events_notify()
returns trigger language plpgsql security definer set search_path to 'public','extensions' as $$
begin
  perform net.http_post(
    url := (select v from public.app_secrets where k='fn_url'),
    headers := jsonb_build_object('Content-Type','application/json','x-fn-key',(select v from public.app_secrets where k='fn_key')),
    body := jsonb_build_object('kind','event','id',new.id));
  return new;
end $$;
drop trigger if exists events_notify on public.events;
create trigger events_notify after insert on public.events for each row execute function public._events_notify();

revoke all on function public.save_push_sub(uuid,text,jsonb,jsonb) from public;
revoke all on function public.delete_push_sub(text) from public;
revoke all on function public.vapid_public_key() from public;
revoke all on function public.post_event(uuid,text,text,text) from public;
revoke all on function public._events_notify() from public, anon, authenticated;
revoke all on function public._check_pin(uuid,text) from public, anon, authenticated;
grant execute on function public.save_push_sub(uuid,text,jsonb,jsonb) to anon, authenticated;
grant execute on function public.delete_push_sub(text) to anon, authenticated;
grant execute on function public.vapid_public_key() to anon, authenticated;
grant execute on function public.post_event(uuid,text,text,text) to anon, authenticated;

select cron.unschedule(jobid) from cron.job where jobname='push-remind';
select cron.schedule('push-remind','*/15 * * * *', $c$
  select net.http_post(
    url := (select v from public.app_secrets where k='fn_url'),
    headers := jsonb_build_object('Content-Type','application/json','x-fn-key',(select v from public.app_secrets where k='fn_key')),
    body := '{"kind":"remind"}'::jsonb)
$c$);

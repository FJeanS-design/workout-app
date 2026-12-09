-- NOG TOE TE PASSEN (wachtte op goedkeuring): credits, teamplaylist en weekwinnaar.
create table if not exists public.credits (
  id bigserial primary key,
  athlete_id uuid not null references public.athletes(id) on delete cascade,
  delta int not null, reason text not null, ref text, created_at timestamptz not null default now());
create unique index if not exists credits_once on public.credits(athlete_id, reason, ref);
alter table public.credits enable row level security;
revoke all on public.credits from anon, authenticated;

create table if not exists public.playlist (
  id bigserial primary key,
  athlete_id uuid references public.athletes(id) on delete set null,
  provider text not null check (provider in ('spotify','apple')),
  track_id text not null, url text not null, title text not null, artist text, thumb text,
  created_at timestamptz not null default now(), unique(provider, track_id));
alter table public.playlist enable row level security;
revoke all on public.playlist from anon, authenticated;

create table if not exists public.weekly_results (
  week date primary key, winner uuid references public.athletes(id) on delete set null, score int,
  classics_winner uuid references public.athletes(id) on delete set null, classics int,
  detail jsonb, created_at timestamptz not null default now());
alter table public.weekly_results enable row level security;
revoke all on public.weekly_results from anon, authenticated;

-- events: extra soorten meldingen (winnaar, nieuw nummer, challenge)
alter table public.events drop constraint if exists events_kind_check;
alter table public.events add constraint events_kind_check check (kind in ('session','pr','team_record','winner','song','challenge'));

-- 4 startcredits voor iedereen, ook voor nieuwe accounts
insert into public.credits(athlete_id, delta, reason, ref) select id, 4, 'start', 'start' from public.athletes on conflict do nothing;
create or replace function public._starter_credits() returns trigger language plpgsql security definer set search_path to 'public' as $$
begin insert into public.credits(athlete_id, delta, reason, ref) values (new.id, 4, 'start', 'start') on conflict do nothing; return new; end $$;
create trigger starter_credits after insert on public.athletes for each row execute function public._starter_credits();
revoke all on function public._starter_credits() from public, anon, authenticated;

create or replace function public.team_state() returns jsonb language sql security definer set search_path to 'public' as $$
  select jsonb_build_object(
    'balances', coalesce((select jsonb_object_agg(athlete_id, s) from (select athlete_id, sum(delta) s from public.credits group by athlete_id) b), '{}'::jsonb),
    'playlist', coalesce((select jsonb_agg(jsonb_build_object('id',id,'by',athlete_id,'provider',provider,'track',track_id,'url',url,'title',title,'artist',artist,'thumb',thumb,'at',created_at) order by created_at desc) from public.playlist), '[]'::jsonb),
    'weeks', coalesce((select jsonb_agg(jsonb_build_object('week',week,'winner',winner,'score',score,'cw',classics_winner,'classics',classics,'detail',detail) order by week desc) from (select * from public.weekly_results order by week desc limit 8) w), '[]'::jsonb),
    'ledger', coalesce((select jsonb_agg(jsonb_build_object('who',athlete_id,'d',delta,'r',reason,'ref',ref,'at',created_at) order by created_at desc) from (select * from public.credits order by created_at desc limit 40) c), '[]'::jsonb));
$$;
revoke all on function public.team_state() from public;
grant execute on function public.team_state() to anon, authenticated;

insert into public.app_secrets(k,v) values ('fn_weekly_url','https://jvpcezxkpvutatdulvzt.supabase.co/functions/v1/weekly') on conflict (k) do update set v=excluded.v;
select cron.schedule('weekly-winner','5 * * * 1', $c$
  select net.http_post(url := (select v from public.app_secrets where k='fn_weekly_url'),
    headers := jsonb_build_object('Content-Type','application/json','x-fn-key',(select v from public.app_secrets where k='fn_key')),
    body := '{"kind":"close"}'::jsonb)
$c$);

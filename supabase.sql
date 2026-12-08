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

-- Workout-app: één tabel, één rij per sporter.
create table if not exists public.athletes (
  id text primary key,
  name text not null check (char_length(name) between 1 and 24),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.athletes enable row level security;

-- Geen login: iedereen met de link mag lezen, toevoegen en bijwerken (niet verwijderen).
drop policy if exists "lezen" on public.athletes;
drop policy if exists "toevoegen" on public.athletes;
drop policy if exists "bijwerken" on public.athletes;
create policy "lezen" on public.athletes for select to anon using (true);
create policy "toevoegen" on public.athletes for insert to anon with check (true);
create policy "bijwerken" on public.athletes for update to anon using (true) with check (true);

grant select, insert, update on public.athletes to anon;

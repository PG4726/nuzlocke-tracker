-- Nuzlocke Tracker on Supabase: runs, Pokémon and custom games.
-- Row level security is what keeps accounts apart. The site's key is public by design,
-- so every rule that matters has to be in this file, not in the page.

create table public.runs (
  id             bigint generated always as identity primary key,
  user_id        uuid not null default auth.uid() references auth.users (id) on delete cascade,
  game           text not null check (length(game) between 1 and 200),
  status         text not null default 'active' check (status in ('active', 'won', 'lost')),
  badges         integer not null default 0 check (badges between 0 and 18),
  notes          text not null default '' check (length(notes) <= 100000),
  created_at     timestamptz not null default now(),
  skipped_routes jsonb check (jsonb_typeof(skipped_routes) = 'array' and length(skipped_routes::text) <= 100000),
  beaten         text check (length(beaten) <= 400),
  guide          jsonb check (jsonb_typeof(guide) = 'object' and length(guide::text) <= 2000),
  rules          jsonb check (jsonb_typeof(rules) = 'object' and length(rules::text) <= 2000)
);
create index runs_user_id_idx on public.runs (user_id);

create table public.pokemon (
  id              bigint generated always as identity primary key,
  run_id          bigint not null references public.runs (id) on delete cascade,
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  species         text not null check (length(species) between 1 and 200),
  nickname        text not null default '' check (length(nickname) <= 200),
  level           integer not null default 1 check (level between 1 and 100),
  location        text not null default '' check (length(location) <= 200),
  status          text not null default 'party' check (status in ('party', 'box', 'dead')),
  cause_of_death  text not null default '' check (length(cause_of_death) <= 1000),
  caught_at       timestamptz not null default now(),
  badges_at_death integer check (badges_at_death between 0 and 18)
);
create index pokemon_run_id_idx on public.pokemon (run_id);
create index pokemon_user_id_idx on public.pokemon (user_id);

create table public.custom_games (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name        text not null check (length(name) between 1 and 200),
  badge_count integer not null default 8 check (badge_count between 1 and 18),
  routes      jsonb not null default '[]' check (jsonb_typeof(routes) = 'array' and length(routes::text) <= 300000),
  primary key (user_id, name)
);

-- You only see, and only change, your own rows.
alter table public.runs         enable row level security;
alter table public.pokemon      enable row level security;
alter table public.custom_games enable row level security;

create policy "own runs" on public.runs for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- A Pokémon also has to belong to one of your own runs, or it could be slipped into someone else's.
create policy "own pokemon" on public.pokemon for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid())
              and exists (select 1 from public.runs r where r.id = run_id and r.user_id = (select auth.uid())));

create policy "own games" on public.custom_games for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Signed-out visitors get nothing at all.
revoke all on public.runs, public.pokemon, public.custom_games from anon, authenticated;
grant select, insert, update, delete on public.runs, public.pokemon, public.custom_games to authenticated;

-- Sign-up is open and the free plan is small, so one account cannot fill the database.
create schema if not exists private;
revoke all on schema private from public;

create function private.check_quota() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  most  integer := tg_argv[0]::integer;
  worst bigint;
begin
  execute format(
    'select max(n) from (select count(*) as n from public.%I where user_id in (select distinct user_id from added) group by user_id) t',
    tg_table_name) into worst;
  if worst > most then
    raise exception 'Your account is full: % is the most it can hold', most using errcode = 'check_violation';
  end if;
  return null;
end $$;
revoke all on function private.check_quota() from public, anon, authenticated;

create trigger runs_quota after insert on public.runs
  referencing new table as added for each statement execute function private.check_quota('300');
create trigger pokemon_quota after insert on public.pokemon
  referencing new table as added for each statement execute function private.check_quota('10000');
create trigger games_quota after insert on public.custom_games
  referencing new table as added for each statement execute function private.check_quota('50');

-- The site owner can read the game data in everyone's runs, for statistics.
-- Notes, nicknames, emails and account ids are left out here, in the database, not just on the page.
-- Only accounts that have seen the notice about this (terms_seen) are included.

create table public.terms_seen (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  seen_at timestamptz not null default now()
);
alter table public.terms_seen enable row level security;
create policy "see own" on public.terms_seen for select to authenticated using (user_id = (select auth.uid()));
create policy "add own" on public.terms_seen for insert to authenticated with check (user_id = (select auth.uid()));
revoke all on public.terms_seen from anon, authenticated;
grant select, insert (user_id) on public.terms_seen to authenticated;

-- Who the owner is. Filled by hand in the SQL editor; nobody can reach it through the website.
create table private.owners (user_id uuid primary key references auth.users (id) on delete cascade);
alter table private.owners enable row level security;
revoke all on private.owners from public, anon, authenticated;

create function public.is_owner() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from private.owners where user_id = (select auth.uid()));
$$;

create function public.owner_report() returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.is_owner() then
    raise exception 'Only the site owner can open this' using errcode = 'insufficient_privilege';
  end if;
  return (
    with players as (
      select u.id, row_number() over (order by u.created_at, u.id) as number, t.user_id is not null as included
      from auth.users u left join public.terms_seen t on t.user_id = u.id
    )
    select jsonb_build_object(
      'accounts', (select count(*) from players),
      'included', (select count(*) from players where included),
      'runs', coalesce((
        select jsonb_agg(jsonb_build_object(
          'id', r.id, 'player', p.number, 'game', r.game, 'status', r.status, 'badges', r.badges,
          'started', r.created_at, 'beaten', r.beaten, 'guide', r.guide, 'rules', r.rules,
          'pokemon', coalesce((
            select jsonb_agg(jsonb_build_object(
              'species', m.species, 'level', m.level, 'location', m.location, 'status', m.status,
              'cause_of_death', m.cause_of_death, 'badges_at_death', m.badges_at_death, 'caught_at', m.caught_at) order by m.id)
            from public.pokemon m where m.run_id = r.id), '[]'::jsonb)
        ) order by r.created_at desc)
        from public.runs r join players p on p.id = r.user_id where p.included), '[]'::jsonb))
  );
end $$;
revoke all on function public.is_owner(), public.owner_report() from public, anon;
grant execute on function public.is_owner(), public.owner_report() to authenticated;

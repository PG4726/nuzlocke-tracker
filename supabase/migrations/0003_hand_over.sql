-- The owner can pass the owner page to another account, by email. There is only ever one owner.
-- The account must exist and have a confirmed email, so a typo cannot hand it to nobody.
create function public.hand_over(new_email text) returns text
language plpgsql volatile security definer set search_path = '' as $$
declare
  me     uuid := (select auth.uid());
  target auth.users;
begin
  if not public.is_owner() then
    raise exception 'Only the site owner can do this' using errcode = 'insufficient_privilege';
  end if;
  select * into target from auth.users
    where lower(email) = lower(trim(new_email)) and email_confirmed_at is not null and deleted_at is null and not is_sso_user;
  if target.id is null then
    raise exception 'No account uses that email yet. Sign in to Lockebook with it once, then try again.' using errcode = 'no_data_found';
  end if;
  if target.id = me then
    raise exception 'That is already the owner account.' using errcode = 'unique_violation';
  end if;
  insert into private.owners (user_id) values (target.id) on conflict do nothing;
  delete from private.owners where user_id <> target.id;
  return target.email;
end $$;
revoke all on function public.hand_over(text) from public, anon;
grant execute on function public.hand_over(text) to authenticated;

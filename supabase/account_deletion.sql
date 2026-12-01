-- Lets a member permanently delete their own account from inside the app
-- (Apple requires this for any app with sign-up). Everything tied to the
-- account is removed with it. Safe to run again.

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public;
grant execute on function public.delete_my_account() to authenticated;

select 'Account deletion is ready' as status;

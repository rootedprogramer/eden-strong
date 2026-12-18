-- One account, three apps.
-- Each app now sends which edition it is (women, men or together) with every
-- request. my_edition() uses that, and falls back to the edition saved on the
-- profile (for older app versions). This fixes posting in Community, and makes
-- programs, devotions, meal plans and prayer requests follow the app you're in.
-- Safe to run more than once.
create or replace function public.my_edition()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select e from (select nullif(current_setting('request.headers', true)::json ->> 'x-edition', '') as e) h
      where e in ('women', 'men', 'together')),
    (select edition from user_profiles where id = auth.uid())
  )
$$;

grant execute on function public.my_edition() to authenticated, anon;

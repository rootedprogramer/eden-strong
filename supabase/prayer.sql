-- Prayer: a private prayer list for each member, plus shared prayer requests
-- that others in the same brand can pray for.
-- Shared requests are read through prayer_feed(), which never returns who posted
-- an anonymous request. Safe to run again.

-- 1. My prayer list (private)
create table if not exists prayer_list (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  text text not null,
  answered_at timestamptz,
  created_at timestamptz default now()
);
alter table prayer_list enable row level security;
drop policy if exists "Own prayer list" on prayer_list;
create policy "Own prayer list" on prayer_list for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create index if not exists prayer_list_user on prayer_list (user_id, created_at desc);

-- 2. Shared prayer requests (one feed per brand)
create table if not exists prayer_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  edition text not null,
  author_name text,
  anonymous boolean not null default false,
  text text not null check (char_length(text) <= 1000),
  answered_at timestamptz,
  created_at timestamptz default now()
);
alter table prayer_requests enable row level security;
-- Members read and change only their own rows directly; everyone else's come through prayer_feed()
drop policy if exists "Own prayer requests" on prayer_requests;
create policy "Own prayer requests" on prayer_requests for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "Post prayer requests" on prayer_requests;
create policy "Post prayer requests" on prayer_requests for insert with check (user_id = auth.uid() and edition = public.my_edition());
drop policy if exists "Update own prayer requests" on prayer_requests;
create policy "Update own prayer requests" on prayer_requests for update using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "Delete own prayer requests" on prayer_requests;
create policy "Delete own prayer requests" on prayer_requests for delete using (user_id = auth.uid() or public.is_admin());
create index if not exists prayer_requests_feed on prayer_requests (edition, created_at desc);

-- 3. "I prayed" taps
create table if not exists prayer_prayed (
  request_id uuid not null references prayer_requests on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  created_at timestamptz default now(),
  primary key (request_id, user_id)
);
alter table prayer_prayed enable row level security;
drop policy if exists "Own prayed taps" on prayer_prayed;
create policy "Own prayed taps" on prayer_prayed for select using (user_id = auth.uid());

-- Tap "I prayed" (or tap again to undo). Only for requests in your own brand.
create or replace function public.toggle_prayed(req uuid)
returns boolean
language plpgsql security definer set search_path = public
as $$
declare
  me uuid := auth.uid();
begin
  if me is null or not exists (select 1 from prayer_requests where id = req and edition = public.my_edition()) then
    raise exception 'Not allowed';
  end if;
  if exists (select 1 from prayer_prayed where request_id = req and user_id = me) then
    delete from prayer_prayed where request_id = req and user_id = me;
    return false;
  end if;
  insert into prayer_prayed (request_id, user_id) values (req, me);
  return true;
end;
$$;
revoke all on function public.toggle_prayed(uuid) from public;
grant execute on function public.toggle_prayed(uuid) to authenticated;

-- 4. The feed: requests in my brand, newest first, with prayer counts.
-- Anonymous requests never include a name, and no one's user id is returned.
create or replace function public.prayer_feed(max_rows int default 100)
returns table (
  id uuid, author_name text, anonymous boolean, text text, answered_at timestamptz,
  created_at timestamptz, prayed_count bigint, i_prayed boolean, is_mine boolean
)
language sql stable security definer set search_path = public
as $$
  select r.id,
         case when r.anonymous then null else r.author_name end,
         r.anonymous, r.text, r.answered_at, r.created_at,
         (select count(*) from prayer_prayed p where p.request_id = r.id),
         exists (select 1 from prayer_prayed p where p.request_id = r.id and p.user_id = auth.uid()),
         r.user_id = auth.uid()
  from prayer_requests r
  where r.edition = public.my_edition()
  order by r.created_at desc
  limit least(coalesce(max_rows, 100), 300)
$$;
revoke all on function public.prayer_feed(int) from public;
grant execute on function public.prayer_feed(int) to authenticated;

select 'Prayer is ready' as status;

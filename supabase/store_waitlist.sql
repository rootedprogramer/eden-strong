-- Members who tapped "Tell me when it opens" on the Shop page.
-- Run once in the Supabase SQL editor. Safe to run again.
create table if not exists public.store_waitlist (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text,
  edition text,
  created_at timestamptz not null default now()
);

alter table public.store_waitlist enable row level security;

drop policy if exists "store_waitlist: own row read" on public.store_waitlist;
create policy "store_waitlist: own row read" on public.store_waitlist
  for select using (auth.uid() = user_id);

drop policy if exists "store_waitlist: own row insert" on public.store_waitlist;
create policy "store_waitlist: own row insert" on public.store_waitlist
  for insert with check (auth.uid() = user_id);

drop policy if exists "store_waitlist: own row update" on public.store_waitlist;
create policy "store_waitlist: own row update" on public.store_waitlist
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- To see the list: select email, edition, created_at from public.store_waitlist order by created_at;

-- Founding membership: Stripe subscriptions, founding-spot counter, waitlist.
-- Run once in the Supabase SQL editor (after schema.sql, migration_editions.sql
-- and admin_and_meal_plans.sql). Safe to run again.

-- 1. One row per member's subscription. Only the Stripe webhook writes here
--    (it uses the service role key, which skips RLS).
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text,
  stripe_subscription_id text unique,
  plan text check (plan in ('founding', 'standard')),
  status text,                      -- Stripe status: active, trialing, past_due, canceled, ...
  current_period_end timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.subscriptions enable row level security;
drop policy if exists "Members read own subscription" on public.subscriptions;
create policy "Members read own subscription" on public.subscriptions
  for select using (user_id = auth.uid() or public.is_admin());

-- 2. Free access for you, John, testers and anyone you choose:
--    update user_profiles set comp_access = true where id = '<user id>';
alter table public.user_profiles add column if not exists comp_access boolean default false;

-- 3. The founding offer: the first 200 paying members keep $10/month for life.
--    Change the 200 here if you ever want a different number.
create or replace function public.founding_limit() returns int
language sql immutable as $$ select 200 $$;

-- Founding spots in use right now. A founding member who cancels frees a spot.
create or replace function public.founding_spots_taken() returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from subscriptions
  where plan = 'founding' and status in ('active', 'trialing', 'past_due');
$$;

create or replace function public.founding_status() returns json
language sql stable security definer set search_path = public as $$
  select json_build_object(
    'limit', founding_limit(),
    'taken', founding_spots_taken(),
    'left', greatest(founding_limit() - founding_spots_taken(), 0)
  );
$$;
grant execute on function public.founding_status() to anon, authenticated;
grant execute on function public.founding_spots_taken() to anon, authenticated;

-- Can the signed-in person use the app? Paid, comped, or an admin.
create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select
    exists (select 1 from subscriptions where user_id = auth.uid() and status in ('active', 'trialing', 'past_due'))
    or exists (select 1 from user_profiles where id = auth.uid() and comp_access)
    or public.is_admin();
$$;
grant execute on function public.is_member() to authenticated;

-- 4. Waitlist (before launch). Anyone can join; only admins can read it.
create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  name text,
  email text not null,
  phone text,
  edition text default 'women',
  source text,                      -- e.g. ig, fb, magazine, church (from ?src= in the link)
  created_at timestamptz default now()
);
create unique index if not exists waitlist_email_unique on public.waitlist (lower(email));
alter table public.waitlist enable row level security;
drop policy if exists "Anyone can join the waitlist" on public.waitlist;
create policy "Anyone can join the waitlist" on public.waitlist
  for insert to anon, authenticated with check (true);
drop policy if exists "Admins read the waitlist" on public.waitlist;
create policy "Admins read the waitlist" on public.waitlist
  for select using (public.is_admin());

# Eden Strong

Faith-rooted fitness web app. React + Vite + Supabase, deployed on Netlify.

## What's built

- **Landing page** (`/`) — brand intro + founding member CTA
- **Sign up / Sign in** (`/signup`, `/signin`) — Supabase email/password auth
- **Onboarding** (`/onboarding`) — 8-screen flow: 3 verse slides → brand → name capture → path select (postpartum / motherhood / healing & rebuilding / building strength) → path follow-up → personalized welcome
- **Dashboard** (`/dashboard`) — icon-only bottom nav with 5 tabs: **Home, Nutrition, Community, Progress, Habits**
  - **Home** — week strip, "Start here" prompt into today's devotion, "Jump back in" active-program card, nutrition summary, habits snippet. Devotion and the workout program aren't separate nav tabs — they're one tap from Home, same pattern as a typical fitness app's dashboard.
    - `/dashboard/devotion` — daily scripture + reflection + journal prompt, marked complete to advance to the next day
    - `/dashboard/program` — browse & enroll in multi-week structured programs
    - `/dashboard/log` — log how a workout went, auto-advances the user's program day
    - `/dashboard/profile` — name, path, founding member status, sign out
  - **Nutrition** — daily calorie/macro goals, meal logging, remaining-calories ring; Recipe Book (`/dashboard/nutrition/recipes`) for one-tap meal logging from published recipes
  - **Community** — post feed with likes and a comment count; anyone can read, users manage their own posts/likes
  - **Progress** — Progress / PRs / Photos sub-tabs. Progress uses a generic "My Charts" metric tracker (weight, measurements, anything user-defined). PRs reads from a `personal_records` table (not yet auto-populated from workout logs — see Next Steps). Photos is a placeholder pending Supabase Storage setup
  - **Habits** — add/track daily habits with a streak count per habit, toggle today's completion

All brand tokens (colors, fonts, copy, the 4 onboarding paths) live in `src/brand/tokens.js` — this is the single source of truth if anything needs to change.

## Founding membership (Founding 200)

The first 200 members pay **$10/month for life**; after that, **$25/month**. Payments run through Stripe Checkout; the app never touches card details.

**Launch stages** (Netlify env var `VITE_LAUNCH` on each site, then redeploy):

| `VITE_LAUNCH` | What people see |
|---|---|
| `waitlist` | Welcome page shows the founding offer and **Join the waitlist** (`/waitlist`). No payments. |
| `live` | **Become a founding member** → create account → `/join` (Stripe Checkout) → `/welcome` → onboarding. The app is members only. |
| blank | As before: open sign-up, no payment (local testing). |

**One-time setup**

1. Supabase SQL editor: run `supabase/founding_membership.sql` (subscriptions, waitlist, founding counter, `comp_access`).
2. Stripe → Products: create **Eden Strong Membership** with two monthly prices, $10 (founding) and $25 (standard). Copy each `price_…` id.
3. Stripe → Settings → Billing → Customer portal: turn it on (members cancel or update their card there).
4. Stripe → Developers → Webhooks: add `https://<site>/.netlify/functions/stripe-webhook` with `checkout.session.completed` and `customer.subscription.created / updated / deleted`. Copy the signing secret.
5. Netlify → environment variables: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_FOUNDING`, `STRIPE_PRICE_STANDARD`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_LAUNCH`, and optionally `VITE_META_PIXEL_ID`.
6. Give yourself, John and testers free access: `update user_profiles set comp_access = true where id = '<user id>';` (admins always have access).

**How the counter works:** `founding_status()` counts founding subscriptions that are active, trialing or past due. A founding member who cancels frees a spot; to make the first 200 sign-ups final instead, count every founding row ever created. The 200 lives in `founding_limit()`.

**Tracking sources:** add `?src=` to any link (`?src=magazine`, `?src=church`, `?src=ig`). It's saved with waitlist sign-ups and on each Stripe checkout.

**Files:** `netlify/functions/checkout.mjs`, `stripe-webhook.mjs`, `billing-portal.mjs`, `netlify/lib/stripe.mjs`; `src/lib/membership.js`, `src/lib/pixel.js`, `src/components/OfferCard.jsx`; screens `Join`, `Welcome`, `Waitlist`, `Terms`.

## Three websites from one codebase

Eden Strong, Fidoryn, and Everlasting Love are three separate websites built from this one repo. Each Netlify site sets `VITE_BRAND`:

| Site | VITE_BRAND |
|---|---|
| Eden Strong (women) | `eden-strong` |
| Fidoryn (men) | `fidoryn` |
| Everlasting Love (couples) | `everlasting-love` |

All three share one Supabase project, so accounts, programs, recipes, and admin tools are managed in one place. A site with no `VITE_BRAND` shows the brand-family page where people choose.

Each site also needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, and optionally `VITE_URL_EDEN_STRONG`, `VITE_URL_FIDORYN`, `VITE_URL_EVERLASTING_LOVE` (each site's address, so members who sign in at the wrong site get a link to theirs) and `USDA_API_KEY` (food search).

In Supabase, add every site's address under **Authentication → URL Configuration → Redirect URLs**.

## Three editions: Women, Men, Together

Eden Strong is three separate experiences under one app. Members pick **Eden Strong Women**, **Eden Strong Men**, or **Eden Strong Together** on the landing page, and from then on they only see that edition's name, colors, goals, and community feed.

- Edition names, descriptions, and the goals inside each edition live in `src/brand/tokens.js` (`EDITIONS`, `GOALS`, `FOLLOW_UPS`). The Men and Together goals are drafts; edit them freely.
- Edition colors live in `src/theme/theme.js`.
- **Run `supabase/migration_editions.sql` once** in the SQL editor (after `schema.sql`). It adds `user_profiles.edition`, sets existing members to `women`, separates the community feeds, and adds couple linking.
- Programs and devotions with `edition` left empty show in all three editions. To make one belong to a single edition: `update workout_programs set edition = 'men' where title = '...';`
- Together: each spouse signs up with their own login. One taps "Create an invite code" on their Profile page, the other enters it.

## Setup

```bash
npm install
cp .env.example .env
```

Fill in `.env` with your Supabase project's URL and anon key (Supabase dashboard → Project Settings → API).

Then, in order, run these in your Supabase project's SQL editor:

1. **`supabase/schema.sql`** — creates all tables:
   - `user_profiles` — onboarding selections, RLS-scoped to each user
   - `workout_programs`, `program_days`, `program_exercises` — the structured program catalog (publicly readable; `superset_group` marks exercises meant to be paired)
   - `program_enrollments` — tracks which program + day each user is on
   - `workout_logs` — free-text log entries
   - `daily_devotions` — scripture + reflection + journal prompt, publicly readable
   - `devotion_progress` — tracks which devotion day each user is on
2. **`supabase/seed_programs.sql`** — populates two named challenge tracks at 3/4/5-day splits each: **Vessel & Valor** (Challenge Track — superset-heavy, advanced) and **Rooted & Rising** (Foundation Track — steadier, non-superset). Vessel & Valor also gets a 6-day option, which wasn't in the original two programs — flagged in the file as our own addition
3. **`supabase/seed_devotions.sql`** — populates the first 7 days of devotional content (KJV scripture + original reflections + journal prompts)

`recipes`, `habits`, `community_posts`, and `personal_records` all start empty — there's no seed file for these since the content is yours to add (your own recipes, the habits you want available, etc.).

**Rotation logic not yet modeled:** the original split design called for rotating Chest/Tri and Shoulders into the 3-day and 4-day splits periodically, and swapping Shoulders in for the 5-day split's Chest/Tri day every other week. The seed data uses the base rotation only — that periodic-swap logic would need either a small scheduling table or manual adjustment for now.

**Devotion content beyond day 7:** only a starting week is seeded. Add more rows to `daily_devotions` as you write them, or let me know when you're ready to build out further weeks — happy to help draft more scripture + reflection pairings.

## Run locally

```bash
npm run dev
```

## Deploy to Netlify

1. Push this repo to GitHub
2. In Netlify: New site from Git → select the repo
3. Build command: `npm run build`, publish directory: `dist`
4. Add the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as environment variables in Netlify's site settings (Site configuration → Environment variables)
5. Deploy, then point your domain (e.g. `edenstrong.app`) at the Netlify site under Domain management

## Next steps once this is live

- [ ] Stripe integration for the $10/mo founding member checkout (currently just a label on the profile screen — no payment flow wired up yet)
- [ ] Path-specific dashboard variations (currently all 4 paths share the same dashboard/program catalog, filtered manually)
- [ ] Swap in real photography/imagery if you want anything beyond the current text+icon look
- [ ] Add your own recipes to `recipes`, habits to `habits` (or let users add their own — currently per-user via the Habits screen)
- [ ] PRs aren't auto-detected yet — logging a heavier weight in `LogWorkout` doesn't yet write to `personal_records`. Worth wiring up so PRs populate automatically like the reference app's "New Weight PR!" banner
- [ ] Progress photos need Supabase Storage (a bucket + upload flow) — not set up yet
- [ ] Community feed has no moderation tools (report/delete-by-admin) — fine for a small trusted group, worth adding before it scales
- [ ] Comment posting UI isn't built yet — `post_comments` table exists and comment counts show, but there's no way to actually write a comment yet

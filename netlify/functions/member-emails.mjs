// Runs once a day (Netlify scheduled function) and sends the reminder emails:
// first workout (day 3), first week (day 7) and "we miss you" (14 days away).
// Does nothing until the email settings in netlify/lib/email.mjs are filled in.
import { admin, json } from '../lib/stripe.mjs';
import { emailDue, emailReady, sendOnce } from '../lib/email.mjs';

export default async () => {
  if (!emailReady() || !process.env.EMAIL_ADDRESS) return json(200, { skipped: 'Email is not set up' });
  const db = admin();
  const { data: subs, error } = await db.from('subscriptions').select('user_id, created_at').in('status', ['active', 'trialing']);
  if (error) { console.error(error); return json(500, { error: 'Could not load members' }); }

  let sent = 0;
  for (const sub of subs || []) {
    try {
      const uid = sub.user_id;
      const { data: profile } = await db.from('user_profiles').select('name, edition, email_reminders').eq('id', uid).maybeSingle();
      if (!profile || profile.edition !== 'women' || profile.email_reminders === false) continue;

      const latest = (table, col) => db.from(table).select(col).eq('user_id', uid).not(col, 'is', null).order(col, { ascending: false }).limit(1).maybeSingle();
      const [workout, devotion, meal] = await Promise.all([latest('workout_completions', 'completed_on'), latest('devotion_progress', 'last_completed_at'), latest('meal_logs', 'log_date')]);
      // If activity can't be read, don't guess that she's been away
      if (workout.error || devotion.error || meal.error) { console.error('activity', uid); continue; }
      const dates = [workout.data?.completed_on, devotion.data?.last_completed_at, meal.data?.log_date].filter(Boolean).map((d) => new Date(d).getTime());

      const due = emailDue({ joinedAt: sub.created_at, lastActive: dates.length ? Math.max(...dates) : null, hasWorkout: !!workout.data });
      if (!due) continue;
      const { data: u } = await db.auth.admin.getUserById(uid);
      if (await sendOnce({ userId: uid, email: u?.user?.email, name: profile.name, ...due })) sent += 1;
    } catch (e) {
      console.error('member', e);
    }
  }
  return json(200, { sent });
};

export const config = { schedule: '0 15 * * *' }; // 9 or 10 in the morning, Central time

// POST /.netlify/functions/cancel-membership  (signed in)
// Ends the member's Stripe subscription right away. The app calls this before
// deleting an account, so nobody is charged for an account that's gone.
import { admin, currentUser, json, stripe } from '../lib/stripe.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'POST only' });
  const user = await currentUser(req);
  if (!user) return json(401, { error: 'Please sign in first.' });
  const { data: sub, error } = await admin().from('subscriptions').select('stripe_subscription_id, status').eq('user_id', user.id).maybeSingle();
  if (error) return json(500, { error: 'Could not check your membership.' });
  if (!sub?.stripe_subscription_id || ['canceled', 'incomplete_expired'].includes(sub.status)) return json(200, { canceled: true });
  try {
    const current = await stripe(`subscriptions/${sub.stripe_subscription_id}`, null, 'GET');
    if (current.status !== 'canceled') await stripe(`subscriptions/${sub.stripe_subscription_id}`, {}, 'DELETE');
    return json(200, { canceled: true });
  } catch (e) {
    console.error('cancel', e);
    return json(500, { error: 'Could not cancel your membership.' });
  }
};

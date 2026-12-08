// POST /.netlify/functions/billing-portal  (signed in)
// Opens Stripe's customer portal so members can update their card or cancel.
// Turn the portal on once in Stripe → Settings → Billing → Customer portal.
import { admin, currentUser, json, siteOrigin, stripe } from '../lib/stripe.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'POST only' });
  const user = await currentUser(req);
  if (!user) return json(401, { error: 'Please sign in first.' });
  const { data: sub } = await admin().from('subscriptions').select('stripe_customer_id').eq('user_id', user.id).maybeSingle();
  if (!sub?.stripe_customer_id) return json(404, { error: 'No subscription found.' });
  try {
    const portal = await stripe('billing_portal/sessions', {
      customer: sub.stripe_customer_id,
      return_url: `${siteOrigin(req)}/dashboard/profile`,
    });
    return json(200, { url: portal.url });
  } catch (e) {
    console.error('portal', e);
    return json(500, { error: 'Could not open billing. Please try again.' });
  }
};

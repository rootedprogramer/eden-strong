// POST /.netlify/functions/checkout  (signed in)
// Starts Stripe Checkout at the founding price while spots are left, then the
// standard price. Returns { url } to send the member to.
import { admin, currentUser, json, siteOrigin, stripe } from '../lib/stripe.mjs';

export default async (req) => {
  if (req.method !== 'POST') return json(405, { error: 'POST only' });
  const user = await currentUser(req);
  if (!user) return json(401, { error: 'Please sign in first.' });

  const db = admin();
  const { data: existing } = await db.from('subscriptions').select('*').eq('user_id', user.id).maybeSingle();
  if (existing && ['active', 'trialing', 'past_due'].includes(existing.status)) {
    return json(200, { url: `${siteOrigin(req)}/onboarding`, already: true });
  }

  const { data: status } = await db.rpc('founding_status');
  const founding = (status?.left ?? 0) > 0;
  const price = founding ? process.env.STRIPE_PRICE_FOUNDING : process.env.STRIPE_PRICE_STANDARD;
  if (!price || !process.env.STRIPE_SECRET_KEY) return json(500, { error: 'Payments are not set up yet.' });

  const origin = siteOrigin(req);
  const body = await req.json().catch(() => ({}));
  try {
    const session = await stripe('checkout/sessions', {
      mode: 'subscription',
      line_items: { 0: { price, quantity: 1 } },
      success_url: `${origin}/welcome?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/join`,
      client_reference_id: user.id,
      ...(existing?.stripe_customer_id ? { customer: existing.stripe_customer_id } : { customer_email: user.email }),
      allow_promotion_codes: 'true',
      metadata: { user_id: user.id, plan: founding ? 'founding' : 'standard', src: body.src || '' },
      subscription_data: { metadata: { user_id: user.id, plan: founding ? 'founding' : 'standard' } },
    });
    return json(200, { url: session.url, plan: founding ? 'founding' : 'standard' });
  } catch (e) {
    console.error('checkout', e);
    return json(500, { error: 'Could not start checkout. Please try again.' });
  }
};

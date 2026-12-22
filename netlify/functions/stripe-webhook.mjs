// Stripe sends subscription changes here. In Stripe → Developers → Webhooks,
// add https://<your site>/.netlify/functions/stripe-webhook with these events:
//   checkout.session.completed
//   customer.subscription.created
//   customer.subscription.updated
//   customer.subscription.deleted
// and copy its signing secret into STRIPE_WEBHOOK_SECRET.
import { admin, json, stripe, verifyStripeSignature } from '../lib/stripe.mjs';
import { sendOnce } from '../lib/email.mjs';

async function saveSubscription(sub, fallbackUserId) {
  const userId = sub.metadata?.user_id || fallbackUserId;
  if (!userId) return console.warn('subscription without user_id', sub.id);
  const price = sub.items?.data?.[0]?.price?.id;
  const plan = sub.metadata?.plan || (price === process.env.STRIPE_PRICE_FOUNDING ? 'founding' : 'standard');
  const periodEnd = sub.current_period_end || sub.items?.data?.[0]?.current_period_end;
  const { error } = await admin().from('subscriptions').upsert({
    user_id: userId,
    stripe_customer_id: typeof sub.customer === 'string' ? sub.customer : sub.customer?.id,
    stripe_subscription_id: sub.id,
    plan,
    status: sub.status,
    current_period_end: periodEnd ? new Date(periodEnd * 1000).toISOString() : null,
    updated_at: new Date().toISOString(),
  });
  // 23503: the account was deleted, so there's nothing left to update
  if (error && error.code !== '23503') throw error;
}

export default async (req) => {
  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET)) {
    return json(400, { error: 'Bad signature' });
  }
  const event = JSON.parse(raw);
  const obj = event.data?.object || {};
  try {
    if (event.type === 'checkout.session.completed' && obj.mode === 'subscription' && obj.subscription) {
      const sub = await stripe(`subscriptions/${obj.subscription}`, null, 'GET');
      const userId = obj.client_reference_id || obj.metadata?.user_id;
      await saveSubscription(sub, userId);
      // A failed email must never make Stripe think the payment wasn't saved
      try {
        await sendOnce({ userId, email: obj.customer_details?.email, kind: 'welcome' });
      } catch (e) {
        console.error('welcome email', e);
      }
    } else if (event.type.startsWith('customer.subscription.')) {
      await saveSubscription(obj);
    }
  } catch (e) {
    console.error('webhook', event.type, e);
    return json(500, { error: 'Could not save' }); // Stripe retries
  }
  return json(200, { received: true });
};

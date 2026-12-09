// Shared helpers for the Stripe functions in netlify/functions.
//
// Netlify environment variables (Site configuration → Environment variables):
//   STRIPE_SECRET_KEY          sk_live_… (or sk_test_… while testing)
//   STRIPE_WEBHOOK_SECRET      whsec_… from the webhook you add in Stripe
//   STRIPE_PRICE_FOUNDING      price_… for $10/month
//   STRIPE_PRICE_STANDARD      price_… for $25/month
//   SUPABASE_SERVICE_ROLE_KEY  Supabase → Project Settings → API → service_role
//   (VITE_SUPABASE_URL is already set for the app and is reused here)
import { createClient } from '@supabase/supabase-js';
import { createHmac, timingSafeEqual } from 'node:crypto';

export const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export function admin() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  return createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
}

// The signed-in member, from the "Authorization: Bearer <access token>" header
export async function currentUser(req) {
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const { data } = await admin().auth.getUser(token);
  return data?.user || null;
}

// Stripe's API takes form-encoded bodies with nested keys like line_items[0][price]
function encode(obj, prefix = '', out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') encode(v, key, out);
    else out.append(key, String(v));
  }
  return out;
}

export async function stripe(path, params, method = 'POST') {
  const res = await fetch(`https://api.stripe.com/v1/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: method === 'GET' ? undefined : encode(params || {}),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `Stripe ${res.status}`);
  return data;
}

// Checks the Stripe-Signature header (https://docs.stripe.com/webhooks#verify-manually)
export function verifyStripeSignature(rawBody, header, secret, toleranceSec = 300) {
  const parts = Object.fromEntries(
    String(header || '').split(',').map((p) => p.split('=')).filter((p) => p.length === 2)
  );
  const t = Number(parts.t);
  const sigs = String(header || '').split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const expected = createHmac('sha256', secret).update(`${t}.${rawBody}`).digest('hex');
  return sigs.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export function siteOrigin(req) {
  return process.env.URL || new URL(req.url).origin;
}

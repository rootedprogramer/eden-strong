import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

// Launch stage, set per Netlify site with VITE_LAUNCH:
//   waitlist → the welcome page collects waitlist sign-ups; no payment yet
//   live     → new members pay (founding $10/month, then $25) before using the app
//   (unset)  → as before: open sign-up, no payment (local testing)
export const LAUNCH = String(import.meta.env.VITE_LAUNCH || '').toLowerCase().trim();
export const PAYWALL_ON = LAUNCH === 'live';
export const WAITLIST_ON = LAUNCH === 'waitlist';

export const PRICES = { founding: 10, standard: 25 };

// { limit, taken, left } — null while loading or if the database isn't set up yet
export function useFoundingStatus() {
  const [status, setStatus] = useState(null);
  useEffect(() => {
    supabase.rpc('founding_status').then(({ data, error }) => {
      if (!error && data) setStatus(data);
    });
  }, []);
  return status;
}

// true / false once known, null while checking
export function useIsMember() {
  const [member, setMember] = useState(null);
  useEffect(() => {
    if (!PAYWALL_ON) return setMember(true);
    supabase.rpc('is_member').then(({ data, error }) => setMember(error ? false : !!data));
  }, []);
  return member;
}

export function useSubscription() {
  const [sub, setSub] = useState(undefined);
  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u?.user) return setSub(null);
      const { data } = await supabase.from('subscriptions').select('*').eq('user_id', u.user.id).maybeSingle();
      setSub(data || null);
    })();
  }, []);
  return sub;
}

async function callFunction(name, body = {}) {
  const { data } = await supabase.auth.getSession();
  const res = await fetch(`/.netlify/functions/${name}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data?.session?.access_token || ''}` },
    body: JSON.stringify(body),
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !out.url) throw new Error(out.error || 'Something went wrong. Please try again.');
  return out;
}

export const startCheckout = () => callFunction('checkout', { src: rememberSource() });
export const openBillingPortal = () => callFunction('billing-portal');

// Ends the paid membership now. Used just before an account is deleted; throws
// if it can't be confirmed, so the account isn't deleted while still being billed.
export async function cancelMembershipNow() {
  const { data: u } = await supabase.auth.getUser();
  const { data: sub, error } = await supabase.from('subscriptions').select('stripe_subscription_id, status').eq('user_id', u?.user?.id).maybeSingle();
  if (error && PAYWALL_ON) throw new Error('Could not check your membership.');
  if (!sub?.stripe_subscription_id || sub.status === 'canceled') return;
  const { data } = await supabase.auth.getSession();
  const res = await fetch('/.netlify/functions/cancel-membership', {
    method: 'POST',
    headers: { Authorization: `Bearer ${data?.session?.access_token || ''}` },
  });
  const out = await res.json().catch(() => ({}));
  if (!res.ok || !out.canceled) throw new Error('Could not cancel your membership.');
}

// Where people came from (?src=ig, ?src=magazine…), remembered for the visit
export function rememberSource() {
  try {
    const src = new URLSearchParams(window.location.search).get('src');
    if (src) sessionStorage.setItem('es_src', src.slice(0, 40));
    return sessionStorage.getItem('es_src') || '';
  } catch {
    return '';
  }
}

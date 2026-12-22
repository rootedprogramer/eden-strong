// The "Stop these reminder emails" link. Opening it shows a button; pressing it
// (or the mail app's own Unsubscribe) turns reminders off. Asking first keeps
// email scanners that open every link from unsubscribing people.
import { admin } from '../lib/stripe.mjs';
import { unsubscribeOk } from '../lib/email.mjs';

const page = (status, title, body) => new Response(
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>${title}</title></head><body style="margin:0;background:#FBF5F2;color:#1F2A21;font:16px/1.6 Arial,sans-serif"><main style="max-width:420px;margin:0 auto;padding:72px 24px;text-align:center"><h1 style="font:600 30px Georgia,serif">${title}</h1>${body}</main></body></html>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8' } }
);

export default async (req) => {
  const q = new URL(req.url).searchParams;
  const uid = q.get('u') || '';
  if (!/^[0-9a-f-]{36}$/i.test(uid) || !unsubscribeOk(uid, q.get('t'))) return page(400, 'That link didn’t work', '<p>Please open it again from the email.</p>');
  if (req.method !== 'POST') return page(200, 'Stop reminder emails?', '<p>You’ll still get emails about your payments and account.</p><form method="post"><button style="padding:14px 24px;border:0;border-radius:999px;background:#0E2B1E;color:#fff;font:bold 16px Arial;cursor:pointer">Stop reminders</button></form>');
  const { error } = await admin().from('user_profiles').update({ email_reminders: false }).eq('id', uid);
  if (error) { console.error(error); return page(500, 'Something went wrong', '<p>Please try again in a minute.</p>'); }
  return page(200, 'Reminders are off', '<p>Your membership hasn’t changed.</p>');
};

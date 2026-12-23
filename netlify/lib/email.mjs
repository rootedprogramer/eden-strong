// Eden Strong's automatic emails, sent with Resend (https://resend.com).
// Nothing is sent until these Netlify environment variables are set:
//   RESEND_API_KEY   re_… from Resend
//   EMAIL_FROM       e.g. Lex at Eden Strong <lex@yourdomain.com> (domain verified in Resend)
//   EMAIL_ADDRESS    a business mailing address, required by law on reminder emails
//   EMAIL_REPLY_TO   optional: where replies go
import { createHmac, timingSafeEqual } from 'node:crypto';
import { admin } from './stripe.mjs';

const ALIASES = ['women', 'es', 'eden-strong', 'edenstrong'];
// All three sites share one database, and these emails are written for Eden Strong
export const isEdenStrong = () => ALIASES.includes(String(process.env.VITE_BRAND || '').toLowerCase().trim());
export const emailReady = () => isEdenStrong() && !!process.env.RESEND_API_KEY && !!process.env.EMAIL_FROM;

export const EMAILS = {
  welcome: {
    subject: 'You’re in! Start here',
    lines: [
      'Welcome to Eden Strong! I’m so glad you’re here.',
      'You don’t have to do everything today. Just do these two things: open today’s devotion, then look at your Day 1 workout and pick a time for it this week.',
    ],
    button: ['Open Eden Strong', '/dashboard'],
    after: 'If you’re pregnant, recently had a baby, or have an injury or health condition, please talk with your doctor before you begin.',
  },
  first_workout: {
    reminder: true,
    subject: 'Your first workout is waiting',
    lines: [
      'The first workout is usually the hardest one to start. It doesn’t have to be perfect, and you don’t need to finish every rep.',
      'Open it, do what you can, and count it as a win.',
    ],
    button: ['Open my workout', '/dashboard/workout'],
  },
  first_week: {
    reminder: true,
    subject: 'One week in. How’s it going?',
    lines: [
      'You’ve been part of Eden Strong for a week! Whether you did every workout or just opened one devotion, you can pick up right where you are.',
      'I have one question: what’s been the hardest part so far? Hit reply and tell me. Your answer helps me decide what to fix next.',
    ],
  },
  miss_you: {
    reminder: true,
    subject: 'Your spot is still here',
    lines: [
      'Life gets full, and it’s okay if you’ve been away for a bit. You haven’t ruined anything, and you don’t have to start over.',
      'Try one small thing today: a devotion, a prayer or a single workout.',
    ],
    button: ['Pick up where I left off', '/dashboard'],
  },
};

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const site = () => String(process.env.URL || '').replace(/\/$/, '');

const sign = (userId) => createHmac('sha256', process.env.SUPABASE_SERVICE_ROLE_KEY).update(`unsubscribe:${userId}`).digest('hex').slice(0, 32);
export const unsubscribeUrl = (userId) => `${site()}/.netlify/functions/unsubscribe?u=${userId}&t=${sign(userId)}`;
export function unsubscribeOk(userId, token) {
  const good = Buffer.from(sign(userId));
  const given = Buffer.from(String(token || ''));
  return good.length === given.length && timingSafeEqual(good, given);
}

export function buildEmail(kind, { name, userId }) {
  const mail = EMAILS[kind];
  const hello = `Hi ${name || 'there'},`;
  const url = mail.button && `${site()}${mail.button[1]}`;
  const footer = mail.reminder ? { address: process.env.EMAIL_ADDRESS, unsubscribe: unsubscribeUrl(userId) } : null;
  const p = (t) => `<p style="margin:0 0 16px">${esc(t)}</p>`;
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#FBF5F2"><div style="max-width:520px;margin:0 auto;padding:32px 24px;font:16px/1.6 Arial,sans-serif;color:#1F2A21">${p(hello)}${mail.lines.map(p).join('')}${
    mail.button ? `<p style="margin:24px 0"><a href="${esc(url)}" style="display:inline-block;padding:14px 24px;border-radius:999px;background:#0E2B1E;color:#ffffff;text-decoration:none;font-weight:bold">${esc(mail.button[0])}</a></p>` : ''
  }${mail.after ? p(mail.after) : ''}${p('Lex')}${
    footer ? `<p style="margin:28px 0 0;font-size:12px;color:#6F6A63">Eden Strong, ${esc(footer.address)}<br><a href="${esc(footer.unsubscribe)}" style="color:#6F6A63">Stop these reminder emails</a></p>` : ''
  }</div></body></html>`;
  const textBody = [hello, ...mail.lines, mail.button && `${mail.button[0]}: ${url}`, mail.after, 'Lex', footer && `Eden Strong, ${footer.address}\nStop these reminder emails: ${footer.unsubscribe}`].filter(Boolean).join('\n\n');
  return { subject: mail.subject, html, text: textBody, footer };
}

// Sends one email once. `key` is what makes it once: a second try with the same key is skipped.
export async function sendOnce({ userId, email, name, kind, key = kind }) {
  if (!emailReady() || !email) return false;
  if (EMAILS[kind].reminder && !process.env.EMAIL_ADDRESS) return false;
  const db = admin();
  const { error: taken } = await db.from('member_emails').insert({ user_id: userId, key });
  if (taken) {
    if (taken.code !== '23505') console.error('member_emails', taken.message);
    return false;
  }
  const mail = buildEmail(kind, { name, userId });
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to: [email],
        reply_to: process.env.EMAIL_REPLY_TO || undefined,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
        headers: mail.footer ? { 'List-Unsubscribe': `<${mail.footer.unsubscribe}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' } : undefined,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return true;
  } catch (e) {
    console.error('email', kind, e.message);
    await db.from('member_emails').delete().eq('user_id', userId).eq('key', key); // try again next time
    return false;
  }
}

const DAY = 86400000;
const daysSince = (when, now) => Math.floor((now - new Date(when).getTime()) / DAY);

// Which reminder, if any, a member is due today. Each has a short window, so
// turning emails on later doesn't send old ones to everybody at once.
export function emailDue({ joinedAt, lastActive, hasWorkout }, now = Date.now()) {
  const joined = daysSince(joinedAt, now);
  if (joined >= 3 && joined <= 5 && !hasWorkout) return { kind: 'first_workout' };
  if (joined >= 7 && joined <= 9) return { kind: 'first_week' };
  const since = lastActive || joinedAt;
  const away = daysSince(since, now);
  if (away >= 14 && away <= 20) return { kind: 'miss_you', key: `miss_you:${new Date(since).toISOString().slice(0, 10)}` };
  return null;
}

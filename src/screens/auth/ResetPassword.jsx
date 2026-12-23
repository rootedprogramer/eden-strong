import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COLORS, FONTS } from '../../brand/tokens';
import { SITE_BRAND, siteUrlFor } from '../../brand/site';
import { supabase } from '../../lib/supabaseClient';

// Read before Supabase clears the address: did they come from the reset email?
const HASH = typeof window === 'undefined' ? '' : window.location.hash;
const FROM_EMAIL = /type=recovery/.test(HASH);
const LINK_EXPIRED = /error_code=|error=/.test(HASH);

// The iPhone app has no web address of its own, so its emails link to the site
const resetUrl = () => {
  const here = window.location.origin;
  const base = here.startsWith('http') && !here.endsWith('//localhost') ? here : siteUrlFor(SITE_BRAND) || here;
  return `${base}/reset-password`;
};

// Forgot password: ask for the email, then (from the email link) set a new one.
export default function ResetPassword() {
  const navigate = useNavigate();
  const [mode, setMode] = useState(FROM_EMAIL ? 'new' : 'ask'); // ask | sent | new | done
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(LINK_EXPIRED ? 'That link has expired. Enter your email and we’ll send a new one.' : '');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.title = 'Reset your password';
    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setMode('new');
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const send = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { error: err } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: resetUrl() });
    setBusy(false);
    if (err) return setError('We couldn’t send that email. Wait a minute and try again.');
    setMode('sent');
  };

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const { error: err } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (err) return setError(/session/i.test(err.message) ? 'That link has expired. Go back to sign in and request a new one.' : err.message);
    setMode('done');
  };

  const title = { ask: 'Reset your password', sent: 'Check your email', new: 'Choose a new password', done: 'Password saved' }[mode];

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 440, margin: '0 auto', padding: 'calc(env(safe-area-inset-top, 0px) + 64px) 28px 40px' }}>
        <h1 style={{ margin: 0, fontFamily: FONTS.display, fontSize: 34, fontWeight: 600, fontStyle: 'italic', lineHeight: 1.15 }}>{title}</h1>

        {mode === 'ask' && (
          <form onSubmit={send} style={form}>
            <p style={text}>Enter the email you signed up with. We’ll send you a link to set a new password.</p>
            <label style={label}>Email<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} style={input} /></label>
            {error && <div role="alert" style={alert}>{error}</div>}
            <button type="submit" disabled={busy} style={button}>{busy ? 'Sending…' : 'Email me a link'}</button>
          </form>
        )}
        {mode === 'sent' && <p style={{ ...text, marginTop: 16 }}>If there’s an account for {email.trim()}, a link is on its way. It can take a few minutes, so check your spam folder too.</p>}
        {mode === 'new' && (
          <form onSubmit={save} style={form}>
            <label style={label}>New password<input type="password" required minLength={6} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} style={input} /></label>
            {error && <div role="alert" style={alert}>{error}</div>}
            <button type="submit" disabled={busy} style={button}>{busy ? 'Saving…' : 'Save password'}</button>
          </form>
        )}
        {mode === 'done' && <button onClick={() => navigate('/dashboard')} style={{ ...button, width: '100%', marginTop: 24 }}>Continue</button>}
        {mode !== 'done' && <Link to="/signin" style={{ display: 'inline-block', marginTop: 22, fontFamily: FONTS.body, fontSize: 14, color: COLORS.gold }}>Back to sign in</Link>}
      </div>
    </div>
  );
}

const form = { display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 };
const text = { margin: 0, fontFamily: FONTS.body, fontSize: 15, lineHeight: 1.6, color: COLORS.mute };
const label = { display: 'flex', flexDirection: 'column', gap: 6, fontFamily: FONTS.body, fontSize: 13, fontWeight: 600 };
const input = { fontFamily: FONTS.body, fontSize: 16, padding: '14px 16px', borderRadius: 12, border: `1px solid ${COLORS.line}`, background: COLORS.surface, color: COLORS.ink };
const alert = { color: '#B0413E', fontFamily: FONTS.body, fontSize: 13 };
const button = { padding: 16, borderRadius: 999, border: 'none', background: COLORS.ink, color: COLORS.bg, fontFamily: FONTS.body, fontSize: 15, fontWeight: 600, cursor: 'pointer' };

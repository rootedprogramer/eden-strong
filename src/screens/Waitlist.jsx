import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COLORS, FONTS, getEdition } from '../brand/tokens';
import { SITE_BRAND } from '../brand/site';
import { useTheme } from '../theme/ThemeContext';
import { supabase } from '../lib/supabaseClient';
import OfferCard from '../components/OfferCard';
import { rememberSource } from '../lib/membership';
import { pixelEvent, pixelPage } from '../lib/pixel';

// Before launch: collect names for first access to the founding spots.
export default function Waitlist() {
  const edition = getEdition(SITE_BRAND) || getEdition('women');
  const { setPath } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [state, setState] = useState('idle'); // idle | saving | done | error
  const [error, setError] = useState('');

  useEffect(() => { setPath(edition.id); pixelPage(); document.title = `${edition.name} waitlist`; rememberSource(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    setState('saving');
    setError('');
    const { error: err } = await supabase.from('waitlist').insert({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      phone: form.phone.trim() || null,
      edition: edition.id,
      source: rememberSource() || null,
    });
    if (err && err.code !== '23505') {
      setState('error');
      setError('Something went wrong. Please try again.');
      return;
    }
    pixelEvent('Lead');
    setState('done');
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 440, margin: '0 auto', padding: 'calc(env(safe-area-inset-top, 0px) + 40px) 24px 40px' }}>
        <Link to="/" style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.gold }}>← Back</Link>
        <div style={{ fontFamily: FONTS.brand, fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase', color: COLORS.mute, textAlign: 'center', marginTop: 18 }}>{edition.name}</div>
        {state === 'done' ? (
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 600, fontStyle: 'italic', margin: '10px 0 10px' }}>You’re on the list!</h1>
            <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.mute, lineHeight: 1.6 }}>We’ll let you know the moment founding spots open, before anyone else. Invite a friend so you can start together.</p>
          </div>
        ) : (
          <>
            <h1 style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 600, fontStyle: 'italic', textAlign: 'center', margin: '10px 0 8px', lineHeight: 1.15 }}>Get first access</h1>
            <p style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute, textAlign: 'center', lineHeight: 1.6, margin: '0 0 18px' }}>Join the waitlist and you’ll hear first when founding spots open.</p>
            <OfferCard compact />
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
              <label style={labelStyle}>First name<input required value={form.name} onChange={set('name')} autoComplete="given-name" style={inputStyle} /></label>
              <label style={labelStyle}>Email<input required type="email" value={form.email} onChange={set('email')} autoComplete="email" style={inputStyle} /></label>
              <label style={labelStyle}>Mobile phone <span style={{ fontWeight: 400, color: COLORS.mute }}>(optional, for a launch-day text)</span><input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" style={inputStyle} /></label>
              <button type="submit" disabled={state === 'saving'} style={{ marginTop: 6, padding: 16, borderRadius: 999, border: 'none', background: COLORS.ink, color: COLORS.bg, fontFamily: FONTS.body, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
                {state === 'saving' ? 'Saving…' : 'Join the waitlist'}
              </button>
              {error && <div role="alert" style={{ color: '#B0413E', fontFamily: FONTS.body, fontSize: 13 }}>{error}</div>}
              <p style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, lineHeight: 1.6, margin: 0 }}>We’ll only use this to tell you about {edition.name}. <Link to="/privacy" style={{ color: COLORS.gold }}>Privacy</Link></p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

const labelStyle = { display: 'flex', flexDirection: 'column', gap: 6, fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.ink };
const inputStyle = { fontFamily: FONTS.body, fontSize: 15, fontWeight: 400, padding: '14px 16px', borderRadius: 12, border: `1px solid ${COLORS.line}`, background: COLORS.surface, color: COLORS.ink, outline: 'none' };

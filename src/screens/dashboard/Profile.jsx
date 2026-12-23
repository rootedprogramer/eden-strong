import { useEffect, useState } from 'react';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { COLORS, FONTS, findGoal } from '../../brand/tokens';
import { supabase } from '../../lib/supabaseClient';
import { useIsAdmin } from '../../lib/admin';
import { Link } from 'react-router-dom';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { PAYWALL_ON, PRICES, cancelMembershipNow, openBillingPortal, useSubscription } from '../../lib/membership';

export default function Profile() {
  const navigate = useNavigate();
  const { profile, edition } = useOutletContext();
  const goal = findGoal(profile?.path);
  const isAdmin = useIsAdmin();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div style={{ padding: '32px 24px 24px' }}>
      <div style={{ fontFamily: FONTS.display, fontSize: 26, color: COLORS.ink, fontStyle: 'italic' }}>
        {profile?.name || 'Your profile'}
      </div>
      {goal && (
        <div style={{ marginTop: 8, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>
          Focused on {goal.title.toLowerCase()}
        </div>
      )}

      {edition && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10, marginTop: 18 }}>
          {[['My progress', '/dashboard/progress'], ['Body scan', '/dashboard/body-scan'], ['Habits', '/dashboard/habits'], ['Community', '/dashboard/community'], ['Learn', '/dashboard/learn'], ['Shop', '/dashboard/shop']].map(([t, to]) => (
            <Link key={to} to={to} style={{ padding: '16px 10px', borderRadius: 18, background: COLORS.surface, border: `1px solid ${COLORS.line}`, textAlign: 'center', textDecoration: 'none', fontFamily: FONTS.display, fontSize: 18, fontWeight: 600, color: COLORS.ink }}>{t}</Link>
          ))}
        </div>
      )}

      {isAdmin && (
        <Link to="/dashboard/admin" style={{ ...cardStyle, display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', background: COLORS.deep, border: 'none' }}>
          <ShieldCheck size={22} color={COLORS.rose} />
          <span style={{ flex: 1 }}>
            <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 16, fontWeight: 600, color: '#fff' }}>Admin</span>
            <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>Programs, recipes, meal plans, and members</span>
          </span>
          <ChevronRight size={20} color="#fff" />
        </Link>
      )}

      {edition.id === 'together' && <CoupleCard profile={profile} />}

      <MembershipCard edition={edition} />

      <button
        onClick={handleSignOut}
        style={{
          marginTop: 24, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, background: 'none',
          border: `1px solid ${COLORS.line}`, padding: '10px 18px', borderRadius: 999, cursor: 'pointer',
        }}
      >
        Sign out
      </button>

      <div style={{ marginTop: 28, display: 'flex', gap: 16, flexWrap: 'wrap', fontFamily: FONTS.body, fontSize: 13 }}>
        <Link to="/help" style={{ color: COLORS.mute }}>Help</Link>
        <Link to="/privacy" style={{ color: COLORS.mute }}>Privacy policy</Link>
        <Link to="/terms" style={{ color: COLORS.mute }}>Membership terms</Link>
      </div>
      <DeleteAccount />
    </div>
  );
}

// Plan, price and a link to Stripe's portal to update the card or cancel
function MembershipCard({ edition }) {
  const sub = useSubscription();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const plan = sub?.plan;
  const price = plan === 'standard' ? PRICES.standard : PRICES.founding;
  const active = sub && ['active', 'trialing', 'past_due'].includes(sub.status);
  const label = !PAYWALL_ON && !sub
    ? `${edition.name} · Founding member`
    : active
      ? `${edition.name} · ${plan === 'standard' ? 'Member' : 'Founding member'}, $${price}/mo`
      : sub === undefined ? '…' : `${edition.name} · Complimentary access`;
  const manage = async () => {
    setBusy(true); setError('');
    try { const { url } = await openBillingPortal(); window.location.assign(url); }
    catch (e) { setError(e.message); setBusy(false); }
  };
  return (
    <div style={cardStyle}>
      <div style={labelStyle}>Membership</div>
      <div style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.ink, marginTop: 6, fontStyle: 'italic' }}>{label}</div>
      {sub?.status === 'past_due' && <div style={{ fontFamily: FONTS.body, fontSize: 13, color: '#B0413E', marginTop: 6 }}>Your last payment didn’t go through. Update your card to keep your {plan === 'founding' ? 'founding price' : 'membership'}.</div>}
      {sub?.stripe_customer_id && (
        <button onClick={manage} disabled={busy} style={{ marginTop: 12, fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.ink, background: 'none', border: `1px solid ${COLORS.line}`, padding: '10px 16px', borderRadius: 999, cursor: 'pointer' }}>
          {busy ? 'Opening…' : 'Manage membership'}
        </button>
      )}
      {error && <div role="alert" style={{ fontFamily: FONTS.body, fontSize: 13, color: '#B0413E', marginTop: 8 }}>{error}</div>}
    </div>
  );
}

// Apple requires a way to delete your account inside the app
function DeleteAccount() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const remove = async () => {
    setBusy(true);
    setError('');
    // Stop the payments first. If that fails, keep the account.
    try {
      await cancelMembershipNow();
    } catch {
      setBusy(false);
      return setError('We couldn’t cancel your membership, so your account is still here. Please try again, or cancel on our website first.');
    }
    // Remove progress photos from storage first (the database rows go with the account)
    const { data: u } = await supabase.auth.getUser();
    const { data: photos } = await supabase.from('progress_photos').select('path').eq('user_id', u?.user?.id);
    if (photos?.length) await supabase.storage.from('progress-photos').remove(photos.map((ph) => ph.path));
    const { error: err } = await supabase.rpc('delete_my_account');
    if (err) {
      setBusy(false);
      return setError('That didn’t work. Please try again, or email us and we’ll delete it for you.');
    }
    await supabase.auth.signOut();
    navigate('/', { replace: true });
  };
  if (!open) {
    return (
      <button onClick={() => setOpen(true)} style={{ display: 'block', marginTop: 14, padding: 0, background: 'none', border: 'none', fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, textDecoration: 'underline', cursor: 'pointer' }}>
        Delete my account
      </button>
    );
  }
  return (
    <div role="alertdialog" aria-labelledby="delete-title" style={{ marginTop: 16, padding: 18, borderRadius: 18, background: COLORS.surface, border: `1px solid ${COLORS.line}` }}>
      <div id="delete-title" style={{ fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: COLORS.ink }}>Delete your account?</div>
      <p style={{ margin: '8px 0 0', fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, lineHeight: 1.55 }}>
        This permanently deletes your account and everything in it: your journal, check-ins, prayer list, workouts, meals, and progress. If you have a paid membership, it ends right away and you won’t be charged again. It can’t be undone.
      </p>
      <label style={{ display: 'block', marginTop: 12, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>
        Type DELETE to confirm
        <input value={typed} onChange={(e) => setTyped(e.target.value)} autoCapitalize="characters" style={{ display: 'block', width: '100%', boxSizing: 'border-box', marginTop: 6, padding: '12px 14px', borderRadius: 12, border: `1px solid ${COLORS.line}`, background: COLORS.bg, fontFamily: FONTS.body, fontSize: 15, color: COLORS.ink }} />
      </label>
      {error && <p role="alert" style={{ margin: '10px 0 0', fontFamily: FONTS.body, fontSize: 13, color: '#9A3B3B' }}>{error}</p>}
      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <button onClick={() => { setOpen(false); setTyped(''); }} style={{ flex: 1, padding: '12px 0', borderRadius: 999, border: `1px solid ${COLORS.line}`, background: 'transparent', fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.ink, cursor: 'pointer' }}>Keep my account</button>
        <button onClick={remove} disabled={busy || typed.trim().toUpperCase() !== 'DELETE'} style={{ flex: 1, padding: '12px 0', borderRadius: 999, border: 'none', background: '#9A3B3B', color: '#fff', fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, cursor: 'pointer', opacity: typed.trim().toUpperCase() === 'DELETE' ? 1 : 0.5 }}>
          {busy ? 'Deleting…' : 'Delete forever'}
        </button>
      </div>
    </div>
  );
}

// Links two Together accounts. One spouse creates a code, the other enters it.
function CoupleCard({ profile }) {
  const [couple, setCouple] = useState(undefined); // undefined = loading, null = none
  const [partnerName, setPartnerName] = useState('');
  const [mode, setMode] = useState(null); // null | 'join'
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const load = async () => {
    const { data } = await supabase.from('couples').select('*').maybeSingle();
    setCouple(data || null);
    if (data?.partner_b) {
      const partnerId = data.partner_a === profile.id ? data.partner_b : data.partner_a;
      const { data: p } = await supabase.from('user_profiles').select('name').eq('id', partnerId).maybeSingle();
      setPartnerName(p?.name || 'your spouse');
    }
  };

  useEffect(() => { load(); }, []);

  const createCode = async () => {
    setBusy(true); setError('');
    const { error: err } = await supabase.from('couples').insert({ partner_a: profile.id });
    setBusy(false);
    if (err) return setError(err.message);
    load();
  };

  const joinWithCode = async () => {
    setBusy(true); setError('');
    const { error: err } = await supabase.rpc('join_couple', { code });
    setBusy(false);
    if (err) return setError(err.message);
    load();
  };

  if (couple === undefined) return null;

  return (
    <div style={cardStyle}>
      <div style={labelStyle}>Your spouse</div>

      {couple?.partner_b && (
        <div style={{ fontFamily: FONTS.display, fontSize: 18, color: COLORS.ink, marginTop: 6, fontStyle: 'italic' }}>
          Linked with {partnerName}
        </div>
      )}

      {couple && !couple.partner_b && (
        <>
          <div style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, marginTop: 8, lineHeight: 1.5 }}>
            Have your spouse sign up for Everlasting Love, then enter this code on their Profile page:
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 28, fontWeight: 600, letterSpacing: '0.2em', color: 'var(--es-primary)', marginTop: 12 }}>
            {couple.invite_code}
          </div>
        </>
      )}

      {!couple && mode !== 'join' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          <button onClick={createCode} disabled={busy} style={primaryBtn}>Create an invite code for my spouse</button>
          <button onClick={() => setMode('join')} style={secondaryBtn}>I have a code from my spouse</button>
        </div>
      )}

      {!couple && mode === 'join' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="6-character code"
            maxLength={6}
            style={{
              fontFamily: FONTS.body, fontSize: 18, letterSpacing: '0.2em', padding: '12px 14px', borderRadius: 12,
              border: `1px solid ${COLORS.line}`, background: COLORS.surface, color: COLORS.ink, outline: 'none',
            }}
          />
          <button onClick={joinWithCode} disabled={busy || code.length < 6} style={primaryBtn}>Link our accounts</button>
          <button onClick={() => { setMode(null); setError(''); }} style={secondaryBtn}>Back</button>
        </div>
      )}

      {error && <div style={{ color: '#B0413E', fontFamily: FONTS.body, fontSize: 13, marginTop: 10 }}>{error}</div>}
    </div>
  );
}

const cardStyle = { marginTop: 24, padding: 18, borderRadius: 16, background: COLORS.surface, border: `1px solid ${COLORS.line}` };
const labelStyle = { fontFamily: FONTS.body, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: COLORS.mute };
const primaryBtn = {
  fontFamily: FONTS.body, fontSize: 14, fontWeight: 500, padding: '12px 16px', borderRadius: 999,
  border: 'none', background: COLORS.ink, color: COLORS.bg, cursor: 'pointer',
};
const secondaryBtn = {
  fontFamily: FONTS.body, fontSize: 14, padding: '12px 16px', borderRadius: 999,
  border: `1px solid ${COLORS.line}`, background: 'none', color: COLORS.ink, cursor: 'pointer',
};

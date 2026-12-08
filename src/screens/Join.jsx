import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { COLORS, FONTS, getEdition, recallEdition } from '../brand/tokens';
import { SITE_BRAND } from '../brand/site';
import { useTheme } from '../theme/ThemeContext';
import OfferCard from '../components/OfferCard';
import { PAYWALL_ON, PRICES, startCheckout, useFoundingStatus, useIsMember } from '../lib/membership';
import { pixelEvent, pixelPage } from '../lib/pixel';

// After creating an account: choose the membership and pay with Stripe.
export default function Join() {
  const edition = getEdition(SITE_BRAND || recallEdition()) || getEdition('women');
  const { setPath } = useTheme();
  const member = useIsMember();
  const status = useFoundingStatus();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { setPath(edition.id); pixelPage(); document.title = `Join ${edition.name}`; }, []);

  if (!PAYWALL_ON || member === true) return <Navigate to="/onboarding" replace />;

  const founding = !status || status.left > 0;
  const price = founding ? PRICES.founding : PRICES.standard;

  const go = async () => {
    setBusy(true);
    setError('');
    try {
      pixelEvent('InitiateCheckout', { value: price, currency: 'USD' });
      const { url } = await startCheckout();
      window.location.assign(url);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  };

  const perks = [
    'Programs for beginners and experienced, 3 to 6 days a week',
    'Daily devotional to start your day with Him',
    'Daily Bread: meals from what you already have',
    'Meal plans, recipes and simple food tracking',
    'A community of women walking this with you',
  ];

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 440, margin: '0 auto', padding: 'calc(env(safe-area-inset-top, 0px) + 40px) 24px 40px' }}>
        <div style={{ fontFamily: FONTS.brand, fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase', color: COLORS.mute, textAlign: 'center' }}>{edition.name}</div>
        <h1 style={{ fontFamily: FONTS.display, fontSize: 34, fontWeight: 600, fontStyle: 'italic', textAlign: 'center', margin: '10px 0 22px', lineHeight: 1.15 }}>
          {founding ? 'Become a founding member' : 'Become a member'}
        </h1>
        <OfferCard />
        <ul style={{ listStyle: 'none', padding: 0, margin: '22px 0 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
          {(edition.id === 'women' ? perks : perks.slice(0, 4)).map((p) => (
            <li key={p} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.45 }}>
              <Check size={18} color={COLORS.gold} style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        <button onClick={go} disabled={busy || member === null} style={{ width: '100%', marginTop: 26, padding: 16, borderRadius: 999, border: 'none', background: COLORS.ink, color: COLORS.bg, fontFamily: FONTS.body, fontSize: 16, fontWeight: 600, cursor: 'pointer', opacity: busy ? 0.7 : 1 }}>
          {busy ? 'Opening secure checkout…' : `Join for $${price}/month`}
        </button>
        {error && <div role="alert" style={{ marginTop: 12, color: '#B0413E', fontFamily: FONTS.body, fontSize: 13, textAlign: 'center' }}>{error}</div>}
        <p style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, textAlign: 'center', lineHeight: 1.6, marginTop: 14 }}>
          Billed monthly through Stripe. Cancel anytime from your profile.
          {founding && ` Founding members keep $${PRICES.founding}/month as long as their membership stays active.`}
          <br />
          <Link to="/terms" style={{ color: COLORS.gold }}>Membership terms</Link> · <Link to="/privacy" style={{ color: COLORS.gold }}>Privacy</Link>
        </p>
      </div>
    </div>
  );
}

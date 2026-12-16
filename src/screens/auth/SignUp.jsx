import { useEffect, useState } from 'react';
import { useTheme } from '../../theme/ThemeContext';
import { useNavigate, Link, useSearchParams, Navigate } from 'react-router-dom';
import { COLORS, FONTS, getEdition, rememberEdition, recallEdition } from '../../brand/tokens';
import Sprig from '../../components/Sprig';
import { supabase } from '../../lib/supabaseClient';
import { SITE_BRAND } from '../../brand/site';
import { BrandMark } from '../../components/BrandArt';
import { brandArt } from '../../brand/tokens';
import { useTheme as useBrandTheme } from '../../theme/ThemeContext';
import BrandLockup from '../../components/BrandLockup';
import { PAYWALL_ON, rememberSource } from '../../lib/membership';
import OfferCard from '../../components/OfferCard';
import { pixelEvent, pixelPage } from '../../lib/pixel';

export default function SignUp() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  // On a brand's own website, everyone joins that brand
  const edition = getEdition(SITE_BRAND || params.get('edition') || recallEdition());
  const { setPath } = useTheme();
  useEffect(() => { if (edition) setPath(edition.id); }, [edition?.id]);
  useEffect(() => { pixelPage(); rememberSource(); }, []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error: signUpError } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (signUpError) {
      setError(signUpError.message);
      return;
    }
    rememberEdition(edition.id);
    pixelEvent('CompleteRegistration');
    // When payments are live, members choose their membership before onboarding
    navigate(PAYWALL_ON ? '/join' : `/onboarding?edition=${edition.id}`);
  };

  // Everyone has to pick Women, Men, or Together first.
  if (!edition) return <Navigate to="/" replace />;

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '40px 32px' }}>
      <LogoOrMark />
      {/* The lockup already shows the name, so this line is only needed on Eden Strong or to change brands */}
      {(edition.id === 'women' || !SITE_BRAND) && (
        <div style={{ marginTop: 16, fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.mute, textAlign: edition.id === 'women' ? undefined : 'center' }}>
          {edition.name}
          {!SITE_BRAND && <> · <Link to="/" style={{ color: COLORS.gold, textTransform: 'none', letterSpacing: 0 }}>change</Link></>}
        </div>
      )}
      <div style={{ fontFamily: FONTS.display, fontSize: 32, color: COLORS.ink, marginTop: 20, fontStyle: 'italic' }}>
        Begin your season
      </div>
      {PAYWALL_ON && <div style={{ marginTop: 20 }}><OfferCard compact /></div>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: PAYWALL_ON ? 18 : 28 }}>
        <input
          type="email"
          required
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        {error && <div style={{ color: '#B0413E', fontFamily: FONTS.body, fontSize: 13 }}>{error}</div>}
        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>
      <div style={{ marginTop: 20, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>
        Already have an account? <Link to="/signin" style={{ color: COLORS.gold }}>Sign in</Link>
      </div>
    </div>
  );
}

const inputStyle = {
  fontFamily: FONTS.body,
  fontSize: 15,
  padding: '14px 16px',
  borderRadius: 12,
  border: `1px solid ${COLORS.line}`,
  background: COLORS.surface,
  color: COLORS.ink,
  outline: 'none',
};

const buttonStyle = {
  fontFamily: FONTS.body,
  fontSize: 15,
  fontWeight: 500,
  padding: '14px 16px',
  borderRadius: 999,
  border: 'none',
  background: COLORS.ink,
  color: COLORS.bg,
  cursor: 'pointer',
  marginTop: 8,
};

// The full brand logo: Eden Strong's artwork, or the monogram lockup for the others
function LogoOrMark() {
  const { path } = useBrandTheme();
  const logo = brandArt(path).logo;
  if (logo) return <div style={{ width: '100%', maxWidth: 340, margin: '0 auto', background: '#0B2419', borderRadius: 24, padding: 0, overflow: 'hidden', boxSizing: 'border-box' }}><img src={logo} alt="" style={{ width: '100%', height: 'auto', display: 'block' }} /></div>;
  if (path === 'men' || path === 'together') return <BrandLockup path={path} />;
  return <BrandMark kind="small" size={36} color={COLORS.gold} />;
}

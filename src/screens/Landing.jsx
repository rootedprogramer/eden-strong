import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COLORS, FONTS, TAGLINE, EDITION_LIST, rememberEdition, brandArt, getEdition } from '../brand/tokens';
import { SITE_BRAND, siteUrlFor } from '../brand/site';
import { Dumbbell, Apple, BookOpen, Users } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import Monogram from '../components/Monogram';
import { GARDEN, GardenLight, roseGoldButton } from '../components/Garden';
import OfferCard from '../components/OfferCard';
import { WAITLIST_ON, PAYWALL_ON, rememberSource } from '../lib/membership';
import { pixelPage } from '../lib/pixel';

// The shared front door for all three brands. Uses fixed brand-family colors
// (ivory, obsidian) rather than any one brand's theme.
const IVORY = '#F5F0E8';
const LINEN = '#D8CFC0';
const OBSIDIAN = '#171817';
const MUTE = '#6F6A63';

export default function Landing() {
  // Each brand's own website opens on its own welcome page
  if (SITE_BRAND) return <BrandLanding edition={getEdition(SITE_BRAND)} />;
  return <FamilyLanding />;
}

function FamilyLanding() {
  const navigate = useNavigate();
  const { setPath } = useTheme();

  useEffect(() => {
    setPath('women');
    document.title = 'Eden Strong, Fidoryn, Everlasting Love';
    document.body.style.background = IVORY;
  }, []);

  const choose = (id) => {
    // Once each brand has its own site, send people there
    const url = siteUrlFor(id);
    if (url) return window.location.assign(url);
    rememberEdition(id);
    navigate(`/signup?edition=${id}`);
  };

  return (
    <div style={{ minHeight: '100vh', background: IVORY, color: OBSIDIAN }}>
      <div style={{ maxWidth: 480, margin: '0 auto', padding: '56px 22px 40px', display: 'flex', flexDirection: 'column', minHeight: '100vh', boxSizing: 'border-box' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.brand, fontSize: 12, letterSpacing: '0.32em', textTransform: 'uppercase', color: MUTE }}>The brand family</div>
          <div aria-hidden="true" style={{ fontFamily: FONTS.brand, fontSize: 30, lineHeight: 1, margin: '18px 0 6px' }}>✝</div>
          <h1 style={{ margin: 0, fontFamily: FONTS.brand, fontWeight: 500, fontSize: 30, letterSpacing: '0.12em', lineHeight: 1.25 }}>
            Faith. Fitness.
            <br />
            Purpose.
          </h1>
          <p style={{ fontFamily: FONTS.body, fontSize: 14, color: MUTE, lineHeight: 1.6, margin: '14px auto 0', maxWidth: 320 }}>{TAGLINE}</p>
        </div>

        <div style={{ fontFamily: FONTS.brand, fontSize: 13, letterSpacing: '0.24em', textTransform: 'uppercase', textAlign: 'center', marginTop: 34 }}>
          Choose your community
        </div>
        <div style={{ height: 1, background: LINEN, margin: '12px 40px 0' }} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18 }}>
          {EDITION_LIST.map((ed) => (
            <button
              key={ed.id}
              onClick={() => choose(ed.id)}
              style={{
                display: 'flex',
                alignItems: 'stretch',
                gap: 16,
                padding: 0,
                borderRadius: 18,
                border: 'none',
                overflow: 'hidden',
                background: ed.card.bg,
                color: ed.card.ink,
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              {brandArt(ed.id).poster ? (
                <img src={brandArt(ed.id).poster} alt="" style={{ width: 118, minHeight: 118, objectFit: 'cover', objectPosition: brandArt(ed.id).posterPosition || 'center', flexShrink: 0, display: 'block' }} />
              ) : (
                <span style={{ padding: '20px 0 20px 20px', display: 'flex', alignItems: 'center' }}><Monogram letters={ed.monogram} size={58} /></span>
              )}
              <span style={{ flex: 1, padding: '16px 16px 16px 0', alignSelf: 'center' }}>
                <span style={{ display: 'block', fontFamily: FONTS.brand, fontSize: 17, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.2 }}>
                  {ed.name}
                </span>
                <span style={{ display: 'block', fontFamily: FONTS.brand, fontSize: 11, letterSpacing: '0.26em', textTransform: 'uppercase', opacity: 0.85, marginTop: 5 }}>
                  {ed.short}
                </span>
                <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 13, opacity: 0.9, marginTop: 8, lineHeight: 1.4 }}>{ed.pitch}</span>
              </span>
            </button>
          ))}
        </div>

        <div style={{ fontFamily: FONTS.script, fontSize: 30, textAlign: 'center', marginTop: 26, color: OBSIDIAN }}>
          Different paths. Same purpose.
        </div>

        <div style={{ flex: 1 }} />
        <div style={{ textAlign: 'center', marginTop: 24 }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, color: MUTE }}>Founding members, $10 a month</div>
          <Link to="/signin" style={{ display: 'inline-block', marginTop: 8, padding: 10, fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: OBSIDIAN }}>
            Already a member? Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}

// Welcome page for a single brand's website
function BrandLanding({ edition }) {
  if (edition.id === 'women') return <GardenWelcome edition={edition} />;
  return <ClassicLanding edition={edition} />;
}

function ClassicLanding({ edition }) {
  const navigate = useNavigate();
  const art = brandArt(edition.id);
  // Brand artwork that already shows the name (Eden Strong), or a
  // photo without it (Fidoryn), or none yet (Everlasting Love), in which case the name is shown below it
  const hero = art.logo ? null : art.hero || (edition.welcomeImage && edition.welcomeFit !== 'contain' ? edition.welcomeImage : art.poster);
  const heroHasName = !!art.logo || (hero && !art.hero);

  useEffect(() => {
    document.title = edition.name;
    pixelPage();
    rememberSource();
  }, [edition.id]);

  const features = [
    [Dumbbell, 'Programs', 'Beginner and experienced plans, 3 to 6 days a week'],
    [Apple, 'Nutrition', 'Recipes, meal plans, and simple food tracking'],
    [BookOpen, 'Devotions', 'Scripture and reflection to start every day'],
    [Users, 'Community', edition.id === 'together' ? 'Couples encouraging couples' : edition.id === 'men' ? 'Brotherhood and accountability' : 'Sisters walking this with you'],
  ];

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 480, margin: '0 auto' }}>
        {hero ? (
          <div style={{ position: 'relative', height: '58vh', minHeight: 380, maxHeight: 560, overflow: 'hidden' }}>
            <img src={hero} alt={`${edition.name}. ${edition.pillars}`} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: art.heroPosition || 'top', display: 'block' }} />
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(0,0,0,0) 55%, ${'var(--es-bg)'} 100%)` }} />
          </div>
        ) : art.logo ? (
          <div style={{ padding: 'max(5vh, 28px) 12px 0' }}>
            {/* Light card so the logo’s soft glow and fine script read on dark backgrounds too */}
            <div style={{ background: '#0B2419', borderRadius: 24, padding: 0, overflow: 'hidden' }}>
              <img src={art.logo} alt={`${edition.name}. ${edition.pillars}`} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          </div>
        ) : (
          <div style={{ height: 'max(12vh, 72px)' }} />
        )}

        <div style={{ padding: '0 24px 40px', marginTop: hero ? -30 : 0, position: 'relative', textAlign: 'center' }}>
          {/* The brand artwork already shows the logo and name; repeat them only without artwork */}
          {heroHasName ? (
            <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{edition.name}</h1>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'center' }}><Monogram letters={edition.monogram} size={54} color={COLORS.gold} /></div>
              <h1 style={{ margin: '14px 0 0', fontFamily: FONTS.brand, fontSize: 30, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', lineHeight: 1.2 }}>{edition.name}</h1>
              <div style={{ fontFamily: FONTS.brand, fontSize: 12, letterSpacing: '0.22em', textTransform: 'uppercase', color: COLORS.mute, marginTop: 8 }}>{edition.pillars}</div>
            </>
          )}
          {/* The full logo already carries the tagline lines */}
          {!art.logo && <div style={{ fontFamily: FONTS.script, fontSize: 36, color: COLORS.gold, marginTop: heroHasName ? 4 : 18, lineHeight: 1.15 }}>{edition.script}</div>}
          <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.ink, lineHeight: 1.6, margin: '14px auto 0', maxWidth: 340 }}>{edition.tagline}</p>

          <div style={{ marginTop: 22 }}><OfferCard compact /></div>
          <button
            onClick={() => navigate(WAITLIST_ON ? '/waitlist' : '/signup')}
            style={{ width: '100%', marginTop: 14, padding: 16, borderRadius: 16, border: 'none', background: COLORS.ink, color: COLORS.bg, fontFamily: FONTS.body, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
          >
            {WAITLIST_ON ? 'Join the waitlist' : PAYWALL_ON ? 'Become a founding member' : `Join ${edition.name}`}
          </button>
          <Link to="/signin" style={{ display: 'inline-block', marginTop: 6, padding: 10, fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.ink }}>
            Already a member? Sign in
          </Link>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 26, textAlign: 'left' }}>
            {features.map(([Icon, title, sub]) => (
              <div key={title} style={{ padding: 14, borderRadius: 16, background: COLORS.surface, border: `1px solid ${COLORS.line}` }}>
                <Icon size={20} color={COLORS.gold} />
                <div style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.ink, marginTop: 8 }}>{title}</div>
                <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, marginTop: 3, lineHeight: 1.45 }}>{sub}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 30, padding: '0 8px' }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 20, fontStyle: 'italic', color: COLORS.ink, lineHeight: 1.5 }}>“{edition.verse.text}”</div>
            <div style={{ fontFamily: FONTS.brand, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: COLORS.mute, marginTop: 8 }}>{edition.verse.ref}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Eden Strong's welcome: the emblem in the garden, with sunlight through the leaves
function GardenWelcome({ edition }) {
  const navigate = useNavigate();
  useEffect(() => { document.title = edition.name; pixelPage(); rememberSource(); }, []);
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: GARDEN.gradient, color: GARDEN.cream, overflow: 'hidden' }}>
      <svg aria-hidden="true" viewBox="0 0 390 844" preserveAspectRatio="xMidYMin slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
        <path d="M22 900 V190 A173 173 0 0 1 368 190 V900" fill="none" stroke={GARDEN.roseLine} strokeWidth="1.2" opacity="0.7" />
        <path d="M30 900 V194 A165 165 0 0 1 360 194 V900" fill="none" stroke={GARDEN.roseLine} strokeWidth="0.6" opacity="0.4" />
      </svg>
      <div style={{ position: 'relative', maxWidth: 440, margin: '0 auto', minHeight: '100vh', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 'calc(env(safe-area-inset-top, 0px) + 56px) 30px calc(env(safe-area-inset-bottom, 0px) + 36px)' }}>
        <img src={GARDEN.emblem} alt={`${edition.name}. Faith, fitness, nourishment, renewal.`} style={{ width: 'calc(100% + 60px)', maxWidth: 460, height: 'auto', margin: '0 -30px', mixBlendMode: 'lighten', WebkitMaskImage: 'radial-gradient(ellipse 68% 70% at 50% 50%, #000 55%, transparent 100%)', maskImage: 'radial-gradient(ellipse 68% 70% at 50% 50%, #000 55%, transparent 100%)' }} />
        <div style={{ flex: 1, minHeight: 24 }} />
        <h1 style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{edition.name}</h1>
        <p style={{ position: 'relative', zIndex: 2, margin: 0, fontFamily: FONTS.display, fontSize: 27, fontWeight: 500, lineHeight: 1.22, textAlign: 'center' }}>A whole-life plan for women who want to grow strong in body, mind, and spirit.</p>
        <div aria-hidden="true" style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
          <span style={{ width: 70, height: 1, background: GARDEN.roseLine }} />
          <svg width="16" height="16" viewBox="0 0 24 24" fill={GARDEN.roseLine}><path d="M12 21c-1-5 0-10 0-10s-5 1-8-3c4-1 7 1 8 3 1-2 4-4 8-3-3 4-8 3-8 3s1 5 0 10z" /></svg>
          <span style={{ width: 70, height: 1, background: GARDEN.roseLine }} />
        </div>
        <p style={{ position: 'relative', zIndex: 2, margin: '14px 0 0', fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.6, textAlign: 'center', color: GARDEN.creamText }}>Workouts for every season, nourishing meal plans, daily devotionals, and gentle care for your heart.</p>
        <div style={{ position: 'relative', zIndex: 2, width: '100%', marginTop: 22 }}><OfferCard compact dark /></div>
        <button onClick={() => navigate(WAITLIST_ON ? '/waitlist' : '/signup')} style={{ ...roseGoldButton, position: 'relative', zIndex: 2, width: '100%', marginTop: 16 }}>
          {WAITLIST_ON ? 'Join the waitlist' : PAYWALL_ON ? 'Become a founding member' : 'Begin your journey'}
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GARDEN.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>
        </button>
        <Link to="/signin" style={{ position: 'relative', zIndex: 2, marginTop: 10, padding: 12, fontFamily: FONTS.body, fontSize: 14, fontWeight: 500, color: '#F3D9CF' }}>I already have an account</Link>
      </div>
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}><GardenLight id="welcome" /></div>
    </div>
  );
}

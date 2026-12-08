import { Link } from 'react-router-dom';
import { COLORS, FONTS, SUPPORT_EMAIL } from '../brand/tokens';
import { PRICES } from '../lib/membership';

// Membership terms. Plain-language draft: have it reviewed before launch.
const UPDATED = 'December 8, 2026';

export default function Terms() {
  const contact = SUPPORT_EMAIL
    ? <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: COLORS.gold }}>{SUPPORT_EMAIL}</a>
    : 'the contact details on our website';
  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: 'calc(env(safe-area-inset-top, 0px) + 28px) 22px 60px', fontFamily: FONTS.body, fontSize: 15, lineHeight: 1.65 }}>
        <Link to="/" style={{ fontSize: 14, color: COLORS.gold }}>← Back</Link>
        <h1 style={{ fontFamily: FONTS.display, fontSize: 36, fontWeight: 600, margin: '14px 0 4px' }}>Membership Terms</h1>
        <div style={{ fontSize: 13, color: COLORS.mute }}>Last updated {UPDATED}</div>

        <p>These terms cover your membership in Eden Strong, Fidoryn and Everlasting Love, from The Rooted Co. By creating an account and paying for a membership, you agree to them.</p>

        <h2 style={h2}>Your membership and billing</h2>
        <p>Membership is billed monthly, in advance, to the card you give at checkout. Payments are handled by Stripe; we never see or store your full card number. Your membership renews each month until you cancel.</p>

        <h2 style={h2}>Founding member price</h2>
        <p>The first 200 members pay ${PRICES.founding} a month. As a founding member, you keep that price for as long as your membership stays active. If you cancel and later rejoin, you’ll pay the price in effect at that time, currently ${PRICES.standard} a month.</p>

        <h2 style={h2}>Cancelling</h2>
        <p>You can cancel anytime from <strong>Profile → Manage membership</strong>. Your access continues until the end of the month you’ve already paid for, and you won’t be charged again.</p>

        <h2 style={h2}>Refunds</h2>
        <p>Because you can cancel anytime, we don’t give refunds for partial months. If you were charged by mistake, contact us and we’ll make it right.</p>

        <h2 style={h2}>Price changes</h2>
        <p>If the standard price ever changes, we’ll tell you at least 30 days ahead. Founding members keep their founding price while their membership stays active.</p>

        <h2 style={h2}>Your health comes first</h2>
        <p>Our workouts, meal plans and wellness content are for general fitness and encouragement. They are not medical advice. Talk with your doctor before starting a new exercise or nutrition plan, especially if you are pregnant, postpartum, recovering from an injury or managing a health condition. Stop and seek help if anything feels wrong.</p>

        <h2 style={h2}>Community</h2>
        <p>Be kind. Encourage one another, keep prayer requests and posts respectful, and don’t share anything that isn’t yours to share. We may remove posts or accounts that harm others.</p>

        <h2 style={h2}>Contact</h2>
        <p>Questions about your membership? Reach us at {contact}.</p>
      </div>
    </div>
  );
}

const h2 = { fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, margin: '28px 0 4px' };

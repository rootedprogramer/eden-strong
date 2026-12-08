import { Link } from 'react-router-dom';
import { COLORS, FONTS, SUPPORT_EMAIL } from '../brand/tokens';

// Privacy policy (also linked from the App Store listing)
const UPDATED = 'December 8, 2026';

export default function Privacy() {
  const contact = SUPPORT_EMAIL
    ? <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: COLORS.gold }}>{SUPPORT_EMAIL}</a>
    : 'the contact details on our website';
  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 680, margin: '0 auto', padding: 'calc(env(safe-area-inset-top, 0px) + 28px) 22px 60px', fontFamily: FONTS.body, fontSize: 15, lineHeight: 1.65 }}>
        <Link to="/" style={{ fontSize: 14, color: COLORS.gold }}>← Back</Link>
        <h1 style={{ fontFamily: FONTS.display, fontSize: 36, fontWeight: 600, margin: '14px 0 4px' }}>Privacy Policy</h1>
        <div style={{ fontSize: 13, color: COLORS.mute }}>Last updated {UPDATED}</div>

        <p>Eden Strong is a faith-based health app from The Rooted Co. This policy explains what we collect, why, and the choices you have. We don’t sell your information, and we don’t show ads in the app.</p>

        <h2 style={h2}>What we collect</h2>
        <p><strong>Account details:</strong> your name, email address, and password (stored securely; we never see it).</p>
        <p><strong>What you choose to share in the app:</strong> your onboarding answers and goals, workouts and exercise logs, meals and nutrition goals, habits, progress measurements and progress photos, devotion progress, Glow Up routine, mood check-ins, journal entries, your prayer list, and any prayer requests you share.</p>
        <p><strong>Basic technical information</strong> our hosting providers need to run the service, such as your device type and IP address.</p>

        <h2 style={h2}>How we use it</h2>
        <p>Only to run Eden Strong for you: to show your plans and progress, save what you write, and keep your account secure. Nothing you log in the app is ever used for advertising.</p>

        <h2 style={h2}>Our website and ads</h2>
        <p>Our public pages (the welcome page, waitlist, sign-up and membership pages) use the Meta Pixel so we can see which of our Facebook and Instagram ads bring people to Eden Strong. It records visits to those pages and whether someone joins the waitlist, creates an account or becomes a member. It never runs inside the app, and it never sees your workouts, meals, journal, prayers or anything else you log. You can manage ad personalization in your Facebook settings. If you join the waitlist, we use your name, email and phone only to tell you about Eden Strong.</p>

        <h2 style={h2}>What stays private</h2>
        <p>Your journal, mood check-ins, Heart Work progress, prayer list, Glow Up routine, and progress photos are visible only to you. They are protected so that other members, and our own team, cannot read them through the app.</p>
        <p><strong>Shared on purpose:</strong> prayer requests you submit to “Pray for Others” and posts you make in Community are visible to other Eden Strong members. If you post a prayer request anonymously, your name is never shown to other members.</p>

        <h2 style={h2}>Who helps us run the app</h2>
        <p>We use trusted service providers to store data and run the app, including Supabase (database and sign-in), Netlify (hosting) and Stripe (payments; Stripe handles your card details, and we never see your full card number). When you search for a food, your search words are sent to the USDA FoodData Central service to find nutrition facts. These providers may only use your information to provide their services to us.</p>

        <h2 style={h2}>Health information</h2>
        <p>Eden Strong is for general wellness and spiritual encouragement. It isn’t medical advice and isn’t a substitute for a doctor or counselor. The information you log about your body, food, and mood stays in your account and is used only to show it back to you.</p>

        <h2 style={h2}>Deleting your information</h2>
        <p>You can delete your account at any time from <strong>Me → Delete my account</strong>. This permanently removes your account and everything tied to it, including your journal, check-ins, prayer list, workouts, meals, photos, and progress. You can also contact us and we’ll delete it for you.</p>

        <h2 style={h2}>Children</h2>
        <p>Eden Strong is meant for adults and isn’t directed to children under 13. If you believe a child has created an account, contact us and we’ll delete it.</p>

        <h2 style={h2}>Security</h2>
        <p>Your data is encrypted in transit and protected by access rules so each member can only reach their own private information. No system is perfectly secure, but we work to protect yours.</p>

        <h2 style={h2}>Changes</h2>
        <p>If we update this policy, we’ll change the date above and, for important changes, let you know in the app.</p>

        <h2 style={h2}>Contact</h2>
        <p>Questions about your privacy? Reach us at {contact}.</p>
      </div>
    </div>
  );
}

const h2 = { fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, margin: '28px 0 4px' };

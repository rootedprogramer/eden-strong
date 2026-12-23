import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COLORS, FONTS, SUPPORT_EMAIL } from '../brand/tokens';

// Answers to the questions people ask most, so they don't have to wait for a reply.
const link = (to, words) => <Link to={to} style={{ color: COLORS.gold }}>{words}</Link>;
const QUESTIONS = [
  ['How do I start?', <>Open your program and press Start program. Today’s workout and devotion will then be on your home page.</>],
  ['Can I change programs?', <>Yes. Open {link('/dashboard/program', 'Programs')}, choose another one and press Switch to this program. The new program starts at day 1.</>],
  ['What if I miss a day?', <>Pick up with today’s workout. You don’t need to start over.</>],
  ['Do I need a gym?', <>No. When you choose a program, look for At home.</>],
  ['Can I use this while pregnant or after having a baby?', <>Please talk with your doctor first. Our workouts are for general fitness and don’t replace medical advice. Stop if something hurts.</>],
  ['How do I cancel?', <>Go to {link('/dashboard/profile', 'your profile')} and press Manage membership. You keep access until the end of the month you’ve paid for.</>],
  ['How do I change my card?', <>Go to {link('/dashboard/profile', 'your profile')} and press Manage membership.</>],
  ['Can I get a refund?', <>We don’t refund partial months, because you can cancel anytime. If you were charged by mistake, tell us and we’ll make it right. The full details are in the {link('/terms', 'membership terms')}.</>],
  ['Will my founding price go up?', <>No. You keep it for as long as your membership stays active. If you cancel and come back later, you’ll pay the current price.</>],
  ['I forgot my password.', <>{link('/reset-password', 'Reset it here')} and we’ll email you a link.</>],
];

export default function Help() {
  const navigate = useNavigate();
  useEffect(() => { document.title = 'Help'; }, []);
  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink }}>
      <div style={{ maxWidth: 560, margin: '0 auto', padding: 'calc(env(safe-area-inset-top, 0px) + 28px) 22px 60px', fontFamily: FONTS.body }}>
        <button onClick={() => navigate(-1)} style={{ padding: '8px 0', background: 'none', border: 'none', fontFamily: FONTS.body, fontSize: 14, color: COLORS.gold, cursor: 'pointer' }}>← Back</button>
        <h1 style={{ fontFamily: FONTS.display, fontSize: 36, fontWeight: 600, margin: '10px 0 16px' }}>Help</h1>
        {QUESTIONS.map(([q, a]) => (
          <details key={q} style={{ borderTop: `1px solid ${COLORS.line}`, padding: '16px 0' }}>
            <summary style={{ fontSize: 16, fontWeight: 600, cursor: 'pointer', lineHeight: 1.4 }}>{q}</summary>
            <p style={{ margin: '10px 0 0', fontSize: 15, lineHeight: 1.6 }}>{a}</p>
          </details>
        ))}
        {SUPPORT_EMAIL && (
          <p style={{ borderTop: `1px solid ${COLORS.line}`, paddingTop: 18, margin: 0, fontSize: 15, lineHeight: 1.6 }}>
            Still stuck? Email <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: COLORS.gold }}>{SUPPORT_EMAIL}</a>.
          </p>
        )}
      </div>
    </div>
  );
}

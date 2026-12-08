import { COLORS, FONTS } from '../brand/tokens';
import { PRICES, useFoundingStatus } from '../lib/membership';

// The founding offer with the live spot counter. Falls back to the plain offer
// while the count loads (or if the database isn't set up yet).
export default function OfferCard({ compact = false, dark = false }) {
  const status = useFoundingStatus();
  const left = status?.left;
  const limit = status?.limit || 200;
  const soldOut = status && left === 0;
  const ink = dark ? '#FBF5F2' : COLORS.ink;
  const mute = dark ? '#EADDD6' : COLORS.mute;
  const accent = dark ? '#F0B9A8' : COLORS.gold;
  const pct = status ? Math.min(100, Math.round(((limit - left) / limit) * 100)) : 0;

  return (
    <div style={{ width: '100%', boxSizing: 'border-box', padding: compact ? '14px 16px' : '18px 20px', borderRadius: 18, border: `1px solid ${dark ? 'rgba(201,135,108,0.6)' : COLORS.line}`, background: dark ? 'rgba(255,255,255,0.06)' : COLORS.surface, textAlign: 'center' }}>
      <div style={{ fontFamily: FONTS.brand, fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: accent }}>
        {soldOut ? 'Membership' : 'Founding member offer'}
      </div>
      <div style={{ fontFamily: FONTS.display, fontSize: compact ? 26 : 32, fontWeight: 600, color: ink, marginTop: 6, lineHeight: 1.1 }}>
        {soldOut ? `$${PRICES.standard} a month` : `$${PRICES.founding} a month, for life`}
      </div>
      <div style={{ fontFamily: FONTS.body, fontSize: 13, color: mute, marginTop: 6, lineHeight: 1.5 }}>
        {soldOut
          ? 'All founding spots are taken.'
          : `The first ${limit} members keep $${PRICES.founding}/month as long as they stay. After that, it's $${PRICES.standard}.`}
      </div>
      {status && !soldOut && (
        <div style={{ marginTop: 12 }}>
          <div role="progressbar" aria-valuemin={0} aria-valuemax={limit} aria-valuenow={limit - left} aria-label="Founding spots taken" style={{ height: 6, borderRadius: 99, background: dark ? 'rgba(255,255,255,0.15)' : COLORS.line, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: accent }} />
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: ink, marginTop: 8 }}>
            {left} of {limit} founding spots left
          </div>
        </div>
      )}
    </div>
  );
}

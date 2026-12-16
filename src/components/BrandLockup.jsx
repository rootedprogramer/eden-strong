import { COLORS, FONTS, getEdition } from '../brand/tokens';
import Monogram from './Monogram';

// The full brand logo for brands without a logo image (Fidoryn, Everlasting
// Love): the monogram with the name and pillars under it, like the landing page.
export default function BrandLockup({ path }) {
  const edition = getEdition(path);
  if (!edition) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <Monogram letters={edition.monogram} size={68} color={COLORS.gold} title={edition.name} />
      <div style={{ marginTop: 14, fontFamily: FONTS.brand, fontSize: 28, fontWeight: 500, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.ink, lineHeight: 1.2 }}>
        {edition.name}
      </div>
      {edition.pillars && (
        <div style={{ marginTop: 6, fontFamily: FONTS.brand, fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: COLORS.mute }}>
          {edition.pillars}
        </div>
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { COLORS, FONTS, toneColor } from '../brand/tokens';
import Sprig from './Sprig';
import CardArt from './BrandArt';

// Large photo card with the title over the bottom of the image. Until a photo
// is added, it shows a solid block in one of the edition's colors with a
// faint sprig, so the page still looks finished.
export default function HomeTile({ title, sub, to, image, tone = 'ink', height = 210, art = 'feature', textInImage = false, aspect = null }) {
  // With aspect set, every tile on the page has the same shape (width / height)
  const box = aspect ? { aspectRatio: `${aspect} / 1` } : { height };
  const base = toneColor(tone);
  // Artwork that already shows the title: show the whole picture, no overlay
  if (image && textInImage) {
    return (
      <Link to={to} aria-label={sub ? `${title}: ${sub}` : title} style={{ display: 'block', position: 'relative', borderRadius: 22, overflow: 'hidden', background: base, ...(aspect ? box : {}) }}>
        <img src={image} alt="" style={aspect
          ? { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left center' }
          : { display: 'block', width: '100%', height: 'auto' }} />
      </Link>
    );
  }
  return (
    <Link
      to={to}
      style={{
        position: 'relative',
        display: 'block',
        ...box,
        borderRadius: 22,
        overflow: 'hidden',
        background: base,
        textDecoration: 'none',
      }}
    >
      {image ? (
        <img src={image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <CardArt kind={art} size={aspect ? 180 : height + 40} />
      )}
      {/* Darkens the bottom so white text stays readable over a photo */}
      {image && <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0) 70%)',
        }}
      />}
      <div style={{ position: 'absolute', left: aspect ? 20 : 22, right: aspect ? 20 : 22, bottom: aspect ? 16 : 20 }}>
        <div style={{ fontFamily: FONTS.display, fontSize: aspect ? 28 : 34, lineHeight: 1, color: '#fff', fontWeight: 500 }}>
          {title}
        </div>
        {sub && (
          <div style={{ fontFamily: FONTS.body, fontSize: aspect ? 12 : 13, color: 'rgba(255,255,255,0.9)', marginTop: aspect ? 6 : 8, maxWidth: aspect ? '62%' : undefined, lineHeight: 1.35, letterSpacing: '0.02em' }}>
            {sub}
          </div>
        )}
      </div>
    </Link>
  );
}

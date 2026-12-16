// The Eden Strong garden look: deep green gradients with soft sunlight
// coming through leaves, rose-gold accents, and hand-painted botanicals.

import { SITE_BRAND } from '../brand/site';

// Fidoryn and Everlasting Love share a few of these screens (prayer plans,
// the Prayer tab, onboarding). For them the same names give their own colors,
// the leaf light is left out, and the painted flowers and sprigs aren't shown.
const EDEN = {
  gradient: 'linear-gradient(165deg, #1B4430 0%, #0E2B1E 55%, #071E16 100%)',
  roseGold: 'linear-gradient(180deg, #F4C9B8 0%, #DE9C84 100%)',
  blush: 'linear-gradient(180deg, #FBF1EC 0%, #F6E2DA 100%)',
  button: 'linear-gradient(165deg, #1B4430 0%, #0B2419 100%)',
  cream: '#FBF5F2',
  creamText: '#EADDD6',
  roseText: '#F0B9A8', // script and labels on green
  roseLine: '#C9876C', // rose-gold lines
  accent: '#8F4A55', // deep rose text on blush
  bar: '#12301F', // progress and timer on blush
  ink: '#12301F',
};
const OTHER = {
  men: {
    gradient: 'linear-gradient(165deg, #2E2F2B 0%, #1C1D1B 55%, #0F0F0E 100%)',
    roseGold: 'linear-gradient(180deg, #ECE6DA 0%, #CFC5B3 100%)',
    blush: 'linear-gradient(180deg, #171817 0%, #0F0F0E 100%)',
    button: 'linear-gradient(165deg, #3A3B37 0%, #232421 100%)',
    cream: '#F2EDE4', creamText: '#CFC8BC', roseText: '#D8CFC0', roseLine: '#8A8272',
    accent: '#D8CFC0', bar: '#D8CFC0', ink: '#0F0F0E',
  },
  together: {
    gradient: 'linear-gradient(165deg, #3A4133 0%, #2E3328 55%, #1A1C18 100%)',
    roseGold: 'linear-gradient(180deg, #DDE0CB 0%, #B9BE9E 100%)',
    blush: 'linear-gradient(180deg, #1A1C18 0%, #121311 100%)',
    button: 'linear-gradient(165deg, #4B5141 0%, #2E3328 100%)',
    cream: '#F5F0E8', creamText: '#D6D0C4', roseText: '#B9BE9E', roseLine: '#7E846A',
    accent: '#B9BE9E', bar: '#B9BE9E', ink: '#121311',
  },
};

// The brand on screen right now (ThemeContext keeps it on <html data-brand>)
export function currentBrand() {
  const b = typeof document !== 'undefined' ? document.documentElement.dataset.brand : '';
  return b || SITE_BRAND || 'women';
}

// True on Eden Strong, where the full garden look (light, flowers, sprigs) shows
export function isGarden() {
  return currentBrand() === 'women';
}

const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const palette = () => OTHER[currentBrand()] || EDEN;

// Each value is read when a screen draws, so it always matches the brand
export const GARDEN = Object.defineProperties({ emblem: '/brand/eden-strong/emblem.jpg' }, {
  ...Object.fromEntries(Object.keys(EDEN).map((k) => [k, { enumerable: true, get: () => palette()[k] }])),
  flowers: { enumerable: true, get: () => (isGarden() ? '/brand/eden-strong/garden-flowers.webp' : BLANK) },
  sprig: { enumerable: true, get: () => (isGarden() ? '/brand/eden-strong/garden-sprig.webp' : BLANK) },
});

const LEAF = 'M0 0 C14 -16 40 -16 56 0 C40 16 14 16 0 0Z';
const RAYS = [18, 27, 36, 47, 58];
const SPOTS = [
  [0.12, 0.08, 14], [0.33, 0.05, 9], [0.58, 0.12, 18], [0.82, 0.06, 11], [0.22, 0.24, 16], [0.47, 0.3, 10],
  [0.7, 0.26, 20], [0.9, 0.36, 12], [0.1, 0.42, 9], [0.36, 0.48, 17], [0.62, 0.52, 8], [0.85, 0.58, 15],
  [0.18, 0.66, 12], [0.5, 0.7, 10], [0.75, 0.74, 13], [0.3, 0.1, 7],
];

// Soft sun through leaves. Fills its parent (which needs position: relative).
export function GardenLight({ strength = 1, id = 'g' }) {
  if (!isGarden()) return null;
  const W = 400, H = 800;
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
      <defs>
        <linearGradient id={`${id}-ray`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1D6" /><stop offset="1" stopColor="#FFF1D6" stopOpacity="0" /></linearGradient>
        <radialGradient id={`${id}-dot`}><stop offset="0" stopColor="#FFF3DC" /><stop offset="1" stopColor="#FFF3DC" stopOpacity="0" /></radialGradient>
        <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <ellipse cx="0" cy="0" rx={W * 0.95} ry={H * 0.5} fill={`url(#${id}-dot)`} opacity={0.16 * strength} />
      <g filter={`url(#${id}-soft)`}>
        {RAYS.map((deg, i) => {
          const a = (deg * Math.PI) / 180, s = ((2.2 + (i % 2)) * Math.PI) / 180, L = 1300, ox = -30, oy = -40;
          const p = (t) => `${(ox + L * Math.cos(t)).toFixed(0)},${(oy + L * Math.sin(t)).toFixed(0)}`;
          return <polygon key={deg} points={`${ox},${oy} ${p(a - s)} ${p(a + s)}`} fill={`url(#${id}-ray)`} opacity={(0.05 + 0.03 * (i % 3)) * strength} />;
        })}
        {SPOTS.map(([x, y, r], i) => (
          <ellipse key={i} cx={x * W} cy={y * H} rx={r} ry={r * 0.8} fill={`url(#${id}-dot)`} opacity={(0.08 + 0.1 * ((i * 7) % 10) / 10) * strength} />
        ))}
      </g>
      <g filter={`url(#${id}-shadow)`} fill="#020E08" opacity="0.28">
        {[[0.78, 0.02, 140, 1.3], [0.9, 0.08, 110, 1.1], [0.68, -0.01, 160, 1], [0.95, 0.15, 95, 0.9], [0.05, 0.55, -20, 1.2], [-0.02, 0.62, 10, 1]].map(([x, y, r, sc], i) => (
          <path key={i} d={LEAF} transform={`translate(${x * W} ${y * H}) rotate(${r}) scale(${sc})`} />
        ))}
      </g>
    </svg>
  );
}

// A green garden panel with sunlight. Children sit above the light.
export function GardenPanel({ children, style, flowers = false, flowerStyle, light = 1, id }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', background: GARDEN.gradient, color: GARDEN.cream, ...style }}>
      {light > 0 && <GardenLight strength={light} id={id} />}
      {flowers && isGarden() && <img src={GARDEN.flowers} alt="" aria-hidden="true" style={{ position: 'absolute', right: -100, bottom: -30, width: 260, height: 'auto', transform: 'rotate(-18deg)', pointerEvents: 'none', ...flowerStyle }} />}
      <div style={{ position: 'relative' }}>{children}</div>
    </div>
  );
}

// Leaf sprigs that peek in from the edges of a screen
export function Sprig({ side = 'right', style }) {
  if (!isGarden()) return null;
  const flip = side === 'right' ? 'scaleX(-1) ' : '';
  return <img src={GARDEN.sprig} alt="" aria-hidden="true" style={{ position: 'absolute', width: 110, height: 'auto', pointerEvents: 'none', transform: `${flip}rotate(-14deg)`, ...style }} />;
}

// Button styles. Spread them ({ ...roseGoldButton }) so the colors are read when drawn.
const BUTTON = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, minHeight: 54, padding: '0 22px',
  borderRadius: 999, border: 'none',
  fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 20, fontWeight: 600, textDecoration: 'none',
  cursor: 'pointer',
};
export const roseGoldButton = Object.defineProperties({ ...BUTTON, boxShadow: '0 6px 18px rgba(0,0,0,0.22)' }, {
  background: { enumerable: true, get: () => GARDEN.roseGold },
  color: { enumerable: true, get: () => GARDEN.ink },
});
export const greenButton = Object.defineProperties({ ...BUTTON, boxShadow: '0 6px 16px rgba(11,36,25,0.28)' }, {
  background: { enumerable: true, get: () => GARDEN.button },
  color: { enumerable: true, get: () => GARDEN.cream },
});

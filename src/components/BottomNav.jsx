import { NavLink } from 'react-router-dom';
import { Home, Apple, Sprout, LineChart, ListChecks, Dumbbell, HeartHandshake, User } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';
import { COLORS } from '../brand/tokens';

// Icon-only bottom nav: the shared Rooted Co pattern. Eden Strong is the
// exception: its garden design uses five labeled tabs (GARDEN_ITEMS).
// 5 tabs: Home, Nutrition, Community, Progress, Habits.
// Devotion and the workout program are one tap from Home (via its cards),
// not separate tabs — same pattern as the reference app's "Jump back in".
const ITEMS = [
  { to: '/dashboard', icon: Home },
  { to: '/dashboard/nutrition', icon: Apple },
  { to: '/dashboard/community', icon: Sprout },
  { to: '/dashboard/progress', icon: LineChart },
  { to: '/dashboard/habits', icon: ListChecks },
];

// Eden Strong: Today, Train, Nourish, Renew, Me (Progress, Habits and Community live on Me)
const GARDEN_ITEMS = [
  { to: '/dashboard', icon: Home, label: 'Today' },
  { to: '/dashboard/workout', icon: Dumbbell, label: 'Train' },
  { to: '/dashboard/nutrition', icon: Apple, label: 'Nourish' },
  { to: '/dashboard/mind', icon: HeartHandshake, label: 'Renew' },
  { to: '/dashboard/profile', icon: User, label: 'Me' },
];

export default function BottomNav() {
  const garden = useTheme().path === 'women';
  const items = garden ? GARDEN_ITEMS : ITEMS;
  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        zIndex: 5,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: garden ? '8px 0 calc(10px + env(safe-area-inset-bottom, 0px))' : '14px 0 calc(14px + env(safe-area-inset-bottom, 0px))',
        background: COLORS.bgWarm,
        borderTop: `1px solid ${COLORS.line}`,
      }}
    >
      {items.map(({ to, icon: Icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/dashboard'}
          aria-label={label}
          style={({ isActive }) => ({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 3,
            minWidth: 56,
            padding: label ? '4px 0' : 0,
            textDecoration: 'none',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 11,
            fontWeight: 600,
            color: isActive ? (garden ? COLORS.ink : COLORS.gold) : COLORS.mute,
          })}
        >
          <Icon size={22} strokeWidth={1.75} />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

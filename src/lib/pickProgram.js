// Turns the onboarding answers into one program, so nobody has to assign it.
//   place: 'home' | 'gym'   level: 'beginner' | 'experienced'   days: 3 to 6
// `programs` comes from loadPrograms(). Returns null if nothing fits.

// Seasons that always start gently, whatever level was picked
const GENTLE = ['postpartum', 'healing'];

// Too soon for a program: start with devotions and the doctor's okay
export const tooSoonToTrain = (path, detail) => path === 'postpartum' && detail === '0–6 weeks';

export function pickProgram(programs, { place, level, days, path }) {
  const key = place === 'home' ? 'home' : GENTLE.includes(path) ? 'beginner' : level || 'beginner';
  let options = (programs || []).filter((p) => p.level_key === key);
  if (!options.length) return null;
  // Never more days than she said yes to, unless every option has more
  const within = options.filter((p) => (p.days_per_week || 0) <= days);
  if (within.length) {
    const most = Math.max(...within.map((p) => p.days_per_week || 0));
    options = within.filter((p) => (p.days_per_week || 0) === most);
  } else {
    const least = Math.min(...options.map((p) => p.days_per_week || 0));
    options = options.filter((p) => (p.days_per_week || 0) === least);
  }
  return [...options].sort((a, b) => (a.sort_order ?? 999) - (b.sort_order ?? 999) || String(a.title).localeCompare(String(b.title)))[0];
}

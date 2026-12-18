// Calorie target: works out daily calories and protein, fat and carbs from
// height, weight, age, sex, activity and a weight goal.
//
// Calories burned at rest use the Mifflin-St Jeor equation, times an activity
// factor. Losing a pound a week takes about 500 fewer calories a day; gaining
// one takes about 500 more. Protein follows goal weight, fat is a share of
// calories, and carbs fill in the rest.

import { supabase } from './supabaseClient';

export const ACTIVITY = [
  { id: 'light', title: 'Lightly active', sub: 'Mostly sitting, little exercise', factor: 1.375 },
  { id: 'active', title: 'Active', sub: 'Exercise a few days a week', factor: 1.55 },
  { id: 'very', title: 'Very active', sub: 'Exercise almost every day', factor: 1.725 },
];

export const GOALS = [
  { id: 'lose', title: 'Lose weight' },
  { id: 'maintain', title: 'Maintain' },
  { id: 'gain', title: 'Gain muscle' },
  { id: 'unsure', title: "I'm not sure yet", sub: 'Start at maintenance and adjust as you go' },
];

export const LOSE_RATES = [0.5, 1, 1.5, 2];
export const GAIN_RATES = [0.25, 0.5];
export const RECOMMENDED = { lose: 1, gain: 0.25 };

export const LB_PER_KG = 2.20462;
export const CM_PER_IN = 2.54;
export const toKg = (lb) => lb / LB_PER_KG;
export const toCm = (ft, inch) => (ft * 12 + inch) * CM_PER_IN;
export const toFtIn = (cm) => { const t = Math.round(cm / CM_PER_IN); return [Math.floor(t / 12), t % 12]; };

// Lowest daily calories the app will suggest without a doctor's guidance
export const floorFor = (sex) => (sex === 'male' ? 1500 : 1200);

// Fastest weekly loss we offer at a weight: about 1% of body weight
export const maxLossRate = (lb) => Math.max(0.5, Math.floor(lb * 0.01 * 2) / 2);

export function bmr({ sex, lb, cm, ft, inch, age }) {
  if (cm == null) cm = toCm(ft, inch);
  const base = 10 * toKg(lb) + 6.25 * cm - 5 * age;
  return sex === 'male' ? base + 5 : base - 161;
}

export const MACRO_PRESETS = [
  { id: 'balanced', title: 'Balanced', fat: 0.25, proteinPerLb: 0.9 },
  { id: 'protein', title: 'Higher protein', fat: 0.25, proteinPerLb: 1.1 },
  { id: 'lowcarb', title: 'Lower carb', fat: 0.35, proteinPerLb: 1.0 },
];

// Protein, fat and carbs in grams for a calorie number
export function macrosForTarget(calories, refLb, preset = MACRO_PRESETS[0]) {
  let protein = Math.round(refLb * preset.proteinPerLb);
  protein = Math.min(protein, Math.round((calories * 0.4) / 4)); // no more than 40% of calories
  const fat = Math.round((calories * preset.fat) / 9);
  let carbs = Math.round((calories - protein * 4 - fat * 9) / 4);
  if (carbs < 50) { // keep some carbs: take it back from protein
    protein = Math.max(0, protein - Math.ceil((50 - carbs) * 4 / 4));
    carbs = Math.round((calories - protein * 4 - fat * 9) / 4);
  }
  return { protein, fat, carbs };
}

// Everything the result screen shows, from the answers
export function computeTarget(t) {
  const act = ACTIVITY.find((a) => a.id === t.activity) || ACTIVITY[0];
  const rest = bmr(t);
  const burn = rest * act.factor;
  const goal = t.goal === 'unsure' ? 'maintain' : t.goal;
  const rate = goal === 'maintain' ? 0 : Number(t.rate) || 0;
  const change = goal === 'lose' ? -rate * 500 : goal === 'gain' ? rate * 500 : 0;
  const floor = floorFor(t.sex);
  const raw = Math.round((burn + change) / 5) * 5;
  const calories = Math.max(floor, raw);
  const goalLb = goal === 'maintain' ? t.lb : Number(t.goalLb) || t.lb;
  const refLb = goal === 'gain' ? goalLb : Math.min(t.lb, goalLb);
  const weeks = rate ? Math.abs(t.lb - goalLb) / rate : 0;
  const goalDate = weeks ? new Date(Date.now() + weeks * 7 * 86400000) : null;
  return {
    rest: Math.round(rest),
    burn: Math.round(burn),
    change: Math.round(change),
    calories,
    floored: raw < floor,
    goal,
    goalLb,
    refLb,
    weeks: Math.ceil(weeks),
    goalDate,
  };
}

// Bigger steps for bigger numbers so a slider stays easy to use
export const fmtDate = (d) => d?.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

// Library meal plans closest to a target, for this member's edition
export function matchPlans(plans, calories, protein, editionId) {
  const want = editionId === 'women' ? ['her'] : editionId === 'men' ? ['him'] : ['her', 'him'];
  return (plans || [])
    .filter((p) => p.calories && (!p.audience || want.includes(p.audience)))
    .map((p) => {
      const pMid = p.protein_min != null && p.protein_max != null ? (p.protein_min + p.protein_max) / 2 : protein;
      return { ...p, score: Math.abs(p.calories - calories) + Math.abs(pMid - protein) * 2 };
    })
    .sort((a, b) => a.score - b.score)
    .slice(0, 3);
}

/* ───────────── Saving ───────────── */

const LOCAL = 'es-calorie-target';

// The answers live on the nutrition goal row (target column) and in this browser as a backup
export async function loadTarget(uid) {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(LOCAL) || 'null'); } catch { /* private mode */ }
  if (!uid) return saved;
  const { data, error } = await supabase.from('nutrition_goals').select('target').eq('user_id', uid).maybeSingle();
  if (!error && data?.target) return data.target;
  return saved;
}

export async function saveTarget(uid, answers, numbers) {
  const target = { ...answers, startDate: answers.startDate || new Date().toISOString().slice(0, 10) };
  try { localStorage.setItem(LOCAL, JSON.stringify(target)); } catch { /* private mode */ }
  const { calories, protein, fat, carbs } = numbers;
  const pct = (g, per) => Math.round((g * per * 100) / calories);
  const row = {
    user_id: uid, calories, protein, fat, carbs,
    protein_pct: pct(protein, 4), fat_pct: pct(fat, 9), carbs_pct: 100 - pct(protein, 4) - pct(fat, 9),
  };
  let { error } = await supabase.from('nutrition_goals').upsert({ ...row, target }, { onConflict: 'user_id' });
  // Before supabase/calorie_target.sql is run there's no target column: save the numbers anyway
  if (error && /target/.test(error.message || '')) ({ error } = await supabase.from('nutrition_goals').upsert(row, { onConflict: 'user_id' }));
  return { error, target };
}

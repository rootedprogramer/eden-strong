import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { Armchair, ChevronLeft, ChevronRight, CircleHelp, Dumbbell, Flame, Footprints, Minus, Plus, Scale, SlidersHorizontal, Zap } from 'lucide-react';
import { COLORS, FONTS, tint } from '../../brand/tokens';
import { supabase } from '../../lib/supabaseClient';
import { loadLibrary, proteinRange } from '../../lib/mealPlans';
import {
  ACTIVITY, GAIN_RATES, LOSE_RATES, MACRO_PRESETS, RECOMMENDED, computeTarget, floorFor, fmtDate,
  loadTarget, macrosForTarget, matchPlans, maxLossRate, saveTarget, toCm, toFtIn,
} from '../../lib/target';

// Calorie target, step by step: your body, activity, goal, then pace.
// The result shows today's and goal weight side by side, the daily target,
// and meal plans that fit it. Everything on the result can be adjusted live.

const STEPS = ['metrics', 'activity', 'goal', 'weekly', 'result'];
const MACRO_COLORS = { protein: '#E58BD6', fat: '#E9C46A', carbs: '#A78BFA' };

export default function NutritionTarget() {
  const { edition, profile } = useOutletContext() || {};
  const navigate = useNavigate();
  const [uid, setUid] = useState(null);
  const [step, setStep] = useState(null);
  const [plans, setPlans] = useState([]);
  const [units, setUnits] = useState('imperial');
  const [a, setA] = useState({
    sex: edition?.id === 'men' ? 'male' : 'female',
    ft: 5, inch: edition?.id === 'men' ? 10 : 5, lb: edition?.id === 'men' ? 190 : 160, age: 32,
    activity: 'active', goal: 'lose', goalLb: null, rate: 1, preset: 'balanced', calories: null,
  });
  const set = (patch) => setA((x) => ({ ...x, ...patch }));

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      const id = data?.user?.id || null;
      setUid(id);
      const saved = await loadTarget(id);
      if (saved?.lb) { setA((x) => ({ ...x, ...saved })); if (saved.units) setUnits(saved.units); setStep('result'); }
      else setStep('metrics');
      loadLibrary().then(setPlans).catch(() => {});
    })();
  }, []);

  if (!step) return <div style={{ padding: 24, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>Loading…</div>;

  const i = STEPS.indexOf(step);
  const go = (s) => { setStep(s); window.scrollTo(0, 0); };
  const back = () => (i > 0 && step !== 'result' ? go(STEPS[i - 1]) : navigate('/dashboard/nutrition'));
  const postpartum = profile?.path === 'postpartum';

  return (
    <div style={{ padding: '14px 20px 40px', maxWidth: 560, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', minHeight: 44 }}>
        <button onClick={back} aria-label="Back" style={iconBtn}><ChevronLeft size={24} color={COLORS.gold} /></button>
        {i >= 1 && i <= 3 && (
          <div aria-hidden="true" style={{ display: 'flex', gap: 6, margin: '0 auto', paddingRight: 44 }}>
            {[1, 2, 3].map((n) => <span key={n} style={{ width: 30, height: 4, borderRadius: 2, background: n <= i ? COLORS.gold : COLORS.line }} />)}
          </div>
        )}
      </div>

      {step === 'metrics' && <Metrics a={a} set={set} units={units} setUnits={setUnits} onNext={() => go('activity')} />}
      {step === 'activity' && (
        <Choice title="How active are you right now?" value={a.activity} onPick={(v) => set({ activity: v })} onNext={() => go('goal')}
          options={ACTIVITY.map((x) => ({ ...x, icon: { light: Armchair, active: Footprints, very: Zap }[x.id] }))} />
      )}
      {step === 'goal' && (
        <Choice title="What goal do you have in mind?" value={a.goal}
          onPick={(v) => set({ goal: v, rate: v === 'gain' ? RECOMMENDED.gain : v === 'lose' ? Math.min(a.rate || 1, maxLossRate(a.lb)) : a.rate, goalLb: null })}
          onNext={() => go(a.goal === 'lose' || a.goal === 'gain' ? 'weekly' : 'result')}
          options={[
            { id: 'lose', title: 'Lose weight', icon: Flame },
            { id: 'maintain', title: 'Maintain', icon: Scale },
            { id: 'gain', title: 'Gain muscle', icon: Dumbbell },
            { id: 'unsure', title: "I'm not sure yet", sub: 'Start at maintenance and adjust as you go', icon: CircleHelp },
          ]} />
      )}
      {step === 'weekly' && <Weekly a={a} set={set} units={units} postpartum={postpartum} onNext={() => go('result')} />}
      {step === 'result' && (
        <Result a={a} set={set} units={units} uid={uid} plans={plans} edition={edition} postpartum={postpartum}
          onRestart={() => go('metrics')} onSaved={() => navigate('/dashboard/nutrition')} />
      )}
    </div>
  );
}

/* ───────────── Step 1: your body ───────────── */

function Metrics({ a, set, units, setUnits, onNext }) {
  const metric = units === 'metric';
  const cm = Math.round(toCm(a.ft, a.inch));
  const kg = Math.round(a.lb / 2.20462 * 10) / 10;
  const ok = a.lb >= 80 && a.lb <= 600 && a.age >= 16 && a.age <= 90 && cm >= 120 && cm <= 230;
  return (
    <>
      <h1 style={h1}>Your body</h1>
      <p style={lead}>This is how your calories are worked out. Only you can see it.</p>
      <Segmented value={units} onChange={setUnits} options={[['imperial', 'Imperial'], ['metric', 'Metric']]} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
        <Row label="Sex">
          <Segmented small value={a.sex} onChange={(v) => set({ sex: v })} options={[['female', 'Female'], ['male', 'Male']]} />
        </Row>
        <Row label="Age"><Stepper value={a.age} min={16} max={90} onChange={(v) => set({ age: v })} unit="yrs" /></Row>
        {metric ? (
          <Row label="Height"><Stepper value={cm} min={120} max={230} onChange={(v) => { const [ft, inch] = toFtIn(v); set({ ft, inch }); }} unit="cm" /></Row>
        ) : (
          <Row label="Height">
            <div style={{ display: 'flex', gap: 8 }}>
              <Stepper value={a.ft} min={4} max={7} onChange={(v) => set({ ft: v })} unit="ft" />
              <Stepper value={a.inch} min={0} max={11} onChange={(v) => set({ inch: v })} unit="in" />
            </div>
          </Row>
        )}
        <Row label="Weight">
          {metric
            ? <Stepper value={kg} min={36} max={270} step={0.5} onChange={(v) => set({ lb: Math.round(v * 2.20462) })} unit="kg" />
            : <Stepper value={a.lb} min={80} max={600} onChange={(v) => set({ lb: v })} unit="lb" />}
        </Row>
      </div>
      <button onClick={onNext} disabled={!ok} style={{ ...primary, opacity: ok ? 1 : 0.5 }}>Continue</button>
    </>
  );
}

/* ───────────── Steps 2 and 3: pick one ───────────── */

function Choice({ title, options, value, onPick, onNext }) {
  return (
    <>
      <h1 style={h1}>{title}</h1>
      <div role="radiogroup" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
        {options.map(({ id, title: t, sub, icon: Icon }) => {
          const on = value === id;
          return (
            <button key={id} role="radio" aria-checked={on} onClick={() => onPick(id)}
              style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 18px', minHeight: 84, borderRadius: 18, cursor: 'pointer', textAlign: 'left',
                background: COLORS.surface, border: `1.5px solid ${on ? COLORS.gold : COLORS.line}` }}>
              <span style={{ width: 52, height: 52, flex: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? COLORS.gold : tint(COLORS.ink, 10) }}>
                <Icon size={24} color={on ? COLORS.bg : COLORS.mute} />
              </span>
              <span>
                <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 17, fontWeight: 700, color: COLORS.ink }}>{t}</span>
                {sub && <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute, marginTop: 3 }}>{sub}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <button onClick={onNext} disabled={!value} style={primary}>Continue</button>
    </>
  );
}

/* ───────────── Step 4: goal weight and pace ───────────── */

function Weekly({ a, set, units, postpartum, onNext }) {
  const lose = a.goal === 'lose';
  const lo = lose ? Math.round(a.lb * 0.65) : a.lb + 1;
  const hi = lose ? a.lb - 1 : Math.round(a.lb * 1.25);
  const goalLb = a.goalLb ?? (lose ? Math.max(lo, a.lb - Math.round(a.lb * 0.1)) : Math.min(hi, a.lb + 10));
  const maxRate = postpartum ? 1 : maxLossRate(a.lb);
  const rates = lose ? LOSE_RATES : GAIN_RATES;
  useEffect(() => { if (a.goalLb == null) set({ goalLb }); }, []);
  return (
    <>
      <h1 style={h1}>Your goal</h1>
      <h2 style={h2}>What's your goal weight?</h2>
      <WeightSlider lb={goalLb} min={lo} max={hi} units={units} onChange={(v) => set({ goalLb: v })} />
      <h2 style={{ ...h2, marginTop: 26 }}>How fast?</h2>
      <div role="radiogroup" style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10 }}>
        {rates.map((r) => {
          const tooFast = lose && r > maxRate;
          const on = a.rate === r;
          const rec = r === RECOMMENDED[a.goal];
          return (
            <button key={r} role="radio" aria-checked={on} disabled={tooFast} onClick={() => set({ rate: r })}
              style={{ padding: '15px 18px', borderRadius: 16, textAlign: 'left', cursor: tooFast ? 'default' : 'pointer', background: COLORS.surface,
                border: `1.5px solid ${on ? COLORS.gold : COLORS.line}`, opacity: tooFast ? 0.45 : 1, fontFamily: FONTS.body, fontSize: 16, color: COLORS.ink, fontWeight: on ? 700 : 500 }}>
              {lose ? 'Lose' : 'Gain'} {units === 'metric' ? `${Math.round(r / 2.20462 * 100) / 100} kg` : `${r} lb`} a week{rec ? ' (recommended)' : ''}
              {tooFast && <span style={{ display: 'block', fontSize: 12, fontWeight: 500, color: COLORS.mute, marginTop: 2 }}>{postpartum ? 'Gentler is better while your body recovers' : 'Faster than is healthy at your weight'}</span>}
            </button>
          );
        })}
      </div>
      <button onClick={onNext} style={primary}>See my target</button>
    </>
  );
}

/* ───────────── Result ───────────── */

function Result({ a, set, units, uid, plans, edition, postpartum, onRestart, onSaved }) {
  const t = useMemo(() => computeTarget(a), [a]);
  const [customize, setCustomize] = useState(false);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const preset = MACRO_PRESETS.find((p) => p.id === a.preset) || MACRO_PRESETS[0];
  const calories = a.calories ? Math.max(floorFor(a.sex), a.calories) : t.calories;
  const m = macrosForTarget(calories, t.refLb, preset);
  const fit = matchPlans(plans, calories, m.protein, edition?.id);
  const w = (lb) => units === 'metric' ? `${Math.round(lb / 2.20462)}` : `${Math.round(lb)}`;
  const wu = units === 'metric' ? 'kg' : 'lb';
  const today = new Date();
  const moving = t.goal === 'lose' || t.goal === 'gain';

  const save = async () => {
    setSaving(true); setMsg('');
    const { error } = await saveTarget(uid, { ...a, units }, { calories, ...m });
    setSaving(false);
    if (error) return setMsg('That didn’t save. Check your connection and try again.');
    onSaved();
  };

  return (
    <>
      {/* Today and goal, side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'end', gap: 6, marginTop: 4 }}>
        <Figure lb={a.lb} cm={toCm(a.ft, a.inch)} sex={a.sex} label="Today" big={w(a.lb)} unit={wu} date={fmtDate(today)} />
        <span style={{ paddingBottom: 30, fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, textAlign: 'center' }}>{moving && t.weeks ? `${t.weeks} wk` : ''}</span>
        <Figure lb={t.goalLb} cm={toCm(a.ft, a.inch)} sex={a.sex} label="Goal" big={w(t.goalLb)} unit={wu} date={moving ? fmtDate(t.goalDate) : 'Keep it steady'} accent />
      </div>

      {/* Daily target */}
      <section style={{ ...card, marginTop: 18 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0, fontFamily: FONTS.body, fontSize: 15, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: COLORS.ink }}>Your daily target</h2>
          <button onClick={() => setCustomize(!customize)} aria-expanded={customize} style={{ ...link, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <SlidersHorizontal size={15} /> {customize ? 'Done' : 'Customize'}
          </button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 16 }}>
          <MacroRing calories={calories} m={m} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[['protein', 'Protein'], ['fat', 'Fat'], ['carbs', 'Carbs']].map(([k, label]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.body, fontSize: 17 }}>
                <span style={{ color: MACRO_COLORS[k], fontWeight: 700 }}>{label}</span>
                <span style={{ color: COLORS.ink, fontWeight: 700 }}>{m[k]} <span style={{ color: COLORS.mute, fontWeight: 500 }}>g</span></span>
              </div>
            ))}
          </div>
        </div>

        {customize && (
          <div style={{ marginTop: 18, paddingTop: 16, borderTop: `1px solid ${COLORS.line}` }}>
            <Slider label="Calories a day" value={calories} min={floorFor(a.sex)} max={Math.round((t.burn + 800) / 50) * 50} step={25}
              show={(v) => v.toLocaleString()} onChange={(v) => set({ calories: v })} />
            {a.calories && <button onClick={() => set({ calories: null })} style={{ ...link, marginTop: 6 }}>Use the suggested {t.calories.toLocaleString()}</button>}
            {moving && (
              <div style={{ marginTop: 14 }}>
                <Slider label="Goal weight" value={t.goalLb}
                  min={t.goal === 'lose' ? Math.round(a.lb * 0.65) : a.lb + 1} max={t.goal === 'lose' ? a.lb - 1 : Math.round(a.lb * 1.25)}
                  show={(v) => `${w(v)} ${wu}`} onChange={(v) => set({ goalLb: v })} />
              </div>
            )}
            <div style={{ fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.mute, marginTop: 14 }}>Balance</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
              {MACRO_PRESETS.map((p) => (
                <button key={p.id} onClick={() => set({ preset: p.id })} aria-pressed={a.preset === p.id} style={chip(a.preset === p.id)}>{p.title}</button>
              ))}
            </div>
          </div>
        )}

        <p style={{ ...note, marginTop: 16 }}>
          {t.goal === 'lose' && `You burn about ${t.burn.toLocaleString()} calories a day. Eating around ${calories.toLocaleString()} gives a steady deficit, while protein protects your muscle and keeps you full.`}
          {t.goal === 'gain' && `You burn about ${t.burn.toLocaleString()} calories a day. A small surplus with plenty of protein builds muscle without adding much fat.`}
          {t.goal === 'maintain' && `You burn about ${t.burn.toLocaleString()} calories a day. Eating about that much keeps your weight steady while you get stronger.`}
        </p>
        {t.floored && !a.calories && <p style={note}>We kept you at {floorFor(a.sex).toLocaleString()} calories, the least we suggest without a doctor’s guidance. Your goal will take a little longer.</p>}
        {postpartum && <p style={note}>Pregnant or nursing? Talk with your doctor before cutting calories. Nursing usually needs about 300 to 500 more a day.</p>}
      </section>

      <button onClick={save} disabled={saving} style={primary}>{saving ? 'Saving…' : 'Use this as my daily goal'}</button>
      {msg && <p role="alert" style={{ ...note, color: '#C0574F', textAlign: 'center' }}>{msg}</p>}
      <button onClick={onRestart} style={{ ...primary, marginTop: 10, background: 'transparent', color: COLORS.ink, border: `1px solid ${COLORS.line}` }}>Change goal</button>

      {/* Meal plans that fit */}
      {fit.length > 0 && (
        <section style={{ marginTop: 26 }}>
          <h2 style={{ ...h2, marginTop: 0 }}>Meal plans for your target</h2>
          <p style={{ ...note, marginTop: 4 }}>Full weeks of meals already portioned close to {calories.toLocaleString()} calories.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
            {fit.map((p) => (
              <Link key={p.id} to={`/dashboard/nutrition/meal-plans/${p.id}`} style={{ ...card, display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none', padding: 16 }}>
                <span style={{ flex: 1 }}>
                  <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 16, fontWeight: 700, color: COLORS.ink }}>{p.calories.toLocaleString()} calories</span>
                  <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, marginTop: 2 }}>
                    {proteinRange(p)}{edition?.id === 'together' ? ` · For ${p.audience === 'him' ? 'him' : 'her'}` : ''}
                  </span>
                </span>
                <ChevronRight size={18} color={COLORS.mute} />
              </Link>
            ))}
          </div>
        </section>
      )}

      <details style={{ marginTop: 22 }}>
        <summary style={{ ...link, cursor: 'pointer' }}>How this is worked out</summary>
        <p style={note}>At rest your body uses about {t.rest.toLocaleString()} calories a day (Mifflin-St Jeor). Your activity brings that to {t.burn.toLocaleString()}.
          {t.change ? ` ${t.change < 0 ? 'Losing' : 'Gaining'} ${a.rate} lb a week takes about ${Math.abs(t.change)} ${t.change < 0 ? 'fewer' : 'more'} calories a day.` : ''} Protein follows your goal weight, fat is about a quarter of your calories, and carbs fill in the rest.
          This is a starting point, not medical advice. Check in every two weeks and adjust.</p>
      </details>
    </>
  );
}

/* ───────────── Pieces ───────────── */

// A simple figure whose build follows height and weight, so the goal figure changes as you adjust it
function Figure({ lb, cm, sex, label, big, unit, date, accent }) {
  const bmi = (lb / 2.20462) / ((cm / 100) ** 2);
  const k = Math.max(0.8, Math.min(1.55, 0.6 + bmi * 0.018)); // how full the build is
  const male = sex === 'male';
  const cx = 60;
  const sh = male ? 21 + 3 * k : 17 + 3 * k;     // half shoulder width
  const ch = male ? 17 * k : 14 * k + 1;         // half chest
  const ws = male ? 15 * k : 11.5 * k + 1;       // half waist
  const hp = male ? 15.5 * k : 17 * k + 1;       // half hips
  const th = (male ? 7.5 : 8.5) * k;             // thigh half width
  const ar = 3.6 + 1.6 * k;                      // arm half width
  const torso = `M${cx - 7} 40 C${cx - 10} 44 ${cx - sh + 3} 43 ${cx - sh} 49 C${cx - ch} 60 ${cx - ws} 72 ${cx - ws} 82 C${cx - ws} 92 ${cx - hp} 98 ${cx - hp} 108 L${cx + hp} 108 C${cx + hp} 98 ${cx + ws} 92 ${cx + ws} 82 C${cx + ws} 72 ${cx + ch} 60 ${cx + sh} 49 C${cx + sh - 3} 43 ${cx + 10} 44 ${cx + 7} 40 Z`;
  const leg = (s) => { const x0 = cx + s * (hp - th); return `M${x0 - th} 106 L${x0 + th} 106 L${x0 + s * 1 + 4} 174 L${x0 + s * 1 - 4} 174 Z`; };
  const arm = (s) => { const x0 = cx + s * (sh - 1); const x1 = cx + s * (hp + ar + 3); return `M${x0 - ar} 50 L${x0 + ar} 50 L${x1 + ar * 0.6} 104 L${x1 - ar * 0.6} 104 Z`; };
  const color = accent ? COLORS.gold : COLORS.mute;
  const fill = `url(#grid-${label})`;
  const part = { fill, stroke: color, strokeWidth: 1.2, strokeLinejoin: 'round' };
  return (
    <div style={{ textAlign: accent ? 'right' : 'left' }}>
      <svg viewBox="0 0 120 184" width="100%" style={{ maxHeight: 210, display: 'block' }} role="img" aria-label={`${label}: ${big} ${unit}`}>
        <defs>
          <pattern id={`grid-${label}`} width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" fill="none" stroke={color} strokeOpacity="0.32" strokeWidth="0.5" /></pattern>
        </defs>
        <path d={arm(-1)} {...part} />
        <path d={arm(1)} {...part} />
        <path d={leg(-1)} {...part} />
        <path d={leg(1)} {...part} />
        <path d={torso} {...part} />
        <rect x={cx - 4.5} y="32" width="9" height="10" {...part} />
        <ellipse cx={cx} cy="22" rx="10" ry="12" {...part} />
      </svg>
      <span style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 8, background: tint(COLORS.ink, 10), fontFamily: FONTS.body, fontSize: 11, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.mute }}>{label}</span>
      <div style={{ fontFamily: FONTS.body, fontSize: 34, fontWeight: 800, lineHeight: 1.1, marginTop: 6, color: accent ? COLORS.gold : COLORS.ink }}>
        {big}<span style={{ fontSize: 18, fontWeight: 600 }}> {unit}</span>
      </div>
      <div style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, marginTop: 2 }}>{date}</div>
    </div>
  );
}

// Calories in the middle; the ring is split by where the calories come from
function MacroRing({ calories, m }) {
  const parts = [['protein', m.protein * 4], ['carbs', m.carbs * 4], ['fat', m.fat * 9]];
  const total = parts.reduce((s, [, v]) => s + v, 0) || 1;
  const R = 46, C = 2 * Math.PI * R, gap = 4;
  let at = 0;
  return (
    <svg width="124" height="124" viewBox="0 0 124 124" role="img" aria-label={`${calories} calories a day`} style={{ flex: 'none' }}>
      <g transform="rotate(-90 62 62)">
        {parts.map(([k, v]) => {
          const len = (v / total) * C;
          const el = <circle key={k} cx="62" cy="62" r={R} fill="none" stroke={MACRO_COLORS[k]} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={`${Math.max(0, len - gap)} ${C}`} strokeDashoffset={-at} style={{ transition: 'stroke-dasharray .3s, stroke-dashoffset .3s' }} />;
          at += len;
          return el;
        })}
      </g>
      <text x="62" y="62" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontSize="22" fontWeight="800" fill={COLORS.ink}>{calories.toLocaleString()}</text>
      <text x="62" y="80" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontSize="12" fill={COLORS.mute}>cal a day</text>
    </svg>
  );
}

function WeightSlider({ lb, min, max, units, onChange }) {
  const metric = units === 'metric';
  return (
    <div style={{ ...card, marginTop: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: FONTS.body, fontSize: 16, color: COLORS.ink }}>Goal weight</span>
        <Stepper value={metric ? Math.round(lb / 2.20462) : lb} min={metric ? Math.round(min / 2.20462) : min} max={metric ? Math.round(max / 2.20462) : max}
          onChange={(v) => onChange(metric ? Math.round(v * 2.20462) : v)} unit={metric ? 'kg' : 'lb'} />
      </div>
      <input type="range" min={min} max={max} value={lb} onChange={(e) => onChange(Number(e.target.value))} aria-label="Goal weight" style={{ width: '100%', marginTop: 12, accentColor: COLORS.gold }} />
    </div>
  );
}

function Slider({ label, value, min, max, step = 1, show, onChange }) {
  return (
    <label style={{ display: 'block' }}>
      <span style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute }}>
        <span>{label}</span><b style={{ color: COLORS.ink }}>{show(value)}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={Math.min(max, Math.max(min, value))} onChange={(e) => onChange(Number(e.target.value))} style={{ width: '100%', marginTop: 8, accentColor: COLORS.gold }} />
    </label>
  );
}

function Stepper({ value, min, max, step = 1, unit, onChange }) {
  const clamp = (v) => Math.min(max, Math.max(min, Math.round(v / step) * step));
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <button onClick={() => onChange(clamp(value - step))} aria-label={`Less ${unit}`} style={stepBtn}><Minus size={16} /></button>
      <input inputMode="decimal" value={value} aria-label={unit}
        onChange={(e) => { const v = Number(e.target.value); if (!Number.isNaN(v)) onChange(v); }}
        onBlur={(e) => onChange(clamp(Number(e.target.value) || min))}
        style={{ width: 56, padding: '8px 4px', textAlign: 'center', borderRadius: 10, border: `1px solid ${COLORS.line}`, background: COLORS.bg, color: COLORS.gold, fontFamily: FONTS.body, fontSize: 18, fontWeight: 800 }} />
      <span style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, minWidth: 18 }}>{unit}</span>
      <button onClick={() => onChange(clamp(value + step))} aria-label={`More ${unit}`} style={stepBtn}><Plus size={16} /></button>
    </span>
  );
}

function Row({ label, children }) {
  return (
    <div style={{ ...card, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: '14px 16px', flexWrap: 'wrap' }}>
      <span style={{ fontFamily: FONTS.body, fontSize: 17, color: COLORS.ink }}>{label}</span>
      {children}
    </div>
  );
}

function Segmented({ value, onChange, options, small }) {
  return (
    <div role="radiogroup" style={{ display: 'flex', width: 'fit-content', margin: small ? 0 : '16px auto 0', padding: 4, borderRadius: 999, background: COLORS.surface, border: `1px solid ${COLORS.line}` }}>
      {options.map(([v, label]) => (
        <button key={v} role="radio" aria-checked={value === v} onClick={() => onChange(v)}
          style={{ padding: small ? '8px 14px' : '10px 22px', minHeight: 40, borderRadius: 999, border: 'none', cursor: 'pointer', background: value === v ? COLORS.ink : 'transparent', color: value === v ? COLORS.bg : COLORS.ink, fontFamily: FONTS.body, fontSize: 15, fontWeight: 700 }}>
          {label}
        </button>
      ))}
    </div>
  );
}

const h1 = { margin: '10px 0 0', fontFamily: FONTS.body, fontSize: 28, fontWeight: 800, lineHeight: 1.2, color: COLORS.ink };
const h2 = { margin: '20px 0 0', fontFamily: FONTS.body, fontSize: 18, fontWeight: 700, color: COLORS.ink };
const lead = { margin: '8px 0 0', fontFamily: FONTS.body, fontSize: 15, color: COLORS.mute, lineHeight: 1.5 };
const note = { margin: '10px 0 0', fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute, lineHeight: 1.6 };
const card = { padding: 18, borderRadius: 18, background: COLORS.surface, border: `1px solid ${COLORS.line}` };
const primary = { display: 'block', width: '100%', minHeight: 54, marginTop: 24, borderRadius: 999, border: 'none', background: COLORS.gold, color: COLORS.bg, fontFamily: FONTS.body, fontSize: 17, fontWeight: 800, cursor: 'pointer' };
const link = { padding: 0, border: 'none', background: 'none', color: COLORS.gold, fontFamily: FONTS.body, fontSize: 15, fontWeight: 700, cursor: 'pointer' };
const iconBtn = { width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'none', cursor: 'pointer', padding: 0 };
const stepBtn = { width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: `1px solid ${COLORS.line}`, background: 'transparent', color: COLORS.ink, cursor: 'pointer' };
const chip = (on) => ({ padding: '8px 14px', minHeight: 40, borderRadius: 999, cursor: 'pointer', fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, border: `1px solid ${on ? COLORS.gold : COLORS.line}`, background: on ? tint(COLORS.gold, 18) : 'transparent', color: COLORS.ink });

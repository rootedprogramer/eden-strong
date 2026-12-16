import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import { COLORS, FONTS } from '../../brand/tokens';
import { GARDEN, GardenLight, GardenPanel, Sprig, greenButton, roseGoldButton } from '../../components/Garden';
import { plansFor, planOf } from '../../lib/prayerPlans';
import { ding, primeDing } from '../../lib/ding';

// Swipeable plan cards, used on the Prayer side of Devotions
export function PrayerPlansCarousel() {
  const { edition } = useOutletContext() || {};
  const PRAYER_PLANS = plansFor(edition?.id);
  return (
    <section style={{ marginTop: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, color: COLORS.ink }}>Prayer plans</h2>
        <span style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute }}>{PRAYER_PLANS.length} plans</span>
      </div>
      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '12px -20px 0', padding: '0 20px 6px' }}>
        {PRAYER_PLANS.map((p, i) => (
          <Link key={p.id} to={`/dashboard/devotion/plan/${p.id}`} style={{ flex: '0 0 250px', scrollSnapAlign: 'start', textDecoration: 'none', borderRadius: 24, overflow: 'hidden' }}>
            <GardenPanel id={`plan-${p.id}`} light={0.9} style={{ height: 210, borderRadius: 24 }}>
              <div style={{ height: 210, position: 'relative' }}>
                {i % 2 === 0 ? (
                  <>
                    <svg aria-hidden="true" width="250" height="210" viewBox="0 0 250 210" style={{ position: 'absolute', inset: 0 }}>
                      <path d="M75 150 V70 A50 50 0 0 1 175 70 V150" fill="none" stroke={GARDEN.roseLine} strokeWidth="1.2" />
                      <g stroke={GARDEN.roseLine} strokeWidth="0.8" opacity="0.8"><path d="M125 62 L95 32" /><path d="M125 62 L155 32" /><path d="M125 62 L82 60" /><path d="M125 62 L168 60" /><path d="M125 62 L125 24" /></g>
                      <path d="M125 40 V120 M110 62 H140" stroke={GARDEN.roseText} strokeWidth="4" strokeLinecap="round" />
                    </svg>
                    <img src={GARDEN.flowers} alt="" aria-hidden="true" style={{ position: 'absolute', left: 30, top: 96, width: 190, height: 'auto' }} />
                  </>
                ) : (
                  <img src={GARDEN.sprig} alt="" aria-hidden="true" style={{ position: 'absolute', left: 70, top: 6, width: 100, height: 'auto', transform: 'rotate(-20deg)' }} />
                )}
                <span style={{ position: 'absolute', left: 16, right: 16, bottom: 14 }}>
                  <span style={{ display: 'block', fontFamily: FONTS.display, fontSize: 22, fontWeight: 600, color: GARDEN.cream, lineHeight: 1.1 }}>{p.title}</span>
                  <span style={{ display: 'block', marginTop: 3, fontFamily: FONTS.body, fontSize: 11, color: GARDEN.creamText }}>{p.steps.length} steps · {p.ref}</span>
                </span>
              </div>
            </GardenPanel>
          </Link>
        ))}
      </div>
    </section>
  );
}

// One plan: intro, two ways to pray, and the steps
export function PrayerPlanPage() {
  const { id } = useParams();
  const { edition } = useOutletContext() || {};
  const plan = planOf(id, edition?.id);
  const [open, setOpen] = useState(false);
  if (!plan) return <Navigate to="/dashboard/devotion?tab=prayer" replace />;
  return (
    <div style={{ position: 'relative', minHeight: '100%', background: GARDEN.gradient, color: GARDEN.cream, overflow: 'hidden' }}>
      <GardenLight id="planpage" />
      <img src={GARDEN.flowers} alt="" aria-hidden="true" style={{ position: 'absolute', top: 30, right: -150, width: 300, height: 'auto', transform: 'rotate(-24deg)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative', padding: '18px 22px 40px', maxWidth: 560, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/dashboard/devotion?tab=prayer" aria-label="Back to prayer" style={roundBtn()}><ChevronLeft size={20} color={GARDEN.ink} /></Link>
          <span style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: GARDEN.creamText }}>Prayer plan · {plan.steps.length} steps</span>
        </div>
        <h1 style={{ margin: '20px 0 0', maxWidth: 300, fontFamily: FONTS.display, fontSize: 38, fontWeight: 600, lineHeight: 1.04, color: GARDEN.cream }}>{plan.title}</h1>
        <div style={{ fontFamily: FONTS.script, fontSize: 34, lineHeight: 1.05, color: GARDEN.roseText }}>{plan.script}</div>
        <div style={{ marginTop: 12, padding: '14px 16px', borderRadius: 18, background: 'rgba(251,245,242,0.08)', border: `1px solid ${GARDEN.roseText}40` }}>
          <p style={{ margin: 0, fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.6, color: GARDEN.creamText, display: open ? 'block' : '-webkit-box', WebkitLineClamp: open ? 'unset' : 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{plan.intro}</p>
          {plan.intro.length > 150 && (
            <button onClick={() => setOpen(!open)} style={{ marginTop: 8, padding: 0, border: 'none', background: 'none', fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: GARDEN.roseText, cursor: 'pointer' }}>{open ? 'Show less' : 'Read more'}</button>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <Link to={`/dashboard/devotion/plan/${plan.id}/1`} style={{ ...roseGoldButton, flex: 1, fontSize: 17, minHeight: 50, padding: '0 10px' }}>Guide me</Link>
          <Link to={`/dashboard/devotion/plan/${plan.id}/1?self=1`} style={{ ...roseGoldButton, flex: 1, fontSize: 17, minHeight: 50, padding: '0 10px', background: 'transparent', color: GARDEN.cream, border: `1px solid ${GARDEN.roseLine}`, boxShadow: 'none' }}>On my own</Link>
        </div>
        <div style={{ marginTop: 14 }}>
          {plan.steps.map((s, i) => (
            <Link key={s.title} to={`/dashboard/devotion/plan/${plan.id}/${i + 1}`} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px solid ${GARDEN.roseLine}59`, textDecoration: 'none', color: GARDEN.cream }}>
              <span style={{ width: 34, height: 34, flexShrink: 0, borderRadius: '50%', border: `1.2px solid ${GARDEN.roseLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.display, fontSize: 17, fontWeight: 600, color: GARDEN.roseText }}>{i + 1}</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', fontFamily: FONTS.display, fontSize: 20, fontWeight: 600, lineHeight: 1.15 }}>{s.title}</span>
                <span style={{ display: 'block', marginTop: 2, fontFamily: FONTS.body, fontSize: 12, fontStyle: 'italic', color: GARDEN.creamText, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>“{s.verse}”</span>
              </span>
              <ChevronRight size={16} color={GARDEN.roseText} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

// A single step. Guided mode has a gentle prayer timer; "on my own" hides it.
export function PrayerStepPage() {
  const { id, n } = useParams();
  const navigate = useNavigate();
  const { edition } = useOutletContext() || {};
  const plan = planOf(id, edition?.id);
  const index = Math.max(0, Number(n) - 1);
  const self = new URLSearchParams(window.location.search).get('self') === '1';
  const [left, setLeft] = useState(null);
  const total = 180;
  const timer = useRef(null);

  useEffect(() => { setLeft(null); window.scrollTo(0, 0); }, [id, n]);
  useEffect(() => {
    if (left === null || left === 'done') return;
    if (left <= 0) { ding(); setLeft('done'); return; }
    timer.current = setTimeout(() => setLeft((l) => (typeof l === 'number' ? l - 1 : l)), 1000);
    return () => clearTimeout(timer.current);
  }, [left]);

  if (!plan || !plan.steps[index]) return <Navigate to="/dashboard/devotion?tab=prayer" replace />;
  const step = plan.steps[index];
  const last = index === plan.steps.length - 1;
  const q = self ? '?self=1' : '';
  const running = typeof left === 'number';
  const secs = running ? left : left === 'done' ? 0 : total;
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
  const C = 2 * Math.PI * 60;

  return (
    <div style={{ position: 'relative', minHeight: '100%', background: GARDEN.blush, color: COLORS.ink, overflow: 'hidden' }}>
      <Sprig side="left" style={{ left: -44, top: 120, opacity: 0.9 }} />
      <Sprig side="right" style={{ right: -44, top: 70, opacity: 0.9 }} />
      <div style={{ position: 'relative', maxWidth: 560, margin: '0 auto', padding: '18px 20px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to={`/dashboard/devotion/plan/${plan.id}`} aria-label="Close" style={{ ...roundBtn(), background: '#FFFFFF' }}><X size={18} color={GARDEN.ink} /></Link>
          <span style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: GARDEN.accent }}>Step {index + 1} of {plan.steps.length}</span>
          <span style={{ width: 44 }} />
        </div>
        <div aria-hidden="true" style={{ display: 'flex', gap: 4, marginTop: 14 }}>
          {plan.steps.map((_, i) => <span key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= index ? GARDEN.bar : COLORS.line }} />)}
        </div>

        <div style={{ textAlign: 'center', padding: '22px 10px 0' }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 11, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: COLORS.mute }}>{plan.title}</div>
          <h1 style={{ margin: '6px 0 0', fontFamily: FONTS.display, fontSize: 34, fontWeight: 600, lineHeight: 1.06 }}>{step.title}</h1>
          <p style={{ margin: '10px 0 0', fontFamily: FONTS.display, fontSize: 21, fontStyle: 'italic', lineHeight: 1.4, color: GARDEN.accent }}>“{step.verse}”</p>
          <div style={{ marginTop: 4, fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute }}>{step.ref}</div>
        </div>

        <GardenPanel id="step" light={0.8} style={{ marginTop: 18, borderRadius: 24 }}>
          <div style={{ padding: '18px 18px 16px' }}>
            <div style={label()}>Before you pray</div>
            <p style={{ margin: '6px 0 0', fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.6, color: GARDEN.creamText }}>{step.reflect}</p>
            <div style={{ ...label(), marginTop: 14 }}>Pray</div>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.65, color: GARDEN.cream }}>
              {step.prompts.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </GardenPanel>

        {!self && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 22 }}>
            <button onClick={() => { if (running) { clearTimeout(timer.current); setLeft(null); } else { primeDing(); setLeft(left === 'done' ? total : total); } }} aria-label={running ? 'Stop prayer timer' : 'Start a 3 minute prayer timer'} style={{ position: 'relative', width: 132, height: 132, border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}>
              <svg aria-hidden="true" width="132" height="132" viewBox="0 0 132 132" style={{ position: 'absolute', inset: 0 }}>
                <circle cx="66" cy="66" r="60" fill="none" stroke={COLORS.line} strokeWidth="5" />
                <circle cx="66" cy="66" r="60" fill="none" stroke={GARDEN.roseLine} strokeWidth="5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (secs / total)} transform="rotate(-90 66 66)" style={{ transition: 'stroke-dashoffset 1s linear' }} />
              </svg>
              <span style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', color: GARDEN.bar }}>
                <span style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 600 }}>{left === 'done' ? 'Amen' : clock}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: FONTS.body, fontSize: 11, color: COLORS.mute }}>{running ? <><Pause size={11} /> Tap to stop</> : <><Play size={11} /> 3 min prayer</>}</span>
              </span>
            </button>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
          {index > 0 && (
            <Link to={`/dashboard/devotion/plan/${plan.id}/${index}${q}`} style={{ ...roseGoldButton, flex: '0 0 110px', background: 'transparent', border: `1px solid ${GARDEN.roseLine}`, boxShadow: 'none', fontSize: 18 }}>Back</Link>
          )}
          <button onClick={() => navigate(last ? `/dashboard/devotion/plan/${plan.id}` : `/dashboard/devotion/plan/${plan.id}/${index + 2}${q}`)} style={{ ...greenButton, flex: 1 }}>
            {last ? 'Finish' : 'Next step'}
          </button>
        </div>
      </div>
    </div>
  );
}

const roundBtn = () => ({ width: 44, height: 44, borderRadius: '50%', background: GARDEN.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 });
const label = () => ({ fontFamily: FONTS.body, fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: GARDEN.roseText });

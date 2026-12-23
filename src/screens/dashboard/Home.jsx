import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Plus, Flame, ChevronRight } from 'lucide-react';
import { COLORS, FONTS, HOME_TILES, SUPPORT_EMAIL, tint, brandArt, dayKind, dayArt } from '../../brand/tokens';
import Sprig from '../../components/Sprig';
import { loadToday, WEEKDAYS } from '../../lib/workout';
import { loadDevotion } from '../../lib/devotions';
import HomeTile from '../../components/HomeTile';
import { supabase } from '../../lib/supabaseClient';
import CardArt, { BrandMark } from '../../components/BrandArt';
import { GARDEN, GardenLight } from '../../components/Garden';

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function DashboardHome() {
  const { edition } = useOutletContext() || {};
  const art = brandArt(edition?.id);
  const garden = edition?.id === 'women';
  const [userId, setUserId] = useState(null);
  const [program, setProgram] = useState(null); // { title, week, day, dayTitle }
  const [nutrition, setNutrition] = useState({ goal: null, totals: { calories: 0, carbs: 0, fat: 0, protein: 0 } });
  const [habits, setHabits] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [devotion, setDevotion] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadHabits = async (uid) => {
    const { data } = await supabase
      .from('habits')
      .select('*, habit_completions(id, completed_date)')
      .eq('user_id', uid)
      .order('sort_order', { ascending: true });
    setHabits(data || []);
  };

  useEffect(() => {
    (async () => {
      const { data: userData } = await supabase.auth.getUser();
      const uid = userData?.user?.id;
      if (!uid) return setLoading(false);
      setUserId(uid);

      // Today's workout, by the calendar (Monday = Day 1, Tuesday = Day 2, …)
      const today = await loadToday();
      if (today.enrollment) {
        setProgram({
          title: today.program.title,
          week: today.week,
          weekdayName: WEEKDAYS[today.weekday - 1],
          day: today.day ? { number: today.day.day_number, title: today.day.title } : null,
          next: today.nextDay ? { weekdayName: WEEKDAYS[today.nextDay.weekday - 1], number: today.nextDay.day_number, title: today.nextDay.title, id: today.nextDay.id } : null,
        });
      }

      // Today's nutrition
      const { data: goal } = await supabase.from('nutrition_goals').select('*').eq('user_id', uid).maybeSingle();
      const { data: meals } = await supabase
        .from('meal_logs')
        .select('calories, carbs, fat, protein')
        .eq('user_id', uid)
        .eq('log_date', todayISO());
      const totals = (meals || []).reduce(
        (t, m) => ({
          calories: t.calories + (m.calories || 0),
          carbs: t.carbs + (m.carbs || 0),
          fat: t.fat + (m.fat || 0),
          protein: t.protein + (m.protein || 0),
        }),
        { calories: 0, carbs: 0, fat: 0, protein: 0 }
      );
      setNutrition({ goal, totals });

      await loadHabits(uid);

      const { devotion: dev } = await loadDevotion(uid, edition?.id);
      setDevotion(dev || null);

      const { data: recipeRows } = await supabase.from('recipes').select('id, title, calories').limit(2);
      setRecipes(recipeRows || []);

      setLoading(false);
    })();
  }, []);

  const doneToday = (h) => (h.habit_completions || []).some((c) => c.completed_date === todayISO());

  const toggleHabit = async (h) => {
    if (!userId) return;
    if (doneToday(h)) {
      await supabase.from('habit_completions').delete().eq('habit_id', h.id).eq('completed_date', todayISO());
    } else {
      await supabase.from('habit_completions').insert({ habit_id: h.id, user_id: userId, completed_date: todayISO() });
    }
    loadHabits(userId);
  };

  const calGoal = nutrition.goal?.calories || 0;
  const calPct = calGoal ? Math.min(100, Math.round((nutrition.totals.calories / calGoal) * 100)) : 0;

  return (
    <div style={{ padding: '20px 18px 32px' }}>
      {/* Dashboard heading + week */}
      <SectionHead title="Dashboard" action={<Pill to="/dashboard/habits">View all</Pill>} />
      {edition && (
        <div style={{ fontFamily: FONTS.script, fontSize: 26, color: COLORS.gold, marginTop: 2, lineHeight: 1.2 }}>{edition.script}</div>
      )}
      <WeekRow />

      {/* Faith first: today's devotion */}
      <Link
        to="/dashboard/devotion"
        style={{
          position: 'relative',
          display: 'block',
          marginTop: 22,
          minHeight: 230,
          padding: '22px 22px 20px',
          borderRadius: 22,
          overflow: 'hidden',
          background: garden ? GARDEN.gradient : COLORS.deep,
          textDecoration: 'none',
        }}
      >
        {garden ? (
          <>
            <GardenLight id="home-devotion" />
            <img src={GARDEN.flowers} alt="" aria-hidden="true" style={{ position: 'absolute', right: -110, bottom: -40, width: 280, height: 'auto', transform: 'rotate(-18deg)', pointerEvents: 'none' }} />
          </>
        ) : art.devotionArt ? (
          <img
            src={art.devotionArt}
            alt=""
            style={{
              position: 'absolute', right: 0, top: 0, height: '100%', width: '46%', objectFit: 'cover',
              WebkitMaskImage: 'linear-gradient(to left, #000 55%, transparent)', maskImage: 'linear-gradient(to left, #000 55%, transparent)',
            }}
          />
        ) : (
          <CardArt kind="feature" size={250} opacity={0.14} />
        )}
        <span style={{ position: 'relative', display: 'inline-block', padding: '5px 12px', borderRadius: 999, background: garden ? 'rgba(251,245,242,0.14)' : COLORS.rose, color: garden ? GARDEN.roseText : '#171817', fontFamily: FONTS.body, fontSize: 12, fontWeight: 600 }}>
          Start here
        </span>
        <div style={{ position: 'relative', fontFamily: FONTS.display, fontSize: 32, fontWeight: 500, color: '#fff', lineHeight: 1.05, marginTop: 14, maxWidth: garden ? '72%' : art.devotionArt ? '68%' : 'none' }}>
          Today’s devotion and Bible reading
        </div>
        {devotion ? (
          <>
            <div style={{ position: 'relative', fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: garden ? GARDEN.roseText : COLORS.rose, marginTop: 12 }}>
              {devotion.title ? `${devotion.title} · ` : ''}{devotion.scripture_ref}
            </div>
            <div
              style={{
                position: 'relative',
                fontFamily: FONTS.display,
                fontSize: 18,
                fontStyle: 'italic',
                color: 'rgba(255,255,255,0.9)',
                lineHeight: 1.4,
                marginTop: 6,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {devotion.scripture_text}
            </div>
          </>
        ) : (
          <div style={{ position: 'relative', fontFamily: FONTS.body, fontSize: 14, color: 'rgba(255,255,255,0.85)', marginTop: 10, lineHeight: 1.5 }}>
            A few quiet minutes with God before anything else.
          </div>
        )}
        <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 18, padding: '11px 18px', borderRadius: 999, background: garden ? GARDEN.roseGold : COLORS.surface, color: garden ? GARDEN.ink : COLORS.ink, fontFamily: FONTS.body, fontSize: 14, fontWeight: 600 }}>
          Read today’s devotion <ChevronRight size={16} />
        </div>
      </Link>

      {garden && <YourDay />}

      {/* Jump back in */}
      <SectionHead
        title="Jump back in"
        style={{ marginTop: 28 }}
        action={
          <Pill to="/dashboard/log" icon={<Plus size={15} strokeWidth={2.25} />}>
            Log activity
          </Pill>
        }
      />
      {!loading && program && (
        <Link to={program.day ? '/dashboard/workout' : program.next ? `/dashboard/workout?day=${program.next.id}` : '/dashboard/workout'} style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14, textDecoration: 'none' }}>
          <div style={{ width: 74, height: 60, borderRadius: 12, overflow: 'hidden', background: program.day ? COLORS.olive : COLORS.sage, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {dayArt(art, program.day ? dayKind(program.day.title) : 'rest') ? (
              <img src={dayArt(art, program.day ? dayKind(program.day.title) : 'rest')} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: art.daysWithText ? '22% center' : 'center' }} />
            ) : (
              <BrandMark kind="small" size={30} color="#fff" />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 600, color: COLORS.gold }}>
              {program.weekdayName}, week {program.week}
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 15, fontWeight: 600, color: COLORS.ink, lineHeight: 1.25, marginTop: 2 }}>
              {program.day ? `Day ${program.day.number}: ${program.day.title}` : 'Rest day'}
            </div>
            <div style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, marginTop: 3 }}>
              {program.day ? program.title : program.next ? `Next: ${program.next.weekdayName}, Day ${program.next.number}: ${program.next.title}` : program.title}
            </div>
          </div>
          <ChevronRight size={20} color={COLORS.ink} />
        </Link>
      )}
      {!loading && !program && (
        <div style={{ marginTop: 14, fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute }}>
          You haven’t started a program yet.
        </div>
      )}
      <Link to="/dashboard/program" style={{ display: 'inline-block', marginTop: 14, fontFamily: FONTS.body, fontSize: 14, fontWeight: 500, color: COLORS.mute }}>
        {program ? 'View all programs' : 'Choose a program'}
      </Link>

      {/* Nutrition */}
      <SectionHead title="Nutrition" style={{ marginTop: 28 }} />
      <Link to={calGoal ? '/dashboard/nutrition' : '/dashboard/nutrition?goals=1'} style={{ display: 'block', marginTop: 12, padding: '16px 18px 18px', borderRadius: 18, background: COLORS.deep, textDecoration: 'none' }}>
        <div style={{ height: 6, borderRadius: 3, background: tint('#ffffff', 18) }}>
          <div style={{ width: `${calPct}%`, height: 6, borderRadius: 3, background: COLORS.rose }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', marginTop: 14, gap: 8 }}>
          <div style={{ flex: 1.4, color: '#fff', fontFamily: FONTS.body }}>
            <span style={{ fontSize: 24, fontWeight: 600 }}>{nutrition.totals.calories}</span>
            <span style={{ fontSize: 13, opacity: 0.8 }}> / {calGoal ? calGoal.toLocaleString() : '—'}</span>
            <div style={{ fontSize: 13, opacity: 0.85 }}>calories</div>
          </div>
          {['carbs', 'fat', 'protein'].map((k) => (
            <div key={k} style={{ flex: 1, textAlign: 'center', color: '#fff', fontFamily: FONTS.body }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{nutrition.totals[k]}g</div>
              <div style={{ fontSize: 12, opacity: 0.85 }}>{k}</div>
            </div>
          ))}
        </div>
        {!calGoal && !loading && (
          <div style={{ marginTop: 10, fontFamily: FONTS.body, fontSize: 12, color: 'rgba(255,255,255,0.75)' }}>
            Tap to set your daily goals
          </div>
        )}
      </Link>

      {/* Habits */}
      <SectionHead
        title="Habits"
        style={{ marginTop: 28 }}
        action={
          <Link to="/dashboard/habits" style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 500, color: COLORS.mute }}>
            View all
          </Link>
        }
      />
      {!loading && habits.length === 0 && (
        <Link to="/dashboard/habits" style={{ display: 'block', marginTop: 12, padding: 16, borderRadius: 16, border: `1px dashed ${COLORS.line}`, fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute }}>
          Add a daily habit to track, like drinking water or reading Scripture.
        </Link>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 12 }}>
        {habits.slice(0, 4).map((h) => {
          const done = doneToday(h);
          return (
            <button
              key={h.id}
              onClick={() => toggleHabit(h)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '16px 14px',
                borderRadius: 16,
                border: 'none',
                background: COLORS.deep,
                color: '#fff',
                cursor: 'pointer',
                textAlign: 'left',
                minHeight: 60,
              }}
            >
              <Flame size={16} color={done ? COLORS.rose : '#fff'} style={{ flexShrink: 0 }} />
              <span style={{ flex: 1, fontFamily: FONTS.body, fontSize: 14, fontWeight: 500, lineHeight: 1.25 }}>{h.title}</span>
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  flexShrink: 0,
                  border: `2px solid ${done ? COLORS.rose : '#fff'}`,
                  background: done ? COLORS.rose : 'transparent',
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Big photo cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30 }}>
        {HOME_TILES.filter((t) => !t.editions || t.editions.includes(edition?.id))
          .map((t, i) => ({ t, rank: (art.tileOrder || []).includes(t.id) ? art.tileOrder.indexOf(t.id) : 100 + i }))
          .sort((a, b) => a.rank - b.rank)
          .map(({ t }) => t)
          .map((t) => (
          <HomeTile key={t.id} {...t} aspect={2.65} image={t.image || art.tiles[t.id] || null} textInImage={!t.image && (art.tilesWithText || []).includes(t.id)} />
        ))}
      </div>

      {/* Two-up row, like "Yoga on demand" */}
      {recipes.length > 0 && (
        <>
          <div style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.ink, marginTop: 30 }}>From the recipe book</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 12 }}>
            {recipes.map((r, i) => (
              <Link key={r.id} to={`/dashboard/nutrition/recipes/${r.id}`} style={{ textDecoration: 'none' }}>
                <div style={{ aspectRatio: '4 / 3', borderRadius: 16, background: i % 2 ? COLORS.sage : COLORS.gold, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BrandMark kind="small" size={34} color="#fff" />
                </div>
                <div style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.ink, marginTop: 8, lineHeight: 1.25 }}>{r.title}</div>
                {r.calories != null && (
                  <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, marginTop: 2 }}>{r.calories} calories</div>
                )}
              </Link>
            ))}
          </div>
        </>
      )}

      {/* Questions */}
      <div style={{ marginTop: 30, padding: '22px 20px', borderRadius: 20, background: COLORS.surface, border: `1px solid ${COLORS.line}`, textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 28, color: COLORS.ink }}>Questions?</div>
        {SUPPORT_EMAIL ? (
          <div style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, marginTop: 8, lineHeight: 1.5 }}>
            Email us at{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: COLORS.gold, fontWeight: 500 }}>{SUPPORT_EMAIL}</a>
          </div>
        ) : (
          <div style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, marginTop: 8, lineHeight: 1.5 }}>
            Post in the <Link to="/dashboard/community" style={{ color: COLORS.gold, fontWeight: 500 }}>Community</Link> anytime.
          </div>
        )}
        <Link to="/help" style={{ display: 'inline-block', marginTop: 8, fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.gold }}>See common questions</Link>
        <div style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute, marginTop: 8 }}>
          Lex and John are here to help.
        </div>
      </div>

      {edition?.closing && (
        <div style={{ textAlign: 'center', fontFamily: FONTS.script, fontSize: 28, color: COLORS.gold, marginTop: 28, lineHeight: 1.2 }}>{edition.closing}</div>
      )}
    </div>
  );
}

function SectionHead({ title, action, style }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, ...style }}>
      <div style={{ fontFamily: FONTS.display, fontSize: 30, fontWeight: 500, color: COLORS.ink, lineHeight: 1.05 }}>{title}</div>
      {action}
    </div>
  );
}

function Pill({ to, icon, children }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '9px 16px',
        borderRadius: 999,
        background: COLORS.ink,
        color: COLORS.bg,
        fontFamily: FONTS.body,
        fontSize: 13,
        fontWeight: 600,
        whiteSpace: 'nowrap',
      }}
    >
      {icon}
      {children}
    </Link>
  );
}

// Sunday-start week with today as a dark rounded square, like the reference.
function WeekRow() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - today.getDay());
  const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginTop: 18 }}>
      {labels.map((l, i) => {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        const isToday = d.toDateString() === today.toDateString();
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <span style={{ fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.mute }}>{l}</span>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONTS.body,
                fontSize: 17,
                fontWeight: 600,
                background: isToday ? COLORS.ink : 'transparent',
                color: isToday ? COLORS.bg : COLORS.ink,
              }}
            >
              {d.getDate()}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// Today's four rhythms: devotion, movement, nourishment, and a heart check-in
function YourDay() {
  const [state, setState] = useState(null);
  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      const uid = u?.user?.id;
      if (!uid) return;
      const d = new Date();
      const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const [dev, work, meals, check] = await Promise.all([
        supabase.from('devotion_progress').select('last_completed_at').eq('user_id', uid).maybeSingle(),
        supabase.from('workout_completions').select('id').eq('user_id', uid).eq('completed_on', today).limit(1),
        supabase.from('meal_logs').select('id').eq('user_id', uid).eq('log_date', today),
        supabase.from('mind_checkins').select('mood').eq('user_id', uid).eq('check_date', today).maybeSingle(),
      ]);
      const last = dev.data?.last_completed_at ? new Date(dev.data.last_completed_at) : null;
      setState({
        devotion: !!last && last.toDateString() === d.toDateString(),
        move: (work.data || []).length > 0,
        meals: (meals.data || []).length,
        checkin: !!check.data,
      });
    })();
  }, []);
  if (!state) return null;
  const items = [
    ['Devotion', state.devotion ? 'Done today' : 'A few quiet minutes', state.devotion, '/dashboard/devotion'],
    ['Move', state.move ? 'Workout complete' : 'Today’s workout', state.move, '/dashboard/workout'],
    ['Nourish', state.meals ? `${state.meals} ${state.meals === 1 ? 'meal' : 'meals'} logged` : 'Log a meal', state.meals >= 3, '/dashboard/nutrition'],
    ['Check in', state.checkin ? 'Checked in' : 'How is your heart?', state.checkin, '/dashboard/mind'],
  ];
  const done = items.filter((i) => i[2]).length;
  return (
    <section style={{ marginTop: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontSize: 24, fontWeight: 600, color: COLORS.ink }}>Your day</h2>
        <span style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute }}>{done} of 4 done</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginTop: 10 }}>
        {items.map(([title, sub, isDone, to]) => (
          <Link key={title} to={to} style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 64, padding: '10px 12px', borderRadius: 18, background: COLORS.surface, border: `1px solid ${COLORS.line}`, textDecoration: 'none' }}>
            <span aria-hidden="true" style={{ width: 30, height: 30, flexShrink: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: isDone ? GARDEN.gradient : COLORS.surface, border: `1.5px solid ${GARDEN.roseLine}` }}>
              {isDone && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FBF5F2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>}
            </span>
            <span style={{ minWidth: 0 }}>
              <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.ink }}>{title}{isDone ? ', done' : ''}</span>
              <span style={{ display: 'block', marginTop: 2, fontFamily: FONTS.body, fontSize: 11, color: COLORS.mute }}>{sub}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

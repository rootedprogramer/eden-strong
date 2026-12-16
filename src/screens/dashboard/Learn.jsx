import { useEffect, useMemo, useRef, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ChevronDown, Sparkles } from 'lucide-react';
import { COLORS, FONTS, tint, toneColor } from '../../brand/tokens';
import SubHeader from '../../components/SubHeader';
import { hobbiesFor, cardsFor, todaysOrder } from '../../lib/learn';
import { todayISO } from '../../lib/workout';

// A feed to scroll instead of social media: one small, useful thing per card.
// Saved cards and today's count stay on this phone.
const SAVED_KEY = 'es-learn-saved';
const SEEN_KEY = 'es-learn-seen';
const NUDGE_AT = 12;

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };

export default function Learn() {
  const { edition } = useOutletContext() || {};
  const HOBBIES = useMemo(() => hobbiesFor(edition?.id), [edition?.id]);
  const [filter, setFilter] = useState('all');
  const [saved, setSaved] = useState(() => read(SAVED_KEY, []));
  const [seen, setSeen] = useState(() => {
    const s = read(SEEN_KEY, {});
    return s.date === todayISO() ? s.ids : [];
  });
  const order = useMemo(() => todaysOrder(cardsFor(edition?.id)), [edition?.id]);
  const list = filter === 'all' ? order : filter === 'saved' ? order.filter((c) => saved.includes(c.id)) : order.filter((c) => c.hobby === filter);

  const toggleSave = (id) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    write(SAVED_KEY, next);
  };
  const markSeen = (id) => setSeen((cur) => {
    if (cur.includes(id)) return cur;
    const next = [...cur, id];
    write(SEEN_KEY, { date: todayISO(), ids: next });
    return next;
  });

  return (
    <>
      <SubHeader title="Learn" />
      <div style={{ padding: '4px 16px 48px' }}>
        <h1 style={{ margin: 0, fontFamily: FONTS.display, fontSize: 34, fontWeight: 500, color: COLORS.ink }}>Learn something new</h1>
        <p style={{ margin: '6px 0 0', fontFamily: FONTS.body, fontSize: 15, color: COLORS.mute, lineHeight: 1.5 }}>
          Scroll here instead of social media. Every card is one small skill you can try today.
        </p>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.ink }}>
          <Sparkles size={16} color={COLORS.gold} aria-hidden="true" />
          {seen.length === 0 ? 'Nothing learned yet today' : `${seen.length} new ${seen.length === 1 ? 'thing' : 'things'} learned today`}
        </div>

        <div role="tablist" aria-label="Hobbies" style={{ display: 'flex', gap: 8, overflowX: 'auto', margin: '14px -16px 0', padding: '0 16px 6px', scrollbarWidth: 'none' }}>
          {[{ id: 'all', title: 'For you' }, ...HOBBIES, { id: 'saved', title: `Saved${saved.length ? ` (${saved.length})` : ''}` }].map((h) => (
            <button
              key={h.id}
              role="tab"
              aria-selected={filter === h.id}
              onClick={() => setFilter(h.id)}
              style={{ flex: 'none', minHeight: 40, padding: '0 14px', borderRadius: 999, border: `1px solid ${filter === h.id ? COLORS.ink : COLORS.line}`, background: filter === h.id ? COLORS.ink : 'transparent', color: filter === h.id ? COLORS.bg : COLORS.ink, fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
            >
              {h.title}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
          {list.length === 0 && (
            <div style={{ padding: 20, borderRadius: 18, border: `1px dashed ${COLORS.line}`, fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute }}>
              Tap the bookmark on any card to save it here.
            </div>
          )}
          {list.map((c, i) => (
            <div key={c.id}>
              <LessonCard card={c} hobbies={HOBBIES} saved={saved.includes(c.id)} onSave={() => toggleSave(c.id)} onSeen={() => markSeen(c.id)} />
              {filter === 'all' && i === NUDGE_AT - 1 && (
                <div style={{ marginTop: 14, padding: '20px 18px', borderRadius: 20, background: COLORS.deep, color: '#fff', textAlign: 'center' }}>
                  <div style={{ fontFamily: FONTS.display, fontSize: 26 }}>That's {NUDGE_AT} new things</div>
                  <div style={{ fontFamily: FONTS.body, fontSize: 14, marginTop: 6, lineHeight: 1.5, opacity: 0.9 }}>
                    Pick one and go try it. Your hands remember more than your scroll does. Or keep going, there's more below.
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function LessonCard({ card, hobbies, saved, onSave, onSeen }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const hobby = hobbies.find((h) => h.id === card.hobby);
  const color = toneColor(hobby?.tone || 'ink');

  // Count a card as learned once most of it has been on screen for a moment
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    let timer = null;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) timer = setTimeout(onSeen, 1500);
      else clearTimeout(timer);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);

  return (
    <article ref={ref} style={{ borderRadius: 22, overflow: 'hidden', background: COLORS.surface, border: `1px solid ${COLORS.line}` }}>
      <div style={{ padding: '12px 18px', background: color, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <span style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '0.04em' }}>{hobby?.title}</span>
        <button onClick={onSave} aria-pressed={saved} aria-label={saved ? 'Remove from saved' : 'Save for later'} style={{ width: 40, height: 40, margin: '-8px -10px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'transparent', cursor: 'pointer', color: '#fff' }}>
          {saved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
        </button>
      </div>
      <div style={{ padding: '16px 18px 18px' }}>
        <h2 style={{ margin: 0, fontFamily: FONTS.display, fontSize: 26, fontWeight: 500, color: COLORS.ink, lineHeight: 1.15 }}>{card.title}</h2>
        <p style={{ margin: '8px 0 0', fontFamily: FONTS.body, fontSize: 15, color: COLORS.ink, lineHeight: 1.6 }}>{card.body}</p>
        {card.steps && (
          <>
            <button onClick={() => setOpen(!open)} aria-expanded={open} style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, padding: '8px 0', border: 'none', background: 'none', fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.gold, cursor: 'pointer' }}>
              {open ? 'Hide the steps' : 'Show me how'} <ChevronDown size={16} style={{ transform: open ? 'rotate(180deg)' : 'none' }} />
            </button>
            {open && (
              <ol style={{ margin: '4px 0 0', paddingLeft: 20, fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, lineHeight: 1.6 }}>
                {card.steps.map((s) => <li key={s} style={{ marginBottom: 4 }}>{s}</li>)}
              </ol>
            )}
          </>
        )}
        {card.tryIt && (
          <div style={{ marginTop: 12, padding: '12px 14px', borderRadius: 14, background: tint(color, 14), fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, lineHeight: 1.5 }}>
            <span style={{ fontWeight: 700 }}>Try it today: </span>{card.tryIt}
          </div>
        )}
      </div>
    </article>
  );
}

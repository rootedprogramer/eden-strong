import { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Check, HandHeart, Plus, Trash2, Users } from 'lucide-react';
import { COLORS, FONTS, tint } from '../../brand/tokens';
import SubHeader from '../../components/SubHeader';
import Sheet from '../../components/Sheet';
import { GARDEN, GardenLight } from '../../components/Garden';
import { PrayerPlansCarousel } from './PrayerPlans';
import {
  addToMyList, anonLabel, deleteRequest, loadFeed, loadMyList, markRequestAnswered,
  removeFromMyList, setAnswered, submitRequest, timeAgo, togglePrayed,
} from '../../lib/prayer';

// The Prayer side of the Devotions tab
export function PrayerTab() {
  const { edition } = useOutletContext() || {};
  const [list, setList] = useState(null);
  const [draft, setDraft] = useState('');
  const [adding, setAdding] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const reload = () => loadMyList().then(setList);
  useEffect(() => { reload(); }, []);

  const add = async () => {
    if (!draft.trim()) return;
    await addToMyList(draft);
    setDraft('');
    setAdding(false);
    reload();
  };
  const active = (list || []).filter((p) => !p.answered_at);

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Link to="/dashboard/devotion/pray-for-others" style={bigCard()}>
          <span style={bigCardText()}>Pray for Others</span>
          <Users size={26} color={GARDEN.roseText} aria-hidden="true" />
        </Link>
        <button onClick={() => { setSent(false); setSubmitting(true); }} style={{ ...bigCard(), border: 'none', cursor: 'pointer', textAlign: 'left' }}>
          <span style={bigCardText()}>Submit a Prayer</span>
          <HandHeart size={26} color={GARDEN.roseText} aria-hidden="true" />
        </button>
      </div>

      <section style={{ marginTop: 18, padding: 18, borderRadius: 22, background: COLORS.surface, border: `1px solid ${COLORS.line}` }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingBottom: 12, borderBottom: `1px solid ${COLORS.line}` }}>
          <h2 style={{ margin: 0, fontFamily: FONTS.display, fontSize: 24, fontWeight: 500, color: COLORS.ink }}>My Prayer List</h2>
          <Link to="/dashboard/devotion/prayer-list" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 999, background: tint(COLORS.rose, 26), color: COLORS.ink, fontFamily: FONTS.body, fontSize: 13, fontWeight: 700, textDecoration: 'none' }}>
            View Full List <ArrowRight size={14} />
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
          {list === null ? null : active.length === 0 ? (
            <p style={{ margin: '4px 0', fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute, lineHeight: 1.5 }}>Nothing on your list yet. Add the people and things you’re praying for. Only you can see this list.</p>
          ) : active.slice(0, 3).map((p) => (
            <div key={p.id} style={listItem}>
              <span style={{ width: 3, alignSelf: 'stretch', borderRadius: 2, background: COLORS.rose }} />
              <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.text}</span>
            </div>
          ))}
        </div>
        {adding ? (
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} placeholder="What are you praying for?" aria-label="Prayer list item" style={input} />
            <button onClick={add} style={{ padding: '0 18px', borderRadius: 12, border: 'none', background: COLORS.deep, color: '#fff', fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Add</button>
          </div>
        ) : (
          <button onClick={() => setAdding(true)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, width: '100%', marginTop: 12, padding: '10px 0', border: 'none', background: 'none', cursor: 'pointer', fontFamily: FONTS.body, fontSize: 15, color: COLORS.ink }}>
            <span style={{ width: 26, height: 26, borderRadius: '50%', background: COLORS.rose, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={16} color="#fff" /></span>
            Add Prayer List Item
          </button>
        )}
      </section>

      <PrayerPlansCarousel />

      {submitting && (
        <SubmitSheet edition={edition} sent={sent} onSent={() => { setSent(true); reload(); }} onClose={() => setSubmitting(false)} />
      )}
    </div>
  );
}

function SubmitSheet({ edition, sent, onSent, onClose }) {
  const [text, setText] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [alsoMine, setAlsoMine] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const send = async () => {
    if (!text.trim()) return;
    setBusy(true);
    const { error: err } = await submitRequest({ text, anonymous, edition: edition?.id, alsoMine });
    setBusy(false);
    if (err) return setError('That didn’t go through. Please try again.');
    onSent();
  };
  return (
    <Sheet title={sent ? 'Prayer shared' : 'Submit a Prayer'} onClose={onClose}>
      {sent ? (
        <div style={{ textAlign: 'center', padding: '6px 0 10px' }}>
          <p style={{ margin: 0, fontFamily: FONTS.display, fontSize: 20, color: COLORS.ink, lineHeight: 1.45 }}>“For where two or three are gathered together in my name, there am I in the midst of them.”</p>
          <p style={{ margin: '6px 0 0', fontFamily: FONTS.body, fontSize: 13, fontWeight: 600, color: COLORS.mute }}>Matthew 18:20</p>
          <p style={{ margin: '14px 0 0', fontFamily: FONTS.body, fontSize: 14, color: COLORS.ink, lineHeight: 1.5 }}>Your request is now on Pray for Others. You’ll see how many people have prayed for it.</p>
          <button onClick={onClose} style={{ ...primary, marginTop: 16 }}>Done</button>
        </div>
      ) : (
        <>
          <p style={{ margin: '0 0 10px', fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute, lineHeight: 1.5 }}>Share a request with the community so others can pray with you.</p>
          <textarea value={text} onChange={(e) => setText(e.target.value.slice(0, 1000))} rows={4} placeholder="How can we pray for you?" aria-label="Prayer request" style={{ ...input, width: '100%', boxSizing: 'border-box', resize: 'vertical' }} />
          <Toggle checked={anonymous} onChange={setAnonymous} label="Post anonymously" hint={`Shows as “${anonLabel(edition?.id)}” instead of your name.`} />
          <Toggle checked={alsoMine} onChange={setAlsoMine} label="Also add to my prayer list" />
          {error && <p role="alert" style={{ margin: '10px 0 0', fontFamily: FONTS.body, fontSize: 13, color: COLORS.rose }}>{error}</p>}
          <button onClick={send} disabled={busy || !text.trim()} style={{ ...primary, marginTop: 14, opacity: text.trim() ? 1 : 0.5 }}>{busy ? 'Sharing…' : 'Share prayer request'}</button>
        </>
      )}
    </Sheet>
  );
}

function Toggle({ checked, onChange, label, hint }) {
  return (
    <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 12, cursor: 'pointer' }}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} style={{ width: 20, height: 20, marginTop: 1, accentColor: COLORS.rose }} />
      <span>
        <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 15, color: COLORS.ink }}>{label}</span>
        {hint && <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, marginTop: 2 }}>{hint}</span>}
      </span>
    </label>
  );
}

// Full list: active and answered
export function PrayerListPage() {
  const [list, setList] = useState(null);
  const [draft, setDraft] = useState('');
  const reload = () => loadMyList().then(setList);
  useEffect(() => { reload(); }, []);
  const add = async () => { if (!draft.trim()) return; await addToMyList(draft); setDraft(''); reload(); };
  const active = (list || []).filter((p) => !p.answered_at);
  const answered = (list || []).filter((p) => p.answered_at);

  const Item = ({ p }) => (
    <div style={{ ...listItem, alignItems: 'flex-start' }}>
      <button onClick={async () => { await setAnswered(p.id, !p.answered_at); reload(); }} aria-label={p.answered_at ? 'Mark not answered' : 'Mark answered'}
        style={{ width: 26, height: 26, flexShrink: 0, borderRadius: '50%', border: `2px solid ${p.answered_at ? COLORS.gold : COLORS.line}`, background: p.answered_at ? COLORS.gold : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
        {p.answered_at && <Check size={14} color="#fff" strokeWidth={3} />}
      </button>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', lineHeight: 1.45 }}>{p.text}</span>
        <span style={{ display: 'block', fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, marginTop: 3 }}>
          {p.answered_at ? `Answered ${new Date(p.answered_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}` : `Added ${timeAgo(p.created_at)}`}
        </span>
      </span>
      <button onClick={async () => { if (window.confirm('Remove this from your list?')) { await removeFromMyList(p.id); reload(); } }} aria-label="Remove" style={{ border: 'none', background: 'none', color: COLORS.mute, cursor: 'pointer', padding: 2 }}><Trash2 size={16} /></button>
    </div>
  );

  return (
    <>
      <SubHeader title="My Prayer List" />
      <div style={{ padding: '4px 16px 48px' }}>
        <p style={{ margin: 0, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>Only you can see this list. Tap the circle when God answers.</p>
        <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} placeholder="Add a prayer" aria-label="Add a prayer" style={input} />
          <button onClick={add} aria-label="Add" style={{ width: 46, borderRadius: 12, border: 'none', background: COLORS.deep, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={18} /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 16 }}>
          {active.map((p) => <Item key={p.id} p={p} />)}
        </div>
        {answered.length > 0 && (
          <>
            <h2 style={{ margin: '26px 2px 0', fontFamily: FONTS.display, fontSize: 24, fontWeight: 500, color: COLORS.ink }}>Answered prayers</h2>
            <p style={{ margin: '4px 2px 0', fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>Look back and remember His faithfulness.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
              {answered.map((p) => <Item key={p.id} p={p} />)}
            </div>
          </>
        )}
      </div>
    </>
  );
}

// Everyone's shared requests in this brand
export function PrayForOthers() {
  const { edition } = useOutletContext() || {};
  const [feed, setFeed] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const reload = () => loadFeed().then(setFeed);
  useEffect(() => { reload(); }, []);

  const pray = async (r) => {
    setFeed((f) => f.map((x) => (x.id === r.id ? { ...x, i_prayed: !x.i_prayed, prayed_count: Number(x.prayed_count) + (x.i_prayed ? -1 : 1) } : x)));
    await togglePrayed(r.id);
  };

  return (
    <>
      <SubHeader title="Pray for Others" />
      <div style={{ padding: '4px 16px 48px' }}>
        <p style={{ margin: 0, fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute, lineHeight: 1.5 }}>
          Bear ye one another’s burdens (Galatians 6:2). Pray for each request, then tap <strong>I prayed</strong> so they know they’re not alone.
        </p>
        <button onClick={() => { setSent(false); setSubmitting(true); }} style={{ ...primary, marginTop: 14 }}>Submit a Prayer</button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
          {feed === null ? null : feed.length === 0 ? (
            <p style={{ fontFamily: FONTS.body, fontSize: 14, color: COLORS.mute }}>No prayer requests yet. Be the first to share one.</p>
          ) : feed.map((r) => (
            <article key={r.id} style={{ padding: 16, borderRadius: 18, background: COLORS.surface, border: `1px solid ${COLORS.line}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>
                <strong style={{ color: COLORS.ink }}>{r.is_mine ? 'You' : r.anonymous ? anonLabel(edition?.id) : r.author_name || 'A member'}</strong>
                <span>· {timeAgo(r.created_at)}</span>
                {r.answered_at && <span style={{ marginLeft: 'auto', padding: '2px 8px', borderRadius: 999, background: tint(COLORS.gold, 22), color: COLORS.ink, fontSize: 11, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Answered</span>}
              </div>
              <p style={{ margin: '8px 0 0', fontFamily: FONTS.body, fontSize: 16, color: COLORS.ink, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{r.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 12 }}>
                {!r.is_mine && (
                  <button onClick={() => pray(r)} aria-pressed={r.i_prayed}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 999, cursor: 'pointer', border: `1px solid ${r.i_prayed ? COLORS.rose : COLORS.line}`, background: r.i_prayed ? tint(COLORS.rose, 28) : 'transparent', color: COLORS.ink, fontFamily: FONTS.body, fontSize: 13, fontWeight: 700 }}>
                    <HandHeart size={15} /> {r.i_prayed ? 'Prayed' : 'I prayed'}
                  </button>
                )}
                <span style={{ fontFamily: FONTS.body, fontSize: 13, color: COLORS.mute }}>
                  {Number(r.prayed_count) === 0 ? (r.is_mine ? 'No one has prayed yet' : 'Be the first to pray') : `${r.prayed_count} ${Number(r.prayed_count) === 1 ? 'person has' : 'people have'} prayed`}
                </span>
                {r.is_mine && (
                  <span style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
                    <button onClick={async () => { await markRequestAnswered(r.id, !r.answered_at); reload(); }} style={smallBtn}>{r.answered_at ? 'Not answered' : 'Answered'}</button>
                    <button onClick={async () => { if (window.confirm('Delete your prayer request?')) { await deleteRequest(r.id); reload(); } }} aria-label="Delete request" style={smallBtn}><Trash2 size={14} /></button>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      {submitting && <SubmitSheet edition={edition} sent={sent} onSent={() => { setSent(true); reload(); }} onClose={() => setSubmitting(false)} />}
    </>
  );
}

const bigCard = () => ({ position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, minHeight: 96, padding: '18px 18px', borderRadius: 22, background: GARDEN.gradient, textDecoration: 'none' });
const bigCardText = () => ({ position: 'relative', fontFamily: FONTS.display, fontSize: 21, fontWeight: 600, color: GARDEN.cream, lineHeight: 1.15 });
const listItem = { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 14px', borderRadius: 14, border: `1px solid ${COLORS.line}`, background: COLORS.bg, fontFamily: FONTS.body, fontSize: 16, color: COLORS.ink };
const input = { flex: 1, minWidth: 0, padding: '12px 14px', borderRadius: 12, border: `1px solid ${COLORS.line}`, background: COLORS.surface, fontFamily: FONTS.body, fontSize: 15, color: COLORS.ink };
const primary = { width: '100%', padding: '14px 0', borderRadius: 999, border: 'none', background: COLORS.deep, color: '#fff', fontFamily: FONTS.body, fontSize: 15, fontWeight: 600, cursor: 'pointer' };
const smallBtn = { display: 'inline-flex', alignItems: 'center', padding: '6px 10px', borderRadius: 999, border: `1px solid ${COLORS.line}`, background: 'transparent', color: COLORS.ink, fontFamily: FONTS.body, fontSize: 12, fontWeight: 600, cursor: 'pointer' };

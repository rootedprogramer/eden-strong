import { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Bell, Check } from 'lucide-react';
import { COLORS, FONTS, toneColor } from '../../brand/tokens';
import SubHeader from '../../components/SubHeader';
import { BrandMark } from '../../components/BrandArt';
import { supabase } from '../../lib/supabaseClient';

// The merch shop isn't open yet. This page previews it and lets members ask
// to be told when it opens. Change the items below when the real products are set.
const ITEMS = [
  { name: 'Logo tee', note: 'Soft cotton, relaxed fit', tone: 'ink' },
  { name: 'Crewneck sweatshirt', note: 'For cool mornings and long walks', tone: 'olive' },
  { name: 'Water bottle', note: 'Keeps your water cold all day', tone: 'sage' },
  { name: 'Prayer journal', note: 'Room for requests and answers', tone: 'rose' },
  { name: 'Gym tote', menName: 'Gym duffel', note: 'Fits shoes, a towel and your Bible', tone: 'gold' },
  { name: 'Resistance bands', note: 'For workouts at home', tone: 'ink' },
];

export default function Shop() {
  const { edition } = useOutletContext() || {};
  const [state, setState] = useState('checking'); // checking | ready | saving | joined | error

  useEffect(() => {
    (async () => {
      const { data: u } = await supabase.auth.getUser();
      const id = u?.user?.id;
      if (!id) return setState('ready');
      const { data } = await supabase.from('store_waitlist').select('user_id').eq('user_id', id).maybeSingle();
      setState(data ? 'joined' : 'ready');
    })();
  }, []);

  const join = async () => {
    setState('saving');
    const { data: u } = await supabase.auth.getUser();
    const user = u?.user;
    if (!user) return setState('error');
    const { error } = await supabase.from('store_waitlist').upsert({ user_id: user.id, email: user.email, edition: edition?.id || null }, { onConflict: 'user_id' });
    setState(error ? 'error' : 'joined');
  };

  return (
    <>
      <SubHeader title="Shop" />
      <div style={{ padding: '4px 16px 48px' }}>
        <div style={{ padding: '26px 20px', borderRadius: 24, background: COLORS.deep, color: '#fff', textAlign: 'center' }}>
          <div style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', opacity: 0.85 }}>COMING SOON</div>
          <h1 style={{ margin: '8px 0 0', fontFamily: FONTS.display, fontSize: 36, fontWeight: 500, lineHeight: 1.05 }}>The {edition?.name || 'Eden Strong'} shop</h1>
          <p style={{ margin: '10px auto 0', maxWidth: 320, fontFamily: FONTS.body, fontSize: 14, lineHeight: 1.6, opacity: 0.9 }}>
            Gear for training, journaling and everyday life. Members hear first when it opens.
          </p>
          {state === 'joined' ? (
            <div style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8, padding: '12px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.14)', fontFamily: FONTS.body, fontSize: 14, fontWeight: 600 }}>
              <Check size={18} /> You're on the list
            </div>
          ) : (
            <button onClick={join} disabled={state === 'saving' || state === 'checking'} style={{ marginTop: 16, display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 48, padding: '0 22px', borderRadius: 999, border: 'none', background: COLORS.rose, color: COLORS.ink, fontFamily: FONTS.body, fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
              <Bell size={18} /> {state === 'saving' ? 'Saving…' : 'Tell me when it opens'}
            </button>
          )}
          {state === 'error' && (
            <div role="alert" style={{ marginTop: 10, fontFamily: FONTS.body, fontSize: 13, opacity: 0.9 }}>That didn't save. Please try again in a little while.</div>
          )}
        </div>

        <div style={{ fontFamily: FONTS.display, fontSize: 26, color: COLORS.ink, marginTop: 26 }}>A first look</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 12 }}>
          {ITEMS.map((it) => (
            <div key={it.name}>
              <div style={{ position: 'relative', aspectRatio: '1 / 1', borderRadius: 18, background: toneColor(it.tone), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <BrandMark kind="small" size={40} color="#fff" />
                <span style={{ position: 'absolute', top: 10, left: 10, padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.28)', color: '#fff', fontFamily: FONTS.body, fontSize: 11, fontWeight: 700 }}>Soon</span>
              </div>
              <div style={{ fontFamily: FONTS.body, fontSize: 14, fontWeight: 600, color: COLORS.ink, marginTop: 8 }}>{(edition?.id === 'men' && it.menName) || it.name}</div>
              <div style={{ fontFamily: FONTS.body, fontSize: 12, color: COLORS.mute, marginTop: 2, lineHeight: 1.4 }}>{it.note}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

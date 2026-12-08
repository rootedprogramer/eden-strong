import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COLORS, FONTS, getEdition, recallEdition } from '../brand/tokens';
import { SITE_BRAND } from '../brand/site';
import { supabase } from '../lib/supabaseClient';
import { pixelEvent } from '../lib/pixel';

// Stripe sends members here after paying. The webhook usually lands within a
// few seconds; wait for it, then start onboarding.
export default function Welcome() {
  const navigate = useNavigate();
  const edition = getEdition(SITE_BRAND || recallEdition()) || getEdition('women');
  const [state, setState] = useState('waiting'); // waiting | ready | slow

  useEffect(() => {
    let tries = 0;
    let stop = false;
    const check = async () => {
      const { data } = await supabase.rpc('is_member');
      if (stop) return;
      if (data) {
        setState('ready');
        pixelEvent('Subscribe', { currency: 'USD' });
        return;
      }
      tries += 1;
      if (tries > 15) return setState('slow');
      setTimeout(check, 2000);
    };
    check();
    return () => { stop = true; };
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: COLORS.bg, color: COLORS.ink, display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: 420, margin: '0 auto', padding: 28, textAlign: 'center' }}>
        <div style={{ fontFamily: FONTS.brand, fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase', color: COLORS.mute }}>{edition.name}</div>
        <h1 style={{ fontFamily: FONTS.display, fontSize: 36, fontWeight: 600, fontStyle: 'italic', margin: '12px 0 10px' }}>
          {state === 'ready' ? 'Welcome, founding member!' : 'Finishing up…'}
        </h1>
        <p style={{ fontFamily: FONTS.body, fontSize: 15, color: COLORS.mute, lineHeight: 1.6 }}>
          {state === 'waiting' && 'Confirming your membership. This takes a few seconds.'}
          {state === 'ready' && 'Your membership is active. Let’s set up your plan.'}
          {state === 'slow' && 'Your payment went through, but confirming is taking longer than usual. Continue, and if the app asks you to join again, wait a minute and refresh.'}
        </p>
        {state !== 'waiting' && (
          <button onClick={() => navigate('/onboarding')} style={{ width: '100%', marginTop: 22, padding: 16, borderRadius: 999, border: 'none', background: COLORS.ink, color: COLORS.bg, fontFamily: FONTS.body, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
            Set up my plan
          </button>
        )}
      </div>
    </div>
  );
}

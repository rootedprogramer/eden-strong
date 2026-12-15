import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';
import { COLORS } from '../brand/tokens';

// The app opens on the landing page. If the member is already signed in,
// skip it (and the sign-in page) and take them straight to Today.
export default function SignedInRedirect({ children }) {
  const [status, setStatus] = useState('checking'); // checking | authed | anon

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setStatus(data.session ? 'authed' : 'anon'));
  }, []);

  if (status === 'checking') return <div style={{ minHeight: '100vh', background: COLORS.bg }} />;
  if (status === 'authed') return <Navigate to="/dashboard" replace />;
  return children;
}

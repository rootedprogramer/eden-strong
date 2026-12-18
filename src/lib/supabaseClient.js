import { createClient } from '@supabase/supabase-js';
import { SITE_BRAND } from '../brand/site';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    'Missing Supabase env vars — copy .env.example to .env and fill in your project URL + anon key.'
  );
}

// Each app tells the database which edition it is (women, men or together), so
// one account can use Eden Strong, Fidoryn and Everlasting Love and each app
// shows its own programs, devotions, meal plans and community.
export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey,
  SITE_BRAND ? { global: { headers: { 'x-edition': SITE_BRAND } } } : undefined
);

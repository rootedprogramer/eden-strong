import { supabase } from './supabaseClient';

// Prayer: my private list, plus shared requests other members can pray for.

async function uid() {
  const { data } = await supabase.auth.getUser();
  return data?.user?.id || null;
}

// ---- My prayer list (private) ----
export async function loadMyList() {
  const user = await uid();
  const { data } = await supabase.from('prayer_list').select('*').eq('user_id', user).order('created_at', { ascending: false });
  return data || [];
}
export async function addToMyList(text) {
  const user = await uid();
  return supabase.from('prayer_list').insert({ user_id: user, text: text.trim() });
}
export async function setAnswered(id, answered) {
  return supabase.from('prayer_list').update({ answered_at: answered ? new Date().toISOString() : null }).eq('id', id);
}
export async function removeFromMyList(id) {
  return supabase.from('prayer_list').delete().eq('id', id);
}

// ---- Shared requests ----
export async function loadFeed() {
  const { data } = await supabase.rpc('prayer_feed', { max_rows: 150 });
  return data || [];
}
export async function submitRequest({ text, anonymous, edition, alsoMine }) {
  const user = await uid();
  const { data: profile } = await supabase.from('user_profiles').select('name').eq('id', user).maybeSingle();
  const first = (profile?.name || '').trim().split(/\s+/)[0] || null;
  const res = await supabase.from('prayer_requests').insert({
    user_id: user, edition, text: text.trim(), anonymous, author_name: anonymous ? null : first,
  });
  if (!res.error && alsoMine) await addToMyList(text);
  return res;
}
export async function togglePrayed(id) {
  const { data } = await supabase.rpc('toggle_prayed', { req: id });
  return data;
}
export async function markRequestAnswered(id, answered) {
  return supabase.from('prayer_requests').update({ answered_at: answered ? new Date().toISOString() : null }).eq('id', id);
}
export async function deleteRequest(id) {
  return supabase.from('prayer_requests').delete().eq('id', id);
}

export const anonLabel = (editionId) => (editionId === 'men' ? 'A brother' : editionId === 'together' ? 'A couple' : 'A sister');

export function timeAgo(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return 'just now';
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

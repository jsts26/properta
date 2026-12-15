import { supabase, isConfigured } from './supabase';

// Central authentication helpers built on the shared Supabase client.
// All failures resolve to plain error codes so the UI can localize them.

function mapAuthError(error) {
  const code = error?.code || error?.status || '';
  const msg = (error?.message || '').toLowerCase();
  if (code === '400' && msg.includes('invalid login')) return 'invalid';
  if (msg.includes('invalid login credentials')) return 'invalid';
  if (msg.includes('email not confirmed')) return 'unconfirmed';
  if (msg.includes('too many requests')) return 'rate';
  if (msg.includes('rate limit')) return 'rate';
  if (msg.includes('already registered')) return 'exists';
  if (msg.includes('password')) return 'weakpass';
  if (msg.includes('unable to validate') || msg.includes('valid email')) return 'invalidEmail';
  return 'generic';
}

export async function signInWithPassword({ email, password }) {
  if (!isConfigured || !supabase) return { ok: false, code: 'config' };
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, code: mapAuthError(error) };
  const profile = await fetchProfile(data?.user?.id);
  return { ok: true, user: data.user, profile };
}

export async function signUp({ email, password, name }) {
  if (!isConfigured || !supabase) return { ok: false, code: 'config' };
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name, preferred_language: 'mk' },
      emailRedirectTo: `${window.location.origin}/`,
    },
  });
  if (error) return { ok: false, code: mapAuthError(error) };
  return { ok: true, needsConfirmation: !data.session };
}

export async function signOut() {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function fetchProfile(userId) {
  if (!supabase || !userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('user_id, full_name, role, preferred_language')
    .eq('user_id', userId)
    .maybeSingle();
  if (error || !data) return null;
  return data;
}

export function onAuthChange(cb) {
  if (!supabase) return () => {};
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    cb(session);
  });
  return () => data.subscription.unsubscribe();
}

// One-off session read for imperative flows (e.g. the listing form submit).
// Returns { user, profile } — profile is fetched fresh so the agency link
// uses the current database role, not a cached value.
export async function sessionUser() {
  if (!supabase) return { user: null, profile: null };
  const { data } = await supabase.auth.getSession();
  const user = data?.session?.user || null;
  if (!user) return { user: null, profile: null };
  const profile = await fetchProfile(user.id);
  return { user, profile };
}

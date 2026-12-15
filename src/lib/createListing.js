import { supabase } from './supabase';

// Creates a listing from the List Property form.
// Returns { ok: true } or { ok: false, code } with codes the UI localizes.
// status/is_verified are NEVER sent: the database defaults the listing to
// 'pending' and column grants forbid the client from writing those columns.

export async function createListing({ user, profile, form }) {
  if (!supabase) return { ok: false, code: 'config' };
  if (!user) return { ok: false, code: 'auth' };

  // agency link only when the signed-in user actually owns an agency row
  // (RLS limits this query to their own agencies, so a miss = no link).
  let agencyId = null;
  if (profile?.role === 'agency' || profile?.role === 'admin') {
    const { data: agency } = await supabase
      .from('agencies')
      .select('id')
      .eq('owner_id', user.id)
      .limit(1)
      .maybeSingle();
    if (agency?.id) agencyId = agency.id;
  }

  const payload = {
    owner_id: user.id,
    title: form.title.trim(),
    description: form.description.trim(),
    transaction_type: form.mode,
    property_type: form.type,
    city: form.city,
    price_eur: Number(form.price),
    area_sqm: form.area ? Number(form.area) : null,
    bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
    ...(agencyId ? { agency_id: agencyId } : {}),
  };

  const { error } = await supabase.from('listings').insert(payload);
  if (error) {
    const msg = (error.message || '').toLowerCase();
    if (error.code === '42501' || msg.includes('row-level security') || msg.includes('permission')) {
      return { ok: false, code: 'denied' };
    }
    return { ok: false, code: 'generic' };
  }
  return { ok: true };
}

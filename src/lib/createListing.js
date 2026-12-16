
import { supabase } from './supabase';

// Creates a listing and returns its database ID.
// Images will be uploaded separately after this succeeds.
export async function createListing({ user, profile, form }) {
  if (!supabase) return { ok: false, code: 'config' };
  if (!user) return { ok: false, code: 'auth' };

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

  const { data, error } = await supabase
    .from('listings')
    .insert(payload)
    .select('id')
    .single();

  if (error) {
    const msg = (error.message || '').toLowerCase();

    if (
      error.code === '42501' ||
      msg.includes('row-level security') ||
      msg.includes('permission')
    ) {
      return { ok: false, code: 'denied' };
    }

    return { ok: false, code: 'generic' };
  }

  return { ok: true, listingId: data.id };
}

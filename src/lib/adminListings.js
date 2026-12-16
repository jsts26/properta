
import { supabase } from './supabase';

const LISTING_FIELDS = `
  id,
  title,
  description,
  status,
  is_verified,
  transaction_type,
  property_type,
  city,
  neighborhood,
  price_eur,
  price_mkd,
  area_sqm,
  bedrooms,
  bathrooms,
  created_at,
  listing_images (
    id,
    image_url,
    sort_order
  )
`;

export async function fetchAdminListings(status = 'pending') {
  if (!supabase) {
    return { ok: false, code: 'config', listings: [] };
  }

  const { data, error } = await supabase
    .from('listings')
    .select(LISTING_FIELDS)
    .eq('status', status)
    .order('created_at', { ascending: false });

  if (error) {
    return { ok: false, code: 'error', listings: [] };
  }

  return {
    ok: true,
    listings: (data || []).map((listing) => ({
      ...listing,
      listing_images: (listing.listing_images || []).sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
      ),
    })),
  };
}

export async function updateListingStatus(listingId, status) {
  if (!supabase) {
    return { ok: false, code: 'config' };
  }

  if (!['published', 'rejected', 'pending'].includes(status)) {
  return { ok: false, code: 'invalid_status' };
}

  const updates = {
    status,
    is_verified: status === 'published',
  };

  const { error } = await supabase
    .from('listings')
    .update(updates)
    .eq('id', listingId);

 if (error) {
  console.error('Admin listing update failed:', error);
  return {
    ok: false,
    code: 'error',
    message: error.message,
    details: error.details,
    hint: error.hint,
  };
}

  return { ok: true };
}

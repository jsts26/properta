
export async function updateListing(listingId, updates) {
  if (!supabase) {
    return { ok: false, code: 'config' };
  }

  const allowedFields = [
    'title',
    'description',
    'transaction_type',
    'property_type',
    'city',
    'neighborhood',
    'price_eur',
    'price_mkd',
    'area_sqm',
    'bedrooms',
    'bathrooms',
    'floor_number',
    'heating_type',
    'furnishing_status',
    'has_parking',
    'parking_type',
    'has_storage',
  ];

  const cleanUpdates = {};

  for (const field of allowedFields) {
    if (field in updates) {
      cleanUpdates[field] = updates[field];
    }
  }

  const { data, error } = await supabase
    .from('listings')
    .update(cleanUpdates)
    .eq('id', listingId)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('Admin listing edit failed:', error);
    return {
      ok: false,
      code: 'error',
      message: error.message,
    };
  }

  if (!data) {
    return {
      ok: false,
      code: 'no_permission',
      message: 'No row updated. Check admin permissions and RLS.',
    };
  }

  return { ok: true };
}

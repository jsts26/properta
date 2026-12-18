
import { supabase } from './supabase';

export async function fetchAdminListings(status) {
  if (!supabase) {
    return { ok: false, code: 'config', listings: [] };
  }

  const { data, error } = await supabase
    .from('listings')
    .select(`
      *,
      listing_images (
        id,
        listing_id,
        image_url,
        sort_order,
        created_at
      )
    `)
    .eq('status', status)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Admin listings fetch failed:', error);
    return {
      ok: false,
      code: 'error',
      message: error.message,
      listings: [],
    };
  }

  return {
    ok: true,
    listings: data || [],
  };
}

export async function updateListingStatus(listingId, status) {
  if (!supabase) {
    return { ok: false, code: 'config' };
  }

  const { data, error } = await supabase
    .from('listings')
    .update({ status })
    .eq('id', listingId)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('Admin listing status update failed:', error);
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
    'address',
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
    'phone',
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

export async function setMainListingImage(listingId, imageId) {
  if (!supabase) {
    return { ok: false, code: 'config' };
  }

  const { data: image, error: fetchError } = await supabase
    .from('listing_images')
    .select('id, listing_id, sort_order')
    .eq('id', imageId)
    .eq('listing_id', listingId)
    .maybeSingle();

  if (fetchError || !image) {
    return {
      ok: false,
      code: 'error',
      message: fetchError?.message || 'Image not found',
    };
  }

  const { data: images, error: updateError } = await supabase
    .from('listing_images')
    .select('id, sort_order')
    .eq('listing_id', listingId);

  if (updateError) {
    return {
      ok: false,
      code: 'error',
      message: updateError.message,
    };
  }

  const updates = images.map((item) => ({
    id: item.id,
    listing_id: listingId,
    sort_order: item.id === imageId ? 0 : item.sort_order + 1,
  }));

  for (const item of updates) {
    const { error } = await supabase
      .from('listing_images')
      .update({ sort_order: item.sort_order })
      .eq('id', item.id)
      .eq('listing_id', listingId);

    if (error) {
      return {
        ok: false,
        code: 'error',
        message: error.message,
      };
    }
  }

  return { ok: true };
}

export async function deleteListingImage(listingId, imageId) {
  if (!supabase) {
    return { ok: false, code: 'config' };
  }

  const { data: image, error: fetchError } = await supabase
    .from('listing_images')
    .select('id, listing_id, image_url')
    .eq('id', imageId)
    .eq('listing_id', listingId)
    .maybeSingle();

  if (fetchError || !image) {
    return {
      ok: false,
      code: 'error',
      message: fetchError?.message || 'Image not found',
    };
  }

  const marker = '/storage/v1/object/public/listing-images/';
  const markerIndex = image.image_url.indexOf(marker);

  if (markerIndex !== -1) {
    const imagePath = decodeURIComponent(
      image.image_url.substring(markerIndex + marker.length)
    );

    const { error: storageError } = await supabase.storage
      .from('listing-images')
      .remove([imagePath]);

    if (storageError) {
      return {
        ok: false,
        code: 'error',
        message: storageError.message,
      };
    }
  }

  const { error: deleteError } = await supabase
    .from('listing_images')
    .delete()
    .eq('id', imageId)
    .eq('listing_id', listingId);

  if (deleteError) {
    return {
      ok: false,
      code: 'error',
      message: deleteError.message,
    };
  }

  return { ok: true };
}

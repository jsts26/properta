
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

  const { data: images, error: fetchError } = await supabase
    .from('listing_images')
    .select('id, sort_order')
    .eq('listing_id', listingId)
    .order('sort_order', { ascending: true });

  if (fetchError) {
    return { ok: false, code: 'error', message: fetchError.message };
  }

  const selectedImage = images.find((image) => image.id === imageId);

  if (!selectedImage) {
    return { ok: false, code: 'invalid_image' };
  }

  const reorderedImages = [
    selectedImage,
    ...images.filter((image) => image.id !== imageId),
  ];

  for (let index = 0; index < reorderedImages.length; index++) {
    const { error } = await supabase
      .from('listing_images')
      .update({ sort_order: index })
      .eq('id', reorderedImages[index].id)
      .eq('listing_id', listingId);

    if (error) {
      return { ok: false, code: 'error', message: error.message };
    }
  }

  return { ok: true };
}


export async function deleteListingImage(listingId, imageId) {
  if (!supabase) {
    return { ok: false, code: 'config' };
  }

  // 1. Get the image record
  const { data: image, error: fetchError } = await supabase
    .from('listing_images')
    .select('id, image_url')
    .eq('id', imageId)
    .eq('listing_id', listingId)
    .maybeSingle();

  if (fetchError) {
    return {
      ok: false,
      code: 'fetch_error',
      message: fetchError.message,
    };
  }

  if (!image) {
    return { ok: false, code: 'not_found' };
  }

  // 2. Extract the Storage path
  const storageMarker = '/storage/v1/object/public/listing-images/';
  const markerIndex = image.image_url.indexOf(storageMarker);

  if (markerIndex === -1) {
    return {
      ok: false,
      code: 'invalid_storage_path',
      message: 'Could not identify the storage file path.',
    };
  }

  const storagePath = decodeURIComponent(
    image.image_url.substring(markerIndex + storageMarker.length)
  );

  // 3. Delete the original file from Storage
  const { data: removedFiles, error: storageError } = await supabase.storage
    .from('listing-images')
    .remove([storagePath]);

  if (storageError) {
    return {
      ok: false,
      code: 'storage_error',
      message: storageError.message,
    };
  }

  if (!removedFiles || removedFiles.length === 0) {
    return {
      ok: false,
      code: 'storage_file_not_removed',
      message: 'Storage did not confirm file deletion.',
    };
  }

  // 4. Delete the database record
  const { error: deleteError } = await supabase
    .from('listing_images')
    .delete()
    .eq('id', imageId)
    .eq('listing_id', listingId);

  if (deleteError) {
    return {
      ok: false,
      code: 'database_error',
      message: deleteError.message,
    };
  }

  return { ok: true };
}


import { supabase } from './supabase';

// Creates a listing and returns its database ID.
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
    phone: form.phone.trim(),
    price_eur: Number(form.price),
    area_sqm: form.area ? Number(form.area) : null,
    bedrooms: form.bedrooms ? Number(form.bedrooms) : null,
    bathrooms: form.bathrooms ? Number(form.bathrooms) : null,

    floor_number:
      form.floorNumber !== '' ? Number(form.floorNumber) : null,

    heating_type: form.heatingType || null,
    furnishing_status: form.furnishingStatus || null,

    has_parking:
      form.hasParking === 'yes'
        ? true
        : form.hasParking === 'no'
          ? false
          : null,

    parking_type:
      form.hasParking === 'yes'
        ? form.parkingType || null
        : null,

    has_storage:
      form.hasStorage === 'yes'
        ? true
        : form.hasStorage === 'no'
          ? false
          : null,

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

    console.error('Create listing failed:', error);
    return { ok: false, code: 'generic' };
  }

  return { ok: true, listingId: data.id };
}

// Uploads listing photos and saves their public URLs.
export async function uploadListingImages(listingId, images) {
  if (!supabase) return { ok: false, uploaded: 0 };

  const uploadedPaths = [];
  const imageRows = [];

  
for (const [index, image] of images.entries()) {
    const file = image.file || image;

    if (!file || !file.name) continue;

    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '-');

    const path = `${listingId}/${crypto.randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from('listing-images')
      .upload(path, file, {
        contentType: file.type,
        upsert: false,
      });


    if (uploadError) continue;

    uploadedPaths.push(path);

    const { data } = supabase.storage
      .from('listing-images')
      .getPublicUrl(path);

    imageRows.push({
      listing_id: listingId,
      image_url: data.publicUrl,
      sort_order: index,
    });
  }

  if (imageRows.length === 0) {
    return {
      ok: images.length === 0,
      uploaded: 0,
      failed: images.length,
    };
  }

  const { error: insertError } = await supabase
    .from('listing_images')
    .insert(imageRows);

  if (insertError) {
    await supabase.storage
      .from('listing-images')
      .remove(uploadedPaths);

    return {
      ok: false,
      uploaded: 0,
      failed: images.length,
    };
  }

  return {
    ok: true,
    uploaded: imageRows.length,
    failed: images.length - imageRows.length,
  };
}

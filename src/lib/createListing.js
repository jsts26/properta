
import { supabase } from './supabase';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const MAX_IMAGE_DIMENSION = 1920;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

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
    neighborhood: form.neighborhood || 'all',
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

// Validates and compresses an image in the browser.
async function prepareImage(file) {
  if (!file || !file.type) {
    throw new Error('Invalid image file.');
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error('Only JPG, PNG and WebP images are allowed.');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error('Image size must not exceed 5 MB.');
  }

  const bitmap = await createImageBitmap(file);

  try {
    const width = bitmap.width;
    const height = bitmap.height;

    const scale = Math.min(
      1,
      MAX_IMAGE_DIMENSION / Math.max(width, height)
    );

    const canvas = document.createElement('canvas');

    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));

    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('Could not process image.');
    }

    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) resolve(result);
          else reject(new Error('Image compression failed.'));
        },
        'image/webp',
        0.82
      );
    });

    const safeBaseName = file.name
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '-')
      .slice(0, 60);

    return new File(
      [blob],
      `${safeBaseName || 'property-image'}.webp`,
      { type: 'image/webp' }
    );
  } finally {
    bitmap.close();
  }
}

// Uploads listing photos and saves their public URLs.
export async function uploadListingImages(listingId, images) {
  if (!supabase) {
    return {
      ok: false,
      uploaded: 0,
      failed: images.length,
      message: 'Supabase is not configured.',
    };
  }

  const uploadedPaths = [];
  const imageRows = [];
  const errors = [];

  for (const [index, image] of images.entries()) {
    const file = image.file || image;

    try {
      const preparedFile = await prepareImage(file);

      const path =
        `${listingId}/${crypto.randomUUID()}-${preparedFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from('listing-images')
        .upload(path, preparedFile, {
          contentType: 'image/webp',
          upsert: false,
        });

      if (uploadError) {
        errors.push(uploadError.message);
        continue;
      }

      uploadedPaths.push(path);

      const { data } = supabase.storage
        .from('listing-images')
        .getPublicUrl(path);

      imageRows.push({
        listing_id: listingId,
        image_url: data.publicUrl,
        sort_order: index,
      });
    } catch (error) {
      errors.push(error.message || 'Image processing failed.');
    }
  }

  if (imageRows.length === 0) {
    return {
      ok: images.length === 0,
      uploaded: 0,
      failed: images.length,
      message: errors[0] || 'No images were uploaded.',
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
      message: insertError.message,
    };
  }

  return {
    ok: true,
    uploaded: imageRows.length,
    failed: images.length - imageRows.length,
    message: errors[0] || null,
  };
}

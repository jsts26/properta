import { supabase, isConfigured } from './supabase';

const CITY_KEYS = ['skopje', 'ohrid', 'tetovo', 'gostivar'];

const PLACEHOLDER_IMAGE =
  'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function mapListing(row) {
  const images = (row.listing_images || [])
    .slice()
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));

  const city = (row.city || '').toLowerCase();

  return {
    id: row.id,
    mode: row.transaction_type,
    type: row.property_type,
    city: CITY_KEYS.includes(city) ? city : 'other',
    neighborhood: row.neighborhood || 'all',
    placeLabel: row.neighborhood
      ? `${row.neighborhood}, ${row.city}`
      : row.city,
    place: city,
    phone: row.phone,
    price: Number(row.price_eur),
    area: row.area_sqm != null ? Number(row.area_sqm) : null,
    rooms: row.bedrooms,
    bathrooms: row.bathrooms,
    floorNumber: row.floor_number,
    heatingType: row.heating_type,
    furnishingStatus: row.furnishing_status,
    hasParking: row.has_parking,
    parkingType: row.parking_type,
    hasStorage: row.has_storage,
    verified: row.is_verified,
    image: images[0]?.image_url || PLACEHOLDER_IMAGE,
images: images.map((img) => img.image_url),
    title: row.title,
  };
}

export async function fetchPublishedListings() {
  if (!isConfigured || !supabase) {
    return { ok: false, code: 'config', listings: [] };
  }

  try {
    const { data, error } = await supabase
      .from('listings')
      .select(
        `id, title, transaction_type, property_type, city, phone, neighborhood,
         price_eur, area_sqm, bedrooms, bathrooms, floor_number,
         heating_type, furnishing_status, has_parking, parking_type,
         has_storage, is_verified,
         listing_images ( image_url, sort_order )`
      )
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(60)
      .order('sort_order', {
        referencedTable: 'listing_images',
        ascending: true,
      });

    if (error) return { ok: false, code: 'error', listings: [] };

    return { ok: true, listings: (data || []).map(mapListing) };
  } catch {
    return { ok: false, code: 'error', listings: [] };
  }
}export async function fetchPublishedListingById(id) {
  if (!isConfigured || !supabase) {
    return { ok: false, code: 'config', listing: null };
  }

  try {
    const { data, error } = await supabase
      .from('listings')
      .select(
        `id, title, transaction_type, property_type, city, phone, neighborhood,
         price_eur, area_sqm, bedrooms, bathrooms, floor_number,
         heating_type, furnishing_status, has_parking, parking_type,
         has_storage, is_verified,
         listing_images ( image_url, sort_order )`
      )
      .eq('id', id)
      .eq('status', 'published')
      .maybeSingle();

    if (error || !data) {
      return { ok: false, code: 'error', listing: null };
    }

    console.log('Fetched listing phone:', data.phone);
console.log('Mapped listing phone:', mapListing(data).phone);

return { ok: true, listing: mapListing(data) };
  } catch {
    return { ok: false, code: 'error', listing: null };
  }
}
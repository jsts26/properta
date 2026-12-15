import { supabase, isConfigured } from './supabase';

// Data layer for the public listings grid.
// Maps database column names to the display shape PropertyCard expects,
// so the card component and its design stay untouched by the data source.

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
    mode: row.transaction_type, // 'rent' | 'sale'
    type: row.property_type, // apartment | house | office | shop | land
    city: CITY_KEYS.includes(city) ? city : 'other',
    placeLabel: row.neighborhood ? `${row.neighborhood}, ${row.city}` : row.city,
    place: city, // fallback key for the card's place lookup
    price: Number(row.price_eur),
    area: row.area_sqm != null ? Number(row.area_sqm) : null,
    rooms: row.bedrooms,
    verified: row.is_verified,
    image: images[0]?.image_url || PLACEHOLDER_IMAGE,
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
        `id, title, transaction_type, property_type, city, neighborhood,
         price_eur, area_sqm, bedrooms, is_verified,
         listing_images ( image_url, sort_order )`
      )
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(60)
      .order('sort_order', { referencedTable: 'listing_images', ascending: true });

    if (error) return { ok: false, code: 'error', listings: [] };
    return { ok: true, listings: (data || []).map(mapListing) };
  } catch {
    return { ok: false, code: 'error', listings: [] };
  }
}

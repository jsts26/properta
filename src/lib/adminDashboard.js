
import { supabase } from './supabase';

async function countRows(query) {
  const { count, error } = await query;

  if (error) {
    throw error;
  }

  return count ?? 0;
}

export async function fetchAdminStats() {
  if (!supabase) {
    return { ok: false, code: 'config', stats: null };
  }

  try {
    const [
      totalListings,
      pendingListings,
      publishedListings,
      rejectedListings,
      totalUsers,
      totalAgencies,
    ] = await Promise.all([
      countRows(
        supabase.from('listings')
          .select('id', { count: 'exact', head: true })
      ),
      countRows(
        supabase.from('listings')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'pending')
      ),
      countRows(
        supabase.from('listings')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'published')
      ),
      countRows(
        supabase.from('listings')
          .select('id', { count: 'exact', head: true })
          .eq('status', 'rejected')
      ),
      countRows(
        supabase.from('profiles')
          .select('user_id', { count: 'exact', head: true })
      ),
      countRows(
        supabase.from('agencies')
          .select('id', { count: 'exact', head: true })
      ),
    ]);

    return {
      ok: true,
      stats: {
        totalListings,
        pendingListings,
        publishedListings,
        rejectedListings,
        totalUsers,
        totalAgencies,
      },
    };
  } catch (error) {
    console.error('Admin dashboard stats error:', error);

    return {
      ok: false,
      code: 'error',
      stats: null,
      message: error.message,
    };
  }
}

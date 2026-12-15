import { supabase } from './lib/supabase.js';

export async function testSupabaseConnection() {
  const { error } = await supabase
    .from('connection_test')
    .select('*')
    .limit(1);

  if (error && error.code !== '42P01') {
    console.error('Supabase connection error:', error.message);
    return false;
  }

  console.log('Supabase API connection successful');
  return true;
}
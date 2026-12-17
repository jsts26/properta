import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'ضع_رابط_مشروعك_هنا';
const supabasePublishableKey = 'ضع_مفتاحك_هنا';

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);

export const isConfigured = true;
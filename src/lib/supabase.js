import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xdtvskncnnnprlfxybsz.supabase.co';
const supabasePublishableKey = 'sb_publishable_V1fDcd2Z_q6GewETk_TU_A_4pnLmfPk';

export const supabase = createClient(
  supabaseUrl,
  supabasePublishableKey
);

export const isConfigured = true;
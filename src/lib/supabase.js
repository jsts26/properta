  import { createClient } from '@supabase/supabase-js';
  
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  console.log('Supabase URL loaded:', !!supabaseUrl);
  console.log('Supabase key loaded:', !!supabasePublishableKey);
  function createSafeClient() {
    if (!supabaseUrl || !supabasePublishableKey) return null;
    try {
      return createClient(supabaseUrl, supabasePublishableKey);
    } catch {
      // Invalid URL or key shape: leave the app running, report as disconnected.
      return null;
    }
  }
  
  export const supabase = createSafeClient();
  export const isConfigured = Boolean(supabaseUrl && supabasePublishableKey);

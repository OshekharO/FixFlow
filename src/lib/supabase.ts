import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// The client is intentionally left loosely typed (Database defaults to any) so
// the MVP builds and runs without supabase-js v2 type-resolution issues. The
// Database type in src/types/database.ts documents the schema. Runtime behavior
// is unchanged; SQL/RLS enforce integrity server-side.
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

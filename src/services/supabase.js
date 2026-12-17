import { createClient } from '@supabase/supabase-js';

/**
 * Supabase client (browser-safe).
 *
 * Catalog reads stay empty until VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY are present in `.env`; no mock data is injected.
 * Live queries use the tables defined in `supabase_schema.sql`.
 */
const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client = null;
if (isSupabaseConfigured) {
  try {
    client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  } catch (error) {
    console.warn('[meskwanbar] تعذّر تهيئة عميل Supabase، ستبقى بيانات الكتالوج فارغة.', error);
    client = null;
  }
}

export const supabase = client;
export const isLiveBackend = Boolean(client);

import { createClient } from '@supabase/supabase-js';

/**
 * Server-side Supabase client for SSR/SSG pages.
 * Uses the anon key for public read-only queries (no cookie handling needed).
 * For authenticated server operations, use @supabase/ssr with cookies.
 */
export function createSupabaseServer() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

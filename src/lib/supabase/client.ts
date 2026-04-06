'use client';

import { createClient } from '@supabase/supabase-js';

/**
 * Browser-side Supabase client for client components.
 * Replaces the old src/integrations/supabase/client.ts (which used import.meta.env).
 */
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

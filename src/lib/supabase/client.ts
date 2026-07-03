import { createClient } from "@supabase/supabase-js";

/**
 * Anon-key Supabase client for use in client components. Submissions and
 * admin data all go through server API routes, so this is only here for
 * any future client-side reads that don't need elevated privileges.
 */
export function getSupabaseBrowserClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

  return createClient(url, anonKey);
}

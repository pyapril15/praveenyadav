import { createBrowserClient } from "@supabase/ssr"

function getSupabaseBrowserEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!url || !publishableKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY."
    )
  }

  return { url, publishableKey }
}

/**
 * Creates a browser-side Supabase client for auth flows and client updates.
 * Strictly uses the public publishable key; no anonymous sign-in is enabled.
 */
export function createClient() {
  const { url, publishableKey } = getSupabaseBrowserEnv()
  return createBrowserClient(url, publishableKey)
}

import { createBrowserClient } from "@supabase/ssr"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!

/**
 * Creates a browser-side Supabase client for interactive Client Components
 * using the public publishable key.
 */
export const createClient = () =>
  createBrowserClient(supabaseUrl, supabasePublishableKey)

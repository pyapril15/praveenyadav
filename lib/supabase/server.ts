import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"

function getSupabaseEnv() {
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
 * Creates a cookie-aware Supabase client for Server Components and Route Handlers.
 * Accepts an optional pre-awaited cookie store for compatibility with existing callers.
 */
export async function createClient(
  cookieStore?: Awaited<ReturnType<typeof cookies>>
) {
  const { url, publishableKey } = getSupabaseEnv()
  const resolvedCookies = cookieStore ?? (await cookies())

  return createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return resolvedCookies.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            resolvedCookies.set(name, value, options)
          )
        } catch {
          // Server Components cannot mutate response cookies directly; proxy refreshes sessions.
        }
      },
    },
  })
}

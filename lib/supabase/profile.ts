import { createClient } from "@/lib/supabase/server"
import type { UserProfile } from "@/types/database"
import type { User } from "@supabase/supabase-js"

export interface CurrentProfileResult {
  user: User | null
  profile: UserProfile | null
  isVerified: boolean
}

/**
 * Resolves the signed-in user via `supabase.auth.getUser()` and fetches the
 * matching row from `public.profiles`. Unverified accounts never receive a
 * profile object so protected routes can enforce mandatory email verification.
 */
export async function getCurrentProfile(): Promise<CurrentProfileResult> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user) {
      return { user: null, profile: null, isVerified: false }
    }

    const isVerified = Boolean(user.email_confirmed_at)
    if (!isVerified) {
      return { user, profile: null, isVerified: false }
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("id, email, full_name, avatar_url, role, provider, is_verified")
      .eq("id", user.id)
      .maybeSingle<UserProfile>()

    if (profileError) {
      console.error("Failed to fetch user profile:", profileError.message)
      return { user, profile: null, isVerified: true }
    }

    return { user, profile: profile ?? null, isVerified: true }
  } catch (error) {
    console.error("Unexpected error in getCurrentProfile:", error)
    return { user: null, profile: null, isVerified: false }
  }
}

/**
 * Returns a lightweight verified user profile for rendering auth state in the
 * Navbar without blocking public pages if auth lookup fails.
 */
export async function getVerifiedNavProfile(): Promise<UserProfile | null> {
  const { user, profile, isVerified } = await getCurrentProfile()
  if (!user || !isVerified) return null
  if (profile) return profile

  const fallbackName =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : null
  const fallbackAvatar =
    typeof user.user_metadata?.avatar_url === "string"
      ? user.user_metadata.avatar_url
      : null

  return {
    id: user.id,
    email: user.email ?? "",
    full_name: fallbackName,
    avatar_url: fallbackAvatar,
    role: "client",
    provider: typeof user.app_metadata?.provider === "string" ? user.app_metadata.provider : null,
    is_verified: true,
  }
}

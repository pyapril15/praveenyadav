import { siteConfig } from "@/config/site"
import { DEFAULT_CACHE_TTL_SECONDS, getCachedOrFetch } from "@/lib/redis"
import type { SiteProfile } from "@/types/database"
import type { SupabaseClient } from "@supabase/supabase-js"

const PROFILE_CACHE_KEY = "cache:site_profile"

/** Safe defaults used when Supabase is empty or unreachable. */
export const FALLBACK_PROFILE: SiteProfile = {
  full_name: siteConfig.name,
  headline: siteConfig.headline,
  location: siteConfig.location.display,
  bio: siteConfig.bio,
  status_badge: siteConfig.statusBadge,
  hero_image_url: null,
  email: siteConfig.email,
  github_url: siteConfig.social.github,
  linkedin_url: siteConfig.social.linkedin,
}

async function fetchSiteProfileFromDatabase(
  supabase: SupabaseClient
): Promise<SiteProfile> {
  try {
    const { data, error } = await supabase
      .from("site_profile")
      .select(
        "full_name, headline, location, bio, status_badge, hero_image_url, email, github_url, linkedin_url"
      )
      .limit(1)
      .maybeSingle()

    if (error) {
      console.error("Failed to load site_profile:", error.message)
      return FALLBACK_PROFILE
    }

    if (!data) {
      return FALLBACK_PROFILE
    }

    return {
      full_name: data.full_name || FALLBACK_PROFILE.full_name,
      headline: data.headline || FALLBACK_PROFILE.headline,
      location: data.location || FALLBACK_PROFILE.location,
      bio: data.bio || FALLBACK_PROFILE.bio,
      status_badge: data.status_badge || FALLBACK_PROFILE.status_badge,
      hero_image_url: data.hero_image_url ?? null,
      email: data.email || FALLBACK_PROFILE.email,
      github_url: data.github_url || FALLBACK_PROFILE.github_url,
      linkedin_url: data.linkedin_url || FALLBACK_PROFILE.linkedin_url,
    }
  } catch (error) {
    console.error("Unexpected error loading site_profile:", error)
    return FALLBACK_PROFILE
  }
}

/**
 * Fetches the single `site_profile` row managed by the future admin CMS,
 * cached in Upstash Redis with fallback defaults if the query fails.
 */
export async function getSiteProfile(supabase: SupabaseClient): Promise<SiteProfile> {
  return getCachedOrFetch(
    PROFILE_CACHE_KEY,
    () => fetchSiteProfileFromDatabase(supabase),
    DEFAULT_CACHE_TTL_SECONDS
  )
}

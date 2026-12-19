import { DEFAULT_CACHE_TTL_SECONDS, getCachedOrFetch } from "@/lib/redis"
import type { Project } from "@/types/database"
import type { SupabaseClient } from "@supabase/supabase-js"

const PROJECTS_CACHE_KEY = "cache:featured_projects"

/** Default featured projects shown when Supabase is empty or unreachable. */
export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "fallback-minati",
    slug: "minati-crypto-payment-app",
    category: "MOBILE APP | FLUTTER, FIREBASE",
    title: "Minati Crypto Payment App",
    short_description:
      "Developed a secure mobile payment application for cryptocurrency transactions with real-time market data feeds and streamlined processing.",
    thumbnail_url: null,
  },
  {
    id: "fallback-noteit",
    slug: "noteit-android-app",
    category: "MOBILE APP | FLUTTER",
    title: "NoteIt Android App",
    short_description:
      "Created a cross-platform note-taking mobile application featuring cloud synchronization and reliable offline access.",
    thumbnail_url: null,
  },
  {
    id: "fallback-dictionary",
    slug: "offline-dictionary-application",
    category: "DESKTOP APP | PYTHON, TKINTER",
    title: "Offline Dictionary Application",
    short_description:
      "Engineered a fast desktop word-lookup tool combining natural language processing features with full offline dictionary support.",
    thumbnail_url: null,
  },
]

async function fetchFeaturedProjectsFromDatabase(
  supabase: SupabaseClient
): Promise<Project[]> {
  try {
    const { data, error } = await supabase
      .from("projects")
      .select("id, slug, title, category, short_description, thumbnail_url")
      .eq("is_featured", true)
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .limit(3)

    if (error) {
      console.error("Failed to load projects:", error.message)
      return FALLBACK_PROJECTS
    }

    if (!data || data.length === 0) {
      return FALLBACK_PROJECTS
    }

    return data
  } catch (error) {
    console.error("Unexpected error loading projects:", error)
    return FALLBACK_PROJECTS
  }
}

/**
 * Fetches up to 3 featured, published projects ordered by `sort_order` for the
 * homepage grid, cached in Upstash Redis for quick repeat loads.
 */
export async function getFeaturedProjects(supabase: SupabaseClient): Promise<Project[]> {
  return getCachedOrFetch(
    PROJECTS_CACHE_KEY,
    () => fetchFeaturedProjectsFromDatabase(supabase),
    DEFAULT_CACHE_TTL_SECONDS
  )
}

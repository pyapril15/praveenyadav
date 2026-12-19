import { DEFAULT_CACHE_TTL_SECONDS, getCachedOrFetch } from "@/lib/redis"
import type { Post } from "@/types/database"
import type { SupabaseClient } from "@supabase/supabase-js"

const POSTS_CACHE_KEY = "cache:featured_posts"

/** Default featured posts shown when Supabase is empty or unreachable. */
export const FALLBACK_POSTS: Post[] = [
  {
    id: "fallback-post-crypto",
    slug: "real-time-crypto-interfaces-react-flutter",
    category: "FULL STACK",
    title: "Building Real-Time Crypto Interfaces with React & Flutter",
    excerpt:
      "Notes from integrating live market data feeds and secure payment flows into responsive web and mobile apps.",
    cover_image_url: null,
    status: "coming_soon",
    published_at: null,
  },
  {
    id: "fallback-post-noteit",
    slug: "offline-first-architecture-flutter",
    category: "MOBILE DEV",
    title: "Offline-First Architecture in Flutter Apps",
    excerpt: "Lessons learned from building cloud sync and local storage for NoteIt.",
    cover_image_url: null,
    status: "coming_soon",
    published_at: null,
  },
  {
    id: "fallback-post-nlp",
    slug: "nlp-with-tkinter-fast-desktop-tools",
    category: "PYTHON",
    title: "Combining NLP with Tkinter for Fast Desktop Tools",
    excerpt:
      "How to pair lightweight natural language processing with an offline dictionary backend.",
    cover_image_url: null,
    status: "coming_soon",
    published_at: null,
  },
]

async function fetchFeaturedPostsFromDatabase(
  supabase: SupabaseClient
): Promise<Post[]> {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("id, slug, title, category, excerpt, cover_image_url, status, published_at")
      .eq("is_featured", true)
      .in("status", ["published", "coming_soon"])
      .order("created_at", { ascending: true })
      .limit(3)

    if (error) {
      console.error("Failed to load posts:", error.message)
      return FALLBACK_POSTS
    }

    if (!data || data.length === 0) {
      return FALLBACK_POSTS
    }

    return data
  } catch (error) {
    console.error("Unexpected error loading posts:", error)
    return FALLBACK_POSTS
  }
}

/**
 * Fetches up to 3 featured posts (`published` or `coming_soon`) for the
 * homepage Latest Articles section, cached in Upstash Redis.
 */
export async function getFeaturedPosts(supabase: SupabaseClient): Promise<Post[]> {
  return getCachedOrFetch(
    POSTS_CACHE_KEY,
    () => fetchFeaturedPostsFromDatabase(supabase),
    DEFAULT_CACHE_TTL_SECONDS
  )
}

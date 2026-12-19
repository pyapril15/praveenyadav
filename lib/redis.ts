import { Redis } from "@upstash/redis"

/**
 * Shared Upstash Redis REST client configured from `UPSTASH_REDIS_REST_URL`
 * and `UPSTASH_REDIS_REST_TOKEN` in the environment.
 */
export const redis = Redis.fromEnv()

/** Default cache lifetime (5 minutes) for public homepage Supabase reads. */
export const DEFAULT_CACHE_TTL_SECONDS = 300

/**
 * Reads a cached value from Upstash Redis, falling back to `fetcher` on a
 * cache miss or if Redis is temporarily unreachable.
 */
export async function getCachedOrFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlSeconds: number = DEFAULT_CACHE_TTL_SECONDS
): Promise<T> {
  try {
    const cachedValue = await redis.get<T>(key)
    if (cachedValue !== null && cachedValue !== undefined) {
      return cachedValue
    }
  } catch (error) {
    console.error(`Redis read failed for key "${key}":`, error)
  }

  const freshValue = await fetcher()

  try {
    await redis.set(key, freshValue, { ex: ttlSeconds })
  } catch (error) {
    console.error(`Redis write failed for key "${key}":`, error)
  }

  return freshValue
}

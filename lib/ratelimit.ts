import { redis } from "@/lib/redis"
import { Ratelimit } from "@upstash/ratelimit"

/** Sliding-window limiter for contact form submissions (5 requests per minute per IP). */
export const contactRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  prefix: "ratelimit:contact",
})

/** Sliding-window limiter for newsletter signups (5 requests per minute per IP). */
export const newsletterRateLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(5, "1 m"),
  prefix: "ratelimit:newsletter",
})

/**
 * Extracts the originating client IP from standard proxy headers (`x-forwarded-for`
 * or `x-real-ip`), falling back to `"anonymous"` in local environments.
 */
export function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for")
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim()
    if (firstIp) return firstIp
  }

  const realIp = request.headers.get("x-real-ip")?.trim()
  if (realIp) return realIp

  return "anonymous"
}

/**
 * Evaluates a rate limit check for the incoming request. Fails open if Redis
 * is unreachable so legitimate visitors are not blocked during an outage.
 */
export async function checkRateLimit(
  limiter: Ratelimit,
  request: Request
): Promise<{ allowed: boolean; reset?: number }> {
  try {
    const clientIp = getClientIp(request)
    const result = await limiter.limit(clientIp)
    return { allowed: result.success, reset: result.reset }
  } catch (error) {
    console.error("Rate limit check failed:", error)
    return { allowed: true }
  }
}

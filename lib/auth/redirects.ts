/**
 * Ensures post-auth redirect targets stay strictly on same-origin relative paths
 * to prevent open redirect vulnerabilities via the `next` query parameter.
 */
export function getSafeNextPath(rawNext: string | null | undefined, fallback = "/account"): string {
  if (!rawNext || typeof rawNext !== "string") return fallback
  const trimmed = rawNext.trim()
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback
  }
  return trimmed
}

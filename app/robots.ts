import { siteConfig } from "@/config/site"
import type { MetadataRoute } from "next"

/**
 * Publishes crawler directives allowing all public pages, keeping `/api/`
 * excluded from indexing, and pointing search engines to `sitemap.xml`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}

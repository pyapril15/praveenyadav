import { siteConfig } from "@/config/site"
import type { MetadataRoute } from "next"

/**
 * Publishes crawler directives allowing public pages while excluding private
 * auth, account, callback, and API routes from search indexing.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/account", "/login", "/register", "/auth/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  }
}

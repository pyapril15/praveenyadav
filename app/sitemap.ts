import { siteConfig } from "@/config/site"
import type { MetadataRoute } from "next"

/**
 * Generates the XML sitemap containing only public canonical routes
 * (`/`, `/privacy`, `/terms`). Auth, account, and API routes are excluded.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${siteConfig.url}/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ]
}

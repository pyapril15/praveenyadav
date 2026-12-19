import { siteConfig } from "@/config/site"
import type { MetadataRoute } from "next"

/**
 * Generates the XML sitemap for the public routes of praveenyadav.in.
 * Update this list when new top-level pages launch or move to dedicated subdomains.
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
      url: `${siteConfig.url}/portfolio`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ]
}

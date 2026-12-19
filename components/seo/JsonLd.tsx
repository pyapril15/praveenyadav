import { siteConfig } from "@/config/site"
import type { SiteProfile } from "@/types/database"

interface JsonLdProps {
  profile: SiteProfile
}

/**
 * Renders schema.org `Person` and `WebSite` JSON-LD structured data for search
 * engines and rich link previews.
 */
export function JsonLd({ profile }: JsonLdProps) {
  const personImage = profile.hero_image_url
    ? profile.hero_image_url.startsWith("http")
      ? profile.hero_image_url
      : `${siteConfig.url}${profile.hero_image_url}`
    : `${siteConfig.url}${siteConfig.images.og}`

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: profile.full_name,
        url: siteConfig.url,
        image: personImage,
        jobTitle: profile.headline,
        description: profile.bio,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.region,
          addressCountry: siteConfig.location.country,
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: siteConfig.university,
        },
        sameAs: [profile.github_url, profile.linkedin_url],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.seo.description,
        inLanguage: "en-IN",
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  )
}

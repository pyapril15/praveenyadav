import { MapPinIcon } from "@/components/ui/Icons"
import { SafeImage } from "@/components/ui/SafeImage"
import { siteConfig } from "@/config/site"
import type { SiteProfile } from "@/types/database"

interface HeroSectionProps {
  profile: SiteProfile
}

function MarqueeGroup() {
  return (
    <div className="marquee-group">
      {[0, 1].map((repeat) => (
        <div className="marquee-text" key={repeat}>
          {siteConfig.marqueeItems.map((item) => (
            <span className="marquee-item" key={`${repeat}-${item}`}>
              <span>{item}</span>
              <span className="marquee-dot" aria-hidden="true">
                •
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

export function HeroSection({ profile }: HeroSectionProps) {
  const brandNameUpper = profile.full_name.toUpperCase()

  return (
    <>
      <section id="about" className="hero scroll-mt-20" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero-content-wrapper">
            <div className="hero-image-container">
              <SafeImage
                src={profile.hero_image_url || siteConfig.images.hero}
                alt={`${profile.full_name} — ${profile.headline}`}
                fill
                sizes="(max-width: 768px) 210px, (max-width: 1024px) 260px, 300px"
                priority
                className="hero-image object-cover object-top"
                fallbackLabel={brandNameUpper}
              />
            </div>
            <div className="hero-content">
              <span className="hero-handle">{brandNameUpper}</span>
              <h1 id="hero-heading" className="hero-role">
                {profile.headline}
              </h1>
              <div className="hero-location">
                <MapPinIcon size={16} />
                <span>{profile.location}</span>
              </div>
              <p className="hero-bio">{profile.bio}</p>
              <span className="availability-badge">
                <span className="availability-dot" aria-hidden="true" />
                {profile.status_badge}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div
        className="marquee-wrapper"
        aria-label="Full stack and mobile development. Let's build something amazing. Available for new projects."
      >
        <div className="marquee-content" aria-hidden="true">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </>
  )
}

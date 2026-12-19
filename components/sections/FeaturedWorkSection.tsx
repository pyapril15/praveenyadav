import { SafeImage } from "@/components/ui/SafeImage"
import { siteConfig } from "@/config/site"
import type { Project } from "@/types/database"
import Link from "next/link"

interface FeaturedWorkSectionProps {
  projects: Project[]
}

export function FeaturedWorkSection({ projects }: FeaturedWorkSectionProps) {
  return (
    <section id="work" className="section scroll-mt-20" aria-labelledby="featured-work-heading">
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2 id="featured-work-heading" className="section-title">
            Featured Work
          </h2>
          <Link href={siteConfig.links.portfolio} className="view-all">
            View All
          </Link>
        </div>
        <div className="grid">
          {projects.map((project, index) => (
            <article
              className="card animate-on-scroll"
              style={{ transitionDelay: `${index * 0.08}s` }}
              key={project.id}
            >
              <div className="card-media">
                <SafeImage
                  src={project.thumbnail_url}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="card-image"
                  fallbackLabel="PROJECT PREVIEW"
                />
              </div>
              <div className="card-content">
                <span className="card-tag">{project.category}</span>
                <h3 className="card-title">{project.title}</h3>
                <p className="card-desc">{project.short_description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

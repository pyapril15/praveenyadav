import { ArrowRight } from "@/components/ui/Icons"
import { SafeImage } from "@/components/ui/SafeImage"
import { siteConfig } from "@/config/site"
import type { Post } from "@/types/database"
import Link from "next/link"

interface LatestArticlesSectionProps {
  posts: Post[]
}

function formatPostMeta(post: Post): string {
  if (post.status === "published") {
    if (post.published_at) {
      const parsed = new Date(post.published_at)
      if (!Number.isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      }
    }
    return "Published"
  }
  return "Coming Soon"
}

export function LatestArticlesSection({ posts }: LatestArticlesSectionProps) {
  return (
    <section
      id="blog"
      className="section blog-section scroll-mt-20"
      aria-labelledby="latest-articles-heading"
    >
      <div className="container">
        <div className="section-header animate-on-scroll">
          <h2 id="latest-articles-heading" className="section-title">
            Latest Articles
          </h2>
          <Link href={siteConfig.links.blog} className="view-all">
            View All
          </Link>
        </div>
        <div className="grid">
          {posts.map((post, index) => (
            <article
              className="card animate-on-scroll"
              style={{ transitionDelay: `${index * 0.08}s` }}
              key={post.id}
            >
              <div className="card-media">
                <SafeImage
                  src={post.cover_image_url}
                  alt={`${post.title} article cover`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="card-image"
                  fallbackLabel={post.status === "published" ? "ARTICLE" : "COMING SOON"}
                />
              </div>
              <div className="card-content">
                <div className="card-meta">
                  <span className="card-tag">{post.category}</span>
                  <span className="blog-date">{formatPostMeta(post)}</span>
                </div>
                <h3 className="card-title">{post.title}</h3>
                <p className="card-desc">{post.excerpt}</p>
                <Link href={siteConfig.links.blog} className="read-more">
                  <span>Read More</span>
                  <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

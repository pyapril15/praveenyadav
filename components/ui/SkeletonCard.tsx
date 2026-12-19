export function HeroSkeleton() {
  return (
    <section className="hero" aria-hidden="true">
      <div className="container">
        <div className="hero-content-wrapper">
          <div className="hero-image-container skeleton" />
          <div className="hero-content skeleton-stack">
            <div className="skeleton skeleton-pill" />
            <div className="skeleton skeleton-heading" />
            <div className="skeleton skeleton-heading-short" />
            <div className="skeleton skeleton-line skeleton-line--sm" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line skeleton-line--md" />
            <div className="skeleton skeleton-badge" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function SkeletonCard() {
  return (
    <article className="card" aria-hidden="true">
      <div className="card-media skeleton" />
      <div className="card-content skeleton-card-body">
        <div className="skeleton skeleton-line skeleton-line--xs" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line skeleton-line--md" />
      </div>
    </article>
  )
}

interface CardGridSkeletonProps {
  tinted?: boolean
}

export function CardGridSkeleton({ tinted = false }: CardGridSkeletonProps) {
  return (
    <section
      className={`section${tinted ? " blog-section" : ""}`}
      aria-hidden="true"
    >
      <div className="container">
        <div className="section-header">
          <div className="skeleton skeleton-section-title" />
          <div className="skeleton skeleton-link" />
        </div>
        <div className="grid">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    </section>
  )
}

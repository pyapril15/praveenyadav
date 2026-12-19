import { LoadingProgress } from "@/components/ui/LoadingProgress"
import { CardGridSkeleton, HeroSkeleton } from "@/components/ui/SkeletonCard"

export default function Loading() {
  return (
    <>
      <LoadingProgress />
      <main aria-busy="true" aria-label="Loading content">
        <HeroSkeleton />
        <div className="skeleton-marquee skeleton" aria-hidden="true" />
        <CardGridSkeleton />
        <CardGridSkeleton tinted />
      </main>
    </>
  )
}

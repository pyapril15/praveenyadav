/**
 * Fixed monochrome top progress bar shown during App Router route transitions.
 * Uses CSS-only positioning and transforms to avoid layout shift.
 */
export function LoadingProgress() {
  return (
    <div
      className="route-progress"
      role="progressbar"
      aria-label="Loading page"
      aria-busy="true"
    >
      <div className="route-progress-bar" />
    </div>
  )
}

import { ArrowLeft, Clock, Construction, MailIcon } from "@/components/ui/Icons"
import Link from "next/link"

interface UnderDevelopmentProps {
  section: string
  title: string
  subtitle: string
  eta?: string
}

/**
 * Reusable monochrome placeholder view for routes that are still under active
 * development (currently `/portfolio` and `/blog`).
 */
export function UnderDevelopment({
  section,
  title,
  subtitle,
  eta = "Launching Soon",
}: UnderDevelopmentProps) {
  return (
    <section className="status-page" aria-labelledby="wip-heading">
      <div className="container">
        <div className="status-card">
          <div className="status-icon-box" aria-hidden="true">
            <Construction size={28} strokeWidth={1.6} />
          </div>
          <span className="status-kicker">
            <Clock size={12} strokeWidth={2} aria-hidden="true" />
            <span>
              {section} · {eta}
            </span>
          </span>
          <h1 id="wip-heading" className="status-title">
            {title}
          </h1>
          <p className="status-desc">{subtitle}</p>
          <div className="status-actions">
            <Link href="/" className="btn-primary">
              <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link href="/#contact" className="btn-secondary">
              <MailIcon size={16} strokeWidth={1.8} />
              <span>Contact Me</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

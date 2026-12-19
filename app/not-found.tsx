import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ArrowLeft } from "@/components/ui/Icons"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <section className="status-page" aria-labelledby="not-found-heading">
          <div className="container">
            <div className="status-card">
              <span className="status-code" aria-hidden="true">
                404
              </span>
              <h1 id="not-found-heading" className="status-title">
                Page Not Found
              </h1>
              <p className="status-desc">
                The page you&apos;re looking for doesn&apos;t exist or may have been moved.
              </p>
              <div className="status-actions">
                <Link href="/" className="btn-primary">
                  <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

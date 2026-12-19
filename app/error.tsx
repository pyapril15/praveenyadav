"use client"

import { AlertTriangle, ArrowLeft, RotateCcw } from "@/components/ui/Icons"
import Link from "next/link"
import { useEffect } from "react"

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application error:", error)
  }, [error])

  return (
    <main>
      <section className="status-page" aria-labelledby="error-heading">
        <div className="container">
          <div className="status-card">
            <div className="status-icon-box" aria-hidden="true">
              <AlertTriangle size={28} strokeWidth={1.6} />
            </div>
            <span className="status-kicker">UNEXPECTED ERROR</span>
            <h1 id="error-heading" className="status-title">
              Something went wrong
            </h1>
            <p className="status-desc">
              An unexpected error interrupted this page. You can try again or head back to
              the homepage.
            </p>
            <div className="status-actions">
              <button type="button" onClick={reset} className="btn-primary">
                <RotateCcw size={16} strokeWidth={2} aria-hidden="true" />
                <span>Try Again</span>
              </button>
              <Link href="/" className="btn-secondary">
                <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

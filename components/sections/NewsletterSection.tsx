"use client"

import { validateNewsletterPayload } from "@/lib/validators"
import { type FormEvent, useState } from "react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const validation = validateNewsletterPayload({ email, source_app: "root" })
    if (!validation.ok) {
      setStatus({ type: "error", message: validation.error })
      return
    }

    setLoading(true)
    setStatus(null)

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      })

      const data = (await response.json().catch(() => ({}))) as {
        message?: string
        error?: string
      }

      if (!response.ok) {
        setStatus({
          type: "error",
          message: data.error || "Unable to subscribe right now. Please try again.",
        })
        return
      }

      setStatus({
        type: "success",
        message: data.message || "Subscribed successfully!",
      })
      setEmail("")
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="newsletter animate-on-scroll" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="newsletter-inner">
          <h2 id="newsletter-heading">Stay Updated</h2>
          <p>
            Get notes on full stack development, mobile apps, and Python engineering delivered to
            your inbox.
          </p>
          <form className="form-group" onSubmit={handleSubmit}>
            <input
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (status) setStatus(null)
              }}
              placeholder="Enter your email"
              aria-label="Email address"
              disabled={loading}
              required
            />
            <button type="submit" className="btn-subscribe" disabled={loading}>
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
          {status && (
            <p
              className={`form-status ${
                status.type === "error" ? "form-status--error" : "form-status--success"
              }`}
              role={status.type === "error" ? "alert" : "status"}
            >
              {status.message}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}

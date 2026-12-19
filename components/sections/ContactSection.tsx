"use client"

import { GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "@/components/ui/Icons"
import { validateContactPayload } from "@/lib/validators"
import type { SiteProfile } from "@/types/database"
import { type FormEvent, useState } from "react"

interface ContactSectionProps {
  profile: Pick<
    SiteProfile,
    "full_name" | "email" | "location" | "linkedin_url" | "github_url"
  >
}

export function ContactSection({ profile }: ContactSectionProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  const linkedinLabel = profile.linkedin_url.replace(/^https?:\/\/(www\.)?/, "")
  const githubLabel = profile.github_url.replace(/^https?:\/\/(www\.)?/, "")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const validation = validateContactPayload({
      name,
      email,
      subject,
      message,
      source_app: "root",
    })

    if (!validation.ok) {
      setStatus({ type: "error", message: validation.error })
      return
    }

    setLoading(true)
    setStatus(null)

    try {
      const response = await fetch("/api/contact", {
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
          message: data.error || "Unable to send your message right now. Please try again.",
        })
        return
      }

      setStatus({
        type: "success",
        message: data.message || "Message sent! I will get back to you soon.",
      })
      setName("")
      setEmail("")
      setSubject("")
      setMessage("")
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
    <section
      id="contact"
      className="section contact-section scroll-mt-20"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-wrapper animate-on-scroll">
          <div className="contact-info">
            <h2 id="contact-heading" className="section-title">
              Let&apos;s Work Together
            </h2>
            <p className="contact-desc">
              I&apos;m always open to internships, freelance projects, and engineering
              opportunities. Feel free to reach out.
            </p>
            <div className="contact-details">
              <a className="contact-item" href={`mailto:${profile.email}`}>
                <MailIcon size={18} />
                <span>{profile.email}</span>
              </a>
              <div className="contact-item">
                <MapPinIcon size={18} />
                <span>{profile.location}</span>
              </div>
              <a
                className="contact-item"
                href={profile.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={18} />
                <span>{linkedinLabel}</span>
              </a>
              <a
                className="contact-item"
                href={profile.github_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} />
                <span>{githubLabel}</span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value)
                    if (status) setStatus(null)
                  }}
                  placeholder="Your name"
                  autoComplete="name"
                  disabled={loading}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status) setStatus(null)
                  }}
                  placeholder="your@email.com"
                  autoComplete="email"
                  disabled={loading}
                  required
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={subject}
                onChange={(event) => {
                  setSubject(event.target.value)
                  if (status) setStatus(null)
                }}
                placeholder="What's this about?"
                disabled={loading}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value)
                  if (status) setStatus(null)
                }}
                placeholder="Tell me more..."
                disabled={loading}
                required
              />
            </div>
            <button type="submit" className="btn-submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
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
          </form>
        </div>
      </div>
    </section>
  )
}

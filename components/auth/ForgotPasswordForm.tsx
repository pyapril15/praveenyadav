"use client"

import { AlertCircle, ArrowLeft, CheckCircle2, Loader2, MailIcon } from "@/components/ui/Icons"
import { createClient } from "@/lib/supabase/client"
import { isValidEmail } from "@/lib/validators"
import Link from "next/link"
import { type FormEvent, useState } from "react"

interface ForgotPasswordFormProps {
  initialError?: string
}

/**
 * Requests a Supabase password recovery email redirecting through
 * `/auth/callback?next=/reset-password`.
 */
export function ForgotPasswordForm({ initialError }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState(
    initialError === "expired"
      ? "That recovery link is invalid or has expired. Please request a new one."
      : ""
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const normalizedEmail = email.trim().toLowerCase()
    if (!isValidEmail(normalizedEmail)) {
      setErrorMessage("Please enter a valid email address.")
      return
    }

    setLoading(true)
    setErrorMessage("")

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.resetPasswordForEmail(normalizedEmail, {
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password`,
      })

      if (error) {
        setErrorMessage(
          error.message || "Unable to send a reset link right now. Please try again."
        )
        return
      }

      setSentTo(normalizedEmail)
    } catch {
      setErrorMessage("Unable to send a reset link right now. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (sentTo) {
    return (
      <div className="auth-card auth-card--center">
        <div className="status-icon-box" aria-hidden="true">
          <MailIcon size={26} strokeWidth={1.6} />
        </div>
        <span className="status-kicker">
          <CheckCircle2 size={12} aria-hidden="true" />
          <span>RESET LINK SENT</span>
        </span>
        <h1 id="forgot-heading" className="auth-title">
          Check your email
        </h1>
        <p className="auth-subtitle">
          If an account exists for <strong>{sentTo}</strong>, we&apos;ve sent a password
          reset link. Open it to choose a new password.
        </p>
        <div className="status-actions">
          <Link href="/login" className="btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Login</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-card">
      <div className="auth-header">
        <span className="status-kicker">RECOVERY</span>
        <h1 id="forgot-heading" className="auth-title">
          Forgot your password?
        </h1>
        <p className="auth-subtitle">
          Enter your email address and we&apos;ll send you a secure link to reset your
          password.
        </p>
      </div>

      {errorMessage && (
        <div className="auth-banner auth-banner--error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="forgot-email">Email</label>
          <input
            type="email"
            id="forgot-email"
            name="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (errorMessage) setErrorMessage("")
            }}
            placeholder="you@example.com"
            autoComplete="email"
            disabled={loading}
            required
          />
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? (
            <span className="btn-inline">
              <Loader2 size={16} className="spin" aria-hidden="true" />
              <span>Sending reset link...</span>
            </span>
          ) : (
            "Send Reset Link"
          )}
        </button>
      </form>

      <p className="auth-footer">
        Remembered it?{" "}
        <Link href="/login" className="auth-link">
          Sign in
        </Link>
      </p>
    </div>
  )
}

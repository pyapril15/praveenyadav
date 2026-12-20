"use client"

import { OAuthButtons } from "@/components/auth/OAuthButtons"
import { AlertCircle, CheckCircle2, Loader2, MailIcon } from "@/components/ui/Icons"
import { createClient } from "@/lib/supabase/client"
import { isValidEmail } from "@/lib/validators"
import Link from "next/link"
import { type FormEvent, useState } from "react"

/**
 * Account registration form with mandatory email verification. Never leaves an
 * unverified account signed in after registration.
 */
export function RegisterForm() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [verificationSentTo, setVerificationSentTo] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const trimmedName = fullName.trim()
    const normalizedEmail = email.trim().toLowerCase()

    if (!trimmedName) {
      setErrorMessage("Please enter your full name.")
      return
    }

    if (!isValidEmail(normalizedEmail)) {
      setErrorMessage("Please enter a valid email address.")
      return
    }

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.")
      return
    }

    setLoading(true)
    setErrorMessage("")

    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: { full_name: trimmedName },
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/account`,
        },
      })

      if (error) {
        setErrorMessage(error.message || "Unable to create account right now.")
        setLoading(false)
        return
      }

      // Ensure an unverified user is never left with an active client session.
      if (data.session && !data.user?.email_confirmed_at) {
        await supabase.auth.signOut()
      }

      setVerificationSentTo(normalizedEmail)
    } catch {
      setErrorMessage("Unable to create account right now. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (verificationSentTo) {
    return (
      <div className="auth-card auth-card--center">
        <div className="status-icon-box" aria-hidden="true">
          <MailIcon size={26} strokeWidth={1.6} />
        </div>
        <span className="status-kicker">
          <CheckCircle2 size={12} aria-hidden="true" />
          <span>VERIFICATION REQUIRED</span>
        </span>
        <h1 id="register-heading" className="auth-title">
          Check your email to verify your account
        </h1>
        <p className="auth-subtitle">
          We&apos;ve sent a verification link to <strong>{verificationSentTo}</strong>.
          Open the link to confirm your email address and sign in.
        </p>
        <div className="status-actions">
          <Link href="/login?message=check_email" className="btn-primary">
            Back to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-card">
      <div className="auth-header">
        <span className="status-kicker">CREATE ACCOUNT</span>
        <h1 id="register-heading" className="auth-title">
          Create your account
        </h1>
        <p className="auth-subtitle">
          Email verification is required before you can access your account.
        </p>
      </div>

      {errorMessage && (
        <div className="auth-banner auth-banner--error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <OAuthButtons
        nextPath="/account"
        disabled={loading}
        onError={(message) => setErrorMessage(message)}
      />

      <div className="auth-divider" aria-hidden="true">
        <span>or register with email</span>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="register-name">Full Name</label>
          <input
            type="text"
            id="register-name"
            name="full_name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value)
              if (errorMessage) setErrorMessage("")
            }}
            placeholder="Your full name"
            autoComplete="name"
            disabled={loading}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="register-email">Email</label>
          <input
            type="email"
            id="register-email"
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

        <div className="form-field">
          <label htmlFor="register-password">Password</label>
          <input
            type="password"
            id="register-password"
            name="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              if (errorMessage) setErrorMessage("")
            }}
            placeholder="Minimum 8 characters"
            autoComplete="new-password"
            minLength={8}
            disabled={loading}
            required
          />
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? (
            <span className="btn-inline">
              <Loader2 size={16} className="spin" aria-hidden="true" />
              <span>Creating account...</span>
            </span>
          ) : (
            "Create Account"
          )}
        </button>
      </form>

      <p className="auth-footer">
        Already have an account?{" "}
        <Link href="/login" className="auth-link">
          Sign in
        </Link>
      </p>
    </div>
  )
}

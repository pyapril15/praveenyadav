"use client"

import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
} from "@/components/ui/Icons"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { type FormEvent, useState } from "react"

/**
 * Sets a new password using the active recovery session established by
 * `/auth/callback?next=/reset-password`, then triggers a security alert email.
 */
export function ResetPasswordForm() {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [updated, setUpdated] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    if (password.length < 8) {
      setErrorMessage("Password must be at least 8 characters long.")
      return
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.")
      return
    }

    setLoading(true)
    setErrorMessage("")

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.updateUser({
        password,
        data: { has_password: true },
      })

      if (error) {
        setErrorMessage(
          error.message || "Unable to reset your password. Please try again."
        )
        return
      }

      // Fire security alert template asynchronously without blocking success UX.
      void fetch("/api/auth/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "password_reset" }),
      }).catch(() => undefined)

      setUpdated(true)
    } catch {
      setErrorMessage("Unable to reset your password right now. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (updated) {
    return (
      <div className="auth-card auth-card--center">
        <div className="status-icon-box" aria-hidden="true">
          <KeyRound size={26} strokeWidth={1.6} />
        </div>
        <span className="status-kicker">
          <CheckCircle2 size={12} aria-hidden="true" />
          <span>PASSWORD UPDATED</span>
        </span>
        <h1 id="reset-heading" className="auth-title">
          Your password is all set
        </h1>
        <p className="auth-subtitle">
          You can now sign in with your email and new password anytime.
        </p>
        <div className="status-actions">
          <Link href="/account" className="btn-primary">
            Go to Account
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-card">
      <div className="auth-header">
        <span className="status-kicker">SECURITY</span>
        <h1 id="reset-heading" className="auth-title">
          Set a new password
        </h1>
        <p className="auth-subtitle">
          Choose a strong password with at least 8 characters.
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
          <label htmlFor="reset-password">New Password</label>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              id="reset-password"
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
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              disabled={loading}
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="reset-confirm-password">Confirm Password</label>
          <div className="password-field">
            <input
              type={showConfirm ? "text" : "password"}
              id="reset-confirm-password"
              name="confirm_password"
              value={confirmPassword}
              onChange={(event) => {
                setConfirmPassword(event.target.value)
                if (errorMessage) setErrorMessage("")
              }}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              minLength={8}
              disabled={loading}
              required
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowConfirm((visible) => !visible)}
              aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
              disabled={loading}
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? (
            <span className="btn-inline">
              <Loader2 size={16} className="spin" aria-hidden="true" />
              <span>Updating password...</span>
            </span>
          ) : (
            "Update Password"
          )}
        </button>
      </form>
    </div>
  )
}

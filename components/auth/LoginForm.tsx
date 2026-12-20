"use client"

import { OAuthButtons } from "@/components/auth/OAuthButtons"
import { AlertCircle, CheckCircle2, Eye, EyeOff, Loader2 } from "@/components/ui/Icons"
import { getSafeNextPath } from "@/lib/auth/redirects"
import { createClient } from "@/lib/supabase/client"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { type FormEvent, useState } from "react"

interface LoginFormProps {
  nextParam?: string
  initialError?: string
  initialMessage?: string
}

const INVALID_CREDENTIALS_MESSAGE =
  "Invalid credentials. If you originally signed up with Google, sign in with Google above and set a password in your Account page."

const ERROR_MESSAGES: Record<string, string> = {
  unverified:
    "Please verify your email address before accessing your account. Check your inbox for the verification link.",
  oauth_error:
    "We couldn't complete sign-in with Google. Please try again.",
}

const INFO_MESSAGES: Record<string, string> = {
  check_email:
    "Check your email to verify your account, then come back here to sign in.",
  signed_out: "You have been signed out.",
  signed_out_all: "You have been signed out of all devices.",
  password_reset: "Your password has been updated. You can sign in now.",
}

/**
 * Email/password and Google OAuth sign-in form. Blocks unverified email accounts
 * and gives clear guidance if a Google-only user attempts email/password login.
 */
export function LoginForm({
  nextParam,
  initialError,
  initialMessage,
}: LoginFormProps) {
  const router = useRouter()
  const safeNext = getSafeNextPath(nextParam, "/account")

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState(
    initialError ? ERROR_MESSAGES[initialError] || "Sign-in failed. Please try again." : ""
  )
  const [infoMessage, setInfoMessage] = useState(
    initialMessage ? INFO_MESSAGES[initialMessage] || "" : ""
  )

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (loading) return

    const trimmedEmail = email.trim().toLowerCase()
    if (!trimmedEmail || !password) {
      setErrorMessage("Please enter both your email and password.")
      return
    }

    setLoading(true)
    setErrorMessage("")
    setInfoMessage("")

    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email: trimmedEmail,
        password,
      })

      if (error) {
        const lowerMessage = error.message.toLowerCase()
        setErrorMessage(
          lowerMessage.includes("email not confirmed")
            ? ERROR_MESSAGES.unverified
            : INVALID_CREDENTIALS_MESSAGE
        )
        setLoading(false)
        return
      }

      if (!data.user?.email_confirmed_at) {
        await supabase.auth.signOut()
        setErrorMessage(ERROR_MESSAGES.unverified)
        setLoading(false)
        return
      }

      router.push(safeNext)
      router.refresh()
    } catch {
      setErrorMessage("Unable to sign in right now. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <div className="auth-header">
        <span className="status-kicker">CLIENT ACCESS</span>
        <h1 id="login-heading" className="auth-title">
          Sign in to your account
        </h1>
        <p className="auth-subtitle">
          Access your verified profile and manage your preferences.
        </p>
      </div>

      {errorMessage && (
        <div className="auth-banner auth-banner--error" role="alert">
          <AlertCircle size={16} aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {!errorMessage && infoMessage && (
        <div className="auth-banner auth-banner--info" role="status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{infoMessage}</span>
        </div>
      )}

      <OAuthButtons
        nextPath={safeNext}
        disabled={loading}
        onError={(message) => {
          setErrorMessage(message)
          if (message) setInfoMessage("")
        }}
      />

      <div className="auth-divider" aria-hidden="true">
        <span>or continue with email</span>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="login-email">Email</label>
          <input
            type="email"
            id="login-email"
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
          <div className="form-label-row">
            <label htmlFor="login-password">Password</label>
            <Link href="/forgot-password" className="auth-inline-link">
              Forgot password?
            </Link>
          </div>
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              id="login-password"
              name="password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (errorMessage) setErrorMessage("")
              }}
              placeholder="Enter your password"
              autoComplete="current-password"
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

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? (
            <span className="btn-inline">
              <Loader2 size={16} className="spin" aria-hidden="true" />
              <span>Signing in...</span>
            </span>
          ) : (
            "Sign In"
          )}
        </button>
      </form>

      <p className="auth-footer">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="auth-link">
          Create one
        </Link>
      </p>
    </div>
  )
}

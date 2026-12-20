"use client"

import { GitHubIcon, Loader2 } from "@/components/ui/Icons"
import { createClient } from "@/lib/supabase/client"
import { useState } from "react"

interface OAuthButtonsProps {
  nextPath: string
  onError: (message: string) => void
  disabled?: boolean
}

function GoogleMark() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M21.8 12.23c0-.72-.06-1.42-.18-2.09H12v3.95h5.5a4.7 4.7 0 0 1-2.04 3.09v2.57h3.3c1.93-1.78 3.04-4.4 3.04-7.52Z"
        fill="currentColor"
        opacity="0.88"
      />
      <path
        d="M12 22c2.76 0 5.07-.91 6.76-2.47l-3.3-2.57c-.92.61-2.08.98-3.46.98-2.66 0-4.92-1.8-5.73-4.22H2.86v2.65A10 10 0 0 0 12 22Z"
        fill="currentColor"
        opacity="0.72"
      />
      <path
        d="M6.27 13.72A6 6 0 0 1 5.95 12c0-.6.11-1.18.32-1.72V7.63H2.86A10 10 0 0 0 2 12c0 1.61.39 3.14 1.07 4.49l3.2-2.77Z"
        fill="currentColor"
        opacity="0.56"
      />
      <path
        d="M12 6.06c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.06 2.99 14.76 2 12 2a10 10 0 0 0-9.14 5.63l3.41 2.65C7.08 7.86 9.34 6.06 12 6.06Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Monochrome OAuth buttons for Google and GitHub. Redirects back through
 * `/auth/callback` so the server exchanges the code and enforces verification.
 */
export function OAuthButtons({ nextPath, onError, disabled = false }: OAuthButtonsProps) {
  const [activeProvider, setActiveProvider] = useState<"google" | "github" | null>(null)

  const handleOAuthSignIn = async (provider: "google" | "github") => {
    if (disabled || activeProvider) return
    setActiveProvider(provider)
    onError("")

    try {
      const supabase = createClient()
      const redirectUrl = `${window.location.origin}/auth/callback?next=${encodeURIComponent(
        nextPath
      )}`

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: redirectUrl,
        },
      })

      if (error) {
        onError(error.message || "Unable to start OAuth sign-in. Please try again.")
        setActiveProvider(null)
      }
    } catch {
      onError("Unable to reach authentication service. Please try again.")
      setActiveProvider(null)
    }
  }

  return (
    <div className="oauth-buttons">
      <button
        type="button"
        className="btn-oauth"
        onClick={() => handleOAuthSignIn("google")}
        disabled={disabled || activeProvider !== null}
      >
        {activeProvider === "google" ? (
          <Loader2 size={17} className="spin" aria-hidden="true" />
        ) : (
          <GoogleMark />
        )}
        <span>Continue with Google</span>
      </button>
      <button
        type="button"
        className="btn-oauth"
        onClick={() => handleOAuthSignIn("github")}
        disabled={disabled || activeProvider !== null}
      >
        {activeProvider === "github" ? (
          <Loader2 size={17} className="spin" aria-hidden="true" />
        ) : (
          <GitHubIcon size={17} />
        )}
        <span>Continue with GitHub</span>
      </button>
    </div>
  )
}

"use client"

import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Script from "next/script"
import { useCallback, useEffect, useRef, useState } from "react"

interface GoogleCredentialResponse {
  credential?: string
}

interface GoogleIdentityAccounts {
  id: {
    initialize: (config: {
      client_id: string
      nonce: string
      callback: (response: GoogleCredentialResponse) => void
      cancel_on_tap_outside?: boolean
      context?: "signin" | "signup" | "use"
      itp_support?: boolean
    }) => void
    prompt: () => void
    cancel: () => void
  }
}

declare global {
  interface Window {
    google?: {
      accounts?: GoogleIdentityAccounts
    }
  }
}

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim()

/**
 * Generates a cryptographically random raw nonce and its lowercase SHA-256 hex
 * digest so Supabase `signInWithIdToken` passes strict nonce verification.
 */
async function generateNoncePair(): Promise<{
  rawNonce: string
  hashedNonce: string
}> {
  const randomBytes = new Uint8Array(32)
  crypto.getRandomValues(randomBytes)
  const rawNonce = btoa(String.fromCharCode(...randomBytes))

  const encodedNonce = new TextEncoder().encode(rawNonce)
  const hashBuffer = await crypto.subtle.digest("SHA-256", encodedNonce)
  const hashBytes = Array.from(new Uint8Array(hashBuffer))
  const hashedNonce = hashBytes
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("")

  return { rawNonce, hashedNonce }
}

/**
 * Renders Google One Tap for logged-out visitors on the public root site.
 * Automatically disabled on `admin.praveenyadav.in` and when no client ID is set.
 */
export function GoogleOneTap() {
  const router = useRouter()
  const [scriptLoaded, setScriptLoaded] = useState(false)
  const initializedRef = useRef(false)

  const initializeOneTap = useCallback(async () => {
    if (
      initializedRef.current ||
      !GOOGLE_CLIENT_ID ||
      typeof window === "undefined" ||
      window.location.hostname === "admin.praveenyadav.in" ||
      !window.google?.accounts?.id
    ) {
      return
    }

    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) return

    const { rawNonce, hashedNonce } = await generateNoncePair()
    initializedRef.current = true

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      nonce: hashedNonce,
      context: "signin",
      cancel_on_tap_outside: true,
      itp_support: true,
      callback: async (response: GoogleCredentialResponse) => {
        if (!response.credential) return

        try {
          const { data, error } = await supabase.auth.signInWithIdToken({
            provider: "google",
            token: response.credential,
            nonce: rawNonce,
          })

          if (error || !data.user) {
            console.error("Google One Tap error:", error)
            return
          }

          // Idempotently send welcome email on first verified Google One Tap sign-in.
          void fetch("/api/auth/welcome", { method: "POST" }).catch(() => undefined)

          router.refresh()
        } catch (error) {
          console.error("Google One Tap error:", error)
        }
      },
    })

    window.google.accounts.id.prompt()
  }, [router])

  useEffect(() => {
    if (scriptLoaded || window.google?.accounts?.id) {
      void initializeOneTap()
    }

    return () => {
      window.google?.accounts?.id?.cancel()
    }
  }, [scriptLoaded, initializeOneTap])

  if (!GOOGLE_CLIENT_ID) return null

  return (
    <Script
      src="https://accounts.google.com/gsi/client"
      strategy="afterInteractive"
      onLoad={() => setScriptLoaded(true)}
    />
  )
}

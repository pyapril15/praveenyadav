import { getSafeNextPath } from "@/lib/auth/redirects"
import { sendWelcomeEmailOnce } from "@/lib/email"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

function redirectWithNoIndex(url: string) {
  const response = NextResponse.redirect(url)
  response.headers.set("X-Robots-Tag", "noindex, nofollow")
  return response
}

/**
 * Exchanges an OAuth or email verification/recovery `code` for a Supabase session.
 * Rejects unverified accounts to `/login?error=unverified` and triggers the
 * idempotent `welcome-user` Resend template on first verified sign-in.
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")
  const nextPath = getSafeNextPath(requestUrl.searchParams.get("next"), "/account")
  const origin = requestUrl.origin

  if (!code) {
    return redirectWithNoIndex(`${origin}/login?error=oauth_error`)
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (error || !data.user) {
      console.error("Auth callback exchange failed:", error?.message)
      return redirectWithNoIndex(`${origin}/login?error=oauth_error`)
    }

    if (!data.user.email_confirmed_at) {
      await supabase.auth.signOut()
      return redirectWithNoIndex(`${origin}/login?error=unverified`)
    }

    if (nextPath !== "/reset-password") {
      await sendWelcomeEmailOnce(data.user)
    }

    return redirectWithNoIndex(`${origin}${nextPath}`)
  } catch (error) {
    console.error("Unexpected auth callback error:", error)
    return redirectWithNoIndex(`${origin}/login?error=oauth_error`)
  }
}

import { getSafeNextPath } from "@/lib/auth/redirects"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

/**
 * Exchanges an OAuth or email verification `code` for a Supabase session.
 * Rejects unverified accounts back to `/login?error=unverified`.
 */
export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get("code")
  const nextPath = getSafeNextPath(requestUrl.searchParams.get("next"), "/account")
  const origin = requestUrl.origin

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=oauth_error`)
  }

  try {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)

    if (error || !data.user) {
      console.error("Auth callback exchange failed:", error?.message)
      return NextResponse.redirect(`${origin}/login?error=oauth_error`)
    }

    if (!data.user.email_confirmed_at) {
      await supabase.auth.signOut()
      return NextResponse.redirect(`${origin}/login?error=unverified`)
    }

    return NextResponse.redirect(`${origin}${nextPath}`)
  } catch (error) {
    console.error("Unexpected auth callback error:", error)
    return NextResponse.redirect(`${origin}/login?error=oauth_error`)
  }
}

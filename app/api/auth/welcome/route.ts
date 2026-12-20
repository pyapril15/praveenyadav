import { sendWelcomeEmailOnce } from "@/lib/email"
import { checkRateLimit, contactRateLimit } from "@/lib/ratelimit"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

/**
 * Idempotently sends the `welcome-user` Resend template for the currently
 * authenticated, email-verified user. Safe to call multiple times.
 */
export async function POST(request: Request) {
  const rateLimitResult = await checkRateLimit(contactRateLimit, request)
  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    )
  }

  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user || !user.email_confirmed_at) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 })
    }

    const result = await sendWelcomeEmailOnce(user)
    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error("Welcome email route error:", error)
    return NextResponse.json(
      { error: "Unable to process welcome notification." },
      { status: 500 }
    )
  }
}

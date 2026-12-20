import { checkRateLimit, newsletterRateLimit } from "@/lib/ratelimit"
import { createClient } from "@/lib/supabase/server"
import { validateNewsletterPayload } from "@/lib/validators"
import type { NewsletterPayload } from "@/types/database"
import { NextResponse } from "next/server"

/**
 * Handles `POST /api/newsletter` subscriptions.
 * Rate-limits per IP via Upstash Redis, validates the email address, attaches
 * `user_id` strictly server-side when signed in, and treats duplicates gracefully.
 */
export async function POST(request: Request) {
  const rateLimitResult = await checkRateLimit(newsletterRateLimit, request)
  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    )
  }

  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 })
  }

  const validation = validateNewsletterPayload(body)
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 })
  }

  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const payload: NewsletterPayload = {
      email: validation.data.email,
      source_app: "root",
      ...(user?.id ? { user_id: user.id } : {}),
    }

    const { error } = await supabase.from("newsletter_subscribers").insert([payload])

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { message: "You are already subscribed!" },
          { status: 200 }
        )
      }

      console.error("Newsletter subscription error:", error.code, error.message)
      return NextResponse.json(
        { error: "Unable to subscribe right now. Please try again later." },
        { status: 500 }
      )
    }

    return NextResponse.json({ message: "Subscribed successfully!" }, { status: 201 })
  } catch (error) {
    console.error("Unexpected newsletter error:", error)
    return NextResponse.json(
      { error: "Something went wrong while subscribing. Please try again later." },
      { status: 500 }
    )
  }
}

import { checkRateLimit, contactRateLimit } from "@/lib/ratelimit"
import { validateContactPayload } from "@/lib/validators"
import type { ContactPayload } from "@/types/database"
import { createClient } from "@/utils/supabase/server"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

/**
 * Handles `POST /api/contact` messages.
 * Rate-limits per IP via Upstash Redis, validates all required fields, and
 * persists submissions into `contact_messages` without leaking internal errors.
 */
export async function POST(request: Request) {
  const rateLimitResult = await checkRateLimit(contactRateLimit, request)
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

  const validation = validateContactPayload(body)
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 })
  }

  const payload: ContactPayload = validation.data

  try {
    const supabase = createClient(await cookies())
    const { error } = await supabase.from("contact_messages").insert([payload])

    if (error) {
      console.error("Contact message insert error:", error.code, error.message)
      return NextResponse.json(
        { error: "Unable to send your message right now. Please try again later." },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { message: "Message sent! I will get back to you soon." },
      { status: 201 }
    )
  } catch (error) {
    console.error("Unexpected contact form error:", error)
    return NextResponse.json(
      { error: "Something went wrong while sending your message. Please try again later." },
      { status: 500 }
    )
  }
}

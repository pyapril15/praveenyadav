import { sendSecurityAlertEmail } from "@/lib/email"
import { checkRateLimit, contactRateLimit } from "@/lib/ratelimit"
import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"
import { z } from "zod"

const notifySchema = z.object({
  event: z
    .enum(["password_set", "password_updated", "password_reset"])
    .optional()
    .default("password_updated"),
})

const EVENT_LABELS: Record<z.infer<typeof notifySchema>["event"], string> = {
  password_set: "A password was added to your account",
  password_updated: "Your account password was updated",
  password_reset: "Your account password was reset",
}

/**
 * Triggers the `auth-security-alert` Resend template for the signed-in,
 * verified user after a password change. Recipient email is always derived
 * from the authenticated session, never from request input.
 */
export async function POST(request: Request) {
  const rateLimitResult = await checkRateLimit(contactRateLimit, request)
  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    )
  }

  let body: unknown = {}
  try {
    body = await request.json()
  } catch {
    body = {}
  }

  const parsed = notifySchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid notification event." }, { status: 400 })
  }

  try {
    const supabase = await createClient()
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser()

    if (userError || !user || !user.email || !user.email_confirmed_at) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 })
    }

    const fullName =
      typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : null

    const result = await sendSecurityAlertEmail({
      to: user.email,
      fullName,
      eventLabel: EVENT_LABELS[parsed.data.event],
    })

    return NextResponse.json(result, { status: 200 })
  } catch (error) {
    console.error("Security alert route error:", error)
    return NextResponse.json(
      { error: "Unable to process security alert." },
      { status: 500 }
    )
  }
}

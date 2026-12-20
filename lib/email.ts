import { siteConfig } from "@/config/site"
import { redis } from "@/lib/redis"
import type { User } from "@supabase/supabase-js"
import { Resend } from "resend"

const WELCOME_TEMPLATE_ID =
  process.env.RESEND_WELCOME_TEMPLATE_ID?.trim() || "welcome-user"
const SECURITY_ALERT_TEMPLATE_ID =
  process.env.RESEND_SECURITY_ALERT_TEMPLATE_ID?.trim() || "auth-security-alert"
const DEFAULT_FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL?.trim() || "Praveen Yadav <noreply@praveenyadav.in>"

const sentWelcomeFallback = new Set<string>()

interface SendEmailResult {
  sent: boolean
  skipped?: boolean
  alreadySent?: boolean
}

function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    console.warn("RESEND_API_KEY is not configured; skipping template email send.")
    return null
  }
  return new Resend(apiKey)
}

/**
 * Sends the `welcome-user` Resend template using template variables only
 * (zero hardcoded HTML inside the app).
 */
export async function sendWelcomeEmail(params: {
  to: string
  fullName?: string | null
}): Promise<SendEmailResult> {
  const resend = getResendClient()
  if (!resend) return { sent: false, skipped: true }

  try {
    const { error } = await resend.emails.send({
      from: DEFAULT_FROM_EMAIL,
      to: params.to,
      template: {
        id: WELCOME_TEMPLATE_ID,
        variables: {
          name: params.fullName?.trim() || "there",
          site_url: siteConfig.url,
          account_url: `${siteConfig.url}/account`,
        },
      },
    })

    if (error) {
      console.error("Resend welcome-user template failed:", error.message)
      return { sent: false }
    }

    return { sent: true }
  } catch (error) {
    console.error("Unexpected Resend welcome-user error:", error)
    return { sent: false }
  }
}

/**
 * Sends the `welcome-user` template at most once per verified user ID using
 * an atomic Redis `SET NX` lock (with an in-memory fallback if Redis is down).
 */
export async function sendWelcomeEmailOnce(user: User): Promise<SendEmailResult> {
  if (!user.email || !user.email_confirmed_at) {
    return { sent: false, skipped: true }
  }

  const lockKey = `email:welcome:${user.id}`
  let acquiredLock = false

  try {
    const result = await redis.set(lockKey, "1", { nx: true })
    if (result !== "OK") {
      return { sent: false, alreadySent: true }
    }
    acquiredLock = true
  } catch (error) {
    console.error("Redis welcome-email lock failed; using in-memory fallback:", error)
    if (sentWelcomeFallback.has(user.id)) {
      return { sent: false, alreadySent: true }
    }
    sentWelcomeFallback.add(user.id)
    acquiredLock = true
  }

  const fullName =
    typeof user.user_metadata?.full_name === "string"
      ? user.user_metadata.full_name
      : null

  const sendResult = await sendWelcomeEmail({
    to: user.email,
    fullName,
  })

  // Release the lock if delivery failed (not skipped for missing key) so it can retry.
  if (!sendResult.sent && !sendResult.skipped && acquiredLock) {
    sentWelcomeFallback.delete(user.id)
    try {
      await redis.del(lockKey)
    } catch {
      // Ignore cleanup errors.
    }
  }

  return sendResult
}

/**
 * Sends the `auth-security-alert` Resend template when a user sets, updates,
 * or resets their password.
 */
export async function sendSecurityAlertEmail(params: {
  to: string
  fullName?: string | null
  eventLabel: string
}): Promise<SendEmailResult> {
  const resend = getResendClient()
  if (!resend) return { sent: false, skipped: true }

  const timestamp = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  })

  try {
    const { error } = await resend.emails.send({
      from: DEFAULT_FROM_EMAIL,
      to: params.to,
      template: {
        id: SECURITY_ALERT_TEMPLATE_ID,
        variables: {
          name: params.fullName?.trim() || "there",
          event: params.eventLabel,
          timestamp: `${timestamp} IST`,
          account_url: `${siteConfig.url}/account`,
        },
      },
    })

    if (error) {
      console.error("Resend auth-security-alert template failed:", error.message)
      return { sent: false }
    }

    return { sent: true }
  } catch (error) {
    console.error("Unexpected Resend auth-security-alert error:", error)
    return { sent: false }
  }
}

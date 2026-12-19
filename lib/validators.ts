import type {
  ContactPayload,
  NewsletterPayload,
  ValidationResult,
} from "@/types/database"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_EMAIL_LENGTH = 254
const MAX_SOURCE_APP_LENGTH = 64

function sanitizeSourceApp(value: unknown): string {
  if (typeof value === "string" && value.trim()) {
    return value.trim().slice(0, MAX_SOURCE_APP_LENGTH)
  }
  return "root"
}

/**
 * Checks that an email string matches a basic valid format and fits standard
 * RFC length limits after trimming and lowercasing.
 */
export function isValidEmail(email: string): boolean {
  const normalizedEmail = email.trim().toLowerCase()
  return (
    normalizedEmail.length > 0 &&
    normalizedEmail.length <= MAX_EMAIL_LENGTH &&
    EMAIL_REGEX.test(normalizedEmail)
  )
}

/**
 * Validates and normalizes a newsletter subscription payload shared by both
 * the client form and `POST /api/newsletter`.
 */
export function validateNewsletterPayload(
  input: unknown
): ValidationResult<NewsletterPayload> {
  const record =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {}

  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : ""
  const source_app = sanitizeSourceApp(record.source_app)

  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." }
  }

  return { ok: true, data: { email, source_app } }
}

/**
 * Validates and normalizes a contact form submission shared by both the client
 * form and `POST /api/contact`.
 */
export function validateContactPayload(
  input: unknown
): ValidationResult<ContactPayload> {
  const record =
    typeof input === "object" && input !== null
      ? (input as Record<string, unknown>)
      : {}

  const name = typeof record.name === "string" ? record.name.trim() : ""
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : ""
  const subject = typeof record.subject === "string" ? record.subject.trim() : ""
  const message = typeof record.message === "string" ? record.message.trim() : ""
  const source_app = sanitizeSourceApp(record.source_app)

  if (!name || !email || !subject || !message) {
    return {
      ok: false,
      error: "Please fill in your name, email, subject, and message.",
    }
  }

  if (!isValidEmail(email)) {
    return { ok: false, error: "Please enter a valid email address." }
  }

  return {
    ok: true,
    data: { name, email, subject, message, source_app },
  }
}

import type {
  ContactPayload,
  NewsletterPayload,
  ValidationResult,
} from "@/types/database"
import { z } from "zod"

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Please enter a valid email address.")
  .max(254, "Please enter a valid email address.")
  .email("Please enter a valid email address.")

export const newsletterSchema = z.object({
  email: emailSchema,
  source_app: z
    .string()
    .trim()
    .max(64)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : "root")),
})

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please fill in your name, email, subject, and message.")
    .max(120, "Name must be 120 characters or fewer."),
  email: emailSchema,
  subject: z
    .string()
    .trim()
    .min(1, "Please fill in your name, email, subject, and message.")
    .max(200, "Subject must be 200 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Please fill in your name, email, subject, and message.")
    .max(5000, "Message must be 5,000 characters or fewer."),
  source_app: z
    .string()
    .trim()
    .max(64)
    .optional()
    .transform((value) => (value && value.length > 0 ? value : "root")),
})

/**
 * Validates an email address using the shared Zod email schema.
 */
export function isValidEmail(email: string): boolean {
  return emailSchema.safeParse(email).success
}

/**
 * Validates and normalizes a newsletter subscription payload shared by both
 * the client form and `POST /api/newsletter`.
 */
export function validateNewsletterPayload(
  input: unknown
): ValidationResult<NewsletterPayload> {
  const result = newsletterSchema.safeParse(input)
  if (!result.success) {
    return {
      ok: false,
      error: result.error.issues[0]?.message || "Please enter a valid email address.",
    }
  }
  return { ok: true, data: result.data }
}

/**
 * Validates and normalizes a contact form submission shared by both the client
 * form and `POST /api/contact`.
 */
export function validateContactPayload(
  input: unknown
): ValidationResult<ContactPayload> {
  const result = contactSchema.safeParse(input)
  if (!result.success) {
    return {
      ok: false,
      error:
        result.error.issues[0]?.message ||
        "Please fill in your name, email, subject, and message.",
    }
  }
  return { ok: true, data: result.data }
}

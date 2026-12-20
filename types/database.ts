export interface SiteProfile {
  full_name: string
  headline: string
  location: string
  bio: string
  status_badge: string
  hero_image_url: string | null
  email: string
  github_url: string
  linkedin_url: string
}

export interface Project {
  id: string
  slug: string
  title: string
  category: string
  short_description: string
  thumbnail_url: string | null
}

export interface Post {
  id: string
  slug: string
  title: string
  category: string
  excerpt: string
  cover_image_url: string | null
  status: string
  published_at: string | null
}

export type UserRole = "admin" | "client" | (string & {})

export interface UserProfile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: UserRole
  provider: string | null
  is_verified: boolean
}

export interface NewsletterPayload {
  email: string
  source_app: string
  user_id?: string
}

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  source_app: string
  user_id?: string
}

export type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string }

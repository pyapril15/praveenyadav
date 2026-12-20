"use client"

import {
  AlertCircle,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  Loader2,
  LogOut,
  ShieldCheck,
  User,
} from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import { createClient } from "@/lib/supabase/client"
import type { UserProfile } from "@/types/database"
import { useRouter } from "next/navigation"
import { type FormEvent, useState } from "react"

interface AccountPanelProps {
  profile: UserProfile
}

/**
 * Verified client account panel allowing users to view their RBAC profile,
 * update only their `full_name`, sign out, or open the Admin CMS when `role === "admin"`.
 */
export function AccountPanel({ profile }: AccountPanelProps) {
  const router = useRouter()
  const [fullName, setFullName] = useState(profile.full_name ?? "")
  const [saving, setSaving] = useState(false)
  const [signingOut, setSigningOut] = useState(false)
  const [avatarError, setAvatarError] = useState(false)
  const [status, setStatus] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  const displayName = fullName.trim() || profile.full_name || profile.email
  const providerLabel = (profile.provider || "email").toUpperCase()
  const roleLabel = profile.role.toUpperCase()

  const handleProfileSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (saving) return

    const trimmedName = fullName.trim()
    if (!trimmedName) {
      setStatus({ type: "error", message: "Full name cannot be empty." })
      return
    }

    setSaving(true)
    setStatus(null)

    try {
      const supabase = createClient()
      // Only `full_name` is sent; `role` and `is_verified` are never editable by clients.
      const { error } = await supabase
        .from("profiles")
        .update({ full_name: trimmedName })
        .eq("id", profile.id)

      if (error) {
        setStatus({
          type: "error",
          message: "Unable to update your name right now. Please try again.",
        })
        return
      }

      setStatus({ type: "success", message: "Profile updated." })
      router.refresh()
    } catch {
      setStatus({
        type: "error",
        message: "Unable to update your name right now. Please try again.",
      })
    } finally {
      setSaving(false)
    }
  }

  const handleSignOut = async () => {
    if (signingOut) return
    setSigningOut(true)

    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      router.push("/login?message=signed_out")
      router.refresh()
    } catch {
      setStatus({
        type: "error",
        message: "Unable to sign out right now. Please try again.",
      })
      setSigningOut(false)
    }
  }

  return (
    <div className="account-card">
      <div className="account-header">
        <div className="account-identity">
          <div className="account-avatar">
            {profile.avatar_url && !avatarError ? (
              <img
                src={profile.avatar_url}
                alt={displayName}
                className="account-avatar-img"
                onError={() => setAvatarError(true)}
              />
            ) : (
              <User size={28} strokeWidth={1.6} aria-hidden="true" />
            )}
          </div>
          <div className="account-identity-text">
            <h1 id="account-heading" className="account-name">
              {displayName}
            </h1>
            <p className="account-email">{profile.email}</p>
          </div>
        </div>

        <div className="account-badges">
          <span className="account-badge">
            <ShieldCheck size={13} aria-hidden="true" />
            <span>{roleLabel}</span>
          </span>
          <span className="account-badge account-badge--muted">
            <span>{providerLabel}</span>
          </span>
          {profile.is_verified && (
            <span className="account-badge account-badge--verified">
              <BadgeCheck size={13} aria-hidden="true" />
              <span>VERIFIED</span>
            </span>
          )}
        </div>
      </div>

      <form className="account-form" onSubmit={handleProfileSave}>
        <div className="form-field">
          <label htmlFor="account-full-name">Full Name</label>
          <input
            type="text"
            id="account-full-name"
            name="full_name"
            value={fullName}
            onChange={(event) => {
              setFullName(event.target.value)
              if (status) setStatus(null)
            }}
            placeholder="Your full name"
            autoComplete="name"
            disabled={saving}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="account-email-readonly">Email Address</label>
          <input
            type="email"
            id="account-email-readonly"
            value={profile.email}
            readOnly
            disabled
          />
        </div>

        {status && (
          <div
            className={`auth-banner ${
              status.type === "error" ? "auth-banner--error" : "auth-banner--info"
            }`}
            role={status.type === "error" ? "alert" : "status"}
          >
            {status.type === "error" ? (
              <AlertCircle size={16} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={16} aria-hidden="true" />
            )}
            <span>{status.message}</span>
          </div>
        )}

        <div className="account-actions">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? (
              <span className="btn-inline">
                <Loader2 size={16} className="spin" aria-hidden="true" />
                <span>Saving...</span>
              </span>
            ) : (
              "Save Changes"
            )}
          </button>

          {profile.role === "admin" && (
            <a
              href={siteConfig.subdomains.admin}
              className="btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Open Admin CMS</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            className="btn-secondary account-signout"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            {signingOut ? (
              <Loader2 size={15} className="spin" aria-hidden="true" />
            ) : (
              <LogOut size={15} aria-hidden="true" />
            )}
            <span>{signingOut ? "Signing out..." : "Sign Out"}</span>
          </button>
        </div>
      </form>
    </div>
  )
}

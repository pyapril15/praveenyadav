"use client"

import {
  AlertCircle,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  ShieldCheck,
  User,
} from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import { createClient } from "@/lib/supabase/client"
import type { UserProfile } from "@/types/database"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { type FormEvent, useEffect, useState } from "react"

interface AccountPanelProps {
  profile: UserProfile
  initialHasPassword: boolean
}

interface BannerState {
  type: "success" | "error"
  message: string
}

/**
 * Verified client account panel organized into Profile Details, Password &
 * Security (requiring current password verification once a password exists),
 * and Active Session controls (single-device and global sign-out).
 */
export function AccountPanel({ profile, initialHasPassword }: AccountPanelProps) {
  const router = useRouter()

  // Profile state
  const [fullName, setFullName] = useState(profile.full_name ?? "")
  const [savingProfile, setSavingProfile] = useState(false)
  const [avatarError, setAvatarError] = useState(false)
  const [profileStatus, setProfileStatus] = useState<BannerState | null>(null)

  // Password state
  const [hasPassword, setHasPassword] = useState(initialHasPassword)
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [passwordStatus, setPasswordStatus] = useState<BannerState | null>(null)

  // Session state
  const [signOutScope, setSignOutScope] = useState<"local" | "global" | null>(null)
  const [sessionStatus, setSessionStatus] = useState<BannerState | null>(null)

  useEffect(() => {
    setHasPassword(initialHasPassword)
  }, [initialHasPassword])

  const displayName = fullName.trim() || profile.full_name || profile.email
  const isGoogleProvider = profile.provider?.toLowerCase() === "google"
  const providerLabel = isGoogleProvider ? "GOOGLE" : "EMAIL"
  const roleLabel = profile.role.toLowerCase() === "admin" ? "ADMIN" : "USER"

  const handleProfileSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (savingProfile) return

    const trimmedName = fullName.trim()
    if (!trimmedName) {
      setProfileStatus({ type: "error", message: "Full name cannot be empty." })
      return
    }

    setSavingProfile(true)
    setProfileStatus(null)

    try {
      const supabase = createClient()
      // Only `full_name` is sent; `role` and `is_verified` are never editable by clients.
      const { error } = await supabase
        .from("profiles")
        .update({ full_name: trimmedName })
        .eq("id", profile.id)

      if (error) {
        setProfileStatus({
          type: "error",
          message: "Unable to update your name right now. Please try again.",
        })
        return
      }

      setProfileStatus({ type: "success", message: "Profile updated." })
      router.refresh()
    } catch {
      setProfileStatus({
        type: "error",
        message: "Unable to update your name right now. Please try again.",
      })
    } finally {
      setSavingProfile(false)
    }
  }

  const handlePasswordUpdate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (savingPassword) return

    if (hasPassword && !currentPassword) {
      setPasswordStatus({
        type: "error",
        message: "Please enter your current password.",
      })
      return
    }

    if (newPassword.length < 8) {
      setPasswordStatus({
        type: "error",
        message: "Password must be at least 8 characters long.",
      })
      return
    }

    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: "error", message: "Passwords do not match." })
      return
    }

    setSavingPassword(true)
    setPasswordStatus(null)

    try {
      const supabase = createClient()

      if (hasPassword) {
        const { error: verifyError } = await supabase.auth.signInWithPassword({
          email: profile.email,
          password: currentPassword,
        })

        if (verifyError) {
          setPasswordStatus({
            type: "error",
            message: "Current password is incorrect.",
          })
          return
        }
      }

      const { error } = await supabase.auth.updateUser({
        password: newPassword,
        data: { has_password: true },
      })

      if (error) {
        setPasswordStatus({
          type: "error",
          message: error.message || "Unable to update your password. Please try again.",
        })
        return
      }

      const wasFirstTimeSet = !hasPassword
      setHasPassword(true)
      setCurrentPassword("")
      setNewPassword("")
      setConfirmPassword("")
      setShowCurrentPassword(false)
      setShowNewPassword(false)
      setShowConfirmPassword(false)

      // Trigger Resend `auth-security-alert` template without blocking the UI.
      void fetch("/api/auth/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: wasFirstTimeSet ? "password_set" : "password_updated",
        }),
      }).catch(() => undefined)

      setPasswordStatus({
        type: "success",
        message: wasFirstTimeSet
          ? "Password saved! You can now sign in with email and password too."
          : "Password changed successfully.",
      })
      router.refresh()
    } catch {
      setPasswordStatus({
        type: "error",
        message: "Unable to update your password right now. Please try again.",
      })
    } finally {
      setSavingPassword(false)
    }
  }

  const handleSignOut = async (scope: "local" | "global") => {
    if (signOutScope) return
    setSignOutScope(scope)
    setSessionStatus(null)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signOut({ scope })
      if (error) {
        setSessionStatus({
          type: "error",
          message: "Unable to sign out right now. Please try again.",
        })
        setSignOutScope(null)
        return
      }

      router.push(
        scope === "global"
          ? "/login?message=signed_out_all"
          : "/login?message=signed_out"
      )
      router.refresh()
    } catch {
      setSessionStatus({
        type: "error",
        message: "Unable to sign out right now. Please try again.",
      })
      setSignOutScope(null)
    }
  }

  return (
    <div className="account-card">
      {/* Section 1: Profile Details */}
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

      <section className="account-section-block" aria-labelledby="profile-details-heading">
        <div className="account-section-head">
          <h2 id="profile-details-heading" className="account-section-title">
            Profile Details
          </h2>
          {profile.role.toLowerCase() === "admin" && (
            <a
              href={siteConfig.subdomains.admin}
              className="auth-inline-link account-admin-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Open Admin CMS</span>
              <ExternalLink size={13} aria-hidden="true" />
            </a>
          )}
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
                if (profileStatus) setProfileStatus(null)
              }}
              placeholder="Your full name"
              autoComplete="name"
              disabled={savingProfile}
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

          {profileStatus && (
            <div
              className={`auth-banner ${
                profileStatus.type === "error"
                  ? "auth-banner--error"
                  : "auth-banner--info"
              }`}
              role={profileStatus.type === "error" ? "alert" : "status"}
            >
              {profileStatus.type === "error" ? (
                <AlertCircle size={16} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={16} aria-hidden="true" />
              )}
              <span>{profileStatus.message}</span>
            </div>
          )}

          <div className="account-actions">
            <button type="submit" className="btn-primary" disabled={savingProfile}>
              {savingProfile ? (
                <span className="btn-inline">
                  <Loader2 size={16} className="spin" aria-hidden="true" />
                  <span>Saving...</span>
                </span>
              ) : (
                "Save Profile"
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Section 2: Password & Security */}
      <section className="account-section-block" aria-labelledby="password-security-heading">
        <div className="account-section-head">
          <h2 id="password-security-heading" className="account-section-title">
            <KeyRound size={16} aria-hidden="true" />
            <span>Password &amp; Security</span>
          </h2>
        </div>
        <p className="account-section-desc">
          {hasPassword ? (
            <>
              Update your password. Forgot it? Use{" "}
              <Link href="/forgot-password" className="auth-link">
                Forgot password
              </Link>
              .
            </>
          ) : (
            "Set a password so you can also sign in with email & password."
          )}
        </p>

        <form className="account-form" onSubmit={handlePasswordUpdate}>
          {hasPassword && (
            <div className="form-field">
              <label htmlFor="account-current-password">Current Password</label>
              <div className="password-field">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  id="account-current-password"
                  name="current_password"
                  value={currentPassword}
                  onChange={(event) => {
                    setCurrentPassword(event.target.value)
                    if (passwordStatus) setPasswordStatus(null)
                  }}
                  placeholder="Enter your current password"
                  autoComplete="current-password"
                  disabled={savingPassword}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowCurrentPassword((visible) => !visible)}
                  aria-label={
                    showCurrentPassword ? "Hide current password" : "Show current password"
                  }
                  disabled={savingPassword}
                >
                  {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          )}

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="account-new-password">New Password</label>
              <div className="password-field">
                <input
                  type={showNewPassword ? "text" : "password"}
                  id="account-new-password"
                  name="new_password"
                  value={newPassword}
                  onChange={(event) => {
                    setNewPassword(event.target.value)
                    if (passwordStatus) setPasswordStatus(null)
                  }}
                  placeholder="Minimum 8 characters"
                  autoComplete="new-password"
                  minLength={8}
                  disabled={savingPassword}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowNewPassword((visible) => !visible)}
                  aria-label={showNewPassword ? "Hide new password" : "Show new password"}
                  disabled={savingPassword}
                >
                  {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="account-confirm-password">Confirm Password</label>
              <div className="password-field">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="account-confirm-password"
                  name="confirm_password"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value)
                    if (passwordStatus) setPasswordStatus(null)
                  }}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                  minLength={8}
                  disabled={savingPassword}
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword((visible) => !visible)}
                  aria-label={
                    showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                  }
                  disabled={savingPassword}
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>

          {passwordStatus && (
            <div
              className={`auth-banner ${
                passwordStatus.type === "error"
                  ? "auth-banner--error"
                  : "auth-banner--info"
              }`}
              role={passwordStatus.type === "error" ? "alert" : "status"}
            >
              {passwordStatus.type === "error" ? (
                <AlertCircle size={16} aria-hidden="true" />
              ) : (
                <CheckCircle2 size={16} aria-hidden="true" />
              )}
              <span>{passwordStatus.message}</span>
            </div>
          )}

          <div className="account-actions">
            <button type="submit" className="btn-primary" disabled={savingPassword}>
              {savingPassword ? (
                <span className="btn-inline">
                  <Loader2 size={16} className="spin" aria-hidden="true" />
                  <span>{hasPassword ? "Changing..." : "Setting..."}</span>
                </span>
              ) : hasPassword ? (
                "Change Password"
              ) : (
                "Set Password"
              )}
            </button>
          </div>
        </form>
      </section>

      {/* Section 3: Active Session & Sign Out */}
      <section
        className="account-section-block account-section-block--last"
        aria-labelledby="session-heading"
      >
        <div className="account-section-head">
          <h2 id="session-heading" className="account-section-title">
            Active Session &amp; Sign Out
          </h2>
        </div>
        <p className="account-section-desc">
          Sign out on this browser or revoke sessions across all signed-in devices.
        </p>

        {sessionStatus && (
          <div className="auth-banner auth-banner--error" role="alert">
            <AlertCircle size={16} aria-hidden="true" />
            <span>{sessionStatus.message}</span>
          </div>
        )}

        <div className="account-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => handleSignOut("local")}
            disabled={signOutScope !== null}
          >
            {signOutScope === "local" ? (
              <Loader2 size={15} className="spin" aria-hidden="true" />
            ) : (
              <LogOut size={15} aria-hidden="true" />
            )}
            <span>{signOutScope === "local" ? "Signing out..." : "Sign Out"}</span>
          </button>

          <button
            type="button"
            className="btn-secondary"
            onClick={() => handleSignOut("global")}
            disabled={signOutScope !== null}
          >
            {signOutScope === "global" ? (
              <Loader2 size={15} className="spin" aria-hidden="true" />
            ) : (
              <LogOut size={15} aria-hidden="true" />
            )}
            <span>
              {signOutScope === "global"
                ? "Signing out all..."
                : "Sign out of all devices"}
            </span>
          </button>
        </div>
      </section>
    </div>
  )
}

"use client"

import {
  ChevronDown,
  ExternalLink,
  GitHubIcon,
  LinkedInIcon,
  LogOut,
  Menu,
  User,
  X,
} from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import { createClient } from "@/lib/supabase/client"
import type { UserProfile } from "@/types/database"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

interface NavbarProps {
  brandName?: string
  linkedinUrl?: string
  githubUrl?: string
  currentUser?: UserProfile | null
}

/**
 * Fixed top navigation bar with smooth-scroll anchor links, mobile drawer,
 * and verified user auth controls (`Login` when signed out, avatar menu when signed in).
 */
export function Navbar({
  brandName = siteConfig.brandName,
  linkedinUrl = siteConfig.social.linkedin,
  githubUrl = siteConfig.social.github,
  currentUser = null,
}: NavbarProps) {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [accountMenuOpen, setAccountMenuOpen] = useState(false)
  const [avatarError, setAvatarError] = useState(false)
  const accountMenuRef = useRef<HTMLDivElement>(null)

  const closeAllMenus = () => {
    setMobileMenuOpen(false)
    setAccountMenuOpen(false)
  }

  const displayName =
    currentUser?.full_name?.trim() ||
    currentUser?.email?.split("@")[0] ||
    "Account"

  useEffect(() => {
    if (!accountMenuOpen) return

    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAccountMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [accountMenuOpen])

  const handleSignOut = async () => {
    closeAllMenus()
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login?message=signed_out")
    router.refresh()
  }

  return (
    <header>
      <div className="container">
        <nav aria-label="Main navigation">
          <Link className="logo" href="/" onClick={closeAllMenus}>
            {brandName}
          </Link>
          <div className="nav-links">
            {siteConfig.navigation.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}

            {currentUser ? (
              <div className="nav-account" ref={accountMenuRef}>
                <button
                  type="button"
                  className="nav-account-trigger"
                  onClick={() => setAccountMenuOpen((open) => !open)}
                  aria-expanded={accountMenuOpen}
                  aria-haspopup="menu"
                >
                  <span className="nav-avatar">
                    {currentUser.avatar_url && !avatarError ? (
                      <img
                        src={currentUser.avatar_url}
                        alt=""
                        className="nav-avatar-img"
                        onError={() => setAvatarError(true)}
                      />
                    ) : (
                      <User size={14} strokeWidth={2} aria-hidden="true" />
                    )}
                  </span>
                  <span className="nav-account-name">{displayName}</span>
                  <ChevronDown size={14} aria-hidden="true" />
                </button>

                {accountMenuOpen && (
                  <div className="nav-account-menu" role="menu">
                    <Link
                      href="/account"
                      className="nav-account-item"
                      role="menuitem"
                      onClick={closeAllMenus}
                    >
                      <User size={15} aria-hidden="true" />
                      <span>Account</span>
                    </Link>
                    {currentUser.role === "admin" && (
                      <a
                        href={siteConfig.subdomains.admin}
                        className="nav-account-item"
                        role="menuitem"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={closeAllMenus}
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Admin CMS</span>
                      </a>
                    )}
                    <button
                      type="button"
                      className="nav-account-item nav-account-signout"
                      role="menuitem"
                      onClick={handleSignOut}
                    >
                      <LogOut size={15} aria-hidden="true" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="nav-login-link">
                Login
              </Link>
            )}
          </div>

          <button
            className="mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X size={24} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu size={24} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="mobile-menu">
          <div className="mobile-menu-links">
            {siteConfig.navigation.map((item) => (
              <Link key={item.label} href={item.href} onClick={closeAllMenus}>
                {item.label}
              </Link>
            ))}
            {currentUser ? (
              <>
                <Link href="/account" onClick={closeAllMenus}>
                  Account ({displayName})
                </Link>
                {currentUser.role === "admin" && (
                  <a
                    href={siteConfig.subdomains.admin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeAllMenus}
                  >
                    Open Admin CMS
                  </a>
                )}
                <button
                  type="button"
                  className="mobile-signout-btn"
                  onClick={handleSignOut}
                >
                  <LogOut size={16} aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <Link href="/login" onClick={closeAllMenus}>
                Login
              </Link>
            )}
            <div className="mobile-menu-social">
              <a
                href={linkedinUrl}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={18} />
                <span>LinkedIn</span>
              </a>
              <a
                href={githubUrl}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

"use client"

import { GitHubIcon, LinkedInIcon, Menu, X } from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import Link from "next/link"
import { useState } from "react"

interface NavbarProps {
  brandName?: string
  linkedinUrl?: string
  githubUrl?: string
}

export function Navbar({
  brandName = siteConfig.brandName,
  linkedinUrl = siteConfig.social.linkedin,
  githubUrl = siteConfig.social.github,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const closeMobileMenu = () => setMobileMenuOpen(false)

  return (
    <header>
      <div className="container">
        <nav aria-label="Main navigation">
          <Link className="logo" href="/" onClick={closeMobileMenu}>
            {brandName}
          </Link>
          <div className="nav-links">
            {siteConfig.navigation.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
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
              <Link key={item.label} href={item.href} onClick={closeMobileMenu}>
                {item.label}
              </Link>
            ))}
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

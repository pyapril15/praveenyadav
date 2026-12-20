import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import Link from "next/link"

interface FooterProps {
  brandName?: string
  fullName?: string
  linkedinUrl?: string
  githubUrl?: string
}

export function Footer({
  brandName = siteConfig.brandName,
  fullName = siteConfig.name,
  linkedinUrl = siteConfig.social.linkedin,
  githubUrl = siteConfig.social.github,
}: FooterProps) {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <Link className="logo" href="/">
            {brandName}
          </Link>
          <div className="footer-content">
            <nav className="footer-nav" aria-label="Footer navigation">
              {siteConfig.navigation.map((item) => (
                <Link key={item.label} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="social-icons">
              <a
                href={linkedinUrl}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href={githubUrl}
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={18} />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="copyright">© 2026 {fullName}. All rights reserved.</div>
          <nav className="footer-legal" aria-label="Legal navigation">
            <Link href="/privacy">Privacy Policy</Link>
            <span className="footer-legal-sep" aria-hidden="true">
              ·
            </span>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

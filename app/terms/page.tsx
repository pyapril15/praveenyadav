import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ArrowLeft } from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import { getVerifiedNavProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"
import Link from "next/link"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing the use of praveenyadav.in, its subdomains, and user accounts.",
  alternates: {
    canonical: "https://praveenyadav.in/terms",
  },
}

/**
 * Terms & Conditions page governing access to praveenyadav.in and its subdomains.
 */
export default async function TermsPage() {
  const currentUser = await getVerifiedNavProfile()

  return (
    <>
      <Navbar currentUser={currentUser} />
      <main>
        <article className="legal-section" aria-labelledby="terms-heading">
          <div className="container">
            <div className="legal-container">
              <Link href="/" className="legal-back">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <header className="legal-header">
                <span className="status-kicker">LEGAL</span>
                <h1 id="terms-heading" className="legal-title">
                  Terms &amp; Conditions
                </h1>
                <p className="legal-updated">Last updated: December 20, 2026</p>
              </header>

              <div className="legal-content">
                <section>
                  <h2>1. Acceptance of Terms</h2>
                  <p>
                    By accessing or using <strong>praveenyadav.in</strong> and its
                    subdomains (<code>portfolio.praveenyadav.in</code> and{" "}
                    <code>blog.praveenyadav.in</code>), you agree to be bound by these
                    Terms &amp; Conditions and our{" "}
                    <Link href="/privacy">Privacy Policy</Link>.
                  </p>
                </section>

                <section>
                  <h2>2. Accounts &amp; Security</h2>
                  <p>
                    When creating an account, you must provide accurate information and
                    verify your email address. Accounts are assigned standard{" "}
                    <code>user</code> access by default. You agree not to attempt
                    unauthorized access, bypass security controls, or abuse site forms or
                    API endpoints.
                  </p>
                </section>

                <section>
                  <h2>3. Intellectual Property</h2>
                  <p>
                    All site content, written articles, UI designs, graphics, and original
                    source code are the intellectual property of{" "}
                    <strong>{siteConfig.name}</strong> unless explicitly marked as
                    open-source under a separate license.
                  </p>
                </section>

                <section>
                  <h2>4. External Links &amp; Subdomains</h2>
                  <p>
                    This site links to external services including GitHub, LinkedIn, live
                    project demos, and third-party tools. Those sites are governed by their
                    own terms and privacy policies, and we are not responsible for their
                    content or availability.
                  </p>
                </section>

                <section>
                  <h2>5. Availability &amp; Disclaimer</h2>
                  <p>
                    The site and its features are provided &ldquo;as is&rdquo; without
                    warranties of any kind, express or implied. Content, features, or
                    services may be updated, paused, or discontinued at any time without
                    prior notice.
                  </p>
                </section>

                <section>
                  <h2>6. Limitation of Liability</h2>
                  <p>
                    To the fullest extent permitted by law, <strong>{siteConfig.name}</strong>{" "}
                    shall not be liable for any indirect, incidental, or consequential
                    damages arising from your use of the site or any third-party services
                    integrated with it.
                  </p>
                </section>

                <section>
                  <h2>7. Governing Law &amp; Contact</h2>
                  <p>
                    These terms are governed by the general laws of India. If you have any
                    questions, please email{" "}
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}

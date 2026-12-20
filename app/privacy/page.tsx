import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ArrowLeft } from "@/components/ui/Icons"
import { siteConfig } from "@/config/site"
import { getVerifiedNavProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"
import Link from "next/link"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How praveenyadav.in collects, uses, and protects your account, contact, and newsletter data.",
  alternates: {
    canonical: "https://praveenyadav.in/privacy",
  },
}

/**
 * Privacy Policy page covering account auth, contact/newsletter submissions,
 * third-party processors, security controls, cookies, and deletion requests.
 */
export default async function PrivacyPolicyPage() {
  const currentUser = await getVerifiedNavProfile()

  return (
    <>
      <Navbar currentUser={currentUser} />
      <main>
        <article className="legal-section" aria-labelledby="privacy-heading">
          <div className="container">
            <div className="legal-container">
              <Link href="/" className="legal-back">
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <header className="legal-header">
                <span className="status-kicker">LEGAL</span>
                <h1 id="privacy-heading" className="legal-title">
                  Privacy Policy
                </h1>
                <p className="legal-updated">Last updated: December 20, 2026</p>
              </header>

              <div className="legal-content">
                <p>
                  This Privacy Policy explains how <strong>praveenyadav.in</strong> and its
                  associated subdomains (<code>portfolio.praveenyadav.in</code> and{" "}
                  <code>blog.praveenyadav.in</code>) collect, use, and safeguard your
                  information.
                </p>

                <section>
                  <h2>1. Information Collected</h2>
                  <ul>
                    <li>
                      <strong>Account Data:</strong> When you create an account or sign in
                      using Email/Password or Google OAuth, we store your full name, email
                      address, avatar URL (if provided by Google), and authentication
                      provider.
                    </li>
                    <li>
                      <strong>Contact Form Submissions:</strong> Name, email address,
                      subject, and message submitted through the contact form.
                    </li>
                    <li>
                      <strong>Newsletter Subscriptions:</strong> Your email address when
                      you opt in to receive updates.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2>2. How We Use It</h2>
                  <ul>
                    <li>Providing authentication and access to your account page.</li>
                    <li>Responding directly to messages and inquiries you send.</li>
                    <li>
                      Sending optional newsletter updates (you can unsubscribe at any
                      time).
                    </li>
                    <li>
                      Protecting public forms and API routes against spam and automated
                      abuse.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2>3. Third-Party Services</h2>
                  <p>
                    We rely on trusted infrastructure providers to operate the site and
                    never sell your personal data:
                  </p>
                  <ul>
                    <li>
                      <strong>Supabase</strong> — PostgreSQL database, authentication, and
                      media storage.
                    </li>
                    <li>
                      <strong>Google OAuth</strong> — Optional sign-in provider.
                    </li>
                    <li>
                      <strong>Resend</strong> — Transactional and newsletter email
                      delivery.
                    </li>
                    <li>
                      <strong>Upstash Redis</strong> — Read caching and API rate limiting.
                    </li>
                    <li>
                      <strong>Vercel</strong> — Application hosting and basic analytics.
                    </li>
                  </ul>
                </section>

                <section>
                  <h2>4. Data Security &amp; Retention</h2>
                  <p>
                    We do not allow anonymous accounts. Email verification is required
                    before accessing account features, and database access is restricted
                    with Row Level Security (RLS). You can update your display name anytime
                    from <Link href="/account">/account</Link>, or request deletion of your
                    account and associated data by emailing{" "}
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
                  </p>
                </section>

                <section>
                  <h2>5. Cookies &amp; Local Storage</h2>
                  <p>
                    Cookies and browser storage are used strictly for authentication
                    sessions and essential site functionality—no third-party advertising
                    trackers are used.
                  </p>
                </section>

                <section>
                  <h2>6. Contact</h2>
                  <p>
                    If you have any questions about this policy or want to exercise a data
                    request, contact <strong>{siteConfig.name}</strong> at{" "}
                    <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> (
                    <a href="https://praveenyadav.in">https://praveenyadav.in</a>).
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

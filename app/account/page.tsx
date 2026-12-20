import { AccountPanel } from "@/components/auth/AccountPanel"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { getCurrentProfile } from "@/lib/supabase/profile"
import type { UserProfile } from "@/types/database"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Account",
  description: "Manage your Praveen Yadav account settings.",
  alternates: { canonical: "/account" },
  robots: { index: false, follow: false },
}

/**
 * Protected client account page. Requires both an active session and a verified
 * email address before rendering the user's `public.profiles` details.
 */
export default async function AccountPage() {
  const { user, profile, isVerified } = await getCurrentProfile()

  if (!user) {
    redirect("/login?next=/account")
  }

  if (!isVerified) {
    redirect("/login?error=unverified")
  }

  const resolvedProfile: UserProfile = profile ?? {
    id: user.id,
    email: user.email ?? "",
    full_name:
      typeof user.user_metadata?.full_name === "string"
        ? user.user_metadata.full_name
        : null,
    avatar_url:
      typeof user.user_metadata?.avatar_url === "string"
        ? user.user_metadata.avatar_url
        : null,
    role: "client",
    provider:
      typeof user.app_metadata?.provider === "string"
        ? user.app_metadata.provider
        : "email",
    is_verified: true,
  }

  const initialHasPassword = Boolean(
    user.identities?.some((identity) => identity.provider === "email") ||
      user.user_metadata?.has_password === true
  )

  return (
    <>
      <Navbar currentUser={resolvedProfile} />
      <main>
        <section className="auth-section" aria-labelledby="account-heading">
          <div className="container">
            <AccountPanel
              profile={resolvedProfile}
              initialHasPassword={initialHasPassword}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

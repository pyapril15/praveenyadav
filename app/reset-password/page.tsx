import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { getCurrentProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Set a new password for your Praveen Yadav account.",
  alternates: { canonical: "/reset-password" },
  robots: { index: false, follow: false },
}

/**
 * Recovery-protected page for choosing a new password after clicking a reset link.
 */
export default async function ResetPasswordPage() {
  const { user, profile, isVerified } = await getCurrentProfile()

  if (!user || !isVerified) {
    redirect("/forgot-password?error=expired")
  }

  return (
    <>
      <Navbar currentUser={profile} />
      <main>
        <section className="auth-section" aria-labelledby="reset-heading">
          <div className="container">
            <ResetPasswordForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

import { RegisterForm } from "@/components/auth/RegisterForm"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { getCurrentProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Create Account",
  description: "Register a verified account on praveenyadav.in.",
  alternates: { canonical: "/register" },
  robots: { index: false, follow: false },
}

/**
 * Registration page requiring email verification before account access.
 * Redirects already-verified users straight to `/account`.
 */
export default async function RegisterPage() {
  const { user, isVerified } = await getCurrentProfile()

  if (user && isVerified) {
    redirect("/account")
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="auth-section" aria-labelledby="register-heading">
          <div className="container">
            <RegisterForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

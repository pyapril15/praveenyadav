import { LoginForm } from "@/components/auth/LoginForm"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { getCurrentProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"
import { redirect } from "next/navigation"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to your Praveen Yadav account.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: false },
}

interface LoginPageProps {
  searchParams: Promise<{
    next?: string
    error?: string
    message?: string
  }>
}

/**
 * Login page supporting email/password and Google OAuth.
 * Redirects already-verified users straight to `/account`.
 */
export default async function LoginPage({ searchParams }: LoginPageProps) {
  const [{ user, isVerified }, params] = await Promise.all([
    getCurrentProfile(),
    searchParams,
  ])

  if (user && isVerified) {
    redirect("/account")
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="auth-section" aria-labelledby="login-heading">
          <div className="container">
            <LoginForm
              nextParam={params.next}
              initialError={params.error}
              initialMessage={params.message}
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

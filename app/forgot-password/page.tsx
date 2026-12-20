import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Request a password reset link for your Praveen Yadav account.",
  alternates: { canonical: "/forgot-password" },
  robots: { index: false, follow: false },
}

interface ForgotPasswordPageProps {
  searchParams: Promise<{ error?: string }>
}

export default async function ForgotPasswordPage({
  searchParams,
}: ForgotPasswordPageProps) {
  const params = await searchParams

  return (
    <>
      <Navbar />
      <main>
        <section className="auth-section" aria-labelledby="forgot-heading">
          <div className="container">
            <ForgotPasswordForm initialError={params.error} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

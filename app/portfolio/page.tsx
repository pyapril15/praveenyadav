import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { UnderDevelopment } from "@/components/ui/UnderDevelopment"
import { getVerifiedNavProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies and full project archive by Praveen Yadav — coming soon.",
  alternates: {
    canonical: "/portfolio",
  },
}

export default async function PortfolioPage() {
  const currentUser = await getVerifiedNavProfile()

  return (
    <>
      <Navbar currentUser={currentUser} />
      <main>
        <UnderDevelopment
          section="Portfolio"
          title="Full project archive in progress"
          subtitle="I'm putting together detailed case studies, architecture notes, and live previews for my web, mobile, and Python projects. Check back soon or reach out directly."
          eta="In Progress"
        />
      </main>
      <Footer />
    </>
  )
}

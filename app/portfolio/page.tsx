import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { UnderDevelopment } from "@/components/ui/UnderDevelopment"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies and full project archive by Praveen Yadav — coming soon.",
  alternates: {
    canonical: "/portfolio",
  },
}

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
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

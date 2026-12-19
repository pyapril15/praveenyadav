import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { UnderDevelopment } from "@/components/ui/UnderDevelopment"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes and technical articles by Praveen Yadav — coming soon.",
  alternates: {
    canonical: "/blog",
  },
}

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <main>
        <UnderDevelopment
          section="Blog"
          title="Articles are on the way"
          subtitle="I'm writing practical notes on full stack web engineering, offline-first Flutter architecture, and Python desktop tools. The dedicated blog is currently under development."
          eta="In Progress"
        />
      </main>
      <Footer />
    </>
  )
}

import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { UnderDevelopment } from "@/components/ui/UnderDevelopment"
import { getVerifiedNavProfile } from "@/lib/supabase/profile"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes and technical articles by Praveen Yadav — coming soon.",
  alternates: {
    canonical: "/blog",
  },
}

export default async function BlogPage() {
  const currentUser = await getVerifiedNavProfile()

  return (
    <>
      <Navbar currentUser={currentUser} />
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

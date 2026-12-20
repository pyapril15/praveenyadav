import { GoogleOneTap } from "@/components/google-one-tap"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { ContactSection } from "@/components/sections/ContactSection"
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection"
import { HeroSection } from "@/components/sections/HeroSection"
import { LatestArticlesSection } from "@/components/sections/LatestArticlesSection"
import { NewsletterSection } from "@/components/sections/NewsletterSection"
import { JsonLd } from "@/components/seo/JsonLd"
import { ScrollReveal } from "@/components/ui/ScrollReveal"
import { getFeaturedPosts } from "@/lib/queries/posts"
import { getSiteProfile } from "@/lib/queries/profile"
import { getFeaturedProjects } from "@/lib/queries/projects"
import { getVerifiedNavProfile } from "@/lib/supabase/profile"
import { createClient } from "@/lib/supabase/server"
import { siteConfig } from "@/config/site"
import type { Metadata } from "next"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.seo.title,
  },
  description: siteConfig.seo.description,
  alternates: {
    canonical: "/",
  },
}

/**
 * Server-rendered homepage for praveenyadav.in. Loads cached public profile,
 * featured projects, and featured articles from Supabase in parallel, plus
 * optional verified user state for the Navbar.
 */
export default async function HomePage() {
  const supabase = await createClient()

  const [profile, projects, posts, currentUser] = await Promise.all([
    getSiteProfile(supabase),
    getFeaturedProjects(supabase),
    getFeaturedPosts(supabase),
    getVerifiedNavProfile(),
  ])

  const brandName = profile.full_name.toUpperCase()

  return (
    <>
      <JsonLd profile={profile} />
      <Navbar
        brandName={brandName}
        linkedinUrl={profile.linkedin_url}
        githubUrl={profile.github_url}
        currentUser={currentUser}
      />
      {!currentUser && <GoogleOneTap />}
      <main>
        <HeroSection profile={profile} />
        <FeaturedWorkSection projects={projects} />
        <LatestArticlesSection posts={posts} />
        <NewsletterSection />
        <ContactSection profile={profile} />
      </main>
      <Footer
        brandName={brandName}
        fullName={profile.full_name}
        linkedinUrl={profile.linkedin_url}
        githubUrl={profile.github_url}
      />
      <ScrollReveal />
    </>
  )
}

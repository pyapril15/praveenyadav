const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "")

/**
 * Single source of truth for site branding, URLs, navigation, and SEO defaults.
 *
 * When the portfolio or blog subdomains go live, swap `links.portfolio` and
 * `links.blog` to point to `subdomains.portfolio` and `subdomains.blog`.
 */
export const siteConfig = {
  name: "Praveen Yadav",
  brandName: "PRAVEEN YADAV",
  handle: "Praveen Yadav",
  url: configuredSiteUrl || "https://praveenyadav.in",
  headline: "Full Stack Developer & MCA Student",
  location: {
    display: "Varanasi, Uttar Pradesh, India",
    city: "Varanasi",
    region: "Uttar Pradesh",
    country: "IN",
  },
  university: "Lovely Professional University",
  bio: "I build responsive web interfaces, cross-platform mobile apps, and Python-powered tools with clean engineering. Currently pursuing my MCA at Lovely Professional University.",
  statusBadge: "AVAILABLE FOR INTERNSHIPS & PROJECTS",
  email: "praveen885127@gmail.com",
  links: {
    portfolio: "/portfolio",
    blog: "/blog",
  },
  subdomains: {
    portfolio: "https://portfolio.praveenyadav.in",
    blog: "https://blog.praveenyadav.in",
    admin: "https://admin.praveenyadav.in",
  },
  social: {
    github: "https://github.com/pyapril15",
    linkedin: "https://linkedin.com/in/praveenyadavme",
  },
  navigation: [
    { label: "About", href: "/#about" },
    { label: "Work", href: "/#work" },
    { label: "Blog", href: "/#blog" },
    { label: "Contact", href: "/#contact" },
  ],
  marqueeItems: [
    "FULL STACK & MOBILE DEVELOPMENT",
    "LET'S BUILD SOMETHING AMAZING",
    "AVAILABLE FOR NEW PROJECTS",
  ],
  images: {
    hero: "/praveen_yadav.png",
    og: "/og_image.png",
    ogWidth: 1200,
    ogHeight: 630,
  },
  icons: {
    ico: "/favicon.ico",
    svg: "/favicon.svg",
    png96: "/favicon-96x96.png",
    apple: "/apple-touch-icon.png",
    manifest: "/site.webmanifest",
  },
  seo: {
    title: "Praveen Yadav — Full Stack Developer & MCA Student",
    titleTemplate: "%s | Praveen Yadav",
    description:
      "Portfolio hub of Praveen Yadav, Full Stack Developer & MCA student at Lovely Professional University. Building responsive web interfaces, cross-platform mobile apps, and Python tools.",
    locale: "en_IN",
    themeColor: "#000000",
    keywords: [
      "Praveen Yadav",
      "Full Stack Developer",
      "MCA Student",
      "Lovely Professional University",
      "Next.js Developer",
      "React Developer",
      "Flutter Developer",
      "Python Developer",
      "Varanasi Developer",
      "Software Engineer Portfolio",
    ],
  },
} as const

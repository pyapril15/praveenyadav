# praveenyadav.in

Personal hub and landing site for **Praveen Yadav**, Full Stack Developer & MCA student at Lovely Professional University.  
Built on a unified Supabase and Upstash Redis backend shared across `praveenyadav.in`, `portfolio.praveenyadav.in`, `blog.praveenyadav.in`, and the planned `admin.praveenyadav.in` CMS.

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-000000?style=flat-square&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-SSR-000000?style=flat-square&logo=supabase&logoColor=white)
![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-Cache_%26_Limit-000000?style=flat-square&logo=redis&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-000000?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?style=flat-square&logo=vercel&logoColor=white)
![MIT License](https://img.shields.io/badge/License-MIT-000000?style=flat-square)

---

## Ecosystem Overview

| Domain | Role | Status |
| --- | --- | --- |
| [`praveenyadav.in`](https://praveenyadav.in) | Root personal hub, featured work & articles preview, newsletter signup, and contact form | Live |
| `portfolio.praveenyadav.in` | Full project archive and detailed case studies (temporary route at `/portfolio`) | Under Development |
| `blog.praveenyadav.in` | Long-form engineering notes and technical articles (temporary route at `/blog`) | Under Development |
| `admin.praveenyadav.in` | Shared CMS managing `site_profile`, `projects`, `posts`, messages, and subscribers | Planned |

Switching `/portfolio` and `/blog` to their live subdomains later is a one-line change in [`config/site.ts`](config/site.ts).

---

## Key Features

- **Dynamic content via Supabase** — Server Component fetches `site_profile`, top 3 featured published `projects` (ordered by `sort_order`), and top 3 featured `posts` (`published` / `coming_soon`) with safe fallback data.
- **Upstash Redis caching & rate limiting** — Caches public homepage reads (`300s` TTL) with graceful fallback to Supabase if Redis is unreachable, and enforces sliding-window rate limits (`5` requests / `1 m` per IP) on both API routes.
- **Complete technical SEO** — Full Next.js `Metadata` & `Viewport` exports, canonical URLs, Open Graph & Twitter `summary_large_image` cards using `/og_image.png` (`1200×630`), schema.org `Person` + `WebSite` JSON-LD, dynamic `robots.txt`, and `sitemap.xml` covering `/`, `/portfolio`, and `/blog`.
- **Resilient media handling** — `SafeImage` renders a clean monochrome placeholder whenever a database image URL is `null`, empty, or fails to load.
- **App Router UX states** — Top route-progress bar, monochrome hero and 3-card grid skeletons (`app/loading.tsx`), custom `404` (`app/not-found.tsx`), recoverable `error.tsx`, and reusable under-development pages for `/portfolio` and `/blog`.
- **Hardened defaults** — Global HTTP security headers configured in `next.config.mjs`, Next.js 16 `proxy.ts` for Supabase cookie refresh and blocked probe paths, and shared server/client payload validation in `lib/validators.ts`.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js `16.0.10` (App Router, Turbopack), React `19.2.0`, TypeScript `^5`, Tailwind CSS `^4.1.9`, Lucide React `^0.454.0`, Geist fonts |
| **Backend & Auth** | Next.js Route Handlers, Supabase (`@supabase/ssr` `^0.12.7`, `@supabase/supabase-js` `^2.120.1`) |
| **Caching & Rate Limiting** | Upstash Redis (`@upstash/redis` `^1.41.1`), Upstash Ratelimit (`@upstash/ratelimit` `^2.2.4`) |
| **Storage** | Supabase Storage (`media` bucket shared with future CMS), static brand/OG assets in `public/` |
| **Deployment** | Vercel, Vercel Analytics (`@vercel/analytics` `1.3.1`) |

---

## Project Structure

```text
.
├── app/
│   ├── api/
│   │   ├── contact/
│   │   │   └── route.ts              # POST /api/contact (rate-limited + validated)
│   │   └── newsletter/
│   │       └── route.ts              # POST /api/newsletter (rate-limited + duplicate handling)
│   ├── blog/
│   │   └── page.tsx                  # Temporary under-development page for Blog
│   ├── portfolio/
│   │   └── page.tsx                  # Temporary under-development page for Portfolio
│   ├── error.tsx                     # Recoverable client error boundary
│   ├── globals.css                   # Tailwind v4 theme tokens + monochrome styles
│   ├── layout.tsx                    # Root layout, Geist fonts, Metadata, Viewport
│   ├── loading.tsx                   # Route loading progress bar + skeletons
│   ├── not-found.tsx                 # Custom 404 page
│   ├── page.tsx                      # Dynamic Server Component homepage
│   ├── robots.ts                     # Dynamic /robots.txt generator
│   └── sitemap.ts                    # Dynamic /sitemap.xml generator (/, /portfolio, /blog)
├── components/
│   ├── layout/
│   │   ├── Footer.tsx                # Footer with nav links, Lucide icons & centered copyright
│   │   └── Navbar.tsx                # Fixed navbar + mobile menu drawer
│   ├── sections/
│   │   ├── ContactSection.tsx        # Contact info + single form wired to /api/contact
│   │   ├── FeaturedWorkSection.tsx   # 3-column Featured Work grid
│   │   ├── HeroSection.tsx           # Hero portrait, badge, headline, bio & marquee
│   │   ├── LatestArticlesSection.tsx # 3-column Latest Articles grid
│   │   └── NewsletterSection.tsx     # Signup bar wired to /api/newsletter
│   ├── seo/
│   │   └── JsonLd.tsx                # schema.org Person + WebSite structured data
│   └── ui/
│       ├── Icons.tsx                 # Centralized lucide-react icon exports
│       ├── LoadingProgress.tsx       # Top monochrome progress bar
│       ├── SafeImage.tsx             # next/image wrapper with monochrome fallback
│       ├── ScrollReveal.tsx          # IntersectionObserver reveal utility
│       ├── SkeletonCard.tsx          # Hero and card grid skeleton loaders
│       └── UnderDevelopment.tsx      # Reusable WIP view for /portfolio and /blog
├── config/
│   └── site.ts                       # Single source of truth for URLs, branding, nav & SEO
├── docs/
│   └── DEPLOYMENT_AND_SEO.md         # Deployment, DNS, Redis/Supabase & SEO checklist
├── lib/
│   ├── queries/
│   │   ├── posts.ts                  # Cached query for featured posts
│   │   ├── profile.ts                # Cached query for site_profile
│   │   └── projects.ts               # Cached query for featured published projects
│   ├── ratelimit.ts                  # Upstash sliding-window rate limiters + IP helper
│   ├── redis.ts                      # Upstash Redis client + getCachedOrFetch helper
│   ├── utils.ts                      # Classname merge helper
│   └── validators.ts                 # Shared email, newsletter & contact validators
├── public/                           # Hero portrait, OG image (1200x630), favicons & manifest
├── types/
│   └── database.ts                   # Shared TypeScript interfaces
├── utils/
│   └── supabase/
│       ├── client.ts                 # Browser Supabase SSR client
│       ├── middleware.ts             # Request-scoped Supabase cookie client
│       └── server.ts                 # Server Component & Route Handler Supabase client
├── .env.example                      # Environment variable template
├── next.config.mjs                   # Next.js config + global HTTP security headers
├── proxy.ts                          # Next.js 16 proxy for session refresh & path guards
└── package.json                      # Scripts and dependencies
```

---

## API Endpoints

Both endpoints validate payloads with [`lib/validators.ts`](lib/validators.ts), enforce a `5` requests / `1 m` per-IP sliding-window rate limit via Upstash Redis, and avoid exposing internal database errors.

| Endpoint | Method | JSON Payload | Rate Limit | Responses |
| --- | --- | --- | --- | --- |
| `/api/newsletter` | `POST` | `{ email, source_app? }` (`source_app` defaults to `"root"`) | 5 / 1m / IP | `201` subscribed · `200` already subscribed (`23505`) · `400` invalid JSON/email · `429` rate limit exceeded · `500` server error |
| `/api/contact` | `POST` | `{ name, email, subject, message, source_app? }` (`source_app` defaults to `"root"`) | 5 / 1m / IP | `201` message sent · `400` invalid JSON/missing fields/invalid email · `429` rate limit exceeded · `500` server error |

---

## Getting Started (Local Development)

Requires Node.js 20+ and `pnpm`.

1. **Clone the repository**
   ```bash
   git clone https://github.com/pyapril15/praveenyadav.git
   cd praveenyadav
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Approve native build scripts for `sharp`**
   ```bash
   pnpm approve-builds sharp
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in these keys in `.env.local`:
   - `NEXT_PUBLIC_SITE_URL` (`http://localhost:3000` locally, `https://praveenyadav.in` in production)
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

5. **Run the development server**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

6. **Build and run the production bundle**
   ```bash
   pnpm build
   pnpm start
   ```

---

## Security & Performance Notes

- **Supabase RLS & least privilege** — Enable Row Level Security across all tables with explicit least-privilege `GRANT`s: public `SELECT` only for `site_profile`, published `projects`, and visible `posts`; `INSERT`-only for `anon` on `newsletter_subscribers` and `contact_messages`.
- **Upstash Redis rate limiting** — Sliding-window limits (`5` / `1 m` per IP) protect both public `POST` endpoints from abuse and fail open if Redis is temporarily unavailable so real visitors are not blocked.
- **HTTP security headers** — [`next.config.mjs`](next.config.mjs) sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` across all routes.
- **Secrets management** — `.gitignore` blocks `.env`, `.env.local`, and `.env*.local` while keeping [`.env.example`](.env.example) tracked. Never place a Supabase `service_role` key in this repository.
- **Read caching** — Public Supabase reads are cached in Upstash Redis for `300s` (`cache:site_profile`, `cache:featured_projects`, `cache:featured_posts`) with automatic fallback to Supabase.

---

## Deployment & SEO Documentation

See [`docs/DEPLOYMENT_AND_SEO.md`](docs/DEPLOYMENT_AND_SEO.md) for the complete Vercel deployment checklist, DNS configuration, Supabase & Upstash Redis verification steps, and post-launch SEO guide (Search Console, `sitemap.xml`, `robots.txt`, Open Graph previews, and Core Web Vitals).

---

## Author & License

**Praveen Yadav** — Full Stack Developer & MCA Student  
- Website: [praveenyadav.in](https://praveenyadav.in)  
- GitHub: [github.com/pyapril15](https://github.com/pyapril15)  
- LinkedIn: [linkedin.com/in/praveenyadavme](https://linkedin.com/in/praveenyadavme)  
- Email: [praveen885127@gmail.com](mailto:praveen885127@gmail.com)  

Released under the [MIT License](LICENSE).

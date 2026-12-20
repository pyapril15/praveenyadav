# praveenyadav.in

Personal hub and landing site for **Praveen Yadav**, Full Stack Developer & MCA student at Lovely Professional University.  
Built on a unified Supabase RBAC and Upstash Redis backend shared across `praveenyadav.in`, `portfolio.praveenyadav.in`, `blog.praveenyadav.in`, and the planned `admin.praveenyadav.in` CMS.

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-000000?style=flat-square&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-SSR_%26_RBAC-000000?style=flat-square&logo=supabase&logoColor=white)
![Upstash Redis](https://img.shields.io/badge/Upstash_Redis-Cache_%26_Limit-000000?style=flat-square&logo=redis&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-000000?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?style=flat-square&logo=vercel&logoColor=white)
![MIT License](https://img.shields.io/badge/License-MIT-000000?style=flat-square)

---

## Ecosystem Overview

| Domain | Role | Status |
| --- | --- | --- |
| [`praveenyadav.in`](https://praveenyadav.in) | Root personal hub, featured work & articles preview, newsletter, contact form, client auth (`/login`, `/register`, `/account`), and legal pages (`/privacy`, `/terms`) | Live |
| `portfolio.praveenyadav.in` | Full project archive and detailed case studies (temporary route at `/portfolio`) | Under Development |
| `blog.praveenyadav.in` | Long-form engineering notes and technical articles (temporary route at `/blog`) | Under Development |
| `admin.praveenyadav.in` | Shared CMS managing `site_profile`, `projects`, `posts`, messages, and subscribers | Planned |

Switching `/portfolio` and `/blog` to their live subdomains later is a one-line change in [`config/site.ts`](config/site.ts).

---

## Key Features

- **Dynamic content via Supabase** — Server Component fetches `site_profile`, top 3 featured published `projects` (using `thumbnail_url`, ordered by `sort_order`), and top 3 featured `posts` (`published` / `coming_soon`) with safe fallback data.
- **Client Auth & RBAC (no anonymous users)** — Email/Password and **Google OAuth** sign-in/signup via `@supabase/ssr`, mandatory email verification (`email_confirmed_at`), `public.profiles` role/avatar lookup, and protected `/account` page (admins see a subtle link to `https://admin.praveenyadav.in`).
- **Upstash Redis caching & rate limiting** — Caches public homepage reads (`300s` TTL) with graceful fallback to Supabase if Redis is unreachable, and enforces sliding-window rate limits (`5` requests / `1 m` per IP) on both API routes.
- **Complete technical SEO** — Full Next.js `Metadata` & `Viewport` exports, per-page canonical URLs, `noindex, nofollow` on auth/account routes, Open Graph & Twitter `summary_large_image` cards using `/og_image.png` (`1200×630`), schema.org `Person` + `WebSite` JSON-LD, dynamic `robots.txt`, and `sitemap.xml` covering `/`, `/portfolio`, `/blog`, `/privacy`, and `/terms`.
- **Zod validation & hardened APIs** — Shared Zod schemas in [`lib/validators.ts`](lib/validators.ts) validate newsletter and contact payloads, tag `source_app: "root"` unconditionally server-side, attach `user_id` when signed in, and never leak raw database errors.
- **App Router UX states & legal pages** — `SafeImage` monochrome placeholders, top route-progress bar, skeletons (`app/loading.tsx`), custom `404`, recoverable `error.tsx`, WIP pages (`/portfolio`, `/blog`), and concise `/privacy` and `/terms` pages.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js `16.0.10` (App Router, Turbopack), React `19.2.0`, TypeScript `^5`, Tailwind CSS `^4.1.9`, Lucide React `^0.454.0`, Geist fonts |
| **Backend, Auth & Validation** | Next.js Route Handlers, Supabase (`@supabase/ssr` `^0.12.7`, `@supabase/supabase-js` `^2.120.1`), Zod `3.25.76` |
| **Caching & Rate Limiting** | Upstash Redis (`@upstash/redis` `^1.41.1`), Upstash Ratelimit (`@upstash/ratelimit` `^2.2.4`) |
| **Storage** | Supabase Storage (`media` bucket shared with future CMS), static brand/OG assets in `public/` |
| **Deployment** | Vercel, Vercel Analytics (`@vercel/analytics` `1.3.1`) |

---

## Project Structure

```text
.
├── app/
│   ├── account/
│   │   └── page.tsx                  # Protected verified-user account page (noindex)
│   ├── api/
│   │   ├── contact/
│   │   │   └── route.ts              # POST /api/contact (rate-limited + Zod-validated)
│   │   └── newsletter/
│   │       └── route.ts              # POST /api/newsletter (rate-limited + duplicate handling)
│   ├── auth/
│   │   └── callback/
│   │       └── route.ts              # OAuth & email-verification code exchange (noindex header)
│   ├── blog/
│   │   └── page.tsx                  # Temporary under-development page for Blog
│   ├── login/
│   │   └── page.tsx                  # Email/Password + Google OAuth sign-in (noindex)
│   ├── portfolio/
│   │   └── page.tsx                  # Temporary under-development page for Portfolio
│   ├── privacy/
│   │   └── page.tsx                  # Privacy Policy page
│   ├── register/
│   │   └── page.tsx                  # Email/Password + Google OAuth signup (noindex)
│   ├── terms/
│   │   └── page.tsx                  # Terms & Conditions page
│   ├── error.tsx                     # Recoverable client error boundary
│   ├── globals.css                   # Tailwind v4 theme tokens + monochrome styles
│   ├── layout.tsx                    # Root layout, Geist fonts, Metadata, Viewport
│   ├── loading.tsx                   # Route loading progress bar + skeletons
│   ├── not-found.tsx                 # Custom 404 page
│   ├── page.tsx                      # Dynamic Server Component homepage
│   ├── robots.ts                     # Dynamic /robots.txt (blocks /api/, /account, /login, /register, /auth/)
│   └── sitemap.ts                    # Dynamic /sitemap.xml (/, /portfolio, /blog, /privacy, /terms)
├── components/
│   ├── auth/
│   │   ├── AccountPanel.tsx          # Profile view, full_name update, sign out & admin link
│   │   ├── LoginForm.tsx             # Login form + status/error banners
│   │   ├── OAuthButtons.tsx          # Continue with Google OAuth button
│   │   └── RegisterForm.tsx          # Signup form + email verification confirmation state
│   ├── layout/
│   │   ├── Footer.tsx                # Footer with nav, Lucide icons, copyright & legal links
│   │   └── Navbar.tsx                # Fixed navbar, mobile drawer & verified user dropdown
│   ├── sections/
│   │   ├── ContactSection.tsx        # Contact info + single form wired to /api/contact
│   │   ├── FeaturedWorkSection.tsx   # 3-column Featured Work grid (uses thumbnail_url)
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
│   ├── auth/
│   │   └── redirects.ts              # Safe same-origin redirect path validator
│   ├── queries/
│   │   ├── posts.ts                  # Cached query for featured posts
│   │   ├── profile.ts                # Cached query for site_profile
│   │   └── projects.ts               # Cached query for featured published projects
│   ├── supabase/
│   │   ├── client.ts                 # Browser Supabase SSR client
│   │   ├── profile.ts                # getCurrentProfile() & getVerifiedNavProfile()
│   │   └── server.ts                 # Server Component & Route Handler Supabase client
│   ├── ratelimit.ts                  # Upstash sliding-window rate limiters + IP helper
│   ├── redis.ts                      # Upstash Redis client + getCachedOrFetch helper
│   ├── utils.ts                      # Classname merge helper
│   └── validators.ts                 # Shared Zod schemas & validators
├── public/                           # Hero portrait, OG image (1200x630), favicons & manifest
├── types/
│   └── database.ts                   # Shared TypeScript interfaces (incl. UserProfile)
├── utils/
│   └── supabase/                     # Thin re-exports & request-scoped middleware client
├── .env.example                      # Environment variable template
├── next.config.mjs                   # Next.js config + global HTTP security headers
├── proxy.ts                          # Next.js 16 proxy: session refresh, /account guard & path blocks
└── package.json                      # Scripts and dependencies
```

---

## API Endpoints

Both `POST` endpoints validate payloads with Zod ([`lib/validators.ts`](lib/validators.ts)), enforce a `5` requests / `1 m` per-IP sliding-window rate limit via Upstash Redis, force `source_app: "root"` server-side, attach `user_id` when signed in, and never expose internal database errors.

| Endpoint | Method | JSON Payload | Rate Limit | Responses |
| --- | --- | --- | --- | --- |
| `/api/newsletter` | `POST` | `{ email }` | 5 / 1m / IP | `201` subscribed · `200` already subscribed (`23505`) · `400` invalid JSON/email · `429` rate limit exceeded · `500` server error |
| `/api/contact` | `POST` | `{ name, email, subject, message }` | 5 / 1m / IP | `201` message sent · `400` invalid JSON/missing fields/invalid email · `429` rate limit exceeded · `500` server error |
| `/auth/callback` | `GET` | `?code=...&next=...` | — | Exchanges OAuth/verification code; rejects unverified users to `/login?error=unverified`; redirects verified users to safe relative `next` (default `/account`) |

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

- **Verified-only Auth & RBAC** — No anonymous accounts are allowed. [`proxy.ts`](proxy.ts) enforces both authentication and `email_confirmed_at` on `/account`. Users can only edit their own `full_name` (`role` and `is_verified` are never exposed or writable from the client).
- **Supabase RLS & least privilege** — Enable Row Level Security across all tables with explicit least-privilege `GRANT`s: public `SELECT` only for `site_profile`, published `projects`, and visible `posts`; `INSERT`-only for `anon` on `newsletter_subscribers` and `contact_messages`; `public.profiles` restricted to the owning authenticated user.
- **Upstash Redis caching & rate limiting** — Public Supabase reads are cached for `300s` with automatic fallback to Supabase. Sliding-window limits (`5` / `1 m` per IP) protect both public `POST` endpoints and fail open if Redis is temporarily unavailable.
- **HTTP security headers** — [`next.config.mjs`](next.config.mjs) sets `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy` across all routes.
- **Secrets management** — `.gitignore` excludes `.env`, `.env.local`, and `.env*.local` while keeping [`.env.example`](.env.example) tracked. Never place a `service_role` key or `UPSTASH_REDIS_REST_TOKEN` in client code or version control.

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

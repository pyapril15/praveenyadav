# Deployment & SEO Guide — `praveenyadav.in`

This guide covers local setup, Vercel deployment, Supabase and Upstash Redis verification, and post-launch SEO checks for the root site (`praveenyadav.in`).

---

## 1. Local Setup

### Prerequisites
- Node.js 20+
- `pnpm`

### Steps
1. **Install dependencies:**
   ```bash
   pnpm install
   ```
2. **Approve native image build scripts (when using `sharp`):**
   ```bash
   pnpm approve-builds sharp
   ```
3. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and populate all five variables:
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL=http://localhost:3000`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. **Start the development server:**
   ```bash
   pnpm dev
   ```
   Visit `http://localhost:3000` (plus `/portfolio`, `/blog`, and a non-existent path to check `404`).
5. **Run a production build check before pushing:**
   ```bash
   pnpm build
   ```

> **Note:** Never place a Supabase `service_role` key in this public app. `.gitignore` ignores `.env`, `.env.local`, and `.env*.local` while keeping `.env.example` tracked.

---

## 2. Vercel Deployment Checklist

1. **Push to GitHub:**
   Commit your changes and push to the main branch of your repository.
2. **Import project into Vercel:**
   - Framework Preset: **Next.js**
   - Install Command: `pnpm install`
   - Build Command: `pnpm build`
3. **Add Environment Variables** in Vercel (`Project Settings → Environment Variables` for Production & Preview):
   - `NEXT_PUBLIC_SITE_URL=https://praveenyadav.in`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. **Configure Custom Domain (`praveenyadav.in`):**
   Add the domain in Vercel (`Project Settings → Domains`), then update DNS records at your registrar:
   - Root domain `@` → `A` record pointing to Vercel's recommended IP (`76.76.21.21` or the value shown in your Vercel dashboard)
   - Subdomain `www` → `CNAME` record pointing to `cname.vercel-dns.com` (redirect `www` → apex `praveenyadav.in`)
5. **Future Subdomains (`portfolio.praveenyadav.in`, `blog.praveenyadav.in`):**
   - Deploy each subdomain as its own Vercel project and add a matching `CNAME` record pointing to `cname.vercel-dns.com`.
   - When ready to switch from the internal under-development pages (`/portfolio` and `/blog`), update `links.portfolio` and `links.blog` in `config/site.ts` to `https://portfolio.praveenyadav.in` and `https://blog.praveenyadav.in`.
   - The future `admin.praveenyadav.in` CMS can share the exact same Supabase tables (`site_profile`, `projects`, `posts`, `newsletter_subscribers`, `contact_messages`) and `media` storage bucket.
6. **Confirm Security Headers in Production:**
   Verify live responses include:
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`

---

## 3. Supabase & Upstash Redis Verification

### Supabase
- Confirm Row Level Security (RLS) is enabled on all tables:
  - `site_profile`, `projects` (`is_published = true`), and `posts` (`status in ('published', 'coming_soon')`): **SELECT** allowed for `anon`.
  - `newsletter_subscribers` and `contact_messages`: **INSERT** allowed for `anon`, **SELECT/UPDATE/DELETE** restricted to authenticated admin users only.
- Confirm the unique constraint on `newsletter_subscribers.email` exists so duplicate signups return Postgres error code `23505` (handled gracefully with HTTP `200`).
- Test submitting both the **Stay Updated** newsletter form and the **Let's Work Together** contact form on the deployed site and verify the rows appear in Supabase Table Editor.

### Upstash Redis
- Confirm `cache:site_profile`, `cache:featured_projects`, and `cache:featured_posts` keys appear in the Upstash Data Browser with a `300s` TTL after loading `/`.
- Send 6 rapid `POST` requests to `/api/newsletter` (or `/api/contact`) with an invalid payload from the same IP:
  - Requests 1–5 should return HTTP `400` (validation).
  - Request 6 should return HTTP `429` (`"Too many requests. Please try again in a minute."`).
- If Redis is temporarily unreachable, homepage reads gracefully fall back to Supabase and rate-limit checks fail open so visitors aren't locked out.

---

## 4. Post-Launch SEO Checklist

1. **Google Search Console:**
   - Add `https://praveenyadav.in` as a Domain property using DNS TXT verification.
   - Submit `https://praveenyadav.in/sitemap.xml` under **Sitemaps**.
2. **Verify Crawl Files:**
   - Check `https://praveenyadav.in/robots.txt` returns `Allow: /`, `Disallow: /api/`, and `Sitemap: https://praveenyadav.in/sitemap.xml`.
   - Check `https://praveenyadav.in/sitemap.xml` lists `/`, `/portfolio`, and `/blog` with valid `<lastmod>`, `<changefreq>`, and `<priority>`.
3. **Verify Structured Data & Rich Previews:**
   - Run `https://praveenyadav.in` through Google's Rich Results Test / Schema Markup Validator to confirm `Person` and `WebSite` JSON-LD parse cleanly.
   - Inspect link previews (`/og_image.png`, `1200×630`) on:
     - **LinkedIn Post Inspector**
     - **X (Twitter) Card Validator** / composer preview
     - **WhatsApp** (send link to yourself to confirm image, title, and description)
4. **Core Web Vitals & Performance:**
   - Run **PageSpeed Insights** / Lighthouse on both Mobile and Desktop.
   - Keep an eye on LCP: `public/praveen_yadav.png` is currently a high-resolution PNG (~7 MB) with `images: { unoptimized: true }`. Exporting a compressed WebP/PNG around `1200×1600` (or enabling Next.js image optimization) will noticeably improve mobile LCP.
   - Confirm zero console errors, valid canonical (`https://praveenyadav.in`), and `theme-color: #000000`.

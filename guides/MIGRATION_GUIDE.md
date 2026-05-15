# UniHop Marketing Site — Migration & Deployment Guide

Last updated: May 2026

This guide covers everything needed to take the UniHop marketing site from local development to production, including the phased migration off Shopify. The site and Shopify will run simultaneously for an extended period — possibly years — while content is migrated in batches.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Local Development](#2-local-development)
3. [Content Workflow](#3-content-workflow)
4. [Staging Environment](#4-staging-environment)
5. [Production Deployment](#5-production-deployment)
6. [DNS & Routing Setup](#6-dns--routing-setup)
7. [Phased Migration Plan](#7-phased-migration-plan)
8. [Redirect Strategy](#8-redirect-strategy)
9. [SEO Checklist](#9-seo-checklist)
10. [Rollback Plan](#10-rollback-plan)
11. [Troubleshooting](#11-troubleshooting)

---

## 1. Architecture Overview

### What we're building

A Next.js marketing site that progressively replaces the current Shopify site at `unihop.app`. Vercel sits in front as the public edge, serving Next.js pages directly and proxying all other requests to Shopify until we've migrated everything.

### Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Content:** Flat files — MDX + YAML frontmatter for templated pages, TypeScript modules for static pages
- **UI:** Tailwind CSS
- **Hosting:** Vercel (no database required)
- **Legacy:** Shopify (proxied via Vercel catch-all rewrite during migration)
- **Order flow:** Fillout forms (embedded on Shopify pages) → eventually Laravel-based custom flow

### Key decision: No `/business` prefix

The site serves pages at root-level URLs from day one (e.g., `unihop.app/industries/catering-delivery`, not `unihop.app/business/industries/catering-delivery`). This avoids a future migration from `/business/X` → `/X` with 301 redirects.

Vercel's routing makes this possible: any URL that matches a Next.js page gets served by Next.js. Everything else falls through to Shopify via a catch-all rewrite.

### URL structure

```
unihop.app/
  industries/
    catering-delivery/
      wedding/                    ← catering sub-pages (Phase 2)
      event/
    floral-delivery/
    restaurant-delivery/
    retail-delivery/
    grocery-delivery/
    furniture-delivery/
    pharmacy-delivery/
    meal-prep-delivery/
    bakery-delivery/
  delivery/
    baton-rouge-louisiana/
    chicago-illinois/
    [city]-[state]/
  vs/
    unihop-vs-doordash/
    [slug]/
  stores/                         ← Phase 3, replaces /products/
    in-n-out-burger/
    [slug]/
  about
  contact
  how-it-works
  pricing
  managed-delivery/               ← core service pages (Phase 1 remaining work)
  local-business-delivery/
  white-label-delivery/
  routed-deliveries/
  special-handling-delivery/
  same-day-business-delivery/
  resources/                      ← Phase 2
    catering-delivery-guide/
    [slug]/
  blog/                           ← Phase 2; not linked or in sitemap during Phase 1
    [slug]/
  case-studies/                   ← Phase 2
    [slug]/
  business                        ← standalone B2B hub page
```

### Domain & origin map

| Public URL | Served by | Notes |
|---|---|---|
| `unihop.app` | Vercel | Public edge for everything |
| `unihop.myshopify.com` | Shopify | Hidden origin, proxied by Vercel catch-all |
| `api.unihop.app` | UniHop API | Unchanged |
| `portal.unihop.app` | Portal app | Unchanged |
| `help.unihop.app` | Crisp/KB | Unchanged |
| `docs.unihop.app` | Mintlify | Unchanged |

---

## 2. Local Development

### Prerequisites

- Node.js 18+
- pnpm

### Setup

```bash
git clone <repo>
cd unihop-business
cp .env.example .env        # Set NEXT_PUBLIC_SERVER_URL
pnpm install
pnpm dev                    # Turbopack dev server → http://localhost:3000
```

### Environment variables

| Variable | Local | Staging | Production |
|---|---|---|---|
| `NEXT_PUBLIC_SERVER_URL` | `http://localhost:3000` | `https://beta.unihop.app` | `https://unihop.app` |

Set in `.env` locally (not committed). Set in Vercel project settings for staging and production.

This variable drives canonical URLs, Open Graph tags, JSON-LD, `llms.txt`, and server-generated sitemaps. **Must be set correctly on Vercel before the DNS switch** — otherwise canonical URLs will use the Vercel preview domain.

### Important: No `basePath`

```typescript
// next.config.ts
const nextConfig = {
  // No basePath — pages are served at root level
}
```

---

## 3. Content Workflow

### How content gets from "written" to "deployed"

```
Edit MDX or .ts file in content/
  ↓  git commit + push
Vercel auto-deploys
  ↓
Live on unihop.app
```

No database. No import scripts. No CMS admin. Content changes are code changes — review them in a PR like any other change.

### Content files

All editable content lives in `content/`:

| Location | Route pattern | Format |
|---|---|---|
| `content/industries/*.mdx` | `/industries/[slug]` | MDX + YAML frontmatter |
| `content/cities/*.mdx` | `/delivery/[slug]` | MDX + YAML frontmatter |
| `content/comparisons/*.mdx` | `/vs/[slug]` | MDX + YAML frontmatter |
| `content/testimonials/*.mdx` | Used on multiple pages | MDX + YAML frontmatter |
| `content/home.ts` | `/` | TypeScript module |
| `content/about.ts` | `/about` | TypeScript module |
| `content/pricing.ts` | `/pricing` | TypeScript module |
| `content/header.ts` | Nav mega-menu | TypeScript module |
| `content/footer.ts` | Footer columns | TypeScript module |
| `content/site.ts` | CTA presets | TypeScript module |

### Publishing a page

Set `published: true` in the MDX frontmatter. The page will be included in `generateStaticParams()` and the sitemap automatically.

Set `published: false` to draft without it going live.

### Images

All images live in `public/images/cities/` and `public/images/industries/`. Images are committed to git — no cloud storage, no CDN config needed. Vercel bundles them into the deployment.

**Size discipline:** Keep images lean. Target sizes by width:

| Width | Target |
|---|---|
| ≤ 400px | 60 KB |
| ≤ 700px | 100 KB |
| ≤ 1000px | 150 KB |
| ≤ 1500px | 250 KB |
| > 1500px | 400 KB |

Run the recompression script from `guides/_archive/` when adding new images.

---

## 4. Staging Environment

### Option A: Vercel Preview Deployments (recommended)

Every push to a non-main branch automatically gets a Vercel preview URL like `unihop-business-abc123.vercel.app`. These preview deployments include the full Vercel rewrite config, so they proxy to Shopify just like production.

**For a dedicated staging URL:** Set up `beta.unihop.app` as a custom domain on a Vercel preview branch.

```
DNS: beta.unihop.app → CNAME → cname.vercel-dns.com
```

Vercel project settings → Domains → Add `beta.unihop.app` → Assign to `staging` branch.

### Option B: Docker (local production build)

```bash
docker build -t unihop-business .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SERVER_URL=http://localhost:3000 \
  unihop-business
```

### Staging checklist (before promoting to production)

- [ ] All Next.js pages load correctly
- [ ] Shopify pages still load via the rewrite proxy (test `/products/[any-product]`)
- [ ] Fillout order forms still work on Shopify product pages
- [ ] Internal links between Next.js and Shopify pages work
- [ ] Canonical URLs are correct (no preview/Vercel deployment URLs leaking)
- [ ] Meta titles and descriptions render correctly
- [ ] FAQ JSON-LD structured data is present in page source
- [ ] Open Graph tags work (test with opengraph.xyz)
- [ ] Mobile responsive — test on phone or Chrome DevTools
- [ ] No mixed content warnings (HTTP vs HTTPS)
- [ ] Core Web Vitals pass (use Lighthouse or PageSpeed Insights)
- [ ] 301 redirects work for legacy URLs
- [ ] robots.txt is correct
- [ ] XML sitemap includes all published Next.js pages
- [ ] No redirect loops

---

## 5. Production Deployment

### First deployment (Phase 1)

This is the riskiest moment — you're switching the public domain from Shopify to Vercel. Do it during low-traffic hours and have the rollback plan ready.

**Step 1: Prepare Vercel**

Connect the GitHub repo to Vercel and push to `main`, or:

```bash
vercel --prod
```

**Step 2: Verify on Vercel's default domain**

Before touching DNS, verify the site works at the Vercel deployment URL (e.g., `unihop-business.vercel.app`). Test:
- Next.js pages render
- The Shopify proxy rewrite works (append a Shopify product path to the Vercel URL)
- No console errors

**Step 3: Set the production environment variable**

In Vercel project settings → Environment Variables:
```
NEXT_PUBLIC_SERVER_URL = https://unihop.app
```

**Step 4: Switch DNS** (see [DNS & Routing](#6-dns--routing-setup))

**Step 5: Verify production**
- Run through the full staging checklist on the live domain
- Check Google Search Console for crawl errors
- Monitor Vercel analytics for error rates

### Subsequent deployments

```bash
git push origin main    # Auto-deploys to Vercel
```

---

## 6. DNS & Routing Setup

### Current DNS (pre-migration)

```
unihop.app (A)     → 23.227.38.32        ← Shopify
www (CNAME)        → unihop.myshopify.com ← Shopify
```

### Target DNS (after migration)

```
unihop.app (A)     → 76.76.21.21         ← Vercel
www (CNAME)        → cname.vercel-dns.com ← Vercel
```

All other DNS records (api, portal, help, docs, staging, backend, MX, DKIM, SPF, etc.) remain **unchanged**.

### Vercel routing config (`vercel.json`)

```json
{
  "rewrites": [
    {
      "source": "/:path*",
      "destination": "https://unihop.myshopify.com/:path*"
    }
  ]
}
```

**How this works:**
1. Request hits `unihop.app/industries/catering-delivery`
2. Vercel: does a Next.js page exist here? **Yes** → serve it.
3. Request hits `unihop.app/products/in-n-out-burger`
4. Vercel: does a Next.js page exist here? **No** → rewrite to `https://unihop.myshopify.com/products/in-n-out-burger` (Shopify serves it, user still sees `unihop.app`).

**Important:** The Shopify origin must be `unihop.myshopify.com`, NOT `unihop.app`. Pointing the rewrite destination at the same domain creates a redirect loop.

### Optional: `store.unihop.app` as Shopify origin

Before switching the root domain, you can set up a dedicated Shopify subdomain:

```
store.unihop.app (CNAME) → shops.myshopify.com
```

Then update the Vercel rewrite to use `https://store.unihop.app/:path*`. This is cleaner but not strictly required — `unihop.myshopify.com` works fine as the origin.

### DNS migration steps (in order)

1. **Add `unihop.app` as a custom domain in Vercel.** Vercel will provide an IP or CNAME and may ask for a TXT verification record.

2. **Test on a staging subdomain first.** Verify `beta.unihop.app` → Vercel works with the proxy before touching the root domain.

3. **Lower the TTL** on the `@` A record and `www` CNAME to 300 seconds (5 min), at least 24 hours before the switch. This ensures fast propagation and fast rollback if needed.

4. **Switch the A record** for `@` from Shopify's IP (`23.227.38.32`) to Vercel's IP.

5. **Switch the www CNAME** from `unihop.myshopify.com` to `cname.vercel-dns.com`.

6. **Monitor.** Confirm:
   - Next.js pages work at their new URLs
   - Shopify pages still work via the proxy
   - No redirect loops
   - SSL certificate is valid (Vercel provisions automatically)

7. **After 48 hours of stability,** raise TTL back to normal (4 hours).

### Records to leave untouched

- `api.unihop.app` → API server
- `portal.unihop.app` → portal app
- `help.unihop.app` → Crisp
- `docs.unihop.app` → Mintlify
- `staging.unihop.app` / `backend.unihop.app` → backend servers
- `account.unihop.app` → `shops.myshopify.com` (Shopify customer accounts)
- All MX records (Google Workspace email)
- All DKIM/SPF/DMARC records (email authentication)
- All Stripe DKIM records

---

## 7. Phased Migration Plan

The Shopify site has 2,000+ pages. We are migrating them in phases to get the new site live faster and manage the work sustainably.

### Phase 0 — Foundation (COMPLETE)

- [x] Next.js site scaffolded with App Router, Tailwind, TypeScript
- [x] File-based content architecture: MDX for templated pages, TypeScript modules for static pages
- [x] Zod-validated loaders in `src/lib/content/`
- [x] 22 city pages written and live in `content/cities/`
- [x] 10 industry pages written and live in `content/industries/`
- [x] 9 comparison pages written (6 published) in `content/comparisons/`
- [x] About, pricing, contact, home pages built
- [x] Brand voice, copywriting guidelines, and content conventions documented
- [x] Design system applied across all pages

### Phase 1 — Deploy to Vercel, go live with B2B pages

**Goal:** Get the new marketing site live at root-level URLs. Shopify continues serving everything else.

**Pages to have live before DNS switch:**
- Homepage (`/`)
- Industry pages: all 10 in `content/industries/` (audit and approve each)
- City pages: top 22 by traffic (all currently in `content/cities/`)
- Comparison pages: at least the 6 already published; remaining 3 need review
- Core pages: `/about`, `/contact`, `/pricing`
- Core service pages (still to build): `/managed-delivery`, `/local-business-delivery`, `/white-label-delivery`, `/routed-deliveries`, `/special-handling-delivery`, `/same-day-business-delivery`
- Business hub: `/business`

**Infrastructure checklist:**
- [ ] Set `NEXT_PUBLIC_SERVER_URL=https://unihop.app` in Vercel before DNS switch
- [ ] Create `vercel.json` with Shopify catch-all rewrite
- [ ] Set up staging on `beta.unihop.app`
- [ ] Run full staging checklist
- [ ] Lower DNS TTL to 300s (24 hours before switch)
- [ ] Switch DNS: `unihop.app` → Vercel
- [ ] Set up 301 redirects for legacy Shopify URLs (see [Redirect Strategy](#8-redirect-strategy))
- [ ] Verify, monitor for 48 hours
- [ ] Submit updated sitemap to Google Search Console

**Content checklist before DNS switch:**
- [ ] Run Phase 1 content audit (`guides/PHASE1_CONTENT_AUDIT.md`)
- [ ] Resolve `florist-delivery` vs `floral-delivery` slug decision
- [ ] All published pages pass brand voice review
- [ ] No hardcoded `/business/...` links remain in any content file
- [ ] All comparison pages reviewed for competitor claim accuracy

**Phase 1 sitemap/crawl policy:**
- Blog, resources, and case study routes are not linked in public nav/footer, not in the sitemap, and not submitted to Search Console during Phase 1.
- `robots.txt` must allow `/_next/` assets so crawlers can fully render the Next.js site.

**Redirects to set up at Phase 1 launch:**
```
/pages/flower-smb           → /industries/floral-delivery
/pages/catering-smb         → /industries/catering-delivery
/pages/catering-delivery    → /industries/catering-delivery
/pages/unihop-vs-doordash   → /vs/unihop-vs-doordash
/pages/unihop-vs-gopuff     → /vs/unihop-vs-gopuff
/pages/unihop-vs-instacart  → /vs/unihop-vs-instacart
/pages/unihop-vs-grubhub    → /vs/unihop-vs-grubhub
/pages/unihop-vs-uber-eats  → /vs/unihop-vs-uber-eats
/collections                → /cities
/collections/:path*         → /cities
(... all other industry/city page redirects — see UniHop_Migration_Tracker.xlsx)
```

### Phase 2 — Expand B2B content

**Goal:** Fill out remaining city pages, add catering sub-pages, resources, blog, and integration pages.

**Pages to build:**
- Remaining 500+ city pages (batch-generate content, review in batches of 20–50)
- Catering sub-pages: `/industries/catering-delivery/wedding/`, `/event/`, `/drop-and-go/`, etc.
- City+industry combos for top markets (e.g., `/delivery/dallas-texas/catering-delivery/`)
- Integration pages: Make, Zapiet, Shopify, API
- Resource guides and calculators
- Blog posts (5–10 to start)
- Case studies (3–5 to start)

Add redirects for each batch of legacy pages as their new equivalents go live.

### Phase 3 — Migrate B2C store/product pages

**Goal:** Move the ~1,280 store/brand listing pages from Shopify to Next.js.

**Steps:**
1. Create `content/stores/` MDX folder and Zod loader, or evaluate if a lightweight database is appropriate at this scale
2. Build the `/stores/[slug]` page template (embed Fillout form, or redirect to Laravel ordering flow)
3. Migrate stores by traffic priority (In-N-Out first at ~10.5K sessions)
4. Set up 301 redirects: `/products/[slug]` → `/stores/[slug]`
5. Batch-migrate remaining stores
6. Build the `/stores` directory/browse page

### Phase 4 — Full cutover

**Goal:** Next.js serves 100% of traffic. Shopify is decommissioned.

**Steps:**
1. Ensure the Next.js homepage at `/` is fully live (takes priority over Shopify's homepage)
2. Remove the Vercel catch-all rewrite to Shopify (nothing should need it)
3. Decommission Shopify or keep dormant as a backup
4. Fillout order flow migrates to the custom Laravel-based ordering system — either embedded on Next.js store pages or as a redirect to the Laravel site

---

## 8. Redirect Strategy

### How redirects work

Redirects are configured in `redirects.ts` at the project root and imported into `next.config.ts`:

```typescript
// redirects.ts
export const redirects = async () => [
  // Legacy industry pages
  { source: '/pages/flower-smb', destination: '/industries/floral-delivery', permanent: true },
  { source: '/pages/catering-smb', destination: '/industries/catering-delivery', permanent: true },

  // Legacy comparison pages
  { source: '/pages/unihop-vs-doordash', destination: '/vs/unihop-vs-doordash', permanent: true },

  // Legacy city lookup (Shopify zip-code search)
  { source: '/collections', destination: '/cities', permanent: true },
  { source: '/collections/:path*', destination: '/cities', permanent: true },

  // Phase 3: store pages (add when ready)
  // { source: '/products/:slug', destination: '/stores/:slug', permanent: true },
]
```

### Rules

- **Only redirect pages that have a live equivalent.** Don't redirect to a generic page — it should match the same intent.
- **Use `permanent: true` (301).** Tells Google to transfer link equity to the new URL.
- **Don't redirect pages that still live on Shopify.** If a legacy page hasn't been migrated, let the Vercel catch-all proxy it. Only add the redirect once the new page is live.
- **Test all redirects on staging before production.** Bad redirects can create loops.

### Redirect tracking

The **Migration Tracker** spreadsheet (`guides/UniHop_Migration_Tracker.xlsx`) has a "Redirect Status" column:
- **Not Set** — No redirect in place
- **Configured** — Redirect added to `redirects.ts`
- **Verified** — Tested and confirmed in production

Update the spreadsheet as you add redirects.

---

## 9. SEO Checklist

### Before each phase launch

- [ ] All published pages have unique meta titles (< 60 chars) and descriptions (< 160 chars)
- [ ] Every page with FAQs has `FAQPage` JSON-LD structured data
- [ ] City pages have `LocalBusiness` JSON-LD
- [ ] Industry pages have `Service` JSON-LD
- [ ] Canonical URLs point to `https://unihop.app/...` (not preview or Vercel deployment URLs)
- [ ] `robots.txt` allows crawling of all published pages and `/_next/` assets
- [ ] XML sitemap is generated and includes all published Next.js pages
- [ ] XML sitemap is submitted to Google Search Console
- [ ] No duplicate content between Next.js pages and legacy Shopify pages (redirects handle this)
- [ ] Images have `alt` text
- [ ] Pages load in < 3 seconds (check Core Web Vitals)
- [ ] Breadcrumb navigation is present with `BreadcrumbList` JSON-LD (where applicable)

### After switching DNS

- [ ] Verify `unihop.app` appears in Google Search Console with no errors
- [ ] Check for crawl errors in Google Search Console after 48 hours
- [ ] Verify no previously-indexed pages are returning 404
- [ ] Confirm 301 redirects are being followed (Search Console → Indexing → Pages)
- [ ] Monitor organic traffic in Google Analytics for drops

---

## 10. Rollback Plan

### If something goes wrong after DNS switch

**Immediate rollback (< 5 minutes):**

Switch DNS back to Shopify:

```
unihop.app (A)     → 23.227.38.32        ← Shopify's IP
www (CNAME)        → unihop.myshopify.com ← Shopify
```

Because you lowered the TTL to 300s before the switch, propagation should be fast. Most users will be back on Shopify within 5–10 minutes.

**Before rolling back, verify the issue:**
- Is it one broken page, or the whole site?
- Is it a Vercel issue or a Shopify proxy issue?
- Can you fix it with a quick code deploy instead?

**After rollback:**
- Document what went wrong
- Fix the issue on staging
- Re-test the full checklist
- Try again during the next low-traffic window

---

## 11. Troubleshooting

### Redirect loops

**Symptom:** Browser shows "too many redirects" or `ERR_TOO_MANY_REDIRECTS`.

**Cause:** Vercel rewrite destination points to `unihop.app` instead of the Shopify origin. This creates a loop.

**Fix:** Make sure the `vercel.json` rewrite destination is `https://unihop.myshopify.com/:path*`, not `https://unihop.app/:path*`.

### Shopify pages show Vercel 404

**Symptom:** A Shopify page that used to work now shows a Vercel 404.

**Cause:** A Next.js page exists at that route and takes priority over the proxy.

**Fix:** Remove the conflicting Next.js page, or add a redirect if the content has moved.

### SSL certificate errors

**Symptom:** Browser shows "not secure" or a certificate warning after DNS switch.

**Cause:** Vercel hasn't provisioned the SSL certificate yet (can take a few minutes).

**Fix:** Wait 5–10 minutes. Check Vercel project settings → Domains for certificate status. Make sure both `unihop.app` and `www.unihop.app` are added.

### Canonical URLs using wrong domain

**Symptom:** Pages show `unihop-business.vercel.app` in canonical tags, OG tags, or JSON-LD.

**Cause:** `NEXT_PUBLIC_SERVER_URL` is not set in Vercel, so it falls back to the deployment URL.

**Fix:** Set `NEXT_PUBLIC_SERVER_URL=https://unihop.app` in Vercel Environment Variables before deploying.

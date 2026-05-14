# UniHop Marketing Site — Migration & Deployment Guide

Last updated: April 2026

This guide covers everything needed to take the UniHop marketing site from local development to production, including the phased migration off Shopify.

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

A Next.js marketing site powered by Payload CMS that progressively replaces the current Shopify site at `unihop.app`. Vercel sits in front as the public edge, serving Next.js pages directly and proxying all other requests to Shopify until we've migrated everything.

### Stack

- **Framework:** Next.js (App Router, TypeScript)
- **CMS:** Payload CMS 3.x (Postgres-backed, self-hosted admin)
- **UI:** Flowbite-React + Tailwind CSS
- **Hosting:** Vercel (Next.js) + any Postgres provider (Payload DB)
- **Legacy:** Shopify (proxied via Vercel rewrites during migration)
- **Order flow:** Fillout forms (embedded) → Stripe → eventually Laravel-based custom flow

### Key decision: No `/business` prefix

The site serves pages at root-level URLs from day one (e.g., `unihop.app/industries/catering-delivery`, not `unihop.app/business/industries/catering-delivery`). This avoids a future migration from `/business/X` → `/X` with 301 redirects.

Vercel's routing makes this possible: any URL that matches a Next.js page gets served by Next.js. Everything else falls through to Shopify via a catch-all rewrite.

### URL structure

```
unihop.app/
  industries/
    catering-delivery/
      wedding/                    ← catering sub-pages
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
    unihop-vs-gopuff/
    [slug]/
  stores/                         ← Phase 3, replaces /products/
    in-n-out-burger/
    [slug]/
  about
  contact
  how-it-works
  pricing
  managed-delivery/               ← core service pages
  local-business-delivery/
  white-label-delivery/
  routed-deliveries/
  special-handling-delivery/
  oversize-delivery/
  same-day-business-delivery/
  resources/                       ← Phase 2
    catering-delivery-guide/
    [slug]/
  blog/                            ← Phase 2; not linked or submitted in sitemap during Phase 1
    [slug]/
  case-studies/                    ← Phase 2
    [slug]/
  business                        ← standalone B2B landing/hub page
```

### Domain & origin map

| Public URL | Served by | Notes |
|---|---|---|
| `unihop.app` | Vercel | Public edge for everything |
| `unihop.myshopify.com` | Shopify | Hidden origin, proxied by Vercel catch-all |
| `api.unihop.app` | UniHop API | Unchanged |
| `dashboard.unihop.app` | Dashboard app | Unchanged |
| `help.unihop.app` | Crisp | Unchanged |
| `docs.unihop.app` | Mintlify | Unchanged |

---

## 2. Local Development

### Prerequisites

- Node.js 18+
- PostgreSQL 16+ (or use Docker)
- Git

### First-time setup

```bash
cd ~/Documents/Programming/marketing-site
cp .env.example .env                    # Set DATABASE_URI, PAYLOAD_SECRET
npm install
npm run dev
```

The site runs at `http://localhost:3000`.
Payload admin is at `http://localhost:3000/admin`.

### Database

**Local:** PostgreSQL running on `localhost:5432`.

```
DATABASE_URI=postgresql://payload:payload@localhost:5432/unihop_business
```

**Seeding content for a fresh local setup:** Import the latest SQL dump from the repo.

```bash
# Drop and recreate the database
dropdb unihop_business
createdb unihop_business

# Import the latest dump
psql unihop_business < content/dumps/latest.sql
```

See [Content Workflow](#3-content-workflow) for how dumps are managed.

### Important: No `basePath`

The Next.js config should NOT have a `basePath` set. Pages are served at root level.

```typescript
// next.config.ts
const nextConfig = {
  // No basePath — pages serve at root level
  // basePath: '/business',  ← REMOVED
}
```

---

## 3. Content Workflow

### How content gets from "written" to "deployed"

```
JSON files (source of truth for new content)
  ↓  import script
Payload CMS (local) — edit, review, approve in admin UI
  ↓  SQL dump
Git repo (content/dumps/)
  ↓  CI/deploy
Staging → Production
```

### Content source files

All pre-written content lives in `content/` as JSON:

| File | Collection | Count |
|---|---|---|
| `payload_industry_pages.json` | `industry-pages` | 7+ |
| `payload_city_pages.json` | `city-pages` | 20+ |
| `payload_comparison_pages.json` | `comparison-pages` | 9 |
| `payload_homepage.json` | homepage (global) | 1 |

### Import script

```bash
# Dry run — shows what would be imported
python content/import_content.py --dry-run

# Import a specific collection
python content/import_content.py --collection city-pages

# Import everything
python content/import_content.py --all
```

See `CLAUDE_CODE_IMPORT_PROMPT.md` for full import script documentation.

### Media files

`public/media/` is **committed to the repository**. All images uploaded through Payload CMS (city hero images, industry images, etc.) live here alongside their Sharp-generated size variants.

**Why committed to git, not cloud storage:**
- Images are curated, permanent assets — not user-generated content
- Keeps deployment simple: `git pull` on the server gives you both code and media
- No need for S3/R2 buckets, CDN config, or Payload storage adapters
- Works seamlessly on Vercel (files are bundled into the deployment)

**When adding new images via the seeder scripts:**

```bash
# After running a seeder script, commit the new files
git add public/media/
git commit -m "media: add hero images for [city/industry]"
git push origin main
```

**Size discipline:** After running a seeder script, always run the optimizer before committing. It applies KB budgets by image width across both originals and size variants:

| Width | Target |
|---|---|
| ≤ 400px | 60 KB |
| ≤ 700px | 100 KB |
| ≤ 1000px | 150 KB |
| ≤ 1500px | 250 KB |
| > 1500px (originals + 1920px variants) | 400 KB |

```bash
node -e "
const sharp = require('sharp'), fs = require('fs'), path = require('path');
const dir = path.resolve('public/media');
const TARGETS = [
  { maxW: 400,  targetKB: 60  },
  { maxW: 700,  targetKB: 100 },
  { maxW: 1000, targetKB: 150 },
  { maxW: 1500, targetKB: 250 },
  { maxW: 9999, targetKB: 400 },
];
async function run() {
  let saved = 0, count = 0;
  for (const f of fs.readdirSync(dir).filter(f => /\.(jpg|jpeg)$/.test(f))) {
    const fp = path.join(dir, f);
    const kbBefore = fs.statSync(fp).size / 1024;
    const { width: w } = await sharp(fp).metadata();
    const bucket = TARGETS.find(t => w <= t.maxW);
    if (!bucket || kbBefore <= bucket.targetKB) continue;
    let q = 82, buf;
    while (q >= 60) {
      buf = await sharp(fp).jpeg({ quality: q, progressive: true, mozjpeg: true }).toBuffer();
      if (buf.length / 1024 <= bucket.targetKB || q <= 60) break;
      q -= 4;
    }
    fs.writeFileSync(fp + '.tmp', buf); fs.renameSync(fp + '.tmp', fp);
    const kbAfter = buf.length / 1024;
    console.log(f + ': ' + kbBefore.toFixed(0) + 'KB -> ' + kbAfter.toFixed(0) + 'KB (q' + q + ')');
    saved += kbBefore - kbAfter; count++;
  }
  console.log('Done: ' + count + ' files, ' + saved.toFixed(0) + 'KB saved');
}
run();
"
```

Payload's Sharp pipeline generates the size variants (300px → 1920px) independently, so recompressing them in-place is safe — dimensions are preserved, only encoding quality changes.

**Note on Vercel:** Since `public/media/` is committed to git, Vercel deploys will include all images automatically — no cloud storage adapter needed. If you ever move to user-generated uploads or a large volume of new media, revisit this decision and consider Cloudflare R2 or AWS S3 with a Payload storage adapter.

### Sharing content between environments

Payload CMS stores content in Postgres. To move content between environments (local → staging → production), we use SQL dumps committed to the repo.

**Exporting (after editing/approving content locally):**

```bash
pg_dump -Fc unihop_business > content/dumps/$(date +%Y%m%d).dump

# Also keep a plain SQL version for readability
pg_dump unihop_business > content/dumps/$(date +%Y%m%d).sql

# Update the "latest" symlink
cd content/dumps
ln -sf $(date +%Y%m%d).dump latest.dump
ln -sf $(date +%Y%m%d).sql latest.sql
```

**Importing (on staging or production):**

```bash
pg_restore -d unihop_business --clean --if-exists content/dumps/latest.dump
```

**Best practice:** Commit a new dump when you're ready to deploy a batch of content. Include a brief note in the commit message about what changed ("Add 20 city pages, approve industry pages").

**Future improvement:** Once the workflow stabilizes, you could set up Payload Cloud or a shared Postgres instance that all environments connect to, eliminating the dump/restore cycle. But for now, dumps are simple and reliable.

### Content status in Payload

Each page has a `content_status` field in Payload:

| Status | Meaning |
|---|---|
| `draft` | Imported but not yet reviewed |
| `in_review` | Content is being reviewed/edited |
| `approved` | Content is approved and ready to publish |

The `published` checkbox controls whether the page is visible on the front end. A page can be `approved` but not yet `published` if you want to batch-publish.

**Note:** Currently only `city-pages` has the `content_status` field. It should be added to `industry-pages` and `comparison-pages` collections as well.

---

## 4. Staging Environment

### Option A: Vercel Preview Deployments (recommended)

Every push to a non-main branch automatically gets a Vercel preview URL like `marketing-site-abc123.vercel.app`. These preview deployments include the full Vercel rewrite config, so they proxy to Shopify just like production would.

**For a dedicated staging URL:** Set up `beta.unihop.app` as a custom domain on a Vercel preview branch.

```
DNS: beta.unihop.app → CNAME → cname.vercel-dns.com
```

Vercel project settings → Domains → Add `beta.unihop.app` → Assign to `staging` branch.

### Option B: Docker (for testing locally without Vercel)

The project includes a Dockerfile. To run a production-like build locally:

```bash
docker build -t marketing-site .
docker run -p 3000:3000 \
  -e DATABASE_URI=postgresql://payload:payload@host.docker.internal:5432/unihop_business \
  -e PAYLOAD_SECRET=your-secret \
  marketing-site
```

### Staging database

For Vercel preview deployments, you'll need a cloud Postgres instance. Options:

- **Vercel Postgres** (simplest — managed, auto-connected)
- **Supabase** (free tier, Postgres-compatible)
- **Neon** (serverless Postgres, generous free tier)
- **Railway** (simple, good DX)

Use a separate database for staging. Seed it from the same SQL dumps used locally.

### Staging checklist (before going to production)

Run through this every time before promoting to production:

- [ ] All Next.js pages load correctly
- [ ] Shopify pages still load via the rewrite proxy (test `/products/[any-product]`)
- [ ] Fillout order forms still work on Shopify product pages
- [ ] Internal links between Next.js and Shopify pages work
- [ ] Canonical URLs are correct (no preview/deployment URLs leaking)
- [ ] Meta titles and descriptions render correctly
- [ ] FAQ JSON-LD structured data is present in page source
- [ ] Open Graph tags work (test with Facebook's debugger or opengraph.xyz)
- [ ] Mobile responsive — test on phone or Chrome DevTools
- [ ] Google Analytics fires on both Next.js and Shopify pages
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

```bash
# Deploy to Vercel (if not already connected to Git)
vercel --prod
```

Or connect the GitHub repo to Vercel and push to `main`.

**Step 2: Verify on Vercel's default domain**

Before touching DNS, verify the site works at the Vercel deployment URL (e.g., `marketing-site.vercel.app`). Test:
- Next.js pages render
- The Shopify proxy rewrite works (append a Shopify product path to the Vercel URL)
- No console errors

**Step 3: Set up the Shopify origin** (see [DNS & Routing](#6-dns--routing-setup))

**Step 4: Switch DNS** (see [DNS & Routing](#6-dns--routing-setup))

**Step 5: Verify production**
- Run through the full staging checklist on the live domain
- Check Google Search Console for any crawl errors
- Monitor Vercel's analytics for error rates

### Subsequent deployments

After the initial DNS switch, deploying new content or code changes is standard:

```bash
git push origin main        # Auto-deploys to Vercel
```

Or push a new SQL dump, deploy, and run the database migration.

---

## 6. DNS & Routing Setup

### Current DNS (pre-migration)

```
unihop.app (A)     → 23.227.38.32        ← Shopify
www (CNAME)        → unihop.myshopify.com ← Shopify
```

### Target DNS (after migration)

```
unihop.app (A)     → 76.76.21.21         ← Vercel (or use CNAME to cname.vercel-dns.com)
www (CNAME)        → cname.vercel-dns.com ← Vercel
```

All other DNS records (api, dashboard, help, docs, staging, backend, sandbox, MX, DKIM, SPF, etc.) remain **unchanged**.

### Vercel routing config

```json
// vercel.json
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
1. A request comes to `unihop.app/industries/catering-delivery`
2. Vercel checks: does a Next.js page exist at `/industries/catering-delivery`? **Yes** → serve it.
3. A request comes to `unihop.app/products/in-n-out-burger`
4. Vercel checks: does a Next.js page exist at `/products/in-n-out-burger`? **No** → rewrite to `https://unihop.myshopify.com/products/in-n-out-burger` (Shopify serves it, user still sees `unihop.app`).

**Important:** The Shopify origin must be accessible at `unihop.myshopify.com` (or a dedicated subdomain like `store.unihop.app`). Do NOT point `unihop.app` at both Vercel and Shopify — that creates a routing loop.

### If using `store.unihop.app` as Shopify origin

Before switching the root domain, you can optionally set up a dedicated Shopify subdomain:

```
store.unihop.app (CNAME) → shops.myshopify.com
```

Then update the Vercel rewrite to use `https://store.unihop.app/:path*`. This is cleaner but not strictly necessary — `unihop.myshopify.com` works fine as the origin.

### DNS migration steps (in order)

1. **Add `unihop.app` as a custom domain in Vercel project settings.** Vercel will give you the IP or CNAME to point to. It may ask you to add a TXT record for verification.

2. **Test with a staging subdomain first.** Add `beta.unihop.app` → Vercel and verify the proxy + Next.js pages work correctly on `beta.unihop.app`.

3. **Lower the TTL** on the `@` A record and `www` CNAME to 300 seconds (5 min), at least 24 hours before the switch. This ensures the DNS change propagates quickly and you can roll back fast if needed.

4. **Switch the A record** for `@` from Shopify's IP (`23.227.38.32`) to Vercel's IP.

5. **Switch the www CNAME** from `unihop.myshopify.com` to `cname.vercel-dns.com`.

6. **Monitor.** Check that:
   - Next.js pages work at their new URLs
   - Shopify pages still work via the proxy
   - No redirect loops
   - SSL certificate is valid (Vercel provisions automatically)

7. **After 48 hours of stability,** raise TTL back to normal (4 hours).

### What NOT to change

These DNS records must stay as-is:

- `api.unihop.app` → your API server
- `dashboard.unihop.app` → your dashboard
- `help.unihop.app` → Crisp
- `docs.unihop.app` → Mintlify
- `staging.unihop.app` → staging server
- `backend.unihop.app` → backend server
- `account.unihop.app` → `shops.myshopify.com` (Shopify customer accounts)
- All MX records (Google Workspace email)
- All DKIM/SPF/DMARC records (email authentication)
- All Stripe DKIM records

---

## 7. Phased Migration Plan

### Phase 0 — Foundation (DONE)

- [x] Payload CMS set up locally with collections: CityPages, IndustryPages, ComparisonPages
- [x] 39 pages written and imported (22 cities, 7 industries, 9 comparisons, 1 homepage)
- [x] Next.js page templates designed and built
- [x] Brand voice, copywriting guidelines, content skill defined
- [x] Migration tracker spreadsheet created

### Phase 1 — Deploy to Vercel, go live with B2B pages

**Goal:** Get the new marketing site live at root-level URLs while Shopify continues serving everything else.

**Pages to launch:**
- Homepage hub (`/business` — standalone B2B hub page)
- Industry pages: catering, floral, restaurant, retail, grocery, furniture, pharmacy (7 pages)
- City pages: top 20 by traffic (20 pages)
- Comparison pages: all 9 (vs DoorDash, GoPuff, Instacart, etc.)
- Core pages: `/about`, `/contact`, `/how-it-works`, `/pricing`
- Core service pages (new): `/managed-delivery`, `/local-business-delivery`, `/white-label-delivery`, `/routed-deliveries`, `/special-handling-delivery`, `/oversize-delivery`, `/same-day-business-delivery`

**Infrastructure:**
- [ ] Remove `basePath: '/business'` from Next.js config
- [ ] Update all CMS content links to root-level URLs (remove `/business/` prefix)
- [ ] Deploy to Vercel
- [ ] Set `NEXT_PUBLIC_SERVER_URL=https://unihop.app` in Vercel before production launch so canonical URLs, JSON-LD, Open Graph URLs, `llms.txt`, and server-generated sitemaps do not use preview or fallback domains
- [ ] Set up staging on `beta.unihop.app`
- [ ] Run full staging checklist
- [ ] Set up production Postgres (Vercel Postgres, Supabase, or Neon)
- [ ] Lower DNS TTL to 300s
- [ ] Switch DNS: `unihop.app` → Vercel
- [ ] Set up 301 redirects for legacy Shopify URLs that have new equivalents
- [ ] Verify everything, monitor for 48 hours
- [ ] Submit updated sitemap to Google Search Console

**Phase 1 sitemap/public navigation policy:**
- Blog/posts may remain available in Payload for Phase 2 content planning, but they should not be linked in the public nav/footer, `llms.txt`, or XML sitemaps until the blog is intentionally launched.
- During Phase 1, crawler discovery should focus on the homepage, static marketing pages, published industry pages, published city pages, and published comparison pages.
- `robots.txt` should allow `/_next/` assets so crawlers can fully render and evaluate the Next.js site.

**Redirects to set up:**
```
/pages/flower-smb           → /industries/floral-delivery
/pages/catering-smb         → /industries/catering-delivery
/pages/catering-delivery    → /industries/catering-delivery
/pages/unihop-vs-doordash   → /vs/unihop-vs-doordash
/pages/unihop-vs-gopuff     → /vs/unihop-vs-gopuff
/pages/unihop-vs-instacart  → /vs/unihop-vs-instacart
(... all comparison and industry page redirects — see Migration Tracker)
```

### Phase 2 — Expand B2B content

**Goal:** Fill out the remaining city pages, add catering sub-pages, resource content, blog, and integration pages.

**Pages to build:**
- Remaining 500+ city pages (batch-generate content, review in batches of 20-50)
- Catering sub-pages: `/industries/catering-delivery/wedding/`, `/event/`, `/drop-and-go/`, etc.
- Additional industry pages: meal-prep, bakery
- City+industry combos for top markets (e.g., `/delivery/denver/catering-delivery/`)
- Integration pages: Make, Zapiet, Shopify, API
- Resource guides and calculators
- Blog posts (5-10 to start)
- Case studies (3-5 to start)

**Redirect more legacy pages as their new equivalents go live.**

### Phase 3 — Migrate B2C store/product pages

**Goal:** Move the ~1,280 store/brand listing pages from Shopify to Next.js/Payload.

**Steps:**
1. Create `StorePages` collection in Payload (storeName, slug, storeType, description, orderFormId, location, hours, SEO fields)
2. Write import script for store data
3. Build the `/stores/[slug]` page template in Next.js (embed Fillout form, or eventually redirect to Laravel ordering flow)
4. Migrate stores by traffic priority (In-N-Out first at 10.5K sessions)
5. Set up 301 redirects: `/products/[slug]` → `/stores/[slug]`
6. Batch-migrate remaining stores
7. Build the `/stores` directory/browse page

### Phase 4 — Full cutover

**Goal:** Next.js serves 100% of traffic. Shopify is decommissioned.

**Steps:**
1. Create Next.js homepage at `/` (takes priority over Shopify)
2. Retire the merch section and any pages for services no longer offered
3. Remove the Vercel catch-all rewrite to Shopify (nothing should need it)
4. Decommission Shopify (or keep it dormant as a backup)
5. Eventually, the Fillout order flow migrates to the custom Laravel-based ordering system — either as an embedded widget on the Next.js store pages or as a redirect to the Laravel site

---

## 8. Redirect Strategy

### How redirects work with Vercel

Redirects are configured in `vercel.json` or `next.config.ts`:

```typescript
// next.config.ts
const nextConfig = {
  async redirects() {
    return [
      // Legacy industry pages
      { source: '/pages/flower-smb', destination: '/industries/floral-delivery', permanent: true },
      { source: '/pages/catering-smb', destination: '/industries/catering-delivery', permanent: true },
      { source: '/pages/catering-delivery', destination: '/industries/catering-delivery', permanent: true },
      
      // Legacy comparison pages
      { source: '/pages/unihop-vs-doordash', destination: '/vs/unihop-vs-doordash', permanent: true },
      { source: '/pages/unihop-vs-gopuff', destination: '/vs/unihop-vs-gopuff', permanent: true },
      // ... etc
      
      // Legacy city pages (when migrated)
      { source: '/pages/baton-rouge-louisiana', destination: '/delivery/baton-rouge-louisiana', permanent: true },
      // ... etc

      // Legacy city lookup page (Shopify /collections zip-code search)
      // The old /collections page was a zip-code lookup that always confirmed
      // UniHop delivers in the entered city. The new /cities page replaces it
      // with a full nationwide city index plus an embedded zip search widget.
      // Any sub-paths (e.g. /collections/all, /collections?zip=70801) also
      // redirect to /cities — the zip search is available there.
      { source: '/collections', destination: '/cities', permanent: true },
      { source: '/collections/:path*', destination: '/cities', permanent: true },
      
      // Phase 3: store pages
      // { source: '/products/:slug', destination: '/stores/:slug', permanent: true },
    ]
  },
}
```

### Important redirect rules

- **Only redirect pages that have a new equivalent.** Don't redirect a legacy page to a generic page — it should go to content that serves the same intent.
- **Use `permanent: true` (301).** This tells Google to transfer SEO value to the new URL.
- **Don't redirect pages that still need Shopify.** If a legacy page hasn't been migrated yet, let the Vercel catch-all proxy it to Shopify. Only add the redirect once the new page is live.
- **Test redirects on staging before production.** A bad redirect can break pages and cause loops.

### Redirect tracking

The **Migration Tracker** spreadsheet (`UniHop_Migration_Tracker.xlsx`) has a "Redirect Status" column on the All Pages sheet:
- **Not Set** — No redirect in place
- **Configured** — Redirect added to `next.config.ts`
- **Verified** — Tested and confirmed working in production

Update the spreadsheet as you add redirects. This is your audit trail.

---

## 9. SEO Checklist

### Before each phase launch

- [ ] All published pages have unique meta titles (< 60 chars) and descriptions (< 160 chars)
- [ ] Every page with FAQs has `FAQPage` JSON-LD structured data
- [ ] City pages have `LocalBusiness` JSON-LD
- [ ] Industry pages have `Service` JSON-LD
- [ ] Canonical URLs point to `https://unihop.app/...` (not preview or Vercel deployment URLs)
- [ ] `robots.txt` allows crawling of all published pages
- [ ] XML sitemap is auto-generated and includes all published Next.js pages
- [ ] XML sitemap is submitted to Google Search Console
- [ ] No duplicate content between Next.js pages and legacy Shopify pages (redirects handle this)
- [ ] Internal links between pages use relative paths and CMS relationships (not hardcoded URLs)
- [ ] Images have `alt` text
- [ ] Pages load in < 3 seconds (check Core Web Vitals)
- [ ] Breadcrumb navigation is present with `BreadcrumbList` JSON-LD

### After switching DNS

- [ ] Verify `unihop.app` appears in Google Search Console with no errors
- [ ] Check for crawl errors in Google Search Console after 48 hours
- [ ] Verify no pages are returning 404 that were previously indexed
- [ ] Confirm 301 redirects are being followed (check in Search Console → Indexing → Pages)
- [ ] Monitor organic traffic in Google Analytics for any drops

---

## 10. Rollback Plan

### If something goes wrong after DNS switch

**Immediate rollback (< 5 minutes):**

Switch the DNS back to Shopify:

```
unihop.app (A)     → 23.227.38.32        ← Shopify's original IP
www (CNAME)        → unihop.myshopify.com ← Shopify
```

Because you lowered the TTL to 300s before the switch, propagation should be fast. Most users will be back on Shopify within 5-10 minutes.

**Before rolling back, verify the issue is real:**
- Is it a specific page that's broken, or the whole site?
- Is it a Vercel issue or a Shopify proxy issue?
- Can you fix it with a quick code deploy instead of a full DNS rollback?

**After rollback:**
- Document what went wrong
- Fix the issue on staging
- Re-test the full checklist
- Try again during the next low-traffic window

---

## 11. Troubleshooting

### Redirect loops

**Symptom:** Browser says "too many redirects" or "ERR_TOO_MANY_REDIRECTS".

**Cause:** Usually happens when `unihop.app` points to Vercel AND the Vercel rewrite proxies to `unihop.app` (instead of the Shopify origin). This creates a loop.

**Fix:** Make sure the Vercel rewrite destination is `https://unihop.myshopify.com/:path*` (the Shopify origin), NOT `https://unihop.app/:path*`.

### Shopify pages show Vercel 404

**Symptom:** A Shopify page that used to work now shows a Vercel 404.

**Cause:** A Next.js page exists at that route and is taking priority over the Shopify proxy.

**Fix:** Either remove the conflicting Next.js page or set up a proper redirect if the content has moved.

### SSL certificate errors

**Symptom:** Browser shows "not secure" or certificate warning.

**Cause:** Vercel hasn't provisioned the SSL certificate yet (can take a few minutes after DNS change).

**Fix:** Wait 5-10 minutes. If it persists, check Vercel project settings → Domains for certificate status. Make sure both `unihop.app` and `www.unihop.app` are added.

### Content not showing after deploy

**Symptom:** Pages exist in Payload admin but show empty or 404 on the front end.

**Cause:** Either the production database doesn't have the content (forgot to import/seed), or the `published` flag is `false`.

**Fix:** Check the database. Import the latest dump if needed. Verify `published = true` and `content_status = 'approved'` for the pages in question.

### Mixed content warnings

**Symptom:** Browser console shows mixed content errors, some resources loaded over HTTP.

**Cause:** Hardcoded `http://` URLs in content or templates.

**Fix:** Use protocol-relative URLs or ensure all URLs use `https://`.

---

## Environment Variables

These need to be set in each environment:

| Variable | Local | Staging | Production |
|---|---|---|---|
| `DATABASE_URI` | `postgresql://payload:payload@localhost:5432/unihop_business` | Vercel Postgres / Supabase URL | Production Postgres URL |
| `PAYLOAD_SECRET` | Any string (local dev) | Random 32+ char string | Random 32+ char string (keep secret) |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | `https://beta.unihop.app` | `https://unihop.app` |
| `SHOPIFY_ORIGIN` | Not needed locally | `https://unihop.myshopify.com` | `https://unihop.myshopify.com` |

Set these in:
- **Local:** `.env` file (not committed to git — it's in `.gitignore`)
- **Vercel:** Project Settings → Environment Variables

---

## File Structure Reference

```
marketing-site/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage (Phase 4)
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── industries/
│   │   └── [slug]/page.tsx
│   ├── delivery/
│   │   └── [slug]/page.tsx
│   ├── vs/
│   │   └── [slug]/page.tsx
│   └── stores/                   # Phase 3
│       └── [slug]/page.tsx
├── src/
│   └── collections/              # Payload CMS collection definitions
│       ├── CityPages.ts
│       ├── IndustryPages.ts
│       ├── ComparisonPages.ts
│       └── StorePages.ts         # Phase 3
├── content/
│   ├── payload_city_pages.json
│   ├── payload_industry_pages.json
│   ├── payload_comparison_pages.json
│   ├── payload_homepage.json
│   ├── import_content.py
│   └── dumps/
│       ├── latest.sql → 20260409.sql
│       └── 20260409.sql
├── vercel.json
├── next.config.ts
├── tailwind.config.ts
├── MIGRATION_GUIDE.md            # This file
├── CLAUDE_CODE_SETUP_PROMPT.md   # CMS architecture and content philosophy
├── CLAUDE_CODE_IMPORT_PROMPT.md  # Import script instructions
├── Dockerfile
├── README.md                     # Payload's default README
└── .env.example
```

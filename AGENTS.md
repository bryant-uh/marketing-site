# UniHop Marketing Site — AI Agent Instructions

You are working on the UniHop public marketing site: a Next.js 16 App Router site with no CMS, no database, and no admin panel. All content lives in flat files. Read this document before making any changes.

---

## Validation

After any TypeScript change, run:

```bash
pnpm tsc --noEmit
```

Fix all errors before considering the task complete.

---

## Architecture at a Glance

```
content/          ← ALL editable content lives here
  about.ts        ← /about page copy
  footer.ts       ← footer link columns
  header.ts       ← nav mega-menu config
  home.ts         ← home page section data
  pricing.ts      ← delivery style cards, pricing factors
  site.ts         ← CTA presets + resolveCta()
  cities/         ← one .mdx per city page
  comparisons/    ← one .mdx per competitor comparison
  industries/     ← one .mdx per industry page
  testimonials/   ← one .mdx per testimonial

src/
  app/(frontend)/   ← page routes + layout
  components/
    marketing/      ← all UniHop UI components
  lib/content/      ← Zod-validated MDX loaders
  config/siteUrls.ts  ← all external URLs
  utilities/
```

**Rule:** If it's copy, data, or a list of links, it belongs in `content/`. If it's rendering logic, it belongs in `src/`.

---

## Content Modules (`content/*.ts`)

These are plain TypeScript files — no compilation step, no CMS, no API. The dev server hot-reloads on save.

### CTA Resolution

All CTAs go through `resolveCta()` from `content/site.ts`. Never hardcode button text or hrefs inline:

```ts
import { resolveCta } from '../../../../content/site'

const cta = resolveCta('get-started')
// → { text: 'Get Started Free', href: 'https://portal.unihop.app/...' }

// Override text or href:
const cta = resolveCta('get-started', 'Start Delivering')
const cta = resolveCta('contact', undefined, '/contact#quote-form')
```

### External URLs

All external URLs are in `src/config/siteUrls.ts`. Never hardcode portal, help, or consumer URLs anywhere else:

```ts
import { PORTAL_URL, SUPPORT_URL, CONSUMER_SHOP_URL } from '@/config/siteUrls'
```

---

## MDX Content Files

`.mdx` files in `content/cities/`, `content/industries/`, `content/comparisons/`, `content/testimonials/` use YAML frontmatter for structured data. The markdown body (if any) renders as prose on the page.

### `published` field

Every MDX file has a `published: true/false` field. Only published files appear in `generateStaticParams()` and the sitemap. Set `published: false` to draft a page without it going live.

### Freshness fields

Content loaders derive `lastModified` from `dateModified`, then `lastReviewedAt`, then the file's modified time. Use `lastReviewedAt: YYYY-MM-DD` when a human review date should drive JSON-LD `dateModified` and sitemap `lastmod`; otherwise the fallback is automatic.

### YAML `>-` syntax

Long strings in frontmatter use `>-` (folded block scalar, strip chomping): newlines become spaces, trailing newline is stripped. This is just a readability convention — not MDX-specific. Use it for any string longer than ~60 characters.

### Adding a new MDX page

Copy an existing file in the relevant folder. The slug is the filename (without `.mdx`). The page route is:
- Cities: `/delivery/[slug]`
- Industries: `/industries/[slug]`
- Comparisons: `/vs/[slug]`

Set `published: true` when ready. The page appears automatically — no route registration needed.

---

## Zod Loaders (`src/lib/content/`)

Each MDX folder has a loader that reads files, parses frontmatter with `gray-matter`, and validates against a Zod schema.

```ts
import { getAllIndustries, getIndustryBySlug } from '@/lib/content/industries'
import type { IndustryPage } from '@/lib/content/industries'
```

**Always import `IndustryPage`, `CityPage`, etc. types from the loaders** — not from any other source.

### `thumbnailImage` is a string path

Image fields on MDX content are plain strings like `'/images/industries/restaurant-delivery.jpg'`. Use them directly in `<Image src={...} />` — no URL resolution helper needed.

---

## Images

All image assets live in `public/images/` with subdirectories `cities/` and `industries/`. Use Next.js `<Image>` for all images. Never reference `/media/` paths — that directory does not exist.

---

## Contact Form

`src/app/(frontend)/contact/page.tsx` has a placeholder at `{/* TODO: Replace with GHL / Fillout embed */}`. Drop in the embed there. Do not restructure the surrounding layout when adding the embed.

---

## Key Vocabulary (brand rules — apply to all copy)

| Say this | Not this |
|---|---|
| delivery styles | delivery types |
| drivers / delivery professionals | our drivers (they're independent contractors) |
| Hoppers | (B2C context only) |
| dispatch team | (when emphasizing human monitoring) |

**Delivery styles:** Standard, Hybrid, Special Handling, Oversize

**Multi-stop routes** are a routing option available with any vehicle type — not a separate named delivery style. Do not write "Routed" as a delivery style in copy or code.

---

## Redirects

Edit `redirects.ts` at the project root. Standard Next.js redirect objects. The file is imported directly in `next.config.ts`.

---

## Sitemap

The sitemap at `/pages-sitemap.xml` is generated dynamically in `src/app/(frontend)/(sitemaps)/pages-sitemap.xml/route.ts`. It auto-includes all published MDX pages. No manual registration needed.

---

## What Does Not Exist Here

There is no Payload CMS, no admin panel, no database, no `payload.config.ts`, no `payload-types.ts`, no Payload packages. Do not suggest using Payload, do not install Payload packages, do not reference `getPayload()` or any `@payloadcms/*` import.

There is also no blog, no draft mode, no live preview, and no authentication layer on the marketing site.

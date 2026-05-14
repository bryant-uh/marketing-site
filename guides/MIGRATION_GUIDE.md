# UniHop Marketing Site — Architecture Guide

Last updated: May 2026

This document describes the current architecture of the UniHop marketing site and how it got here. If you're a developer or AI agent starting fresh, start with `README.md` for day-to-day reference and `AGENTS.md` for conventions. Come here if you need the "why."

---

## What the Site Is

A Next.js 16 (App Router) marketing site for UniHop — a monitored last-mile delivery service. No CMS. No database. No admin panel. Content lives entirely in flat files.

**Stack:** Next.js 16 · TypeScript · Tailwind CSS · MDX (gray-matter) · Zod · pnpm

---

## Migration History

### Phase 0 — Original Payload CMS Architecture (pre-May 2026)

The site was originally scaffolded from the Payload CMS Next.js template. All content — industry pages, city pages, comparison pages, testimonials, about page, site settings, header/footer — was managed through a Payload admin panel backed by a Postgres database.

Content types were defined as Payload `CollectionConfig` and `GlobalConfig` objects. Pages fetched content at runtime using `getPayload({ config })` and `payload.find()` / `payload.findGlobal()`. Types came from a generated `payload-types.ts` file.

### Phase 1 — Content Audit & MDX Migration

Each Payload collection was evaluated. The conclusion: none of the marketing content needed a database or an admin UI. It was all static copy, changed infrequently, and suited to a file-based workflow.

Collections were migrated to flat files:

| Payload Collection | New Location | Format |
|---|---|---|
| `industry-pages` | `content/industries/` | MDX + YAML frontmatter |
| `city-pages` | `content/cities/` | MDX + YAML frontmatter |
| `comparison-pages` | `content/comparisons/` | MDX + YAML frontmatter |
| `testimonials` | `content/testimonials/` | MDX + YAML frontmatter |
| `about-page` global | `content/about.ts` | TypeScript module |
| `header` global | `content/header.ts` | TypeScript module |
| `footer` global | `content/footer.ts` | TypeScript module |
| `site-settings` global | `content/site.ts` | TypeScript module |
| Home page data | `content/home.ts` | TypeScript module |
| Pricing page data | `content/pricing.ts` | TypeScript module |

Zod-validated loaders were written for each MDX folder in `src/lib/content/`:
- `src/lib/content/industries.ts`
- `src/lib/content/cities.ts`
- `src/lib/content/comparisons.ts`
- `src/lib/content/testimonials.ts`

Each loader reads `.mdx` files from disk, parses frontmatter with `gray-matter`, validates against a Zod schema, and returns typed objects. Pages use `generateStaticParams()` to enumerate slugs at build time. `dynamicParams = false` means unknown slugs return 404.

### Phase 2 — Full Payload Removal (May 2026)

Once all content was in flat files, Payload itself was removed entirely:

**Packages removed:** `payload`, `@payloadcms/next`, `@payloadcms/db-postgres`, `@payloadcms/richtext-lexical`, and all other `@payloadcms/*` packages.

**Source directories deleted:**
- `src/collections/` — all collection configs
- `src/globals/` — all global configs
- `src/blocks/` — all block components
- `src/heros/` — hero block variants
- `src/endpoints/` — custom Payload API endpoints
- `src/fields/` — shared field configs
- `src/hooks/` — Payload lifecycle hooks
- `src/access/` — Payload access control
- `src/plugins/` — Payload plugins
- `src/search/` — Payload search plugin config
- `src/migrations/` — database migration files
- `src/payload.config.ts`
- `src/payload-types.ts`
- `src/app/(payload)/` — the entire admin panel route

**Frontend routes deleted** (were Payload-driven, no longer needed):
- `src/app/(frontend)/[slug]/` — CMS page slug route
- `src/app/(frontend)/posts/` — blog
- `src/app/(frontend)/search/` — search
- `src/app/(frontend)/next/` — Payload preview routes

**Components deleted** (Payload-specific):
- `AdminBar`, `LivePreviewListener`, `Card`, `Link`, `Media`, `RichText`, `PayloadRedirects`, `BeforeLogin`, `BeforeDashboard`, `CollectionArchive`

**Utilities deleted** (Payload-specific):
- `generateMeta`, `generatePreviewPath`, `getDocument`, `getMeUser`, `getGlobals`, `getRedirects`, `formatAuthors`, `fetchNavigation`

**Other cleanup:**
- `data/` folder (content modules moved to `content/`)
- `scripts/` folder (migration scripts, no longer relevant)
- `public/media/` (Payload-served media; all images are now in `public/images/`)
- `content/payload_*.json` export files (migration artifacts)
- `withPayload()` wrapper removed from `next.config.ts`
- `AdminBar` and `HeaderThemeProvider` removed from root layout
- Contact page form section replaced with a placeholder pending GHL/Fillout integration
- `SiteNavServer` rewired to read from `content/header.ts` and `getAllIndustries()` instead of Payload

---

## Current Architecture

### Content Loading Flow

```
content/industries/restaurant-delivery.mdx
  → src/lib/content/industries.ts  (gray-matter + Zod)
  → src/app/(frontend)/industries/[slug]/page.tsx  (generateStaticParams)
  → rendered at /industries/restaurant-delivery
```

All four MDX loaders follow the same pattern:
1. `fs.readdir` the content folder
2. `fs.readFile` each `.mdx` file
3. `gray-matter` parses frontmatter + body
4. Zod validates and types the result
5. Returns typed objects (`IndustryPage`, `CityPage`, etc.)

Only files with `published: true` are included in `generateStaticParams()` and the sitemap.

### Nav Data

`SiteNavServer` reads industry nav items directly from `getAllIndustries()` and nav link configuration from `content/header.ts`. No database or API call at render time.

### CTA Resolution

All CTAs use `resolveCta()` from `content/site.ts`. This centralizes button text and destination URLs so they can be changed in one place.

### Sitemap

`src/app/(frontend)/(sitemaps)/pages-sitemap.xml/route.ts` generates the sitemap dynamically from the same loaders. No manual registration needed when adding new content files.

### Images

All images live in `public/images/`, organized into `cities/` and `industries/` subdirectories. Referenced as plain string paths (`/images/industries/restaurant-delivery.jpg`) and rendered with Next.js `<Image>`.

---

## What Was Lost in the Migration

- **Blog** (`/posts/`): Payload-managed blog posts were not migrated. There was no published content to preserve. A blog can be re-added later as MDX files in `content/posts/` with a corresponding loader and route.
- **CMS-managed pages** (`/[slug]/`): Generic CMS pages were not migrated — all real pages already had dedicated routes.
- **Draft mode / live preview**: Removed along with Payload. Any future preview workflow would need a different approach (e.g., Next.js `draftMode()` with a custom secret).
- **Contact form**: The Payload `FormBlock` was removed. The contact page has a placeholder at `{/* TODO: Replace with GHL / Fillout embed */}` in `src/app/(frontend)/contact/page.tsx`.

---

## If You Need to Add a CMS Later

The architecture deliberately has no CMS. If content editing needs become more complex, the most compatible options with this setup are:

- **Contentlayer / Content Collections** — stays file-based, adds stronger typing
- **Keystatic** — file-based CMS with an optional GitHub-backed admin UI, compatible with this MDX structure
- **Tina CMS** — Git-backed, can overlay a UI onto existing MDX files

Avoid options that require a database or introduce a new content API unless the full team is on board with the operational overhead.

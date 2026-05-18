# UniHop Marketing Site

The public marketing site for [UniHop](https://unihop.app) — a monitored last-mile delivery service for local businesses.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS · MDX (gray-matter) · Zod · pnpm

No CMS. No database. No admin panel. Content lives in flat files.

---

## Getting started

```bash
pnpm install
pnpm dev        # Turbopack dev server → http://localhost:3000
pnpm build      # Production build
pnpm lint
```

---

## Architecture

### Content (edit here)

```
content/
├── about.ts          ← /about page copy
├── footer.ts         ← footer link columns
├── header.ts         ← nav mega-menu config
├── home.ts           ← all home page section data
├── pricing.ts        ← delivery style cards, pricing factors
├── site.ts           ← CTA presets + resolveCta()
├── cities/           ← one .mdx file per city delivery page
├── comparisons/      ← one .mdx file per competitor comparison
├── industries/       ← one .mdx file per industry page
└── testimonials/     ← one .mdx file per testimonial
```

**MDX files** use YAML frontmatter for structured data. The markdown body (if any) is rendered as prose on that page. See any existing file for the field reference.

**TypeScript content modules** (`*.ts`) are plain objects — edit values directly. No compilation step needed; the dev server hot-reloads.

### Source (`src/`)

```
src/
├── app/(frontend)/   ← page routes and layout
│   ├── layout.tsx    ← root layout (nav + footer)
│   ├── page.tsx      ← home page
│   ├── about/
│   ├── cities/
│   ├── contact/
│   ├── delivery/[slug]/   ← city pages (generated from content/cities/)
│   ├── industries/
│   │   ├── page.tsx
│   │   └── [slug]/        ← industry pages (generated from content/industries/)
│   ├── pricing/
│   └── vs/[slug]/         ← comparison pages (generated from content/comparisons/)
├── components/
│   ├── marketing/    ← all UniHop-branded UI components
│   └── Logo/
├── lib/content/      ← Zod-validated loaders for MDX files
│   ├── cities.ts
│   ├── comparisons.ts
│   ├── industries.ts
│   └── testimonials.ts
├── config/
│   └── siteUrls.ts   ← canonical external URLs (portal, help, consumer)
└── utilities/
    ├── getURL.ts
    └── mergeOpenGraph.ts
```

### How content loading works

Each MDX folder has a corresponding loader in `src/lib/content/`. The loader:
1. Reads `.mdx` files from disk with `fs.readdir` / `fs.readFile`
2. Parses frontmatter with `gray-matter`
3. Validates the result against a Zod schema
4. Returns typed `IndustryPage`, `CityPage`, etc. objects

Pages call `generateStaticParams()` to enumerate all slugs at build time. `dynamicParams = false` means a bad slug returns 404.

---

## Adding content

### New city page
Create `content/cities/your-city-state.mdx` using an existing file as a template. Set `published: true` when ready. The page will appear at `/delivery/your-city-state`.

### New industry page
Create `content/industries/your-industry-delivery.mdx`. Set `published: true`. Page appears at `/industries/your-industry-delivery`.

### New comparison page
Create `content/comparisons/unihop-vs-competitor.mdx`. Set `published: true`. Page appears at `/vs/unihop-vs-competitor`.

### New testimonial
Create `content/testimonials/slug.mdx`. Tag it with `cityTag`, `industryTags`, and/or `deliveryStyleTags` to wire it up to relevant pages automatically.

### Edit static page copy
- Home: `content/home.ts`
- About: `content/about.ts`
- Pricing: `content/pricing.ts`
- Footer links: `content/footer.ts`
- Nav config: `content/header.ts`
- CTA presets: `content/site.ts`

---

## Images

Image assets live in `public/images/`, organized by page type:

```
public/images/
├── cities/        ← hero and supporting images for city delivery pages
├── industries/    ← hero and supporting images for industry pages
└── (root)         ← site-wide images (logos, OG images, etc.)
```

**Format:** Use `.webp` for photos and complex graphics; `.svg` for icons and illustrations. Avoid `.png` or `.jpg` in production — they add unnecessary weight.

**Optimization:** This project uses Next.js's built-in image optimization via the `<Image>` component (`next/image`). You do **not** need to manually compress or resize images before committing — Next.js handles resizing, format conversion (WebP/AVIF), and lazy loading automatically at request time using `sharp` (installed as a runtime dependency). Drop source images at their natural resolution; let Next.js handle the rest.

**Usage in code:** Always use `<Image>` from `next/image` rather than a plain `<img>` tag. Set the `sizes` prop to match the layout context so Next.js generates the correct srcset.

---

## Key conventions

- **Delivery styles** (not "delivery types"): Standard, Hybrid, Special Handling, Oversize
- **Drivers** in B2B context (independent contractors, never "our drivers")
- **Hoppers** is fine in B2C context
- **Dispatch team** when emphasizing human monitoring
- All external URLs are centralized in `src/config/siteUrls.ts`
- CTA resolution goes through `resolveCta()` in `content/site.ts`
- Coding standards live in `guides/CODING_STANDARDS.md`

---

## Contact form

The `/contact` page has a placeholder at `#quote-form`. Wire in a GHL, Fillout, or custom embed by editing `src/app/(frontend)/contact/page.tsx` at the `{/* TODO: Replace with GHL / Fillout embed */}` comment.

---

## Redirects

Edit `redirects.ts` at the project root. Standard Next.js redirect objects.

---

## Deployment

Standard Next.js static + SSR deployment. No database required. Environment variables needed:

```
# .env
NEXT_PUBLIC_SERVER_URL=https://unihop.app   # used for canonical URLs and OG tags
```

The sitemap is generated at `/pages-sitemap.xml` via `next-sitemap` using `next-sitemap.config.cjs`.

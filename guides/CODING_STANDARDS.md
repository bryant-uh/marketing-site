# UniHop Marketing Site Coding Standards

This guide is the engineering companion to `AGENTS.md`. Use it for human and AI code changes on the UniHop public marketing site.

## Architecture

- This is a Next.js App Router marketing site with flat-file content. There is no CMS, database, admin panel, Payload config, draft mode, or auth layer.
- Put copy, page data, CTA labels, link lists, and reusable content config in `content/`.
- Put rendering behavior, route logic, schemas, and reusable UI in `src/`.
- Keep external URL constants in `src/config/siteUrls.ts`. Do not hardcode portal, support, docs, or consumer URLs in page components or MDX.
- Route redirects live in `redirects.ts`.

## Content Loading

- MDX content lives in `content/cities/`, `content/industries/`, `content/comparisons/`, and `content/testimonials/`.
- Each MDX folder must have a Zod-validated loader in `src/lib/content/`.
- Import content types such as `CityPage` and `IndustryPage` from the loader that owns the schema.
- Use `published` only to control whether a page is included in static params and the sitemap.
- Use `contentStatus` only if it is actively useful to the review workflow. Prefer a small status set: `draft`, `needs-review`, `approved`.
- For SEO freshness, loaders derive `lastModified` from `dateModified`, then `lastReviewedAt`, then filesystem modified time. Use `lastReviewedAt: YYYY-MM-DD` when a human review date matters.

## CTAs And Links

- Use `resolveCta()` from `content/site.ts` for page-level CTA presets.
- Prefer `ctaType: signup` for self-serve account creation and `ctaType: sales` for quote or planning conversations.
- Avoid frontmatter `ctaLink` overrides unless the page truly needs a custom destination.
- Use `Link` for internal routes and regular anchors for external destinations that open a new tab.

## TypeScript And React

- Keep TypeScript strict and avoid `any` unless there is a narrow, documented reason.
- Server components are the default for marketing pages. Add `'use client'` only for interaction that needs browser state or events.
- Use Next.js `<Image>` for all rendered images.
- Do not render trusted content through `dangerouslySetInnerHTML` unless the field intentionally supports HTML, such as FAQ answer links.
- Prefer small, explicit render helpers over broad abstractions for one-off marketing sections.

## SEO, AEO, And GEO

- Every indexable page should define metadata with a self-canonical URL.
- Every page type should emit appropriate JSON-LD:
  - Site layout: `Organization` and `WebSite`
  - City pages: `LocalBusiness`, `WebPage`, `BreadcrumbList`, `FAQPage`
  - Industry pages: `Service`, `WebPage`, `BreadcrumbList`, `FAQPage`
  - Comparison pages: `Article`, `BreadcrumbList`, `FAQPage`
- Keep FAQ answers direct and ideally 40-60 words.
- Do not publish comparison claims without source URLs and a `Last verified` date.
- Do not set sitemap `lastmod` to the build date for content pages when a content-level modified date is available.

## Brand And Copy Rules

- Follow the shared UniHop resources in `/Users/brandonpearce/Documents/Programming/unihop-ai-resources`.
- Say `delivery styles`, not `delivery types`.
- Say `drivers` or `delivery professionals`, not `our drivers`.
- Do not imply UniHop owns a fleet.
- Do not promise specific delivery times. Describe the factors: distance, delivery style, ASAP vs scheduled.
- Do not embed B2B pricing outside the pricing page. Link to `/pricing`.
- Keep Standard, Hybrid, Special Handling, Oversize, and Routed claims accurate to the delivery style.

## Validation

- After any TypeScript change, run:

```bash
pnpm tsc --noEmit
```

- For broader changes, also run:

```bash
pnpm lint
pnpm build
```

- For frontend changes, verify the page visually in a browser at desktop and mobile widths before merging.

## Migration Hygiene

- Do not add Payload packages, Payload scripts, `getPayload()`, `payload.config.ts`, `payload-types.ts`, `/admin`, or CMS assumptions.
- Do not reference `/media/`; current assets belong under `public/images/`.
- Remove stale migration utilities once their data has been converted and verified.

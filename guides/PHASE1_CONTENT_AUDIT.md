# Phase 1 Content Audit

Last updated: May 2026.

Run this audit before the Phase 1 DNS switch to confirm that all content is ready to go live.

---

## How to Run This Audit

1. Open each MDX file in `content/cities/`, `content/industries/`, and `content/comparisons/`.
2. Check it against the issues list in this document.
3. Mark the item resolved when it's fixed.
4. Do not switch DNS until all items in the "Must Fix Before Launch" section are resolved.

---

## Phase 1 Status Snapshot

### Currently in `content/`

| Collection | Files | Published | Location |
|---|---|---|---|
| City pages | 22 | 22 | `content/cities/*.mdx` |
| Industry pages | 10 | 10 | `content/industries/*.mdx` |
| Comparison pages | 9 | 6 | `content/comparisons/*.mdx` |
| Testimonials | 2 | — | `content/testimonials/*.mdx` |

### Still missing for Phase 1 launch

These pages need to be built before (or shortly after) DNS switch:

- `/managed-delivery`
- `/local-business-delivery`
- `/same-day-business-delivery`
- `/routed-deliveries`
- `/special-handling-delivery`
- `/white-label-delivery`
- `/how-it-works`
- `/business` (B2B hub page)

Industry pages to still evaluate:
- `/industries/floral-delivery` — the current file is named `florist-delivery.mdx`. Resolve the slug before launch (see below).
- `/industries/charcuterie-delivery` — assess whether this belongs in Phase 1 or 2.

Comparison pages not yet published (need review):
- `unihop-vs-gopuff` — set `published: true` once reviewed
- `unihop-vs-taskrabbit` — set `published: true` once reviewed
- `unihop-vs-shipt` — set `published: true` once reviewed

---

## Must Fix Before Launch

### 1. `florist-delivery` vs `floral-delivery` slug

**Current file:** `content/industries/florist-delivery.mdx`
**Migration tracker expects:** `/industries/floral-delivery`

Decide on one slug. Rename the file accordingly (`git mv` to preserve git history). Add a redirect in `redirects.ts` if the old slug was ever publicly linked.

### 2. Hardcoded `/business/...` links

Search all content files for any leftover `/business/` prefixed links:

```bash
grep -r "/business/" content/
```

Replace with root-level equivalents (e.g., `/business/contact` → `/contact`).

### 3. All comparison pages reviewed for competitor claims

Comparison pages make factual claims about competitor pricing and policies. These change often and create legal exposure if inaccurate.

**Before setting a comparison page to `published: true`:**
- Verify all pricing claims are current
- Use hedged language ("typically charges", "as of publishing") rather than absolute claims
- Review brand voice — present UniHop as a different model, not a superior one in all circumstances

---

## Content Issues Found In Existing Files

These are patterns to fix across the content. Not every file has every issue — open each file and check.

### City pages (`content/cities/`)

- **Broken internal links:** Some pages link to `/business/contact` instead of `/contact`. Search and replace across all city pages.
- **Timing/speed promises:** Several pages promise specific timing ("within the hour") or imply guaranteed speed. Soften to reflect how dispatch routing actually works.
- **Contractor language:** Some pages say "our drivers" or "dedicated drivers" for standard delivery style. Use "drivers" or "delivery professionals" without possessives. Dedicated drivers only apply to Special Handling and certain Routed work.
- **Overclaiming local knowledge:** Describing highly specific neighborhood knowledge or cultural details the dispatch team doesn't actually have. Stick to geographic specificity (neighborhoods, corridors, coverage areas).
- **"No surge pricing" language:** This is a claim that needs careful framing. Remove or qualify.

### Industry pages (`content/industries/`)

- **Dedicated driver overclaim:** Several pages imply a dedicated driver handles every order. That's only true for Special Handling and some Routed routes. Standard and Hybrid don't have a dedicated driver end-to-end.
- **Hard pricing or margin claims:** Specific cost-saving percentages belong on `/pricing`, not on industry pages. Reference the pricing page rather than stating numbers.
- **Placeholder testimonials:** Some testimonials are clearly generic and should not be on launch pages. Either use real testimonials from `content/testimonials/` or remove the testimonial section until real ones are ready.

### Comparison pages (`content/comparisons/`)

- **Risky pricing claims:** Avoid stating exact fees, percentages, or commission rates for competitors. These change, and outdated claims create credibility and legal risk.
- **Categorical framing:** Don't present UniHop as better in all respects — frame differences as model differences (e.g., "UniHop charges a flat delivery fee; DoorDash takes a percentage of order value"). Let readers draw conclusions.
- **Review cadence:** Comparison pages need to be reviewed periodically (at least once per quarter) because competitor products change.

### About page (`content/about.ts`)

- Review CTAs — they should use `resolveCta()` and point to root-level URLs.
- Tighten copy to match current brand voice.

---

## URL Convention Reference

Use root-level URLs throughout. No `/business/` prefix anywhere.

**Core service pages (to be built):**
- `/managed-delivery`
- `/local-business-delivery`
- `/same-day-business-delivery`
- `/routed-deliveries`
- `/special-handling-delivery`
- `/white-label-delivery`
- `/delivery-integrations` (Phase 2)

**Slug naming convention:**
- City pages: `/delivery/[city]-[state]` (all lowercase, hyphenated)
- Industry pages: `/industries/[industry]-delivery`
- Comparison pages: `/vs/unihop-vs-[competitor]`

---

## Audit Checklist (Run Before DNS Switch)

### Content completeness

- [ ] All 22 city pages reviewed and approved
- [ ] All industry pages reviewed and approved (slug issue resolved)
- [ ] All comparison pages reviewed — at minimum the 6 currently published
- [ ] No hardcoded `/business/` links in any content file (`grep -r "/business/" content/`)
- [ ] No placeholder testimonials on launch pages

### Brand voice

- [ ] No "our drivers" — use "drivers" or "delivery professionals"
- [ ] No guaranteed timing or speed claims
- [ ] Delivery styles named correctly throughout: Standard, Hybrid, Special Handling, Routed
- [ ] Dedicated driver claims limited to Special Handling and Routed contexts only

### Technical

- [ ] `published: true` set on all intended launch pages
- [ ] `published: false` on all pages not ready (comparison pages in draft, etc.)
- [ ] All MDX frontmatter validates (run `pnpm build` — Zod will catch schema errors)
- [ ] `pnpm tsc --noEmit` passes with no errors
- [ ] Sitemap generates correctly and includes all published pages
- [ ] `NEXT_PUBLIC_SERVER_URL=https://unihop.app` set in Vercel
- [ ] `vercel.json` catch-all rewrite configured and tested on staging

### Redirects

- [ ] All redirects from legacy Shopify URLs added to `redirects.ts`
- [ ] Redirect list reviewed against Migration Tracker spreadsheet
- [ ] All redirects tested on staging before DNS switch

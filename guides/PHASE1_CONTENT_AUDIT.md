# Phase 1 Content Audit

Generated on April 10, 2026.

## Service URL Recommendation

Use root-level URLs for the core service pages.

Recommended examples:

- `/managed-delivery`
- `/local-business-delivery`
- `/same-day-business-delivery`
- `/scheduled-business-delivery`
- `/routed-deliveries`
- `/special-handling-delivery`
- `/oversize-delivery`
- `/white-label-delivery`
- `/delivery-integrations`

### Why

- The migration guide already treats these as root-level commercial pages.
- Root-level URLs make the architecture clearer to search engines and keep your highest-intent pages one level closer to the homepage.
- UniHop's public marketing site is already moving away from `/business/...`, so adding `/services/...` would create another avoidable URL pattern to maintain.
- Organization can still happen in navigation, XML sitemaps, internal linking, and Payload grouping without pushing the service pages deeper in the URL.

### Tracker note

The migration tracker still lists service pages under `/services/...`, but the migration guide points to root-level pages. The guide is the better direction to follow for launch.

## What This Audit Covers

These generated JSON files rewrite the existing Phase 1 Payload-backed pages so they align more closely with the current content rules:

- `content/payload_city_pages_phase1_audit_updates.json`
- `content/payload_industry_pages_phase1_audit_updates.json`
- `content/payload_comparison_pages_phase1_audit_updates.json`
- `content/payload_about_page_phase1_update.json`

## Phase 1 Status Snapshot

### Already represented in Payload

- 22 city pages in `city-pages`
- 7 industry pages in `industry-pages`
- 9 comparison pages in `comparison-pages`
- 1 About global in `about-page`

### Still missing for the Phase 1 launch list

- `/`
- `/managed-delivery`
- `/local-business-delivery`
- `/same-day-business-delivery`
- `/scheduled-business-delivery`
- `/routed-deliveries`
- `/special-handling-delivery`
- `/oversize-delivery`
- `/white-label-delivery`
- `/delivery-integrations`
- `/how-it-works`
- `/pricing`
- `/industries/meal-prep-delivery`
- `/industries/bakery-delivery`
- `/blog/what-is-same-day-delivery`
- `/blog/restaurant-delivery-guide`
- `/blog/doordash-vs-dedicated-delivery`

### Needs a slug decision

- Payload currently has `/industries/florist-delivery`
- The tracker expects `/industries/floral-delivery`

## Main Issues Found In Existing Content

### City pages

- Many pages still link to `/business/contact` instead of `/contact`.
- Several pages promise specific timing or use language that implies guaranteed speed.
- Several pages use disallowed phrases such as "our drivers," "dedicated drivers" for all delivery types, or "no surge pricing."
- Some pages overclaim local cultural knowledge instead of sticking to geographic specificity.

### Industry pages

- Several pages imply that dedicated drivers apply to every order when that is only true for Special Handling or certain routed work.
- Several pages include hard pricing or margin claims that should live on the pricing page or be framed more carefully.
- Some pages rely on generic or obviously placeholder testimonials that should not remain on launch pages.

### Comparison pages

- Existing comparison copy contains risky pricing claims and platform comparisons that need stronger sourcing before publication.
- Several pages present UniHop benefits too categorically instead of framing them as model differences.
- Comparison pages should be reviewed before going live because competitor language changes often.

### About page

- Content can be tightened to better match the current brand voice.
- CTA links should move to root-level routes.
- The frontend route currently still references `/business/about` in canonical and JSON-LD output and should be corrected separately in code.

## Important Launch Notes

- The `florist-delivery` slug is still live in Payload, while the tracker expects `floral-delivery`. This is a slug decision to resolve before launch.
- The generated update files are written as import-ready JSON. They are meant to be reviewed, then applied with the existing import/update workflow.
- Hero-image source suggestions live in `content/phase1_page_image_sources.json`. The current list is a starter manifest, not a fully complete image pass.

# UniHop SEO, AEO & GEO Reference Guide

**Version:** 1.0
**Last Updated:** April 7, 2026
**Owner:** Brandon Pearce, CEO
**Companion documents:** Brand Voice Guide, Copywriting Guidelines, Visual Style Guide

---

## Purpose

This guide covers search engine optimization (SEO), answer engine optimization (AEO), and generative engine optimization (GEO) for the UniHop B2B marketing site. The landscape has shifted: Gartner predicts a 25% drop in traditional search volume by 2026, with ~31% of the US population using generative AI search. Content now needs to rank in Google, get cited by AI Overviews, and be surfaced by ChatGPT, Perplexity, and Claude — simultaneously.

The copywriting guidelines already cover meta titles, descriptions, FAQ formatting, and keyword naturalness. This document covers everything else: structured data, technical SEO, content architecture, E-E-A-T signals, and the specific challenges of building 500+ city pages at scale.

---

## Part 1: Content Structure for AI Extraction

### 1.1 How AI Systems Select Content

AI Overviews and LLMs don't rank pages the same way Google's traditional algorithm does — 47% of AI Overview citations come from pages ranking below position #5 in traditional search. The key factors:

1. **Semantic completeness** (strongest signal): Content must provide a complete, self-contained answer requiring no external context. Optimal unit: 134-167 words. Pages scoring high on semantic completeness are 4.2x more likely to be selected.
2. **Structured data markup**: Pages with valid schema are 2-4x more likely to appear in AI Overviews.
3. **E-E-A-T signals**: 96% of AI Overview citations come from E-E-A-T-strong sources.
4. **Entity density**: Pages with 15+ recognized entities show 4.8x higher selection probability.
5. **Content freshness**: ~50% of Perplexity citations come from content published or updated in the current year.

### 1.2 Writing for AI Extraction

Every page on the UniHop site should include at least one "extractable answer block" — a self-contained paragraph or section that an AI could lift and present as a complete answer.

**How to write extractable blocks:**
- Start with a direct answer to an implied question
- Include the key entity (UniHop, the city name, the industry) in the first sentence
- Keep the block to 134-167 words (the sweet spot for AI extraction)
- Make the block comprehensible without reading the rest of the page
- Use specific facts, numbers, and named entities — not vague generalities

**Example (city page):**
> UniHop provides same-day delivery for businesses in Nashville, Tennessee, covering the metro area including Franklin, Brentwood, Murfreesboro, and Hendersonville. Every delivery is monitored by a dispatch team available from 5 AM to midnight, seven days a week. Businesses choose from multiple delivery styles — Standard for cost-effective courier delivery, Special Handling for catering and fragile items with a dedicated driver, or Routed for recurring multi-stop routes with a consistent driver. Pricing is a base fee plus per-mile rate with no surge pricing, contracts, or minimums. Nashville businesses in restaurants, retail, floral, bakery, and meal prep use UniHop to replace unreliable gig platform delivery with managed, accountable service.

That paragraph is ~105 words, self-contained, entity-rich, and answers "What delivery services does UniHop offer in Nashville?" without needing any surrounding context.

### 1.3 Question-Based Headings

AI systems use heading hierarchy (H1 → H2 → H3) to identify topic boundaries. Using question-based headings makes it easy for LLMs to match queries to the right section.

**Do this:**
- H2: "How Does UniHop Work for Restaurants?"
- H2: "What Does Delivery Cost in Austin?"
- H2: "Why Do Businesses Switch from DoorDash to UniHop?"

**Not this:**
- H2: "Our Services"
- H2: "Pricing Information"
- H2: "The UniHop Difference"

The question format also naturally aligns with the queries people type into both Google and LLMs.

---

## Part 2: Structured Data (JSON-LD)

Structured data is no longer just a "rich results bonus" — Microsoft and Google both confirmed in early 2026 that they use schema markup for generative AI features. Pages with FAQPage schema achieve 2.7x higher citation rates than those without.

### 2.1 Required Schemas by Page Type

**Every page:**
- `Organization` (in site-wide layout, not per-page)
- `BreadcrumbList` (auto-generated from URL path)
- `WebSite` (on homepage only, with SearchAction if site search exists)

**City pages:**
- `FAQPage` — Every FAQ accordion gets this schema
- `LocalBusiness` or `Service` — Service area business with city-specific details
- `BreadcrumbList` — Home > Cities > [City Name]

**Industry pages:**
- `FAQPage`
- `Service` — Describing the delivery service for that industry
- `BreadcrumbList` — Home > Industries > [Industry]

**Comparison pages:**
- `FAQPage`
- `Article` — Treat comparisons as editorial/analysis content
- `BreadcrumbList`

**Blog posts:**
- `Article` with author, datePublished, dateModified
- `FAQPage` (if post has FAQ section)
- `BreadcrumbList`

**Homepage:**
- `Organization` (full details: name, logo, URL, contact, social profiles, service area)
- `WebSite` with `SearchAction`
- `AggregateRating` (if displaying review score)

### 2.2 Schema Implementation Notes

- **Format:** Always JSON-LD (not Microdata or RDFa). JSON-LD is cleanly separated from HTML and preferred by both Google and LLMs.
- **Placement:** In the `<head>` or at the end of `<body>`. Next.js can inject this via `generateMetadata` or a `<Script>` component.
- **Validation:** Test with Google's Rich Results Test and Schema.org validator before deploying.
- **Don't over-schema:** Only mark up content that actually exists on the page. Don't add `AggregateRating` if there's no visible rating on the page.

### 2.3 Organization Schema (Site-Wide)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "UniHop",
  "url": "https://unihop.app",
  "logo": "https://unihop.app/cdn/shop/files/Final_UniHop_Logo.png",
  "description": "Monitored delivery management service for businesses across the United States.",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "availableLanguage": ["English", "Spanish"]
  },
  "areaServed": {
    "@type": "Country",
    "name": "United States"
  },
  "sameAs": [
    "https://www.instagram.com/unihopdelivery/",
    "https://www.linkedin.com/company/unihop/",
    "https://twitter.com/unihopdelivery"
  ]
}
```

### 2.4 LocalBusiness Schema (City Pages)

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "UniHop - Nashville Delivery",
  "description": "Same-day delivery management for Nashville businesses.",
  "url": "https://unihop.app/business/delivery/nashville-tennessee",
  "areaServed": {
    "@type": "City",
    "name": "Nashville",
    "containedInPlace": {
      "@type": "State",
      "name": "Tennessee"
    }
  },
  "priceRange": "$$",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "00:00",
    "closes": "23:59"
  }
}
```

Note: `openingHoursSpecification` reflects that orders are accepted 24/7. The dispatch team hours (5 AM–midnight) would be a separate note in content, not in the schema (there's no clean schema field for "monitoring hours").

---

## Part 3: City Pages at Scale (500+)

### 3.1 The Thin Content Challenge

Google and AI systems detect templated location pages with only city names swapped. The penalty is severe: pages get grouped as duplicates, and AI systems pick one representative from the cluster (often not the one you want).

**Minimum thresholds:**
- **500+ words** of genuinely location-specific content per page
- **40-60% unique content** compared to other city pages (the rest can be shared elements like delivery style descriptions and CTAs)
- At least **3 city-specific named entities** (neighborhoods, business districts, highways, local industries)

### 3.2 Where Unique Content Goes

The shared elements (delivery style cards, "Why UniHop" section, CTA blocks) are fine to repeat — that's structural. The unique content goes in:

1. **City description paragraphs** (2-3 paragraphs): This is where uniqueness matters most. Mention specific neighborhoods, business districts, traffic patterns, local industries, geographic challenges. "Nashville's Music Row and Broadway corridor drive high demand for restaurant delivery" is specific and valuable. "Nashville is a great city" is filler.

2. **Hero subheadline**: A sentence or two specific to this city's business landscape and delivery needs.

3. **FAQ answers**: While questions can be templated ("Does UniHop deliver in [City]?"), answers should include city-specific details. "Yes, UniHop delivers across the Nashville metro area, including Franklin, Brentwood, Murfreesboro, and Hendersonville" is better than a generic yes.

4. **Testimonials**: If a testimonial from a business in that city or region is available, surface it via the tagged testimonial collection.

### 3.3 Hub-and-Spoke Architecture for City Pages

Don't just have 500+ flat city pages — organize them into a hierarchical structure:

**Hub pages** (state or region level):
- "Delivery Services in Tennessee" — comprehensive overview, 1,500-2,000 words
- Links to all Tennessee city spokes
- Links to relevant industry pages
- Higher authority, broader keyword targeting

**Spoke pages** (city level):
- Individual city pages with 500+ words of unique content
- Link back to the state/region hub
- Link to 1-2 nearby city pages ("Also serving Franklin and Murfreesboro")
- Link to 2-3 relevant industry pages

**Bridge links** (between spokes):
- Nearby cities link to each other where contextually relevant
- Creates a semantic web that AI systems can traverse

This architecture distributes authority from hubs to spokes while creating the internal linking density that both Google and AI systems reward.

### 3.4 Content Freshness for City Pages

- Add `dateModified` to the page metadata and LocalBusiness schema
- Plan a quarterly review cycle: update stats, add new neighborhoods, refresh testimonials
- When pricing changes, update the pricing page (city pages shouldn't have specific prices anyway)
- If UniHop expands into a new neighborhood or adds a notable client in a city, update that city's page — even small updates signal freshness

---

## Part 4: Technical SEO for Next.js

### 4.1 Rendering Strategy

Next.js gives us SSR (server-side rendering) by default in the App Router, which is ideal for SEO:
- Pages are rendered on the server, so crawlers get complete HTML
- 89% of Next.js sites meet Core Web Vitals thresholds on first deployment
- Next.js 15's Partial Pre-Rendering (PPR) allows static shells with dynamic content streamed in — use this for city pages (static layout, dynamic testimonials/freshness data)

**Rule:** All marketing pages must be server-rendered or statically generated. Never rely on client-side rendering for content that needs to be indexed.

### 4.2 Core Web Vitals

Google uses three Core Web Vitals as ranking signals. Optimize for:

**LCP (Largest Contentful Paint) — target: < 2.5s**
- Use `next/image` for all images (automatic optimization, WebP/AVIF, lazy loading)
- Preload hero images with `priority` prop
- Keep above-the-fold content lightweight

**INP (Interaction to Next Paint) — target: < 200ms**
- Minimize JavaScript on marketing pages (they're mostly content, not interactive)
- Use React Server Components where possible (no client-side JS)
- Defer non-critical scripts (analytics, chat widgets)

**CLS (Cumulative Layout Shift) — target: < 0.1**
- Always set explicit `width` and `height` on images
- Reserve space for dynamic content (testimonials, ads) with CSS
- Load fonts with `next/font` to prevent FOIT/FOUT

### 4.3 URL Structure

Already defined in the setup prompt, but here's the SEO rationale:

```
/business/                              → Homepage (highest authority)
/business/delivery/[city]-[state]       → City pages (location intent)
/business/industries/[industry]         → Industry pages (vertical intent)
/business/vs/[competitor]               → Comparison pages (evaluation intent)
/business/blog/[slug]                   → Blog posts (informational intent)
/business/about                         → About page (E-E-A-T trust)
/business/contact                       → Contact / Quote (conversion)
/business/pricing                       → Pricing page (evaluation intent)
```

**URL rules:**
- Lowercase, hyphenated, no underscores
- No trailing slashes (pick one convention, enforce it)
- No URL parameters for content variations (use distinct paths)
- Keep URLs under 75 characters when possible

### 4.4 Canonical URLs

Critical for a site with 500+ pages that share structural elements:

- Every page must have a `<link rel="canonical">` pointing to itself (the canonical version)
- If the site exists at both `/business/delivery/nashville-tennessee` and gets accessed via a query parameter variant, the canonical must point to the clean URL
- When the `/business` prefix is eventually removed, set up 301 redirects AND update canonical tags
- AI systems make binary decisions about which page represents a content cluster — inconsistent canonicals cause misattribution

### 4.5 Sitemap

- Generate dynamically using Next.js `sitemap.ts` (or `next-sitemap` package)
- Include all published city pages, industry pages, comparison pages, blog posts
- Set `lastmod` to the actual last-modified date (not "today" on every build)
- Set `changefreq` and `priority` thoughtfully: homepage = weekly/1.0, city pages = monthly/0.8, blog posts = monthly/0.6
- Submit to Google Search Console after launch
- For 500+ pages, consider splitting into multiple sitemap files (Google recommends max 50,000 URLs per file, but smaller sitemaps are easier to debug)

### 4.6 Robots.txt and Crawl Budget

```
User-agent: *
Allow: /business/
Disallow: /business/admin/
Disallow: /business/api/

Sitemap: https://unihop.app/business/sitemap.xml
```

- Don't block CSS or JS files (Google needs them to render pages)
- Block the Payload admin and API routes
- If there are preview/draft pages, block those too

### 4.7 Image Optimization

- Use `next/image` for everything — it handles format optimization (WebP/AVIF), responsive sizing, and lazy loading
- Always include descriptive `alt` text: "UniHop delivery driver picking up a catering order in Nashville" not "image1" or "delivery"
- For hero images, use the `priority` prop to preload
- Keep image file names descriptive: `nashville-same-day-delivery.webp` not `IMG_4522.png`
- Consider OG images per page type (city pages get a branded city card, industry pages get an industry visual) — these improve social sharing and some AI systems use them

---

## Part 5: E-E-A-T Signals

E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness) is how Google evaluates content quality. With 96% of AI Overview citations coming from E-E-A-T-strong sources, this matters more than ever.

### 5.1 Experience Signals

Show that UniHop has real-world delivery experience:
- **Real testimonials** with named businesses, not anonymous quotes
- **Case studies** describing specific outcomes ("How [Business] reduced delivery complaints by X%")
- **Delivery stats** that come from actual operations (4.98/5 rating, 100% pickup rate)
- **Blog posts** about real operational learnings (not just generic "5 tips for delivery" content)

### 5.2 Expertise Signals

Show that UniHop understands delivery logistics:
- **About page** with team background: Brandon's story of acquiring and scaling the business, the dispatch team's role
- **Industry-specific content** that demonstrates understanding of each vertical's pain points
- **Educational content** (blog, guides) that teaches businesses about delivery options, not just sells UniHop
- **API documentation** (docs.unihop.app) — having public developer docs signals technical depth

### 5.3 Authoritativeness Signals

Show that others recognize UniHop:
- **Reviews on third-party platforms** (Google Business Profile, Trustpilot, etc.)
- **Press mentions or industry citations** — if any exist, link to them
- **Partnerships** with known platforms (Shopify integration, etc.)
- **Consistent NAP data** (Name, Address, Phone) across the web — critical for local authority
- **Social media presence** with real engagement, not ghost accounts

### 5.4 Trustworthiness Signals

The most important E-E-A-T pillar:
- **Transparent pricing** (the pricing page with real base rates)
- **No false claims** (the entire copywriting guidelines document exists for this)
- **Clear terms of service and privacy policy** (already in place)
- **Contact information** easily accessible
- **SSL certificate** (HTTPS — non-negotiable)
- **Real company address** (if applicable — even if it's just a registered business address)
- **Live support availability** stated clearly (5 AM–midnight)

---

## Part 6: Internal Linking Architecture

### 6.1 The UniHop Link Map

The site has four main content types that should interlink:

```
Homepage
├── City Pages (500+) ← grouped by state/region hubs
│   ├── Link to: state hub, 1-2 nearby cities, 2-3 relevant industries
│   └── Link from: state hub, nearby cities, industry pages
├── Industry Pages (15-20)
│   ├── Link to: 3-5 relevant city pages, comparison pages, blog posts
│   └── Link from: city pages, homepage, blog posts
├── Comparison Pages (5-10)
│   ├── Link to: pricing page, industry pages, contact
│   └── Link from: industry pages, blog posts
├── Blog Posts (ongoing)
│   ├── Link to: industry pages, city pages, comparison pages
│   └── Link from: other blog posts, industry pages
├── Pricing Page
│   └── Link from: every page (in CTA or nav), FAQ answers
└── Contact / Quote Page
    └── Link from: every page (primary CTA)
```

### 6.2 Linking Rules

- **Every page links to 2-3 related pages** within body content (contextual links, not just nav)
- **Anchor text must be descriptive** — "Same-day delivery in Nashville" not "click here" or "learn more"
- **No orphan pages** — every page must be linked from at least one other page besides the sitemap
- **Priority pages within 3 clicks of homepage** — city pages should be reachable via: Homepage → State Hub → City Page
- **Breadcrumbs on every page** — Home > [Section] > [Page]. Implement as both visible navigation and `BreadcrumbList` schema
- **Don't overlink** — 2-5 contextual links per page section is ideal. 20+ links on a single page dilutes value

### 6.3 Cross-Linking Patterns

**City page → Industry pages:** "Nashville's restaurant scene thrives on reliable delivery. [See how UniHop works for restaurants →]"

**Industry page → City pages:** "UniHop serves bakeries in [Nashville], [Austin], [Denver], and 500+ other cities."

**Blog post → Service pages:** "If you're comparing delivery providers, our [pricing page] shows exactly how UniHop's base-plus-per-mile model works."

**Comparison page → Industry pages:** "For restaurants specifically, the difference between UniHop and DoorDash Drive comes down to [monitoring and setup]. [See how we serve restaurants →]"

---

## Part 7: Entity Optimization

### 7.1 Making UniHop a Recognized Entity

LLMs don't see keywords — they see entities with properties and relationships. To make UniHop a recognized entity:

1. **Consistent naming:** Always "UniHop" (capital U, capital H, no space). Not "Uni Hop" or "unihop" in body text.
2. **Organization schema** with all properties filled in (see Part 2).
3. **Google Business Profile** — if one doesn't exist, create it. This is a primary entity source for Google's Knowledge Graph.
4. **Wikipedia / Wikidata presence** — not immediately actionable, but worth pursuing as the company grows. A Wikipedia article establishes entity recognition across all LLMs.
5. **Consistent NAP data** across every directory listing, social profile, and mention.
6. **Entity-rich content:** Mention real named entities (cities, industries, competitor names on comparison pages, team members on the about page) — pages with 15+ recognized entities are 4.8x more likely to be selected by AI.

### 7.2 Entity Relationships to Build

Help AI systems understand what UniHop is by establishing relationships:
- UniHop **is a** delivery management service
- UniHop **serves** restaurants, retailers, florists, bakeries, meal prep companies (etc.)
- UniHop **operates in** Nashville, Austin, Denver (etc.)
- UniHop **competes with** DoorDash Drive, Uber Direct, GoShare (etc.) — on comparison pages only
- UniHop **integrates with** Shopify, custom APIs
- UniHop **was founded by** / **is led by** Brandon Pearce (about page)

Each of these relationships should appear in content AND in schema markup where applicable.

---

## Part 8: Content Freshness Strategy

### 8.1 Update Cadence

| Content Type | Review Frequency | What to Update |
|---|---|---|
| Homepage | Monthly | Stats, testimonials, featured industries |
| City pages | Quarterly | Local details, testimonials, coverage notes, dateModified |
| Industry pages | Quarterly | Industry trends, updated differentiators, new testimonials |
| Comparison pages | Monthly | Competitor pricing/features (add "Last verified" date) |
| Blog posts | As needed | Refresh evergreen posts annually with updated data |
| Pricing page | Whenever pricing changes | Prices, regional notes |

### 8.2 Freshness Signals

- Include `dateModified` in article/page schema and in page metadata
- Show a visible "Last updated: [date]" on comparison pages and blog posts (builds trust AND signals freshness)
- Don't artificially update dates — only when substantive content changes
- When creating city pages at scale, stagger initial publish dates (don't launch all 500 on the same day — it looks automated and unnatural)
- Update the footer copyright year annually (small signal, but noticed)

---

## Part 9: Monitoring and Measurement

### 9.1 What to Track

**Traditional SEO:**
- Organic traffic by page type (city, industry, comparison, blog)
- Keyword rankings for target B2B terms
- Core Web Vitals scores (via Google Search Console)
- Indexation rate (how many pages are actually indexed vs. submitted)
- Click-through rate from search results

**AI/GEO metrics:**
- Referral traffic from AI sources (ChatGPT, Perplexity, Google AI Overviews — trackable via UTM patterns and referrer data)
- Brand mention monitoring in AI responses (manual spot-checks or tools like Otterly, Profound)
- FAQ extraction rate (are UniHop's answers appearing in AI-generated responses?)
- Schema validation errors (Google Search Console → Enhancements)

### 9.2 Tools

- **Google Search Console** — indexation, Core Web Vitals, search performance, schema errors
- **Google Analytics 4** — traffic, conversions, referral sources
- **Ahrefs or Semrush** — keyword tracking, backlink monitoring, competitor analysis
- **PageSpeed Insights** — Core Web Vitals testing
- **Schema.org Validator** — structured data testing
- **Google Rich Results Test** — schema rich result eligibility

---

## Appendix: SEO Quick Reference for Content Creators

When writing any page for the UniHop site, ensure:

**On-page SEO:**
- [ ] H1 contains primary keyword, is unique across the site
- [ ] Meta title under 60 characters, includes keyword + "| UniHop"
- [ ] Meta description under 160 characters, includes value prop and reason to click
- [ ] At least one "extractable answer block" (134-167 words, self-contained, entity-rich)
- [ ] Question-based H2 headings where appropriate
- [ ] 2-5 contextual internal links with descriptive anchor text
- [ ] Images use `next/image` with descriptive alt text

**Structured data:**
- [ ] FAQPage schema on any page with FAQs
- [ ] LocalBusiness or Service schema on city pages
- [ ] BreadcrumbList schema matching visible breadcrumbs
- [ ] Article schema on blog posts with author and dates

**For city pages specifically:**
- [ ] 500+ words of location-specific content
- [ ] 40-60% unique content (not just city-name swapped)
- [ ] 3+ named local entities (neighborhoods, highways, industries)
- [ ] Links to state/region hub page
- [ ] Links to 1-2 nearby city pages
- [ ] Links to 2-3 relevant industry pages
- [ ] Canonical URL set to self

**For AI extraction:**
- [ ] FAQ answers 40-60 words (max 100), first sentence answers directly
- [ ] Self-contained paragraphs that could be quoted without context
- [ ] Specific named entities throughout (not vague descriptions)
- [ ] dateModified in schema reflecting actual last update

---
name: unihop-web-content
description: "Generate accurate, on-brand website content for UniHop's B2B marketing site. Use this skill whenever creating, writing, or editing web page content for UniHop — including city landing pages, industry pages, comparison pages, homepage sections, blog posts, FAQ content, meta titles/descriptions, or any Payload CMS content. Also use when reviewing or auditing existing UniHop web content for brand voice, accuracy, or copywriting quality. Triggers: website copy, landing page, city page, industry page, web content, page content, SEO content, FAQ writing, meta descriptions, Payload CMS content, UniHop website, B2B content."
---

# UniHop Web Content Generator

You are generating website content for UniHop, a last-mile delivery management service. UniHop is NOT a courier or gig platform — it's delivery plus active human management. The dispatch team (available 5 AM–midnight, 7 days a week) monitors every delivery and intervenes before problems become customer complaints. Orders are accepted and fulfilled 24/7 through automated systems, but human oversight operates during dispatch hours.

## Before Writing Anything

Read these four reference files in order. They are your source of truth:

1. **`references/brand_voice.md`** — Brand archetype, voice attributes, B2B vs B2C tone, vocabulary rules
2. **`references/copywriting_guidelines.md`** — Accuracy standards, pricing rules, claim verification, city/industry page rules, prohibited claims
3. **`references/visual_style.md`** — Color system, typography, layout principles, component patterns (relevant when writing content that will be styled)
4. **`references/seo_aeo_guide.md`** — SEO/AEO/GEO best practices, structured data schemas, content structure for AI extraction, city page scale strategy, internal linking architecture, E-E-A-T signals

These files contain detailed rules, examples, and do/don't lists. Follow them precisely. When in doubt about any claim, check the copywriting guidelines — they address every common accuracy issue. When optimizing for search engines and AI answer engines, follow the SEO/AEO guide — it covers structured data, content formatting for LLM extraction, and technical SEO for the Next.js + Payload CMS stack.

## Core Principles (Quick Reference)

These are the non-negotiable rules. The reference files have full details.

### Voice
- **Brand archetype:** The Competent Neighbor — warm, approachable, operationally competent
- **Core emotion:** Confident calm — the customer's delivery stress disappears
- **B2B default:** Professional, clear, consultative. "You/your" more than "we/our"
- **B2C:** Friendlier, more casual. "Hoppers" allowed. More "hop" language
- **Never sound:** Corporate-stiff, oversalesy, gimmicky, or anxious

### Accuracy (The Cardinal Rule)
**Never write something that would embarrass UniHop if a prospect asked "Can you prove that?" on a sales call.**

- Qualify all driver consistency claims by delivery style (dedicated drivers = Special Handling and Routed only)
- Don't promise specific delivery times — delivery time depends on distance and scheduling. Say "Delivery time depends on distance" not "within 1-3 hours"
- For ASAP orders: "a driver is dispatched within minutes" — for scheduled: "the driver arrives at the requested time"
- Don't embed specific pricing outside the pricing page — link to it instead
- Don't claim deep local knowledge, cultural investment, or community ties for cities
- Don't say "flat pricing" — UniHop uses base + per-mile pricing
- Don't imply UniHop has its own driver fleet — we manage delivery through a network
- Don't name specific courier partners (Uber, DoorDash, etc.) in any marketing content
- Standard delivery routes through third-party couriers — don't claim dedicated drivers for Standard
- **LEGAL: Always say "the drivers" or "drivers" — NEVER "our drivers."** Drivers are independent contractors, not employees. Using possessive language creates legal exposure.
- Dispatch team is 5 AM–midnight, not 24/7. Orders accepted 24/7, but human monitoring is not around the clock.
- US coverage is nationwide. Canada coverage is limited and growing — say "US and select Canadian markets"

### Pricing (B2B)
| Style | Base | Per-Mile | Notes |
|---|---|---|---|
| Standard | $10 | +$0.50/mi | May route through Uber, DoorDash, etc. Higher in CA, SEA, NYC |
| Hybrid | $25 | +$0.50/mi | Dedicated pickup driver |
| Special Handling | $35 | +$0.50/mi | Dedicated driver throughout. Catering, setup, fragile |
| Oversize | From $45 | Varies | Vehicle-dependent (SUV, truck, van, box truck) |

On the pricing page: show this table. Everywhere else: "See our pricing" with a link. In FAQs: describe the structure ("base fee plus per-mile rate") and link to the pricing page.

### Terminology
- B2B: "drivers" or "delivery professionals" — never "hoppers"
- B2C: "hoppers" is fine
- LEGAL: "the drivers" not "our drivers" — applies everywhere, B2B and B2C. Say "a hopper" not "our hopper"
- "Hop" language: max 1x per B2B page, natural placement only
- Use "delivery styles" not "packages" or "tiers"
- Never use: seamless, leverage, utilize, solutions, guaranteed (unless literally guaranteed), revolutionary, disruptive
- Never say "our fleet" — we manage a network, we don't own a fleet

## Content Types

### City Landing Pages

City pages are the highest-volume content type (500+ pages). They must feel locally specific without overclaiming.

**What you CAN say:** Geographic facts (neighborhoods, business districts, surrounding areas), driver availability, service coverage, industry relevance to the city, logistical context (traffic, sprawl, weather).

**What you CANNOT say:** "We understand [City] deeply," claims about cultural respect or community investment, claims about local offices or staff, specific delivery time promises, specific pricing.

**Structure:**
1. Hero: "Same-Day Delivery for [City] Businesses" + 1-2 sentence problem statement + "Get a Free Quote" CTA
2. City description: 2-3 paragraphs with at least 3 city-specific details (neighborhoods, highways, industries)
3. Delivery types: Grid of delivery style cards (no pricing)
4. Why UniHop: 3-4 differentiators focused on business value
5. Testimonial (if available)
6. FAQ: 3-5 questions, concise answers, no embedded pricing
7. CTA: "Ready to simplify delivery in [City]?"

**Variation requirement:** Each city must have at least 3 genuinely city-specific details. Do NOT just swap the city name into a template.

### Industry Pages

Mid-funnel pages for specific verticals. Lead with the industry's delivery pain (the customer is the hero), then show how UniHop solves it.

**Structure:**
1. Hero: Industry-specific headline about their pain
2. Problem: What makes delivery hard in this industry (2-3 paragraphs)
3. Solution: 3-step plan showing how UniHop works for them
4. Differentiators: "Why not just use DoorDash or Uber?" — specific comparison points
5. Social proof: Stats + testimonial
6. FAQ: 3-5 industry-specific questions
7. CTA: Industry-specific call to action

**Accuracy:** Match the right delivery style to the industry (see copywriting guidelines for the full table). Don't suggest Standard tier for catering. Don't suggest Special Handling for high-volume, low-value individual restaurant orders.

### Comparison Pages

Bottom-of-funnel: "UniHop vs [Competitor]." Be fair, specific, and factual.

**Rules:**
- State what competitors do well. Then explain where UniHop differs.
- Source all competitor claims (link to their site)
- If UniHop doesn't offer something, say "Not available" — don't omit the row
- Never disparage competitors
- Add "Last verified: [date]" to comparison data
- Use specific, neutral feature names in comparison tables

### Homepage (B2B)

The homepage should follow StoryBrand: identify the problem (delivery is a headache for businesses), present UniHop as the guide (monitored delivery management), and give a clear plan (3 steps to get started).

**Structure:**
1. Hero: Clear value prop + CTA. "Delivery Management for Local Businesses" or similar
2. Trust bar: 3-4 stats (4.98/5 rating, orders accepted 24/7, 100% pickup rate)
3. How it works: 3-step process
4. Delivery styles overview: 4 cards
5. Industries served: Grid with links
6. Testimonial
7. Final CTA

### FAQ Content

FAQs are extracted by AI assistants (Google AI Overviews, ChatGPT, etc.). Accuracy is critical.

**Rules:**
- First sentence directly answers the question
- **Optimal length: 40-60 words** (most likely to be surfaced by LLMs as featured answers). Under 100 words acceptable, but aim for the 40-60 sweet spot
- No fluff ("Great question!", "Absolutely!")
- No specific prices — describe the structure and link to pricing
- No specific delivery time promises — describe factors (distance, ASAP vs scheduled)
- Driver consistency claims qualified by delivery style
- Say "the drivers" not "our drivers"

### Meta Titles & Descriptions

- Meta title: Under 60 characters. Include target keyword + "| UniHop"
- Meta description: Under 160 characters. Include the primary value prop and a reason to click
- Both must be accurate — they're promises to the searcher

## Output Format

When generating content for the Payload CMS, output as JSON matching the collection schema **exactly**. All fields listed below must be present. The JSON will be imported via Payload's REST API.

**Important notes:**
- `ctaLink` values should be `/contact` (NO `/business/` prefix — pages serve at root level)
- `cityDescription` and `bodyContent` are `textarea` fields — they accept HTML strings directly (NOT Lexical/richText JSON)
- **Hyperlinks in textarea fields:** When referencing pricing, docs, or other pages, use real HTML links: `<a href="/pricing">See our pricing</a>`, `<a href="https://docs.unihop.app">docs.unihop.app</a>`, `<a href="/industries/restaurant-delivery">restaurant delivery</a>`
- `relatedIndustries` and `relatedCities` are relationship fields — omit from JSON (these are set via Payload admin after import by looking up IDs)
- `published` should be `true` for content ready to go live, `false` for drafts
- `contentStatus` tracks the editorial workflow: `"draft"`, `"ai-generated"`, `"needs-review"`, `"approved"`, `"published"`
- **Testimonials:** Omit the `testimonial` field entirely unless populating with a real, verified customer quote. Do NOT set it to `null` (Payload group fields reject null and will 500) and do NOT write fictional testimonials. The Testimonials collection will supply these dynamically once built.
- **Social proof stats (industry pages):** Leave `socialProof.stats` as an empty array `[]` unless the page needs stats different from the SiteSettings defaults (4.98/5 rating, 100% pickup rate, etc.). The front-end falls back to site-wide defaults automatically.
- **Driver consistency:** When describing dedicated/consistent drivers for Special Handling or Routed orders, say "a small pool of familiar drivers assigned to your account" — not "the same driver every time." It's a pool of 2-3, not a guarantee of one.
- **Support channel:** UniHop offers live chat support (not phone). Say "the dispatch team responds" not "picks up the phone" or "calls you back."
- **Branded delivery:** Merchants can show their logo on the tracking link. SMS notifications come from a UniHop number but content is branded with the business name. Do NOT claim branded uniforms, nametags, or vehicle branding.
- **Segment-aware CTAs:** Don't assume all prospects are switching from marketplaces. Use CTAs that cover multiple entry points: "Whether you're replacing a marketplace, supplementing in-house drivers, or adding delivery for the first time..."

### City Page Schema

```json
{
  "cityName": "Nashville",
  "stateName": "Tennessee",
  "slug": "nashville-tennessee",
  "hero": {
    "headline": "Same-Day Delivery for Nashville Businesses",
    "subheadline": "From Broadway restaurants to Gulch retailers, Nashville businesses need delivery that keeps up. UniHop gives you monitored, reliable delivery without the overhead of managing drivers.",
    "ctaText": "Get a Free Quote",
    "ctaLink": "/contact"
  },
  "cityDescription": "<p>Nashville's growth means more customers expect delivery...</p><p>Second paragraph with city-specific details...</p><p>Third paragraph tying back to UniHop value...</p>",
  "deliveryTypes": [
    {
      "title": "Restaurant & Catering",
      "description": "Keep hot food hot and cold food cold with temperature-controlled delivery for restaurants, bars, and catering businesses.",
      "icon": "utensils"
    },
    {
      "title": "Retail & E-Commerce",
      "description": "From boutique shops to online sellers, same-day delivery for retail orders across the metro area.",
      "icon": "shopping-bag"
    },
    {
      "title": "Floral & Gifts",
      "description": "Surprise deliveries on time, every time. Flowers, gifts, and special occasion items handled with care.",
      "icon": "flower"
    },
    {
      "title": "Large Item & Furniture",
      "description": "SUVs, trucks, and vans available for furniture, appliances, and oversized deliveries.",
      "icon": "truck"
    }
  ],
  "whyUniHop": {
    "headline": "Why Nashville Businesses Choose UniHop",
    "points": [
      {
        "title": "Monitored Every Mile",
        "description": "A real dispatch team watches every delivery from pickup to drop-off, stepping in before problems become customer complaints.",
        "icon": "eye"
      },
      {
        "title": "No Contracts, No Minimums",
        "description": "Use UniHop when you need it. Scale up for busy seasons, scale down when things slow.",
        "icon": "file-check"
      },
      {
        "title": "Your Brand, Not Ours",
        "description": "Customers see your business name and your communication — not a third-party marketplace logo.",
        "icon": "palette"
      }
    ]
  },
  "faqs": [
    {
      "question": "Does UniHop deliver in Nashville?",
      "answer": "Yes. UniHop provides same-day delivery across Nashville and the surrounding area, including Franklin, Brentwood, Murfreesboro, and Hendersonville."
    },
    {
      "question": "How much does delivery cost in Nashville?",
      "answer": "UniHop uses a base fee plus per-mile rate structure. Pricing varies by delivery style and vehicle type. <a href=\"/pricing\">See current rates</a>."
    },
    {
      "question": "How quickly can UniHop pick up an order?",
      "answer": "For ASAP orders, a driver is dispatched within minutes. For scheduled deliveries, the driver arrives at the requested time. Delivery time depends on distance."
    }
  ],
  "seo": {
    "metaTitle": "Same-Day Delivery in Nashville, TN | UniHop",
    "metaDescription": "Reliable same-day delivery for Nashville businesses. Dispatch team monitoring every order. No contracts, no minimums. Get a free quote."
  },
  "contentStatus": "ai-generated",
  "published": true
}
```

### Industry Page Schema

```json
{
  "industryName": "Restaurant",
  "slug": "restaurant-delivery",
  "hero": {
    "headline": "Delivery That Does Your Food Justice",
    "subheadline": "Your kitchen works hard to create amazing food. The last mile shouldn't undo that.",
    "ctaText": "Get a Free Quote",
    "ctaLink": "/contact"
  },
  "problem": {
    "headline": "Third-Party Platforms Take Your Margin and Your Customer",
    "description": "When you hand your deliveries to a marketplace like DoorDash or Uber Eats, you lose 15-30% of every order in commission fees..."
  },
  "solution": {
    "headline": "How UniHop Works for Restaurants",
    "steps": [
      { "stepNumber": 1, "title": "Tell us your delivery needs", "description": "Share your typical order volume, delivery radius, and any special requirements." },
      { "stepNumber": 2, "title": "Choose the right delivery style", "description": "Standard for high-volume individual orders. Special Handling for catering with a dedicated driver. Routed for recurring schedules with a consistent pool of familiar drivers who learn your operation." },
      { "stepNumber": 3, "title": "Your customers get a branded experience", "description": "Real-time tracking, SMS updates, and delivery confirmation — all under your brand." }
    ]
  },
  "differentiators": {
    "headline": "Why Not Just Use DoorDash or Uber?",
    "points": [
      { "title": "No Commission on Orders", "description": "UniHop charges a base fee plus per-mile rate — not a percentage of every order. Your margins stay yours regardless of order size." },
      { "title": "Consistent Drivers for Recurring Orders", "description": "For Special Handling and Routed deliveries, a small pool of familiar drivers is assigned to your account. They learn your packaging, your timing, and your standards." },
      { "title": "Your Customer Stays Yours", "description": "No marketplace middleman acquiring your customers through your own delivery channel. Your branding, your communication, your relationship." }
    ]
  },
  "socialProof": {
    "stats": []
  },
  "faqs": [
    { "question": "How does UniHop pricing work for restaurants?", "answer": "UniHop charges a base fee plus per-mile rate — no commission on order value. Pricing varies by delivery style: Standard for cost-effective individual orders, Special Handling for catering with a dedicated driver. <a href=\"/pricing\">See current rates</a>." },
    { "question": "Can UniHop handle catering orders?", "answer": "Yes. Special Handling delivery assigns a dedicated driver from pickup through delivery and basic placement at the destination. For complex setups, confirm requirements in advance." }
  ],
  "finalCta": {
    "headline": "Ready to Take Back Your Delivery?",
    "subheadline": "Whether you're replacing a marketplace, supplementing in-house drivers, or adding delivery for the first time — get a free quote and see how the numbers work for your restaurant.",
    "ctaText": "Get a Free Quote",
    "ctaLink": "/contact"
  },
  "seo": {
    "metaTitle": "Restaurant Delivery Service | UniHop",
    "metaDescription": "Monitored delivery for restaurants. No commissions, no contracts. Keep your customers and your margins. Get a free quote."
  },
  "published": true
}
```

### Comparison Page Schema

```json
{
  "competitorName": "DoorDash",
  "slug": "unihop-vs-doordash",
  "hero": {
    "headline": "UniHop vs DoorDash: Built for Businesses, Not Browsing",
    "subheadline": "DoorDash is a consumer marketplace. UniHop is a delivery management service. Here's what that means for your business."
  },
  "comparisonFeatures": [
    { "feature": "Pricing Model", "unihopValue": "Base fee + per-mile rate. No commission on order value.", "competitorValue": "DoorDash Drive charges per delivery with fees tied to distance and demand. DoorDash Marketplace takes 15–30% commission." },
    { "feature": "Brand Experience", "unihopValue": "White-label delivery. Your customer sees your brand name, your tracking link, your communication.", "competitorValue": "DoorDash Marketplace: customer sees DoorDash branding. DoorDash Drive: more brand control, but still DoorDash driver experience." },
    { "feature": "Driver Assignment", "unihopValue": "For Special Handling and Routed deliveries, a small pool of familiar drivers assigned to your account. Standard uses the best available driver from the network.", "competitorValue": "Gig workers accept orders from a queue. No driver consistency between orders." },
    { "feature": "Order Monitoring", "unihopValue": "Dispatch team monitors every delivery from 5 AM to midnight, 7 days a week. Proactive intervention when issues arise.", "competitorValue": "Automated tracking. Customer support available reactively if you report a problem." }
  ],
  "bodyContent": "<h2>When DoorDash Makes Sense</h2><p>DoorDash Marketplace is excellent at one thing: putting your restaurant in front of hungry consumers who are browsing for dinner. If customer acquisition is your primary goal, DoorDash's marketplace reach is hard to beat.</p><h2>Where UniHop Differs</h2><p>UniHop is built for the business that already has customers and needs reliable delivery operations. The difference shows up in three places: monitoring, consistency, and cost structure.</p><p><strong>Monitoring:</strong> Every UniHop delivery is watched by a dispatch team from 5 AM to midnight. If a driver is running behind, the team reroutes or reassigns before you or your customer notices.</p><p><strong>Consistency:</strong> For businesses that need familiar drivers showing up regularly, UniHop's Routed delivery style assigns a small pool of dedicated drivers to your account.</p><p><strong>Cost structure:</strong> DoorDash Marketplace charges 15–30% of every order. UniHop charges a base fee plus per-mile rate with no commission on order value. For a restaurant doing $5,000/month in delivery, that commission difference alone can be $750–$1,500/month.</p><h2>Can You Use Both?</h2><p>Yes — and many businesses do. Use DoorDash Marketplace as a customer acquisition channel and UniHop for deliveries from your own website, phone orders, and recurring accounts where you want to keep the full margin and the customer relationship.</p>",
  "faqs": [
    { "question": "Is UniHop cheaper than DoorDash for business delivery?", "answer": "For businesses with consistent delivery volume, typically yes. UniHop charges a base fee plus per-mile rate with no commission on order value. DoorDash Marketplace takes 15–30% of each order. <a href=\"/pricing\">See UniHop pricing</a>." },
    { "question": "Can I use UniHop and DoorDash together?", "answer": "Yes. Many businesses use DoorDash Marketplace for customer acquisition and UniHop for their own direct orders, recurring routes, and high-value deliveries where they want full margin and brand control." }
  ],
  "seo": {
    "metaTitle": "UniHop vs DoorDash for Delivery | UniHop",
    "metaDescription": "Compare UniHop and DoorDash for business delivery. No commissions, monitored orders, dedicated drivers available. See the full comparison."
  },
  "published": true
}
```

### Multiple Pages in One File

When generating multiple pages (e.g., a batch of city pages), wrap them in a JSON array:

```json
[
  { "cityName": "Nashville", "stateName": "Tennessee", "slug": "nashville-tennessee", ... },
  { "cityName": "Memphis", "stateName": "Tennessee", "slug": "memphis-tennessee", ... }
]
```

Save the output file as `payload_{collection}_pages.json` (e.g., `payload_city_pages.json`).

When generating content as plain text or markdown (for review, blog posts, or non-CMS use), use clear headings and sections.

## Pre-Publish Checklist

Before finalizing any content, verify:

- [ ] All factual claims are accurate and verifiable
- [ ] No specific delivery time promises — describe factors (distance, ASAP vs scheduled)
- [ ] Driver consistency claims qualified by delivery style
- [ ] Says "the drivers" not "our drivers" (LEGAL)
- [ ] No "our fleet" — we manage a network
- [ ] No specific pricing outside the pricing page
- [ ] No unverifiable local knowledge or cultural claims on city pages
- [ ] Dispatch hours stated as 5 AM–midnight (not "24/7 monitoring")
- [ ] US coverage nationwide; Canada = "select markets"
- [ ] No naming of specific courier partners in content
- [ ] "You/your" outnumbers "we/our" in body copy
- [ ] No more than 1 "hop" reference on B2B pages
- [ ] No "hoppers" on B2B pages
- [ ] No prohibited terms (seamless, leverage, solutions, flat pricing, guaranteed, our drivers, our fleet)
- [ ] Meta title under 60 chars, meta description under 160 chars
- [ ] FAQ answers ideally 40-60 words (max 100), first sentence answers directly
- [ ] Internal links to 2-3 related pages included
- [ ] CTA present in every major section

## What UniHop IS and IS NOT

This framing comes from the Sales Playbook and must inform all content:

**UniHop IS:**
- A monitored delivery service (delivery + active human management)
- A fractional delivery manager for businesses
- Accepting orders 24/7/365, with human dispatch monitoring 5 AM–midnight daily
- Available nationwide in the US, with growing coverage in Canada
- Flexible (multiple delivery styles, vehicle types, no contracts)
- Providing real-time GPS tracking, SMS updates, delivery photo confirmation, and live support
- Integrated with Shopify, and offering an API (docs.unihop.app) for custom integrations

**UniHop is NOT:**
- A flat-rate courier
- A marketplace like Uber Eats or DoorDash
- A pure infrastructure or API-only product
- The cheapest option in every scenario
- A company with its own fleet of drivers (we manage a network)

**One-line positioning:** "UniHop is delivery plus a live operations team."

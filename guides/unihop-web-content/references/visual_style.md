# UniHop Visual Design Style Guide

**Version:** 1.0
**Last Updated:** April 7, 2026
**Owner:** Brandon Pearce, CEO
**Companion documents:** Brand Voice & Tone Guide, Website Copywriting Guidelines

---

## 1. Core Aesthetic

### Direction: Modern Warmth

UniHop's visual identity should feel like a **modern SaaS platform with human warmth** — closer to Stripe or Linear in polish, but with the approachable, slightly playful energy that the bunny mascot and orange palette bring. We're evolving away from the consumer/Shopify-template feel toward something that commands B2B credibility while staying distinctly UniHop.

**The visual should evoke:** Confidence. Calm. Competence. A touch of personality.

**Think of it as:** A well-designed tech company that also happens to have a bunny mascot — not a delivery app that's trying to look professional.

### What We're Moving Away From

Based on the current Shopify site:

| Current State | New Direction |
|---|---|
| Orange-dominant backgrounds (entire sections/pages bathed in orange) | Blue as primary brand color, orange as strategic accent |
| Clip-art-style illustrations (generic grocery bags, trucks, people) | Custom line illustrations or professional photography |
| Shopify template layout feel | Modern, spacious SaaS marketing design |
| Dense, colorful sections stacked back-to-back | Generous whitespace, breathing room between sections |
| Every section a different background color | Consistent rhythm: white sections with colored accents |
| Playful/consumer feel throughout | Professional default with personality in the right moments |

### What We're Keeping

- The bunny mascot (refined, not redesigned — it's recognizable)
- The four brand colors (rebalanced, not replaced)
- The warm, approachable personality (expressed through design details, not overwhelming color)
- The "hop" brand identity (in the logo, occasionally in copy — not in every visual element)

---

## 2. Color System

### Primary Palette

UniHop has four brand colors. The key change is **rebalancing how they're used** — especially shifting from orange-dominant to blue-dominant on B2B pages.

#### UniHop Blue — `#054554` — The Anchor

**Role:** Primary brand color. Used for headers, navigation, footer, key headlines, and as the dominant color in the visual hierarchy.

**What it evokes:** Trust, depth, professionalism, stability. This is the color that tells B2B buyers "we're a real company."

**Usage:**
- Navigation bar background
- Footer background
- Primary headlines (H1, H2 on white backgrounds)
- Primary button variant (dark button with white text)
- Card borders and icon containers
- Hero section text (on light backgrounds)

**Extended blue scale (for UI elements):**
- Blue Light: `#0A6B80` — hover states, secondary text, subtle backgrounds
- Blue Dark: `#033540` — deep backgrounds, overlays, footer

#### UniHop Orange — `#F7BA58` — The Accent

**Role:** Accent color for CTAs, highlights, and moments of warmth. This is what gives UniHop visual personality — but it must be used deliberately, not everywhere.

**What it evokes:** Energy, warmth, optimism, action. It catches the eye and says "something important is here."

**Usage:**
- Primary CTA buttons (orange button with blue or dark text)
- Accent underlines or highlight marks on key phrases
- Icon accent color (small touches, not full-color icons)
- Notification badges, status indicators
- Testimonial quote marks or pull-quote styling
- Hero section accent elements (a gradient edge, a decorative line — not an entire orange background)

**Critical rule:** Orange should occupy no more than 10-15% of any page's visual area. On the current site, it's closer to 60-70%. The new site flips that ratio.

**Orange as background:** Only for small, contained elements (a badge, a banner, a CTA stripe). Never for entire page sections on B2B pages. On B2C pages, a single orange hero section is acceptable but should still use white/blue for the rest of the page.

#### UniHop Green — `#92C279` — The Trust Signal

**Role:** Used for success states, trust indicators, verification badges, and secondary accents. Complements the orange without competing with it.

**What it evokes:** Growth, reliability, natural, approachable.

**Usage:**
- Success states (order confirmed, delivery complete)
- Check marks and verification indicators
- "Drivers Available" status badge
- Secondary accent in illustrations
- Progress indicators
- Environmental/sustainability messaging (if applicable)
- Testimonial section accents

**Do not:** Use green and orange together in equal measure — it creates a visual clash. One should always be dominant.

#### UniHop White — `#FFFFFF` — The Foundation

**Role:** Primary background color. This is where the new site differs most from the current one — white (not orange) is the canvas.

**Usage:**
- Page backgrounds (the default)
- Card backgrounds
- Button text on dark buttons
- Navigation text on blue nav
- Clean sections with ample padding

### Extended Neutral Palette

For body text, borders, subtle backgrounds, and UI elements:

| Color | Hex | Usage |
|---|---|---|
| Near-black | `#1A2332` | Body text, paragraphs |
| Dark gray | `#374151` | Secondary text, descriptions |
| Medium gray | `#6B7280` | Tertiary text, captions, meta info |
| Light gray | `#F3F4F6` | Section backgrounds (alternating with white), card backgrounds |
| Border gray | `#E5E7EB` | Borders, dividers, subtle separators |

### Color Ratio Guide

**B2B pages:** 70% white/light gray, 20% blue, 8% orange (accent only), 2% green
**B2C pages:** 60% white/light gray, 15% blue, 20% orange (can be more present), 5% green
**Hero sections:** Blue background with white text, OR white background with blue text and an orange accent element. Not full-orange backgrounds on B2B pages.

---

## 3. Typography

### Font Family: Inter

Inter is the primary typeface across all UniHop digital properties. It's clean, highly readable, and works at every size. It's already configured via `next/font` in the new site.

### Type Scale

| Element | Size | Weight | Color | Line Height | Notes |
|---|---|---|---|---|---|
| H1 (Page title) | 48px / 3rem | Bold (700) | Blue `#054554` | 1.2 | One per page. Clear, specific, keyword-present |
| H2 (Section title) | 36px / 2.25rem | Semibold (600) | Blue `#054554` | 1.25 | Main section headers |
| H3 (Subsection) | 24px / 1.5rem | Semibold (600) | Blue `#054554` or `#1A2332` | 1.3 | Card titles, feature names |
| H4 (Minor heading) | 20px / 1.25rem | Medium (500) | `#1A2332` | 1.4 | FAQ questions, list headers |
| Body (default) | 16px / 1rem | Regular (400) | `#374151` | 1.6 | All paragraph text |
| Body large | 18px / 1.125rem | Regular (400) | `#374151` | 1.6 | Hero subheadlines, intro text |
| Small / Caption | 14px / 0.875rem | Regular (400) | `#6B7280` | 1.5 | Meta info, timestamps, labels |
| Button text | 16px / 1rem | Semibold (600) | White or `#054554` | 1 | CTA buttons |

### Typography Rules

- **Maximum line width:** 680px for body text. Long lines are hard to read. Use `max-w-prose` or equivalent.
- **No all-caps** except for tiny labels/badges (e.g., "NEW" or "POPULAR"). All-caps headlines feel aggressive.
- **No decorative fonts.** Inter does all the work. Personality comes from color, spacing, and layout — not font variety.
- **Heading hierarchy matters:** Every page should have exactly one H1, followed by H2s for major sections, H3s for subsections. Don't skip levels.

---

## 4. Graphic Motifs & Iconography

### Illustration Style

**Direction:** Move from clip-art to custom line illustrations or clean, geometric spot illustrations. These should feel consistent and branded — not like stock clip-art pulled from different sources.

**Style attributes:**
- Clean line weight (2px stroke)
- Rounded corners and soft edges (matches the friendly brand personality)
- Limited color palette per illustration (blue + one accent, usually orange or green)
- Simple, not overly detailed — communicate the concept quickly
- Consistent perspective and proportions across all illustrations

**What to illustrate:**
- Delivery types (van, car, truck — in the UniHop style, not stock)
- Process steps (order → dispatch → pickup → deliver)
- Features (monitoring, tracking, support)
- Industry contexts (restaurant, retail, floral — simplified, iconic)

**What NOT to illustrate:**
- Don't use generic stock clip-art (the current grocery bag / truck / person illustrations)
- Don't use photorealistic illustrations mixed with line art
- Don't illustrate things that should be real (customer testimonials should have real photos)

### The Bunny Mascot

The bunny is a brand asset. On the new B2B site, it should be used with restraint:

**B2B pages:** The bunny appears in the logo (header/footer) and optionally as a small decorative element (e.g., corner of a 404 page, loading animation, small accent in the footer). NOT in hero sections, NOT as a character explaining features.

**B2C pages:** The bunny can be more prominent — in hero illustrations, as a character guide through processes, in playful spots. Still not in every section.

**Logo usage:** The logo with bunny is used in the header navigation and footer. The standalone bunny icon is used as a favicon and app icon.

### Icon System

Use a consistent icon library. Recommended: **Lucide Icons** (clean, open-source, works with React).

**Icon rules:**
- 24px default size
- 2px stroke weight
- Color matches the text context (blue for headings, gray for body, orange for accents)
- Icons accompany text — they don't replace it. Every icon should have a label.
- Use icons in feature grids, process steps, and navigation. Don't scatter them randomly.

---

## 5. Layout Principles

### Grid System

- **Max content width:** 1280px (centered)
- **Section padding:** 80px top/bottom (desktop), 48px (mobile)
- **Content columns:** 12-column grid with 24px gutters
- **Card grid:** 3-up (desktop), 2-up (tablet), 1-up (mobile) for feature/service cards

### Section Rhythm

Pages should follow a consistent visual rhythm. Alternate between these section types:

1. **White section** — Standard content on white background
2. **Light section** — Content on `#F3F4F6` light gray background (used for social proof, testimonials, or feature grids that need visual separation)
3. **Dark section** — Content on blue `#054554` background with white text (used sparingly — hero, final CTA, or a single emphasis section per page)
4. **Accent section** — A thin stripe or banner using orange (announcement bar, limited-time messaging)

**Pattern:** Dark hero → White content → Light gray content → White content → Dark CTA
**Never:** Two same-colored sections back-to-back, or more than one dark section per page.

### Whitespace

The new site should feel spacious and unhurried. This is a deliberate contrast to the current Shopify site, which stacks dense colored sections.

- **Between sections:** Minimum 80px vertical padding
- **Between elements within a section:** 24-48px
- **Around text blocks:** Generous margins. Text should never feel crowded.
- **Cards:** 24px internal padding minimum, with space between cards

### Responsive Design

- **Mobile-first.** Design for mobile and enhance for desktop.
- **Breakpoints:** 640px (sm), 768px (md), 1024px (lg), 1280px (xl) — standard Tailwind breakpoints
- **Mobile navigation:** Hamburger menu with the full nav accessible
- **Touch targets:** Minimum 44px for all tappable elements
- **No horizontal scroll.** Ever.

---

## 6. Photography & Imagery

### Photography Direction

If using photography (for hero sections, testimonials, case studies, about page):

**Style:**
- Natural lighting, warm tones (not cold/clinical)
- Real environments (actual restaurants, storefronts, warehouses — not studios)
- People in context (a business owner looking at their phone tracking a delivery, a driver at a pickup, a customer receiving an order)
- Candid feel over posed portraits
- Depth of field that focuses on the subject with a softly blurred environment

**Color treatment:**
- Slightly warm color grade to match the brand palette
- No heavy filters, no oversaturated orange overlays
- Blue and orange tones can be subtly enhanced in post-production

**Subjects:**
- Diverse representation in people
- Real businesses and real delivery scenarios
- Vehicles that match our fleet options (sedan, SUV, cargo van, box truck)
- Focus on the *result* of delivery (happy business owner, customer receiving order) rather than the *process* (trucks on highways)

**Avoid:**
- Generic stock photos of smiling people in offices
- Overhead shots of warehouse floors (too impersonal)
- Heavily staged photos that feel corporate
- Photos that show competitor branding (DoorDash bags, Uber stickers, etc.)

### Hero Images

**B2B hero sections** should use one of:
1. A clean gradient background (blue-to-teal) with a product screenshot, dashboard mockup, or line illustration overlaid
2. A real photo of a business context (restaurant, retail store) with a dark overlay and white text
3. A split layout: text on left, illustration/mockup on right, on a white or light background

**Avoid:** Full-orange hero backgrounds (the current default). These should be replaced with blue-anchored or white-anchored heroes.

---

## 7. Component Patterns

### Buttons

| Type | Appearance | Usage |
|---|---|---|
| Primary CTA | Orange `#F7BA58` background, blue `#054554` text, rounded-lg | "Get a Free Quote," "Schedule a Call" — one per section max |
| Secondary CTA | Blue `#054554` background, white text, rounded-lg | "Learn More," "See Pricing," "View All Cities" |
| Ghost/Outline | Transparent background, blue border, blue text | Secondary actions, less visual weight |
| Text link | Blue text, underline on hover | Inline links, "View pricing →" |

**Button rules:**
- Every section has one primary CTA. Not two competing orange buttons.
- Button text is action-oriented and specific: "Get a Free Quote" not "Submit" or "Click Here."
- Minimum padding: 16px vertical, 32px horizontal.
- Hover state: Slight darken (5-10%) and subtle lift (translateY -1px with shadow).

### Cards

Used for feature grids, delivery style descriptions, industry links, city links.

**Structure:**
- White background with subtle border (`#E5E7EB`) or light shadow
- 24px padding
- Optional icon or illustration at top (48px, blue or orange accent)
- H3 title
- 2-3 lines of body text
- Optional "Learn more →" link

**Hover state:** Subtle shadow increase and border color shift to orange.

### FAQ Accordion

- Clean, minimal accordion with H4 questions
- Subtle divider between items
- Expand/collapse with smooth animation (200ms)
- Open state shows the answer in body text with proper line height
- FAQ icon: small chevron or plus/minus
- JSON-LD FAQPage schema behind the scenes

### Testimonial Blocks

- Large quote marks in orange `#F7BA58` (decorative, not part of text)
- Quote text in Body Large (18px), italic
- Attribution: Name, Title, Company — below the quote
- Optional: Small avatar photo
- Background: Light gray `#F3F4F6` or white with a subtle left border in orange

### Stats/Trust Bar

- Row of 3-4 stat items (e.g., "4.98/5 Rating," "24/7/365 Support," "100% Pickup Rate")
- Value in H2 (large, blue)
- Label in Small text (gray)
- Centered, evenly spaced
- Optional subtle divider lines between items

---

## 8. Logo Treatment

### Logo Variants

Based on the brand guidelines page, UniHop has four logo variants:

1. **Standard Icon** — Bunny icon with "UniHop" text below (stacked)
2. **Basic Logo** — Bunny icon standalone (no text)
3. **White Icon** — White version for dark backgrounds
4. **Full Logo** — "UniHop" text with bunny icon to the right (horizontal)

### Usage Rules

- **Header navigation:** Full Logo (horizontal), sized to approximately 120px wide. On dark backgrounds (blue nav), use the White Icon variant.
- **Footer:** Full Logo or Standard Icon, white variant on blue footer background.
- **Favicon:** Basic Logo (bunny only) at 32x32 and 16x16.
- **Social media:** Standard Icon for profile pictures, Full Logo for cover images.
- **Minimum clear space:** The logo should have padding equal to the height of the bunny's ears on all sides.
- **Minimum size:** The full logo should never appear smaller than 80px wide. The icon alone should never be smaller than 24px.

### What NOT to do with the Logo

- Don't change the logo colors (always use brand colors or white)
- Don't rotate, skew, or distort the logo
- Don't place the logo on busy photographic backgrounds without a solid or semi-transparent container
- Don't add effects (drop shadow, glow, bevel) to the logo
- Don't use the bunny icon as a decorative element scattered across the page (it's a logo, not confetti)
- Don't recreate or approximate the logo in a different style

---

## 9. Application Examples

### A. City Landing Page (B2B)

**Layout:**
- Blue navigation bar with white Full Logo
- Hero: White background, H1 in blue left-aligned, subheadline in dark gray, orange "Get a Free Quote" CTA button, right side has a clean line illustration of the city skyline or a map pin
- Section 1 (white): City description paragraphs with a small map embed or area coverage graphic
- Section 2 (light gray): Delivery types grid — 4 cards with blue icons, H3 titles, short descriptions
- Section 3 (white): "Why Local Businesses Choose UniHop" — 3-4 feature points with icons
- Section 4 (light gray): Optional testimonial block
- Section 5 (white): FAQ accordion with 3-5 questions
- Final CTA (blue background): "Ready to simplify delivery in [City]?" with orange CTA button
- Footer (blue)

**Visual feel:** Clean, spacious, professional, with warm orange accents punctuating the blue-and-white foundation.

### B. Industry Page (B2B)

**Layout:**
- Hero: Blue gradient background with white text, industry-specific line illustration on right
- Problem section (white): Empathetic headline about the industry's delivery pain, 2-3 paragraphs
- Solution section (light gray): 3-step process with numbered blue circles and descriptions
- Differentiators section (white): "Why not just use DoorDash or Uber?" — comparison points with check/X icons
- Social proof (light gray): Stats bar + testimonial
- FAQ (white): 3-5 industry-specific questions
- Final CTA (blue): Industry-specific CTA headline

### C. Homepage (B2B)

**Layout:**
- Hero: Clean, confident. Blue text on white background with a dashboard mockup or key illustration. "Delivery Management for Local Businesses." Orange CTA.
- Trust bar: 3-4 stats (rating, availability, pickup rate)
- How it works: 3-step process with clean illustrations
- Delivery styles overview: 4 cards
- Industries served: Grid of industry icons/links
- Testimonial section
- Final CTA with blue background

### D. Comparison Page

**Layout:**
- Hero: "UniHop vs [Competitor]" in blue
- Comparison table: Clean striped table, green checks for UniHop advantages, neutral indicators for comparable features
- Body analysis: 2-3 sections of specific comparison points
- FAQ: 3-5 comparison-specific questions
- CTA: "See how UniHop fits your business"

---

## 10. Accessibility Standards

- **Color contrast:** All text must meet WCAG 2.1 AA minimum contrast ratios (4.5:1 for body text, 3:1 for large text). Blue `#054554` on white passes. Orange `#F7BA58` on white does NOT pass for text — use orange only for decorative elements and buttons (which have blue text).
- **Focus states:** All interactive elements must have a visible focus ring (blue outline).
- **Alt text:** All images must have descriptive alt text. Decorative images use `alt=""`.
- **Heading hierarchy:** Sequential, never skip levels.
- **Touch targets:** Minimum 44x44px on mobile.
- **No color-only indicators:** Success/error states must include icons or text, not just color.
- **Reduced motion:** Respect `prefers-reduced-motion` for animations.

---

## 11. Animation & Motion

### Philosophy

Animation should be **subtle and purposeful** — it adds polish, not distraction. The "confident calm" brand personality means motion should feel smooth and measured, never flashy or bouncy.

### Approved Animations

| Element | Animation | Duration | Easing |
|---|---|---|---|
| Section reveals | Fade in + slight upward slide (8px) | 400ms | ease-out |
| Button hover | Background darken + slight lift (1px translateY) | 150ms | ease |
| Card hover | Shadow increase + border color shift | 200ms | ease |
| FAQ expand | Height expand + fade in content | 200ms | ease-in-out |
| Page transitions | Fade | 200ms | ease |
| Hero elements | Staggered fade-in (title → subtitle → CTA) | 400ms each, 100ms stagger | ease-out |

### What NOT to Animate

- Don't animate body text or paragraphs (reveal headings and major elements, not every line)
- No parallax scrolling (feels dated, hurts performance)
- No bouncing or elastic easing (too playful for B2B)
- No auto-playing carousels or sliders
- No animations that block content from being read
- No spinning loaders longer than 2 seconds (show content skeletons instead)

---

## 12. Dark Mode (Future Consideration)

If dark mode is implemented in the future:

- Blue `#054554` becomes the light text/accent color on dark backgrounds
- Orange `#F7BA58` retains its accent role (works well on dark)
- Green `#92C279` retains its role (works well on dark)
- Background: `#0F172A` (slate-900) or `#1A2332`
- Card backgrounds: `#1E293B` (slate-800)
- Ensure all color combinations meet WCAG AA contrast requirements in dark mode

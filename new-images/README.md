# Image Drop Zone

This folder is where you drop raw image files before they get processed and placed on the site.

Once you drop a file here, Claude handles the rest: converting to WebP, resizing, placing it in the right folder, and updating the page content file. You don't need to run any scripts yourself.

---

## How to add an image to a page

### 1. Generate or find the image

- **AI-generated (recommended):** Use ChatGPT (DALL-E) or Gemini. Export at the highest resolution available. PNG is fine.
- **Stock photo:** Download the highest resolution available from Pexels or Unsplash.

### 2. Name the file after the page slug

The slug is the last part of the page URL. Examples:

| Page URL | Slug | File name |
|---|---|---|
| `/industries/restaurant-delivery` | `restaurant-delivery` | `restaurant-delivery.png` |
| `/cities/wilmington-delaware` | `wilmington-delaware` | `wilmington-delaware.jpg` |

For testimonials, use the person's name slug (e.g. `jane-smith.jpg`).  
For client logos, use the company name slug (e.g. `acme-bakery.png`).

### 3. Drop the file in the right subfolder

| Image type | Drop it in |
|---|---|
| Industry page hero | `new-images/industries/` |
| City page hero | `new-images/cities/` |
| Testimonial headshot | `new-images/testimonials/` |
| Client logo | `new-images/client-logos/` |

### 4. Open Claude Code and say:

> "Process new images"

Or be specific:

> "Process the image for restaurant-delivery"

Claude will convert the file to WebP, resize it, move it to the right place, and update the page. It will confirm when it's done and tell you the output file size.

---

## Rules

- **One file per page.** Don't drop multiple files for the same slug — Claude won't know which to use.
- **Don't rename files after dropping.** If you need to fix the name, do it before telling Claude to process.
- **This folder should stay empty** after processing. Files are deleted once placed. If you see leftover files here, they haven't been processed yet.
- **Don't put files directly in `public/`.** Always go through this drop zone so the conversion step doesn't get skipped.

---

## Image quality guidelines

A good UniHop hero image:
- Is at least **1024px wide** (wider is better — 1600px+ ideal)
- Has **no platform logos** (no DoorDash, Uber Eats, GrubHub bags or uniforms)
- Has a **US or Canadian setting** — UniHop only operates in North America
- Has a **clear focal point** that works cropped to a wide landscape ratio
- Has a **natural color palette** that won't clash with UniHop orange (#F7BA58), green (#92C279), or dark teal (#054554)

For AI-generated images, here's a starting prompt you can adapt:

> Photorealistic image of [describe scene]. Warm natural light. No logos or platform branding visible. US setting. Landscape orientation, wide crop suitable for a website hero image.

---

## Questions?

Ask Brandon or check with Claude directly — just describe what you're trying to do and it will walk you through it.

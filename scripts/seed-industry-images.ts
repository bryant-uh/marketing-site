/**
 * seed-industry-images.ts
 *
 * Downloads curated Unsplash images for every industry page and uploads them
 * to Payload, setting both `thumbnailImage` and `hero.heroImage` on each record.
 *
 * Usage:
 *   pnpm tsx scripts/seed-industry-images.ts
 *
 * What it does:
 *   1. Fetches all industry-page slugs from Payload (published + draft).
 *   2. For each slug in the image map, downloads a full-res Unsplash photo to
 *      a temp directory (media-staging/industry-seed/).
 *   3. Creates (or reuses) a Media record in Payload.
 *   4. Sets thumbnailImage AND hero.heroImage to that media ID — existing
 *      CMS overrides are preserved; this only writes when both fields are null.
 *      Pass --force to overwrite regardless.
 *
 * Flags:
 *   --force       Overwrite existing thumbnailImage/heroImage even if already set.
 *   --dry-run     Print what would change without touching the DB or downloading.
 *   --slug=<s>    Only process the given slug (repeat for multiple).
 */

// Must be first import — dotenv/config auto-loads .env from CWD before
// any other module (including Payload) reads process.env.
import 'dotenv/config'

import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TMP_DIR = path.resolve(__dirname, '..', 'media-staging', 'industry-seed')

// ── Image catalogue ───────────────────────────────────────────────────────────
// Each entry: a curated Unsplash URL at 1200×800 (good for hero) + alt text.
// The filename is what gets stored in media-staging/industry-seed/ as a cache.

const IMAGE_MAP: Record<string, { url: string; alt: string; filename: string }> = {
  'restaurant-delivery': {
    url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Restaurant courier preparing a food delivery',
    filename: 'industry-restaurant.jpg',
  },
  'catering-delivery': {
    url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Catering setup with prepared dishes ready for event delivery',
    filename: 'industry-catering.jpg',
  },
  'florist-delivery': {
    url: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Florist arranging fresh flowers for same-day delivery',
    filename: 'industry-florist.jpg',
  },
  'floral-delivery': {
    url: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Floral arrangements ready for same-day delivery',
    filename: 'industry-floral.jpg',
  },
  'retail-delivery': {
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Retail storefront offering same-day local delivery',
    filename: 'industry-retail.jpg',
  },
  'bakery-delivery': {
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Freshly baked pastries and bread ready for delivery',
    filename: 'industry-bakery.jpg',
  },
  'grocery-delivery': {
    url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Fresh produce and grocery items for same-day delivery',
    filename: 'industry-grocery.jpg',
  },
  'furniture-delivery': {
    url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Modern furniture showroom with white-glove delivery service',
    filename: 'industry-furniture.jpg',
  },
  'pharmacy-delivery': {
    url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Pharmacy prescription medications ready for same-day delivery',
    filename: 'industry-pharmacy.jpg',
  },
  'meal-prep-delivery': {
    url: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Portioned meal prep containers ready for weekly delivery',
    filename: 'industry-meal-prep.jpg',
  },
  'healthcare-delivery': {
    url: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1200&h=800&fit=crop&auto=format&q=80',
    alt: 'Healthcare supplies and medical equipment delivery',
    filename: 'industry-healthcare.jpg',
  },
}

// ── CLI flags ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2)
const FORCE = args.includes('--force')
const DRY_RUN = args.includes('--dry-run')
const SLUG_FILTER = args
  .filter((a) => a.startsWith('--slug='))
  .map((a) => a.replace('--slug=', ''))

// ── Helpers ───────────────────────────────────────────────────────────────────

async function downloadImage(url: string, destPath: string): Promise<void> {
  if (fs.existsSync(destPath)) {
    console.log(`  ↩  Cached: ${path.basename(destPath)}`)
    return
  }
  console.log(`  ↓  Downloading: ${path.basename(destPath)}`)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(destPath, buf)
  console.log(`     Saved (${(buf.length / 1024).toFixed(0)} KB)`)
}

async function ensureMediaDoc(
  payload: Awaited<ReturnType<typeof getPayload>>,
  filename: string,
  alt: string,
  filePath: string,
): Promise<{ id: string | number; filename: string }> {
  // Reuse if already uploaded
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    where: { filename: { equals: filename } },
  })
  if (existing.docs[0]) {
    console.log(`  ✓  Media exists: ${filename} (#${existing.docs[0].id})`)
    return existing.docs[0] as { id: string | number; filename: string }
  }

  console.log(`  ↑  Uploading: ${filename}`)
  const doc = await payload.create({
    collection: 'media',
    data: { alt },
    filePath,
  })
  console.log(`     Created media #${doc.id}`)
  return doc as { id: string | number; filename: string }
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function main() {
  console.log(`\n🌿 UniHop industry image seeder`)
  console.log(`   Force: ${FORCE} | Dry-run: ${DRY_RUN}`)
  if (SLUG_FILTER.length) console.log(`   Filter: ${SLUG_FILTER.join(', ')}`)
  console.log()

  if (!DRY_RUN) {
    fs.mkdirSync(TMP_DIR, { recursive: true })
  }

  const payload = await getPayload({ config })

  // Fetch all industry pages (published + draft)
  const result = await payload.find({
    collection: 'industry-pages',
    limit: 200,
    depth: 0,
    select: { slug: true, industryName: true, thumbnailImage: true, hero: true },
  })

  const pages = result.docs as Array<{
    id: string | number
    slug: string
    industryName: string
    thumbnailImage?: string | { id: string | number } | null
    hero?: { heroImage?: string | { id: string | number } | null }
  }>

  console.log(`Found ${pages.length} industry page(s) in Payload.\n`)

  let updated = 0
  let skipped = 0
  let missing = 0

  for (const page of pages) {
    const slug = page.slug
    if (SLUG_FILTER.length && !SLUG_FILTER.includes(slug)) continue

    const imageConfig = IMAGE_MAP[slug]
    if (!imageConfig) {
      console.log(`⚠  No image configured for slug: "${slug}" — skipping`)
      missing++
      continue
    }

    const alreadyHasThumbnail = !!page.thumbnailImage
    const alreadyHasHero = !!page.hero?.heroImage

    if (!FORCE && alreadyHasThumbnail && alreadyHasHero) {
      console.log(`✓  ${slug} — both images already set, skipping (--force to overwrite)`)
      skipped++
      continue
    }

    console.log(`▸  ${slug} (${page.industryName})`)

    if (DRY_RUN) {
      console.log(`   [dry-run] Would download + set ${imageConfig.filename}`)
      updated++
      continue
    }

    const filePath = path.join(TMP_DIR, imageConfig.filename)

    try {
      await downloadImage(imageConfig.url, filePath)
      const mediaDoc = await ensureMediaDoc(payload, imageConfig.filename, imageConfig.alt, filePath)

      const updateData: Record<string, unknown> = {}

      if (FORCE || !alreadyHasThumbnail) {
        updateData.thumbnailImage = mediaDoc.id
      }

      if (FORCE || !alreadyHasHero) {
        updateData.hero = {
          ...(typeof page.hero === 'object' && page.hero !== null ? page.hero : {}),
          heroImage: mediaDoc.id,
        }
      }

      await payload.update({
        collection: 'industry-pages',
        id: page.id,
        data: updateData,
      })

      console.log(`  ✅  Updated industry-pages #${page.id}\n`)
      updated++
    } catch (err) {
      console.error(`  ❌  Error processing "${slug}":`, err)
    }
  }

  console.log(`\n─────────────────────────────────`)
  console.log(`  Updated : ${updated}`)
  console.log(`  Skipped : ${skipped}`)
  console.log(`  No image: ${missing}`)
  console.log(`─────────────────────────────────\n`)

  process.exit(0)
}

void main()

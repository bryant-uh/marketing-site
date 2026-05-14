/**
 * seed-city-hero-images.ts
 *
 * Downloads curated Unsplash images for every city page that is missing a
 * heroImage and uploads them to Payload CMS.
 *
 * Images are selected per the visual guidelines:
 *   - Iconic city skylines, downtown streets, or recognizable landmarks
 *   - Natural lighting, warm tones where possible
 *   - Mix of cityscapes and street-level shots so locals recognize their city
 *   - Royalty-free (Unsplash license)
 *   - Downloaded at 1200×800 and processed through Payload's Sharp pipeline
 *     which generates thumbnail/small/medium/large/xlarge/og variants
 *
 * Usage:
 *   pnpm tsx scripts/seed-city-hero-images.ts
 *
 * Flags:
 *   --force       Overwrite heroImage even if one is already set
 *   --dry-run     Print what would change without downloading or writing to DB
 *   --slug=<s>    Only process the given slug (repeat for multiple)
 */

import 'dotenv/config'

import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import type { CityPage } from '@/payload-types'
import config from '../src/payload.config'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TMP_DIR = path.resolve(__dirname, '..', 'media-staging', 'city-seed')

// ── Image catalogue ───────────────────────────────────────────────────────────
// Curated Unsplash photos — one per city.
// Guidelines: iconic skylines or downtown street shots that locals would
// immediately recognize. Warm, natural lighting; no heavy filters.
// All URLs use ?w=1200&h=800&fit=crop&auto=format&q=85 for quality + web perf.
// Payload's Sharp pipeline then generates additional size variants (300px
// thumbnail through 1920px xlarge) so the browser always loads the right size.

const IMAGE_MAP: Record<string, { url: string; alt: string; filename: string }> = {
  'atlanta-georgia': {
    url: 'https://images.unsplash.com/photo-1575917649705-5b59aaa12e6b?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Atlanta downtown skyline at dusk',
    filename: 'city-atlanta.jpg',
  },
  'austin-texas': {
    url: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Austin, Texas skyline along the Colorado River',
    filename: 'city-austin.jpg',
  },
  'baton-rouge-louisiana': {
    url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Downtown Baton Rouge skyline with the Mississippi River',
    filename: 'city-baton-rouge.jpg',
  },
  'boston-massachusetts': {
    url: 'https://images.unsplash.com/photo-1501466044931-62695aada8e9?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Boston skyline viewed from the harbor',
    filename: 'city-boston.jpg',
  },
  'chicago-illinois': {
    url: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Chicago skyline along the Chicago River',
    filename: 'city-chicago.jpg',
  },
  'columbus-ohio': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/a/ad/Downtown_Columbus_View_from_Main_St_Bridge_-_edit1.jpg',
    alt: 'Downtown Columbus, Ohio viewed from the Main Street Bridge',
    filename: 'city-columbus.jpg',
  },
  'dallas-texas': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/0/03/View_of_Dallas_from_Reunion_Tower_August_2015_05.jpg',
    alt: 'Dallas downtown skyline viewed from Reunion Tower',
    filename: 'city-dallas.jpg',
  },
  'denver-colorado': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/3/3b/Denver%2C_Colorado_skyline_%28cropped%29.jpg',
    alt: 'Denver, Colorado skyline with the Rocky Mountains in the background',
    filename: 'city-denver.jpg',
  },
  'houston-texas': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Downtown_Houston%2C_TX_Skyline_-_2018.jpg',
    alt: 'Downtown Houston, Texas skyline',
    filename: 'city-houston.jpg',
  },
  'las-vegas-nevada': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Las_Vegas_from_above_%2840064746644%29.jpg',
    alt: 'Las Vegas Strip and city skyline from above',
    filename: 'city-las-vegas.jpg',
  },
  'los-angeles-california': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Good_morning_LA_%28cropped%29.jpg',
    alt: 'Los Angeles skyline in the morning with palm trees',
    filename: 'city-los-angeles.jpg',
  },
  'miami-florida': {
    url: 'https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Miami skyline over Biscayne Bay at sunset',
    filename: 'city-miami.jpg',
  },
  'mobile-alabama': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Mobile%2C_Alabama_skyline.jpg',
    alt: 'Mobile, Alabama skyline',
    filename: 'city-mobile.jpg',
  },
  'new-orleans-louisiana': {
    url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'New Orleans French Quarter street with colorful balconies',
    filename: 'city-new-orleans.jpg',
  },
  'new-york-new-york': {
    url: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'New York City skyline at night with illuminated skyscrapers',
    filename: 'city-new-york.jpg',
  },
  'philadelphia-pennsylvania': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Philadelphia_skyline_20240528_%28cropped_2-1%29.jpg',
    alt: 'Philadelphia skyline',
    filename: 'city-philadelphia.jpg',
  },
  'san-antonio-texas': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Riverwalk20.jpg',
    alt: 'San Antonio River Walk lined with restaurants and bridges',
    filename: 'city-san-antonio.jpg',
  },
  'san-diego-california': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Gaslamp_Quarter_01.jpg',
    alt: 'Gaslamp Quarter historic district in downtown San Diego',
    filename: 'city-san-diego.jpg',
  },
  'san-francisco-california': {
    url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'San Francisco Bay Bridge and city skyline at night',
    filename: 'city-san-francisco.jpg',
  },
  'tampa-florida': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/b/bf/Downtown_Tampa%2C_Florida.jpg',
    alt: 'Downtown Tampa, Florida skyline',
    filename: 'city-tampa.jpg',
  },
  'salt-lake-city-utah': {
    url: 'https://images.unsplash.com/photo-1581351721010-8cf859cb14a4?w=1200&h=800&fit=crop&auto=format&q=85',
    alt: 'Salt Lake City skyline with the Wasatch Mountains',
    filename: 'city-salt-lake-city.jpg',
  },
  'greenville-south-carolina': {
    url: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/GreenvilleMiDowntownHistoricDistrict1.jpg',
    alt: 'Main Street in downtown Greenville, South Carolina',
    filename: 'city-greenville.jpg',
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
    const sizeKB = (fs.statSync(destPath).size / 1024).toFixed(0)
    console.log(`  ↩  Cached: ${path.basename(destPath)} (${sizeKB} KB)`)
    return
  }
  console.log(`  ↓  Downloading: ${path.basename(destPath)}`)
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'UniHop/1.0 (unihop.app; content-seed)',
    },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  fs.writeFileSync(destPath, buf)
  const sizeKB = (buf.length / 1024).toFixed(0)
  console.log(`     Saved (${sizeKB} KB)`)
}

async function ensureMediaDoc(
  payload: Awaited<ReturnType<typeof getPayload>>,
  filename: string,
  alt: string,
  filePath: string,
  force: boolean,
): Promise<{ id: string | number; filename: string }> {
  const existing = await payload.find({
    collection: 'media',
    limit: 1,
    where: { filename: { equals: filename } },
  })

  if (existing.docs[0]) {
    if (!force) {
      console.log(`  ✓  Media exists: ${filename} (#${existing.docs[0].id})`)
      return existing.docs[0] as { id: string | number; filename: string }
    }
    // --force: delete the old record (Payload also removes the file + size variants)
    console.log(`  🗑  Deleting old media: ${filename} (#${existing.docs[0].id})`)
    await payload.delete({ collection: 'media', id: existing.docs[0].id })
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
  console.log(`\n🏙️  UniHop city hero image seeder`)
  console.log(`   Force: ${FORCE} | Dry-run: ${DRY_RUN}`)
  if (SLUG_FILTER.length) console.log(`   Filter: ${SLUG_FILTER.join(', ')}`)
  console.log()

  if (!DRY_RUN) {
    fs.mkdirSync(TMP_DIR, { recursive: true })
  }

  const payload = await getPayload({ config })

  // Fetch all city pages (published + draft) with hero image depth=1 to detect if set
  const result = await payload.find({
    collection: 'city-pages',
    limit: 500,
    depth: 1,
    select: { slug: true, cityName: true, heroImage: true },
  })

  const pages = result.docs as Array<{
    id: string | number
    slug: string
    cityName: string
    heroImage?: unknown
  }>

  console.log(`Found ${pages.length} city page(s) in Payload.\n`)

  // Audit: show which cities are missing images
  const missingImage = pages.filter((p) => !p.heroImage)
  const hasImage = pages.filter((p) => !!p.heroImage)
  console.log(`  ✅  Already have hero image: ${hasImage.length}`)
  console.log(`  ⚠️   Missing hero image:      ${missingImage.length}`)
  if (missingImage.length > 0) {
    console.log(`       ${missingImage.map((p) => p.slug).join(', ')}`)
  }
  console.log()

  let updated = 0
  let skipped = 0
  let noConfig = 0
  let errors = 0

  for (const page of pages) {
    const slug = page.slug
    if (SLUG_FILTER.length && !SLUG_FILTER.includes(slug)) continue

    const imageConfig = IMAGE_MAP[slug]
    if (!imageConfig) {
      console.log(`⚠  No image configured for slug: "${slug}" — add it to IMAGE_MAP`)
      noConfig++
      continue
    }

    const alreadyHasImage = !!page.heroImage

    if (!FORCE && alreadyHasImage) {
      console.log(`✓  ${slug} — hero image already set, skipping (--force to overwrite)`)
      skipped++
      continue
    }

    console.log(`▸  ${slug} (${page.cityName})`)

    if (DRY_RUN) {
      console.log(`   [dry-run] Would download ${imageConfig.filename} from Unsplash`)
      updated++
      continue
    }

    const filePath = path.join(TMP_DIR, imageConfig.filename)

    try {
      // Small delay to avoid rate-limiting on Wikimedia/CDN hosts
      await new Promise((r) => setTimeout(r, 1500))
      await downloadImage(imageConfig.url, filePath)
      const mediaDoc = await ensureMediaDoc(payload, imageConfig.filename, imageConfig.alt, filePath, FORCE)

      await payload.update({
        collection: 'city-pages',
        id: page.id,
        data: { heroImage: mediaDoc.id as CityPage['heroImage'] },
      })

      console.log(`  ✅  Updated city-pages #${page.id}\n`)
      updated++
    } catch (err) {
      console.error(`  ❌  Error processing "${slug}":`, err)
      errors++
    }
  }

  console.log(`\n─────────────────────────────────`)
  console.log(`  Updated  : ${updated}`)
  console.log(`  Skipped  : ${skipped}`)
  console.log(`  No config: ${noConfig}`)
  console.log(`  Errors   : ${errors}`)
  console.log(`─────────────────────────────────\n`)

  process.exit(errors > 0 ? 1 : 0)
}

void main()

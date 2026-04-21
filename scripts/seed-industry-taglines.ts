/**
 * seed-industry-taglines.ts
 *
 * Seeds navTagline and navOrder for each industry page.
 * These control the text and position in the nav mega-menu dropdown.
 *
 * Safe to re-run — only updates navTagline/navOrder, leaves all other fields untouched.
 * Pass --force to overwrite values that are already set.
 *
 * Usage:
 *   pnpm tsx scripts/seed-industry-taglines.ts
 *   pnpm tsx scripts/seed-industry-taglines.ts --force
 */

import 'dotenv/config'

import { getPayload } from 'payload'
import config from '../src/payload.config'

// order matches the original hardcoded nav sequence
const NAV_DATA: Record<string, { tagline: string; order: number }> = {
  'restaurant-delivery':  { tagline: 'Hot food on time, every time',       order: 1 },
  'catering-delivery':    { tagline: 'Large orders handled with care',      order: 2 },
  'florist-delivery':     { tagline: 'Fragile, time-sensitive deliveries',  order: 3 },
  'retail-delivery':      { tagline: 'Same-day for local storefronts',      order: 4 },
  'bakery-delivery':      { tagline: 'Wholesale routes and event cakes',    order: 5 },
  'meal-prep-delivery':   { tagline: 'Weekly multi-stop subscriber drops',  order: 6 },
  'grocery-delivery':     { tagline: 'Bulk, fresh, and perishable goods',   order: 7 },
  'furniture-delivery':   { tagline: 'Oversized, white-glove delivery',     order: 8 },
  'pharmacy-delivery':    { tagline: 'Compliant, urgent, reliable',         order: 9 },
  'charcuterie-delivery': { tagline: 'Artisan boards, delivered fresh',     order: 10 },
}

const FORCE = process.argv.includes('--force')

async function main() {
  const payload = await getPayload({ config })

  const { docs: industries } = await payload.find({
    collection: 'industry-pages',
    limit: 200,
    depth: 0,
  })

  let updated = 0
  let skipped = 0

  for (const industry of industries) {
    const nav = NAV_DATA[industry.slug as string]

    if (!nav) {
      console.log(`  — No nav data defined for "${industry.slug}" — skipping`)
      skipped++
      continue
    }

    const alreadySet = industry.navTagline && industry.navOrder != null
    if (alreadySet && !FORCE) {
      console.log(`  ✓ Already set for "${industry.slug}" — skipping (use --force to overwrite)`)
      skipped++
      continue
    }

    await payload.update({
      collection: 'industry-pages',
      id: industry.id,
      data: {
        navTagline: nav.tagline,
        navOrder: nav.order,
      },
    })

    console.log(`  ✓ [${nav.order}] "${industry.slug}"  →  "${nav.tagline}"`)
    updated++
  }

  console.log('')
  console.log(`Done. ${updated} updated, ${skipped} skipped.`)
  process.exit(0)
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})

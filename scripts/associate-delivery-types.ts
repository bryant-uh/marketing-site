/**
 * associate-delivery-types.ts
 *
 * One-time migration: links each deliveryType card (in Site Settings
 * defaultDeliveryTypes and any per-city overrides) to its matching
 * industry page, using Jaccard keyword similarity on the title.
 *
 * Run from the project root:
 *   NODE_OPTIONS="--no-deprecation --import=tsx/esm" node scripts/associate-delivery-types.ts
 *
 * Safe to re-run — already-linked entries are skipped without changes.
 */

// Must be first — dotenv/config auto-loads .env before any other module reads process.env
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'

// Words that add noise rather than signal when matching titles
const STOP_WORDS = new Set([
  'delivery', 'deliveries', 'and', '&', 'for', 'the', 'a', 'an',
  'service', 'services', 'local', 'business', 'businesses', 'same', 'day',
])

function keywords(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(w => w.length > 1 && !STOP_WORDS.has(w)),
  )
}

function jaccard(a: Set<string>, b: Set<string>): number {
  const intersection = [...a].filter(x => b.has(x)).length
  const union = new Set([...a, ...b]).size
  return union === 0 ? 0 : intersection / union
}

async function main() {
  const payload = await getPayload({ config })

  // ── 1. Load all industry pages ───────────────────────────────────────────
  const { docs: industryPages } = await payload.find({
    collection: 'industry-pages',
    limit: 200,
    depth: 0,
  })

  if (industryPages.length === 0) {
    console.error('No industry pages found. Make sure industry pages exist in the database.')
    process.exit(1)
  }

  console.log(`\nFound ${industryPages.length} industry pages:`)
  for (const p of industryPages as any[]) {
    console.log(`  ${p.slug}  →  "${p.industryName}"`)
  }

  const indexed = (industryPages as any[]).map(p => ({
    id: p.id as number | string,
    slug: p.slug as string,
    name: p.industryName as string,
    kw: keywords(p.industryName),
  }))

  function bestMatch(title: string) {
    if (!title?.trim()) return null
    const tk = keywords(title)
    const titleLower = title.toLowerCase()

    type Candidate = { id: number | string; slug: string; name: string; score: number; position: number }
    let best: Candidate | null = null

    for (const p of indexed) {
      const score = jaccard(tk, p.kw)
      if (score <= 0) continue

      // Position tiebreaker: where does the industry's first keyword appear in the title?
      // Earlier position = stronger match (e.g. "Restaurant" beats "Catering" in "Restaurant & Catering")
      const firstKw = [...p.kw][0] ?? ''
      const position = firstKw ? titleLower.indexOf(firstKw) : -1

      const isBetter =
        !best ||
        score > best.score ||
        (score === best.score && position !== -1 && (best.position === -1 || position < best.position))

      if (isBetter) best = { id: p.id, slug: p.slug, name: p.name, score, position }
    }

    return best && best.score >= 0.15 ? best : null
  }

  // ── 2. Update Site Settings defaultDeliveryTypes ─────────────────────────
  console.log('\n── Site Settings ─────────────────────────────────────────────────────')
  const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
  const defaultTypes: any[] = (settings as any).defaultDeliveryTypes ?? []

  let settingsChanged = false
  const updatedDefaultTypes = defaultTypes.map((dt: any) => {
    const match = bestMatch(dt.title ?? '')
    if (match) {
      const alreadyLinked = dt.industryPage === match.id || dt.industryPage?.toString() === match.id?.toString()
      if (alreadyLinked) {
        console.log(`  [ok]       "${dt.title}" — already linked to "${match.name}"`)
        return dt
      }
      console.log(
        `  [linked]   "${dt.title}"  →  "${match.name}" (score ${match.score.toFixed(2)})`,
      )
      settingsChanged = true
      return { ...dt, industryPage: match.id }
    }
    console.log(`  [no match] "${dt.title}"`)
    return dt
  })

  if (settingsChanged) {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: { defaultDeliveryTypes: updatedDefaultTypes } as any,
    })
    console.log('  ✓ Saved Site Settings')
  } else {
    console.log('  (no changes needed)')
  }

  // ── 3. Update per-city deliveryType overrides ────────────────────────────
  console.log('\n── City Pages ────────────────────────────────────────────────────────')
  const { docs: cityPages } = await payload.find({
    collection: 'city-pages',
    limit: 2000,
    depth: 0,
  })

  let citiesUpdated = 0
  for (const city of cityPages as any[]) {
    if (!city.deliveryTypes?.length) continue

    let cityChanged = false
    const updatedTypes = city.deliveryTypes.map((dt: any) => {
      const match = bestMatch(dt.title ?? '')
      if (match) {
        const alreadyLinked = dt.industryPage === match.id || dt.industryPage?.toString() === match.id?.toString()
        if (alreadyLinked) return dt
        console.log(
          `  [${city.cityName}] "${dt.title}"  →  "${match.name}" (score ${match.score.toFixed(2)})`,
        )
        cityChanged = true
        return { ...dt, industryPage: match.id }
      }
      return dt
    })

    if (cityChanged) {
      await payload.update({
        collection: 'city-pages',
        id: city.id,
        data: { deliveryTypes: updatedTypes } as any,
      })
      citiesUpdated++
    }
  }

  if (citiesUpdated === 0) console.log('  (no city pages with custom delivery types needed updating)')
  else console.log(`  ✓ Updated ${citiesUpdated} city page(s)`)

  console.log('\n✅ Done. Review associations in the Payload admin and correct any mismatches.')
  process.exit(0)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})

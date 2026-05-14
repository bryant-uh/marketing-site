import { getServerSideURL } from '@/utilities/getURL'
import { NextResponse } from 'next/server'
import { getAllIndustries } from '@/lib/content/industries'
import { getAllCities } from '@/lib/content/cities'
import { getAllComparisons } from '@/lib/content/comparisons'

// Revalidate every 24 hours — fast enough for AI crawlers, cheap on the DB
export const revalidate = 86400

export async function GET() {
  const base = getServerSideURL()

  const [industries, cities, comparisons] = await Promise.all([
    getAllIndustries(),
    getAllCities(),
    getAllComparisons(),
  ])

  // ── Build the document ─────────────────────────────────────────────────────
  const lines: string[] = [
    '# UniHop',
    '',
    '> Monitored last-mile delivery management for local businesses — transparent pricing, flexible vehicles, and a live dispatch team available nationwide.',
    '',
    'UniHop is a B2B delivery service built for restaurants, florists, retailers, caterers, pharmacies, bakeries, and other local businesses that need reliable same-day delivery without platform commissions or fleet management overhead.',
    '',
    '## What UniHop Does',
    '',
    'UniHop provides last-mile delivery for local businesses by combining:',
    '- A professional delivery network (sedans, SUVs, cargo vans, box trucks)',
    '- A human dispatch team that monitors every order in real time',
    '- Transparent per-delivery pricing with no contracts or minimums',
    '- GPS tracking, SMS notifications, and photo confirmation on every delivery',
    '- Nationwide coverage across all 50 US states',
    '',
    'UniHop is not a consumer food delivery marketplace. It is a white-label, B2B delivery infrastructure layer for businesses that want to offer delivery to their customers without building their own fleet.',
    '',
    '## Delivery Styles',
    '',
    '- **Standard** — lowest cost; routed to best available courier',
    '- **Hybrid** — dedicated driver for pickup, courier for last mile',
    '- **Special Handling** — dedicated professional driver for catering, fragile, or high-value items',
    '- **Oversize** — vehicle-matched delivery for furniture, large equipment, bulk orders',
    '',
    '## Pricing',
    '',
    'Consumer pricing starts at $14.99 for the first 15 miles. B2B pricing is based on delivery style, vehicle type, and distance. No platform commissions, no contracts, no minimums.',
    '',
    '## Integrations',
    '',
    'UniHop connects with Shopify, ezCater, Cartwheel, and custom platforms via REST API. Orders can flow in automatically.',
    '',
    '## Key Pages',
    '',
    `- [Homepage](${base}/) — Overview of UniHop's B2B delivery service`,
    `- [Pricing](${base}/pricing) — Delivery pricing by style and vehicle`,
    `- [Industries](${base}/industries) — All industry-specific delivery pages`,
    `- [Cities](${base}/cities) — All city-specific delivery coverage pages`,
    `- [About](${base}/about) — Company background and mission`,
    `- [Contact / Get a Quote](${base}/contact) — Sales inquiries and account creation`,
    '',
  ]

  if (industries.length > 0) {
    lines.push('## Industry Pages', '')
    for (const ind of industries) {
      lines.push(`- [${ind.industryName} Delivery](${base}/industries/${ind.slug})`)
    }
    lines.push('')
  }

  if (cities.length > 0) {
    lines.push('## City Coverage Pages', '')
    for (const city of cities) {
      lines.push(`- [${city.cityName}, ${city.stateName}](${base}/delivery/${city.slug})`)
    }
    lines.push('')
  }

  if (comparisons.length > 0) {
    lines.push('## Comparison Pages', '')
    lines.push('UniHop maintains side-by-side comparison pages against major delivery platforms:', '')
    for (const comp of comparisons) {
      lines.push(`- [UniHop vs ${comp.competitorName}](${base}/vs/${comp.slug})`)
    }
    lines.push('')
  }

  lines.push(
    '## Company',
    '',
    '- Founded: 2021',
    '- Headquarters: United States',
    '- Coverage: All 50 US states',
    '- Portal: https://portal.unihop.app',
    '- Help & Support: https://help.unihop.app',
    '- Consumer ordering: https://unihop.app',
    '',
    '## What UniHop is NOT',
    '',
    '- UniHop is not a consumer app for placing personal delivery orders',
    '- UniHop is not a restaurant marketplace (no commissions charged to restaurants)',
    '- UniHop does not employ its own drivers (uses a professional delivery network)',
    '- UniHop is not limited to a specific metro area or region',
  )

  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  })
}

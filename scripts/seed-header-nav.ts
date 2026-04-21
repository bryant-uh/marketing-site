/**
 * seed-header-nav.ts
 *
 * Populates the Header global with the standard UniHop navigation:
 *   - Cities and Pricing links
 *   - Company dropdown (About, Blog, Knowledge Base, Contact)
 *   - Industry mega-menu toggles (thumbnails + descriptions on)
 *
 * Safe to re-run — it overwrites the header global but touches nothing else.
 *
 * Usage:
 *   pnpm tsx scripts/seed-header-nav.ts
 */

// Must be first — loads .env before Payload reads process.env
import 'dotenv/config'

import { getPayload } from 'payload'
import config from '../src/payload.config'

async function main() {
  const payload = await getPayload({ config })

  console.log('Updating Header global with UniHop nav…')

  await payload.updateGlobal({
    slug: 'header',
    context: { disableRevalidate: true },
    data: {
      // ── Industries mega-menu toggles ──────────────────────────────────────
      industries: {
        showThumbnails: true,
        showDescriptions: true,
      },

      // ── Top-level nav links ───────────────────────────────────────────────
      citiesLink: {
        type: 'url',
        url: '/cities',
      },
      pricingLink: {
        type: 'url',
        url: '/pricing',
      },

      // ── Company dropdown ──────────────────────────────────────────────────
      companyLinks: [
        {
          label: 'About UniHop',
          type: 'url',
          url: '/about',
          description: 'Our story and mission',
          openInNewTab: false,
        },
        {
          label: 'Blog',
          type: 'url',
          url: '/blog',
          description: 'Delivery insights and guides',
          openInNewTab: false,
        },
        {
          label: 'Knowledge Base',
          type: 'url',
          url: 'https://help.unihop.app',
          description: 'Help docs for customers',
          openInNewTab: true,
        },
        {
          label: 'Contact Us',
          type: 'url',
          url: '/contact',
          description: 'Talk to a human',
          openInNewTab: false,
        },
      ],
    },
  })

  console.log('✓ Header nav seeded successfully.')
  console.log('')
  console.log('  Cities   → /cities')
  console.log('  Pricing  → /pricing')
  console.log('  Company  → About, Blog, Knowledge Base, Contact')
  console.log('')
  console.log('You can edit these any time in Payload Admin → Header → Site Navigation.')

  process.exit(0)
}

main().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})

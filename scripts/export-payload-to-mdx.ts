/**
 * scripts/export-payload-to-mdx.ts
 *
 * One-shot migration: dump Payload content collections to file-based MDX
 * + data files. Run locally against a working Payload Postgres instance:
 *
 *   pnpm install
 *   pnpm export:payload
 *
 * Outputs:
 *   content/cities/<slug>.mdx
 *   content/industries/<slug>.mdx
 *   content/comparisons/<slug>.mdx
 *   data/testimonials.json
 *   public/images/cities/<slug>-hero.<ext>           (sharp-optimised)
 *   public/images/industries/<slug>-hero.<ext>
 *   public/images/industries/<slug>-thumb.<ext>
 *   public/images/testimonials/<id>-<kind>.<ext>
 *
 * Scope: Cities, Industries, Comparisons, Testimonials. Homepage / About /
 * SiteSettings / Header / Footer are one-offs and not handled here.
 */

import 'dotenv/config'
import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import sharp from 'sharp'
import TurndownService from 'turndown'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content')
const PUBLIC_IMG_DIR = path.join(ROOT, 'public', 'images')
const DATA_DIR = path.join(ROOT, 'data')
const PAYLOAD_MEDIA_DIR = path.join(ROOT, 'public', 'media')

const td = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  emDelimiter: '_',
  bulletListMarker: '-',
})
td.addRule('stripEmptyParagraphs', {
  filter: (node) => node.nodeName === 'P' && (node.textContent ?? '').trim() === '',
  replacement: () => '',
})

type MediaDoc = {
  id: string | number
  url?: string | null
  filename?: string | null
  alt?: string | null
  mimeType?: string | null
}

// Strip undefined, null, empty strings, and empty arrays/objects so the
// emitted YAML frontmatter doesn't have a forest of `field:` lines with
// nothing on the right.
function clean<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue
    if (typeof v === 'string' && v.trim() === '') continue
    if (Array.isArray(v)) {
      const arr = v
        .map((item) =>
          item && typeof item === 'object' && !Array.isArray(item)
            ? clean(item as Record<string, unknown>)
            : item,
        )
        .filter((item) => {
          if (item === undefined || item === null) return false
          if (typeof item === 'object' && !Array.isArray(item) && Object.keys(item).length === 0) {
            return false
          }
          return true
        })
      if (arr.length === 0) continue
      out[k] = arr
    } else if (typeof v === 'object') {
      const sub = clean(v as Record<string, unknown>)
      if (Object.keys(sub).length === 0) continue
      out[k] = sub
    } else {
      out[k] = v
    }
  }
  return out as T
}

function htmlToMd(html: string | null | undefined): string {
  if (!html) return ''
  // Treat as HTML if it contains tags; otherwise preserve as plain text.
  if (/<[a-z][\s\S]*>/i.test(html)) return td.turndown(html).trim()
  return html.trim()
}

async function loadImageBuffer(media: MediaDoc): Promise<Buffer | null> {
  const url = media.url ?? ''
  if (url.startsWith('/')) {
    const candidates = [
      path.join(ROOT, 'public', url.replace(/^\//, '')),
      media.filename ? path.join(PAYLOAD_MEDIA_DIR, media.filename) : null,
    ].filter(Boolean) as string[]
    for (const p of candidates) {
      try {
        return await fs.readFile(p)
      } catch {
        /* keep trying */
      }
    }
  }
  if (url.startsWith('http')) {
    const res = await fetch(url)
    if (res.ok) return Buffer.from(await res.arrayBuffer())
  }
  return null
}

async function optimiseImage(
  media: MediaDoc | null | undefined,
  subdir: string,
  basename: string,
): Promise<{ src: string; alt: string } | null> {
  if (!media || !media.url) return null
  const buf = await loadImageBuffer(media)
  if (!buf) {
    console.warn(`  ! Skipping image (${media.id}): could not read ${media.url}`)
    return null
  }
  const ext = (path.extname(media.filename || media.url) || '.jpg').toLowerCase()
  const outName = `${basename}${ext}`
  const outRel = `/images/${subdir}/${outName}`
  const outPath = path.join(PUBLIC_IMG_DIR, subdir, outName)
  await fs.mkdir(path.dirname(outPath), { recursive: true })

  let pipeline = sharp(buf).resize({ width: 2400, withoutEnlargement: true })
  if (ext === '.png') pipeline = pipeline.png({ compressionLevel: 9, palette: true })
  else if (ext === '.webp') pipeline = pipeline.webp({ quality: 82 })
  else pipeline = pipeline.jpeg({ quality: 82, mozjpeg: true })

  await fs.writeFile(outPath, await pipeline.toBuffer())
  return { src: outRel, alt: media.alt ?? '' }
}

function writeMdx(filepath: string, frontmatter: Record<string, unknown>, body: string) {
  return fs.writeFile(filepath, matter.stringify(body + '\n', frontmatter), 'utf8')
}

// ──────────────────────────────────────────────────────────────────────────
// Cities
// ──────────────────────────────────────────────────────────────────────────

async function exportCities(payload: Awaited<ReturnType<typeof getPayload>>) {
  console.log('\n→ Cities')
  const dir = path.join(CONTENT_DIR, 'cities')
  await fs.mkdir(dir, { recursive: true })

  const { docs } = await payload.find({ collection: 'city-pages', depth: 2, limit: 1000 })
  for (const c of docs as any[]) {
    const hero = await optimiseImage(c.heroImage, 'cities', `${c.slug}-hero`)

    const fm = clean({
      cityName: c.cityName,
      stateName: c.stateName,
      slug: c.slug,
      published: !!c.published,
      contentStatus: c.contentStatus,
      hero: {
        headline: c.hero?.headline,
        subheadline: c.hero?.subheadline,
        ctaType: c.hero?.ctaType,
        ctaText: c.hero?.ctaText,
        ctaLink: c.hero?.ctaLink,
        image: hero?.src,
        imageAlt: hero?.alt,
      },
      deliveryTypes: (c.deliveryTypes ?? [])
        .map((d: any) =>
          clean({
            industry: d.industryPage?.slug,
            title: d.title,
            description: d.description,
            icon: d.icon,
          }),
        )
        .filter((d: any) => d.industry),
      whyUniHop: c.whyUniHop && {
        headline: c.whyUniHop.headline,
        points: (c.whyUniHop.points ?? []).map((p: any) =>
          clean({ title: p.title, description: p.description, icon: p.icon }),
        ),
      },
      faqs: (c.faqs ?? []).map((f: any) => ({ question: f.question, answer: f.answer })),
      relatedIndustries: (c.relatedIndustries ?? [])
        .map((r: any) => r?.slug)
        .filter(Boolean),
      seo: {
        metaTitle: c.seo?.metaTitle,
        metaDescription: c.seo?.metaDescription,
      },
    })

    const body = htmlToMd(c.cityDescription)
    await writeMdx(path.join(dir, `${c.slug}.mdx`), fm, body)
    console.log(`  ✓ ${c.slug}`)
  }
  console.log(`  ${docs.length} cities exported`)
}

// ──────────────────────────────────────────────────────────────────────────
// Industries
// ──────────────────────────────────────────────────────────────────────────

async function exportIndustries(payload: Awaited<ReturnType<typeof getPayload>>) {
  console.log('\n→ Industries')
  const dir = path.join(CONTENT_DIR, 'industries')
  await fs.mkdir(dir, { recursive: true })

  const { docs } = await payload.find({ collection: 'industry-pages', depth: 2, limit: 1000 })
  for (const i of docs as any[]) {
    const hero = await optimiseImage(i.hero?.heroImage, 'industries', `${i.slug}-hero`)
    const thumb = await optimiseImage(i.thumbnailImage, 'industries', `${i.slug}-thumb`)

    const fm = clean({
      industryName: i.industryName,
      slug: i.slug,
      published: !!i.published,
      contentStatus: i.contentStatus,
      navOrder: i.navOrder,
      navTagline: i.navTagline,
      thumbnailImage: thumb?.src,
      thumbnailImageAlt: thumb?.alt,
      hero: {
        headline: i.hero?.headline,
        subheadline: i.hero?.subheadline,
        image: hero?.src,
        imageAlt: hero?.alt,
        ctaType: i.hero?.ctaType,
        ctaText: i.hero?.ctaText,
        ctaLink: i.hero?.ctaLink,
        secondaryCta:
          i.hero?.secondaryCta &&
          clean({
            ctaType: i.hero.secondaryCta.ctaType,
            ctaText: i.hero.secondaryCta.ctaText,
            ctaLink: i.hero.secondaryCta.ctaLink,
          }),
      },
      problem: i.problem && {
        headline: i.problem.headline,
        description: i.problem.description,
      },
      solution: i.solution && {
        headline: i.solution.headline,
        bridge: i.solution.bridge,
        steps: (i.solution.steps ?? []).map((s: any) =>
          clean({ stepNumber: s.stepNumber, title: s.title, description: s.description }),
        ),
      },
      differentiators: i.differentiators && {
        headline: i.differentiators.headline,
        points: (i.differentiators.points ?? []).map((p: any) =>
          clean({ title: p.title, description: p.description }),
        ),
      },
      socialProof:
        i.socialProof &&
        clean({
          stats: (i.socialProof.stats ?? []).map((s: any) =>
            clean({ value: s.value, label: s.label }),
          ),
          testimonial:
            i.socialProof.testimonial &&
            clean({
              quote: i.socialProof.testimonial.quote,
              author: i.socialProof.testimonial.author,
              company: i.socialProof.testimonial.company,
            }),
        }),
      faqs: (i.faqs ?? []).map((f: any) => ({ question: f.question, answer: f.answer })),
      finalCta:
        i.finalCta &&
        clean({
          headline: i.finalCta.headline,
          subheadline: i.finalCta.subheadline,
          ctaType: i.finalCta.ctaType,
          ctaText: i.finalCta.ctaText,
          ctaLink: i.finalCta.ctaLink,
        }),
      seo: {
        metaTitle: i.seo?.metaTitle,
        metaDescription: i.seo?.metaDescription,
      },
      relatedCities: (i.relatedCities ?? [])
        .map((r: any) => r?.slug)
        .filter(Boolean),
    })

    await writeMdx(path.join(dir, `${i.slug}.mdx`), fm, '')
    console.log(`  ✓ ${i.slug}`)
  }
  console.log(`  ${docs.length} industries exported`)
}

// ──────────────────────────────────────────────────────────────────────────
// Comparisons
// ──────────────────────────────────────────────────────────────────────────

async function exportComparisons(payload: Awaited<ReturnType<typeof getPayload>>) {
  console.log('\n→ Comparisons')
  const dir = path.join(CONTENT_DIR, 'comparisons')
  await fs.mkdir(dir, { recursive: true })

  const { docs } = await payload.find({
    collection: 'comparison-pages',
    depth: 1,
    limit: 1000,
  })
  for (const c of docs as any[]) {
    const fm = clean({
      competitorName: c.competitorName,
      slug: c.slug,
      published: !!c.published,
      contentStatus: c.contentStatus,
      hero: {
        headline: c.hero?.headline,
        subheadline: c.hero?.subheadline,
      },
      comparisonFeatures: (c.comparisonFeatures ?? []).map((f: any) =>
        clean({
          feature: f.feature,
          unihopValue: f.unihopValue,
          competitorValue: f.competitorValue,
        }),
      ),
      faqs: (c.faqs ?? []).map((f: any) => clean({ question: f.question, answer: f.answer })),
      finalCta:
        c.finalCta &&
        clean({
          headline: c.finalCta.headline,
          subheadline: c.finalCta.subheadline,
          ctaType: c.finalCta.ctaType,
          ctaText: c.finalCta.ctaText,
          ctaLink: c.finalCta.ctaLink,
        }),
      seo: {
        metaTitle: c.seo?.metaTitle,
        metaDescription: c.seo?.metaDescription,
      },
    })

    const body = htmlToMd(c.bodyContent)
    await writeMdx(path.join(dir, `${c.slug}.mdx`), fm, body)
    console.log(`  ✓ ${c.slug}`)
  }
  console.log(`  ${docs.length} comparisons exported`)
}

// ──────────────────────────────────────────────────────────────────────────
// Testimonials → data/testimonials.json
// Testimonials are referenced by tag (cityTag, industryTags), not rendered
// as their own pages, so they live as a single JSON file rather than one
// MDX file each.
// ──────────────────────────────────────────────────────────────────────────

async function exportTestimonials(payload: Awaited<ReturnType<typeof getPayload>>) {
  console.log('\n→ Testimonials')
  await fs.mkdir(DATA_DIR, { recursive: true })

  const { docs } = await payload.find({ collection: 'testimonials', depth: 1, limit: 5000 })
  const out: Record<string, unknown>[] = []
  for (const t of docs as any[]) {
    const logo = await optimiseImage(t.companyLogo, 'testimonials', `${t.id}-logo`)
    const photo = await optimiseImage(t.photo, 'testimonials', `${t.id}-photo`)
    out.push(
      clean({
        id: String(t.id),
        quote: t.quote,
        author: t.author,
        authorTitle: t.authorTitle,
        company: t.company,
        industryTags: t.industryTags ?? [],
        cityTag: t.cityTag,
        deliveryStyleTag: t.deliveryStyleTag ?? [],
        companyLogo: logo?.src,
        companyLogoAlt: logo?.alt,
        photo: photo?.src,
        photoAlt: photo?.alt,
        rating: t.rating,
        featured: !!t.featured,
      }),
    )
    console.log(`  ✓ ${t.author}`)
  }
  await fs.writeFile(
    path.join(DATA_DIR, 'testimonials.json'),
    JSON.stringify(out, null, 2) + '\n',
    'utf8',
  )
  console.log(`  ${out.length} testimonials exported`)
}

// ──────────────────────────────────────────────────────────────────────────

async function main() {
  console.log('Starting Payload → MDX export...')
  const payload = await getPayload({ config })

  await exportCities(payload)
  await exportIndustries(payload)
  await exportComparisons(payload)
  await exportTestimonials(payload)

  console.log('\nDone.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

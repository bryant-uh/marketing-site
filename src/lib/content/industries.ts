import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

// gray-matter/YAML parses unquoted dates (e.g. 2026-05-18) as JS Date objects.
// This preprocessor coerces them to ISO date strings so Zod's z.string() accepts them.
const dateString = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().split('T')[0] : v),
  z.string().optional(),
)

function coerceDate(v: unknown): string | undefined {
  if (v instanceof Date) return v.toISOString().split('T')[0]
  if (typeof v === 'string') return v
  return undefined
}

const CtaTypeSchema = z.enum(['signup', 'sales', 'shopper'])

const CtaGroupSchema = z.object({
  ctaType: CtaTypeSchema.optional(),
  ctaText: z.string().optional(),
  ctaLink: z.string().optional(),
})

const IndustrySchema = z.object({
  industryName: z.string(),
  slug: z.string(),
  published: z.boolean().default(false),
  contentStatus: z.string().optional(),
  dateModified: dateString,
  lastReviewedAt: dateString,
  navOrder: z.number().optional(),
  navTagline: z.string().optional(),
  thumbnailImage: z.string().optional(),
  thumbnailImageAlt: z.string().optional(),
  hero: z
    .object({
      headline: z.string().optional(),
      subheadline: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      ctaType: CtaTypeSchema.optional(),
      ctaText: z.string().optional(),
      ctaLink: z.string().optional(),
      secondaryCta: CtaGroupSchema.optional(),
    })
    .optional(),
  problem: z
    .object({
      headline: z.string().optional(),
      description: z.string().optional(),
    })
    .optional(),
  solution: z
    .object({
      headline: z.string().optional(),
      bridge: z.string().optional(),
      steps: z
        .array(
          z.object({
            stepNumber: z.number().optional(),
            title: z.string(),
            description: z.string(),
          }),
        )
        .optional(),
    })
    .optional(),
  differentiators: z
    .object({
      headline: z.string().optional(),
      points: z
        .array(z.object({ title: z.string(), description: z.string() }))
        .optional(),
    })
    .optional(),
  socialProof: z
    .object({
      stats: z
        .array(z.object({ value: z.string(), label: z.string() }))
        .optional(),
      testimonial: z
        .object({
          quote: z.string().optional(),
          author: z.string().optional(),
          company: z.string().optional(),
        })
        .optional(),
    })
    .optional(),
  faqs: z
    .array(z.object({ question: z.string(), answer: z.string() }))
    .optional(),
  finalCta: z
    .object({
      headline: z.string().optional(),
      subheadline: z.string().optional(),
      ctaType: CtaTypeSchema.optional(),
      ctaText: z.string().optional(),
      ctaLink: z.string().optional(),
    })
    .optional(),
  seo: z
    .object({
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
    })
    .optional(),
  relatedCities: z.array(z.string()).optional(),
  body: z.string().optional(),
  lastModified: z.string().optional(),
})

export type IndustryPage = z.infer<typeof IndustrySchema>

const DIR = path.join(process.cwd(), 'content/industries')

async function parseIndustry(file: string): Promise<IndustryPage> {
  const filePath = path.join(DIR, file)
  const [raw, stats] = await Promise.all([fs.readFile(filePath, 'utf8'), fs.stat(filePath)])
  const { data, content } = matter(raw)
  return IndustrySchema.parse({
    ...data,
    slug: file.replace(/\.mdx$/, ''),
    body: content.trim() || undefined,
    lastModified:
      coerceDate(data.dateModified) ??
      coerceDate(data.lastReviewedAt) ??
      stats.mtime.toISOString(),
  })
}

export async function getAllIndustries(): Promise<IndustryPage[]> {
  const files = (await fs.readdir(DIR)).filter((f) => f.endsWith('.mdx'))
  const all = await Promise.all(files.map(parseIndustry))
  return all
    .filter((i) => i.published)
    .sort((a, b) => {
      if (a.navOrder !== undefined && b.navOrder !== undefined)
        return a.navOrder - b.navOrder
      if (a.navOrder !== undefined) return -1
      if (b.navOrder !== undefined) return 1
      return a.industryName.localeCompare(b.industryName)
    })
}

export async function getIndustry(slug: string): Promise<IndustryPage | null> {
  try {
    return await parseIndustry(`${slug}.mdx`)
  } catch {
    return null
  }
}

export async function getIndustryMap(): Promise<Record<string, IndustryPage>> {
  const all = await getAllIndustries()
  return Object.fromEntries(all.map((i) => [i.slug, i]))
}

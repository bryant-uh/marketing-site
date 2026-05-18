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

// Same coercion for use in the loader's computed lastModified.
function coerceDate(v: unknown): string | undefined {
  if (v instanceof Date) return v.toISOString().split('T')[0]
  if (typeof v === 'string') return v
  return undefined
}

const CtaTypeSchema = z.enum(['signup', 'sales', 'shopper'])

const DeliveryTypeSchema = z.object({
  industry: z.string().optional(),
  title: z.string().optional(),
  description: z.string().optional(),
  icon: z.string().optional(),
})

const CitySchema = z.object({
  cityName: z.string(),
  stateName: z.string(),
  slug: z.string(),
  published: z.boolean().default(false),
  contentStatus: z.string().optional(),
  dateModified: dateString,
  lastReviewedAt: dateString,
  hero: z
    .object({
      headline: z.string().optional(),
      subheadline: z.string().optional(),
      ctaType: CtaTypeSchema.optional(),
      ctaText: z.string().optional(),
      ctaLink: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
    })
    .optional(),
  deliveryTypes: z.array(DeliveryTypeSchema).optional(),
  whyUniHop: z
    .object({
      headline: z.string().optional(),
      points: z
        .array(
          z.object({
            title: z.string(),
            description: z.string(),
            icon: z.string().optional(),
          }),
        )
        .optional(),
    })
    .optional(),
  faqs: z
    .array(z.object({ question: z.string(), answer: z.string() }))
    .optional(),
  relatedIndustries: z.array(z.string()).optional(),
  seo: z
    .object({
      metaTitle: z.string().optional(),
      metaDescription: z.string().optional(),
    })
    .optional(),
  body: z.string().optional(),
  lastModified: z.string().optional(),
})

export type CityPage = z.infer<typeof CitySchema>

const DIR = path.join(process.cwd(), 'content/cities')

async function parseCity(file: string): Promise<CityPage> {
  const filePath = path.join(DIR, file)
  const [raw, stats] = await Promise.all([fs.readFile(filePath, 'utf8'), fs.stat(filePath)])
  const { data, content } = matter(raw)
  return CitySchema.parse({
    ...data,
    slug: file.replace(/\.mdx$/, ''),
    body: content.trim() || undefined,
    lastModified:
      coerceDate(data.dateModified) ??
      coerceDate(data.lastReviewedAt) ??
      stats.mtime.toISOString(),
  })
}

export async function getCity(slug: string): Promise<CityPage | null> {
  try {
    return await parseCity(`${slug}.mdx`)
  } catch {
    return null
  }
}

export async function getAllCities(): Promise<CityPage[]> {
  const files = (await fs.readdir(DIR)).filter((f) => f.endsWith('.mdx'))
  const all = await Promise.all(files.map(parseCity))
  return all
    .filter((c) => c.published)
    .sort((a, b) => {
      const stateComp = a.stateName.localeCompare(b.stateName)
      return stateComp !== 0 ? stateComp : a.cityName.localeCompare(b.cityName)
    })
}

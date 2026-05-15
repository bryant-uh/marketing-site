import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const CtaTypeSchema = z.enum(['signup', 'sales', 'shopper'])

const ComparisonSchema = z.object({
  competitorName: z.string(),
  slug: z.string(),
  published: z.boolean().default(false),
  contentStatus: z.string().optional(),
  dateModified: z.string().optional(),
  lastReviewedAt: z.string().optional(),
  hero: z
    .object({
      headline: z.string().optional(),
      subheadline: z.string().optional(),
    })
    .optional(),
  comparisonFeatures: z
    .array(
      z.object({
        feature: z.string().optional(),
        unihopValue: z.string().optional(),
        competitorValue: z.string().optional(),
      }),
    )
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
  body: z.string().optional(),
  lastModified: z.string().optional(),
})

export type ComparisonPage = z.infer<typeof ComparisonSchema>

const DIR = path.join(process.cwd(), 'content/comparisons')

async function parseComparison(file: string): Promise<ComparisonPage> {
  const filePath = path.join(DIR, file)
  const [raw, stats] = await Promise.all([fs.readFile(filePath, 'utf8'), fs.stat(filePath)])
  const { data, content } = matter(raw)
  return ComparisonSchema.parse({
    ...data,
    slug: file.replace(/\.mdx$/, ''),
    body: content.trim() || undefined,
    lastModified: data.dateModified ?? data.lastReviewedAt ?? stats.mtime.toISOString(),
  })
}

export async function getComparison(slug: string): Promise<ComparisonPage | null> {
  try {
    return await parseComparison(`${slug}.mdx`)
  } catch {
    return null
  }
}

export async function getAllComparisons(): Promise<ComparisonPage[]> {
  const files = (await fs.readdir(DIR)).filter((f) => f.endsWith('.mdx'))
  const all = await Promise.all(files.map(parseComparison))
  return all.filter((c) => c.published)
}

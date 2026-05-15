import fs from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import { z } from 'zod'

const TestimonialSchema = z.object({
  slug: z.string(),
  quote: z.string(),
  author: z.string(),
  authorTitle: z.string().optional(),
  company: z.string().optional(),
  photo: z.string().optional(),
  cityTag: z.string().optional(),
  industryTags: z.array(z.string()).optional().default([]),
  deliveryStyleTags: z.array(z.string()).optional().default([]),
  rating: z.number().optional(),
  featured: z.boolean().default(false),
  lastModified: z.string().optional(),
})

export type Testimonial = z.infer<typeof TestimonialSchema>

const DIR = path.join(process.cwd(), 'content/testimonials')

async function parseTestimonial(file: string): Promise<Testimonial> {
  const filePath = path.join(DIR, file)
  const [raw, stats] = await Promise.all([fs.readFile(filePath, 'utf8'), fs.stat(filePath)])
  const { data } = matter(raw)
  return TestimonialSchema.parse({
    ...data,
    slug: file.replace(/\.mdx$/, ''),
    lastModified: stats.mtime.toISOString(),
  })
}

export async function getAllTestimonials(): Promise<Testimonial[]> {
  const files = (await fs.readdir(DIR)).filter((f) => f.endsWith('.mdx'))
  return Promise.all(files.map(parseTestimonial))
}

export async function getTestimonialsForCity(cityName: string): Promise<Testimonial[]> {
  const all = await getAllTestimonials()
  const matches = all.filter(
    (t) => t.cityTag && t.cityTag.toLowerCase() === cityName.toLowerCase(),
  )
  return matches.length > 0 ? matches : all.filter((t) => t.featured)
}

export async function getTestimonialsForIndustry(industrySlug: string): Promise<Testimonial[]> {
  const all = await getAllTestimonials()
  // industryTags use the short form ("restaurant", "catering"). Match against
  // the industry slug which uses the full form ("restaurant-delivery").
  const matches = all.filter((t) =>
    t.industryTags?.some((tag) => industrySlug === tag || industrySlug.startsWith(tag)),
  )
  return matches.length > 0 ? matches : all.filter((t) => t.featured)
}

export async function getTestimonialBySlug(slug: string): Promise<Testimonial | null> {
  try {
    return await parseTestimonial(`${slug}.mdx`)
  } catch {
    return null
  }
}

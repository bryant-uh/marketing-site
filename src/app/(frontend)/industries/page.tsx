import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
  Utensils,
  ChefHat,
  Flower2,
  ShoppingBag,
  Cookie,
  ShoppingCart,
  Sofa,
  Pill,
  Package,
  type LucideIcon,
} from 'lucide-react'

import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Industries We Serve — UniHop Last-Mile Delivery',
  description:
    'UniHop provides monitored last-mile delivery for restaurants, florists, retailers, pharmacies, caterers, and more. Find your industry and see how it works.',
}

// Fallback icon map keyed by slug — used when no hero image is set
const industryIcons: Record<string, LucideIcon> = {
  'restaurant-delivery': Utensils,
  'catering-delivery': ChefHat,
  'florist-delivery': Flower2,
  'floral-delivery': Flower2,
  'retail-delivery': ShoppingBag,
  'bakery-delivery': Cookie,
  'grocery-delivery': ShoppingCart,
  'furniture-delivery': Sofa,
  'pharmacy-delivery': Pill,
  'meal-prep-delivery': Package,
  'healthcare-delivery': Pill,
}

const defaultIcon = Package

type MediaDoc = {
  url?: string
  filename?: string
  alt?: string
  width?: number
  height?: number
  sizes?: {
    thumbnail?: { url?: string; filename?: string }
    medium?: { url?: string; filename?: string }
    [key: string]: { url?: string; filename?: string } | undefined
  }
} | null

/** Resolve the best image URL for a media doc.
 *  Prefers the named size if available, falls back to full-size url,
 *  then to /media/{filename} as a last resort. */
function resolveMediaUrl(doc: MediaDoc, preferredSize?: string): string | null {
  if (!doc) return null
  if (preferredSize && doc.sizes?.[preferredSize]?.url) return doc.sizes[preferredSize]!.url!
  if (preferredSize && doc.sizes?.[preferredSize]?.filename) return `/media/${doc.sizes[preferredSize]!.filename}`
  if (doc.url) return doc.url
  if (doc.filename) return `/media/${doc.filename}`
  return null
}

type IndustryDoc = {
  id: string
  industryName: string
  slug: string
  thumbnailImage?: MediaDoc
  hero?: {
    headline?: string
    subheadline?: string
    heroImage?: MediaDoc
  }
  problem?: {
    headline?: string
    description?: string
  }
}

async function getIndustries(): Promise<IndustryDoc[]> {
  const payload = await getPayload({ config })
  // No `select` — Payload's depth resolution for upload/relationship fields only
  // works reliably when the full document is returned. Selecting specific fields
  // can suppress depth population, leaving the field as a bare ID.
  const result = await payload.find({
    collection: 'industry-pages',
    where: { published: { equals: true } },
    depth: 1,
    limit: 100,
    sort: 'industryName',
  })
  return result.docs as unknown as IndustryDoc[]
}

export default async function IndustriesIndexPage() {
  const industries = await getIndustries()

  return (
    <>
      {/* ── Hero ── */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-3xl text-center">
          <AnimateOnScroll>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">
              Every industry, covered
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              Delivery Built for How Your Business Works
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Whether you're running a restaurant, a floral shop, or a furniture showroom — UniHop
              has a delivery style designed for your specific needs.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Industry card grid ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="mx-auto max-w-6xl">

          {industries.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {industries.map((industry, i) => {
                const Icon = industryIcons[industry.slug] ?? defaultIcon
                // Priority: thumbnailImage → hero.heroImage → Lucide icon fallback
                // Use 'medium' (900px) size for card grid — Payload generates this automatically.
                const imgDoc = industry.thumbnailImage ?? industry.hero?.heroImage ?? null
                const imageUrl = resolveMediaUrl(imgDoc, 'medium')
                const imageAlt = imgDoc?.alt ?? industry.industryName
                const description =
                  industry.hero?.subheadline ?? industry.problem?.description ?? null

                return (
                  <AnimateOnScroll key={industry.id} delay={i * 60}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="group flex flex-col rounded-2xl border border-gray-200 bg-white overflow-hidden hover:border-[var(--color-uh-blue)]/40 hover:shadow-lg transition-all duration-200 h-full"
                    >
                      {/* Image or icon area */}
                      <div className="relative h-40 bg-[var(--color-uh-blue)]/5 overflow-hidden">
                        {imageUrl ? (
                          <Image
                            src={imageUrl}
                            alt={imageAlt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Icon className="h-16 w-16 text-[var(--color-uh-blue)]/20 group-hover:text-[var(--color-uh-blue)]/40 transition-colors duration-200" />
                          </div>
                        )}
                        {/* Gradient overlay on images */}
                        {imageUrl && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        )}
                      </div>

                      {/* Card body */}
                      <div className="flex flex-col flex-1 p-5">
                        <h2 className="text-base font-bold text-[var(--color-uh-blue)] group-hover:text-[var(--color-uh-blue)] leading-snug mb-2">
                          {industry.industryName}
                        </h2>
                        {description && (
                          <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 flex-1">
                            {description}
                          </p>
                        )}
                        <div className="mt-4 text-sm font-semibold text-[var(--color-uh-orange)] group-hover:underline">
                          Learn more →
                        </div>
                      </div>
                    </Link>
                  </AnimateOnScroll>
                )
              })}
            </div>
          ) : (
            /* Placeholder if no industries are published yet */
            <div className="text-center py-16 text-gray-400">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">Industry pages coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Don't see your industry? ── */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <AnimateOnScroll>
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-3">
              Don't see your industry?
            </h2>
            <p className="text-gray-600 mb-6">
              UniHop handles virtually any type of local business delivery. If your industry isn't
              listed, we almost certainly still serve you — reach out and we'll walk you through how
              it works.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-white hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                Talk to Sales
              </Link>
              <a
                href="https://portal.unihop.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-all"
              >
                Create Account
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}

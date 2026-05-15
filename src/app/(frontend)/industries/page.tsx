import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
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
import { CtaButton } from '@/components/marketing/CtaButton'
import { getAllIndustries } from '@/lib/content/industries'
import { PORTAL_REGISTER_URL } from '@/config/siteUrls'

export const metadata: Metadata = {
  title: 'Industries We Serve — UniHop Last-Mile Delivery',
  description:
    'UniHop provides monitored last-mile delivery for restaurants, florists, retailers, pharmacies, caterers, and more. Find your industry and see how it works.',
}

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

export default async function IndustriesIndexPage() {
  const industries = await getAllIndustries()

  return (
    <>
      {/* ── Hero ── */}
      <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-3xl text-center">
          <AnimateOnScroll>
            <p className="uh-eyebrow mb-3">Every industry, covered</p>
            <h1 className="uh-h1 mb-4">Delivery Built for How Your Business Works</h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto">
              Whether you&apos;re running a restaurant, a floral shop, or a furniture showroom — UniHop
              has a delivery style designed for your specific needs.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Industry card grid ── */}
      <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
        <div className="mx-auto max-w-6xl">
          {industries.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {industries.map((industry, i) => {
                const Icon = industryIcons[industry.slug] ?? Package
                const imageUrl = industry.thumbnailImage ?? null
                const imageAlt = industry.thumbnailImageAlt ?? industry.industryName
                const description =
                  industry.hero?.subheadline ?? industry.problem?.description ?? null

                return (
                  <AnimateOnScroll key={industry.slug} delay={i * 60}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="group flex flex-col rounded-2xl border border-gray-200 bg-white overflow-hidden hover:border-[var(--color-uh-blue)]/40 hover:shadow-lg transition-all duration-200 h-full"
                    >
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
                        {imageUrl && (
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        )}
                      </div>

                      <div className="flex flex-col flex-1 p-5">
                        <h2 className="text-base font-bold text-[var(--color-uh-blue)] leading-snug mb-2">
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
            <div className="text-center py-16 text-gray-400">
              <Package className="h-12 w-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium">Industry pages coming soon.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Don't see your industry? ── */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-3xl text-center">
          <AnimateOnScroll>
            <p className="uh-eyebrow mb-2">Not finding your vertical?</p>
            <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-3">Don&apos;t see your industry?</h2>
            <p className="text-gray-600 mb-6">
              UniHop handles virtually any type of local business delivery. If your industry isn&apos;t
              listed, we almost certainly still serve you — reach out and we&apos;ll walk you through how
              it works.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <CtaButton text="Talk to Sales" href="/contact#quote-form" />
              <CtaButton
                text="Create Account"
                href={PORTAL_REGISTER_URL}
                variant="secondary"
              />
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}

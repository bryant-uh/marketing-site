import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import {
  Utensils, ChefHat, Flower2, ShoppingBag, Cookie,
  ShoppingCart, Sofa, Pill, type LucideIcon,
} from 'lucide-react'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { getServerSideURL } from '@/utilities/getURL'

type Args = {
  params: Promise<{ slug: string }>
}

// Icon lookup so Related Industries cards get their icon
const industryIcons: Record<string, LucideIcon> = {
  'restaurant-delivery': Utensils,
  'catering-delivery': ChefHat,
  'florist-delivery': Flower2,
  'retail-delivery': ShoppingBag,
  'bakery-delivery': Cookie,
  'grocery-delivery': ShoppingCart,
  'furniture-delivery': Sofa,
  'pharmacy-delivery': Pill,
}

async function getCityPage(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'city-pages',
    where: { slug: { equals: slug }, published: { equals: true } },
    limit: 1,
  })
  return result.docs[0] ?? null
}

async function getSiteSettings() {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-settings' })
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getCityPage(slug)
  if (!page) return {}

  const title = page.seo?.metaTitle ?? `Same-Day Delivery in ${page.cityName}, ${page.stateName} | UniHop`
  const description =
    page.seo?.metaDescription ??
    `Reliable same-day delivery for ${page.cityName} businesses. Dedicated drivers, real-time tracking, 24/7 availability.`

  return {
    title,
    description,
    alternates: { canonical: `${getServerSideURL()}/business/delivery/${slug}` },
    openGraph: { title, description },
  }
}

export default async function CityPage({ params }: Args) {
  const { slug } = await params
  const [page, settings] = await Promise.all([getCityPage(slug), getSiteSettings()])
  if (!page) notFound()

  const deliveryTypes =
    page.deliveryTypes && page.deliveryTypes.length > 0
      ? page.deliveryTypes
      : (settings?.defaultDeliveryTypes ?? [])

  const faqs =
    page.faqs && page.faqs.length > 0
      ? page.faqs
      : (settings?.defaultCityFaqs ?? [])

  const ctaText = settings?.defaultCtaText ?? 'Get a Free Quote'
  const ctaLink = settings?.defaultCtaLink ?? '/business/contact'

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'UniHop',
    description: `Same-day delivery service in ${page.cityName}, ${page.stateName}`,
    areaServed: { '@type': 'City', name: page.cityName },
    url: `${getServerSideURL()}/business/delivery/${slug}`,
  }

  const relatedIndustries = (page.relatedIndustries as any[] | undefined) ?? []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="uh-hero-gradient relative overflow-hidden text-white py-20 px-4">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="uh-fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-uh-green)]" />
            </span>
            {page.stateName} Coverage
          </div>
          <h1 className="uh-fade-up-1 text-4xl font-bold md:text-5xl mb-4">
            {page.hero?.headline ?? `Same-Day Delivery in ${page.cityName}, ${page.stateName}`}
          </h1>
          {page.hero?.subheadline && (
            <p className="uh-fade-up-2 text-lg text-white/80 mb-8 max-w-2xl mx-auto">{page.hero.subheadline}</p>
          )}
          <div className="uh-fade-up-3">
            <CtaButton text={page.hero?.ctaText ?? ctaText} href={page.hero?.ctaLink ?? ctaLink} />
          </div>
        </div>
      </section>

      {/* ── City Description ── */}
      {page.cityDescription && (
        <section className="py-16 px-4">
          <div
            className="mx-auto max-w-3xl prose prose-lg"
            dangerouslySetInnerHTML={{ __html: page.cityDescription as string }}
          />
        </section>
      )}

      {/* ── Delivery Types ── */}
      {deliveryTypes.length > 0 && (
        <section className="bg-gray-50 py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">What we deliver</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
                Delivery Services in {page.cityName}
              </h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {deliveryTypes.map((dt: any, i: number) => (
                <AnimateOnScroll key={i} delay={i * 60}>
                  <div className="uh-lift rounded-xl bg-white p-6 shadow-sm border border-gray-100 h-full">
                    <h3 className="font-semibold text-[var(--color-uh-blue)] mb-2">{dt.title}</h3>
                    <p className="text-sm text-gray-600">{dt.description}</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Why UniHop ── */}
      {page.whyUniHop?.points && page.whyUniHop.points.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">Why UniHop</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
                {page.whyUniHop.headline ?? 'Why Local Businesses Choose UniHop'}
              </h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2">
              {page.whyUniHop.points.map((point: any, i: number) => (
                <AnimateOnScroll key={i} delay={i * 80}>
                  <div className="flex gap-4">
                    <div className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[var(--color-uh-green)]" />
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{point.title}</h3>
                      <p className="text-sm text-gray-600">{point.description}</p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonial ── */}
      {page.testimonial?.quote && (
        <section className="bg-[var(--color-uh-blue-dark)] text-white py-16 px-4">
          <AnimateOnScroll className="mx-auto max-w-2xl text-center">
            <blockquote className="text-xl italic mb-4">&ldquo;{page.testimonial.quote}&rdquo;</blockquote>
            <cite className="not-italic text-sm text-white/70">
              — {page.testimonial.author}
              {page.testimonial.company && `, ${page.testimonial.company}`}
            </cite>
          </AnimateOnScroll>
        </section>
      )}

      {/* ── Related Industries ── */}
      {relatedIndustries.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">Industries we serve</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-2">
                Delivery by Industry in {page.cityName}
              </h2>
              <p className="text-gray-600">
                Industry-specific delivery solutions for {page.cityName} businesses.
              </p>
            </AnimateOnScroll>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedIndustries.map((ind: any, i: number) => {
                const indSlug = ind.slug ?? ind
                const indName = ind.industryName ?? ind
                const Icon = industryIcons[indSlug]
                return (
                  <AnimateOnScroll key={i} delay={i * 60}>
                    <Link
                      href={`/industries/${indSlug}`}
                      className="uh-lift group block rounded-xl bg-white p-5 shadow-sm border border-gray-100 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full"
                    >
                      {Icon && <Icon className="h-6 w-6 text-[var(--color-uh-orange)] mb-3" />}
                      <h3 className="font-semibold text-[var(--color-uh-blue)] mb-1">{indName}</h3>
                      <p className="text-sm text-gray-500 mb-3">
                        Same-day delivery solutions for {indName.toLowerCase()} businesses in {page.cityName}.
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-uh-blue)] opacity-0 group-hover:opacity-100 transition-opacity">
                        Learn more →
                      </span>
                    </Link>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {faqs.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-8">
                Frequently Asked Questions
              </h2>
            </AnimateOnScroll>
            <FaqAccordion faqs={faqs} pageUrl={`/delivery/${slug}`} />
          </div>
        </section>
      )}

      {/* ── Bottom CTA ── */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold mb-4">
            Ready to simplify delivery in {page.cityName}?
          </h2>
          <p className="text-white/80 mb-6">No contracts. No minimums. Pay per delivery.</p>
          <CtaButton text={ctaText} href={ctaLink} />
        </AnimateOnScroll>
      </section>
    </>
  )
}

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'city-pages',
    where: { published: { equals: true } },
    limit: 1000,
    select: { slug: true },
  })
  return result.docs.map((doc) => ({ slug: doc.slug }))
}

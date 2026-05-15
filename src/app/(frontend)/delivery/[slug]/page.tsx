import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Utensils, ChefHat, Flower2, ShoppingBag, Cookie,
  ShoppingCart, Sofa, Pill, Package, Truck, UtensilsCrossed,
  Bike, Box, Gift, Eye, FileCheck, Palette, ShieldCheck,
  Clock, MapPin, Headset, Users, Zap, BarChart3, Heart,
  Route, MessageSquare,
  type LucideIcon,
} from 'lucide-react'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { AnimatedCounter } from '@/components/marketing/AnimatedCounter'
import { getServerSideURL } from '@/utilities/getURL'
import { getCity, getAllCities } from '@/lib/content/cities'
import { getIndustryMap } from '@/lib/content/industries'
import { getTestimonialsForCity } from '@/lib/content/testimonials'
import { resolveCta, trustStats, defaultDeliveryTypes, defaultCityFaqs } from '../../../../../content/site'

type Args = {
  params: Promise<{ slug: string }>
}

// Icon lookup for delivery style cards.
const deliveryTypeIcons: Record<string, LucideIcon> = {
  utensils: Utensils,
  'chef-hat': ChefHat,
  flower: Flower2,
  'shopping-bag': ShoppingBag,
  cookie: Cookie,
  'shopping-cart': ShoppingCart,
  sofa: Sofa,
  pill: Pill,
  package: Package,
  truck: Truck,
  'utensils-crossed': UtensilsCrossed,
  bike: Bike,
  box: Box,
  gift: Gift,
}

// Icon lookup for Why UniHop points
const whyIcons: Record<string, LucideIcon> = {
  eye: Eye,
  'file-check': FileCheck,
  palette: Palette,
  'shield-check': ShieldCheck,
  clock: Clock,
  'map-pin': MapPin,
  headset: Headset,
  users: Users,
  zap: Zap,
  'bar-chart': BarChart3,
  heart: Heart,
  truck: Truck,
  package: Package,
  route: Route,
  'message-square': MessageSquare,
}

// Icon lookup for Related Industries cards (slug → icon fallback)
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
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getCity(slug)
  if (!page) return {}

  const title =
    page.seo?.metaTitle ??
    `Same-Day Delivery in ${page.cityName}, ${page.stateName} | UniHop`
  const description =
    page.seo?.metaDescription ??
    `Reliable same-day delivery for ${page.cityName} businesses. Dispatch team monitoring every order. No contracts, no minimums.`

  return {
    title,
    description,
    alternates: { canonical: `${getServerSideURL()}/delivery/${slug}` },
    openGraph: { title, description },
  }
}

export default async function CityPage({ params }: Args) {
  const { slug } = await params

  const [page, industryMap] = await Promise.all([
    getCity(slug),
    getIndustryMap(),
  ])

  if (!page) notFound()

  const cityTestimonials = await getTestimonialsForCity(page.cityName)
  const testimonial = cityTestimonials[0] ?? null

  const deliveryTypes =
    page.deliveryTypes && page.deliveryTypes.length > 0
      ? page.deliveryTypes
      : defaultDeliveryTypes

  const faqs =
    page.faqs && page.faqs.length > 0
      ? page.faqs
      : defaultCityFaqs

  const bottomCta = resolveCta('sales')

  const heroImageUrl = page.hero?.image ?? null

  // Grid column count: 4→2×2, 3→3col, 5+→3×n
  const dtCount = deliveryTypes.length
  const dtGrid =
    dtCount === 4 ? 'sm:grid-cols-2 lg:grid-cols-4'
    : dtCount === 3 ? 'sm:grid-cols-3'
    : dtCount >= 5 ? 'sm:grid-cols-2 lg:grid-cols-3'
    : 'sm:grid-cols-2'

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'UniHop',
    description: `Same-day delivery service in ${page.cityName}, ${page.stateName}`,
    areaServed: {
      '@type': 'City',
      name: page.cityName,
      containedInPlace: {
        '@type': 'State',
        name: page.stateName,
      },
    },
    url: `${getServerSideURL()}/delivery/${slug}`,
    priceRange: '$$',
  }

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.hero?.headline ?? `Same-Day Delivery in ${page.cityName}, ${page.stateName}`,
    description: page.seo?.metaDescription,
    url: `${getServerSideURL()}/delivery/${slug}`,
    dateModified: page.lastModified,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: getServerSideURL() },
      { '@type': 'ListItem', position: 2, name: 'Cities', item: `${getServerSideURL()}/cities` },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${page.cityName}, ${page.stateName}`,
        item: `${getServerSideURL()}/delivery/${slug}`,
      },
    ],
  }

  const relatedIndustrySlugs = page.relatedIndustries ?? []
  const heroCta = resolveCta(page.hero?.ctaType, page.hero?.ctaText, page.hero?.ctaLink)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="uh-hero-gradient relative overflow-hidden text-white">
        {heroImageUrl && (
          <div className="absolute inset-0">
            <Image
              src={heroImageUrl}
              alt={page.hero?.imageAlt ?? `Delivery in ${page.cityName}`}
              fill
              className="object-cover opacity-45"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-uh-blue)]/45 via-[var(--color-uh-blue)]/60 to-[var(--color-uh-blue)]/78" />
          </div>
        )}
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center py-20 px-4">
          <div className="uh-fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-uh-green)]" />
            </span>
            {page.stateName} Coverage
          </div>
          <h1 className="uh-fade-up-1 uh-h1 mb-4">
            {page.hero?.headline ?? `Same-Day Delivery in ${page.cityName}, ${page.stateName}`}
          </h1>
          {page.hero?.subheadline && (
            <p className="uh-fade-up-2 text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              {page.hero.subheadline}
            </p>
          )}
          <div className="uh-fade-up-3">
            <CtaButton text={heroCta.text} href={heroCta.href} />
          </div>
        </div>
      </section>

      {/* ── Trust Stats Bar ── */}
      {trustStats.length > 0 && (
        <section className="bg-[var(--color-uh-blue)] py-8 px-4">
          <div
            className={`mx-auto max-w-4xl grid gap-6 grid-cols-2 ${trustStats.length >= 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'}`}
          >
            {trustStats.map((stat, i) => (
              <AnimatedCounter key={i} value={stat.value} label={stat.label} />
            ))}
          </div>
        </section>
      )}

      {/* ── City Description ── */}
      {page.body && (
        <section className="py-20 px-4">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll className="mb-6">
              <p className="uh-eyebrow">Delivery in {page.cityName}</p>
            </AnimateOnScroll>
            <div className="prose prose-base max-w-none text-gray-600 [&>p]:mb-4 [&>p]:leading-relaxed [&_a]:text-[var(--color-uh-blue)] [&_a]:underline [&_a]:underline-offset-2">
              {page.body.split(/\n\n+/).map((paragraph, i) => (
                <p key={i}>{paragraph.trim()}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Delivery Types ── */}
      {deliveryTypes.length > 0 && (
        <section className="bg-[var(--color-uh-cream)] py-20 px-4">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="uh-eyebrow mb-3">What we deliver</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                Delivery Services in {page.cityName}
              </h2>
            </AnimateOnScroll>
            <div className={`grid gap-6 ${dtGrid}`}>
              {deliveryTypes.map((dt, i) => {
                const indData = dt.industry ? industryMap[dt.industry] : null
                const displayTitle = dt.title?.trim() || indData?.industryName || ''
                const displayDesc =
                  dt.description?.trim() ||
                  indData?.hero?.subheadline ||
                  indData?.problem?.description ||
                  ''
                const Icon =
                  dt.icon
                    ? deliveryTypeIcons[dt.icon]
                    : indData
                      ? industryIcons[indData.slug]
                      : null
                const thumbUrl = indData?.thumbnailImage ?? null
                const thumbAlt = indData?.thumbnailImageAlt ?? displayTitle
                const href = indData ? `/industries/${indData.slug}` : null
                const cardClass =
                  'uh-lift group flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full overflow-hidden'
                const cardContent = (
                  <>
                    {thumbUrl && (
                      <div className="relative h-36 w-full overflow-hidden shrink-0">
                        <Image
                          src={thumbUrl}
                          alt={thumbAlt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      </div>
                    )}
                    <div className="flex flex-col p-6">
                      {!thumbUrl && Icon && (
                        <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-uh-orange)]/10">
                          <Icon className="h-5 w-5 text-[var(--color-uh-orange)]" />
                        </div>
                      )}
                      <h3 className="font-semibold text-[var(--color-uh-blue)] mb-2">
                        {displayTitle}
                      </h3>
                      <p className="text-sm text-gray-600">{displayDesc}</p>
                      {href && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-uh-blue)] mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          Learn more →
                        </span>
                      )}
                    </div>
                  </>
                )
                return (
                  <AnimateOnScroll key={i} delay={i * 60}>
                    {href ? (
                      <Link href={href} className={cardClass}>
                        {cardContent}
                      </Link>
                    ) : (
                      <div className={cardClass}>{cardContent}</div>
                    )}
                  </AnimateOnScroll>
                )
              })}
            </div>
            <AnimateOnScroll className="mt-10 text-center">
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-colors"
              >
                Browse all industries we serve →
              </Link>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* ── Why UniHop ── */}
      {page.whyUniHop?.points && page.whyUniHop.points.length > 0 && (
        <section className="py-20 px-4">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="uh-eyebrow mb-3">Why UniHop</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                {page.whyUniHop.headline ?? 'Why Local Businesses Choose UniHop'}
              </h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2">
              {page.whyUniHop.points.map((point, i) => {
                const Icon = point.icon ? whyIcons[point.icon] : null
                return (
                  <AnimateOnScroll key={i} delay={i * 80}>
                    <div className="flex gap-4">
                      <div className="mt-0.5 shrink-0">
                        {Icon ? (
                          <div className="h-10 w-10 rounded-lg bg-[var(--color-uh-green)]/10 flex items-center justify-center">
                            <Icon className="h-5 w-5 text-[var(--color-uh-green)]" />
                          </div>
                        ) : (
                          <div className="mt-1 h-5 w-5 rounded-full bg-[var(--color-uh-green)]" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{point.title}</h3>
                        <p className="text-sm text-gray-600">{point.description}</p>
                      </div>
                    </div>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Testimonial ── */}
      {testimonial && (
        <section className="bg-[var(--color-uh-blue)] text-white py-20 px-4">
          <AnimateOnScroll className="mx-auto max-w-2xl text-center">
            {testimonial.photo && (
              <div className="mx-auto mb-6 h-16 w-16 rounded-full overflow-hidden border-2 border-white/20">
                <Image
                  src={testimonial.photo}
                  alt={testimonial.author}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <blockquote className="text-xl italic mb-4">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <cite className="not-italic text-sm text-white/70">
              — {testimonial.author}
              {testimonial.authorTitle && `, ${testimonial.authorTitle}`}
              {testimonial.company && ` · ${testimonial.company}`}
            </cite>
          </AnimateOnScroll>
        </section>
      )}

      {/* ── Related Industries ── */}
      {relatedIndustrySlugs.length > 0 && (
        <section className="py-20 px-4">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="mb-10">
              <p className="uh-eyebrow mb-3">Industries we serve</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-2">
                Delivery by Industry in {page.cityName}
              </h2>
              <p className="text-gray-600">
                Industry-specific delivery for {page.cityName} businesses.
              </p>
            </AnimateOnScroll>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedIndustrySlugs.map((indSlug, i) => {
                const ind = industryMap[indSlug]
                const indName = ind?.industryName ?? indSlug
                const Icon = industryIcons[indSlug]
                const thumbUrl = ind?.thumbnailImage ?? null
                const thumbAlt = ind?.thumbnailImageAlt ?? indName
                return (
                  <AnimateOnScroll key={i} delay={i * 60}>
                    <Link
                      href={`/industries/${indSlug}`}
                      className="uh-lift group flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full overflow-hidden"
                    >
                      {thumbUrl && (
                        <div className="relative h-32 w-full overflow-hidden">
                          <Image
                            src={thumbUrl}
                            alt={thumbAlt}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        </div>
                      )}
                      <div className="flex flex-col flex-1 p-5">
                        {!thumbUrl && Icon && (
                          <Icon className="h-6 w-6 text-[var(--color-uh-orange)] mb-3" />
                        )}
                        <h3 className="font-semibold text-[var(--color-uh-blue)] mb-1">
                          {indName}
                        </h3>
                        <p className="text-sm text-gray-500 mb-3">
                          Same-day delivery for {indName.toLowerCase()} businesses in{' '}
                          {page.cityName}.
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-uh-blue)] opacity-0 group-hover:opacity-100 transition-opacity">
                          Learn more →
                        </span>
                      </div>
                    </Link>
                  </AnimateOnScroll>
                )
              })}
            </div>
            <AnimateOnScroll className="mt-8 text-center">
              <Link
                href="/industries"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-uh-blue)] hover:underline"
              >
                Browse all industries we serve →
              </Link>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {faqs.length > 0 && (
        <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll className="text-center mb-12">
              <p className="uh-eyebrow mb-3">FAQ</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">Frequently Asked Questions</h2>
            </AnimateOnScroll>
            <AnimateOnScroll>
              <div className="rounded-2xl bg-white border border-gray-200 px-6 md:px-10">
                <FaqAccordion faqs={faqs} pageUrl={`/delivery/${slug}`} />
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* ── Bottom CTA ── */}
      <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
          <h2 className="uh-h2 text-white mb-4">
            Ready to simplify delivery in {page.cityName}?
          </h2>
          <p className="text-white/80 mb-6">No contracts. No minimums. Pay per delivery.</p>
          <CtaButton text={bottomCta.text} href={bottomCta.href} />
        </AnimateOnScroll>
      </section>
    </>
  )
}

export async function generateStaticParams() {
  const cities = await getAllCities()
  return cities.map((c) => ({ slug: c.slug }))
}

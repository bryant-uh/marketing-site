import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import Image from 'next/image'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { getServerSideURL } from '@/utilities/getURL'

type Args = {
  params: Promise<{ slug: string }>
}

async function getIndustryPage(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'industry-pages',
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
  const page = await getIndustryPage(slug)
  if (!page) return {}

  const title = page.seo?.metaTitle ?? `${page.industryName} Delivery Solutions | UniHop`
  const description =
    page.seo?.metaDescription ??
    `Dedicated delivery for ${page.industryName} businesses. Professional drivers, real-time tracking, no surge pricing.`

  return {
    title,
    description,
    alternates: { canonical: `${getServerSideURL()}/business/industries/${slug}` },
    openGraph: { title, description },
  }
}

// Curated Unsplash photos per industry slug
const heroImages: Record<string, { src: string; alt: string }> = {
  'restaurant-delivery': {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1400&q=80',
    alt: 'Fresh restaurant dishes ready for delivery',
  },
  'florist-delivery': {
    src: 'https://images.unsplash.com/photo-1487530811015-780d7e9e3a7e?w=1400&q=80',
    alt: 'Beautiful flower arrangement for delivery',
  },
  'retail-delivery': {
    src: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=1400&q=80',
    alt: 'Retail packages ready for same-day delivery',
  },
  'grocery-delivery': {
    src: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=80',
    alt: 'Fresh groceries packed for delivery',
  },
  'furniture-delivery': {
    src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=80',
    alt: 'Modern furniture in a living room',
  },
  'pharmacy-delivery': {
    src: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1400&q=80',
    alt: 'Pharmacy medications ready for delivery',
  },
  'catering-delivery': {
    src: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=1400&q=80',
    alt: 'Catering spread for an event',
  },
}

export default async function IndustryPage({ params }: Args) {
  const { slug } = await params
  const [page, settings] = await Promise.all([getIndustryPage(slug), getSiteSettings()])
  if (!page) notFound()

  const ctaText = settings?.defaultCtaText ?? 'Get a Free Quote'
  const ctaLink = settings?.defaultCtaLink ?? '/business/contact'

  // Service JSON-LD
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${page.industryName} Delivery`,
    provider: { '@type': 'Organization', name: 'UniHop' },
    description: page.seo?.metaDescription,
    url: `${getServerSideURL()}/business/industries/${slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-uh-blue)] to-[var(--color-uh-blue-dark)] text-white py-20 px-4 min-h-[380px] flex items-center">
        {heroImages[slug] && (
          <Image
            src={heroImages[slug].src}
            alt={heroImages[slug].alt}
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
        )}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl w-full">
          <h1 className="text-4xl font-bold md:text-5xl mb-4">
            {page.hero?.headline ?? `Delivery Solutions for ${page.industryName} Businesses`}
          </h1>
          {page.hero?.subheadline && (
            <p className="text-lg text-white/80 mb-8 max-w-2xl">{page.hero.subheadline}</p>
          )}
          <CtaButton text={page.hero?.ctaText ?? ctaText} href={page.hero?.ctaLink ?? ctaLink} />
        </div>
      </section>

      {/* Problem */}
      {page.problem?.headline && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-6">
              {page.problem.headline}
            </h2>
            {page.problem.description && (
              <p className="text-gray-600 leading-relaxed">{page.problem.description as string}</p>
            )}
          </div>
        </section>
      )}

      {/* Solution */}
      {page.solution?.steps && page.solution.steps.length > 0 && (
        <section className="bg-gray-50 py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] text-center mb-10">
              {page.solution.headline ?? 'How It Works'}
            </h2>
            <ol className="space-y-6">
              {page.solution.steps.map((step: any, i: number) => (
                <li key={i} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-uh-orange)] font-bold text-[var(--color-uh-blue-dark)]">
                    {step.stepNumber ?? i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* Differentiators */}
      {page.differentiators?.points && page.differentiators.points.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] text-center mb-10">
              {page.differentiators.headline ?? 'Why Not Just Use DoorDash or Uber?'}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {page.differentiators.points.map((point: any, i: number) => (
                <div key={i} className="rounded-xl border border-gray-200 p-6">
                  <h3 className="font-semibold text-[var(--color-uh-blue)] mb-2">{point.title}</h3>
                  <p className="text-sm text-gray-600">{point.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Social Proof */}
      {((page.socialProof?.stats?.length ?? 0) > 0 || page.socialProof?.testimonial?.quote) && (
        <section className="bg-[var(--color-uh-blue-dark)] text-white py-16 px-4">
          <div className="mx-auto max-w-5xl">
            {page.socialProof?.stats && page.socialProof.stats.length > 0 && (
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 mb-12">
                {page.socialProof.stats.map((stat: any, i: number) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl font-bold text-[var(--color-uh-orange)]">
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            )}
            {page.socialProof?.testimonial?.quote && (
              <blockquote className="text-center max-w-2xl mx-auto">
                <p className="text-xl italic mb-4">"{page.socialProof.testimonial.quote}"</p>
                <cite className="not-italic text-sm text-white/70">
                  — {page.socialProof.testimonial.author}
                  {page.socialProof.testimonial.company &&
                    `, ${page.socialProof.testimonial.company}`}
                </cite>
              </blockquote>
            )}
          </div>
        </section>
      )}

      {/* FAQ */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-8">
              Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={page.faqs} pageUrl={`/industries/${slug}`} />
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="bg-[var(--color-uh-orange)] py-16 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-uh-blue-dark)] mb-2">
            {page.finalCta?.headline ?? `Ready to upgrade your ${page.industryName} delivery?`}
          </h2>
          {page.finalCta?.subheadline && (
            <p className="text-sm text-[var(--color-uh-blue-dark)]/80 mb-6">
              {page.finalCta.subheadline}
            </p>
          )}
          <CtaButton
            text={page.finalCta?.ctaText ?? ctaText}
            href={page.finalCta?.ctaLink ?? ctaLink}
            variant="secondary"
          />
        </div>
      </section>

      {/* Related Cities */}
      {page.relatedCities && (page.relatedCities as any[]).length > 0 && (
        <section className="py-12 px-4 border-t">
          <div className="mx-auto max-w-5xl">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-4">
              Delivery by City
            </h3>
            <div className="flex flex-wrap gap-3">
              {(page.relatedCities as any[]).map((city: any, i: number) => (
                <Link
                  key={i}
                  href={`/delivery/${city.slug ?? city}`}
                  className="rounded-full border border-[var(--color-uh-blue)] px-4 py-1.5 text-sm text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-colors"
                >
                  {city.cityName ?? city}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'industry-pages',
    where: { published: { equals: true } },
    limit: 100,
    select: { slug: true },
  })
  return result.docs.map((doc) => ({ slug: doc.slug }))
}

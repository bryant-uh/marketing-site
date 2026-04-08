import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { getServerSideURL } from '@/utilities/getURL'

type Args = {
  params: Promise<{ slug: string }>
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

  // LocalBusiness JSON-LD
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'UniHop',
    description: `Same-day delivery service in ${page.cityName}, ${page.stateName}`,
    areaServed: { '@type': 'City', name: page.cityName },
    url: `${getServerSideURL()}/business/delivery/${slug}`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-uh-blue)] to-[var(--color-uh-blue-dark)] text-white py-20 px-4">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold md:text-5xl mb-4">
            {page.hero?.headline ?? `Same-Day Delivery in ${page.cityName}, ${page.stateName}`}
          </h1>
          {page.hero?.subheadline && (
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">{page.hero.subheadline}</p>
          )}
          <CtaButton text={page.hero?.ctaText ?? ctaText} href={page.hero?.ctaLink ?? ctaLink} />
        </div>
      </section>

      {/* City Description */}
      {page.cityDescription && (
        <section className="py-16 px-4">
          <div
            className="mx-auto max-w-3xl prose prose-lg"
            dangerouslySetInnerHTML={{ __html: page.cityDescription as string }}
          />
        </section>
      )}

      {/* Delivery Types */}
      {deliveryTypes.length > 0 && (
        <section className="bg-gray-50 py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] text-center mb-10">
              What We Deliver in {page.cityName}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {deliveryTypes.map((dt: any, i: number) => (
                <div key={i} className="rounded-xl bg-white p-6 shadow-sm">
                  <h3 className="font-semibold text-[var(--color-uh-blue)] mb-2">{dt.title}</h3>
                  <p className="text-sm text-gray-600">{dt.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Why UniHop */}
      {page.whyUniHop?.points && page.whyUniHop.points.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] text-center mb-10">
              {page.whyUniHop.headline ?? 'Why Local Businesses Choose UniHop'}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {page.whyUniHop.points.map((point: any, i: number) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 h-5 w-5 shrink-0 rounded-full bg-[var(--color-uh-green)]" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{point.title}</h3>
                    <p className="text-sm text-gray-600">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {page.testimonial?.quote && (
        <section className="bg-[var(--color-uh-blue-dark)] text-white py-16 px-4">
          <div className="mx-auto max-w-2xl text-center">
            <blockquote className="text-xl italic mb-4">"{page.testimonial.quote}"</blockquote>
            <cite className="not-italic text-sm text-white/70">
              — {page.testimonial.author}
              {page.testimonial.company && `, ${page.testimonial.company}`}
            </cite>
          </div>
        </section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-8">
              Frequently Asked Questions
            </h2>
            <FaqAccordion faqs={faqs} pageUrl={`/delivery/${slug}`} />
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="bg-[var(--color-uh-orange)] py-16 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-[var(--color-uh-blue-dark)] mb-4">
            Ready to simplify delivery in {page.cityName}?
          </h2>
          <CtaButton text={ctaText} href={ctaLink} variant="secondary" />
        </div>
      </section>

      {/* Related Industries */}
      {page.relatedIndustries && (page.relatedIndustries as any[]).length > 0 && (
        <section className="py-12 px-4 border-t">
          <div className="mx-auto max-w-5xl">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-4">
              Delivery by Industry
            </h3>
            <div className="flex flex-wrap gap-3">
              {(page.relatedIndustries as any[]).map((ind: any, i: number) => (
                <Link
                  key={i}
                  href={`/industries/${ind.slug ?? ind}`}
                  className="rounded-full border border-[var(--color-uh-blue)] px-4 py-1.5 text-sm text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-colors"
                >
                  {ind.industryName ?? ind}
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
    collection: 'city-pages',
    where: { published: { equals: true } },
    limit: 1000,
    select: { slug: true },
  })
  return result.docs.map((doc) => ({ slug: doc.slug }))
}

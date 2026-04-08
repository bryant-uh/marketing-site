import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import Link from 'next/link'
import Image from 'next/image'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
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
    `Dedicated delivery for ${page.industryName} businesses. Professional drivers, real-time tracking, transparent pricing.`

  return {
    title,
    description,
    alternates: { canonical: `${getServerSideURL()}/business/industries/${slug}` },
    openGraph: { title, description },
  }
}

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

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${page.industryName} Delivery`,
    provider: { '@type': 'Organization', name: 'UniHop' },
    description: page.seo?.metaDescription,
    url: `${getServerSideURL()}/business/industries/${slug}`,
  }

  const relatedCities = (page.relatedCities as any[] | undefined) ?? []

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* ── Hero ── */}
      <section className="uh-hero-gradient relative overflow-hidden text-white py-20 px-4 min-h-[380px] flex items-center">
        {heroImages[slug] && (
          <Image
            src={heroImages[slug].src}
            alt={heroImages[slug].alt}
            fill
            className="object-cover opacity-[0.12]"
            priority
            sizes="100vw"
          />
        )}
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl w-full">
          <div className="uh-fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-uh-green)]" />
            </span>
            Industry-Specific Delivery
          </div>
          <h1 className="uh-fade-up-1 text-4xl font-bold md:text-5xl mb-4">
            {page.hero?.headline ?? `Delivery Solutions for ${page.industryName} Businesses`}
          </h1>
          {page.hero?.subheadline && (
            <p className="uh-fade-up-2 text-lg text-white/80 mb-8 max-w-2xl">{page.hero.subheadline}</p>
          )}
          <div className="uh-fade-up-3">
            <CtaButton text={page.hero?.ctaText ?? ctaText} href={page.hero?.ctaLink ?? ctaLink} />
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      {page.problem?.headline && (
        <section className="py-16 px-4">
          <AnimateOnScroll className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">The challenge</p>
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-4">
              {page.problem.headline}
            </h2>
            {page.problem.description && (
              <p className="text-gray-600 leading-relaxed text-lg">{page.problem.description as string}</p>
            )}
          </AnimateOnScroll>
        </section>
      )}

      {/* ── Solution / Steps ── */}
      {page.solution?.steps && page.solution.steps.length > 0 && (
        <section className="bg-gray-50 py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <AnimateOnScroll className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">How it works</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
                {page.solution.headline ?? 'How It Works'}
              </h2>
            </AnimateOnScroll>
            <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
              {/* Connecting line */}
              {page.solution.steps.length >= 3 && (
                <div className="hidden md:block absolute top-10 left-[20%] w-[60%] h-0.5 bg-gradient-to-r from-[var(--color-uh-blue)]/20 via-[var(--color-uh-orange)]/40 to-[var(--color-uh-green)]/30 pointer-events-none" />
              )}
              {page.solution.steps.map((step: any, i: number) => {
                const num = step.stepNumber ?? i + 1
                const isLast = i === page.solution.steps.length - 1
                return (
                  <AnimateOnScroll key={i} delay={i * 120} className="text-center relative">
                    <div
                      className={[
                        'w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-xl transition-transform duration-300 hover:rotate-0',
                        isLast
                          ? 'bg-gradient-to-br from-[var(--color-uh-orange)] to-yellow-400 shadow-[var(--color-uh-orange)]/20 rotate-2'
                          : 'bg-gradient-to-br from-[var(--color-uh-blue)] to-[var(--color-uh-blue-light)] shadow-[var(--color-uh-blue)]/20',
                        i === 0 ? 'rotate-3' : i === 1 ? '-rotate-2' : '',
                      ].join(' ')}
                    >
                      <span className={`text-3xl font-black ${isLast ? 'text-[var(--color-uh-blue)]' : 'text-[var(--color-uh-orange)]'}`}>
                        {num}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── Differentiators ── */}
      {page.differentiators?.points && page.differentiators.points.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-4xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">Why UniHop</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
                {page.differentiators.headline ?? 'Why Not Just Use DoorDash or Uber?'}
              </h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2">
              {page.differentiators.points.map((point: any, i: number) => (
                <AnimateOnScroll key={i} delay={i * 80}>
                  <div className="uh-lift rounded-xl border border-gray-200 p-6 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full">
                    <h3 className="font-semibold text-[var(--color-uh-blue)] mb-2">{point.title}</h3>
                    <p className="text-sm text-gray-600">{point.description}</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Social Proof ── */}
      {((page.socialProof?.stats?.length ?? 0) > 0 || page.socialProof?.testimonial?.quote) && (
        <section className="bg-[var(--color-uh-blue-dark)] text-white py-16 px-4">
          <div className="mx-auto max-w-5xl">
            {page.socialProof?.stats && page.socialProof.stats.length > 0 && (
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 mb-12">
                {page.socialProof.stats.map((stat: any, i: number) => (
                  <AnimateOnScroll key={i} delay={i * 80} className="text-center">
                    <div className="text-3xl font-bold text-[var(--color-uh-orange)]">{stat.value}</div>
                    <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                  </AnimateOnScroll>
                ))}
              </div>
            )}
            {page.socialProof?.testimonial?.quote && (
              <AnimateOnScroll>
                <blockquote className="text-center max-w-2xl mx-auto">
                  <p className="text-xl italic mb-4">&ldquo;{page.socialProof.testimonial.quote}&rdquo;</p>
                  <cite className="not-italic text-sm text-white/70">
                    — {page.socialProof.testimonial.author}
                    {page.socialProof.testimonial.company && `, ${page.socialProof.testimonial.company}`}
                  </cite>
                </blockquote>
              </AnimateOnScroll>
            )}
          </div>
        </section>
      )}

      {/* ── FAQ ── */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="py-16 px-4">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-8">
                Frequently Asked Questions
              </h2>
            </AnimateOnScroll>
            <FaqAccordion faqs={page.faqs} pageUrl={`/industries/${slug}`} />
          </div>
        </section>
      )}

      {/* ── Related Cities ── */}
      {relatedCities.length > 0 && (
        <section className="py-16 px-4 bg-gray-50">
          <div className="mx-auto max-w-5xl">
            <AnimateOnScroll className="mb-8">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">Where we operate</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
                {page.industryName} Delivery by City
              </h2>
            </AnimateOnScroll>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {relatedCities.map((city: any, i: number) => (
                <Link
                  key={i}
                  href={`/delivery/${city.slug ?? city}`}
                  className="uh-lift group rounded-xl border border-gray-200 bg-white p-4 text-center hover:border-[var(--color-uh-blue)]/40 transition-colors"
                >
                  <div className="font-semibold text-[var(--color-uh-blue)] text-sm">{city.cityName ?? city}</div>
                  <div className="text-xs text-gray-400 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    View →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Final CTA ── */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold mb-2">
            {page.finalCta?.headline ?? `Ready to upgrade your ${page.industryName} delivery?`}
          </h2>
          {page.finalCta?.subheadline && (
            <p className="text-white/80 mb-6">{page.finalCta.subheadline}</p>
          )}
          <CtaButton
            text={page.finalCta?.ctaText ?? ctaText}
            href={page.finalCta?.ctaLink ?? ctaLink}
          />
        </AnimateOnScroll>
      </section>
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

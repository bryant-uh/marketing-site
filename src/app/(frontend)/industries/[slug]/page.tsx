import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import Image from 'next/image'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { getServerSideURL } from '@/utilities/getURL'
import { getIndustry, getAllIndustries } from '@/lib/content/industries'
import { getTestimonialsForIndustry } from '@/lib/content/testimonials'
import { resolveCta } from '../../../../../content/site'

type Args = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const page = await getIndustry(slug)
  if (!page) return {}

  const title =
    page.seo?.metaTitle ?? `${page.industryName} Delivery for Local Businesses | UniHop`
  const description =
    page.seo?.metaDescription ??
    `Dedicated delivery for ${page.industryName} businesses. Professional drivers, real-time tracking, transparent pricing.`

  return {
    title,
    description,
    alternates: { canonical: `${getServerSideURL()}/industries/${slug}` },
    openGraph: { title, description },
  }
}

export default async function IndustryPage({ params }: Args) {
  const { slug } = await params
  const [page, testimonials] = await Promise.all([
    getIndustry(slug),
    getTestimonialsForIndustry(slug),
  ])
  if (!page) notFound()

  const testimonial = testimonials[0] ?? null

  const heroCta = resolveCta(page.hero?.ctaType, page.hero?.ctaText, page.hero?.ctaLink)
  const secondaryCtaType = page.hero?.secondaryCta?.ctaType
  const secondaryCta = secondaryCtaType
    ? resolveCta(secondaryCtaType, page.hero?.secondaryCta?.ctaText, page.hero?.secondaryCta?.ctaLink)
    : null
  const finalCta = resolveCta(
    page.finalCta?.ctaType,
    page.finalCta?.ctaText,
    page.finalCta?.ctaLink,
  )

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${page.industryName} Delivery`,
    provider: { '@type': 'Organization', name: 'UniHop' },
    description: page.seo?.metaDescription,
    url: `${getServerSideURL()}/industries/${slug}`,
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
  }

  const webPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.hero?.headline ?? `${page.industryName} Delivery`,
    description: page.seo?.metaDescription,
    url: `${getServerSideURL()}/industries/${slug}`,
    dateModified: page.lastModified,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: getServerSideURL() },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Industries',
        item: `${getServerSideURL()}/industries`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: page.industryName,
        item: `${getServerSideURL()}/industries/${slug}`,
      },
    ],
  }

  const heroImageUrl = page.hero?.image ?? null
  const heroImageAlt = page.hero?.imageAlt ?? `${page.industryName} delivery`

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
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
      <section className="uh-hero-gradient relative overflow-hidden text-white py-20 px-4 min-h-[380px] flex items-center">
        {heroImageUrl && (
          <Image
            src={heroImageUrl}
            alt={heroImageAlt}
            fill
            className="object-cover opacity-[0.18]"
            priority
            sizes="100vw"
          />
        )}
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl w-full">
          <h1 className="uh-fade-up-1 uh-h1 mb-4">
            {page.hero?.headline ?? `Delivery Solutions for ${page.industryName} Businesses`}
          </h1>
          {page.hero?.subheadline && (
            <p className="uh-fade-up-2 text-lg text-white/80 mb-8 max-w-2xl">
              {page.hero.subheadline}
            </p>
          )}
          <div className="uh-fade-up-3 flex flex-wrap gap-3">
            <CtaButton text={heroCta.text} href={heroCta.href} variant="primary" />
            {secondaryCta && (
              <CtaButton text={secondaryCta.text} href={secondaryCta.href} variant="secondary" />
            )}
          </div>
        </div>
      </section>

      {/* ── Problem ── */}
      {page.problem?.headline && (
        <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
          <AnimateOnScroll className="mx-auto max-w-3xl">
            <p className="uh-eyebrow mb-3">The challenge</p>
            <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-4">{page.problem.headline}</h2>
            {page.problem.description && (
              <p className="text-gray-600 leading-relaxed text-lg">{page.problem.description}</p>
            )}
          </AnimateOnScroll>
        </section>
      )}

      {/* ── Solution / Steps ── */}
      {page.solution?.steps && page.solution.steps.length > 0 && (
        <section className="py-20 px-4">
          <div className="mx-auto max-w-4xl">
            <AnimateOnScroll className="text-center mb-6">
              <p className="uh-eyebrow mb-3">How it works</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                {page.solution.headline ?? 'How It Works'}
              </h2>
            </AnimateOnScroll>
            {page.solution.bridge && (
              <AnimateOnScroll className="text-center mb-12">
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  {page.solution.bridge}
                </p>
              </AnimateOnScroll>
            )}
            <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
              {page.solution.steps.length >= 3 && (
                <div className="hidden md:block absolute top-10 left-[20%] w-[60%] h-0.5 bg-gradient-to-r from-[var(--color-uh-blue)]/20 via-[var(--color-uh-orange)]/40 to-[var(--color-uh-green)]/30 pointer-events-none" />
              )}
              {page.solution.steps.map((step, i) => {
                const num = step.stepNumber ?? i + 1
                const isLast = i === page.solution!.steps!.length - 1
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
                      <span
                        className={`text-3xl font-black ${isLast ? 'text-[var(--color-uh-blue)]' : 'text-[var(--color-uh-orange)]'}`}
                      >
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
        <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
          <div className="mx-auto max-w-4xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="uh-eyebrow mb-3">Why UniHop</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                {page.differentiators.headline ?? 'Why Not Just Use DoorDash or Uber?'}
              </h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2">
              {page.differentiators.points.map((point, i) => (
                <AnimateOnScroll key={i} delay={i * 80}>
                  <div className="uh-lift rounded-xl bg-white border border-gray-200 p-6 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full">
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
      {(() => {
        const hasStats = (page.socialProof?.stats?.length ?? 0) > 0
        const inlineTestimonial = page.socialProof?.testimonial?.quote
          ? page.socialProof.testimonial
          : null
        const displayTestimonial = inlineTestimonial ?? testimonial
        if (!hasStats && !displayTestimonial) return null
        return (
          <section className="bg-[var(--color-uh-blue-dark)] text-white py-20 px-4">
            <div className="mx-auto max-w-5xl">
              {hasStats && (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 mb-12">
                  {page.socialProof!.stats!.map((stat, i) => (
                    <AnimateOnScroll key={i} delay={i * 80} className="text-center">
                      <div className="text-3xl font-bold text-[var(--color-uh-orange)]">
                        {stat.value}
                      </div>
                      <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                    </AnimateOnScroll>
                  ))}
                </div>
              )}
              {displayTestimonial && (
                <AnimateOnScroll>
                  <blockquote className="text-center max-w-2xl mx-auto">
                    {/* Only MDX testimonials (not inline socialProof) carry photo/authorTitle */}
                    {displayTestimonial === testimonial && testimonial?.photo && (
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
                    <p className="text-xl italic mb-4">
                      &ldquo;{displayTestimonial.quote}&rdquo;
                    </p>
                    <cite className="not-italic text-sm text-white/70">
                      — {displayTestimonial.author}
                      {displayTestimonial === testimonial && testimonial?.authorTitle && (
                        `, ${testimonial.authorTitle}`
                      )}
                      {displayTestimonial.company && ` · ${displayTestimonial.company}`}
                    </cite>
                  </blockquote>
                </AnimateOnScroll>
              )}
            </div>
          </section>
        )
      })()}

      {/* ── FAQ ── */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll className="text-center mb-12">
              <p className="uh-eyebrow mb-3">FAQ</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">Frequently Asked Questions</h2>
            </AnimateOnScroll>
            <AnimateOnScroll>
              <div className="rounded-2xl bg-white border border-gray-200 px-6 md:px-10">
                <FaqAccordion faqs={page.faqs} pageUrl={`/industries/${slug}`} />
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* ── Final CTA ── */}
      <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
          <h2 className="uh-h2 text-white mb-2">
            {page.finalCta?.headline ??
              `Ready to upgrade your ${page.industryName} delivery?`}
          </h2>
          {page.finalCta?.subheadline && (
            <p className="text-white/80 mb-6">{page.finalCta.subheadline}</p>
          )}
          <CtaButton text={finalCta.text} href={finalCta.href} />
        </AnimateOnScroll>
      </section>
    </>
  )
}

export async function generateStaticParams() {
  const industries = await getAllIndustries()
  return industries.map((i) => ({ slug: i.slug }))
}

// Also surface unpublished industry pages during development so broken slugs are obvious
export const dynamicParams = false

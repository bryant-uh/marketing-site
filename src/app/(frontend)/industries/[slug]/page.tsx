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

/** Maps industry page slugs to Testimonials collection industryTags values */
const SLUG_TO_TAG: Record<string, string> = {
  'restaurant-delivery': 'restaurant',
  'retail-delivery': 'retail',
  'floral-delivery': 'floral',
  'florist-delivery': 'floral',
  'bakery-delivery': 'bakery',
  'catering-delivery': 'catering',
  'meal-prep-delivery': 'meal-prep',
  'pharmacy-delivery': 'pharmacy',
  'healthcare-delivery': 'healthcare',
  'grocery-delivery': 'ecommerce',
}

async function getIndustryPage(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'industry-pages',
    depth: 1,
    where: { slug: { equals: slug }, published: { equals: true } },
    limit: 1,
  })
  return result.docs[0] ?? null
}

async function getSiteSettings() {
  const payload = await getPayload({ config })
  return payload.findGlobal({ slug: 'site-settings' })
}

/**
 * Pull a testimonial from the Testimonials collection.
 * Tries industry-tagged first, falls back to any featured testimonial.
 */
async function getTestimonial(slug: string) {
  const payload = await getPayload({ config })
  const tag = SLUG_TO_TAG[slug]

  if (tag) {
    const tagged = await payload.find({
      collection: 'testimonials',
      depth: 1,
      where: { industryTags: { contains: tag } },
      limit: 1,
    })
    if (tagged.docs[0]) return tagged.docs[0]
  }

  const featured = await payload.find({
    collection: 'testimonials',
    depth: 1,
    where: { featured: { equals: true } },
    limit: 1,
  })
  return featured.docs[0] ?? null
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
    alternates: { canonical: `${getServerSideURL()}/industries/${slug}` },
    openGraph: { title, description },
  }
}

/** Resolve the text + link for a given ctaType from Site Settings presets. */
function resolveCtaPreset(
  ctaType: string | undefined | null,
  settings: Awaited<ReturnType<typeof getSiteSettings>>,
): { text: string; link: string } {
  const p = settings?.ctaPresets as Record<string, string> | undefined
  switch (ctaType) {
    case 'signup':
      return {
        text: p?.signUpCtaText ?? 'Create Account',
        link: p?.signUpCtaLink ?? 'https://portal.unihop.app/register',
      }
    case 'shopper':
      return {
        text: p?.shopperCtaText ?? 'Place an Order',
        link: p?.shopperCtaLink ?? 'https://unihop.app',
      }
    case 'sales':
    default:
      return {
        text: p?.salesCtaText ?? 'Talk to Sales',
        link: p?.salesCtaLink ?? '/contact#quote-form',
      }
  }
}

export default async function IndustryPage({ params }: Args) {
  const { slug } = await params
  const [page, settings, collectionTestimonial] = await Promise.all([
    getIndustryPage(slug),
    getSiteSettings(),
    getTestimonial(slug),
  ])
  if (!page) notFound()

  // ── Primary hero CTA ──────────────────────────────────────────────────────
  const heroPreset = resolveCtaPreset(page.hero?.ctaType as string | undefined, settings)
  const heroCta = {
    text: (page.hero?.ctaText as string | undefined) || heroPreset.text,
    link: (page.hero?.ctaLink as string | undefined) || heroPreset.link,
  }

  // ── Secondary hero CTA (dual-button) ────────────────────────────────────
  const secondaryCtaType = (page.hero as any)?.secondaryCta?.ctaType as string | undefined
  const secondaryCtaPreset = secondaryCtaType
    ? resolveCtaPreset(secondaryCtaType, settings)
    : null
  const secondaryCta = secondaryCtaPreset
    ? {
        text: ((page.hero as any)?.secondaryCta?.ctaText as string | undefined) || secondaryCtaPreset.text,
        link: ((page.hero as any)?.secondaryCta?.ctaLink as string | undefined) || secondaryCtaPreset.link,
      }
    : null

  // ── Final CTA ─────────────────────────────────────────────────────────────
  const finalCtaPreset = resolveCtaPreset(page.finalCta?.ctaType as string | undefined, settings)
  const finalCta = {
    text: (page.finalCta?.ctaText as string | undefined) || finalCtaPreset.text,
    link: (page.finalCta?.ctaLink as string | undefined) || finalCtaPreset.link,
  }

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${page.industryName} Delivery`,
    provider: { '@type': 'Organization', name: 'UniHop' },
    description: page.seo?.metaDescription,
    url: `${getServerSideURL()}/industries/${slug}`,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: getServerSideURL() },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: `${getServerSideURL()}/industries` },
      { '@type': 'ListItem', position: 3, name: page.industryName, item: `${getServerSideURL()}/industries/${slug}` },
    ],
  }

  const relatedCities = (page.relatedCities as any[] | undefined) ?? []
  const heroImage = page.hero?.heroImage
  const heroImageUrl =
    heroImage && typeof heroImage === 'object'
      ? (heroImage.url ?? (heroImage.filename ? `/api/media/file/${heroImage.filename}` : null))
      : null
  const heroImageAlt =
    heroImage && typeof heroImage === 'object' && heroImage.alt
      ? heroImage.alt
      : `${page.industryName} delivery`

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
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
          <h1 className="uh-fade-up-1 text-4xl font-bold md:text-5xl mb-4">
            {page.hero?.headline ?? `Delivery Solutions for ${page.industryName} Businesses`}
          </h1>
          {page.hero?.subheadline && (
            <p className="uh-fade-up-2 text-lg text-white/80 mb-8 max-w-2xl">{page.hero.subheadline}</p>
          )}
          <div className="uh-fade-up-3 flex flex-wrap gap-3">
            <CtaButton text={heroCta.text} href={heroCta.link} variant="primary" />
            {secondaryCta && (
              <CtaButton text={secondaryCta.text} href={secondaryCta.link} variant="secondary" />
            )}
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
            <AnimateOnScroll className="text-center mb-6">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">How it works</p>
              <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
                {page.solution.headline ?? 'How It Works'}
              </h2>
            </AnimateOnScroll>
            {(page.solution as any)?.bridge && (
              <AnimateOnScroll className="text-center mb-12">
                <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                  {(page.solution as any).bridge}
                </p>
              </AnimateOnScroll>
            )}
            {(() => {
              const steps = page.solution?.steps ?? []

              return (
            <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
              {/* Connecting line */}
              {steps.length >= 3 && (
                <div className="hidden md:block absolute top-10 left-[20%] w-[60%] h-0.5 bg-gradient-to-r from-[var(--color-uh-blue)]/20 via-[var(--color-uh-orange)]/40 to-[var(--color-uh-green)]/30 pointer-events-none" />
              )}
              {steps.map((step: any, i: number) => {
                const num = step.stepNumber ?? i + 1
                const isLast = i === steps.length - 1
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
              )
            })()}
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
      {(() => {
        const hasStats = (page.socialProof?.stats?.length ?? 0) > 0
        // Prefer inline page testimonial; fall back to Testimonials collection
        const inlineTestimonial = page.socialProof?.testimonial?.quote
          ? page.socialProof.testimonial
          : null
        const testimonial = inlineTestimonial ?? collectionTestimonial ?? null
        if (!hasStats && !testimonial) return null
        return (
          <section className="bg-[var(--color-uh-blue-dark)] text-white py-16 px-4">
            <div className="mx-auto max-w-5xl">
              {hasStats && (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 mb-12">
                  {page.socialProof!.stats!.map((stat: any, i: number) => (
                    <AnimateOnScroll key={i} delay={i * 80} className="text-center">
                      <div className="text-3xl font-bold text-[var(--color-uh-orange)]">{stat.value}</div>
                      <div className="text-sm text-white/70 mt-1">{stat.label}</div>
                    </AnimateOnScroll>
                  ))}
                </div>
              )}
              {testimonial && (
                <AnimateOnScroll>
                  <blockquote className="text-center max-w-2xl mx-auto">
                    <p className="text-xl italic mb-4">&ldquo;{(testimonial as any).quote}&rdquo;</p>
                    <cite className="not-italic text-sm text-white/70">
                      — {(testimonial as any).author}
                      {(testimonial as any).company && `, ${(testimonial as any).company}`}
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
          <CtaButton text={finalCta.text} href={finalCta.link} />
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

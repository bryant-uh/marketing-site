import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { getServerSideURL } from '@/utilities/getURL'

type Args = {
  params: Promise<{ slug: string }>
}

async function getComparisonPage(slug: string) {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'comparison-pages',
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
  const page = await getComparisonPage(slug)
  if (!page) return {}

  const title = page.seo?.metaTitle ?? `UniHop vs ${page.competitorName} | Which Is Right for Your Business?`
  const description = page.seo?.metaDescription ?? `Compare UniHop and ${page.competitorName} for local business delivery. See real differences in drivers, pricing, and reliability.`

  return {
    title,
    description,
    alternates: { canonical: `${getServerSideURL()}/vs/${slug}` },
    openGraph: { title, description },
  }
}

export default async function ComparisonPage({ params }: Args) {
  const { slug } = await params
  const [page, settings] = await Promise.all([getComparisonPage(slug), getSiteSettings()])
  if (!page) notFound()

  const ctaText = settings?.defaultCtaText ?? 'Talk to Sales'
  const ctaLink = settings?.defaultCtaLink ?? '/contact#quote-form'

  const pageTitle =
    page.hero?.headline ??
    `UniHop vs ${page.competitorName}: Which Is Right for Your Business?`

  const comparisonJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageTitle,
    description:
      page.seo?.metaDescription ??
      `Compare UniHop and ${page.competitorName} for local business delivery.`,
    url: `${getServerSideURL()}/vs/${slug}`,
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: getServerSideURL() },
      { '@type': 'ListItem', position: 2, name: 'Compare', item: `${getServerSideURL()}/vs` },
      {
        '@type': 'ListItem',
        position: 3,
        name: `UniHop vs ${page.competitorName}`,
        item: `${getServerSideURL()}/vs/${slug}`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(comparisonJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="uh-hero-gradient relative overflow-hidden text-white py-20 px-4">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="uh-fade-up mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
            Side-by-side comparison
          </div>
          <h1 className="uh-fade-up-1 uh-h1 mb-4">
            {pageTitle}
          </h1>
          {page.hero?.subheadline && (
            <p className="uh-fade-up-2 text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              {page.hero.subheadline}
            </p>
          )}
          <div className="uh-fade-up-3">
            <CtaButton text={ctaText} href={ctaLink} />
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      {page.comparisonFeatures && page.comparisonFeatures.length > 0 && (
        <section className="py-16 px-4">
          <AnimateOnScroll className="mx-auto max-w-4xl overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left font-semibold text-gray-500 w-1/3">Feature</th>
                  <th className="px-4 py-3 text-left font-semibold text-[var(--color-uh-blue)] w-1/3">
                    UniHop
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-500 w-1/3">
                    {page.competitorName}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {page.comparisonFeatures.map((row: any, i: number) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-700 font-medium">{row.feature}</td>
                    <td className="px-4 py-3 text-[var(--color-uh-blue)]">{row.unihopValue}</td>
                    <td className="px-4 py-3 text-gray-500">{row.competitorValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </AnimateOnScroll>
        </section>
      )}

      {/* Body Content */}
      {page.bodyContent && (
        <section className="py-8 px-4">
          <AnimateOnScroll>
            <div
              className="mx-auto max-w-3xl prose prose-lg"
              dangerouslySetInnerHTML={{ __html: page.bodyContent as string }}
            />
          </AnimateOnScroll>
        </section>
      )}

      {/* FAQ */}
      {page.faqs && page.faqs.length > 0 && (
        <section className="py-16 px-4 bg-[var(--color-uh-cream)]">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll className="text-center mb-10">
              <p className="uh-eyebrow mb-2">Common questions</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                Frequently Asked Questions
              </h2>
            </AnimateOnScroll>
            <AnimateOnScroll>
              <div className="rounded-2xl bg-white border border-gray-200 px-6 md:px-10">
                <FaqAccordion faqs={page.faqs} pageUrl={`/vs/${slug}`} />
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* Bottom CTA */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
          <h2 className="uh-h2 text-white mb-4">
            Ready to see UniHop in action?
          </h2>
          <CtaButton text={ctaText} href={ctaLink} />
        </AnimateOnScroll>
      </section>
    </>
  )
}

export async function generateStaticParams() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'comparison-pages',
    where: { published: { equals: true } },
    limit: 100,
    select: { slug: true },
  })
  return result.docs.map((doc) => ({ slug: doc.slug }))
}

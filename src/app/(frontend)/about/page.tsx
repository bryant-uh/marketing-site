import type { Metadata } from 'next'
import { getServerSideURL } from '@/utilities/getURL'
import { getTestimonialBySlug } from '@/lib/content/testimonials'
import { aboutData } from '../../../../content/about'
import AboutPageClient from './AboutPageClient'

export async function generateMetadata(): Promise<Metadata> {
  const { metaTitle, metaDescription } = aboutData.seo
  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: `${getServerSideURL()}/about` },
    openGraph: { title: metaTitle, description: metaDescription },
  }
}

export default async function AboutPage() {
  const siteUrl = getServerSideURL()
  const testimonials = (
    await Promise.all(aboutData.featuredTestimonialSlugs.map(getTestimonialBySlug))
  ).filter((t): t is NonNullable<typeof t> => t !== null)

  const data = {
    ...aboutData,
    featuredTestimonials: testimonials.map((t) => ({
      id: t.slug,
      quote: t.quote,
      author: t.author,
      authorTitle: t.authorTitle ?? null,
      company: t.company ?? null,
    })),
  }

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About UniHop',
    description:
      'UniHop is a monitored last-mile delivery service for local businesses, available across all 50 US states.',
    url: `${siteUrl}/about`,
    mainEntity: {
      '@type': 'Organization',
      name: 'UniHop',
      url: siteUrl,
      foundingDate: '2021',
      description: 'Monitored last-mile delivery management for local businesses',
      areaServed: { '@type': 'Country', name: 'United States' },
      serviceType: 'Last-Mile Delivery Management',
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPageClient data={data} />
    </>
  )
}

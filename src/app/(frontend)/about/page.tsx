import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getServerSideURL } from '@/utilities/getURL'
import AboutPageClient from './AboutPageClient'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayload({ config })
    const data = await payload.findGlobal({ slug: 'about-page' })

    const title = data.seo?.metaTitle ?? 'About UniHop — Monitored Last-Mile Delivery'
    const description =
      data.seo?.metaDescription ??
      'UniHop is a monitored last-mile delivery service for local businesses. Founded in 2021. Available in all 50 states.'

    return {
      title,
      description,
      alternates: { canonical: `${getServerSideURL()}/about` },
      openGraph: { title, description },
    }
  } catch (err) {
    console.error('[AboutPage] Failed to load metadata from CMS:', err)
    return {
      title: 'About UniHop — Monitored Last-Mile Delivery',
      description:
        'UniHop is a monitored last-mile delivery service for local businesses. Founded in 2021. Available in all 50 states.',
      alternates: { canonical: `${getServerSideURL()}/about` },
    }
  }
}

export default async function AboutPage() {
  const payload = await getPayload({ config })
  const data = await payload.findGlobal({
    slug: 'about-page',
    depth: 2,
  })

  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About UniHop',
    description:
      'UniHop is a monitored last-mile delivery service for local businesses, available across all 50 US states.',
    url: `${getServerSideURL()}/about`,
    mainEntity: {
      '@type': 'Organization',
      name: 'UniHop',
      url: 'https://unihop.app',
      foundingDate: '2021',
      description: 'Monitored last-mile delivery management for local businesses',
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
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

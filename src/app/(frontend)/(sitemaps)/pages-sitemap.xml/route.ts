import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'
import { getAllIndustries } from '@/lib/content/industries'
import { getAllCities } from '@/lib/content/cities'
import { getAllComparisons } from '@/lib/content/comparisons'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    const [pageResults, industries, cities, comparisons] = await Promise.all([
      payload.find({
        collection: 'pages',
        overrideAccess: false,
        draft: false,
        depth: 0,
        limit: 1000,
        pagination: false,
        where: {
          _status: {
            equals: 'published',
          },
        },
        select: {
          slug: true,
          updatedAt: true,
        },
      }),
      getAllIndustries(),
      getAllCities(),
      getAllComparisons(),
    ])

    const dateFallback = new Date().toISOString()

    const defaultSitemap = [
      { loc: `${SITE_URL}/pricing`, lastmod: dateFallback },
      { loc: `${SITE_URL}/contact`, lastmod: dateFallback },
      { loc: `${SITE_URL}/about`, lastmod: dateFallback },
      { loc: `${SITE_URL}/industries`, lastmod: dateFallback },
      { loc: `${SITE_URL}/cities`, lastmod: dateFallback },
    ]

    const cmsPages = pageResults.docs
      ? pageResults.docs
          .filter((page) => Boolean(page?.slug))
          .map((page) => ({
            loc: page?.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page?.slug}`,
            lastmod: page.updatedAt || dateFallback,
          }))
      : []

    const industryPages = industries.map((page) => ({
      loc: `${SITE_URL}/industries/${page.slug}`,
      lastmod: dateFallback,
    }))

    const cityPages = cities.map((page) => ({
      loc: `${SITE_URL}/delivery/${page.slug}`,
      lastmod: dateFallback,
    }))

    const comparisonPages = comparisons.map((page) => ({
      loc: `${SITE_URL}/vs/${page.slug}`,
      lastmod: dateFallback,
    }))

    return [...defaultSitemap, ...cmsPages, ...industryPages, ...cityPages, ...comparisonPages]
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap'],
  },
)

export async function GET() {
  const sitemap = await getPagesSitemap()
  return getServerSideSitemap(sitemap)
}

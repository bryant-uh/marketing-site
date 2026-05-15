import { getServerSideSitemap } from 'next-sitemap'
import { unstable_cache } from 'next/cache'
import { getServerSideURL } from '@/utilities/getURL'
import { getAllIndustries } from '@/lib/content/industries'
import { getAllCities } from '@/lib/content/cities'
import { getAllComparisons } from '@/lib/content/comparisons'

const getPagesSitemap = unstable_cache(
  async () => {
    const SITE_URL = getServerSideURL()

    const [industries, cities, comparisons] = await Promise.all([
      getAllIndustries(),
      getAllCities(),
      getAllComparisons(),
    ])

    const dateFallback = new Date().toISOString()

    const staticPages = [
      { loc: `${SITE_URL}/`, lastmod: dateFallback },
      { loc: `${SITE_URL}/pricing`, lastmod: dateFallback },
      { loc: `${SITE_URL}/contact`, lastmod: dateFallback },
      { loc: `${SITE_URL}/about`, lastmod: dateFallback },
      { loc: `${SITE_URL}/industries`, lastmod: dateFallback },
      { loc: `${SITE_URL}/cities`, lastmod: dateFallback },
    ]

    const industryPages = industries.map((page) => ({
      loc: `${SITE_URL}/industries/${page.slug}`,
      lastmod: page.lastModified ?? dateFallback,
    }))

    const cityPages = cities.map((page) => ({
      loc: `${SITE_URL}/delivery/${page.slug}`,
      lastmod: page.lastModified ?? dateFallback,
    }))

    const comparisonPages = comparisons.map((page) => ({
      loc: `${SITE_URL}/vs/${page.slug}`,
      lastmod: page.lastModified ?? dateFallback,
    }))

    return [...staticPages, ...industryPages, ...cityPages, ...comparisonPages]
  },
  ['pages-sitemap'],
  { tags: ['pages-sitemap'] },
)

export async function GET() {
  const sitemap = await getPagesSitemap()
  return getServerSideSitemap(sitemap)
}

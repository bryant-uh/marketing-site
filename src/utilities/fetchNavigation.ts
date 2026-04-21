import { getPayload } from 'payload'
import configPromise from '@/payload.config'

export interface IndustryNavItem {
  label: string
  href: string
  description?: string
  img?: string
}

export interface CompanyNavItem {
  label: string
  href: string
  description?: string
  external?: boolean
  openInNewTab?: boolean
}

export interface NavigationData {
  industries: IndustryNavItem[]
  citiesHref: string
  pricingHref: string
  companyLinks: CompanyNavItem[]
  showIndustryThumbnails: boolean
  showIndustryDescriptions: boolean
}

/**
 * Resolve a link configuration to an href.
 *
 * Payload's polymorphic relationship fields (relationTo: ['pages']) are returned
 * as { relationTo: 'pages', value: <Page | number> }, NOT as the page object
 * directly. We need to unwrap the `value` before reading `.slug`.
 */
function resolveLink(linkConfig: any): string {
  if (linkConfig.type === 'url') {
    return linkConfig.url || '/'
  }

  // Type is 'page' — resolve the polymorphic page relationship
  if (linkConfig.page) {
    const pageRef = linkConfig.page
    // Polymorphic: { relationTo: 'pages', value: <Page object or ID> }
    const pageObj = typeof pageRef === 'object' && 'value' in pageRef
      ? pageRef.value
      : pageRef
    if (typeof pageObj === 'object' && pageObj?.slug) {
      return `/${pageObj.slug}`
    }
  }

  return '/'
}

/**
 * Fetch published industry pages for the nav mega-menu.
 * Uses `navTagline` for the short description (set per-industry in the CMS).
 */
async function fetchPublishedIndustries(limit = 8): Promise<IndustryNavItem[]> {
  try {
    const payload = await getPayload({ config: configPromise })

    const industries = await payload.find({
      collection: 'industry-pages',
      where: {
        published: {
          equals: true,
        },
      },
      sort: 'navOrder',  // nulls sort last; set navOrder per industry to control position
      limit,
    })

    return industries.docs.map((industry: any) => ({
      label: industry.industryName,
      href: `/industries/${industry.slug}`,
      // navTagline is the short CMS-managed tagline (e.g. "Hot food on time, every time")
      description: industry.navTagline || undefined,
      img: industry.thumbnailImage?.url || undefined,
    }))
  } catch (error) {
    console.error('Error fetching industries:', error)
    return []
  }
}

/**
 * Fetch navigation data from the Header global
 */
export async function fetchNavigation(): Promise<NavigationData> {
  try {
    const payload = await getPayload({ config: configPromise })

    const header = await payload.findGlobal({
      slug: 'header',
    })

    // Fetch industries (limit from CMS config, default 8)
    const navLimit = header.industries?.navLimit ?? 8
    const industries = await fetchPublishedIndustries(navLimit)

    // Resolve links
    const citiesHref = resolveLink(header.citiesLink || {})
    const pricingHref = resolveLink(header.pricingLink || {})

    // Resolve company links
    const companyLinks = (header.companyLinks || []).map((item: any) => ({
      label: item.label,
      href: resolveLink(item),
      description: item.description || undefined,
      external: item.type === 'url',
      openInNewTab: item.openInNewTab,
    }))

    return {
      industries,
      citiesHref,
      pricingHref,
      companyLinks,
      showIndustryThumbnails: header.industries?.showThumbnails ?? true,
      showIndustryDescriptions: header.industries?.showDescriptions ?? true,
    }
  } catch (error) {
    console.error('Error fetching navigation:', error)
    // Return fallback navigation
    return {
      industries: [],
      citiesHref: '/cities',
      pricingHref: '/pricing',
      companyLinks: [],
      showIndustryThumbnails: true,
      showIndustryDescriptions: true,
    }
  }
}

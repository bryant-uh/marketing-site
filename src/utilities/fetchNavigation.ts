import { headerConfig } from '../../content/header'
import { getAllIndustries } from '@/lib/content/industries'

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

export async function fetchNavigation(): Promise<NavigationData> {
  const { navLimit, showThumbnails, showDescriptions } = headerConfig.industries
  const allIndustries = await getAllIndustries()

  const industries: IndustryNavItem[] = allIndustries.slice(0, navLimit).map((ind) => ({
    label: ind.industryName,
    href: `/industries/${ind.slug}`,
    description: ind.navTagline || undefined,
    img: ind.thumbnailImage || undefined,
  }))

  return {
    industries,
    citiesHref: headerConfig.citiesHref,
    pricingHref: headerConfig.pricingHref,
    companyLinks: [...headerConfig.companyLinks],
    showIndustryThumbnails: showThumbnails,
    showIndustryDescriptions: showDescriptions,
  }
}

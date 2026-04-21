import { SiteNav } from './SiteNav'
import { fetchNavigation } from '@/utilities/fetchNavigation'

/**
 * Server component wrapper for SiteNav
 * Fetches navigation data from Payload and passes it to the client component
 */
export async function SiteNavServer() {
  const navData = await fetchNavigation()

  return (
    <SiteNav
      industries={navData.industries}
      citiesHref={navData.citiesHref}
      pricingHref={navData.pricingHref}
      companyLinks={navData.companyLinks}
      showIndustryThumbnails={navData.showIndustryThumbnails}
      showIndustryDescriptions={navData.showIndustryDescriptions}
    />
  )
}

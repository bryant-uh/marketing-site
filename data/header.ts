import { CONSUMER_SHOP_URL, SUPPORT_URL } from '@/config/siteUrls'

export interface CompanyNavLink {
  label: string
  href: string
  description?: string
  external?: boolean
  openInNewTab?: boolean
}

export const headerConfig = {
  industries: {
    showThumbnails: true,
    showDescriptions: true,
    navLimit: 8,
  },
  citiesHref: '/cities',
  pricingHref: '/pricing',
  companyLinks: [
    { label: 'About UniHop', href: '/about' },
    { label: 'Talk to Sales', href: '/contact#quote-form' },
    {
      label: 'Knowledge Base',
      href: SUPPORT_URL,
      external: true,
      openInNewTab: true,
    },
    {
      label: 'Shop as Consumer',
      href: CONSUMER_SHOP_URL,
      external: true,
      openInNewTab: true,
    },
  ] satisfies CompanyNavLink[],
} as const

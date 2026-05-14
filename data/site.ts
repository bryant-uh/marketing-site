import {
  PORTAL_REGISTER_URL,
  CONSUMER_SHOP_URL,
  TALK_TO_SALES_URL,
} from '@/config/siteUrls'

export type CtaType = 'signup' | 'sales' | 'shopper'

export const ctaPresets: Record<CtaType, { text: string; href: string }> = {
  signup: { text: 'Create Account', href: PORTAL_REGISTER_URL },
  sales: { text: 'Talk to Sales', href: TALK_TO_SALES_URL },
  shopper: { text: 'Place an Order', href: CONSUMER_SHOP_URL },
}

export function resolveCta(
  type: CtaType | string | undefined | null,
  overrideText?: string | null,
  overrideHref?: string | null,
): { text: string; href: string } {
  const preset = ctaPresets[(type as CtaType) ?? 'sales'] ?? ctaPresets.sales
  return {
    text: overrideText || preset.text,
    href: overrideHref || preset.href,
  }
}

// Site-wide trust stats shown on city pages and the homepage.
// Add entries here as social proof grows.
export const trustStats: { value: string; label: string }[] = []

// Default set of industry cards shown on city pages that don't override
// deliveryTypes in their MDX. Leave empty to hide the section on those pages.
export const defaultDeliveryTypes: {
  industry?: string
  title?: string
  description?: string
  icon?: string
}[] = []

// Default FAQ set for city pages that don't specify their own.
export const defaultCityFaqs: { question: string; answer: string }[] = []

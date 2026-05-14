import { CONSUMER_SHOP_URL, SUPPORT_URL } from '@/config/siteUrls'

export type FooterLink = {
  label: string
  href: string
  external?: boolean
  highlight?: boolean
}

export const footerColumns: Record<string, FooterLink[]> = {
  Industries: [
    { label: 'Restaurant Delivery', href: '/industries/restaurant-delivery' },
    { label: 'Catering & Events', href: '/industries/catering-delivery' },
    { label: 'Florist Delivery', href: '/industries/florist-delivery' },
    { label: 'Bakery Delivery', href: '/industries/bakery-delivery' },
    { label: 'Charcuterie Delivery', href: '/industries/charcuterie-delivery' },
    { label: 'Browse all industries →', href: '/industries', highlight: true },
  ],
  Cities: [
    { label: 'Los Angeles, CA', href: '/delivery/los-angeles-california' },
    { label: 'Chicago, IL', href: '/delivery/chicago-illinois' },
    { label: 'Miami, FL', href: '/delivery/miami-florida' },
    { label: 'Dallas, TX', href: '/delivery/dallas-texas' },
    { label: 'Atlanta, GA', href: '/delivery/atlanta-georgia' },
    { label: 'Browse all cities →', href: '/cities', highlight: true },
  ],
  Compare: [
    { label: 'UniHop vs DoorDash', href: '/vs/unihop-vs-doordash' },
    { label: 'UniHop vs Uber Eats', href: '/vs/unihop-vs-uber-eats' },
    { label: 'UniHop vs Instacart', href: '/vs/unihop-vs-instacart' },
    { label: 'UniHop vs GoPuff', href: '/vs/unihop-vs-gopuff' },
    { label: 'UniHop vs Grubhub', href: '/vs/unihop-vs-grubhub' },
  ],
  Company: [
    { label: 'About UniHop', href: '/about' },
    { label: 'Talk to Sales', href: '/contact#quote-form' },
    { label: 'Knowledge Base', href: SUPPORT_URL, external: true },
    { label: 'Shop as Consumer', href: CONSUMER_SHOP_URL, external: true },
  ],
}

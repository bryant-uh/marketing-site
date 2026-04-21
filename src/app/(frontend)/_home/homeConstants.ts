import type { LucideIcon } from 'lucide-react'
import {
  ShieldCheck,
  Users,
  Truck,
  Eye,
  MapPin,
  Utensils,
  Flower2,
  ShoppingBag,
  ShoppingCart,
  Sofa,
  Pill,
  ChefHat,
  DollarSign,
  Cookie,
  Zap,
  Package,
} from 'lucide-react'

export const industryIcons: Record<string, LucideIcon> = {
  'restaurant-delivery': Utensils,
  'catering-delivery': ChefHat,
  'florist-delivery': Flower2,
  'floral-delivery': Flower2,
  'retail-delivery': ShoppingBag,
  'bakery-delivery': Cookie,
  'grocery-delivery': ShoppingCart,
  'furniture-delivery': Sofa,
  'pharmacy-delivery': Pill,
  'meal-prep-delivery': Cookie,
}

export const trustStats = [
  { value: '4.98/5', label: 'Average Delivery Rating' },
  { value: '100%', label: 'Pickup Completion Rate' },
  { value: '24/7/365', label: 'Order Acceptance' },
  { value: 'All 50 States', label: 'Nationwide Coverage' },
]

export const painPoints = [
  {
    title: 'Platform Commissions Are Destroying Your Margin',
    description:
      "DoorDash Drive, Uber Direct, and similar platforms keep 15–30% of every order. That's profit that should stay in your business—not theirs.",
  },
  {
    title: 'Unmonitored Deliveries Hurt Your Brand',
    description:
      'When something goes wrong on a delivery, your customer blames your business — not the courier app. Without real oversight, problems become your problems.',
  },
  {
    title: 'You Have No Visibility or Control',
    description:
      "When you outsource delivery to a gig platform, you lose sight of the experience your customers receive and can't fix problems in real time.",
  },
]

export const steps = [
  {
    stepNumber: 1,
    title: 'Create Your Account',
    description:
      'Create your UniHop account and take the self-serve path when you are ready to launch without waiting on a sales call.',
  },
  {
    stepNumber: 2,
    title: 'Set Up Billing and Your Delivery Workflow',
    description:
      'Add billing, choose how delivery fits your operation, and match the right delivery style to the job.',
  },
  {
    stepNumber: 3,
    title: 'Start Sending Orders',
    description:
      'Launch delivery with live order monitoring, real-time visibility, and a support path when you need help scaling or planning.',
  },
]

export const differentiators: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Live Order Monitoring',
    description:
      'Orders stay visible from pickup to doorstep, with active monitoring and intervention when something needs attention.',
    icon: ShieldCheck,
  },
  {
    title: 'Real-Time Feedback Support',
    description:
      'Businesses and customers have a clearer support path for updates, issue resolution, and operational follow-through during the delivery.',
    icon: Users,
  },
  {
    title: 'Transparent Pricing',
    description:
      'A straightforward base fee plus per-mile rate. No hidden fees, no contracts, no minimums.',
    icon: DollarSign,
  },
  {
    title: 'Flexible Vehicles',
    description:
      'Sedans to box trucks. Standard delivery, Special Handling, or recurring Routed routes — pick what fits your operation.',
    icon: Truck,
  },
  {
    title: 'Full Delivery Visibility',
    description:
      'Real-time GPS tracking, SMS status updates, and photo confirmation on every delivery. You always know where things stand.',
    icon: Eye,
  },
  {
    title: 'Nationwide Delivery Coverage 24/7/365',
    description:
      'Available across major metros, suburbs, rural areas, and longer routes throughout the US without being boxed into a tight delivery radius.',
    icon: MapPin,
  },
]

export const integrations = [
  { name: 'Shopify', category: 'E-commerce' },
  { name: 'ezCater', category: 'Catering' },
  { name: 'Cartwheel', category: 'Retail / Café' },
  { name: 'Custom API', category: 'Any Platform' },
]

export const testimonials = [
  {
    quote: "UniHop cut our delivery costs by 40% compared to DoorDash Drive. Our customers kept getting great service. That's the point.",
    author: 'Maria Chen',
    company: "Chen's Kitchen",
    industry: 'Restaurant',
  },
  {
    quote: "We switched from a gig platform because deliveries were unpredictable. UniHop's dedicated drivers know our customers and our service standard.",
    author: 'James Rodriguez',
    company: 'Blooms & Stems',
    industry: 'Florist',
  },
  {
    quote: "As a furniture retailer, we need drivers who care about our products. UniHop's team treats every delivery like it's their own business.",
    author: 'Sarah Mitchell',
    company: 'Mitchell Home Furnishings',
    industry: 'Furniture',
  },
]

export const featuredCities = [
  { name: 'Dallas', slug: 'dallas-texas', state: 'TX' },
  { name: 'Chicago', slug: 'chicago-illinois', state: 'IL' },
  { name: 'Miami', slug: 'miami-florida', state: 'FL' },
  { name: 'San Francisco', slug: 'san-francisco-california', state: 'CA' },
  { name: 'Houston', slug: 'houston-texas', state: 'TX' },
  { name: 'Atlanta', slug: 'atlanta-georgia', state: 'GA' },
  { name: 'Las Vegas', slug: 'las-vegas-nevada', state: 'NV' },
  { name: 'New Orleans', slug: 'new-orleans-louisiana', state: 'LA' },
]

export const comparisonTableRows = [
  { feature: 'Live ops team monitoring', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'note', note: 'You manage' },
  { feature: 'Special handling (fragile, temp, setup)', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'check', note: '' },
  { feature: 'Multi-stop routed deliveries', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'check', note: '' },
  { feature: 'White-label branded experience', unihop: 'check', uber: 'note', dd: 'note', inhouse: 'check', note: 'Limited' },
  { feature: 'Cargo vans & box trucks', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'note', note: 'If you own them' },
  { feature: 'No long-term contracts', unihop: 'check', uber: 'dim-check', dd: 'dim-check', inhouse: 'x', note: '' },
  { feature: 'No fleet to manage', unihop: 'check', uber: 'dim-check', dd: 'dim-check', inhouse: 'x', note: '' },
]

export type MediaDoc = {
  url?: string
  filename?: string
  alt?: string
  sizes?: {
    medium?: { url?: string; filename?: string }
    [key: string]: { url?: string; filename?: string } | undefined
  }
} | null

export function resolveMediaUrl(doc: MediaDoc, preferredSize?: string): string | null {
  if (!doc) return null
  if (preferredSize && doc.sizes?.[preferredSize]?.url) return doc.sizes[preferredSize]!.url!
  if (preferredSize && doc.sizes?.[preferredSize]?.filename) return `/media/${doc.sizes[preferredSize]!.filename}`
  if (doc.url) return doc.url
  if (doc.filename) return `/media/${doc.filename}`
  return null
}

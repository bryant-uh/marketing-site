import { Route, Truck, Users, ShieldCheck, Sofa, Zap, Package, type LucideIcon } from 'lucide-react'

export type DeliveryStyleEntry = {
  icon: LucideIcon
  name: string
  tagline: string
  startingFrom: string
  unit: string
  description: string
  bestFor: string[]
  highlight: boolean
}

export const deliveryStyles: DeliveryStyleEntry[] = [
  {
    icon: Truck,
    name: 'Standard',
    tagline: 'Everyday delivery at the lowest cost',
    startingFrom: '$10',
    unit: '',
    description:
      'Best for restaurants, retailers, and businesses sending regular orders. Routes through the best available courier for your market.',
    bestFor: ['Restaurants', 'Retail & e-commerce', 'Meal prep', 'Grocery delivery'],
    highlight: false,
  },
  {
    icon: Users,
    name: 'Hybrid',
    tagline: 'Dedicated pickup, optimized last mile',
    startingFrom: '$25',
    unit: '',
    description:
      'A dedicated professional picks up from your location, with courier handoff for last-mile delivery. Higher reliability, lower stacking risk.',
    bestFor: ['Florists', 'Catering & events', 'Bakeries', 'High-value orders'],
    highlight: false,
  },
  {
    icon: ShieldCheck,
    name: 'Special Handling',
    tagline: 'Dedicated pro for delicate or high-value items',
    startingFrom: '$35',
    unit: '',
    description:
      'A dedicated delivery professional handles your order from pickup to drop-off. Ideal for fragile, catered, or high-value shipments that need extra care.',
    bestFor: ['Catering', 'Flowers & gifts', 'Pharmacy', 'High-value retail'],
    highlight: true,
  },
  {
    icon: Sofa,
    name: 'Oversize',
    tagline: 'Large items, right vehicle, white-glove option',
    startingFrom: '$45',
    unit: '',
    description:
      'Choose from SUV, pickup truck, cargo van, or box truck. Optional assembly and stair carry add-ons. Priced by vehicle type and job complexity.',
    bestFor: ['Furniture stores', 'Appliances', 'Large retail', 'B2B equipment'],
    highlight: false,
  },
]

export type PricingFactor = {
  icon: LucideIcon
  title: string
  description: string
}

export const pricingFactors: PricingFactor[] = [
  {
    icon: Zap,
    title: 'Delivery style',
    description:
      'Standard, Hybrid, Special Handling, or Oversize — each is priced differently based on the level of service.',
  },
  {
    icon: Truck,
    title: 'Distance',
    description:
      'All styles include a distance component. Most deliveries under 15 miles land in a predictable range.',
  },
  {
    icon: Package,
    title: 'Vehicle size',
    description:
      'Oversize deliveries are priced by vehicle (SUV → box truck) and the number of delivery professionals needed.',
  },
  {
    icon: Route,
    title: 'Number of stops',
    description:
      'Multi-stop routes add cost for each stop, while batching deliveries may reduce the average price per delivery depending on distance and timing.',
  },
  {
    icon: Users,
    title: 'Volume',
    description:
      'Businesses with high monthly order volumes may qualify for discounted rates. Talk to sales to learn more.',
  },
]

export const trustItems: string[] = [
  'Distance-based pricing, billed per delivery',
  'No long-term contracts required',
  'Volume discounts available for 300+ deliveries/month',
]

import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import React from 'react'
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
import { getPayload } from 'payload'
import config from '@payload-config'

import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { AnimatedCounter } from '@/components/marketing/AnimatedCounter'

type MediaDoc = {
  url?: string
  filename?: string
  alt?: string
  sizes?: {
    medium?: { url?: string; filename?: string }
    [key: string]: { url?: string; filename?: string } | undefined
  }
} | null

function resolveMediaUrl(doc: MediaDoc, preferredSize?: string): string | null {
  if (!doc) return null
  if (preferredSize && doc.sizes?.[preferredSize]?.url) return doc.sizes[preferredSize]!.url!
  if (preferredSize && doc.sizes?.[preferredSize]?.filename) return `/media/${doc.sizes[preferredSize]!.filename}`
  if (doc.url) return doc.url
  if (doc.filename) return `/media/${doc.filename}`
  return null
}

const industryIcons: Record<string, LucideIcon> = {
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

export const metadata: Metadata = {
  title: 'UniHop | B2B Delivery for Local Businesses',
  description:
    'Reliable last-mile delivery for restaurants, florists, retail, and more. No platform commissions. Human dispatch. Nationwide.',
}

const portalRegisterHref = 'https://portal.unihop.app/register'
const talkToSalesHref = '/contact#quote-form'

const trustStats = [
  { value: '4.98/5', label: 'Average Delivery Rating' },
  { value: '100%', label: 'Pickup Completion Rate' },
  { value: '24/7/365', label: 'Order Acceptance' },
  { value: 'All 50 States', label: 'Nationwide Coverage' },
]

const painPoints = [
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

const steps = [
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

const differentiators: { title: string; description: string; icon: LucideIcon }[] = [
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

const integrations = [
  { name: 'Shopify', category: 'E-commerce' },
  { name: 'ezCater', category: 'Catering' },  
  { name: 'Cartwheel', category: 'Retail / Café' },
  { name: 'Custom API', category: 'Any Platform' },
]

const testimonials = [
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

const featuredCities = [
  { name: 'Dallas', slug: 'dallas-texas', state: 'TX' },
  { name: 'Chicago', slug: 'chicago-illinois', state: 'IL' },
  { name: 'Miami', slug: 'miami-florida', state: 'FL' },
  { name: 'San Francisco', slug: 'san-francisco-california', state: 'CA' },
  { name: 'Houston', slug: 'houston-texas', state: 'TX' },
  { name: 'Atlanta', slug: 'atlanta-georgia', state: 'GA' },
  { name: 'Las Vegas', slug: 'las-vegas-nevada', state: 'NV' },
  { name: 'New Orleans', slug: 'new-orleans-louisiana', state: 'LA' },
]

export default async function HomePage() {
  const payload = await getPayload({ config })
  const { docs: industries } = await payload.find({
    collection: 'industry-pages',
    where: { published: { equals: true } },
    depth: 1,
    limit: 8,
    sort: 'industryName',
  })

  return (
    <>
      {/* ── Hero ── */}
      <section className="uh-hero-gradient relative overflow-hidden text-white py-24 px-4">
        {/* dot pattern overlay */}
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
        {/* decorative orbs */}
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[480px]">

            {/* Left: Copy */}
            <div className="text-center lg:text-left">
              {/* badge with pulsing green dot */}
              <div className="uh-fade-up mb-5 inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-uh-green)]" />
                </span>
                Delivering in all 50 states
              </div>
              <h1 className="uh-fade-up-1 text-4xl font-bold leading-tight md:text-6xl mb-6">
                Stop Losing Customers<br className="hidden sm:block" /> to Bad Delivery
              </h1>
              <p className="uh-fade-up-2 text-lg text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Your customers expect fast, reliable delivery. UniHop delivers it — without destroying your margin. Human dispatch and professional drivers, nationwide.
              </p>
              <div className="uh-fade-up-3 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <CtaButton text="Create Account" href={portalRegisterHref} />
                <Link
                  href="/#how-it-works"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/30 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 transition-all"
                >
                  See How It Works →
                </Link>
              </div>
              <p className="uh-fade-up-3 mt-4 text-sm text-white/70">
                Need custom pricing, routed delivery, or rollout help?{' '}
                <Link
                  href={talkToSalesHref}
                  className="font-semibold text-white hover:text-[var(--color-uh-orange)] transition-colors"
                >
                  Talk to Sales
                </Link>
              </p>
              <p className="uh-fade-up-3 mt-4 text-xs text-white/40 font-medium">
                No contracts &nbsp;·&nbsp; No minimums &nbsp;·&nbsp; Pay per delivery
              </p>
            </div>

            {/* Right: Live Deliveries dashboard card */}
            <div className="hidden lg:block relative">
              <div className="uh-scale-in rounded-3xl bg-white/[0.08] backdrop-blur-lg border border-white/15 p-6 max-w-sm ml-auto">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-white font-bold text-base">Live Deliveries</h3>
                  <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-uh-green)] bg-[var(--color-uh-green)]/15 px-2.5 py-1 rounded-full">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-uh-green)]" />
                    </span>
                    8 active
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="rounded-2xl bg-white/[0.07] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-white text-sm font-semibold">Catering — 12 trays</p>
                        <p className="text-white/40 text-xs mt-0.5">Houston Convention Center</p>
                      </div>
                      <span className="px-2.5 py-1 bg-[var(--color-uh-green)]/15 text-[var(--color-uh-green)] text-xs font-bold rounded-full">En Route</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-[var(--color-uh-green)] to-[var(--color-uh-green)]/60 h-1.5 rounded-full w-[72%]" />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.07] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-white text-sm font-semibold">Flower arrangements (×8)</p>
                        <p className="text-white/40 text-xs mt-0.5">Routed — 5 of 8 stops done</p>
                      </div>
                      <span className="px-2.5 py-1 bg-[var(--color-uh-orange)]/15 text-[var(--color-uh-orange)] text-xs font-bold rounded-full">63%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-[var(--color-uh-orange)] to-[var(--color-uh-orange)]/60 h-1.5 rounded-full w-[63%]" />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.07] p-4 flex items-center justify-between">
                    <div>
                      <p className="text-white text-sm font-semibold">Furniture — sectional sofa</p>
                      <p className="text-white/40 text-xs mt-0.5">White-glove, 2-person team</p>
                    </div>
                    <span className="px-2.5 py-1 bg-white/10 text-white/60 text-xs font-bold rounded-full">Pickup</span>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                  {['S', 'M', 'J'].map((initial, i) => (
                    <div key={i} className="h-7 w-7 rounded-full bg-white/15 border-2 border-[var(--color-uh-blue)] flex items-center justify-center text-[10px] text-white font-bold">{initial}</div>
                  ))}
                  <p className="text-xs text-white/40 ml-1">Ops team monitoring all deliveries</p>
                </div>
              </div>

              {/* Floating confirmation notification */}
              <div className="uh-float absolute -left-8 top-14 rounded-2xl bg-white/[0.08] backdrop-blur-lg border border-white/15 p-3.5 max-w-[200px]">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[var(--color-uh-green)]/20 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-[var(--color-uh-green)]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold">Delivery confirmed</p>
                    <p className="text-white/40 text-[10px] mt-0.5 leading-relaxed">Photo proof uploaded · Signed by recipient</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Bar ── */}
      <section className="bg-[var(--color-uh-blue-dark)] text-white py-8 px-4">
        <div className="mx-auto max-w-5xl grid grid-cols-2 gap-6 sm:grid-cols-4">
          {trustStats.map((stat) => (
            <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </section>

      {/* ── Problem ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">The problem</p>
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">
              Delivery Shouldn&apos;t Cost You More Than It Makes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Businesses are caught between impossible choices: use expensive gig platforms that eat 15–30% of your margin, hire drivers you can't afford, or risk a bad experience that damages your brand.
            </p>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-3">
            {painPoints.map((point, i) => (
              <AnimateOnScroll key={point.title} delay={i * 100}>
                <div className="rounded-xl bg-white p-6 shadow-sm border-t-4 border-[var(--color-uh-blue)]/30 h-full">
                  <h3 className="font-semibold text-gray-900 mb-2">{point.title}</h3>
                  <p className="text-sm text-gray-600">{point.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section id="how-it-works" className="py-20 px-4 scroll-mt-24">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">How it works</p>
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">Start Delivering in Minutes, Not Months</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              No complex onboarding. No software to install. No fleet to manage.
            </p>
          </AnimateOnScroll>

          {/* Horizontal steps */}
          <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
            {/* Connecting gradient line (desktop only) */}
            <div className="hidden md:block absolute top-10 left-[20%] w-[60%] h-0.5 bg-gradient-to-r from-[var(--color-uh-blue)]/20 via-[var(--color-uh-orange)]/40 to-[var(--color-uh-green)]/30 pointer-events-none" />

            {steps.map((step, i) => (
              <AnimateOnScroll key={step.stepNumber} delay={i * 120} className="text-center relative">
                {/* Step number square — slight rotation, hover straightens */}
                <div
                  className={[
                    'w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-xl transition-transform duration-300 hover:rotate-0',
                    i === 2
                      ? 'bg-gradient-to-br from-[var(--color-uh-orange)] to-yellow-400 shadow-[var(--color-uh-orange)]/20 rotate-2'
                      : 'bg-gradient-to-br from-[var(--color-uh-blue)] to-[var(--color-uh-blue-light)] shadow-[var(--color-uh-blue)]/20',
                    i === 0 ? 'rotate-3' : i === 1 ? '-rotate-2' : '',
                  ].join(' ')}
                >
                  <span className={`text-3xl font-black ${i === 2 ? 'text-[var(--color-uh-blue)]' : 'text-[var(--color-uh-orange)]'}`}>
                    {step.stepNumber}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
              </AnimateOnScroll>
            ))}
          </div>

          <div className="mt-12 text-center">
            <CtaButton text="Create Account" href={portalRegisterHref} />
          </div>
        </div>
      </section>

      {/* ── Comparison Table ── */}
      <section className="py-20 px-4 bg-[var(--color-uh-blue)] relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-30" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--color-uh-green)]/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[var(--color-uh-orange)]/[0.04] blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-4">Why UniHop</p>
            <h2 className="text-3xl font-bold text-white leading-tight md:text-4xl">
              Not Just Another Courier App
            </h2>
            <p className="mt-4 text-white/55 text-lg max-w-xl mx-auto">
              Marketplace apps treat your delivery like a transaction. We treat it like our reputation.
            </p>
          </AnimateOnScroll>

          <AnimateOnScroll>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-white/55 text-xs font-semibold py-5 px-6 w-[30%]">Feature</th>
                    <th className="text-center py-5 px-4 w-[17.5%]">
                      <div className="inline-flex flex-col items-center gap-1">
                        <span className="text-[var(--color-uh-orange)] font-extrabold text-base">UniHop</span>
                        <span className="w-12 h-0.5 bg-gradient-to-r from-[var(--color-uh-orange)] to-[var(--color-uh-green)] rounded-full" />
                      </div>
                    </th>
                    <th className="text-center text-white/55 text-xs font-semibold py-5 px-4 w-[17.5%]">Uber Direct</th>
                    <th className="text-center text-white/55 text-xs font-semibold py-5 px-4 w-[17.5%]">DoorDash Drive</th>
                    <th className="text-center text-white/55 text-xs font-semibold py-5 px-4 w-[17.5%]">In-House Drivers</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { feature: 'Live ops team monitoring', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'note', note: 'You manage' },
                    { feature: 'Special handling (fragile, temp, setup)', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'check', note: '' },
                    { feature: 'Multi-stop routed deliveries', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'check', note: '' },
                    { feature: 'White-label branded experience', unihop: 'check', uber: 'note', dd: 'note', inhouse: 'check', note: 'Limited' },
                    { feature: 'Cargo vans & box trucks', unihop: 'check', uber: 'x', dd: 'x', inhouse: 'note', note: 'If you own them' },
                    { feature: 'No long-term contracts', unihop: 'check', uber: 'dim-check', dd: 'dim-check', inhouse: 'x', note: '' },
                    { feature: 'No fleet to manage', unihop: 'check', uber: 'dim-check', dd: 'dim-check', inhouse: 'x', note: '' },
                  ].map((row, i, arr) => (
                    <tr
                      key={row.feature}
                      className={`hover:bg-white/[0.02] transition-colors ${i < arr.length - 1 ? 'border-b border-white/[0.06]' : ''}`}
                    >
                      <td className="text-white/85 py-4 px-6 font-medium">{row.feature}</td>
                      {(['unihop', 'uber', 'dd', 'inhouse'] as const).map((col) => {
                        const val = row[col] as string
                        const note = (col === 'uber' || col === 'dd') && val === 'note'
                          ? 'Limited'
                          : col === 'inhouse' && val === 'note'
                          ? row.note
                          : null
                        return (
                          <td key={col} className="text-center py-4 px-4">
                            {val === 'check' && (
                              <span className="text-[var(--color-uh-green)] text-xl font-bold">✓</span>
                            )}
                            {val === 'dim-check' && (
                              <span className="text-[var(--color-uh-green)]/50 text-xl">✓</span>
                            )}
                            {val === 'x' && (
                              <span className="text-red-400/60 text-base font-bold">✕</span>
                            )}
                            {val === 'note' && note && (
                              <span className="text-white/30 text-xs">{note}</span>
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll className="text-center mt-10">
            <Link
              href="/vs/doordash"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-uh-orange)] hover:underline"
            >
              See the full comparison →
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <AnimateOnScroll className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">Industries</p>
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">Built for Every Local Business</h2>
            <p className="text-gray-600">Whether you&apos;re a restaurant, florist, or furniture store—UniHop scales to your industry.</p>
          </AnimateOnScroll>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(industries as any[]).map((ind, i) => {
              const Icon = industryIcons[ind.slug] ?? Package
              const imgDoc = ind.thumbnailImage ?? ind.hero?.heroImage ?? null
              const imageUrl = resolveMediaUrl(imgDoc, 'medium')
              const imageAlt = imgDoc?.alt ?? ind.industryName
              const description = ind.hero?.subheadline ?? ind.problem?.description ?? null
              return (
                <AnimateOnScroll key={ind.id ?? ind.slug} delay={i * 50}>
                  <Link
                    href={`/industries/${ind.slug}`}
                    className="uh-lift group flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full overflow-hidden"
                  >
                    <div className="relative h-36 bg-[var(--color-uh-blue)]/5 overflow-hidden shrink-0">
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={imageAlt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Icon className="h-12 w-12 text-[var(--color-uh-blue)]/20" />
                        </div>
                      )}
                      {imageUrl && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      )}
                    </div>
                    <div className="flex flex-col flex-1 p-4">
                      <h3 className="font-semibold text-[var(--color-uh-blue)] mb-1">{ind.industryName}</h3>
                      {description && (
                        <p className="text-sm text-gray-500 line-clamp-2 flex-1">{description}</p>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-uh-blue)] mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        Learn more →
                      </span>
                    </div>
                  </Link>
                </AnimateOnScroll>
              )
            })}
          </div>
          <AnimateOnScroll className="mt-10 text-center">
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-colors"
            >
              Browse all industries we serve →
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Differentiators ── */}
      <section className="py-20 px-4 bg-[var(--color-uh-blue-dark)] text-white relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-60" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--color-uh-green)]/[0.04] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[var(--color-uh-orange)]/[0.04] blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">What you get</p>
            <h2 className="text-3xl font-bold">Everything Included, Nothing Hidden</h2>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <AnimateOnScroll key={d.title} delay={i * 80}>
                <div className="uh-lift rounded-xl bg-white/[0.07] p-6 backdrop-blur-sm border border-white/10 h-full">
                  <d.icon className="h-8 w-8 text-[var(--color-uh-orange)] mb-3" />
                  <h3 className="font-semibold text-white mb-2">{d.title}</h3>
                  <p className="text-sm text-white/70">{d.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Integrations ── */}
      <section className="py-20 px-4 bg-gray-950 text-white relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-40" />
        <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-[var(--color-uh-blue)]/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <AnimateOnScroll>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-4">Integrations</p>
              <h2 className="text-3xl font-bold mb-5 leading-snug">Plug into Your Existing Stack</h2>
              <p className="text-white/60 mb-8 leading-relaxed">
                Connect UniHop to your POS, e-commerce platform, or custom app via our REST API. Orders can flow in automatically — no manual entry, no extra tools.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {integrations.map((int) => (
                  <div key={int.name} className="flex items-center gap-3 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3">
                    <div className="h-2 w-2 rounded-full bg-[var(--color-uh-green)] shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-white">{int.name}</p>
                      <p className="text-xs text-white/40">{int.category}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link href={talkToSalesHref} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-uh-orange)] hover:underline">
                <Zap className="h-4 w-4" />
                Talk to sales about API integration →
              </Link>
            </AnimateOnScroll>

            {/* Right: macOS code window */}
            <AnimateOnScroll delay={150}>
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                {/* macOS window chrome */}
                <div className="flex items-center gap-2 bg-gray-800 px-4 py-3">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="ml-3 text-xs text-gray-400 font-mono">POST /v1/delivery/order</span>
                </div>
                {/* code body */}
                <div className="bg-gray-950 p-5 font-mono text-xs leading-[1.8] overflow-x-auto">
                  <p><span className="text-gray-500">// Create a new delivery order</span></p>
                  <p className="mt-1"><span className="text-purple-400">const</span> <span className="text-blue-300">order</span> <span className="text-white">=</span> <span className="text-yellow-300">await</span> <span className="text-blue-300">unihop</span><span className="text-white">.</span><span className="text-green-400">createOrder</span><span className="text-white">({"{"}</span></p>
                  <p className="pl-5"><span className="text-orange-300">pickup</span><span className="text-white">:</span> <span className="text-green-300">&quot;123 Oak St, Miami FL&quot;</span><span className="text-white">,</span></p>
                  <p className="pl-5"><span className="text-orange-300">dropoff</span><span className="text-white">:</span> <span className="text-green-300">&quot;456 Elm Ave, Miami FL&quot;</span><span className="text-white">,</span></p>
                  <p className="pl-5"><span className="text-orange-300">vehicle</span><span className="text-white">:</span> <span className="text-green-300">&quot;sedan&quot;</span><span className="text-white">,</span></p>
                  <p className="pl-5"><span className="text-orange-300">items</span><span className="text-white">: [{"{"}</span></p>
                  <p className="pl-10"><span className="text-orange-300">description</span><span className="text-white">:</span> <span className="text-green-300">&quot;Restaurant Order #4821&quot;</span></p>
                  <p className="pl-5"><span className="text-white">{"}"}],</span></p>
                  <p className="pl-5"><span className="text-orange-300">notify_recipient</span><span className="text-white">:</span> <span className="text-blue-300">true</span></p>
                  <p><span className="text-white">{"}"});</span></p>
                  <p className="mt-3 text-gray-500">// → {"{"} id: &quot;ord_8k2x&quot;, status: &quot;dispatched&quot;, eta: &quot;14 min&quot; {"}"}</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">Partners</p>
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)]">What Our Partners Say</h2>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={i} delay={i * 100}>
                <div className="uh-lift rounded-xl bg-white p-6 shadow-sm border border-gray-100 h-full">
                  <p className="text-gray-700 italic mb-5 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{t.author}</div>
                    <div className="text-sm text-gray-500">{t.company} · {t.industry}</div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cities ── */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-10">
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">Delivering Across America</h2>
            <p className="text-gray-600">Available nationwide—all 50 states. Here are some of our thriving markets.</p>
          </AnimateOnScroll>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {featuredCities.map((city) => (
              <Link
                key={city.slug}
                href={`/delivery/${city.slug}`}
                className="uh-lift group rounded-xl border border-gray-200 p-4 text-center hover:border-[var(--color-uh-blue)] transition-colors"
              >
                <div className="font-semibold text-[var(--color-uh-blue)]">{city.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{city.state}</div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/cities" className="text-sm font-semibold text-[var(--color-uh-blue)] hover:underline">
              View all cities →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Need Pricing or Rollout Guidance?</h2>
          <p className="text-white/80 mb-8 text-lg">
            Talk to sales about routed programs, white-label delivery, and custom plans. If you are ready to move now, you can also create an account and start on your own.
          </p>
          <CtaButton text="Talk to Sales" href={talkToSalesHref} />
        </AnimateOnScroll>
      </section>
    </>
  )
}

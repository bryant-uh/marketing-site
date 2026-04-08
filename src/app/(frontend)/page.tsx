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
} from 'lucide-react'

import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { AnimatedCounter } from '@/components/marketing/AnimatedCounter'

export const metadata: Metadata = {
  title: 'UniHop | B2B Delivery for Local Businesses',
  description:
    'Reliable last-mile delivery for restaurants, florists, retail, and more. No platform commissions. Dedicated drivers. Human dispatch.',
}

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
    title: 'Tell Us Your Needs',
    description:
      'Share your delivery volume, service area, vehicle requirements, and customer expectations. No guessing, no one-size-fits-all.',
  },
  {
    stepNumber: 2,
    title: 'We Build Your Plan',
    description:
      'Our team designs a custom delivery operation for your business—the right vehicles, coverage, and pricing. You get a proposal within 24 hours.',
  },
  {
    stepNumber: 3,
    title: 'Your Customers Win',
    description:
      'Dedicated professional drivers deliver fast, friendly service. You keep the margin. Your customers come back.',
  },
]

const differentiators: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: 'Human-Monitored Dispatch',
    description:
      'A dispatch team monitors every delivery from 5 AM to midnight, seven days a week. When something goes wrong, we fix it before your customer knows.',
    icon: ShieldCheck,
  },
  {
    title: 'One Point of Contact',
    description:
      'You submit the order. We handle everything from dispatch to delivery confirmation — no dealing with courier support when something goes wrong.',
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
    title: 'Nationwide Coverage',
    description:
      'Available everywhere in the US — major metros, suburbs, and rural areas. Orders accepted 24/7 with automated fulfillment around the clock.',
    icon: MapPin,
  },
]

const industries: { name: string; slug: string; description: string; icon: LucideIcon }[] = [
  { name: 'Restaurants', slug: 'restaurant-delivery', description: 'Food arrives hot, fresh, and on time. No delivery mishaps. No lost sales.', icon: Utensils },
  { name: 'Catering & Events', slug: 'catering-delivery', description: 'Event-ready delivery. Timing is everything — we get it there on schedule.', icon: ChefHat },
  { name: 'Florists & Gifts', slug: 'florist-delivery', description: 'Delicate items handled with care. Same-day service. Happy recipients.', icon: Flower2 },
  { name: 'Retail & E-Commerce', slug: 'retail-delivery', description: 'Reliable same-day delivery. Your brand on every drop-off.', icon: ShoppingBag },
  { name: 'Bakery & Meal Prep', slug: 'bakery-delivery', description: 'Recurring routes and on-time delivery for time-sensitive goods.', icon: Cookie },
  { name: 'Grocery & Food Service', slug: 'grocery-delivery', description: 'Fresh goods delivered on schedule. No spoilage, no complaints.', icon: ShoppingCart },
  { name: 'Furniture & Large Items', slug: 'furniture-delivery', description: 'Heavy goods delivered safely. Special handling available.', icon: Sofa },
  { name: 'Pharmacies & Health', slug: 'pharmacy-delivery', description: 'Secure, discreet delivery. Fast turnaround when it matters most.', icon: Pill },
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
  { name: 'Baton Rouge', slug: 'baton-rouge-louisiana', state: 'LA' },
  { name: 'Chicago', slug: 'chicago-illinois', state: 'IL' },
  { name: 'Miami', slug: 'miami-florida', state: 'FL' },
  { name: 'San Francisco', slug: 'san-francisco-california', state: 'CA' },
  { name: 'Houston', slug: 'houston-texas', state: 'TX' },
  { name: 'Atlanta', slug: 'atlanta-georgia', state: 'GA' },
  { name: 'Las Vegas', slug: 'las-vegas-nevada', state: 'NV' },
  { name: 'New Orleans', slug: 'new-orleans-louisiana', state: 'LA' },
]

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-uh-blue)] via-[var(--color-uh-blue)] to-[var(--color-uh-blue-dark)] text-white py-24 px-4 min-h-[520px] flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1600&q=80"
          alt="Professional delivery driver with packages"
          fill
          className="object-cover opacity-15"
          priority
          sizes="100vw"
        />
        <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--color-uh-orange)]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[var(--color-uh-green)]/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl text-center w-full">
          <div className="uh-fade-up mb-4 inline-block rounded-full bg-[var(--color-uh-orange)]/20 px-4 py-1 text-sm font-medium text-[var(--color-uh-orange)]">
            B2B Delivery for Local Businesses
          </div>
          <h1 className="uh-fade-up-1 text-4xl font-bold leading-tight md:text-6xl mb-6">
            Stop Losing Customers<br className="hidden sm:block" /> to Bad Delivery
          </h1>
          <p className="uh-fade-up-2 text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Your customers expect fast, reliable, friendly delivery. UniHop delivers it—without destroying your margin. Dedicated drivers and human dispatch, nationwide.
          </p>
          <div className="uh-fade-up-3 flex flex-col sm:flex-row gap-4 justify-center">
            <CtaButton text="Get a Free Quote" href="/contact" />
            <Link
              href="/industries/restaurant-delivery"
              className="rounded-lg border-2 border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all"
            >
              See How It Works →
            </Link>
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
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">
              Delivery Shouldn't Cost You More Than It Makes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Businesses are caught between impossible choices: use expensive gig platforms that eat 15–30% of your margin, hire drivers you can't afford, or risk a bad experience that damages your brand.
            </p>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-3">
            {painPoints.map((point, i) => (
              <AnimateOnScroll key={point.title} delay={i * 100}>
                <div className="rounded-xl bg-white p-6 shadow-sm border-t-4 border-red-300 h-full">
                  <h3 className="font-semibold text-gray-900 mb-2">{point.title}</h3>
                  <p className="text-sm text-gray-600">{point.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Solution ── */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">A Better Way to Deliver</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              UniHop puts you in control. Dedicated drivers, transparent pricing, and human dispatch—so your customers get a great experience and your business keeps the margin.
            </p>
          </AnimateOnScroll>
          <ol className="space-y-8">
            {steps.map((step) => (
              <li key={step.stepNumber} className="flex gap-6 items-start">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-uh-orange)] font-bold text-lg text-[var(--color-uh-blue-dark)]">
                  {step.stepNumber}
                </span>
                <div className="pt-2">
                  <h3 className="font-semibold text-gray-900 text-lg">{step.title}</h3>
                  <p className="text-gray-600 mt-1">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <CtaButton text="Get a Free Quote" href="/contact" />
          </div>
        </div>
      </section>

      {/* ── Industries ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <AnimateOnScroll className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">Built for Every Local Business</h2>
            <p className="text-gray-600">Whether you're a restaurant, florist, or furniture store—UniHop scales to your industry.</p>
          </AnimateOnScroll>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group rounded-xl bg-white p-5 shadow-sm border border-gray-100 hover:border-[var(--color-uh-blue)] hover:shadow-md transition-all"
              >
                <ind.icon className="h-6 w-6 text-[var(--color-uh-orange)] mb-3" />
                <h3 className="font-semibold text-[var(--color-uh-blue)] mb-2">{ind.name}</h3>
                <p className="text-sm text-gray-500">{ind.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Differentiators ── */}
      <section className="py-20 px-4 bg-[var(--color-uh-blue)] text-white">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-center mb-12">Why UniHop Wins</h2>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <AnimateOnScroll key={d.title} delay={i * 80}>
                <div className="rounded-xl bg-white/10 p-6 backdrop-blur-sm border border-white/10 h-full">
                  <d.icon className="h-8 w-8 text-[var(--color-uh-orange)] mb-3" />
                  <h3 className="font-semibold text-white mb-2">{d.title}</h3>
                  <p className="text-sm text-white/70">{d.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll>
            <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] text-center mb-12">What Our Partners Say</h2>
          </AnimateOnScroll>
          <div className="grid gap-6 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <AnimateOnScroll key={i} delay={i * 100}>
                <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 h-full">
                  <p className="text-gray-700 italic mb-5 leading-relaxed">"{t.quote}"</p>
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
                className="group rounded-xl border border-gray-200 p-4 text-center hover:border-[var(--color-uh-blue)] hover:shadow-sm transition-all"
              >
                <div className="font-semibold text-[var(--color-uh-blue)]">{city.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{city.state}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="bg-gradient-to-br from-[var(--color-uh-blue)] to-[var(--color-uh-blue-dark)] text-white py-20 px-4">
        <AnimateOnScroll className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Upgrade Your Delivery?</h2>
          <p className="text-white/80 mb-8 text-lg">
            Get a free quote in 24 hours. No long-term contracts. No minimums. Just better delivery.
          </p>
          <CtaButton text="Get a Free Quote" href="/contact" />
        </AnimateOnScroll>
      </section>
    </>
  )
}

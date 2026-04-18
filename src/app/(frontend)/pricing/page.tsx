import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import {
  Truck,
  Users,
  ShieldCheck,
  Sofa,
  CheckCircle2,
  Phone,
  Zap,
  Package,
} from 'lucide-react'

import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'Delivery Pricing — UniHop',
  description:
    'Transparent, distance-based pricing for every delivery style. Standard starts from $10. Special Handling from $35. Oversize from $45. Get a custom quote for your business.',
}

// ── Delivery style cards ──────────────────────────────────────────────────────

const deliveryStyles = [
  {
    icon: Truck,
    name: 'Standard',
    tagline: 'Everyday delivery at the lowest cost',
    startingFrom: '$10',
    unit: '+ distance',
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
    unit: '+ distance',
    description:
      'A dedicated professional picks up from your location, with courier handoff for last-mile delivery. Higher reliability, lower stacking risk.',
    bestFor: ['Florists', 'Catering & events', 'Bakeries', 'High-value orders'],
    highlight: true,
  },
  {
    icon: ShieldCheck,
    name: 'Special Handling',
    tagline: 'Dedicated pro for delicate or high-value items',
    startingFrom: '$35',
    unit: '+ distance',
    description:
      'A dedicated delivery professional handles your order from pickup to drop-off. Ideal for fragile, catered, or high-value shipments that need extra care.',
    bestFor: ['Catering', 'Flowers & gifts', 'Pharmacy', 'High-value retail'],
    highlight: false,
  },
  {
    icon: Sofa,
    name: 'Oversize',
    tagline: 'Large items, right vehicle, white-glove option',
    startingFrom: '$45',
    unit: '+ distance',
    description:
      'Choose from SUV, pickup truck, cargo van, or box truck. Optional assembly and stair carry add-ons. Priced by vehicle type and job complexity.',
    bestFor: ['Furniture stores', 'Appliances', 'Large retail', 'B2B equipment'],
    highlight: false,
  },
]

// ── What affects your price ───────────────────────────────────────────────────

const pricingFactors = [
  {
    icon: Zap,
    title: 'Delivery style',
    description: 'Standard, Hybrid, Special Handling, or Oversize — each is priced differently based on the level of service.',
  },
  {
    icon: Truck,
    title: 'Distance',
    description: 'All styles include a distance component. Most deliveries under 15 miles land in a predictable range.',
  },
  {
    icon: Package,
    title: 'Vehicle size',
    description: 'Oversize deliveries are priced by vehicle (SUV → box truck) and the number of delivery professionals needed.',
  },
  {
    icon: Users,
    title: 'Volume',
    description: 'Businesses with high monthly order volumes may qualify for discounted rates. Talk to sales to learn more.',
  },
]

// ── Trust items ───────────────────────────────────────────────────────────────

const trustItems = [
  "No hidden fees — what you're quoted is what you pay",
  'Distance-based pricing, billed per delivery',
  'No long-term contracts required',
  'Volume discounts available for 300+ deliveries/month',
  'Additional Driver Compensation billed separately and transparently',
]

export default function PricingPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-3xl text-center">
          <AnimateOnScroll>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">
              Transparent pricing
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              Delivery Priced for How Your Business Works
            </h1>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              Distance-based pricing across four delivery styles. No subscriptions, no hidden fees.
              Pay per delivery — or talk to us about volume rates.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--color-uh-orange)] px-6 py-3 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all active:scale-95"
              >
                Get a Custom Quote
              </Link>
              <a
                href="https://portal.unihop.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/50 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all"
              >
                Create Account
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── B2B: Delivery Style Cards ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <AnimateOnScroll className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-2">
              For local businesses
            </p>
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">
              Four Delivery Styles, One Platform
            </h2>
            <p className="text-gray-500 mt-3 max-w-lg mx-auto text-sm">
              Every style uses the same dashboard and dispatch team. Choose the right one for your
              order type, or let your account manager help you decide.
            </p>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {deliveryStyles.map((style, i) => {
              const Icon = style.icon
              return (
                <AnimateOnScroll key={style.name} delay={i * 80}>
                  <div
                    className={`relative flex flex-col rounded-2xl border h-full p-6 transition-all ${
                      style.highlight
                        ? 'border-[var(--color-uh-blue)] bg-[var(--color-uh-blue)] text-white shadow-lg'
                        : 'border-gray-200 bg-white hover:border-[var(--color-uh-blue)]/30 hover:shadow-md'
                    }`}
                  >
                    {style.highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                        <span className="inline-block rounded-full bg-[var(--color-uh-orange)] px-3 py-1 text-xs font-bold text-[var(--color-uh-blue-dark)] whitespace-nowrap">
                          Most Popular
                        </span>
                      </div>
                    )}

                    <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl ${style.highlight ? 'bg-white/15' : 'bg-[var(--color-uh-blue)]/8'}`}>
                      <Icon className={`h-5 w-5 ${style.highlight ? 'text-white' : 'text-[var(--color-uh-blue)]'}`} />
                    </div>

                    <h3 className={`text-lg font-bold mb-1 ${style.highlight ? 'text-white' : 'text-[var(--color-uh-blue)]'}`}>
                      {style.name}
                    </h3>
                    <p className={`text-xs mb-4 ${style.highlight ? 'text-white/70' : 'text-gray-400'}`}>
                      {style.tagline}
                    </p>

                    {/* Starting from price */}
                    <div className="mb-4">
                      <span className={`text-3xl font-bold ${style.highlight ? 'text-[var(--color-uh-orange)]' : 'text-[var(--color-uh-blue)]'}`}>
                        {style.startingFrom}
                      </span>
                      <span className={`text-sm ml-1 ${style.highlight ? 'text-white/60' : 'text-gray-400'}`}>
                        {style.unit}
                      </span>
                      <p className={`text-[11px] mt-0.5 ${style.highlight ? 'text-white/50' : 'text-gray-300'}`}>
                        Starting from · final price varies by distance
                      </p>
                    </div>

                    <p className={`text-sm leading-relaxed mb-5 flex-1 ${style.highlight ? 'text-white/80' : 'text-gray-600'}`}>
                      {style.description}
                    </p>

                    <div>
                      <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${style.highlight ? 'text-white/50' : 'text-gray-400'}`}>
                        Best for
                      </p>
                      <ul className="space-y-1">
                        {style.bestFor.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-sm">
                            <CheckCircle2
                              className={`h-3.5 w-3.5 shrink-0 ${style.highlight ? 'text-[var(--color-uh-orange)]' : 'text-[var(--color-uh-green)]'}`}
                            />
                            <span className={style.highlight ? 'text-white/80' : 'text-gray-600'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </AnimateOnScroll>
              )
            })}
          </div>

          {/* Footnote */}
          <p className="text-center text-xs text-gray-400 mt-6">
            Prices shown are starting rates for most U.S. markets. Regional adjustments may apply in select cities.
            Additional Driver Compensation is billed separately.{' '}
            <Link href="/contact#quote-form" className="text-[var(--color-uh-blue)] hover:underline">
              Contact us
            </Link>{' '}
            for a quote tailored to your location and volume.
          </p>
        </div>
      </section>

      {/* ── What affects your price ── */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-5xl">
          <AnimateOnScroll className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)]">What Affects Your Price</h2>
            <p className="text-gray-500 mt-2 text-sm max-w-md mx-auto">
              All pricing is transparent and distance-based. No subscriptions, no surprise fees.
            </p>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pricingFactors.map((factor, i) => {
              const Icon = factor.icon
              return (
                <AnimateOnScroll key={factor.title} delay={i * 60}>
                  <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-uh-blue)]/8">
                      <Icon className="h-4.5 w-4.5 text-[var(--color-uh-blue)]" />
                    </div>
                    <h3 className="font-semibold text-[var(--color-uh-blue)] mb-1 text-sm">{factor.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{factor.description}</p>
                  </div>
                </AnimateOnScroll>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="py-12 px-4 bg-gray-50 border-y border-gray-100">
        <div className="mx-auto max-w-3xl">
          <AnimateOnScroll className="text-center mb-6">
            <h2 className="text-lg font-bold text-[var(--color-uh-blue)]">No Surprises</h2>
          </AnimateOnScroll>
          <ul className="space-y-3">
            {trustItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[var(--color-uh-green)] shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Consumer / Shopper section ── */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-gray-100 bg-gray-50 p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-1">
                Shopping for yourself?
              </p>
              <h2 className="text-xl font-bold text-[var(--color-uh-blue)] mb-2">
                Consumer Deliveries Start at $14.99
              </h2>
              <p className="text-sm text-gray-600">
                Order from local restaurants, boutiques, florists, and more — and we'll deliver
                straight to your door. Pricing is per delivery, based on distance, starting at
                $14.99 for the first 15 miles.
              </p>
            </div>
            <a
              href="https://unihop.app"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
            >
              Place an Order
            </a>
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-2xl text-center">
          <AnimateOnScroll>
            <Phone className="h-10 w-10 text-[var(--color-uh-orange)] mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-3">
              Want a Quote for Your Business?
            </h2>
            <p className="text-white/70 mb-6 max-w-md mx-auto">
              Every business is different. Tell us about your volume, delivery types, and markets —
              and we'll build a pricing plan that fits.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[var(--color-uh-orange)] px-6 py-3 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all active:scale-95"
              >
                Talk to Sales
              </Link>
              <a
                href="https://portal.unihop.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/50 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-all"
              >
                Create Account
              </a>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import React from 'react'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import { MapPin } from 'lucide-react'

import { ZipSearch } from '@/components/marketing/ZipSearch'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export const metadata: Metadata = {
  title: 'UniHop Delivery Cities — We Deliver Everywhere in the U.S.',
  description:
    'UniHop provides monitored last-mile delivery for local businesses in every city across the United States. Find your city or check your zip code.',
}

type CityDoc = {
  id: string
  cityName: string
  stateName: string
  slug: string
}

async function getAllCities(): Promise<CityDoc[]> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'city-pages',
    where: { published: { equals: true } },
    limit: 2000,
    select: { cityName: true, stateName: true, slug: true },
    sort: 'stateName',
  })
  return result.docs as unknown as CityDoc[]
}

/** Group cities by state, sort both state and city names alphabetically */
function groupByState(cities: CityDoc[]): Map<string, CityDoc[]> {
  const map = new Map<string, CityDoc[]>()
  for (const city of cities) {
    const state = city.stateName || 'Other'
    if (!map.has(state)) map.set(state, [])
    map.get(state)!.push(city)
  }
  for (const [, stateCities] of map) {
    stateCities.sort((a, b) => a.cityName.localeCompare(b.cityName))
  }
  return new Map([...map.entries()].sort(([a], [b]) => a.localeCompare(b)))
}

export default async function CitiesIndexPage() {
  const cities = await getAllCities()
  const byState = groupByState(cities)

  return (
    <>
      {/* ── Hero ── */}
      <section className="uh-hero-gradient text-white py-16 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="relative mx-auto max-w-4xl text-center">
          <AnimateOnScroll>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-3">
              Nationwide Coverage
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              UniHop Delivers Everywhere in the U.S.
            </h1>
            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
              All 50 states. Every city. Not sure if we reach your exact area? Enter your zip code.
            </p>
            <div className="flex justify-center">
              <ZipSearch />
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── Trust bar ── */}
      <section className="bg-white border-b border-gray-100 py-6 px-4">
        <div className="mx-auto max-w-4xl flex flex-wrap items-center justify-center gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-[var(--color-uh-blue)]">All 50 States</div>
            <div className="text-xs text-gray-500 mt-0.5">Nationwide coverage</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-2xl font-bold text-[var(--color-uh-blue)]">Same-Day</div>
            <div className="text-xs text-gray-500 mt-0.5">Available in most markets</div>
          </div>
          <div className="w-px h-8 bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-2xl font-bold text-[var(--color-uh-blue)]">Human Dispatch</div>
            <div className="text-xs text-gray-500 mt-0.5">Real monitoring on every order</div>
          </div>
        </div>
      </section>

      {/* ── City directory ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <AnimateOnScroll className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-2">
              Featured Markets
            </h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">
              We've published detailed delivery guides for these cities. Don't see yours? We still
              deliver there — use the zip lookup above or{' '}
              <Link href="/contact" className="text-[var(--color-uh-blue)] hover:underline">
                contact us
              </Link>
              .
            </p>
          </AnimateOnScroll>

          {byState.size > 0 ? (
            <div className="space-y-10">
              {[...byState.entries()].map(([state, stateCities]) => (
                <AnimateOnScroll key={state}>
                  <div>
                    {/* State header */}
                    <div className="flex items-center gap-3 mb-4">
                      <MapPin className="h-4 w-4 text-[var(--color-uh-orange)] shrink-0" />
                      <h3 className="text-base font-bold text-[var(--color-uh-blue)]">{state}</h3>
                      <div className="flex-1 h-px bg-gray-200" />
                    </div>

                    {/* City links */}
                    <div className="flex flex-wrap gap-2">
                      {stateCities.map((city) => (
                        <Link
                          key={city.id}
                          href={`/delivery/${city.slug}`}
                          className="inline-flex items-center rounded-md bg-[var(--color-uh-blue)] px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:brightness-110 hover:-translate-y-0.5 transition-all duration-150"
                        >
                          {city.cityName}
                        </Link>
                      ))}
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg font-medium mb-2">City guides coming soon</p>
              <p className="text-gray-400 text-sm max-w-sm mx-auto">
                We're publishing detailed guides for every market we serve. In the meantime, use
                the zip code checker above to confirm your area.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Don't see your city? ── */}
      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-3xl text-center">
          <AnimateOnScroll>
            <h2 className="text-2xl font-bold text-[var(--color-uh-blue)] mb-3">
              Don't see your city listed?
            </h2>
            <p className="text-gray-600 mb-6">
              UniHop operates in every U.S. market. Individual city guides are added as we publish
              localized content — but your city is covered. Check your zip above or talk to our team.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact#quote-form"
                className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-white hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                Talk to Sales
              </Link>
              <a
                href="https://portal.unihop.app/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-all"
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

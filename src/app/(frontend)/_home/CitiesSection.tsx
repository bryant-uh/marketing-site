import Link from 'next/link'
import { featuredCities } from './homeConstants'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function CitiesSection() {
  return (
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
  )
}

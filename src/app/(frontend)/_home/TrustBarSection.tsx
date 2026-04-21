import { trustStats } from './homeConstants'
import { AnimatedCounter } from '@/components/marketing/AnimatedCounter'

export function TrustBarSection() {
  return (
    <section className="bg-[var(--color-uh-blue-dark)] text-white py-8 px-4">
      <div className="mx-auto max-w-5xl grid grid-cols-2 gap-6 sm:grid-cols-4">
        {trustStats.map((stat) => (
          <AnimatedCounter key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  )
}

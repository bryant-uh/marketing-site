import { trustStats } from '../../../../content/home'
import { AnimatedCounter } from '@/components/marketing/AnimatedCounter'

export function TrustBarSection() {
  return (
    <section className="bg-white border-b border-gray-100 py-8 px-4">
      <div className="mx-auto max-w-5xl grid grid-cols-2 gap-6 sm:grid-cols-4">
        {trustStats.map((stat) => (
          <AnimatedCounter
            key={stat.label}
            value={stat.value}
            label={stat.label}
            valueClassName="text-2xl font-bold text-[var(--color-uh-blue)]"
            labelClassName="text-xs text-gray-500 mt-1"
          />
        ))}
      </div>
    </section>
  )
}

import { differentiators } from './homeConstants'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function DifferentiatorsSection() {
  return (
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
  )
}

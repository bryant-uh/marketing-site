import Link from 'next/link'
import { deliveryStyles } from '../../../../content/home'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function DeliveryStylesSection() {
  return (
    <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
      <div className="mx-auto max-w-5xl">
        <AnimateOnScroll className="text-center mb-12">
          <p className="uh-eyebrow mb-3">Delivery styles</p>
          <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-4">Match the Right Delivery to the Job</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Not every order is the same. UniHop offers four delivery styles so you can choose what fits your operation — without paying for more than you need.
          </p>
        </AnimateOnScroll>

        <div className="grid gap-6 sm:grid-cols-2">
          {deliveryStyles.map((style, i) => (
            <AnimateOnScroll key={style.name} delay={i * 80}>
              <div className="uh-lift rounded-xl bg-white p-6 border border-gray-200 h-full flex flex-col">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-uh-blue)]/8 flex items-center justify-center shrink-0">
                    <style.icon className="h-5 w-5 text-[var(--color-uh-blue)]" />
                  </div>
                  <div>
                    <h3 className="uh-h3 text-[var(--color-uh-blue)]">{style.name}</h3>
                    <p className="text-sm text-[var(--color-uh-orange)] font-semibold mt-0.5">{style.tagline}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed flex-1">{style.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {style.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium text-[var(--color-uh-blue)]/70 bg-[var(--color-uh-blue)]/6 px-2.5 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll className="mt-10 text-center">
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-uh-blue)] hover:underline"
          >
            See pricing for each delivery style →
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

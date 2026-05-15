import { painPoints } from '../../../../content/home'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function ProblemSection() {
  return (
    <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
      <div className="mx-auto max-w-5xl">
        <AnimateOnScroll className="text-center mb-12">
          <p className="uh-eyebrow mb-3">The problem</p>
          <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-4">
            Delivery Shouldn&apos;t Cost You More Than It Makes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Businesses are caught between impossible choices: use expensive gig platforms that eat 15–30% of your margin, hire drivers you can&apos;t afford, or risk a bad experience that damages your brand.
          </p>
        </AnimateOnScroll>
        <div className="grid gap-6 sm:grid-cols-3">
          {painPoints.map((point, i) => (
            <AnimateOnScroll key={point.title} delay={i * 100}>
              <div className="rounded-xl bg-white p-6 shadow-sm border border-gray-200 h-full">
                <h3 className="font-semibold text-gray-900 mb-2">{point.title}</h3>
                <p className="text-sm text-gray-600">{point.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

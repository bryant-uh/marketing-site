import { testimonials } from './homeConstants'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function TestimonialsSection() {
  return (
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
  )
}

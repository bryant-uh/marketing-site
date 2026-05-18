import { getAllTestimonials } from '@/lib/content/testimonials'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import Image from 'next/image'

export async function TestimonialsSection() {
  const all = await getAllTestimonials()
  const testimonials = all.filter((t) => t.featured)

  if (testimonials.length === 0) return null

  return (
    <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
      <div className="mx-auto max-w-5xl">
        <AnimateOnScroll className="text-center mb-12">
          <p className="uh-eyebrow mb-3">From the businesses we serve</p>
          <h2 className="uh-h2 text-[var(--color-uh-blue)]">What Businesses Are Saying</h2>
        </AnimateOnScroll>
        <div className="grid gap-6 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimateOnScroll key={t.slug} delay={i * 100}>
              <div className="uh-lift rounded-xl bg-white p-6 shadow-sm border border-gray-200 border-l-4 border-l-[var(--color-uh-orange)] h-full flex flex-col">
                <span className="text-5xl font-black text-[var(--color-uh-orange)] leading-none mb-2 select-none">&ldquo;</span>
                <p className="text-gray-700 italic mb-5 leading-relaxed flex-1">{t.quote}</p>
                <div className="border-t border-gray-100 pt-4 flex items-center gap-3">
                  {t.photo && (
                    <div className="h-10 w-10 rounded-full overflow-hidden border border-gray-200 shrink-0">
                      <Image
                        src={t.photo}
                        alt={t.author}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div>
                    <div className="font-semibold text-gray-900">{t.author}</div>
                    <div className="text-sm text-gray-500">
                      {[t.authorTitle, t.company].filter(Boolean).join(' · ')}
                    </div>
                  </div>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}

import { homeFaqs } from '../../../../content/home'
import { FaqAccordion } from '@/components/marketing/FaqAccordion'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function FaqSection() {
  return (
    <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
      <div className="mx-auto max-w-3xl">
        <AnimateOnScroll className="text-center mb-12">
          <p className="uh-eyebrow mb-3">FAQ</p>
          <h2 className="uh-h2 text-[var(--color-uh-blue)]">Common Questions</h2>
        </AnimateOnScroll>
        <AnimateOnScroll>
          <div className="rounded-2xl bg-white border border-gray-200 px-6 md:px-10">
            <FaqAccordion faqs={homeFaqs} pageUrl="/" />
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

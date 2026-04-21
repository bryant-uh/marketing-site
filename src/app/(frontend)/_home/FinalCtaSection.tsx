import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { CtaButton } from '@/components/marketing/CtaButton'

interface FinalCtaSectionProps {
  talkToSalesHref: string
}

export function FinalCtaSection({ talkToSalesHref }: FinalCtaSectionProps) {
  return (
    <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden">
      <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
      <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-bold mb-4">Need Pricing or Rollout Guidance?</h2>
        <p className="text-white/80 mb-8 text-lg">
          Talk to sales about routed programs, white-label delivery, and custom plans. If you are ready to move now, you can also create an account and start on your own.
        </p>
        <CtaButton text="Talk to Sales" href={talkToSalesHref} />
      </AnimateOnScroll>
    </section>
  )
}

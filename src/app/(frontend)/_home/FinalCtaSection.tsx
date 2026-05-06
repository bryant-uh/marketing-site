import Link from 'next/link'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { CtaButton } from '@/components/marketing/CtaButton'

interface FinalCtaSectionProps {
  portalRegisterHref: string
  talkToSalesHref: string
}

export function FinalCtaSection({ portalRegisterHref, talkToSalesHref }: FinalCtaSectionProps) {
  return (
    <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden">
      <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
      <AnimateOnScroll className="relative mx-auto max-w-2xl text-center">
        <h2 className="uh-h2 text-white mb-4">Ready to Hand Off the Delivery Headache?</h2>
        <p className="text-white/80 mb-8 text-lg">
          Whether you&apos;re replacing a marketplace, supplementing in-house drivers, or adding delivery to your business for the first time — we&apos;ll help you find the right fit.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <CtaButton text="Talk to Sales" href={talkToSalesHref} />
          <Link
            href={portalRegisterHref}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/30 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 transition-all"
          >
            Create Account →
          </Link>
        </div>
        <p className="mt-5 text-sm text-white/50">No contracts &nbsp;·&nbsp; No minimums &nbsp;·&nbsp; Pay per delivery</p>
      </AnimateOnScroll>
    </section>
  )
}

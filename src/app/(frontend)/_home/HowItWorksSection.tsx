import Link from 'next/link'
import { steps } from './homeConstants'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { CtaButton } from '@/components/marketing/CtaButton'

interface HowItWorksSectionProps {
  portalRegisterHref: string
}

export function HowItWorksSection({ portalRegisterHref }: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-20 px-4 scroll-mt-24">
      <div className="mx-auto max-w-5xl">
        <AnimateOnScroll className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-3">How it works</p>
          <h2 className="text-3xl font-bold text-[var(--color-uh-blue)] mb-4">Start Delivering in Minutes, Not Months</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            No complex onboarding. No software to install. No fleet to manage.
          </p>
        </AnimateOnScroll>

        {/* Horizontal steps */}
        <div className="relative grid md:grid-cols-3 gap-10 md:gap-6">
          {/* Connecting gradient line (desktop only) */}
          <div className="hidden md:block absolute top-10 left-[20%] w-[60%] h-0.5 bg-gradient-to-r from-[var(--color-uh-blue)]/20 via-[var(--color-uh-orange)]/40 to-[var(--color-uh-green)]/30 pointer-events-none" />

          {steps.map((step, i) => (
            <AnimateOnScroll key={step.stepNumber} delay={i * 120} className="text-center relative">
              {/* Step number square — slight rotation, hover straightens */}
              <div
                className={[
                  'w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 shadow-xl transition-transform duration-300 hover:rotate-0',
                  i === 2
                    ? 'bg-gradient-to-br from-[var(--color-uh-orange)] to-yellow-400 shadow-[var(--color-uh-orange)]/20 rotate-2'
                    : 'bg-gradient-to-br from-[var(--color-uh-blue)] to-[var(--color-uh-blue-light)] shadow-[var(--color-uh-blue)]/20',
                  i === 0 ? 'rotate-3' : i === 1 ? '-rotate-2' : '',
                ].join(' ')}
              >
                <span className={`text-3xl font-black ${i === 2 ? 'text-[var(--color-uh-blue)]' : 'text-[var(--color-uh-orange)]'}`}>
                  {step.stepNumber}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="mt-12 text-center">
          <CtaButton text="Create Account" href={portalRegisterHref} />
        </div>
      </div>
    </section>
  )
}

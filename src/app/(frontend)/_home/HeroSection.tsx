import Link from 'next/link'
import { CtaButton } from '@/components/marketing/CtaButton'

interface HeroSectionProps {
  portalRegisterHref: string
  talkToSalesHref: string
}

export function HeroSection({ portalRegisterHref, talkToSalesHref }: HeroSectionProps) {
  return (
    <section className="uh-hero-gradient relative overflow-hidden text-white py-24 px-4">
      {/* dot pattern overlay */}
      <div className="uh-dot-pattern absolute inset-0 pointer-events-none" />
      {/* decorative orbs */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-80 w-80 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[480px]">

          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            {/* badge with pulsing green dot */}
            <div className="uh-fade-up mb-5 inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur border border-white/15 px-4 py-1.5 text-sm font-medium text-white/80">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[var(--color-uh-green)]" />
              </span>
              Delivering in all 50 states
            </div>
            <h1 className="uh-fade-up-1 text-4xl font-bold leading-tight tracking-[-0.02em] md:text-6xl mb-6">
              Stop Losing Customers<br className="hidden sm:block" /> to Bad Delivery
            </h1>
            <p className="uh-fade-up-2 text-lg text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              UniHop pairs nationwide delivery with a live operations team that monitors every order from pickup to drop-off — so you keep your margin, your customers, and your peace of mind.
            </p>
            <div className="uh-fade-up-3 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <CtaButton text="Create Account" href={portalRegisterHref} />
              <Link
                href="/#how-it-works"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-white/30 px-6 py-3 text-center text-sm font-semibold text-white hover:bg-white/10 transition-all"
              >
                See How It Works →
              </Link>
            </div>
            <p className="uh-fade-up-3 mt-4 text-sm text-white/70">
              Need custom pricing, routed delivery, or rollout help?{' '}
              <Link
                href={talkToSalesHref}
                className="font-semibold text-white hover:text-[var(--color-uh-orange)] transition-colors"
              >
                Talk to Sales
              </Link>
            </p>
            <p className="uh-fade-up-3 mt-4 text-xs text-white/40 font-medium">
              No contracts &nbsp;·&nbsp; No minimums &nbsp;·&nbsp; Pay per delivery
            </p>
          </div>

          {/* Right: Live Deliveries dashboard card */}
          <div className="hidden lg:block relative">
            <div className="uh-scale-in rounded-3xl bg-white/[0.08] backdrop-blur-lg border border-white/15 p-6 max-w-sm ml-auto">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-bold text-base">Live Deliveries</h3>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-uh-green)] bg-[var(--color-uh-green)]/15 px-2.5 py-1 rounded-full">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-uh-green)] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-uh-green)]" />
                  </span>
                  8 active
                </span>
              </div>
              <div className="space-y-3">
                <div className="rounded-2xl bg-white/[0.07] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-white text-sm font-semibold">Catering — 12 trays</p>
                      <p className="text-white/40 text-xs mt-0.5">Houston Convention Center</p>
                    </div>
                    <span className="px-2.5 py-1 bg-[var(--color-uh-green)]/15 text-[var(--color-uh-green)] text-xs font-bold rounded-full">En Route</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-[var(--color-uh-green)] to-[var(--color-uh-green)]/60 h-1.5 rounded-full w-[72%]" />
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.07] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-white text-sm font-semibold">Flower arrangements (×8)</p>
                      <p className="text-white/40 text-xs mt-0.5">Routed — 5 of 8 stops done</p>
                    </div>
                    <span className="px-2.5 py-1 bg-[var(--color-uh-orange)]/15 text-[var(--color-uh-orange)] text-xs font-bold rounded-full">63%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-gradient-to-r from-[var(--color-uh-orange)] to-[var(--color-uh-orange)]/60 h-1.5 rounded-full w-[63%]" />
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.07] p-4 flex items-center justify-between">
                  <div>
                    <p className="text-white text-sm font-semibold">Furniture — sectional sofa</p>
                    <p className="text-white/40 text-xs mt-0.5">White-glove, 2-person team</p>
                  </div>
                  <span className="px-2.5 py-1 bg-white/10 text-white/60 text-xs font-bold rounded-full">Pickup</span>
                </div>
              </div>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2">
                {['S', 'M', 'J'].map((initial, i) => (
                  <div key={i} className="h-7 w-7 rounded-full bg-white/15 border-2 border-[var(--color-uh-blue)] flex items-center justify-center text-[10px] text-white font-bold">{initial}</div>
                ))}
                <p className="text-xs text-white/40 ml-1">Ops team monitoring all deliveries</p>
              </div>
            </div>

            {/* Floating confirmation notification */}
            <div className="uh-float absolute -left-8 top-14 rounded-2xl bg-white/[0.08] backdrop-blur-lg border border-white/15 p-3.5 max-w-[200px]">
              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[var(--color-uh-green)]/20 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-[var(--color-uh-green)]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-xs font-bold">Delivery confirmed</p>
                  <p className="text-white/40 text-[10px] mt-0.5 leading-relaxed">Photo proof uploaded · Signed by recipient</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

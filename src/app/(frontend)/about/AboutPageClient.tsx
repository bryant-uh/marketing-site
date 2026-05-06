import React from 'react'
import Link from 'next/link'
import {
  ShieldCheck,
  Eye,
  Award,
  Settings,
  MapPin,
  Clock,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { CtaButton } from '@/components/marketing/CtaButton'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Eye,
  Award,
  Settings,
  MapPin,
  Clock,
  Users,
}

type Testimonial = {
  id: string | number
  quote: string
  author: string
  authorTitle?: string | null
  company?: string | null
}

type AboutData = {
  hero?: {
    headline?: string | null
    subheadline?: string | null
    ctaText?: string | null
    ctaLink?: string | null
  } | null
  missionStatement?: string | null
  story?: string | null
  howItWorks?: {
    headline?: string | null
    steps?: Array<{
      stepNumber?: number | null
      title?: string | null
      description?: string | null
    }> | null
  } | null
  values?: Array<{
    title?: string | null
    description?: string | null
    icon?: string | null
  }> | null
  stats?: Array<{
    value?: string | null
    label?: string | null
  }> | null
  featuredTestimonials?: Array<Testimonial | string | number> | null
  finalCta?: {
    headline?: string | null
    subheadline?: string | null
    ctaText?: string | null
    ctaLink?: string | null
  } | null
}

export default function AboutPageClient({ data }: { data: AboutData }) {
  const hero = data.hero
  const howItWorks = data.howItWorks
  const values = data.values ?? []
  const stats = data.stats ?? []
  const testimonials = (data.featuredTestimonials ?? []).filter(
    (t): t is Testimonial => typeof t === 'object' && t !== null && 'quote' in t,
  )
  const finalCta = data.finalCta

  // Split story into paragraphs on blank lines
  const storyParagraphs = data.story
    ? data.story.split(/\n\n+/).filter((p) => p.trim())
    : []

  return (
    <>
      {/* ── 1. Hero ── */}
      <section className="uh-hero-gradient text-white py-24 px-4 relative overflow-hidden">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <div className="relative max-w-4xl mx-auto text-center">
          <AnimateOnScroll>
            <h1 className="uh-h1 mb-6 leading-tight">
              {hero?.headline ?? 'Delivery, Managed.'}
            </h1>
            <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              {hero?.subheadline ??
                'UniHop is a monitored last-mile delivery service for businesses that need more than just a courier app.'}
            </p>
            <CtaButton
              text={hero?.ctaText ?? 'See How It Works'}
              href={hero?.ctaLink ?? '/#how-it-works'}
            />
          </AnimateOnScroll>
        </div>
      </section>


      {/* ── 2. Mission Statement ── */}
      {data.missionStatement && (
        <section className="py-16 px-4 bg-white">
          <AnimateOnScroll className="max-w-3xl mx-auto border-l-4 border-[var(--color-uh-green)] pl-8">
            <p className="text-2xl font-semibold text-[var(--color-uh-blue)] italic leading-relaxed">
              &ldquo;{data.missionStatement}&rdquo;
            </p>
          </AnimateOnScroll>
        </section>
      )}

      {/* ── 3. Story ── */}
      {storyParagraphs.length > 0 && (
        <section className="py-20 px-4 bg-white">
          <div className="mx-auto max-w-5xl grid gap-12 md:grid-cols-2 items-center">
            <AnimateOnScroll className="space-y-5">
              {storyParagraphs.map((para, i) => (
                <p key={i} className="text-gray-600 leading-relaxed">
                  {para.trim()}
                </p>
              ))}
            </AnimateOnScroll>
            <AnimateOnScroll delay={150} className="hidden md:flex items-center justify-center">
              <div className="rounded-2xl bg-[var(--color-uh-cream)] border border-gray-100 p-10 text-center w-full">
                <div className="text-5xl font-bold text-[var(--color-uh-blue)] mb-2">2021</div>
                <div className="text-sm text-gray-500 mb-8">Founded</div>
                <div className="text-5xl font-bold text-[var(--color-uh-orange)] mb-2">4.98/5</div>
                <div className="text-sm text-gray-500 mb-8">Customer Rating</div>
                <div className="text-5xl font-bold text-[var(--color-uh-blue)] mb-2">50</div>
                <div className="text-sm text-gray-500">US States Served</div>
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* ── 4. How It Works ── */}
      {howItWorks?.steps && howItWorks.steps.length > 0 && (
        <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
          <div className="max-w-4xl mx-auto">
            <AnimateOnScroll className="text-center mb-12">
              <p className="uh-eyebrow mb-2">How it works</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                {howItWorks.headline ?? 'Monitored Delivery — Not Just a Courier App'}
              </h2>
            </AnimateOnScroll>
            <ol className="space-y-8">
              {howItWorks.steps.map((step, i) => (
                <li key={i}>
                  <AnimateOnScroll delay={i * 100} className="flex gap-6 items-start">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-uh-orange)] font-bold text-lg text-[var(--color-uh-blue-dark)]">
                      {step.stepNumber ?? i + 1}
                    </span>
                    <div className="pt-2">
                      <h3 className="font-semibold text-gray-900 text-lg">{step.title}</h3>
                      <p className="text-gray-600 mt-1 leading-relaxed">{step.description}</p>
                    </div>
                  </AnimateOnScroll>
                </li>
              ))}
            </ol>
            <div className="mt-10 text-center">
              <Link
                href="/#how-it-works"
                className="text-[var(--color-uh-blue)] font-semibold hover:underline"
              >
                Learn more about how UniHop works →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── 5. Values ── */}
      {values.length > 0 && (
        <section className="py-20 px-4 bg-white">
          <div className="max-w-5xl mx-auto">
            <AnimateOnScroll className="text-center mb-12">
              <p className="uh-eyebrow mb-2">Our principles</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">How We Work</h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2">
              {values.map((value, i) => {
                const IconComponent = value.icon ? iconMap[value.icon] : null
                return (
                  <AnimateOnScroll
                    key={i}
                    delay={i * 80}
                    className="rounded-xl border border-gray-200 p-6 hover:border-[var(--color-uh-green)] transition-colors"
                  >
                    {IconComponent && (
                      <IconComponent className="h-8 w-8 text-[var(--color-uh-blue)] mb-3" />
                    )}
                    <h3 className="font-semibold text-[var(--color-uh-blue)] text-lg mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </AnimateOnScroll>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ── 6. Stats Bar ── */}
      {stats.length > 0 && (
        <section className="bg-[var(--color-uh-blue)] py-14 px-4">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-[var(--color-uh-orange)]">{stat.value}</div>
                <div className="text-sm text-white/70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── 7. Testimonials ── */}
      {testimonials.length > 0 && (
        <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
          <div className="max-w-5xl mx-auto">
            <AnimateOnScroll className="text-center mb-12">
              <p className="uh-eyebrow mb-2">What businesses say</p>
              <h2 className="uh-h2 text-[var(--color-uh-blue)]">
                What Businesses Say
              </h2>
            </AnimateOnScroll>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t, i) => (
                <AnimateOnScroll
                  key={t.id}
                  delay={i * 100}
                  className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 h-full"
                >
                  <p className="text-[var(--color-uh-orange)] text-4xl font-serif leading-none mb-3">
                    &ldquo;
                  </p>
                  <p className="text-gray-700 italic leading-relaxed mb-5">{t.quote}</p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-gray-900">{t.author}</div>
                    {(t.authorTitle || t.company) && (
                      <div className="text-sm text-gray-500">
                        {[t.authorTitle, t.company].filter(Boolean).join(', ')}
                      </div>
                    )}
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── 8. Final CTA ── */}
      <section className="uh-hero-gradient text-white py-20 px-4 relative overflow-hidden text-center">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-50" />
        <AnimateOnScroll className="relative max-w-2xl mx-auto">
          <h2 className="uh-h2 text-white mb-4">
            {finalCta?.headline ?? 'Ready to simplify your delivery operation?'}
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            {finalCta?.subheadline ?? 'Need pricing, rollout guidance, or a delivery plan that fits your operation?'}
          </p>
          <CtaButton
            text={finalCta?.ctaText ?? 'Talk to Sales'}
            href={finalCta?.ctaLink ?? '/contact#quote-form'}
          />
        </AnimateOnScroll>
      </section>
    </>
  )
}

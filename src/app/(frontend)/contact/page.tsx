import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { Building2, LifeBuoy, MessageSquareQuote, Rocket } from 'lucide-react'

import type { Form } from '@/payload-types'
import { FormBlock } from '@/blocks/Form/Component'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { CtaButton } from '@/components/marketing/CtaButton'
import { getServerSideURL } from '@/utilities/getURL'
import { PORTAL_REGISTER_URL, SUPPORT_URL } from '@/config/siteUrls'

const portalRegisterHref = PORTAL_REGISTER_URL
const supportChatHref = SUPPORT_URL

export const metadata: Metadata = {
  title: 'Contact UniHop | Get Started or Request a Quote',
  description:
    'Start a free UniHop account, request a custom delivery quote, or reach the right support channel — all in one place.',
}

async function getContactForm(): Promise<Form | null> {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'forms',
      where: {
        title: {
          equals: 'Contact Form',
        },
      },
      limit: 1,
      pagination: false,
    })
    return (result.docs[0] as Form | undefined) ?? null
  } catch (err) {
    console.error('[ContactPage] Failed to load contact form from CMS:', err)
    return null
  }
}

export default async function ContactPage() {
  const contactForm = await getContactForm()

  const contactPageJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'UniHop Contact',
    description:
      'Create an account, request a quote, or get routed to the right support channel for your delivery needs.',
    url: `${getServerSideURL()}/contact`,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />

      <section className="uh-hero-gradient relative overflow-hidden text-white py-20 px-4">
        <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-70" />
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-uh-orange)]/8 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-[var(--color-uh-green)]/8 blur-3xl" />
        <AnimateOnScroll className="relative mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/80">
            We&rsquo;re here to help
          </div>
          <h1 className="text-4xl font-bold md:text-5xl mb-4">
            Let&rsquo;s Get You Set Up
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-white/80 mb-8">
            Create your account and start sending same-day orders today, or reach out if you&rsquo;d
            like help building a custom delivery program that fits your volume and workflow.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <CtaButton text="Create Account" href={portalRegisterHref} />
            <CtaButton text="Talk to Sales" href="/contact#quote-form" variant="secondary-inverted" />
          </div>
        </AnimateOnScroll>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 lg:grid-cols-3">
            <AnimateOnScroll>
              <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <Rocket className="h-8 w-8 text-[var(--color-uh-orange)] mb-4" />
                <h2 className="text-xl font-semibold text-[var(--color-uh-blue)] mb-2">
                  Start Delivering Today
                </h2>
                <p className="text-gray-600 mb-5">
                  Create your account, set up billing, and place your first order through the portal — no sales call needed.
                </p>
                <CtaButton text="Create Account" href={portalRegisterHref} className="w-full" />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={80}>
              <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <MessageSquareQuote className="h-8 w-8 text-[var(--color-uh-green)] mb-4" />
                <h2 className="text-xl font-semibold text-[var(--color-uh-blue)] mb-2">
                  Want a Custom Quote?
                </h2>
                <p className="text-gray-600 mb-5">
                  Use the form below for help with routing, higher volumes, white-label workflows,
                  or any setup that would benefit from a conversation first.
                </p>
                <CtaButton text="Jump to Quote Form" href="/contact#quote-form" className="w-full" />
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll delay={160}>
              <div className="h-full rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                <LifeBuoy className="h-8 w-8 text-[var(--color-uh-blue)] mb-4" />
                <h2 className="text-xl font-semibold text-[var(--color-uh-blue)] mb-2">
                  Already a Customer?
                </h2>
                <p className="text-gray-600 mb-5">
                  This page is for new business inquiries. For active delivery support, order
                  questions, or shopper help, our team is in live chat.
                </p>
                <CtaButton text="Open Support Chat" href={supportChatHref} variant="secondary" className="w-full" />
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      <section id="quote-form" className="py-16 px-4 bg-[var(--color-uh-cream)] scroll-mt-24">
        <div className="mx-auto max-w-6xl grid gap-10 lg:grid-cols-[0.95fr_1.35fr]">
          <AnimateOnScroll className="lg:pr-4">
            <div className="sticky top-24">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[var(--color-uh-orange)]/10 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)]">
                Request a quote
              </div>
              <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-4">
                Tell us what you need
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Best for routed delivery, higher-volume programs, white-label workflows, oversized
                jobs, or teams that want guidance before launching.
              </p>
              <div className="space-y-4 text-sm text-gray-600">
                <div className="flex gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-uh-blue)]" />
                  <p>Share your business type, coverage area, and delivery volume.</p>
                </div>
                <div className="flex gap-3">
                  <MessageSquareQuote className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-uh-blue)]" />
                  <p>We can help you think through delivery style, vehicles, and rollout approach.</p>
                </div>
                <div className="flex gap-3">
                  <Rocket className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-uh-blue)]" />
                  <p>
                    If you are ready to move faster, you can still{' '}
                    <Link href={portalRegisterHref} className="font-semibold text-[var(--color-uh-blue)] hover:underline">
                      create an account in the portal
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={120}>
            {contactForm ? (
              <FormBlock enableIntro={false} form={contactForm as any} />
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-[var(--color-uh-blue)] mb-3">
                  Quote form is not seeded yet
                </h3>
                <p className="text-gray-600 mb-5">
                  The site is ready for the quote workflow, but the Payload contact form is not
                  available in this environment yet. You can still create an account or use support
                  chat while we finish wiring the form content.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <CtaButton text="Create Account" href={portalRegisterHref} />
                  <CtaButton text="Open Support Chat" href={supportChatHref} variant="secondary" />
                </div>
              </div>
            )}
          </AnimateOnScroll>
        </div>
      </section>
    </>
  )
}

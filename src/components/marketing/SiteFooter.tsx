import React from 'react'
import Link from 'next/link'
import { Logo } from '@/components/Logo/Logo'
import { PORTAL_REGISTER_URL, CONSUMER_SHOP_URL, SUPPORT_URL } from '@/config/siteUrls'

// ── Footer link columns ──────────────────────────────────────────────────────
// Each column has a few popular links + an "index" link at the bottom.
// This gives SEO value for specific pages without implying a short list
// is the complete picture.

const footerColumns: Record<
  string,
  { label: string; href: string; external?: boolean; highlight?: boolean }[]
> = {
  Industries: [
    { label: 'Restaurant Delivery', href: '/industries/restaurant-delivery' },
    { label: 'Catering & Events', href: '/industries/catering-delivery' },
    { label: 'Florist Delivery', href: '/industries/florist-delivery' },
    { label: 'Retail Delivery', href: '/industries/retail-delivery' },
    { label: 'Pharmacy Delivery', href: '/industries/pharmacy-delivery' },
    { label: 'Browse all industries →', href: '/industries', highlight: true },
  ],
  Cities: [
    { label: 'Baton Rouge, LA', href: '/delivery/baton-rouge-louisiana' },
    { label: 'Houston, TX', href: '/delivery/houston-texas' },
    { label: 'New Orleans, LA', href: '/delivery/new-orleans-louisiana' },
    { label: 'Dallas, TX', href: '/delivery/dallas-texas' },
    { label: 'Atlanta, GA', href: '/delivery/atlanta-georgia' },
    { label: 'Browse all cities →', href: '/cities', highlight: true },
  ],
  Compare: [
    { label: 'UniHop vs DoorDash', href: '/vs/unihop-vs-doordash' },
    { label: 'UniHop vs Uber Eats', href: '/vs/unihop-vs-uber-eats' },
    { label: 'UniHop vs Instacart', href: '/vs/unihop-vs-instacart' },
    { label: 'UniHop vs GoPuff', href: '/vs/unihop-vs-gopuff' },
    { label: 'UniHop vs Grubhub', href: '/vs/unihop-vs-grubhub' },
    { label: 'Browse all comparisons →', href: '/vs', highlight: true },
  ],
  Company: [
    { label: 'About UniHop', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Talk to Sales', href: '/contact#quote-form' },
    { label: 'Knowledge Base', href: SUPPORT_URL, external: true },
    { label: 'Shop as Consumer', href: CONSUMER_SHOP_URL, external: true },
  ],
}

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-uh-blue-dark)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">

        {/* Top: Logo + tagline + CTA */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6">
          <div>
            <Link href="/" className="inline-block mb-3">
              <Logo dark />
            </Link>
            <p className="text-sm text-white/60 max-w-xs">
              Monitored last-mile delivery for local businesses. Transparent pricing, flexible vehicles, nationwide coverage.
            </p>
          </div>
          <a
            href={PORTAL_REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center shrink-0 rounded-lg bg-[var(--color-uh-orange)] px-5 py-2.5 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all self-start"
          >
            Create Account
          </a>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 mb-10">
          {Object.entries(footerColumns).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                {group}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-sm transition-colors ${
                          link.highlight
                            ? 'text-[var(--color-uh-orange)] hover:text-[var(--color-uh-orange)]/80'
                            : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className={`text-sm transition-colors ${
                          link.highlight
                            ? 'text-[var(--color-uh-orange)] hover:text-[var(--color-uh-orange)]/80'
                            : 'text-white/60 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} UniHop. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

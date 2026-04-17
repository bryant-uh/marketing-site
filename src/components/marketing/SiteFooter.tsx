import React from 'react'
import Link from 'next/link'
import { Logo } from '@/components/Logo/Logo'

const footerLinks = {
  Services: [
    { label: 'Restaurant Delivery', href: '/industries/restaurant-delivery' },
    { label: 'Catering Delivery', href: '/industries/catering-delivery' },
    { label: 'Retail Delivery', href: '/industries/retail-delivery' },
    { label: 'Furniture Delivery', href: '/industries/furniture-delivery' },
    { label: 'Florist Delivery', href: '/industries/florist-delivery' },
    { label: 'Pharmacy Delivery', href: '/industries/pharmacy-delivery' },
  ],
  Cities: [
    { label: 'Baton Rouge', href: '/delivery/baton-rouge-louisiana' },
    { label: 'Houston', href: '/delivery/houston-texas' },
    { label: 'New Orleans', href: '/delivery/new-orleans-louisiana' },
    { label: 'Dallas', href: '/delivery/dallas-texas' },
    { label: 'Atlanta', href: '/delivery/atlanta-georgia' },
    { label: 'Miami', href: '/delivery/miami-florida' },
  ],
  Compare: [
    { label: 'UniHop vs DoorDash', href: '/vs/unihop-vs-doordash' },
    { label: 'UniHop vs Uber Eats', href: '/vs/unihop-vs-uber-eats' },
    { label: 'UniHop vs Instacart', href: '/vs/unihop-vs-instacart' },
    { label: 'UniHop vs GoPuff', href: '/vs/unihop-vs-gopuff' },
    { label: 'UniHop vs Grubhub', href: '/vs/unihop-vs-grubhub' },
  ],
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Talk to Sales', href: '/contact#quote-form' },
    { label: 'Shop as Consumer', href: 'https://unihop.app', external: true },
  ],
}

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-uh-blue-dark)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        {/* Top: Logo + tagline */}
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
            href="https://portal.staging.unihop.app/register"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center shrink-0 rounded-lg bg-[var(--color-uh-orange)] px-5 py-2.5 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all self-start"
          >
            Create Account
          </a>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 mb-10">
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-4">
                {group}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-white/60 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-white/60 hover:text-white transition-colors"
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
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

import React from 'react'
import Link from 'next/link'
import { Logo } from '@/components/Logo/Logo'
import { PORTAL_REGISTER_URL } from '@/config/siteUrls'
import { footerColumns } from '../../../content/footer'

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

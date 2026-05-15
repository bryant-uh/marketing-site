'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { Logo } from '@/components/Logo/Logo'
import type { IndustryNavItem, CompanyNavItem } from '@/utilities/fetchNavigation'
import {
  PORTAL_REGISTER_URL,
  PORTAL_DASHBOARD_URL,
  CONSUMER_SHOP_URL,
} from '@/config/siteUrls'

interface SiteNavProps {
  industries: IndustryNavItem[]
  citiesHref: string
  pricingHref: string
  companyLinks: CompanyNavItem[]
  showIndustryThumbnails?: boolean
  showIndustryDescriptions?: boolean
}

type MenuKey = 'industries' | 'company' | null

// ── Mega-menu for Industries ──────────────────────────────────────────────────

interface IndustriesMegaMenuProps {
  industries: IndustryNavItem[]
  showThumbnails?: boolean
  showDescriptions?: boolean
}

function IndustriesMegaMenu({ industries, showThumbnails = true, showDescriptions = true }: IndustriesMegaMenuProps) {
  return (
    <div className="absolute top-full left-0 pt-2 w-[520px] z-50">
      <div className="rounded-xl bg-white shadow-xl ring-1 ring-black/8">
        <div className="p-4">
          <div className="grid grid-cols-2 gap-1">
            {industries.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg p-2.5 hover:bg-[var(--color-uh-blue)]/5 transition-colors group"
              >
                {showThumbnails && item.img && (
                  <div className="relative h-10 w-10 shrink-0 rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={item.img}
                      alt={item.label}
                      fill
                      className="object-cover"
                      sizes="40px"
                      unoptimized
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-800 group-hover:text-[var(--color-uh-blue)] leading-snug">
                    {item.label}
                  </div>
                  {showDescriptions && item.description && (
                    <div className="text-xs text-gray-400 mt-0.5 leading-snug">{item.description}</div>
                  )}
                </div>
              </Link>
            ))}
          </div>
          <div className="border-t border-gray-100 mt-3 pt-3 px-1">
            <Link
              href="/industries"
              className="block text-sm font-medium text-[var(--color-uh-blue)] hover:underline py-1"
            >
              Browse all industries →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Company dropdown ──────────────────────────────────────────────────────────

interface CompanyDropdownProps {
  companyLinks: CompanyNavItem[]
}

function CompanyDropdown({ companyLinks }: CompanyDropdownProps) {
  return (
    <div className="absolute top-full left-0 pt-2 w-64 z-50">
      <div className="rounded-xl bg-white shadow-xl ring-1 ring-black/8 py-2">
        <div className="px-2 py-1">
          {companyLinks.map((item) =>
            item.external ? (
              <a
                key={item.href}
                href={item.href}
                target={item.openInNewTab ? '_blank' : undefined}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                className="flex flex-col rounded-lg px-3 py-2.5 hover:bg-[var(--color-uh-blue)]/5 group transition-colors"
              >
                <span className="text-sm font-medium text-gray-800 group-hover:text-[var(--color-uh-blue)]">
                  {item.label}
                </span>
                {item.description && <span className="text-xs text-gray-400 mt-0.5">{item.description}</span>}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col rounded-lg px-3 py-2.5 hover:bg-[var(--color-uh-blue)]/5 group transition-colors"
              >
                <span className="text-sm font-medium text-gray-800 group-hover:text-[var(--color-uh-blue)]">
                  {item.label}
                </span>
                {item.description && <span className="text-xs text-gray-400 mt-0.5">{item.description}</span>}
              </Link>
            ),
          )}
        </div>
      </div>
    </div>
  )
}

// ── Mobile expandable section ─────────────────────────────────────────────────

function MobileSection({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        className="flex w-full items-center justify-between px-2 py-2.5 text-sm text-white/80"
        onClick={() => setOpen((v) => !v)}
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ease-in-out ${
          open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pl-4 pb-1">{children}</div>
      </div>
    </div>
  )
}

// ── Smart CTA hook ────────────────────────────────────────────────────────────
// Reads the `uh_logged_in=1` cookie set by portal.unihop.app on .unihop.app.
// Portal must set: document.cookie = "uh_logged_in=1; domain=.unihop.app; path=/; SameSite=Lax"
// And clear on logout: document.cookie = "uh_logged_in=; domain=.unihop.app; path=/; max-age=0"

function usePortalAuth() {
  const [loggedIn, setLoggedIn] = useState(false)
  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)uh_logged_in=([^;]*)/)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoggedIn(!!match && match[1] === '1')
  }, [])
  return loggedIn
}

// ── Main nav ──────────────────────────────────────────────────────────────────

export function SiteNav({
  industries,
  citiesHref,
  pricingHref,
  companyLinks,
  showIndustryThumbnails = true,
  showIndustryDescriptions = true,
}: SiteNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<MenuKey>(null)
  const navRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const loggedIn = usePortalAuth()
  const pathname = usePathname()

  // Close any open dropdown when the route changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveMenu(null)
    setMobileOpen(false)
  }, [pathname])

  // ── Single outside-click listener on the whole nav ─────────────────────────
  // This replaces the per-dropdown listeners that were causing the bug:
  // when a link inside dropdown A was clicked, dropdown B's listener would
  // fire `setActiveMenu(null)` before the click could complete navigation.
  useEffect(() => {
    function handleMouseDown(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null)
      }
    }
    document.addEventListener('mousedown', handleMouseDown)
    return () => document.removeEventListener('mousedown', handleMouseDown)
  }, [])

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = setTimeout(() => setActiveMenu(null), 250)
  }, [cancelClose])

  const openMenu = useCallback(
    (key: MenuKey) => {
      cancelClose()
      setActiveMenu(key)
    },
    [cancelClose],
  )

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current)
    },
    [],
  )

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-uh-blue)] shadow-lg" ref={navRef}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Logo dark className="h-16 w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">

            {/* Industries — mega-menu */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('industries')}
              onMouseLeave={scheduleClose}
            >
              <button
                className="flex items-center gap-1 text-sm text-white/80 hover:text-white transition-colors py-1"
                onClick={() => setActiveMenu(activeMenu === 'industries' ? null : 'industries')}
                aria-expanded={activeMenu === 'industries'}
                aria-haspopup="true"
              >
                Industries
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${activeMenu === 'industries' ? 'rotate-180' : ''}`}
                />
              </button>
              {activeMenu === 'industries' && (
                <div onMouseEnter={() => openMenu('industries')} onMouseLeave={scheduleClose}>
                  <IndustriesMegaMenu
                    industries={industries}
                    showThumbnails={showIndustryThumbnails}
                    showDescriptions={showIndustryDescriptions}
                  />
                </div>
              )}
            </div>

            {/* Cities — direct link */}
            <Link href={citiesHref} className="text-sm text-white/80 hover:text-white transition-colors">
              Cities
            </Link>

            {/* Pricing */}
            <Link href={pricingHref} className="text-sm text-white/80 hover:text-white transition-colors">
              Pricing
            </Link>

            {/* Company — dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu('company')}
              onMouseLeave={scheduleClose}
            >
              <button
                className="flex items-center gap-1 text-sm text-white/80 hover:text-white transition-colors py-1"
                onClick={() => setActiveMenu(activeMenu === 'company' ? null : 'company')}
                aria-expanded={activeMenu === 'company'}
                aria-haspopup="true"
              >
                Company
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${activeMenu === 'company' ? 'rotate-180' : ''}`}
                />
              </button>
              {activeMenu === 'company' && (
                <div onMouseEnter={() => openMenu('company')} onMouseLeave={scheduleClose}>
                  <CompanyDropdown companyLinks={companyLinks} />
                </div>
              )}
            </div>

          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={CONSUMER_SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              Shop as Consumer
            </a>
            {loggedIn ? (
              <a
                href={PORTAL_DASHBOARD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--color-uh-orange)] px-4 py-2 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all active:scale-95"
              >
                Dashboard
              </a>
            ) : (
              <a
                href={PORTAL_REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--color-uh-orange)] px-4 py-2 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all active:scale-95"
              >
                Create Account
              </a>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden border-t border-white/10 overflow-hidden transition-all duration-250 ease-in-out ${
            mobileOpen ? 'max-h-[800px] opacity-100 pb-4 pt-2' : 'max-h-0 opacity-0'
          }`}
        >
          <MobileSection label="Industries">
            <div className="grid grid-cols-2 gap-0.5 mb-1">
              {industries.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-2 py-1.5 text-sm text-white/70 hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {showIndustryThumbnails && item.img && (
                    <div className="relative h-6 w-6 shrink-0 rounded overflow-hidden bg-white/10">
                      <Image
                        src={item.img}
                        alt={item.label}
                        fill
                        className="object-cover"
                        sizes="24px"
                        unoptimized
                      />
                    </div>
                  )}
                  <span className="text-xs">{item.label}</span>
                </Link>
              ))}
            </div>
            <Link
              href="/industries"
              className="block pt-1 pb-2 text-sm font-medium text-[var(--color-uh-orange)]"
              onClick={() => setMobileOpen(false)}
            >
              Browse all industries →
            </Link>
          </MobileSection>

          <Link
            href={citiesHref}
            className="block px-2 py-2.5 text-sm text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Cities
          </Link>
          <Link
            href={pricingHref}
            className="block px-2 py-2.5 text-sm text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Pricing
          </Link>

          <MobileSection label="Company">
            {companyLinks.map((item) =>
              item.external ? (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.openInNewTab ? '_blank' : undefined}
                  rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                  className="block py-1.5 text-sm text-white/70 hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-1.5 text-sm text-white/70 hover:text-white transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </MobileSection>

          {loggedIn ? (
            <a
              href={PORTAL_DASHBOARD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-lg bg-[var(--color-uh-orange)] px-4 py-2.5 text-sm font-semibold text-[var(--color-uh-blue-dark)] text-center"
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </a>
          ) : (
            <a
              href={PORTAL_REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block rounded-lg bg-[var(--color-uh-orange)] px-4 py-2.5 text-sm font-semibold text-[var(--color-uh-blue-dark)] text-center"
              onClick={() => setMobileOpen(false)}
            >
              Create Account
            </a>
          )}
        </div>
      </div>
    </header>
  )
}

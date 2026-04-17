'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { Logo } from '@/components/Logo/Logo'

// ── Nav data ────────────────────────────────────────────────────────────────

const industries = [
  { label: 'Restaurants & Catering', href: '/industries/restaurant-delivery' },
  { label: 'Catering & Events', href: '/industries/catering-delivery' },
  { label: 'Florists & Gifts', href: '/industries/florist-delivery' },
  { label: 'Retail & E-Commerce', href: '/industries/retail-delivery' },
  { label: 'Bakery & Meal Prep', href: '/industries/bakery-delivery' },
  { label: 'Grocery & Food Service', href: '/industries/grocery-delivery' },
  { label: 'Furniture & Large Items', href: '/industries/furniture-delivery' },
  { label: 'Pharmacies & Health', href: '/industries/pharmacy-delivery' },
]

const featuredCities = [
  { label: 'Baton Rouge, LA', href: '/delivery/baton-rouge-louisiana' },
  { label: 'Houston, TX', href: '/delivery/houston-texas' },
  { label: 'New Orleans, LA', href: '/delivery/new-orleans-louisiana' },
  { label: 'Dallas, TX', href: '/delivery/dallas-texas' },
  { label: 'Atlanta, GA', href: '/delivery/atlanta-georgia' },
  { label: 'Miami, FL', href: '/delivery/miami-florida' },
  { label: 'Chicago, IL', href: '/delivery/chicago-illinois' },
  { label: 'San Francisco, CA', href: '/delivery/san-francisco-california' },
]

const comparisons = [
  { label: 'UniHop vs DoorDash', href: '/vs/unihop-vs-doordash' },
  { label: 'UniHop vs Uber Eats', href: '/vs/unihop-vs-uber-eats' },
  { label: 'UniHop vs Instacart', href: '/vs/unihop-vs-instacart' },
  { label: 'UniHop vs GoPuff', href: '/vs/unihop-vs-gopuff' },
  { label: 'UniHop vs Grubhub', href: '/vs/unihop-vs-grubhub' },
  { label: 'UniHop vs Postmates', href: '/vs/unihop-vs-postmates' },
  { label: 'UniHop vs Shipt', href: '/vs/unihop-vs-shipt' },
  { label: 'UniHop vs TaskRabbit', href: '/vs/unihop-vs-taskrabbit' },
  { label: 'UniHop vs Favor', href: '/vs/unihop-vs-favor' },
]

// ── Dropdown panel ───────────────────────────────────────────────────────────

type DropdownItem = { label: string; href: string }

function DropdownPanel({
  columns = 1,
  items,
  footer,
  onMouseEnter,
  onMouseLeave,
}: {
  columns?: 1 | 2
  items: DropdownItem[]
  footer?: React.ReactNode
  onMouseEnter?: () => void
  onMouseLeave?: () => void
}) {
  return (
    <div
      className="uh-dropdown absolute top-full left-0 mt-0 w-max min-w-48 rounded-xl bg-white shadow-xl ring-1 ring-black/8 py-2 z-50"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Invisible bridge — covers any gap between trigger and panel */}
      <div className="absolute -top-3 left-0 right-0 h-3" />
      <div className={columns === 2 ? 'grid grid-cols-2 gap-x-4 px-3 py-1' : 'px-2 py-1'}>
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-[var(--color-uh-blue)]/5 hover:text-[var(--color-uh-blue)] transition-colors whitespace-nowrap"
          >
            {item.label}
          </Link>
        ))}
      </div>
      {footer && <div className="border-t border-gray-100 mt-1 pt-1 px-3 pb-1">{footer}</div>}
    </div>
  )
}

// ── Dropdown trigger ─────────────────────────────────────────────────────────

function NavDropdown({
  label,
  children,
}: {
  label: string
  children: (handlers: { onMouseEnter: () => void; onMouseLeave: () => void }) => React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }, [])

  const scheduleClose = useCallback(() => {
    cancelClose()
    closeTimer.current = setTimeout(() => setOpen(false), 250)
  }, [cancelClose])

  const open_ = useCallback(() => {
    cancelClose()
    setOpen(true)
  }, [cancelClose])

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  useEffect(() => () => { if (closeTimer.current) clearTimeout(closeTimer.current) }, [])

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={open_}
      onMouseLeave={scheduleClose}
    >
      <button
        className="flex items-center gap-1 text-sm text-white/80 hover:text-white transition-colors py-1"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {label}
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && children({ onMouseEnter: open_, onMouseLeave: scheduleClose })}
    </div>
  )
}

// ── Mobile expandable section ────────────────────────────────────────────────

function MobileSection({
  label,
  items,
  extra,
  onClose,
}: {
  label: string
  items: DropdownItem[]
  extra?: React.ReactNode
  onClose: () => void
}) {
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
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="pl-4 pb-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-1.5 text-sm text-white/70 hover:text-white transition-colors"
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
          {extra}
        </div>
      </div>
    </div>
  )
}

// ── Main nav ─────────────────────────────────────────────────────────────────

export function SiteNav() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-[var(--color-uh-blue)] shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Logo dark />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">

            <NavDropdown label="Industries">
              {(handlers) => (
                <DropdownPanel items={industries} {...handlers} />
              )}
            </NavDropdown>

            <NavDropdown label="Cities">
              {(handlers) => (
                <DropdownPanel
                  columns={2}
                  items={featuredCities}
                  {...handlers}
                  footer={
                    <Link
                      href="/cities"
                      className="block text-sm font-medium text-[var(--color-uh-blue)] hover:underline py-1"
                    >
                      View all cities →
                    </Link>
                  }
                />
              )}
            </NavDropdown>

            <NavDropdown label="Compare">
              {(handlers) => (
                <DropdownPanel items={comparisons} {...handlers} />
              )}
            </NavDropdown>

            <Link href="/blog" className="text-sm text-white/80 hover:text-white transition-colors">
              Blog
            </Link>

            <Link href="/about" className="text-sm text-white/80 hover:text-white transition-colors">
              About
            </Link>

          </nav>

          {/* Desktop right side */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://unihop.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              Shop as Consumer
            </a>
            <a
              href="https://portal.staging.unihop.app/register"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--color-uh-orange)] px-4 py-2 text-sm font-semibold text-[var(--color-uh-blue-dark)] hover:brightness-105 transition-all active:scale-95"
            >
              Create Account
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                className={`transition-all duration-200 ${mobileOpen ? 'opacity-100' : 'opacity-0 absolute'}`}
                d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
              {!mobileOpen && (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden border-t border-white/10 overflow-hidden transition-all duration-250 ease-in-out ${
            mobileOpen ? 'max-h-[600px] opacity-100 pb-4 pt-2' : 'max-h-0 opacity-0'
          }`}
        >
          <MobileSection label="Industries" items={industries} onClose={() => setMobileOpen(false)} />
          <MobileSection
            label="Cities"
            items={featuredCities}
            onClose={() => setMobileOpen(false)}
            extra={
              <Link
                href="/cities"
                className="block pt-1 pb-2 text-sm font-medium text-[var(--color-uh-orange)]"
                onClick={() => setMobileOpen(false)}
              >
                View all cities →
              </Link>
            }
          />
          <MobileSection label="Compare" items={comparisons} onClose={() => setMobileOpen(false)} />
          <Link
            href="/blog"
            className="block px-2 py-2.5 text-sm text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="block px-2 py-2.5 text-sm text-white/80 hover:text-white transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            About
          </Link>
          <a
            href="https://portal.staging.unihop.app/register"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-lg bg-[var(--color-uh-orange)] px-4 py-2.5 text-sm font-semibold text-[var(--color-uh-blue-dark)] text-center active:scale-95 transition-transform"
            onClick={() => setMobileOpen(false)}
          >
            Create Account
          </a>
        </div>
      </div>
    </header>
  )
}

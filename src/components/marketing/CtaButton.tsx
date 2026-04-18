import React from 'react'
import Link from 'next/link'

type Props = {
  text: string
  href: string
  /** primary = orange fill (any bg) | secondary = blue-bordered (light bg) | secondary-inverted = white-bordered (dark bg) */
  variant?: 'primary' | 'secondary' | 'secondary-inverted'
  className?: string
}

export function CtaButton({ text, href, variant = 'primary', className = '' }: Props) {
  // Strip /business prefix from Payload-stored links (basePath is added automatically by Next.js Link)
  const normalizedHref = href.startsWith('/business/') ? href.slice('/business'.length) : href
  const base =
    'inline-flex min-h-12 items-center justify-center rounded-lg px-6 py-3 text-center text-sm font-semibold leading-none transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md'
  const styles = {
    primary: 'bg-[var(--color-uh-orange)] text-[var(--color-uh-blue-dark)] hover:brightness-105',
    secondary:
      'border-2 border-[var(--color-uh-blue)] text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white',
    'secondary-inverted':
      'border-2 border-white/70 text-white hover:bg-white hover:text-[var(--color-uh-blue-dark)]',
  }

  return (
    <Link href={normalizedHref} className={`${base} ${styles[variant]} ${className}`}>
      {text}
    </Link>
  )
}

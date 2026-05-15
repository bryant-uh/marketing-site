import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { Inter } from 'next/font/google'
import React from 'react'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

import { SiteNavServer } from '@/components/marketing/SiteNavServer'
import { SiteFooter } from '@/components/marketing/SiteFooter'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'
import { PORTAL_DASHBOARD_URL, SUPPORT_URL } from '@/config/siteUrls'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const siteUrl = getServerSideURL()
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'UniHop',
    url: siteUrl,
    logo: `${siteUrl}/images/unihop-logo-horizontal.png`,
    foundingDate: '2021',
    description:
      'Monitored last-mile delivery management for local businesses with transparent pricing, flexible vehicles, and nationwide coverage.',
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    sameAs: [PORTAL_DASHBOARD_URL, SUPPORT_URL],
  }
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'UniHop',
    url: siteUrl,
    publisher: {
      '@type': 'Organization',
      name: 'UniHop',
    },
  }

  return (
    <html className={cn(inter.variable)} lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
        <link href="/apple-touch-icon.png" rel="apple-touch-icon" sizes="180x180" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body>
        <SiteNavServer />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  openGraph: mergeOpenGraph(),
  twitter: {
    card: 'summary_large_image',
    creator: '@unihopapp',
  },
}

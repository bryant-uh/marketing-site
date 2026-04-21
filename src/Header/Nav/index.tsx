'use client'

import React from 'react'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'

/**
 * Legacy header nav component
 * Note: Main navigation is now in src/components/marketing/SiteNav
 */
export const HeaderNav: React.FC<{ data?: any }> = () => {
  return (
    <nav className="flex gap-3 items-center">
      <Link href="/search">
        <span className="sr-only">Search</span>
        <SearchIcon className="w-5 text-primary" />
      </Link>
    </nav>
  )
}

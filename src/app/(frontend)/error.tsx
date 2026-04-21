'use client'

import React from 'react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-[var(--color-uh-blue)] mb-4">
        Something went wrong
      </h1>
      <p className="text-gray-600 mb-8 max-w-md">
        We ran into an unexpected issue loading this page. Our team has been notified.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={reset}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center justify-center rounded-lg border-2 border-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-colors"
        >
          Go Home
        </Link>
      </div>
      {process.env.NODE_ENV === 'development' && error?.message && (
        <p className="mt-8 text-xs text-gray-400 font-mono bg-gray-50 px-4 py-2 rounded-lg max-w-lg break-all">
          {error.message}
        </p>
      )}
    </div>
  )
}

'use client'

import React, { useState, useRef } from 'react'
import { Search, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

type Status = 'idle' | 'loading' | 'success' | 'error'

export function ZipSearch() {
  const [zip, setZip] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const trimmed = zip.trim()
    if (!trimmed) return

    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch(`/api/zip-lookup?zip=${encodeURIComponent(trimmed)}`)
      const data = await res.json()

      if (!res.ok || data.error) {
        setStatus('error')
        setMessage(data.error ?? 'Something went wrong. Please try again.')
      } else {
        setStatus('success')
        setMessage(data.message)
      }
    } catch {
      setStatus('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    // Only allow digits, max 5
    const val = e.target.value.replace(/\D/g, '').slice(0, 5)
    setZip(val)
    if (status !== 'idle') {
      setStatus('idle')
      setMessage('')
    }
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            inputMode="numeric"
            pattern="\d{5}"
            maxLength={5}
            value={zip}
            onChange={handleChange}
            placeholder="Enter zip code"
            aria-label="Enter your zip code"
            className="w-full h-12 pl-4 pr-4 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/40 text-sm font-medium focus:outline-none focus:border-[var(--color-uh-orange)] transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={zip.length !== 5 || status === 'loading'}
          className="inline-flex items-center gap-2 h-12 px-5 rounded-xl bg-[var(--color-uh-orange)] text-[var(--color-uh-blue-dark)] text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-105 transition-all active:scale-95"
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
          Check
        </button>
      </form>

      {/* Result */}
      {status !== 'idle' && message && (
        <div
          className={`mt-3 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
            status === 'success'
              ? 'bg-[var(--color-uh-green)]/20 text-white border border-[var(--color-uh-green)]/30'
              : status === 'error'
                ? 'bg-red-500/20 text-white border border-red-500/30'
                : ''
          }`}
        >
          {status === 'success' ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-uh-green)]" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
          )}
          <span>{message}</span>
        </div>
      )}
    </div>
  )
}

import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  variant?: 'full' | 'icon'
  dark?: boolean // true = white text + inverted icon (for dark nav/footer backgrounds)
}

export const Logo = ({ className, variant = 'full', dark = false }: Props) => {
  if (variant === 'icon') {
    return (
      /* eslint-disable @next/next/no-img-element */
      <img
        alt="UniHop"
        width={40}
        height={40}
        loading="eager"
        decoding="async"
        className={clsx('h-10 w-10 object-contain', dark && 'brightness-0 invert', className)}
        src="/business/images/unihop-logo.png"
      />
    )
  }

  // Full horizontal logo: bunny icon + "UniHop" wordmark side by side
  return (
    <div className={clsx('flex items-center gap-2', className)}>
      {/* eslint-disable @next/next/no-img-element */}
      <img
        alt=""
        aria-hidden="true"
        width={36}
        height={36}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={clsx('h-9 w-9 object-contain', dark ? 'brightness-0 invert' : '')}
        src="/business/images/unihop-logo.png"
      />
      <span
        className={clsx(
          'text-[1.35rem] font-bold tracking-tight leading-none select-none',
          dark ? 'text-white' : 'text-[#054554]',
        )}
      >
        UniHop
      </span>
    </div>
  )
}

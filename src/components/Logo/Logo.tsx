import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  loading?: 'eager' | 'lazy'
  dark?: boolean // true = inverted to white (for dark nav/footer backgrounds)
}

export const Logo = ({ className, loading = 'eager', dark = false }: Props) => {
  /* eslint-disable @next/next/no-img-element */
  return (
    <img
      alt="UniHop"
      height={40}
      loading={loading}
      decoding="async"
      fetchPriority={loading === 'eager' ? 'high' : undefined}
      className={clsx('h-10 w-auto object-contain', dark && 'brightness-0 invert', className)}
      src="/business/images/unihop-wave-logo.png"
    />
  )
}

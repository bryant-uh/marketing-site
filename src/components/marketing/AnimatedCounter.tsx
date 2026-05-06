'use client'

import React, { useEffect, useRef, useState } from 'react'

type Parsed = { number: number; suffix: string; decimals: number }

function parseValue(value: string): Parsed | null {
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)/)
  if (!match) return null
  const raw = match[1]!
  const decimals = raw.includes('.') ? raw.split('.')[1]!.length : 0
  return { number: parseFloat(raw), suffix: match[2] ?? '', decimals }
}

export function AnimatedCounter({
  value,
  label,
  valueClassName = 'text-2xl font-bold text-[var(--color-uh-orange)]',
  labelClassName = 'text-xs text-white/60 mt-1',
}: {
  value: string
  label: string
  valueClassName?: string
  labelClassName?: string
}) {
  const parsed = parseValue(value)
  const [display, setDisplay] = useState(parsed ? `0${parsed.suffix}` : value)
  const ref = useRef<HTMLDivElement>(null)
  const done = useRef(false)

  useEffect(() => {
    if (!parsed || done.current) return
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || done.current) return
        done.current = true
        observer.disconnect()

        const duration = 1400
        const start = performance.now()
        const target = parsed.number

        function tick(now: number) {
          const t = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - t, 3) // ease-out cubic
          setDisplay(`${(eased * target).toFixed(parsed!.decimals)}${parsed!.suffix}`)
          if (t < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={ref} className="text-center">
      <div className={valueClassName}>{display}</div>
      <div className={labelClassName}>{label}</div>
    </div>
  )
}

import Link from 'next/link'
import { comparisonTableRows } from './homeConstants'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'

export function ComparisonTableSection() {
  return (
    <section className="py-20 px-4 bg-[var(--color-uh-blue)] relative overflow-hidden">
      <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-30" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--color-uh-green)]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[var(--color-uh-orange)]/[0.04] blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <AnimateOnScroll className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-orange)] mb-4">Why UniHop</p>
          <h2 className="text-3xl font-bold text-white leading-tight md:text-4xl">
            Not Just Another Courier App
          </h2>
          <p className="mt-4 text-white/55 text-lg max-w-xl mx-auto">
            Marketplace apps treat your delivery like a transaction. We treat it like our reputation.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-white/55 text-xs font-semibold py-5 px-6 w-[30%]">Feature</th>
                  <th className="text-center py-5 px-4 w-[17.5%]">
                    <div className="inline-flex flex-col items-center gap-1">
                      <span className="text-[var(--color-uh-orange)] font-extrabold text-base">UniHop</span>
                      <span className="w-12 h-0.5 bg-gradient-to-r from-[var(--color-uh-orange)] to-[var(--color-uh-green)] rounded-full" />
                    </div>
                  </th>
                  <th className="text-center text-white/55 text-xs font-semibold py-5 px-4 w-[17.5%]">Uber Direct</th>
                  <th className="text-center text-white/55 text-xs font-semibold py-5 px-4 w-[17.5%]">DoorDash Drive</th>
                  <th className="text-center text-white/55 text-xs font-semibold py-5 px-4 w-[17.5%]">In-House Drivers</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTableRows.map((row, i, arr) => (
                  <tr
                    key={row.feature}
                    className={`hover:bg-white/[0.02] transition-colors ${i < arr.length - 1 ? 'border-b border-white/[0.06]' : ''}`}
                  >
                    <td className="text-white/85 py-4 px-6 font-medium">{row.feature}</td>
                    {(['unihop', 'uber', 'dd', 'inhouse'] as const).map((col) => {
                      const val = row[col] as string
                      const note = (col === 'uber' || col === 'dd') && val === 'note'
                        ? 'Limited'
                        : col === 'inhouse' && val === 'note'
                        ? row.note
                        : null
                      return (
                        <td key={col} className="text-center py-4 px-4">
                          {val === 'check' && (
                            <span className="text-[var(--color-uh-green)] text-xl font-bold">✓</span>
                          )}
                          {val === 'dim-check' && (
                            <span className="text-[var(--color-uh-green)]/50 text-xl">✓</span>
                          )}
                          {val === 'x' && (
                            <span className="text-red-400/60 text-base font-bold">✕</span>
                          )}
                          {val === 'note' && note && (
                            <span className="text-white/30 text-xs">{note}</span>
                          )}
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll className="text-center mt-10">
          <Link
            href="/vs/doordash"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-uh-orange)] hover:underline"
          >
            See the full comparison →
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

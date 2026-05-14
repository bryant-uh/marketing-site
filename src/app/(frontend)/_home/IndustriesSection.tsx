import Image from 'next/image'
import Link from 'next/link'
import type { IndustryPage } from '@/payload-types'
import { industryIcons, resolveMediaUrl } from '../../../../content/home'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { Package } from 'lucide-react'
import type { Media } from '@/payload-types'

interface IndustriesSectionProps {
  industries: IndustryPage[]
}

export function IndustriesSection({ industries }: IndustriesSectionProps) {
  return (
    <section className="py-20 px-4 bg-[var(--color-uh-cream)]">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll className="text-center mb-12">
          <p className="uh-eyebrow mb-3">Industries</p>
          <h2 className="uh-h2 text-[var(--color-uh-blue)] mb-4">Built for Every Local Business</h2>
          <p className="text-gray-600">Whether you&apos;re a restaurant, florist, or furniture store—UniHop scales to your industry.</p>
        </AnimateOnScroll>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind, i) => {
            const Icon = industryIcons[ind.slug] ?? Package
            const imgDoc = ind.thumbnailImage ?? ind.hero?.heroImage ?? null
            const imageDoc = typeof imgDoc === 'object' ? (imgDoc as Media) : null
            const imageUrl = resolveMediaUrl(imageDoc, 'medium')
            const imageAlt = imageDoc?.alt ?? ind.industryName
            const description = ind.hero?.subheadline ?? ind.problem?.description ?? null
            return (
              <AnimateOnScroll key={ind.id ?? ind.slug} delay={i * 50}>
                <Link
                  href={`/industries/${ind.slug}`}
                  className="uh-lift group flex flex-col rounded-xl bg-white shadow-sm border border-gray-100 hover:border-[var(--color-uh-blue)]/40 transition-colors h-full overflow-hidden"
                >
                  <div className="relative h-36 bg-[var(--color-uh-blue)]/5 overflow-hidden shrink-0">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={imageAlt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Icon className="h-12 w-12 text-[var(--color-uh-blue)]/20" />
                      </div>
                    )}
                    {imageUrl && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    )}
                  </div>
                  <div className="flex flex-col flex-1 p-4">
                    <h3 className="font-semibold text-[var(--color-uh-blue)] mb-1">{ind.industryName}</h3>
                    {description && (
                      <p className="text-sm text-gray-500 line-clamp-2 flex-1">{description}</p>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-uh-blue)] mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more →
                    </span>
                  </div>
                </Link>
              </AnimateOnScroll>
            )
          })}
        </div>
        <AnimateOnScroll className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--color-uh-blue)] px-6 py-2.5 text-sm font-semibold text-[var(--color-uh-blue)] hover:bg-[var(--color-uh-blue)] hover:text-white transition-colors"
          >
            Browse all industries we serve →
          </Link>
        </AnimateOnScroll>
      </div>
    </section>
  )
}

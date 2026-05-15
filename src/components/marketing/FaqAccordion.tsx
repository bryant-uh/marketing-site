'use client'

import React, { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

type Faq = {
  question?: string | null
  answer?: string | null
}

type Props = {
  faqs: Faq[]
  pageUrl: string
}

export function FaqAccordion({ faqs, pageUrl }: Props) {
  void pageUrl
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const validFaqs = faqs.filter((faq): faq is { question: string; answer: string } => {
    return Boolean(faq.question?.trim() && faq.answer?.trim())
  })

  if (validFaqs.length === 0) return null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: validFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="divide-y divide-gray-200">
        {validFaqs.map((faq, i) => {
          const isOpen = openIndex === i
          return (
            <div key={i}>
              <button
                className="flex w-full items-center justify-between text-left py-4 group"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className="text-base font-medium text-gray-900 group-hover:text-[var(--color-uh-blue)] transition-colors pr-4">
                  {faq.question}
                </span>
                <span className="shrink-0 flex h-6 w-6 items-center justify-center rounded-full border border-gray-200 text-[var(--color-uh-blue)] group-hover:border-[var(--color-uh-blue)] transition-colors">
                  {isOpen
                    ? <Minus className="h-3.5 w-3.5" />
                    : <Plus className="h-3.5 w-3.5" />
                  }
                </span>
              </button>
              {/* CSS grid-rows transition for smooth height animation */}
              <div
                className="grid transition-[grid-template-rows] duration-200 ease-in-out"
                style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
              >
                <div className="overflow-hidden">
                  <p
                    className="pb-4 text-sm text-gray-600 leading-relaxed [&_a]:text-[var(--color-uh-blue)] [&_a]:underline [&_a]:underline-offset-2 [&_a:hover]:text-[var(--color-uh-orange)]"
                    dangerouslySetInnerHTML={{ __html: faq.answer }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

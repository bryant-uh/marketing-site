import type { CollectionConfig } from 'payload'

export const IndustryPages: CollectionConfig = {
  slug: 'industry-pages',
  admin: {
    useAsTitle: 'industryName',
    defaultColumns: ['industryName', 'published', 'updatedAt'],
  },
  fields: [
    { name: 'industryName', type: 'text', required: true },
    { name: 'slug', type: 'text', unique: true, required: true },

    // ── Hero ──
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'subheadline', type: 'textarea' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
        { name: 'ctaText', type: 'text', defaultValue: 'Get a Free Quote' },
        { name: 'ctaLink', type: 'text', defaultValue: '/business/contact' },
      ],
    },

    // ── Problem Section (StoryBrand: identify the problem) ──
    {
      name: 'problem',
      type: 'group',
      admin: {
        description: "What pain does this industry face with delivery? The customer is the hero.",
      },
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'description', type: 'textarea' },
      ],
    },

    // ── Solution Section (StoryBrand: present the guide + plan) ──
    {
      name: 'solution',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        {
          name: 'steps',
          type: 'array',
          fields: [
            { name: 'stepNumber', type: 'number' },
            { name: 'title', type: 'text' },
            { name: 'description', type: 'textarea' },
          ],
        },
      ],
    },

    // ── Differentiators (Obviously Awesome: vs. alternatives) ──
    {
      name: 'differentiators',
      type: 'group',
      fields: [
        {
          name: 'headline',
          type: 'text',
          defaultValue: 'Why Not Just Use DoorDash or Uber?',
        },
        {
          name: 'points',
          type: 'array',
          fields: [
            { name: 'title', type: 'text' },
            { name: 'description', type: 'textarea' },
          ],
        },
      ],
    },

    // ── Social Proof ──
    {
      name: 'socialProof',
      type: 'group',
      fields: [
        {
          name: 'stats',
          type: 'array',
          fields: [
            { name: 'value', type: 'text' },
            { name: 'label', type: 'text' },
          ],
        },
        {
          name: 'testimonial',
          type: 'group',
          fields: [
            { name: 'quote', type: 'textarea' },
            { name: 'author', type: 'text' },
            { name: 'company', type: 'text' },
          ],
        },
      ],
    },

    // ── FAQ (GEO/AEO) ──
    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },

    // ── Final CTA ──
    {
      name: 'finalCta',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'subheadline', type: 'textarea' },
        { name: 'ctaText', type: 'text', defaultValue: 'Get a Free Quote' },
        { name: 'ctaLink', type: 'text', defaultValue: '/business/contact' },
      ],
    },

    // ── SEO ──
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text', maxLength: 60 },
        { name: 'metaDescription', type: 'textarea', maxLength: 160 },
      ],
    },

    { name: 'relatedCities', type: 'relationship', relationTo: 'city-pages', hasMany: true },
    { name: 'published', type: 'checkbox', defaultValue: false },
  ],
}

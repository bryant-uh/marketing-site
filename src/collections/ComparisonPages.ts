import type { CollectionConfig } from 'payload'

export const ComparisonPages: CollectionConfig = {
  slug: 'comparison-pages',
  admin: {
    useAsTitle: 'competitorName',
    defaultColumns: ['competitorName', 'published', 'updatedAt'],
  },
  fields: [
    { name: 'competitorName', type: 'text', required: true },
    { name: 'slug', type: 'text', unique: true, required: true },

    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'subheadline', type: 'textarea' },
      ],
    },

    // ── Comparison Table ──
    {
      name: 'comparisonFeatures',
      type: 'array',
      fields: [
        { name: 'feature', type: 'text' },
        { name: 'unihopValue', type: 'text' },
        { name: 'competitorValue', type: 'text' },
      ],
    },

    { name: 'bodyContent', type: 'textarea' },

    {
      name: 'faqs',
      type: 'array',
      fields: [
        { name: 'question', type: 'text' },
        { name: 'answer', type: 'textarea' },
      ],
    },

    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'metaTitle', type: 'text', maxLength: 60 },
        { name: 'metaDescription', type: 'textarea', maxLength: 160 },
      ],
    },

    { name: 'published', type: 'checkbox', defaultValue: false },
  ],
}

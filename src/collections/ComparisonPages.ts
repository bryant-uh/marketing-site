import type { CollectionConfig } from 'payload'

export const ComparisonPages: CollectionConfig = {
  slug: 'comparison-pages',
  admin: {
    useAsTitle: 'competitorName',
    defaultColumns: ['competitorName', 'contentStatus', 'published', 'updatedAt'],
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

    // ── Final CTA ──
    // Comparison pages close with a business-facing CTA. Default to sales/contact
    // since visitors are researching, not yet ready to self-serve sign up.
    {
      name: 'finalCta',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'subheadline', type: 'textarea' },
        {
          name: 'ctaType',
          type: 'select',
          defaultValue: 'sales',
          admin: {
            description: 'Which Site Settings CTA preset this section resolves to.',
          },
          options: [
            { label: 'Sign Up (self-serve)', value: 'signup' },
            { label: 'Talk to Sales (consultative)', value: 'sales' },
            { label: 'Place an Order (shopper)', value: 'shopper' },
          ],
        },
        {
          name: 'ctaText',
          type: 'text',
          admin: { description: 'Leave blank to use the Site Settings preset for the selected CTA type.' },
        },
        {
          name: 'ctaLink',
          type: 'text',
          admin: { description: 'Leave blank to use the Site Settings preset for the selected CTA type.' },
        },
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

    // ── Status & Content Workflow ──
    {
      name: 'contentStatus',
      type: 'select',
      defaultValue: 'draft',
      admin: { description: 'Track content workflow stage.' },
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'AI Generated', value: 'ai-generated' },
        { label: 'Needs Review', value: 'needs-review' },
        { label: 'Approved', value: 'approved' },
        { label: 'Published', value: 'published' },
      ],
    },
    { name: 'published', type: 'checkbox', defaultValue: false },
  ],
}

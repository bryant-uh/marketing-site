import type { CollectionConfig } from 'payload'

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  admin: {
    useAsTitle: 'cityName',
    defaultColumns: ['cityName', 'stateName', 'published', 'updatedAt'],
  },
  fields: [
    // ── Identity ──
    { name: 'cityName', type: 'text', required: true },
    { name: 'stateName', type: 'text', required: true },
    { name: 'slug', type: 'text', unique: true, required: true },

    // ── Hero Section ──
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'subheadline', type: 'textarea' },
        { name: 'ctaText', type: 'text', defaultValue: 'Get a Free Quote' },
        { name: 'ctaLink', type: 'text', defaultValue: '/business/contact' },
      ],
    },

    // ── City Description Section ──
    {
      name: 'cityDescription',
      type: 'textarea',
      admin: {
        description:
          '2-3 paragraphs about what makes delivery in this city unique. HTML is supported. Avoid keyword stuffing.',
      },
    },

    // ── Delivery Types Section ──
    {
      name: 'deliveryTypes',
      type: 'array',
      admin: {
        description: 'Override the default delivery types for this city (optional)',
      },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'icon', type: 'text' },
      ],
    },

    // ── Why UniHop Section ──
    {
      name: 'whyUniHop',
      type: 'group',
      fields: [
        {
          name: 'headline',
          type: 'text',
          defaultValue: 'Why Local Businesses Choose UniHop',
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

    // ── FAQ Section (crucial for GEO/AEO) ──
    {
      name: 'faqs',
      type: 'array',
      minRows: 3,
      admin: {
        description:
          'FAQ answers should be concise and direct — AI assistants extract these for quick answers.',
      },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },

    // ── Testimonial (optional) ──
    {
      name: 'testimonial',
      type: 'group',
      fields: [
        { name: 'quote', type: 'textarea' },
        { name: 'author', type: 'text' },
        { name: 'company', type: 'text' },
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

    // ── Related Links (internal linking) ──
    {
      name: 'relatedIndustries',
      type: 'relationship',
      relationTo: 'industry-pages',
      hasMany: true,
      admin: {
        description: 'Link to 2-3 relevant industry pages for internal linking',
      },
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
  admin: {
    useAsTitle: 'cityName',
    defaultColumns: ['cityName', 'stateName', 'contentStatus', 'published', 'updatedAt'],
  },
}

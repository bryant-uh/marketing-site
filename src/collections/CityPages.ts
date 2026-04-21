import type { CollectionConfig } from 'payload'

export const CityPages: CollectionConfig = {
  slug: 'city-pages',
  admin: {
    useAsTitle: 'cityName',
    defaultColumns: ['cityName', 'stateName', 'contentStatus', 'published', 'updatedAt'],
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
        {
          name: 'ctaType',
          type: 'select',
          defaultValue: 'sales',
          admin: {
            description:
              'Which Site Settings CTA preset this page resolves to. Override with ctaText/ctaLink below if needed.',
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
      name: 'heroImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Optional hero/section image for this city page. Appears alongside the city description.',
      },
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
        {
          name: 'industryPage',
          type: 'relationship',
          relationTo: 'industry-pages',
          admin: {
            description: 'Link to an industry page. Its thumbnail image and URL are used automatically. Title and description below are optional overrides — leave blank to inherit from the industry page.',
          },
        },
        {
          name: 'title',
          type: 'text',
          admin: { description: 'Override the industry page name. Leave blank to use the industry page name.' },
        },
        {
          name: 'description',
          type: 'textarea',
          admin: { description: 'Override the default description. Leave blank to use the industry page\'s subheadline.' },
        },
        {
          name: 'icon',
          type: 'text',
          admin: { description: 'Lucide icon name shown as fallback when no industry page is linked (e.g. "utensils", "flower"). See lucide.dev/icons.' },
        },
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
            {
              name: 'icon',
              type: 'text',
              admin: {
                description: 'Lucide icon name (e.g., "eye", "file-check", "palette", "truck"). See lucide.dev/icons',
              },
            },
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
}

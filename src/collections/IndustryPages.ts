import type { CollectionConfig } from 'payload'

export const IndustryPages: CollectionConfig = {
  slug: 'industry-pages',
  admin: {
    useAsTitle: 'industryName',
    defaultColumns: ['industryName', 'contentStatus', 'published', 'updatedAt'],
  },
  fields: [
    { name: 'industryName', type: 'text', required: true },
    { name: 'slug', type: 'text', unique: true, required: true },

    // ── Nav display settings (controls mega-menu appearance and order) ──────────
    {
      name: 'navOrder',
      type: 'number',
      admin: {
        description:
          'Sort order in the nav mega-menu. Lower numbers appear first (1 = top-left). Leave blank to sort alphabetically after numbered items.',
        placeholder: 'e.g. 1',
        width: '50%',
      },
    },
    {
      name: 'navTagline',
      type: 'text',
      maxLength: 60,
      admin: {
        description:
          'Short tagline shown under the industry name in the nav mega-menu (5–8 words). E.g. "Hot food on time, every time." Leave blank to hide the description row.',
        placeholder: 'e.g. Hot food on time, every time',
      },
    },

    // ── Thumbnail image (nav cards, /industries grid, city page industry cards) ──
    // Upload a square or landscape image optimised for small card display (400×300px+).
    // Falls back to hero.heroImage, then to a built-in Unsplash placeholder by slug.
    {
      name: 'thumbnailImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Small card thumbnail used in the nav mega-menu, the /industries index grid, and related-industry cards on city pages. Recommended size: 400×300 px or larger. Falls back to the hero image if not set.',
      },
    },

    // ── Hero ──
    {
      name: 'hero',
      type: 'group',
      fields: [
        { name: 'headline', type: 'text' },
        { name: 'subheadline', type: 'textarea' },
        { name: 'heroImage', type: 'upload', relationTo: 'media' },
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
        // ── Secondary CTA (dual-button support) ──
        // Useful for mixed-audience pages, e.g. a restaurant industry page where
        // smaller operators want to sign up directly but larger multi-location
        // operators want to talk to sales. Leave ctaType blank to hide this button.
        {
          name: 'secondaryCta',
          type: 'group',
          admin: {
            description:
              'Optional second CTA button (e.g. "Sign Up" alongside "Talk to Sales"). Leave ctaType blank to hide.',
          },
          fields: [
            {
              name: 'ctaType',
              type: 'select',
              admin: {
                description: 'Which preset this secondary button resolves to. Leave blank to hide the button.',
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
              admin: { description: 'Override text for this secondary button. Leave blank to use the preset.' },
            },
            {
              name: 'ctaLink',
              type: 'text',
              admin: { description: 'Override link for this secondary button. Leave blank to use the preset.' },
            },
          ],
        },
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
          name: 'bridge',
          type: 'textarea',
          admin: {
            description: 'Guide bridge: 2–4 sentences naming UniHop and its value for this industry. Appears between the headline and the 3 steps.',
          },
        },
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

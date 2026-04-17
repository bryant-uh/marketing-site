import type { GlobalConfig } from 'payload'

export const AboutPage: GlobalConfig = {
  slug: 'about-page',
  admin: {
    group: 'Pages',
  },
  fields: [
    // ── Hero ──
    {
      name: 'hero',
      type: 'group',
      fields: [
        {
          name: 'headline',
          type: 'text',
          defaultValue: 'Delivery, Managed.',
          admin: { description: 'Short, punchy headline. Max ~5 words.' },
        },
        {
          name: 'subheadline',
          type: 'textarea',
          defaultValue:
            'UniHop is a monitored last-mile delivery service for businesses that need more than just a courier app.',
          admin: { description: '1-2 sentences. Focus on the value, not the features.' },
        },
        {
          name: 'ctaText',
          type: 'text',
          defaultValue: 'See How It Works',
        },
        {
          name: 'ctaLink',
          type: 'text',
          defaultValue: '/how-it-works',
        },
      ],
    },

    // ── Mission Statement ──
    {
      name: 'missionStatement',
      type: 'text',
      defaultValue: 'We believe every local business deserves a delivery partner that actually shows up.',
      admin: {
        description:
          'One sentence. The "why" of UniHop. Displayed large and centered on the page.',
      },
    },

    // ── Origin Story ──
    {
      name: 'story',
      type: 'textarea',
      admin: {
        description:
          '2-3 paragraphs separated by blank lines. How UniHop started (2021), the problem it solved, how it has grown. Do NOT mention founder names or ownership transitions.',
        rows: 8,
      },
    },

    // ── How It Works (summary) ──
    {
      name: 'howItWorks',
      type: 'group',
      fields: [
        {
          name: 'headline',
          type: 'text',
          defaultValue: 'Monitored Delivery — Not Just a Courier App',
        },
        {
          name: 'steps',
          type: 'array',
          maxRows: 4,
          fields: [
            { name: 'stepNumber', type: 'number' },
            { name: 'title', type: 'text' },
            { name: 'description', type: 'textarea' },
          ],
          defaultValue: [
            {
              stepNumber: 1,
              title: 'You place an order',
              description:
                'Request delivery via our platform, API, or Shopify integration — ASAP or scheduled.',
            },
            {
              stepNumber: 2,
              title: 'We dispatch and monitor',
              description:
                'Our dispatch team selects the best driver for the job and watches the delivery in real time from pickup to drop-off.',
            },
            {
              stepNumber: 3,
              title: 'We step in when needed',
              description:
                'If something goes wrong, we catch it and fix it — before your customer knows there was an issue.',
            },
            {
              stepNumber: 4,
              title: 'You get confirmation',
              description:
                'GPS tracking, SMS updates, and delivery photos so you always know the status.',
            },
          ],
        },
      ],
    },

    // ── Values ──
    {
      name: 'values',
      type: 'array',
      maxRows: 4,
      admin: {
        description:
          '3-4 values. Keep these specific and operational — avoid generic values like "excellence" or "integrity."',
      },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        {
          name: 'icon',
          type: 'text',
          admin: {
            description: 'Lucide icon name, e.g. "ShieldCheck", "MapPin", "Clock", "Users"',
          },
        },
      ],
      defaultValue: [
        {
          title: 'Reliability over promises',
          description:
            "We track every delivery and intervene when things go sideways — so your customer experience doesn't depend on luck.",
          icon: 'ShieldCheck',
        },
        {
          title: 'Transparency at every step',
          description:
            "Real-time GPS, SMS updates, and delivery photos. No guessing, no \"it's on the way.\"",
          icon: 'Eye',
        },
        {
          title: 'Operational respect',
          description:
            "We know delivery is a reflection of your business. We treat every order like it matters — because to your customers, it does.",
          icon: 'Award',
        },
        {
          title: 'Flexibility by design',
          description:
            "Standard, scheduled, special handling, bulk routes — delivery works differently for every business, and we're built for all of it.",
          icon: 'Settings',
        },
      ],
    },

    // ── Stats Bar ──
    {
      name: 'stats',
      type: 'array',
      maxRows: 4,
      admin: {
        description:
          'Credibility stats displayed in a full-width bar. Focus on quality and reach — not delivery volume.',
      },
      fields: [
        { name: 'value', type: 'text' },
        { name: 'label', type: 'text' },
      ],
      defaultValue: [
        { value: '4.98/5', label: 'Customer Rating' },
        { value: '2021', label: 'Founded' },
        { value: 'All 50 States', label: 'US Coverage' },
        { value: '5 AM–Midnight', label: 'Dispatch Hours, 7 Days' },
      ],
    },

    // ── Featured Testimonials ──
    {
      name: 'featuredTestimonials',
      type: 'relationship',
      relationTo: 'testimonials',
      hasMany: true,
      maxRows: 3,
      admin: {
        description:
          'Select 2-3 testimonials to feature on the About page. Tag testimonials in the Testimonials collection by industry and city for easy filtering.',
      },
    },

    // ── Final CTA ──
    {
      name: 'finalCta',
      type: 'group',
      fields: [
        {
          name: 'headline',
          type: 'text',
          defaultValue: 'Ready to simplify your delivery operation?',
        },
        {
          name: 'subheadline',
          type: 'textarea',
          defaultValue: 'Need pricing, rollout guidance, or a delivery plan that fits your operation?',
        },
        {
          name: 'ctaText',
          type: 'text',
          defaultValue: 'Talk to Sales',
        },
        {
          name: 'ctaLink',
          type: 'text',
          defaultValue: '/contact#quote-form',
        },
      ],
    },

    // ── SEO ──
    {
      name: 'seo',
      type: 'group',
      fields: [
        {
          name: 'metaTitle',
          type: 'text',
          maxLength: 60,
          defaultValue: 'About UniHop — Monitored Last-Mile Delivery',
        },
        {
          name: 'metaDescription',
          type: 'textarea',
          maxLength: 160,
          defaultValue:
            'UniHop is a monitored last-mile delivery service for local businesses. Founded in 2021. Available in all 50 states. 4.98/5 customer rating.',
        },
      ],
    },
  ],
}

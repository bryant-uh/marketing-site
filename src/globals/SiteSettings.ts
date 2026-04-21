import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Site',
  },
  fields: [
    // ── Named CTA Presets ────────────────────────────────────────────────────
    // These named slots let the frontend resolve the right CTA based on page
    // context without hardcoding URLs in every collection schema or JSON file.
    // Per-page ctaText / ctaLink always override these.
    {
      name: 'ctaPresets',
      type: 'group',
      label: 'CTA Presets',
      admin: {
        description:
          'Named CTA destinations used across the site. Pages resolve to one of these unless a per-page CTA override is set.',
      },
      fields: [
        // 1. Self-serve signup — small businesses ready to create an account
        {
          name: 'signUpCtaText',
          type: 'text',
          label: 'Sign-Up CTA Text',
          defaultValue: 'Create Account',
          admin: { description: 'E.g. "Create Account", "Get Started", "Start for Free"' },
        },
        {
          name: 'signUpCtaLink',
          type: 'text',
          label: 'Sign-Up CTA Link',
          defaultValue: 'https://portal.unihop.app/register',
          admin: { description: 'Portal registration URL for self-serve businesses.' },
        },

        // 2. Sales / consultative — larger businesses, multi-location, enterprise
        {
          name: 'salesCtaText',
          type: 'text',
          label: 'Sales CTA Text',
          defaultValue: 'Talk to Sales',
          admin: { description: 'E.g. "Talk to Sales", "Schedule a Call", "Get a Free Quote"' },
        },
        {
          name: 'salesCtaLink',
          type: 'text',
          label: 'Sales CTA Link',
          defaultValue: '/contact#quote-form',
          admin: {
            description:
              'Sales intake form or Calendly link. Use /contact#quote-form until a dedicated scheduling link is ready.',
          },
        },

        // 3. Consumer shopper — individuals placing an order
        {
          name: 'shopperCtaText',
          type: 'text',
          label: 'Shopper CTA Text',
          defaultValue: 'Place an Order',
          admin: { description: 'E.g. "Place an Order", "Shop Now", "Order Delivery"' },
        },
        {
          name: 'shopperCtaLink',
          type: 'text',
          label: 'Shopper CTA Link',
          defaultValue: 'https://unihop.app',
          admin: { description: 'Consumer ordering portal URL.' },
        },
      ],
    },

    // ── Legacy / Fallback CTA ────────────────────────────────────────────────
    // Kept for backward compatibility. Frontend pages that haven't been updated
    // to resolve by ctaType will still fall back to these.
    {
      name: 'defaultCtaText',
      type: 'text',
      label: 'Default CTA Text (fallback)',
      defaultValue: 'Talk to Sales',
      admin: {
        description:
          'Global fallback CTA text used by pages that do not specify a ctaType. Prefer the named presets above.',
      },
    },
    {
      name: 'defaultCtaLink',
      type: 'text',
      label: 'Default CTA Link (fallback)',
      defaultValue: '/contact#quote-form',
      admin: {
        description:
          'Global fallback CTA link. Prefer the named presets above for new page types.',
      },
    },

    // ── Supporting Links ─────────────────────────────────────────────────────
    {
      name: 'shopConsumerLink',
      type: 'text',
      label: 'Consumer Shop Link',
      defaultValue: 'https://unihop.app',
      admin: { description: 'Primary link to the consumer shopping/ordering experience.' },
    },
    {
      name: 'contactPageLink',
      type: 'text',
      label: 'Contact Page Link',
      defaultValue: '/contact',
      admin: {
        description:
          'General contact page. Use /contact#quote-form for sales-intent CTAs. Keep one /contact page — route different audiences via anchors and page sections.',
      },
    },

    // ── Trust Stats (homepage trust bar, social proof fallback) ─────────────
    {
      name: 'trustStats',
      type: 'array',
      label: 'Trust Stats',
      admin: {
        description:
          'Site-wide trust stats (e.g. 4.98/5, 100% pickup rate). Industry pages with empty socialProof.stats will fall back to these.',
      },
      fields: [
        { name: 'value', type: 'text' },
        { name: 'label', type: 'text' },
      ],
    },

    // ── Default City Page Content ────────────────────────────────────────────
    {
      name: 'defaultDeliveryTypes',
      type: 'array',
      label: 'Default Delivery Types',
      admin: {
        description: 'Default delivery type cards shown on city pages unless overridden per-page.',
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
    {
      name: 'defaultCityFaqs',
      type: 'array',
      label: 'Default City FAQs',
      admin: {
        description: 'Default FAQ set for city pages. Individual city pages can override.',
      },
      fields: [
        { name: 'question', type: 'text' },
        { name: 'answer', type: 'textarea' },
      ],
    },
  ],
}

import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  admin: {
    group: 'Site',
  },
  fields: [
    { name: 'defaultCtaText', type: 'text', defaultValue: 'Talk to Sales' },
    { name: 'defaultCtaLink', type: 'text', defaultValue: '/contact#quote-form' },
    { name: 'shopConsumerLink', type: 'text', defaultValue: 'https://unihop.app' },
    { name: 'contactPageLink', type: 'text', defaultValue: '/contact' },
    {
      name: 'trustStats',
      type: 'array',
      fields: [
        { name: 'value', type: 'text' },
        { name: 'label', type: 'text' },
      ],
    },
    {
      name: 'defaultDeliveryTypes',
      type: 'array',
      admin: {
        description: 'Default delivery types shown on city pages unless overridden',
      },
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'icon', type: 'text' },
      ],
    },
    {
      name: 'defaultCityFaqs',
      type: 'array',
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

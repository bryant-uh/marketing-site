import type { GlobalConfig } from 'payload'

import { revalidateHeader } from './hooks/revalidateHeader'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Site Navigation',
          fields: [
            // ── Industries Section ──
            {
              name: 'industries',
              type: 'group',
              admin: {
                description:
                  'Industries mega-menu. Auto-populates from published Industry Pages. Use toggles below to control display options.',
              },
              fields: [
                {
                  name: 'showThumbnails',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Show thumbnail images',
                  admin: {
                    description: 'Display thumbnail images from each industry page in the mega-menu.',
                  },
                },
                {
                  name: 'showDescriptions',
                  type: 'checkbox',
                  defaultValue: true,
                  label: 'Show descriptions',
                  admin: {
                    description: 'Display short tagline under each industry name.',
                  },
                },
                {
                  name: 'navLimit',
                  type: 'number',
                  defaultValue: 8,
                  min: 1,
                  max: 20,
                  label: 'Max industries shown',
                  admin: {
                    description:
                      'Maximum number of industry pages to show in the mega-menu. Industries are sorted alphabetically. Default: 8.',
                    width: '50%',
                  },
                },
              ],
            },

            // ── Cities Link ──
            {
              name: 'citiesLink',
              type: 'group',
              admin: {
                description: 'Link for the "Cities" menu item.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'type',
                      type: 'radio',
                      admin: {
                        layout: 'horizontal',
                        width: '50%',
                      },
                      defaultValue: 'page',
                      options: [
                        {
                          label: 'Internal page',
                          value: 'page',
                        },
                        {
                          label: 'Custom URL',
                          value: 'url',
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'page',
                  type: 'relationship',
                  relationTo: ['pages'],
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'page',
                  },
                  label: 'Page',
                },
                {
                  name: 'url',
                  type: 'text',
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'url',
                  },
                  label: 'Custom URL',
                },
              ],
            },

            // ── Pricing Link ──
            {
              name: 'pricingLink',
              type: 'group',
              admin: {
                description: 'Link for the "Pricing" menu item.',
              },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'type',
                      type: 'radio',
                      admin: {
                        layout: 'horizontal',
                        width: '50%',
                      },
                      defaultValue: 'page',
                      options: [
                        {
                          label: 'Internal page',
                          value: 'page',
                        },
                        {
                          label: 'Custom URL',
                          value: 'url',
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'page',
                  type: 'relationship',
                  relationTo: ['pages'],
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'page',
                  },
                  label: 'Page',
                },
                {
                  name: 'url',
                  type: 'text',
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'url',
                  },
                  label: 'Custom URL',
                },
              ],
            },

            // ── Company Submenu (draggable) ──
            {
              name: 'companyLinks',
              type: 'array',
              admin: {
                description: 'Company dropdown menu items. Drag to reorder.',
              },
              fields: [
                {
                  name: 'label',
                  type: 'text',
                  required: true,
                  admin: {
                    width: '30%',
                  },
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'type',
                      type: 'radio',
                      admin: {
                        layout: 'horizontal',
                        width: '50%',
                      },
                      defaultValue: 'page',
                      options: [
                        {
                          label: 'Internal page',
                          value: 'page',
                        },
                        {
                          label: 'Custom URL',
                          value: 'url',
                        },
                      ],
                    },
                    {
                      name: 'openInNewTab',
                      type: 'checkbox',
                      label: 'Open in new tab',
                      admin: {
                        style: {
                          alignSelf: 'flex-end',
                        },
                        width: '50%',
                      },
                    },
                  ],
                },
                {
                  name: 'page',
                  type: 'relationship',
                  relationTo: ['pages'],
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'page',
                    width: '50%',
                  },
                  label: 'Page',
                },
                {
                  name: 'url',
                  type: 'text',
                  admin: {
                    condition: (_, siblingData) => siblingData?.type === 'url',
                    width: '50%',
                  },
                  label: 'Custom URL',
                },
                {
                  name: 'description',
                  type: 'textarea',
                  admin: {
                    width: '100%',
                    description: 'Short description shown in dropdown (optional)',
                  },
                  label: 'Description (optional)',
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateHeader],
  },
}

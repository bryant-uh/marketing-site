import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'company', 'industryTags', 'featured', 'updatedAt'],
    description:
      'Add testimonials here. Tag by industry and city so they automatically appear on the right pages.',
  },
  fields: [
    { name: 'quote', type: 'textarea', required: true },
    { name: 'author', type: 'text', required: true },
    { name: 'authorTitle', type: 'text' },
    { name: 'company', type: 'text' },
    {
      name: 'industryTags',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Restaurant', value: 'restaurant' },
        { label: 'Retail', value: 'retail' },
        { label: 'Floral', value: 'floral' },
        { label: 'Bakery', value: 'bakery' },
        { label: 'Meal Prep', value: 'meal-prep' },
        { label: 'Catering', value: 'catering' },
        { label: 'Healthcare', value: 'healthcare' },
        { label: 'Pharmacy', value: 'pharmacy' },
        { label: 'Legal', value: 'legal' },
        { label: 'Real Estate', value: 'real-estate' },
        { label: 'E-commerce', value: 'ecommerce' },
        { label: 'Other', value: 'other' },
      ],
    },
    {
      name: 'cityTag',
      type: 'text',
      admin: {
        description:
          'City or metro area this testimonial is associated with (e.g., "Nashville" or "New Orleans")',
      },
    },
    {
      name: 'deliveryStyleTag',
      type: 'select',
      hasMany: true,
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Hybrid', value: 'hybrid' },
        { label: 'Special Handling', value: 'special-handling' },
        { label: 'Routed', value: 'routed' },
      ],
    },
    { name: 'companyLogo', type: 'upload', relationTo: 'media' },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Headshot or photo of the person giving the testimonial. Optional.',
      },
    },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        description: 'Show in featured spots (homepage, About page rotation)',
      },
    },
  ],
}

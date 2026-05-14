// Static data for the /about page.
// Ported from the AboutPage Payload global (src/globals/AboutPage.ts).
// Update here; the /about template reads directly from this module.

export const aboutData = {
  hero: {
    headline: 'Delivery, Managed.',
    subheadline:
      'UniHop is a monitored last-mile delivery service for businesses that need more than just a courier app.',
    ctaText: 'See How It Works',
    ctaLink: '/how-it-works',
  },

  missionStatement:
    'We believe every local business deserves a delivery partner that actually shows up.',

  // 2-3 paragraphs about how UniHop started (2021) and how it has grown.
  // Do not mention founder names or ownership transitions.
  story: '',

  howItWorks: {
    headline: 'Monitored Delivery — Not Just a Courier App',
    steps: [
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

  values: [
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

  stats: [
    { value: '4.98/5', label: 'Customer Rating' },
    { value: '2021', label: 'Founded' },
    { value: 'All 50 States', label: 'US Coverage' },
    { value: '5 AM–Midnight', label: 'Dispatch Hours, 7 Days' },
  ],

  // Slugs of testimonials from content/testimonials/*.mdx to feature on this page.
  featuredTestimonialSlugs: [] as string[],

  finalCta: {
    headline: 'Ready to simplify your delivery operation?',
    subheadline:
      'Need pricing, rollout guidance, or a delivery plan that fits your operation?',
    ctaText: 'Talk to Sales',
    ctaLink: '/contact#quote-form',
  },

  seo: {
    metaTitle: 'About UniHop — Monitored Last-Mile Delivery',
    metaDescription:
      'UniHop is a monitored last-mile delivery service for local businesses. Founded in 2021. Available in all 50 states. 4.98/5 customer rating.',
  },
}

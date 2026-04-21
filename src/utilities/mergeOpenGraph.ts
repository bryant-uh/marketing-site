import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Monitored last-mile delivery for local businesses — transparent pricing, flexible vehicles, nationwide coverage.',
  images: [
    {
      url: `${getServerSideURL()}/og-default.webp`,
    },
  ],
  siteName: 'UniHop',
  title: 'UniHop | B2B Last-Mile Delivery',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => {
  return {
    ...defaultOpenGraph,
    ...og,
    images: og?.images ? og.images : defaultOpenGraph.images,
  }
}

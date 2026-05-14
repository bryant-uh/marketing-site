import type { Metadata } from 'next'
import { getServerSideURL } from './getURL'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  description:
    'Monitored last-mile delivery for local businesses — transparent pricing, flexible vehicles, nationwide coverage.',
  images: [
    {
      url: `${getServerSideURL()}/images/unihop-og-default.png`,
      width: 1200,
      height: 630,
      alt: 'UniHop - Delivery, Managed. Monitored last-mile delivery for local businesses.',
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

import type { NextConfig } from 'next'

export const redirects: NextConfig['redirects'] = async () => {
  const internetExplorerRedirect = {
    destination: '/ie-incompatible.html',
    has: [
      {
        type: 'header' as const,
        key: 'user-agent',
        value: '(.*Trident.*)', // all ie browsers
      },
    ],
    permanent: false,
    source: '/:path((?!ie-incompatible.html$).*)', // all pages except the incompatibility page
  }

  // 301: Legacy Shopify city lookup page → new /cities index
  // The old /collections page served a zip-code lookup that always returned
  // "UniHop delivers in [city]". The new /cities page replaces it with a
  // full city index + zip search. Any sub-paths (e.g. /collections/all) also
  // redirect to /cities.
  const collectionsToCity = {
    source: '/collections',
    destination: '/cities',
    permanent: true,
  }

  const collectionsSubpathToCity = {
    source: '/collections/:path*',
    destination: '/cities',
    permanent: true,
  }

  // 301: Legacy Shopify charcuterie pages → new Charcuterie industry page
  // The old store had two charcuterie pages (/pages/charcuterie-delivery and
  // /pages/charcuterie-smb). Both are consolidated into the single new
  // industry page to preserve search intent and any legacy inbound links.
  const charcuterieLegacyToIndustry = {
    source: '/pages/charcuterie-delivery',
    destination: '/industries/charcuterie-delivery',
    permanent: true,
  }

  const charcuterieSmbToIndustry = {
    source: '/pages/charcuterie-smb',
    destination: '/industries/charcuterie-delivery',
    permanent: true,
  }

  return [
    internetExplorerRedirect,
    collectionsToCity,
    collectionsSubpathToCity,
    charcuterieLegacyToIndustry,
    charcuterieSmbToIndustry,
  ]
}

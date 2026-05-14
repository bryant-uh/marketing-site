const SITE_URL =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined) ||
  'https://example.com'

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: SITE_URL,
  // robots.txt is managed manually in public/robots.txt so we have full
  // control over AI crawler directives. Set to false to prevent overwrite.
  generateRobotsTxt: false,
  exclude: ['/pages-sitemap.xml', '/*', '/posts', '/posts/*'],
  additionalSitemaps: [`${SITE_URL}/pages-sitemap.xml`],
}

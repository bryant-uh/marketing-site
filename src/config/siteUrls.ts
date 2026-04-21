/**
 * Canonical external URLs used across the marketing site.
 *
 * Single source of truth — update here when URLs change.
 * These mirror the defaultValues in the SiteSettings Payload global
 * so editors can see them in the admin UI, but the code reads from here
 * for performance (avoids a CMS round-trip on every page render).
 */

export const PORTAL_REGISTER_URL = 'https://portal.unihop.app/register'
export const PORTAL_DASHBOARD_URL = 'https://portal.unihop.app'
export const CONSUMER_SHOP_URL = 'https://unihop.app'
export const TALK_TO_SALES_URL = '/contact#quote-form'
export const SUPPORT_URL = 'https://help.unihop.app'

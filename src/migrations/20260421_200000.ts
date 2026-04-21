import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Nav tagline + nav limit migration
 *
 * Adds two new columns:
 *   - industry_pages.nav_tagline  — short 5-8 word tagline for the mega-menu
 *   - header.industries_nav_limit — max industries shown in the mega-menu (default 8)
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "industry_pages"
      ADD COLUMN IF NOT EXISTS "nav_tagline" varchar;

    ALTER TABLE "header"
      ADD COLUMN IF NOT EXISTS "industries_nav_limit" numeric DEFAULT 8;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "industry_pages"
      DROP COLUMN IF EXISTS "nav_tagline";

    ALTER TABLE "header"
      DROP COLUMN IF EXISTS "industries_nav_limit";
  `)
}

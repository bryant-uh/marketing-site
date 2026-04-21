import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Industry nav order migration
 *
 * Adds nav_order column to industry_pages so editors can control
 * the position of each industry in the mega-menu dropdown.
 * Lower numbers appear first; nulls sort last.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "industry_pages"
      ADD COLUMN IF NOT EXISTS "nav_order" numeric;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "industry_pages"
      DROP COLUMN IF EXISTS "nav_order";
  `)
}

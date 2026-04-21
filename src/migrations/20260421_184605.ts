import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Nav refactor migration
 *
 * Replaces the old `header_nav_items` array (hardcoded nav links) with:
 *   - `header_company_links`  — CMS-managed Company dropdown items
 *   - `header_rels`           — polymorphic page references for nav links
 *   - New columns on `header` — industries toggles, citiesLink, pricingLink
 *
 * Only touches header nav tables. All page/post/media content is unaffected.
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    -- ── New enums ───────────────────────────────────────────────────────────────
    CREATE TYPE "public"."enum_header_company_links_type" AS ENUM('page', 'url');
    CREATE TYPE "public"."enum_header_cities_link_type"   AS ENUM('page', 'url');
    CREATE TYPE "public"."enum_header_pricing_link_type"  AS ENUM('page', 'url');

    -- ── Drop old nav items tables (nav config only — no CMS content) ────────────
    DROP TABLE IF EXISTS "header_nav_items_rels" CASCADE;
    DROP TABLE IF EXISTS "header_nav_items"      CASCADE;
    DROP TABLE IF EXISTS "header_rels"           CASCADE;
    DROP TYPE  IF EXISTS "public"."enum_header_nav_items_link_type";

    -- ── New company links array table ────────────────────────────────────────────
    CREATE TABLE "header_company_links" (
      "_order"          integer NOT NULL,
      "_parent_id"      integer NOT NULL,
      "id"              varchar PRIMARY KEY NOT NULL,
      "label"           varchar NOT NULL,
      "type"            "enum_header_company_links_type" DEFAULT 'page',
      "open_in_new_tab" boolean,
      "url"             varchar,
      "description"     varchar
    );

    -- ── Relationships table (for page refs in citiesLink, pricingLink, companyLinks) ─
    CREATE TABLE "header_rels" (
      "id"        serial  PRIMARY KEY NOT NULL,
      "order"     integer,
      "parent_id" integer NOT NULL,
      "path"      varchar NOT NULL,
      "pages_id"  integer
    );

    -- ── Add navigation config columns to the header global ───────────────────────
    ALTER TABLE "header"
      ADD COLUMN IF NOT EXISTS "industries_show_thumbnails"  boolean DEFAULT true,
      ADD COLUMN IF NOT EXISTS "industries_show_descriptions" boolean DEFAULT true,
      ADD COLUMN IF NOT EXISTS "cities_link_type"   "enum_header_cities_link_type"  DEFAULT 'page',
      ADD COLUMN IF NOT EXISTS "cities_link_url"    varchar,
      ADD COLUMN IF NOT EXISTS "pricing_link_type"  "enum_header_pricing_link_type" DEFAULT 'page',
      ADD COLUMN IF NOT EXISTS "pricing_link_url"   varchar;

    -- ── Foreign key constraints ──────────────────────────────────────────────────
    ALTER TABLE "header_company_links"
      ADD CONSTRAINT "header_company_links_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id")
      ON DELETE cascade ON UPDATE no action;

    ALTER TABLE "header_rels"
      ADD CONSTRAINT "header_rels_parent_fk"
      FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id")
      ON DELETE cascade ON UPDATE no action;

    ALTER TABLE "header_rels"
      ADD CONSTRAINT "header_rels_pages_fk"
      FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id")
      ON DELETE cascade ON UPDATE no action;

    -- ── Indexes ──────────────────────────────────────────────────────────────────
    CREATE INDEX "header_company_links_order_idx"     ON "header_company_links" USING btree ("_order");
    CREATE INDEX "header_company_links_parent_id_idx" ON "header_company_links" USING btree ("_parent_id");
    CREATE INDEX "header_rels_order_idx"              ON "header_rels"          USING btree ("order");
    CREATE INDEX "header_rels_parent_idx"             ON "header_rels"          USING btree ("parent_id");
    CREATE INDEX "header_rels_path_idx"               ON "header_rels"          USING btree ("path");
    CREATE INDEX "header_rels_pages_id_idx"           ON "header_rels"          USING btree ("pages_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    -- ── Restore old nav items structure ─────────────────────────────────────────
    CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');

    DROP TABLE IF EXISTS "header_company_links" CASCADE;
    DROP TABLE IF EXISTS "header_rels"          CASCADE;

    CREATE TABLE "header_nav_items" (
      "_order"       integer NOT NULL,
      "_parent_id"   integer NOT NULL,
      "id"           varchar PRIMARY KEY NOT NULL,
      "link_type"    "enum_header_nav_items_link_type" DEFAULT 'reference',
      "link_new_tab" boolean,
      "link_url"     varchar,
      "link_label"   varchar
    );

    ALTER TABLE "header_nav_items"
      ADD CONSTRAINT "header_nav_items_parent_id_fk"
      FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id")
      ON DELETE cascade ON UPDATE no action;

    ALTER TABLE "header"
      DROP COLUMN IF EXISTS "industries_show_thumbnails",
      DROP COLUMN IF EXISTS "industries_show_descriptions",
      DROP COLUMN IF EXISTS "cities_link_type",
      DROP COLUMN IF EXISTS "cities_link_url",
      DROP COLUMN IF EXISTS "pricing_link_type",
      DROP COLUMN IF EXISTS "pricing_link_url";

    DROP TYPE IF EXISTS "public"."enum_header_company_links_type";
    DROP TYPE IF EXISTS "public"."enum_header_cities_link_type";
    DROP TYPE IF EXISTS "public"."enum_header_pricing_link_type";
  `)
}

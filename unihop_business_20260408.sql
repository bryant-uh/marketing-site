--
-- PostgreSQL database dump
--

\restrict CTwSNkzoByeZN0ddcNa3kYKinGOvnEDgsp9sdRUDMRpbXKwVJmr4UvgDBcV0Woc

-- Dumped from database version 16.13
-- Dumped by pg_dump version 16.13

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: enum__pages_v_blocks_archive_populate_by; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_archive_populate_by AS ENUM (
    'collection',
    'selection'
);


ALTER TYPE public.enum__pages_v_blocks_archive_populate_by OWNER TO payload;

--
-- Name: enum__pages_v_blocks_archive_relation_to; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_archive_relation_to AS ENUM (
    'posts'
);


ALTER TYPE public.enum__pages_v_blocks_archive_relation_to OWNER TO payload;

--
-- Name: enum__pages_v_blocks_content_columns_link_appearance; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_content_columns_link_appearance AS ENUM (
    'default',
    'outline'
);


ALTER TYPE public.enum__pages_v_blocks_content_columns_link_appearance OWNER TO payload;

--
-- Name: enum__pages_v_blocks_content_columns_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_content_columns_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum__pages_v_blocks_content_columns_link_type OWNER TO payload;

--
-- Name: enum__pages_v_blocks_content_columns_size; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_content_columns_size AS ENUM (
    'oneThird',
    'half',
    'twoThirds',
    'full'
);


ALTER TYPE public.enum__pages_v_blocks_content_columns_size OWNER TO payload;

--
-- Name: enum__pages_v_blocks_cta_links_link_appearance; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_cta_links_link_appearance AS ENUM (
    'default',
    'outline'
);


ALTER TYPE public.enum__pages_v_blocks_cta_links_link_appearance OWNER TO payload;

--
-- Name: enum__pages_v_blocks_cta_links_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_blocks_cta_links_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum__pages_v_blocks_cta_links_link_type OWNER TO payload;

--
-- Name: enum__pages_v_version_hero_links_link_appearance; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_version_hero_links_link_appearance AS ENUM (
    'default',
    'outline'
);


ALTER TYPE public.enum__pages_v_version_hero_links_link_appearance OWNER TO payload;

--
-- Name: enum__pages_v_version_hero_links_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_version_hero_links_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum__pages_v_version_hero_links_link_type OWNER TO payload;

--
-- Name: enum__pages_v_version_hero_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_version_hero_type AS ENUM (
    'none',
    'highImpact',
    'mediumImpact',
    'lowImpact'
);


ALTER TYPE public.enum__pages_v_version_hero_type OWNER TO payload;

--
-- Name: enum__pages_v_version_status; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__pages_v_version_status AS ENUM (
    'draft',
    'published'
);


ALTER TYPE public.enum__pages_v_version_status OWNER TO payload;

--
-- Name: enum__posts_v_version_status; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum__posts_v_version_status AS ENUM (
    'draft',
    'published'
);


ALTER TYPE public.enum__posts_v_version_status OWNER TO payload;

--
-- Name: enum_city_pages_content_status; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_city_pages_content_status AS ENUM (
    'draft',
    'ai-generated',
    'needs-review',
    'approved',
    'published'
);


ALTER TYPE public.enum_city_pages_content_status OWNER TO payload;

--
-- Name: enum_footer_nav_items_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_footer_nav_items_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum_footer_nav_items_link_type OWNER TO payload;

--
-- Name: enum_forms_confirmation_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_forms_confirmation_type AS ENUM (
    'message',
    'redirect'
);


ALTER TYPE public.enum_forms_confirmation_type OWNER TO payload;

--
-- Name: enum_header_nav_items_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_header_nav_items_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum_header_nav_items_link_type OWNER TO payload;

--
-- Name: enum_pages_blocks_archive_populate_by; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_archive_populate_by AS ENUM (
    'collection',
    'selection'
);


ALTER TYPE public.enum_pages_blocks_archive_populate_by OWNER TO payload;

--
-- Name: enum_pages_blocks_archive_relation_to; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_archive_relation_to AS ENUM (
    'posts'
);


ALTER TYPE public.enum_pages_blocks_archive_relation_to OWNER TO payload;

--
-- Name: enum_pages_blocks_content_columns_link_appearance; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_content_columns_link_appearance AS ENUM (
    'default',
    'outline'
);


ALTER TYPE public.enum_pages_blocks_content_columns_link_appearance OWNER TO payload;

--
-- Name: enum_pages_blocks_content_columns_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_content_columns_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum_pages_blocks_content_columns_link_type OWNER TO payload;

--
-- Name: enum_pages_blocks_content_columns_size; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_content_columns_size AS ENUM (
    'oneThird',
    'half',
    'twoThirds',
    'full'
);


ALTER TYPE public.enum_pages_blocks_content_columns_size OWNER TO payload;

--
-- Name: enum_pages_blocks_cta_links_link_appearance; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_cta_links_link_appearance AS ENUM (
    'default',
    'outline'
);


ALTER TYPE public.enum_pages_blocks_cta_links_link_appearance OWNER TO payload;

--
-- Name: enum_pages_blocks_cta_links_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_blocks_cta_links_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum_pages_blocks_cta_links_link_type OWNER TO payload;

--
-- Name: enum_pages_hero_links_link_appearance; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_hero_links_link_appearance AS ENUM (
    'default',
    'outline'
);


ALTER TYPE public.enum_pages_hero_links_link_appearance OWNER TO payload;

--
-- Name: enum_pages_hero_links_link_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_hero_links_link_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum_pages_hero_links_link_type OWNER TO payload;

--
-- Name: enum_pages_hero_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_hero_type AS ENUM (
    'none',
    'highImpact',
    'mediumImpact',
    'lowImpact'
);


ALTER TYPE public.enum_pages_hero_type OWNER TO payload;

--
-- Name: enum_pages_status; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_pages_status AS ENUM (
    'draft',
    'published'
);


ALTER TYPE public.enum_pages_status OWNER TO payload;

--
-- Name: enum_payload_folders_folder_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_payload_folders_folder_type AS ENUM (
    'media'
);


ALTER TYPE public.enum_payload_folders_folder_type OWNER TO payload;

--
-- Name: enum_payload_jobs_log_state; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_payload_jobs_log_state AS ENUM (
    'failed',
    'succeeded'
);


ALTER TYPE public.enum_payload_jobs_log_state OWNER TO payload;

--
-- Name: enum_payload_jobs_log_task_slug; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_payload_jobs_log_task_slug AS ENUM (
    'inline',
    'schedulePublish'
);


ALTER TYPE public.enum_payload_jobs_log_task_slug OWNER TO payload;

--
-- Name: enum_payload_jobs_task_slug; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_payload_jobs_task_slug AS ENUM (
    'inline',
    'schedulePublish'
);


ALTER TYPE public.enum_payload_jobs_task_slug OWNER TO payload;

--
-- Name: enum_posts_status; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_posts_status AS ENUM (
    'draft',
    'published'
);


ALTER TYPE public.enum_posts_status OWNER TO payload;

--
-- Name: enum_redirects_to_type; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_redirects_to_type AS ENUM (
    'reference',
    'custom'
);


ALTER TYPE public.enum_redirects_to_type OWNER TO payload;

--
-- Name: enum_testimonials_delivery_style_tag; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_testimonials_delivery_style_tag AS ENUM (
    'standard',
    'hybrid',
    'special-handling',
    'routed'
);


ALTER TYPE public.enum_testimonials_delivery_style_tag OWNER TO payload;

--
-- Name: enum_testimonials_industry_tags; Type: TYPE; Schema: public; Owner: payload
--

CREATE TYPE public.enum_testimonials_industry_tags AS ENUM (
    'restaurant',
    'retail',
    'floral',
    'bakery',
    'meal-prep',
    'catering',
    'healthcare',
    'pharmacy',
    'legal',
    'real-estate',
    'ecommerce',
    'other'
);


ALTER TYPE public.enum_testimonials_industry_tags OWNER TO payload;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: _pages_v; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v (
    id integer NOT NULL,
    parent_id integer,
    version_title character varying,
    version_hero_type public.enum__pages_v_version_hero_type DEFAULT 'lowImpact'::public.enum__pages_v_version_hero_type,
    version_hero_rich_text jsonb,
    version_hero_media_id integer,
    version_meta_title character varying,
    version_meta_image_id integer,
    version_meta_description character varying,
    version_published_at timestamp(3) with time zone,
    version_generate_slug boolean DEFAULT true,
    version_slug character varying,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__pages_v_version_status DEFAULT 'draft'::public.enum__pages_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    latest boolean,
    autosave boolean
);


ALTER TABLE public._pages_v OWNER TO payload;

--
-- Name: _pages_v_blocks_archive; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_archive (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    intro_content jsonb,
    populate_by public.enum__pages_v_blocks_archive_populate_by DEFAULT 'collection'::public.enum__pages_v_blocks_archive_populate_by,
    relation_to public.enum__pages_v_blocks_archive_relation_to DEFAULT 'posts'::public.enum__pages_v_blocks_archive_relation_to,
    "limit" numeric DEFAULT 10,
    _uuid character varying,
    block_name character varying
);


ALTER TABLE public._pages_v_blocks_archive OWNER TO payload;

--
-- Name: _pages_v_blocks_archive_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_archive_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_archive_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_archive_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_archive_id_seq OWNED BY public._pages_v_blocks_archive.id;


--
-- Name: _pages_v_blocks_content; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_content (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    _uuid character varying,
    block_name character varying
);


ALTER TABLE public._pages_v_blocks_content OWNER TO payload;

--
-- Name: _pages_v_blocks_content_columns; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_content_columns (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    size public.enum__pages_v_blocks_content_columns_size DEFAULT 'oneThird'::public.enum__pages_v_blocks_content_columns_size,
    rich_text jsonb,
    enable_link boolean,
    link_type public.enum__pages_v_blocks_content_columns_link_type DEFAULT 'reference'::public.enum__pages_v_blocks_content_columns_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum__pages_v_blocks_content_columns_link_appearance DEFAULT 'default'::public.enum__pages_v_blocks_content_columns_link_appearance,
    _uuid character varying
);


ALTER TABLE public._pages_v_blocks_content_columns OWNER TO payload;

--
-- Name: _pages_v_blocks_content_columns_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_content_columns_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_content_columns_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_content_columns_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_content_columns_id_seq OWNED BY public._pages_v_blocks_content_columns.id;


--
-- Name: _pages_v_blocks_content_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_content_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_content_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_content_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_content_id_seq OWNED BY public._pages_v_blocks_content.id;


--
-- Name: _pages_v_blocks_cta; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_cta (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    rich_text jsonb,
    _uuid character varying,
    block_name character varying
);


ALTER TABLE public._pages_v_blocks_cta OWNER TO payload;

--
-- Name: _pages_v_blocks_cta_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_cta_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_cta_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_cta_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_cta_id_seq OWNED BY public._pages_v_blocks_cta.id;


--
-- Name: _pages_v_blocks_cta_links; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_cta_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    link_type public.enum__pages_v_blocks_cta_links_link_type DEFAULT 'reference'::public.enum__pages_v_blocks_cta_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum__pages_v_blocks_cta_links_link_appearance DEFAULT 'default'::public.enum__pages_v_blocks_cta_links_link_appearance,
    _uuid character varying
);


ALTER TABLE public._pages_v_blocks_cta_links OWNER TO payload;

--
-- Name: _pages_v_blocks_cta_links_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_cta_links_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_cta_links_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_cta_links_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_cta_links_id_seq OWNED BY public._pages_v_blocks_cta_links.id;


--
-- Name: _pages_v_blocks_form_block; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_form_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    form_id integer,
    enable_intro boolean,
    intro_content jsonb,
    _uuid character varying,
    block_name character varying
);


ALTER TABLE public._pages_v_blocks_form_block OWNER TO payload;

--
-- Name: _pages_v_blocks_form_block_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_form_block_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_form_block_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_form_block_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_form_block_id_seq OWNED BY public._pages_v_blocks_form_block.id;


--
-- Name: _pages_v_blocks_media_block; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_blocks_media_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id integer NOT NULL,
    media_id integer,
    _uuid character varying,
    block_name character varying
);


ALTER TABLE public._pages_v_blocks_media_block OWNER TO payload;

--
-- Name: _pages_v_blocks_media_block_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_blocks_media_block_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_blocks_media_block_id_seq OWNER TO payload;

--
-- Name: _pages_v_blocks_media_block_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_blocks_media_block_id_seq OWNED BY public._pages_v_blocks_media_block.id;


--
-- Name: _pages_v_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_id_seq OWNER TO payload;

--
-- Name: _pages_v_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_id_seq OWNED BY public._pages_v.id;


--
-- Name: _pages_v_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    categories_id integer
);


ALTER TABLE public._pages_v_rels OWNER TO payload;

--
-- Name: _pages_v_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_rels_id_seq OWNER TO payload;

--
-- Name: _pages_v_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_rels_id_seq OWNED BY public._pages_v_rels.id;


--
-- Name: _pages_v_version_hero_links; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._pages_v_version_hero_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    link_type public.enum__pages_v_version_hero_links_link_type DEFAULT 'reference'::public.enum__pages_v_version_hero_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum__pages_v_version_hero_links_link_appearance DEFAULT 'default'::public.enum__pages_v_version_hero_links_link_appearance,
    _uuid character varying
);


ALTER TABLE public._pages_v_version_hero_links OWNER TO payload;

--
-- Name: _pages_v_version_hero_links_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._pages_v_version_hero_links_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._pages_v_version_hero_links_id_seq OWNER TO payload;

--
-- Name: _pages_v_version_hero_links_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._pages_v_version_hero_links_id_seq OWNED BY public._pages_v_version_hero_links.id;


--
-- Name: _posts_v; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._posts_v (
    id integer NOT NULL,
    parent_id integer,
    version_title character varying,
    version_hero_image_id integer,
    version_content jsonb,
    version_meta_title character varying,
    version_meta_image_id integer,
    version_meta_description character varying,
    version_published_at timestamp(3) with time zone,
    version_generate_slug boolean DEFAULT true,
    version_slug character varying,
    version_updated_at timestamp(3) with time zone,
    version_created_at timestamp(3) with time zone,
    version__status public.enum__posts_v_version_status DEFAULT 'draft'::public.enum__posts_v_version_status,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    latest boolean,
    autosave boolean
);


ALTER TABLE public._posts_v OWNER TO payload;

--
-- Name: _posts_v_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._posts_v_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._posts_v_id_seq OWNER TO payload;

--
-- Name: _posts_v_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._posts_v_id_seq OWNED BY public._posts_v.id;


--
-- Name: _posts_v_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._posts_v_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    posts_id integer,
    categories_id integer,
    users_id integer
);


ALTER TABLE public._posts_v_rels OWNER TO payload;

--
-- Name: _posts_v_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._posts_v_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._posts_v_rels_id_seq OWNER TO payload;

--
-- Name: _posts_v_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._posts_v_rels_id_seq OWNED BY public._posts_v_rels.id;


--
-- Name: _posts_v_version_populated_authors; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public._posts_v_version_populated_authors (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id integer NOT NULL,
    _uuid character varying,
    name character varying
);


ALTER TABLE public._posts_v_version_populated_authors OWNER TO payload;

--
-- Name: _posts_v_version_populated_authors_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public._posts_v_version_populated_authors_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public._posts_v_version_populated_authors_id_seq OWNER TO payload;

--
-- Name: _posts_v_version_populated_authors_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public._posts_v_version_populated_authors_id_seq OWNED BY public._posts_v_version_populated_authors.id;


--
-- Name: about_page; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.about_page (
    id integer NOT NULL,
    hero_headline character varying DEFAULT 'Delivery, Managed.'::character varying,
    hero_subheadline character varying DEFAULT 'UniHop is a monitored last-mile delivery service for businesses that need more than just a courier app.'::character varying,
    hero_cta_text character varying DEFAULT 'See How It Works'::character varying,
    hero_cta_link character varying DEFAULT '/business/how-it-works'::character varying,
    mission_statement character varying DEFAULT 'We believe every local business deserves a delivery partner that actually shows up.'::character varying,
    story character varying,
    how_it_works_headline character varying DEFAULT 'Monitored Delivery — Not Just a Courier App'::character varying,
    final_cta_headline character varying DEFAULT 'Ready to simplify your delivery operation?'::character varying,
    final_cta_subheadline character varying DEFAULT 'Get a free quote in minutes. No contracts, no minimums.'::character varying,
    final_cta_cta_text character varying DEFAULT 'Get a Free Quote'::character varying,
    final_cta_cta_link character varying DEFAULT '/business/contact'::character varying,
    seo_meta_title character varying DEFAULT 'About UniHop — Monitored Last-Mile Delivery'::character varying,
    seo_meta_description character varying DEFAULT 'UniHop is a monitored last-mile delivery service for local businesses. Founded in 2021. Available in all 50 states. 4.98/5 customer rating.'::character varying,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


ALTER TABLE public.about_page OWNER TO payload;

--
-- Name: about_page_how_it_works_steps; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.about_page_how_it_works_steps (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    step_number numeric,
    title character varying,
    description character varying
);


ALTER TABLE public.about_page_how_it_works_steps OWNER TO payload;

--
-- Name: about_page_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.about_page_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.about_page_id_seq OWNER TO payload;

--
-- Name: about_page_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.about_page_id_seq OWNED BY public.about_page.id;


--
-- Name: about_page_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.about_page_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    testimonials_id integer
);


ALTER TABLE public.about_page_rels OWNER TO payload;

--
-- Name: about_page_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.about_page_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.about_page_rels_id_seq OWNER TO payload;

--
-- Name: about_page_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.about_page_rels_id_seq OWNED BY public.about_page_rels.id;


--
-- Name: about_page_stats; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.about_page_stats (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    value character varying,
    label character varying
);


ALTER TABLE public.about_page_stats OWNER TO payload;

--
-- Name: about_page_values; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.about_page_values (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    icon character varying
);


ALTER TABLE public.about_page_values OWNER TO payload;

--
-- Name: categories; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.categories (
    id integer NOT NULL,
    title character varying NOT NULL,
    generate_slug boolean DEFAULT true,
    slug character varying NOT NULL,
    parent_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.categories OWNER TO payload;

--
-- Name: categories_breadcrumbs; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.categories_breadcrumbs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    doc_id integer,
    url character varying,
    label character varying
);


ALTER TABLE public.categories_breadcrumbs OWNER TO payload;

--
-- Name: categories_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.categories_id_seq OWNER TO payload;

--
-- Name: categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.categories_id_seq OWNED BY public.categories.id;


--
-- Name: city_pages; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.city_pages (
    id integer NOT NULL,
    city_name character varying NOT NULL,
    state_name character varying NOT NULL,
    slug character varying NOT NULL,
    hero_headline character varying,
    hero_subheadline character varying,
    hero_cta_text character varying DEFAULT 'Get a Free Quote'::character varying,
    hero_cta_link character varying DEFAULT '/business/contact'::character varying,
    city_description character varying,
    why_uni_hop_headline character varying DEFAULT 'Why Local Businesses Choose UniHop'::character varying,
    testimonial_quote character varying,
    testimonial_author character varying,
    testimonial_company character varying,
    seo_meta_title character varying,
    seo_meta_description character varying,
    published boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    content_status public.enum_city_pages_content_status DEFAULT 'draft'::public.enum_city_pages_content_status
);


ALTER TABLE public.city_pages OWNER TO payload;

--
-- Name: city_pages_delivery_types; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.city_pages_delivery_types (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    icon character varying
);


ALTER TABLE public.city_pages_delivery_types OWNER TO payload;

--
-- Name: city_pages_faqs; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.city_pages_faqs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    question character varying NOT NULL,
    answer character varying NOT NULL
);


ALTER TABLE public.city_pages_faqs OWNER TO payload;

--
-- Name: city_pages_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.city_pages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.city_pages_id_seq OWNER TO payload;

--
-- Name: city_pages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.city_pages_id_seq OWNED BY public.city_pages.id;


--
-- Name: city_pages_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.city_pages_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    industry_pages_id integer
);


ALTER TABLE public.city_pages_rels OWNER TO payload;

--
-- Name: city_pages_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.city_pages_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.city_pages_rels_id_seq OWNER TO payload;

--
-- Name: city_pages_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.city_pages_rels_id_seq OWNED BY public.city_pages_rels.id;


--
-- Name: city_pages_why_uni_hop_points; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.city_pages_why_uni_hop_points (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying
);


ALTER TABLE public.city_pages_why_uni_hop_points OWNER TO payload;

--
-- Name: comparison_pages; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.comparison_pages (
    id integer NOT NULL,
    competitor_name character varying NOT NULL,
    slug character varying NOT NULL,
    hero_headline character varying,
    hero_subheadline character varying,
    body_content character varying,
    seo_meta_title character varying,
    seo_meta_description character varying,
    published boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.comparison_pages OWNER TO payload;

--
-- Name: comparison_pages_comparison_features; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.comparison_pages_comparison_features (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    feature character varying,
    unihop_value character varying,
    competitor_value character varying
);


ALTER TABLE public.comparison_pages_comparison_features OWNER TO payload;

--
-- Name: comparison_pages_faqs; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.comparison_pages_faqs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    question character varying,
    answer character varying
);


ALTER TABLE public.comparison_pages_faqs OWNER TO payload;

--
-- Name: comparison_pages_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.comparison_pages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.comparison_pages_id_seq OWNER TO payload;

--
-- Name: comparison_pages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.comparison_pages_id_seq OWNED BY public.comparison_pages.id;


--
-- Name: footer; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.footer (
    id integer NOT NULL,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


ALTER TABLE public.footer OWNER TO payload;

--
-- Name: footer_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.footer_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.footer_id_seq OWNER TO payload;

--
-- Name: footer_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.footer_id_seq OWNED BY public.footer.id;


--
-- Name: footer_nav_items; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.footer_nav_items (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_footer_nav_items_link_type DEFAULT 'reference'::public.enum_footer_nav_items_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying NOT NULL
);


ALTER TABLE public.footer_nav_items OWNER TO payload;

--
-- Name: footer_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.footer_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer
);


ALTER TABLE public.footer_rels OWNER TO payload;

--
-- Name: footer_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.footer_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.footer_rels_id_seq OWNER TO payload;

--
-- Name: footer_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.footer_rels_id_seq OWNED BY public.footer_rels.id;


--
-- Name: form_submissions; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.form_submissions (
    id integer NOT NULL,
    form_id integer NOT NULL,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.form_submissions OWNER TO payload;

--
-- Name: form_submissions_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.form_submissions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.form_submissions_id_seq OWNER TO payload;

--
-- Name: form_submissions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.form_submissions_id_seq OWNED BY public.form_submissions.id;


--
-- Name: form_submissions_submission_data; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.form_submissions_submission_data (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    field character varying NOT NULL,
    value character varying NOT NULL
);


ALTER TABLE public.form_submissions_submission_data OWNER TO payload;

--
-- Name: forms; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms (
    id integer NOT NULL,
    title character varying NOT NULL,
    submit_button_label character varying,
    confirmation_type public.enum_forms_confirmation_type DEFAULT 'message'::public.enum_forms_confirmation_type,
    confirmation_message jsonb,
    redirect_url character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.forms OWNER TO payload;

--
-- Name: forms_blocks_checkbox; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_checkbox (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    required boolean,
    default_value boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_checkbox OWNER TO payload;

--
-- Name: forms_blocks_country; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_country (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_country OWNER TO payload;

--
-- Name: forms_blocks_email; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_email (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_email OWNER TO payload;

--
-- Name: forms_blocks_message; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_message (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    message jsonb,
    block_name character varying
);


ALTER TABLE public.forms_blocks_message OWNER TO payload;

--
-- Name: forms_blocks_number; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_number (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    default_value numeric,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_number OWNER TO payload;

--
-- Name: forms_blocks_select; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_select (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    default_value character varying,
    placeholder character varying,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_select OWNER TO payload;

--
-- Name: forms_blocks_select_options; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_select_options (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    label character varying NOT NULL,
    value character varying NOT NULL
);


ALTER TABLE public.forms_blocks_select_options OWNER TO payload;

--
-- Name: forms_blocks_state; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_state (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_state OWNER TO payload;

--
-- Name: forms_blocks_text; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_text (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    default_value character varying,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_text OWNER TO payload;

--
-- Name: forms_blocks_textarea; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_blocks_textarea (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    name character varying NOT NULL,
    label character varying,
    width numeric,
    default_value character varying,
    required boolean,
    block_name character varying
);


ALTER TABLE public.forms_blocks_textarea OWNER TO payload;

--
-- Name: forms_emails; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.forms_emails (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    email_to character varying,
    cc character varying,
    bcc character varying,
    reply_to character varying,
    email_from character varying,
    subject character varying DEFAULT 'You''ve received a new message.'::character varying NOT NULL,
    message jsonb
);


ALTER TABLE public.forms_emails OWNER TO payload;

--
-- Name: forms_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.forms_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.forms_id_seq OWNER TO payload;

--
-- Name: forms_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.forms_id_seq OWNED BY public.forms.id;


--
-- Name: header; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.header (
    id integer NOT NULL,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


ALTER TABLE public.header OWNER TO payload;

--
-- Name: header_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.header_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.header_id_seq OWNER TO payload;

--
-- Name: header_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.header_id_seq OWNED BY public.header.id;


--
-- Name: header_nav_items; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.header_nav_items (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_header_nav_items_link_type DEFAULT 'reference'::public.enum_header_nav_items_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying NOT NULL
);


ALTER TABLE public.header_nav_items OWNER TO payload;

--
-- Name: header_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.header_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer
);


ALTER TABLE public.header_rels OWNER TO payload;

--
-- Name: header_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.header_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.header_rels_id_seq OWNER TO payload;

--
-- Name: header_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.header_rels_id_seq OWNED BY public.header_rels.id;


--
-- Name: industry_pages; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.industry_pages (
    id integer NOT NULL,
    industry_name character varying NOT NULL,
    slug character varying NOT NULL,
    hero_headline character varying,
    hero_subheadline character varying,
    hero_hero_image_id integer,
    hero_cta_text character varying DEFAULT 'Get a Free Quote'::character varying,
    hero_cta_link character varying DEFAULT '/business/contact'::character varying,
    problem_headline character varying,
    problem_description character varying,
    solution_headline character varying,
    differentiators_headline character varying DEFAULT 'Why Not Just Use DoorDash or Uber?'::character varying,
    social_proof_testimonial_quote character varying,
    social_proof_testimonial_author character varying,
    social_proof_testimonial_company character varying,
    final_cta_headline character varying,
    final_cta_subheadline character varying,
    final_cta_cta_text character varying DEFAULT 'Get a Free Quote'::character varying,
    final_cta_cta_link character varying DEFAULT '/business/contact'::character varying,
    seo_meta_title character varying,
    seo_meta_description character varying,
    published boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.industry_pages OWNER TO payload;

--
-- Name: industry_pages_differentiators_points; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.industry_pages_differentiators_points (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying
);


ALTER TABLE public.industry_pages_differentiators_points OWNER TO payload;

--
-- Name: industry_pages_faqs; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.industry_pages_faqs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    question character varying NOT NULL,
    answer character varying NOT NULL
);


ALTER TABLE public.industry_pages_faqs OWNER TO payload;

--
-- Name: industry_pages_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.industry_pages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.industry_pages_id_seq OWNER TO payload;

--
-- Name: industry_pages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.industry_pages_id_seq OWNED BY public.industry_pages.id;


--
-- Name: industry_pages_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.industry_pages_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    city_pages_id integer
);


ALTER TABLE public.industry_pages_rels OWNER TO payload;

--
-- Name: industry_pages_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.industry_pages_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.industry_pages_rels_id_seq OWNER TO payload;

--
-- Name: industry_pages_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.industry_pages_rels_id_seq OWNED BY public.industry_pages_rels.id;


--
-- Name: industry_pages_social_proof_stats; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.industry_pages_social_proof_stats (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    value character varying,
    label character varying
);


ALTER TABLE public.industry_pages_social_proof_stats OWNER TO payload;

--
-- Name: industry_pages_solution_steps; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.industry_pages_solution_steps (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    step_number numeric,
    title character varying,
    description character varying
);


ALTER TABLE public.industry_pages_solution_steps OWNER TO payload;

--
-- Name: media; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.media (
    id integer NOT NULL,
    alt character varying,
    caption jsonb,
    folder_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    url character varying,
    thumbnail_u_r_l character varying,
    filename character varying,
    mime_type character varying,
    filesize numeric,
    width numeric,
    height numeric,
    focal_x numeric,
    focal_y numeric,
    sizes_thumbnail_url character varying,
    sizes_thumbnail_width numeric,
    sizes_thumbnail_height numeric,
    sizes_thumbnail_mime_type character varying,
    sizes_thumbnail_filesize numeric,
    sizes_thumbnail_filename character varying,
    sizes_square_url character varying,
    sizes_square_width numeric,
    sizes_square_height numeric,
    sizes_square_mime_type character varying,
    sizes_square_filesize numeric,
    sizes_square_filename character varying,
    sizes_small_url character varying,
    sizes_small_width numeric,
    sizes_small_height numeric,
    sizes_small_mime_type character varying,
    sizes_small_filesize numeric,
    sizes_small_filename character varying,
    sizes_medium_url character varying,
    sizes_medium_width numeric,
    sizes_medium_height numeric,
    sizes_medium_mime_type character varying,
    sizes_medium_filesize numeric,
    sizes_medium_filename character varying,
    sizes_large_url character varying,
    sizes_large_width numeric,
    sizes_large_height numeric,
    sizes_large_mime_type character varying,
    sizes_large_filesize numeric,
    sizes_large_filename character varying,
    sizes_xlarge_url character varying,
    sizes_xlarge_width numeric,
    sizes_xlarge_height numeric,
    sizes_xlarge_mime_type character varying,
    sizes_xlarge_filesize numeric,
    sizes_xlarge_filename character varying,
    sizes_og_url character varying,
    sizes_og_width numeric,
    sizes_og_height numeric,
    sizes_og_mime_type character varying,
    sizes_og_filesize numeric,
    sizes_og_filename character varying
);


ALTER TABLE public.media OWNER TO payload;

--
-- Name: media_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.media_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.media_id_seq OWNER TO payload;

--
-- Name: media_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.media_id_seq OWNED BY public.media.id;


--
-- Name: pages; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages (
    id integer NOT NULL,
    title character varying,
    hero_type public.enum_pages_hero_type DEFAULT 'lowImpact'::public.enum_pages_hero_type,
    hero_rich_text jsonb,
    hero_media_id integer,
    meta_title character varying,
    meta_image_id integer,
    meta_description character varying,
    published_at timestamp(3) with time zone,
    generate_slug boolean DEFAULT true,
    slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_pages_status DEFAULT 'draft'::public.enum_pages_status
);


ALTER TABLE public.pages OWNER TO payload;

--
-- Name: pages_blocks_archive; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_archive (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    intro_content jsonb,
    populate_by public.enum_pages_blocks_archive_populate_by DEFAULT 'collection'::public.enum_pages_blocks_archive_populate_by,
    relation_to public.enum_pages_blocks_archive_relation_to DEFAULT 'posts'::public.enum_pages_blocks_archive_relation_to,
    "limit" numeric DEFAULT 10,
    block_name character varying
);


ALTER TABLE public.pages_blocks_archive OWNER TO payload;

--
-- Name: pages_blocks_content; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_content (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    block_name character varying
);


ALTER TABLE public.pages_blocks_content OWNER TO payload;

--
-- Name: pages_blocks_content_columns; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_content_columns (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    size public.enum_pages_blocks_content_columns_size DEFAULT 'oneThird'::public.enum_pages_blocks_content_columns_size,
    rich_text jsonb,
    enable_link boolean,
    link_type public.enum_pages_blocks_content_columns_link_type DEFAULT 'reference'::public.enum_pages_blocks_content_columns_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum_pages_blocks_content_columns_link_appearance DEFAULT 'default'::public.enum_pages_blocks_content_columns_link_appearance
);


ALTER TABLE public.pages_blocks_content_columns OWNER TO payload;

--
-- Name: pages_blocks_cta; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_cta (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    rich_text jsonb,
    block_name character varying
);


ALTER TABLE public.pages_blocks_cta OWNER TO payload;

--
-- Name: pages_blocks_cta_links; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_cta_links (
    _order integer NOT NULL,
    _parent_id character varying NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_pages_blocks_cta_links_link_type DEFAULT 'reference'::public.enum_pages_blocks_cta_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum_pages_blocks_cta_links_link_appearance DEFAULT 'default'::public.enum_pages_blocks_cta_links_link_appearance
);


ALTER TABLE public.pages_blocks_cta_links OWNER TO payload;

--
-- Name: pages_blocks_form_block; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_form_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    form_id integer,
    enable_intro boolean,
    intro_content jsonb,
    block_name character varying
);


ALTER TABLE public.pages_blocks_form_block OWNER TO payload;

--
-- Name: pages_blocks_media_block; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_blocks_media_block (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    _path text NOT NULL,
    id character varying NOT NULL,
    media_id integer,
    block_name character varying
);


ALTER TABLE public.pages_blocks_media_block OWNER TO payload;

--
-- Name: pages_hero_links; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_hero_links (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    link_type public.enum_pages_hero_links_link_type DEFAULT 'reference'::public.enum_pages_hero_links_link_type,
    link_new_tab boolean,
    link_url character varying,
    link_label character varying,
    link_appearance public.enum_pages_hero_links_link_appearance DEFAULT 'default'::public.enum_pages_hero_links_link_appearance
);


ALTER TABLE public.pages_hero_links OWNER TO payload;

--
-- Name: pages_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.pages_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pages_id_seq OWNER TO payload;

--
-- Name: pages_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.pages_id_seq OWNED BY public.pages.id;


--
-- Name: pages_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.pages_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    categories_id integer
);


ALTER TABLE public.pages_rels OWNER TO payload;

--
-- Name: pages_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.pages_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.pages_rels_id_seq OWNER TO payload;

--
-- Name: pages_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.pages_rels_id_seq OWNED BY public.pages_rels.id;


--
-- Name: payload_folders; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_folders (
    id integer NOT NULL,
    name character varying NOT NULL,
    folder_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.payload_folders OWNER TO payload;

--
-- Name: payload_folders_folder_type; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_folders_folder_type (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum_payload_folders_folder_type,
    id integer NOT NULL
);


ALTER TABLE public.payload_folders_folder_type OWNER TO payload;

--
-- Name: payload_folders_folder_type_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_folders_folder_type_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_folders_folder_type_id_seq OWNER TO payload;

--
-- Name: payload_folders_folder_type_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_folders_folder_type_id_seq OWNED BY public.payload_folders_folder_type.id;


--
-- Name: payload_folders_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_folders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_folders_id_seq OWNER TO payload;

--
-- Name: payload_folders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_folders_id_seq OWNED BY public.payload_folders.id;


--
-- Name: payload_jobs; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_jobs (
    id integer NOT NULL,
    input jsonb,
    completed_at timestamp(3) with time zone,
    total_tried numeric DEFAULT 0,
    has_error boolean DEFAULT false,
    error jsonb,
    task_slug public.enum_payload_jobs_task_slug,
    queue character varying DEFAULT 'default'::character varying,
    wait_until timestamp(3) with time zone,
    processing boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.payload_jobs OWNER TO payload;

--
-- Name: payload_jobs_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_jobs_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_jobs_id_seq OWNER TO payload;

--
-- Name: payload_jobs_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_jobs_id_seq OWNED BY public.payload_jobs.id;


--
-- Name: payload_jobs_log; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_jobs_log (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    executed_at timestamp(3) with time zone NOT NULL,
    completed_at timestamp(3) with time zone NOT NULL,
    task_slug public.enum_payload_jobs_log_task_slug NOT NULL,
    task_i_d character varying NOT NULL,
    input jsonb,
    output jsonb,
    state public.enum_payload_jobs_log_state NOT NULL,
    error jsonb
);


ALTER TABLE public.payload_jobs_log OWNER TO payload;

--
-- Name: payload_kv; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_kv (
    id integer NOT NULL,
    key character varying NOT NULL,
    data jsonb NOT NULL
);


ALTER TABLE public.payload_kv OWNER TO payload;

--
-- Name: payload_kv_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_kv_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_kv_id_seq OWNER TO payload;

--
-- Name: payload_kv_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_kv_id_seq OWNED BY public.payload_kv.id;


--
-- Name: payload_locked_documents; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_locked_documents (
    id integer NOT NULL,
    global_slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.payload_locked_documents OWNER TO payload;

--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_locked_documents_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_locked_documents_id_seq OWNER TO payload;

--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_locked_documents_id_seq OWNED BY public.payload_locked_documents.id;


--
-- Name: payload_locked_documents_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_locked_documents_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer,
    media_id integer,
    categories_id integer,
    users_id integer,
    city_pages_id integer,
    industry_pages_id integer,
    comparison_pages_id integer,
    redirects_id integer,
    forms_id integer,
    form_submissions_id integer,
    search_id integer,
    payload_folders_id integer,
    testimonials_id integer
);


ALTER TABLE public.payload_locked_documents_rels OWNER TO payload;

--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_locked_documents_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_locked_documents_rels_id_seq OWNER TO payload;

--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_locked_documents_rels_id_seq OWNED BY public.payload_locked_documents_rels.id;


--
-- Name: payload_migrations; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_migrations (
    id integer NOT NULL,
    name character varying,
    batch numeric,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.payload_migrations OWNER TO payload;

--
-- Name: payload_migrations_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_migrations_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_migrations_id_seq OWNER TO payload;

--
-- Name: payload_migrations_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_migrations_id_seq OWNED BY public.payload_migrations.id;


--
-- Name: payload_preferences; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_preferences (
    id integer NOT NULL,
    key character varying,
    value jsonb,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.payload_preferences OWNER TO payload;

--
-- Name: payload_preferences_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_preferences_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_preferences_id_seq OWNER TO payload;

--
-- Name: payload_preferences_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_preferences_id_seq OWNED BY public.payload_preferences.id;


--
-- Name: payload_preferences_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.payload_preferences_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    users_id integer
);


ALTER TABLE public.payload_preferences_rels OWNER TO payload;

--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.payload_preferences_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.payload_preferences_rels_id_seq OWNER TO payload;

--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.payload_preferences_rels_id_seq OWNED BY public.payload_preferences_rels.id;


--
-- Name: posts; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.posts (
    id integer NOT NULL,
    title character varying,
    hero_image_id integer,
    content jsonb,
    meta_title character varying,
    meta_image_id integer,
    meta_description character varying,
    published_at timestamp(3) with time zone,
    generate_slug boolean DEFAULT true,
    slug character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    _status public.enum_posts_status DEFAULT 'draft'::public.enum_posts_status
);


ALTER TABLE public.posts OWNER TO payload;

--
-- Name: posts_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.posts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.posts_id_seq OWNER TO payload;

--
-- Name: posts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.posts_id_seq OWNED BY public.posts.id;


--
-- Name: posts_populated_authors; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.posts_populated_authors (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    name character varying
);


ALTER TABLE public.posts_populated_authors OWNER TO payload;

--
-- Name: posts_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.posts_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    posts_id integer,
    categories_id integer,
    users_id integer
);


ALTER TABLE public.posts_rels OWNER TO payload;

--
-- Name: posts_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.posts_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.posts_rels_id_seq OWNER TO payload;

--
-- Name: posts_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.posts_rels_id_seq OWNED BY public.posts_rels.id;


--
-- Name: redirects; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.redirects (
    id integer NOT NULL,
    "from" character varying NOT NULL,
    to_type public.enum_redirects_to_type DEFAULT 'reference'::public.enum_redirects_to_type,
    to_url character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.redirects OWNER TO payload;

--
-- Name: redirects_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.redirects_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.redirects_id_seq OWNER TO payload;

--
-- Name: redirects_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.redirects_id_seq OWNED BY public.redirects.id;


--
-- Name: redirects_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.redirects_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    pages_id integer,
    posts_id integer
);


ALTER TABLE public.redirects_rels OWNER TO payload;

--
-- Name: redirects_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.redirects_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.redirects_rels_id_seq OWNER TO payload;

--
-- Name: redirects_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.redirects_rels_id_seq OWNED BY public.redirects_rels.id;


--
-- Name: search; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.search (
    id integer NOT NULL,
    title character varying,
    priority numeric,
    slug character varying,
    meta_title character varying,
    meta_description character varying,
    meta_image_id integer,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.search OWNER TO payload;

--
-- Name: search_categories; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.search_categories (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    relation_to character varying,
    category_i_d character varying,
    title character varying
);


ALTER TABLE public.search_categories OWNER TO payload;

--
-- Name: search_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.search_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.search_id_seq OWNER TO payload;

--
-- Name: search_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.search_id_seq OWNED BY public.search.id;


--
-- Name: search_rels; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.search_rels (
    id integer NOT NULL,
    "order" integer,
    parent_id integer NOT NULL,
    path character varying NOT NULL,
    posts_id integer
);


ALTER TABLE public.search_rels OWNER TO payload;

--
-- Name: search_rels_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.search_rels_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.search_rels_id_seq OWNER TO payload;

--
-- Name: search_rels_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.search_rels_id_seq OWNED BY public.search_rels.id;


--
-- Name: site_settings; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.site_settings (
    id integer NOT NULL,
    default_cta_text character varying DEFAULT 'Get a Free Quote'::character varying,
    default_cta_link character varying DEFAULT '/business/contact'::character varying,
    shop_consumer_link character varying DEFAULT 'https://unihop.app'::character varying,
    contact_page_link character varying DEFAULT '/business/contact'::character varying,
    updated_at timestamp(3) with time zone,
    created_at timestamp(3) with time zone
);


ALTER TABLE public.site_settings OWNER TO payload;

--
-- Name: site_settings_default_city_faqs; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.site_settings_default_city_faqs (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    question character varying,
    answer character varying
);


ALTER TABLE public.site_settings_default_city_faqs OWNER TO payload;

--
-- Name: site_settings_default_delivery_types; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.site_settings_default_delivery_types (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    title character varying,
    description character varying,
    icon character varying
);


ALTER TABLE public.site_settings_default_delivery_types OWNER TO payload;

--
-- Name: site_settings_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.site_settings_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.site_settings_id_seq OWNER TO payload;

--
-- Name: site_settings_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.site_settings_id_seq OWNED BY public.site_settings.id;


--
-- Name: site_settings_trust_stats; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.site_settings_trust_stats (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    value character varying,
    label character varying
);


ALTER TABLE public.site_settings_trust_stats OWNER TO payload;

--
-- Name: testimonials; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.testimonials (
    id integer NOT NULL,
    quote character varying NOT NULL,
    author character varying NOT NULL,
    author_title character varying,
    company character varying,
    city_tag character varying,
    company_logo_id integer,
    rating numeric DEFAULT 5,
    featured boolean DEFAULT false,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.testimonials OWNER TO payload;

--
-- Name: testimonials_delivery_style_tag; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.testimonials_delivery_style_tag (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum_testimonials_delivery_style_tag,
    id integer NOT NULL
);


ALTER TABLE public.testimonials_delivery_style_tag OWNER TO payload;

--
-- Name: testimonials_delivery_style_tag_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.testimonials_delivery_style_tag_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.testimonials_delivery_style_tag_id_seq OWNER TO payload;

--
-- Name: testimonials_delivery_style_tag_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.testimonials_delivery_style_tag_id_seq OWNED BY public.testimonials_delivery_style_tag.id;


--
-- Name: testimonials_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.testimonials_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.testimonials_id_seq OWNER TO payload;

--
-- Name: testimonials_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.testimonials_id_seq OWNED BY public.testimonials.id;


--
-- Name: testimonials_industry_tags; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.testimonials_industry_tags (
    "order" integer NOT NULL,
    parent_id integer NOT NULL,
    value public.enum_testimonials_industry_tags,
    id integer NOT NULL
);


ALTER TABLE public.testimonials_industry_tags OWNER TO payload;

--
-- Name: testimonials_industry_tags_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.testimonials_industry_tags_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.testimonials_industry_tags_id_seq OWNER TO payload;

--
-- Name: testimonials_industry_tags_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.testimonials_industry_tags_id_seq OWNED BY public.testimonials_industry_tags.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.users (
    id integer NOT NULL,
    name character varying,
    updated_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    created_at timestamp(3) with time zone DEFAULT now() NOT NULL,
    email character varying NOT NULL,
    reset_password_token character varying,
    reset_password_expiration timestamp(3) with time zone,
    salt character varying,
    hash character varying,
    login_attempts numeric DEFAULT 0,
    lock_until timestamp(3) with time zone
);


ALTER TABLE public.users OWNER TO payload;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: payload
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO payload;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: payload
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: users_sessions; Type: TABLE; Schema: public; Owner: payload
--

CREATE TABLE public.users_sessions (
    _order integer NOT NULL,
    _parent_id integer NOT NULL,
    id character varying NOT NULL,
    created_at timestamp(3) with time zone,
    expires_at timestamp(3) with time zone NOT NULL
);


ALTER TABLE public.users_sessions OWNER TO payload;

--
-- Name: _pages_v id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v ALTER COLUMN id SET DEFAULT nextval('public._pages_v_id_seq'::regclass);


--
-- Name: _pages_v_blocks_archive id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_archive ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_archive_id_seq'::regclass);


--
-- Name: _pages_v_blocks_content id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_content ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_content_id_seq'::regclass);


--
-- Name: _pages_v_blocks_content_columns id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_content_columns ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_content_columns_id_seq'::regclass);


--
-- Name: _pages_v_blocks_cta id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_cta ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_cta_id_seq'::regclass);


--
-- Name: _pages_v_blocks_cta_links id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_cta_links ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_cta_links_id_seq'::regclass);


--
-- Name: _pages_v_blocks_form_block id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_form_block ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_form_block_id_seq'::regclass);


--
-- Name: _pages_v_blocks_media_block id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_media_block ALTER COLUMN id SET DEFAULT nextval('public._pages_v_blocks_media_block_id_seq'::regclass);


--
-- Name: _pages_v_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_rels ALTER COLUMN id SET DEFAULT nextval('public._pages_v_rels_id_seq'::regclass);


--
-- Name: _pages_v_version_hero_links id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_version_hero_links ALTER COLUMN id SET DEFAULT nextval('public._pages_v_version_hero_links_id_seq'::regclass);


--
-- Name: _posts_v id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v ALTER COLUMN id SET DEFAULT nextval('public._posts_v_id_seq'::regclass);


--
-- Name: _posts_v_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_rels ALTER COLUMN id SET DEFAULT nextval('public._posts_v_rels_id_seq'::regclass);


--
-- Name: _posts_v_version_populated_authors id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_version_populated_authors ALTER COLUMN id SET DEFAULT nextval('public._posts_v_version_populated_authors_id_seq'::regclass);


--
-- Name: about_page id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page ALTER COLUMN id SET DEFAULT nextval('public.about_page_id_seq'::regclass);


--
-- Name: about_page_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_rels ALTER COLUMN id SET DEFAULT nextval('public.about_page_rels_id_seq'::regclass);


--
-- Name: categories id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.categories ALTER COLUMN id SET DEFAULT nextval('public.categories_id_seq'::regclass);


--
-- Name: city_pages id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages ALTER COLUMN id SET DEFAULT nextval('public.city_pages_id_seq'::regclass);


--
-- Name: city_pages_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_rels ALTER COLUMN id SET DEFAULT nextval('public.city_pages_rels_id_seq'::regclass);


--
-- Name: comparison_pages id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.comparison_pages ALTER COLUMN id SET DEFAULT nextval('public.comparison_pages_id_seq'::regclass);


--
-- Name: footer id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer ALTER COLUMN id SET DEFAULT nextval('public.footer_id_seq'::regclass);


--
-- Name: footer_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_rels ALTER COLUMN id SET DEFAULT nextval('public.footer_rels_id_seq'::regclass);


--
-- Name: form_submissions id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.form_submissions ALTER COLUMN id SET DEFAULT nextval('public.form_submissions_id_seq'::regclass);


--
-- Name: forms id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms ALTER COLUMN id SET DEFAULT nextval('public.forms_id_seq'::regclass);


--
-- Name: header id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header ALTER COLUMN id SET DEFAULT nextval('public.header_id_seq'::regclass);


--
-- Name: header_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_rels ALTER COLUMN id SET DEFAULT nextval('public.header_rels_id_seq'::regclass);


--
-- Name: industry_pages id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages ALTER COLUMN id SET DEFAULT nextval('public.industry_pages_id_seq'::regclass);


--
-- Name: industry_pages_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_rels ALTER COLUMN id SET DEFAULT nextval('public.industry_pages_rels_id_seq'::regclass);


--
-- Name: media id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.media ALTER COLUMN id SET DEFAULT nextval('public.media_id_seq'::regclass);


--
-- Name: pages id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages ALTER COLUMN id SET DEFAULT nextval('public.pages_id_seq'::regclass);


--
-- Name: pages_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_rels ALTER COLUMN id SET DEFAULT nextval('public.pages_rels_id_seq'::regclass);


--
-- Name: payload_folders id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_folders ALTER COLUMN id SET DEFAULT nextval('public.payload_folders_id_seq'::regclass);


--
-- Name: payload_folders_folder_type id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_folders_folder_type ALTER COLUMN id SET DEFAULT nextval('public.payload_folders_folder_type_id_seq'::regclass);


--
-- Name: payload_jobs id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_jobs ALTER COLUMN id SET DEFAULT nextval('public.payload_jobs_id_seq'::regclass);


--
-- Name: payload_kv id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_kv ALTER COLUMN id SET DEFAULT nextval('public.payload_kv_id_seq'::regclass);


--
-- Name: payload_locked_documents id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents ALTER COLUMN id SET DEFAULT nextval('public.payload_locked_documents_id_seq'::regclass);


--
-- Name: payload_locked_documents_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels ALTER COLUMN id SET DEFAULT nextval('public.payload_locked_documents_rels_id_seq'::regclass);


--
-- Name: payload_migrations id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_migrations ALTER COLUMN id SET DEFAULT nextval('public.payload_migrations_id_seq'::regclass);


--
-- Name: payload_preferences id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_preferences ALTER COLUMN id SET DEFAULT nextval('public.payload_preferences_id_seq'::regclass);


--
-- Name: payload_preferences_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_preferences_rels ALTER COLUMN id SET DEFAULT nextval('public.payload_preferences_rels_id_seq'::regclass);


--
-- Name: posts id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts ALTER COLUMN id SET DEFAULT nextval('public.posts_id_seq'::regclass);


--
-- Name: posts_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_rels ALTER COLUMN id SET DEFAULT nextval('public.posts_rels_id_seq'::regclass);


--
-- Name: redirects id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects ALTER COLUMN id SET DEFAULT nextval('public.redirects_id_seq'::regclass);


--
-- Name: redirects_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects_rels ALTER COLUMN id SET DEFAULT nextval('public.redirects_rels_id_seq'::regclass);


--
-- Name: search id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search ALTER COLUMN id SET DEFAULT nextval('public.search_id_seq'::regclass);


--
-- Name: search_rels id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search_rels ALTER COLUMN id SET DEFAULT nextval('public.search_rels_id_seq'::regclass);


--
-- Name: site_settings id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings ALTER COLUMN id SET DEFAULT nextval('public.site_settings_id_seq'::regclass);


--
-- Name: testimonials id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials ALTER COLUMN id SET DEFAULT nextval('public.testimonials_id_seq'::regclass);


--
-- Name: testimonials_delivery_style_tag id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials_delivery_style_tag ALTER COLUMN id SET DEFAULT nextval('public.testimonials_delivery_style_tag_id_seq'::regclass);


--
-- Name: testimonials_industry_tags id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials_industry_tags ALTER COLUMN id SET DEFAULT nextval('public.testimonials_industry_tags_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: _pages_v; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v (id, parent_id, version_title, version_hero_type, version_hero_rich_text, version_hero_media_id, version_meta_title, version_meta_image_id, version_meta_description, version_published_at, version_generate_slug, version_slug, version_updated_at, version_created_at, version__status, created_at, updated_at, latest, autosave) FROM stdin;
1	1	\N	lowImpact	\N	\N	\N	\N	\N	\N	t	\N	2026-04-06 20:34:16.72+00	2026-04-06 20:34:16.72+00	draft	2026-04-06 20:34:16.739+00	2026-04-06 20:34:16.739+00	t	f
2	2	\N	lowImpact	\N	\N	\N	\N	\N	\N	t	\N	2026-04-08 02:05:27.255+00	2026-04-08 02:05:27.255+00	draft	2026-04-08 02:05:27.27+00	2026-04-08 02:05:27.27+00	f	f
3	2	\N	lowImpact	\N	\N	\N	\N	\N	2026-04-08 02:05:44.37+00	t	\N	2026-04-08 02:08:16.873+00	2026-04-08 02:05:27.255+00	draft	2026-04-08 02:05:44.373+00	2026-04-08 02:08:16.873+00	t	t
\.


--
-- Data for Name: _pages_v_blocks_archive; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_archive (_order, _parent_id, _path, id, intro_content, populate_by, relation_to, "limit", _uuid, block_name) FROM stdin;
\.


--
-- Data for Name: _pages_v_blocks_content; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_content (_order, _parent_id, _path, id, _uuid, block_name) FROM stdin;
1	3	version.layout	23	69d5b7f8b31146cd951c3a60	\N
\.


--
-- Data for Name: _pages_v_blocks_content_columns; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_content_columns (_order, _parent_id, id, size, rich_text, enable_link, link_type, link_new_tab, link_url, link_label, link_appearance, _uuid) FROM stdin;
1	23	31	full	\N	\N	reference	\N	\N	\N	default	69d5b85cb31146cd951c3a66
2	23	32	half	{"root": {"type": "root", "format": "", "indent": 0, "version": 1, "children": [{"tag": "h2", "type": "heading", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This is a test", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null}, {"type": "paragraph", "format": "", "indent": 0, "version": 1, "children": [{"mode": "normal", "text": "This is a paragram", "type": "text", "style": "", "detail": 0, "format": 0, "version": 1}], "direction": null, "textStyle": "", "textFormat": 0}], "direction": null}}	t	reference	\N	\N	\N	default	69d5b87fb31146cd951c3a6a
\.


--
-- Data for Name: _pages_v_blocks_cta; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_cta (_order, _parent_id, _path, id, rich_text, _uuid, block_name) FROM stdin;
\.


--
-- Data for Name: _pages_v_blocks_cta_links; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_cta_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance, _uuid) FROM stdin;
\.


--
-- Data for Name: _pages_v_blocks_form_block; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_form_block (_order, _parent_id, _path, id, form_id, enable_intro, intro_content, _uuid, block_name) FROM stdin;
2	3	version.layout	20	\N	\N	\N	69d5b84eb31146cd951c3a64	\N
\.


--
-- Data for Name: _pages_v_blocks_media_block; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_blocks_media_block (_order, _parent_id, _path, id, media_id, _uuid, block_name) FROM stdin;
\.


--
-- Data for Name: _pages_v_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_rels (id, "order", parent_id, path, pages_id, posts_id, categories_id) FROM stdin;
\.


--
-- Data for Name: _pages_v_version_hero_links; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._pages_v_version_hero_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance, _uuid) FROM stdin;
\.


--
-- Data for Name: _posts_v; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._posts_v (id, parent_id, version_title, version_hero_image_id, version_content, version_meta_title, version_meta_image_id, version_meta_description, version_published_at, version_generate_slug, version_slug, version_updated_at, version_created_at, version__status, created_at, updated_at, latest, autosave) FROM stdin;
1	1	\N	\N	\N	\N	\N	\N	\N	t	\N	2026-04-06 20:34:21.792+00	2026-04-06 20:34:21.791+00	draft	2026-04-06 20:34:21.801+00	2026-04-06 20:34:21.801+00	t	f
\.


--
-- Data for Name: _posts_v_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._posts_v_rels (id, "order", parent_id, path, posts_id, categories_id, users_id) FROM stdin;
\.


--
-- Data for Name: _posts_v_version_populated_authors; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public._posts_v_version_populated_authors (_order, _parent_id, id, _uuid, name) FROM stdin;
\.


--
-- Data for Name: about_page; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.about_page (id, hero_headline, hero_subheadline, hero_cta_text, hero_cta_link, mission_statement, story, how_it_works_headline, final_cta_headline, final_cta_subheadline, final_cta_cta_text, final_cta_cta_link, seo_meta_title, seo_meta_description, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: about_page_how_it_works_steps; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.about_page_how_it_works_steps (_order, _parent_id, id, step_number, title, description) FROM stdin;
\.


--
-- Data for Name: about_page_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.about_page_rels (id, "order", parent_id, path, testimonials_id) FROM stdin;
\.


--
-- Data for Name: about_page_stats; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.about_page_stats (_order, _parent_id, id, value, label) FROM stdin;
\.


--
-- Data for Name: about_page_values; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.about_page_values (_order, _parent_id, id, title, description, icon) FROM stdin;
\.


--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.categories (id, title, generate_slug, slug, parent_id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: categories_breadcrumbs; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.categories_breadcrumbs (_order, _parent_id, id, doc_id, url, label) FROM stdin;
\.


--
-- Data for Name: city_pages; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.city_pages (id, city_name, state_name, slug, hero_headline, hero_subheadline, hero_cta_text, hero_cta_link, city_description, why_uni_hop_headline, testimonial_quote, testimonial_author, testimonial_company, seo_meta_title, seo_meta_description, published, updated_at, created_at, content_status) FROM stdin;
1	Baton Rouge	Louisiana	baton-rouge-louisiana	\N	\N	Get a Free Quote	/business/contact	\N	Why Local Businesses Choose UniHop	\N	\N	\N	\N	\N	t	2026-04-06 20:25:26.604+00	2026-04-06 20:25:17.99+00	draft
2	San Francisco	California	san-francisco-california	Navigate the Hills With Delivery Built for San Francisco	The city's steep terrain, fog, and packed streets challenge ordinary delivery. UniHop drivers know SF's neighborhoods inside out.	Get a Free Quote	/business/contact	"<p>San Francisco's Mission District, Marina, and Financial District pulse with restaurants, tech offices, and startups demanding speed and reliability. The city's famous hills, traffic congestion, and weather make standard delivery unreliable—your customers in Pacific Heights can't wait, and your Bernal Heights orders can't be left to algorithms.</p><p>UniHop drivers navigate SF's street grid, parking challenges, and diverse neighborhoods (from SOMA to the Castro) with familiarity. We eliminate the unpredictability of platform-based delivery and the high fees that eat into margins on $12 lattes and $30 retail orders.</p><p>Whether you're a Mission burrito shop, a Marina flower delivery service, or a SoMa tech office with furniture to move, UniHop handles the city's toughest delivery challenges affordably and reliably.</p>"	Why San Francisco Businesses Trust UniHop	Finally, a delivery partner that understands San Francisco. Our customers get their orders faster, and our margins are way better.	Retail Store Manager	UniHop Customer	San Francisco Same-Day Delivery | UniHop	Local delivery for SF restaurants, retail, furniture. No surge fees, drivers who know the city, reliable service.	t	2026-04-06 21:18:51.336+00	2026-04-06 21:18:51.336+00	draft
3	Chicago	Illinois	chicago-illinois	Delivery Built for Chicago's Endless Lunch Rush	From the Loop to Lincoln Park, Chicago's winters and downtown crowds demand delivery partners who handle chaos calmly.	Get a Free Quote	/business/contact	"<p>Chicago's Loop lunch rush packs downtown with office workers craving pizza, sushi, and salads. Meanwhile, neighborhoods like Wicker Park, Pilsen, Hyde Park, and Lincoln Park each have thriving restaurant and retail scenes with customers who expect speed. Winter adds complexity—snow, cold, and treacherous sidewalks—but Chicago businesses can't pause delivery.</p><p>UniHop drivers thrive in Chicago's chaos. We understand the Loop's one-way streets, the neighborhoods' personality differences, and the pace required to keep customers fed and businesses profitable. Platform-based delivery means high fees and no-shows during peak season. UniHop means reliability when your business matters most.</p><p>Whether you're downtown catering to corporate offices, running a South Side flower shop, or moving furniture in a Wicker Park loft conversion, UniHop's Chicago team knows how to deliver.</p>"	Why Chicago Businesses Choose UniHop	We switched from third-party apps and immediately freed up 30% more margin per order. The drivers actually care, too.	Restaurant Operations Manager	UniHop Customer	Chicago Same-Day Delivery | UniHop	Local delivery for Chicago restaurants, retail, catering. Neighborhood specialists, no surge pricing, winter-ready.	t	2026-04-06 21:18:51.426+00	2026-04-06 21:18:51.426+00	draft
4	Miami	Florida	miami-florida	Delivery That Thrives in Miami's Heat and Tourism	Brickell's office workers, Wynwood's creative class, and seasonal tourism surge demand delivery partners who don't break during peak season.	Get a Free Quote	/business/contact	"<p>Miami's Brickell financial district, Wynwood arts scene, and Coral Gables upscale retail create constant delivery demand—made harder by heat, humidity, and seasonal tourism waves. Latin American food culture means restaurants competing hard on delivery speed and quality. E-commerce businesses can't survive without reliable same-day options. Platform-based delivery fails when it matters: tourists expect speed, office workers expect reliability, and restaurants lose customers when orders arrive cold.</p><p>UniHop drivers understand Miami's neighborhoods—from the bay-side Brickell towers to the colorful Wynwood streets to the established Coral Gables. We handle Miami's heat without melting, adapt to seasonal surges without raising prices, and keep your customers happy year-round.</p><p>Whether you're a Wynwood flower shop, a Brickell restaurant serving lunch to investment banks, or a Coral Gables retailer shipping gifts, UniHop is built for Miami's pace and weather.</p>"	Why Miami Businesses Partner With UniHop	UniHop's drivers understand Miami. Food quality stays intact, delivery is fast, and we finally have margins that make sense.	Restaurant Owner	UniHop Customer	Miami Same-Day Delivery | UniHop	Reliable delivery in Miami, Wynwood, Brickell. Heat-proof vehicles, bilingual drivers, no surge pricing.	t	2026-04-06 21:18:51.511+00	2026-04-06 21:18:51.511+00	draft
5	Las Vegas	Nevada	las-vegas-nevada	The Delivery Partner Las Vegas Hospitality Businesses Deserve	24/7 city demands 24/7 reliability. UniHop delivers around the clock for the Strip, downtown, and beyond.	Get a Free Quote	/business/contact	"<p>Las Vegas never sleeps, and neither do its businesses. Hotels, restaurants, and retailers on the Strip and downtown demand 24/7 delivery that goes where platforms won't go and operates at hours when traditional drivers disappear. The city's sprawling geography—from the Strip corridor to Henderson residential areas to downtown's vintage vibe—requires local knowledge and vehicles ready for anything.</p><p>UniHop's Las Vegas team understands hospitality logistics. We handle 3 AM room service deliveries, convention supply runs, and retail same-day orders during conventions when demand spikes unpredictably. No surge pricing means your costs stay predictable even when tourist season brings chaos.</p><p>Whether you're running a restaurant on the Strip, operating a boutique downtown, or managing a hotel's concierge delivery needs, UniHop delivers around the clock without the headaches of platform-based services.</p>"	Why Las Vegas Businesses Trust UniHop	UniHop solved our biggest problem: reliable delivery at 2 AM when other services won't even answer the phone.	Hotel Operations Manager	UniHop Customer	Las Vegas 24/7 Delivery | UniHop	Round-the-clock delivery for Las Vegas restaurants, hotels, retail. Strip specialists, no surge pricing, always available.	t	2026-04-06 21:18:51.598+00	2026-04-06 21:18:51.598+00	draft
6	Tampa	Florida	tampa-florida	Reliable Delivery for Tampa's Growing Hospitality and Retail Scene	From Ybor City's hip restaurants to downtown's offices, Tampa businesses need delivery partners who actually show up.	Get a Free Quote	/business/contact	"<p>Tampa's transformation—from quiet city to vibrant hub—brings constant pressure on businesses to deliver faster and cheaper. Ybor City's restaurants, Hyde Park's boutiques, and downtown's corporate offices all compete for delivery speed and reliability. Florida heat complicates everything, and seasonal tourism from cruise-goers and beach visitors creates unpredictable demand spikes.</p><p>UniHop handles Tampa's growth pains. Our drivers navigate Ybor's narrow streets, know downtown loading docks, and understand the neighborhoods from South Tampa residential to bustling waterfront. We keep your costs predictable even as demand fluctuates seasonally.</p><p>Whether you're a Ybor City restaurant catering to Friday night crowds, a downtown coffee roaster needing reliable morning delivery, or a retail shop moving inventory, UniHop keeps Tampa businesses competitive without draining margins.</p>"	Why Tampa Businesses Choose UniHop	Service matters. UniHop drivers actually care about getting orders right, and our costs are finally manageable.	Ybor City Restaurant Owner	UniHop Customer	Tampa Same-Day Delivery | UniHop	Local delivery for Tampa restaurants, retail, Ybor City. Flat rates, heat-proof vehicles, reliable service.	t	2026-04-06 21:18:51.683+00	2026-04-06 21:18:51.683+00	draft
7	Houston	Texas	houston-texas	Houston-Sized Delivery For Texas Businesses	From Montrose restaurants to Energy Corridor offices, Houston businesses need delivery partners who get the size and pace.	Get a Free Quote	/business/contact	"<p>Houston's sprawl challenges every delivery service. The Montrose dining scene, Midtown nightlife, Energy Corridor offices, and Med Center hospitals all demand fast, reliable service across a city where nothing is close together. Traffic congestion and heat add pressure. Restaurant owners, retail shops, and corporate operations struggle with unreliable platform-based delivery that doesn't understand Houston's unique geography.</p><p>UniHop thrives in Houston's sprawl. Our drivers know the neighborhoods—Montrose's eclectic vibe, Midtown's energy, the Energy Corridor's corporate needs, and beyond. We eliminate high platform fees and no-shows with dedicated routes and vehicles built for distance. Your Houston business can finally compete on delivery without watching margins disappear.</p><p>Whether you're a Montrose restaurant, a Med Center medical supply distributor, or a Midtown retail shop, UniHop understands Houston's scale and pace.</p>"	Why Houston Businesses Partner With UniHop	UniHop made sense for our restaurant. We save 25% monthly and our delivery is actually faster and more reliable.	Restaurant Manager	UniHop Customer	Houston Same-Day Delivery | UniHop	Reliable delivery across Houston—Montrose, Energy Corridor, Med Center. No surge pricing, flat rates, professional service.	t	2026-04-06 21:18:51.771+00	2026-04-06 21:18:51.771+00	draft
8	Atlanta	Georgia	atlanta-georgia	Delivery That Keeps Atlanta's Booming Business Scene Moving	Midtown's offices, Virginia Highland's restaurants, and Downtown's hospitality demand partners who get it.	Get a Free Quote	/business/contact	"<p>Atlanta's booming economy pulls businesses toward delivery partners who handle rapid growth without collapsing under pressure. Midtown's corporate offices, Virginia Highland's upscale restaurants, Downtown's hotels and convention centers, and neighborhoods like East Atlanta all compete for customer attention with speed and reliability. Transportation Hub status means constant tourism and business travel—channels that default to unreliable platform delivery.</p><p>UniHop understands Atlanta's momentum. Our drivers navigate Midtown's corporate scene, know Virginia Highland's restaurant expectations, and handle Downtown convention logistics. We eliminate the overhead of platform-based services so you keep more revenue. Your business can scale with Atlanta's growth instead of getting dragged down by delivery chaos.</p><p>Whether you're an Atlanta restaurant expanding, a Midtown office supply distributor, or a Virginia Highland retail shop, UniHop supports the growth Atlanta businesses deserve.</p>"	Why Atlanta Businesses Choose UniHop	UniHop understands Atlanta. Our delivery is faster, our margins are better, and customer satisfaction improved immediately.	Operations Manager	UniHop Customer	Atlanta Same-Day Delivery | UniHop	Local delivery across Atlanta, Midtown, Virginia Highland. Flat rates, corporate expertise, fast service.	t	2026-04-06 21:18:51.861+00	2026-04-06 21:18:51.861+00	draft
9	New York	New York	new-york-new-york	The Delivery Partner New York's Fastest Businesses Deserve	From Midtown offices to Brooklyn's creative scene, New York businesses demand speed and reliability that only local knowledge provides.	Get a Free Quote	/business/contact	"<p>New York moves at a pace that breaks ordinary delivery services. Midtown's lunch rush packs restaurants with office workers. Brooklyn's coffee shops, flower shops, and retail stores compete fiercely on delivery speed. Manhattan's offices generate constant supply and catering demands. Platforms promise speed but deliver chaos—and their commissions eat 20-30% of already-thin margins.</p><p>UniHop's New York team thrives in the chaos. We navigate Manhattan's one-way streets, Brooklyn's neighborhood personalities, and Queens' emerging scenes with local expertise. Our drivers know which streets move, where to park, and how to beat the clock. You get faster delivery, happier customers, and healthier margins.</p><p>Whether you're a Midtown restaurant, a Brooklyn café, a Manhattan flower shop, or a Queens retail operation, UniHop delivers with the speed and expertise New York businesses expect.</p>"	Why New York Businesses Choose UniHop	Finally a partner that gets New York. Faster delivery, better margins, and drivers who actually know the city.	Manhattan Restaurant Owner	UniHop Customer	New York Same-Day Delivery | UniHop	Fast delivery across NYC—Manhattan, Brooklyn, Queens. No surge fees, 30% savings vs. apps, neighborhood experts.	t	2026-04-06 21:18:51.945+00	2026-04-06 21:18:51.945+00	draft
10	Denver	Colorado	denver-colorado	Reliable Delivery for Denver's Mountain-Altitude Demands	Tech startups, restaurants, and retailers in LoDo and Cherry Creek need delivery partners who understand Denver's pace and geography.	Get a Free Quote	/business/contact	"<p>Denver's tech boom and thriving restaurant scene bring intense competition for customer attention. LoDo's historic district houses trendy restaurants and galleries. Cherry Creek draws upscale retail shoppers. Capitol Hill neighborhoods host a younger, food-focused demographic. The city's high altitude and mountain weather complicate standard delivery logistics—but for businesses focused on Colorado's quality of life, customers expect the same reliability.</p><p>UniHop understands Denver's character and pace. Our drivers navigate LoDo's brick streets, know Cherry Creek's expectations, and handle Capitol Hill's density. We eliminate the overhead of platform services, letting Denver restaurants and retailers compete on quality instead of worrying about delivery costs squeezing margins.</p><p>Whether you're a LoDo restaurant, a Cherry Creek boutique, or a Capitol Hill coffee roaster, UniHop supports the growth and reliability Denver businesses deserve.</p>"	Why Denver Businesses Partner With UniHop	UniHop gets Denver. The service is reliable, the pricing is fair, and our customers get faster delivery.	Restaurant Owner	UniHop Customer	Denver Same-Day Delivery | UniHop	Reliable delivery in Denver, LoDo, Cherry Creek. Weather-ready, flat rates, local expertise.	t	2026-04-06 21:18:52.031+00	2026-04-06 21:18:52.031+00	draft
11	Philadelphia	Pennsylvania	philadelphia-pennsylvania	Delivery Built for Philadelphia's Historic Neighborhoods	From Center City offices to Fishtown's creative scene, Philadelphia businesses need reliable partners who understand neighborhood culture.	Get a Free Quote	/business/contact	"<p>Philadelphia's neighborhood diversity—Center City's corporate energy, Fishtown's trendy restaurants, Old City's galleries, University City's academic market—demands delivery services that respect local character. Each neighborhood has distinct expectations and traffic patterns. Platform-based delivery ignores nuance and costs restaurants 25-30% in commissions that Philadelphia's competitive market can't afford to lose.</p><p>UniHop operates as a Philadelphia local. Our drivers navigate Center City's one-way streets, know Fishtown's restaurant expectations, understand Old City's tourist traffic, and serve University City's academic clientele. We eliminate overhead so your margins stay healthy and your delivery stays reliable.</p><p>Whether you're a Center City catering operation, a Fishtown restaurant expanding, or a University City coffee shop, UniHop delivers with the local expertise Philadelphia businesses deserve.</p>"	Why Philadelphia Businesses Choose UniHop	UniHop's Philadelphia team gets our neighborhood. Delivery is fast, pricing is reasonable, and service is professional.	Restaurant Manager	UniHop Customer	Philadelphia Same-Day Delivery | UniHop	Local delivery in Philadelphia—Center City, Fishtown, Old City. Flat rates, neighborhood experts, reliable service.	t	2026-04-06 21:18:52.119+00	2026-04-06 21:18:52.119+00	draft
12	Columbus	Ohio	columbus-ohio	Delivery That Keeps Up With Columbus	Columbus is one of the fastest-growing cities in the Midwest, and your business needs a delivery partner that can grow with it. UniHop provides reliable, professional delivery without the gig-platform headaches.	Get a Free Quote	/business/contact	"<p>Columbus has quietly become one of the most dynamic business cities in the Midwest. From the Short North Arts District to the revitalized Franklinton neighborhood, small businesses are thriving — and their customers increasingly expect delivery. Whether you run a bakery in German Village, a boutique on High Street, or a catering company serving corporate clients in the Arena District, getting your products to customers quickly and reliably matters.</p><p>The challenge for Columbus businesses is that most delivery platforms treat your city like an afterthought compared to coastal markets. Gig drivers are inconsistent, surge pricing spikes during Ohio State game days, and you end up paying platform commissions that eat into already-tight margins. UniHop operates differently — with dedicated drivers who know Columbus neighborhoods and flat-rate pricing that doesn't change when demand spikes.</p><p>From Easton Town Center to the Brewery District, we handle delivery for restaurants, retailers, florists, and any local business that needs reliable last-mile logistics without the overhead of building an in-house fleet.</p>"	Why Columbus Businesses Choose UniHop	We tried three different delivery services before UniHop. The difference is night and day — consistent drivers, no surge pricing during football season, and a team that actually picks up the phone when something comes up.	Operations Manager	UniHop Customer	Same-Day Delivery in Columbus, OH | UniHop	Professional delivery for Columbus businesses. Dedicated drivers, flat pricing, and no surge fees — even on game days. Get a free quote.	t	2026-04-06 21:18:52.207+00	2026-04-06 21:18:52.207+00	draft
13	Dallas	Texas	dallas-texas	Delivery That Matches Dallas's Ambition and Scale	Downtown offices to Uptown restaurants to Bishop Arts District—Dallas businesses need delivery partners who scale with them.	Get a Free Quote	/business/contact	"<p>Dallas's economic energy and ambitious growth create relentless delivery demand across sprawling geography. Downtown's corporate towers, Uptown's upscale restaurants, the Bishop Arts District's creative businesses, and Deep Ellum's nightlife all depend on reliable same-day delivery to compete. Platform-based services charge 25-30% commissions that strangle margins, especially in competitive markets where every percentage point matters.</p><p>UniHop understands Dallas ambition. Our drivers navigate from downtown to Uptown to Bishop Arts with equal proficiency. We handle the scale—big orders, multiple stops, professional timing—that growing Dallas businesses demand. Flat-rate pricing means your costs stay predictable as your business expands.</p><p>Whether you're a Downtown corporate catering operation, an Uptown restaurant, or a Bishop Arts retail shop, UniHop supports Dallas's growth with reliable, affordable delivery.</p>"	Why Dallas Businesses Choose UniHop	UniHop supports our growth. As we expanded, we needed delivery to scale with us—and it does, without the overhead.	Business Owner	UniHop Customer	Dallas Same-Day Delivery | UniHop	Reliable delivery across Dallas—Downtown, Uptown, Bishop Arts. Flat rates, scalable service, corporate expertise.	t	2026-04-06 21:18:52.293+00	2026-04-06 21:18:52.292+00	draft
14	Los Angeles	California	los-angeles-california	Navigate LA's Sprawl With Delivery Built for the City	From Santa Monica to Downtown to the Valleys, LA restaurants and retailers need delivery partners who understand scale and geography.	Get a Free Quote	/business/contact	"<p>Los Angeles sprawl defeats ordinary delivery services. Santa Monica's beachfront dining, Downtown's growing restaurant scene, the San Fernando Valley's emerging food culture, and West Hollywood's upscale retail all require fast, reliable service across impossible distances. Standard delivery algorithms fail at LA scale. Platform-based commissions (25-30%) drain already-thin restaurant margins in a market where price competition never stops.</p><p>UniHop handles LA's sprawl. Our drivers navigate from coast to valley to downtown with efficiency that algorithms can't match. We specialize in the distances, traffic patterns, and neighborhood diversity that make LA delivery complex. Flat-rate pricing keeps your costs predictable whether you're booked solid or in a slow week.</p><p>Whether you're a Santa Monica restaurant, a Downtown catering operation, or a Valley retail shop, UniHop delivers with the expertise LA's scale demands.</p>"	Why Los Angeles Businesses Choose UniHop	UniHop gets LA delivery. Our orders arrive faster than apps, our costs are way lower, and service is consistent.	Restaurant Owner	UniHop Customer	Los Angeles Same-Day Delivery | UniHop	Reliable delivery across LA—Santa Monica, Downtown, Valley. Flat rates, fast service, restaurant specialists.	t	2026-04-06 21:18:52.388+00	2026-04-06 21:18:52.388+00	draft
15	Austin	Texas	austin-texas	Delivery That Keeps Up With Austin's Energy	Downtown's food scene, East Austin's culture, and the growing tech corridor all need delivery partners who move as fast as the city.	Get a Free Quote	/business/contact	"<p>Austin's food culture and entrepreneurial energy create relentless delivery demand. Downtown's restaurants, food trucks, and bars cater to locals and tourists at all hours. East Austin's emerging food scene attracts adventurous eaters. The tech corridor demands lunch delivery to startup offices. Austin's rapid growth means businesses compete harder than ever for customer attention—and delivery reliability determines who wins.</p><p>UniHop thrives in Austin energy. Our drivers navigate Downtown's unpredictable crowds, know East Austin's character and community, understand the tech corridor's timing needs. We eliminate platform overhead so Austin businesses can compete on quality rather than worrying about delivery costs. Flat rates mean your costs stay predictable as the city explodes with growth.</p><p>Whether you're a food truck, a Downtown restaurant, an East Austin chef, or a tech corridor office supply operation, UniHop supports Austin's ambitious, creative business community.</p>"	Why Austin Businesses Choose UniHop	UniHop gets Austin. They support food culture, understand the startup hustle, and keep costs reasonable.	Restaurant Owner	UniHop Customer	Austin Same-Day Delivery | UniHop	Local delivery in Austin—Downtown, East Austin, tech corridor. Flat rates, food culture specialists, startup-friendly.	t	2026-04-06 21:18:52.486+00	2026-04-06 21:18:52.486+00	draft
16	San Antonio	Texas	san-antonio-texas	Reliable Delivery for San Antonio's Historic and Growing Neighborhoods	From the River Walk to Southtown to Alamo Heights, San Antonio businesses deserve delivery partners who understand local culture.	Get a Free Quote	/business/contact	"<p>San Antonio's character—blending historic traditions with modern growth—demands delivery services that respect neighborhoods and serve diverse customer expectations. River Walk restaurants compete intensely on speed and quality. Southtown's arts and culture scene supports creative businesses. Alamo Heights' upscale market expects premium service. Downtown's mixed-use development brings new dining and retail. Local food culture means restaurants can't compete on low prices—they compete on reliability and delivery quality.</p><p>UniHop understands San Antonio's neighborhoods and values. Our drivers navigate River Walk's tourist dynamics, know Southtown's character, respect Alamo Heights' expectations, and serve Downtown's growth. We keep your costs predictable without sacrificing local expertise that algorithms can't replicate.</p><p>Whether you're a River Walk restaurant, a Southtown gallery or café, an Alamo Heights boutique, or a Downtown startup, UniHop supports San Antonio's distinctive business community.</p>"	Why San Antonio Businesses Choose UniHop	UniHop respects San Antonio's culture and understands our neighborhood. Delivery is reliable and costs are fair.	Restaurant Owner	UniHop Customer	San Antonio Same-Day Delivery | UniHop	Local delivery in San Antonio—River Walk, Southtown, Alamo Heights. Fair rates, cultural respect, reliable service.	t	2026-04-06 21:18:52.574+00	2026-04-06 21:18:52.574+00	draft
17	Boston	Massachusetts	boston-massachusetts	Delivery Built for Boston's Pace and Neighborhoods	Back Bay, Beacon Hill, Cambridge—Boston's historic neighborhoods and fast-paced business culture demand delivery partners who get it.	Get a Free Quote	/business/contact	"<p>Boston's economic density, historic neighborhoods, and competitive business culture create intense delivery demand across tight streets. Back Bay's restaurants and shops, Beacon Hill's upscale market, Seaport's emerging hospitality scene, Cambridge's university and tech ecosystem—each area has distinct expectations and logistics challenges. Platform-based delivery charges 25-30% commissions that Boston's competitive market can't afford.</p><p>UniHop thrives in Boston's complexity. Our drivers navigate historic streets, understand neighborhood character, and handle the distances and traffic of greater Boston. We eliminate overhead so your business competes on quality instead of worrying about delivery killing margins. Flat rates keep costs predictable even as demand fluctuates seasonally.</p><p>Whether you're a Back Bay restaurant, a Beacon Hill boutique, a Seaport hospitality business, or a Cambridge startup, UniHop delivers with the expertise Boston's distinctive neighborhoods deserve.</p>"	Why Boston Businesses Choose UniHop	UniHop understands Boston. Service is fast, pricing is fair, and they treat us like partners, not just customers.	Restaurant Manager	UniHop Customer	Boston Same-Day Delivery | UniHop	Reliable delivery across Boston—Back Bay, Beacon Hill, Seaport, Cambridge. Flat rates, historic expertise, local partners.	t	2026-04-06 21:18:52.661+00	2026-04-06 21:18:52.661+00	draft
18	Mobile	Alabama	mobile-alabama	Local Delivery for Mobile's Growing Business Community	From downtown's revitalization to neighborhoods throughout the port city, Mobile businesses deserve delivery partners who are invested locally.	Get a Free Quote	/business/contact	"<p>Mobile's historic character and growing economy create opportunity for restaurants, retailers, and service businesses that deliver reliably. Downtown's revitalization brings new dining and cultural venues. The Beltline's commercial growth supports retail and delivery demand. Neighborhoods throughout the port city offer both established customer bases and new growth opportunities. Local businesses need delivery partners who understand Mobile's pace and invest in the community long-term.</p><p>UniHop is Mobile-committed. Our drivers know the city's neighborhoods, understand local business culture, and deliver with reliability that builds trust. We keep pricing fair and transparent—no surge pricing or hidden fees. Your growth is our growth, and we're invested in Mobile's long-term success.</p><p>Whether you're a downtown restaurant, a Beltline retailer, a neighborhood coffee shop, or a service business, UniHop supports Mobile's distinctive business community with local expertise and commitment.</p>"	Why Mobile Businesses Choose UniHop	UniHop feels like a partner, not a vendor. They're invested in Mobile's success and our business specifically.	Restaurant Owner	UniHop Customer	Mobile Delivery Service | UniHop	Local same-day delivery in Mobile, Alabama. Community-invested, fair pricing, restaurant specialists, neighborhood experts.	t	2026-04-06 21:18:52.745+00	2026-04-06 21:18:52.745+00	draft
19	New Orleans	Louisiana	new-orleans-louisiana	Delivery That Celebrates New Orleans Culture	French Quarter's restaurants, Central Business District's offices, and neighborhoods throughout—New Orleans businesses deserve delivery partners who respect the culture.	Get a Free Quote	/business/contact	"<p>New Orleans' legendary food culture, vibrant neighborhoods, and unique character demand delivery services that respect tradition while serving modern business needs. The French Quarter's iconic restaurants, the Central Business District's office demand, Warehouse District's growing food scene, and Marigny's creative businesses all depend on reliable same-day delivery. Mardi Gras and festival season bring unpredictable spikes that challenge standard logistics. Local food traditions mean restaurants compete on quality and cultural authenticity, not just price.</p><p>UniHop understands New Orleans deeply. Our drivers navigate the Quarter's narrow streets, know neighborhood character from St. Charles to Treme, and deliver with respect for local culture. We handle seasonal surges without price hikes. Your delivery partner believes in New Orleans traditions and invests in the city's unique business community.</p><p>Whether you're a French Quarter restaurant serving locals and tourists, a Warehouse District café, a Central Business District catering operation, or any neighborhood business, UniHop delivers with the cultural respect New Orleans deserves.</p>"	Why New Orleans Businesses Choose UniHop	UniHop gets New Orleans. They respect our culture and understand why authentic delivery service matters to our community.	Restaurant Owner	UniHop Customer	New Orleans Same-Day Delivery | UniHop	Local delivery in New Orleans—French Quarter, Warehouse District, Marigny. Respectful service, no surge pricing, community-invested.	t	2026-04-06 21:18:52.831+00	2026-04-06 21:18:52.831+00	draft
20	San Diego	California	san-diego-california	Reliable Delivery for San Diego's Neighborhoods and Lifestyle	Downtown to beach towns to North County, San Diego businesses need delivery partners who understand coastal communities.	Get a Free Quote	/business/contact	"<p>San Diego's geography—from downtown's urban energy to coastal neighborhoods to North County's sprawl—challenges standard delivery logistics. Downtown's office workers, Mission Beach's restaurants and shops, Pacific Beach's year-round tourism, Gaslamp Quarter's nightlife, and North County's growing retail all demand reliable same-day delivery. Perfect weather year-round means customers expect consistent service every day. Platform-based delivery charges 25-30% commissions that squeeze already-thin restaurant and retail margins.</p><p>UniHop navigates San Diego's coastal spread efficiently. Our drivers understand downtown density, beach town character, and North County geography. We keep your costs flat all year—no surge pricing during summer tourism. Your San Diego business can compete on quality and service instead of losing margin percentage to platforms.</p><p>Whether you're a downtown restaurant, a beach town café, a Gaslamp Quarter bar, or a North County retail shop, UniHop delivers with the local expertise San Diego's distinctive communities deserve.</p>"	Why San Diego Businesses Choose UniHop	UniHop feels like a San Diego business. They understand our communities and deliver with consistent professionalism.	Restaurant Manager	UniHop Customer	San Diego Same-Day Delivery | UniHop	Reliable delivery across San Diego—downtown, beaches, North County. Flat rates, community experts, consistent service.	t	2026-04-06 21:18:52.917+00	2026-04-06 21:18:52.917+00	draft
\.


--
-- Data for Name: city_pages_delivery_types; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.city_pages_delivery_types (_order, _parent_id, id, title, description, icon) FROM stdin;
1	2	69d4233b1e8d53068ff314ca	Restaurant & Catering	Keep meals at the right temperature across San Francisco's diverse neighborhoods and steep terrain.	utensils
2	2	69d4233b1e8d53068ff314cb	Retail & E-Commerce	From boutiques to online fulfillment, we deliver same-day to San Francisco's most demanding customers.	shopping-bag
3	2	69d4233b1e8d53068ff314cc	Floral & Gifts	Time-sensitive flower and gift deliveries to any San Francisco neighborhood, even on steep streets.	flower
4	2	69d4233b1e8d53068ff314cd	Large Item & Furniture	Move furniture and appliances through San Francisco's tight spaces and up steep hills with experienced drivers.	truck
1	3	69d4233b1e8d53068ff314d8	Restaurant & Catering	Handle the Loop's lunch rush and neighborhood dinner demand with drivers who know Chicago's restaurant culture.	utensils
2	3	69d4233b1e8d53068ff314d9	Retail & E-Commerce	Same-day delivery from independent shops across Chicago's diverse neighborhoods to customers who expect speed.	shopping-bag
3	3	69d4233b1e8d53068ff314da	Floral & Gifts	Deliver flowers and gifts across Chicago's neighborhoods on time, even during brutal winters.	flower
4	3	69d4233b1e8d53068ff314db	Large Item & Furniture	Move furniture through Chicago apartments and condos with experience navigating tight buildings and loading docks.	truck
1	4	69d4233b1e8d53068ff314e6	Restaurant & Catering	Deliver fresh food across Miami neighborhoods without letting heat compromise quality. Our vehicles handle the humidity.	utensils
2	4	69d4233b1e8d53068ff314e7	Retail & E-Commerce	Same-day delivery for retail orders across Miami's wealthiest and most demanding neighborhoods.	shopping-bag
3	4	69d4233b1e8d53068ff314e8	Floral & Gifts	Keep cut flowers fresh in Miami's heat. Same-day delivery to any neighborhood, tourist area, or office.	flower
4	4	69d4233b1e8d53068ff314e9	Large Item & Furniture	Move furniture and appliances through Miami condos, offices, and homes with professional handling.	truck
1	5	69d4233b1e8d53068ff314f4	Restaurant & Catering	Keep food hot from kitchens to hotel rooms, conventions, or restaurants across Las Vegas.	utensils
2	5	69d4233b1e8d53068ff314f5	Retail & E-Commerce	Same-day delivery for retail orders from Strip boutiques to residential Las Vegas neighborhoods.	shopping-bag
3	5	69d4233b1e8d53068ff314f6	Floral & Gifts	Deliver flowers and gifts 24/7 for anniversaries, proposals, and special moments across Las Vegas.	flower
4	5	69d4233b1e8d53068ff314f7	Large Item & Furniture	Move furniture and appliances through Las Vegas homes and hospitality venues with professional drivers.	truck
1	6	69d4233b1e8d53068ff31502	Restaurant & Catering	Keep Tampa's restaurant scene moving with reliable delivery from Ybor to downtown to suburbs.	utensils
2	6	69d4233b1e8d53068ff31503	Retail & E-Commerce	Same-day delivery for retail businesses across Tampa's neighborhoods and shopping districts.	shopping-bag
3	6	69d4233b1e8d53068ff31504	Floral & Gifts	Deliver flowers and gifts across Tampa without letting heat compromise quality.	flower
4	6	69d4233b1e8d53068ff31505	Large Item & Furniture	Move furniture and appliances through Tampa homes and businesses with experienced drivers.	truck
1	7	69d4233b1e8d53068ff31510	Restaurant & Catering	Handle Houston's sprawling restaurant scene with reliable delivery across neighborhoods and long distances.	utensils
2	7	69d4233b1e8d53068ff31511	Retail & E-Commerce	Same-day delivery for retail orders across Houston's diverse neighborhoods and sprawling metro area.	shopping-bag
3	7	69d4233b1e8d53068ff31512	Floral & Gifts	Deliver flowers and gifts across Houston's neighborhoods without compromise, even in summer heat.	flower
4	7	69d4233b1e8d53068ff31513	Large Item & Furniture	Move furniture and appliances across Houston's sprawling geography with professional drivers.	truck
1	8	69d4233b1e8d53068ff3151e	Restaurant & Catering	Keep Atlanta's expanding restaurant scene moving with reliable delivery across neighborhoods.	utensils
2	8	69d4233b1e8d53068ff3151f	Retail & E-Commerce	Same-day delivery for retail orders across Atlanta's booming neighborhoods and business districts.	shopping-bag
3	8	69d4233b1e8d53068ff31520	Floral & Gifts	Deliver flowers and gifts across Atlanta neighborhoods with reliability and care.	flower
4	8	69d4233b1e8d53068ff31521	Large Item & Furniture	Move furniture and appliances through Atlanta homes and offices with experienced professional drivers.	truck
1	9	69d4233b1e8d53068ff3152c	Restaurant & Catering	Handle Midtown's lunch rush and neighborhood dinner demand with drivers who know every block.	utensils
2	9	69d4233b1e8d53068ff3152d	Retail & E-Commerce	Same-day delivery for retail orders across Manhattan, Brooklyn, Queens, and beyond.	shopping-bag
3	9	69d4233b1e8d53068ff3152e	Floral & Gifts	Deliver flowers and gifts across New York neighborhoods with the speed and care New Yorkers expect.	flower
4	9	69d4233b1e8d53068ff3152f	Large Item & Furniture	Move furniture and appliances through New York buildings and apartments with expert logistics.	truck
1	10	69d4233c1e8d53068ff3153a	Restaurant & Catering	Keep Denver's restaurant scene moving with reliable delivery from LoDo to Cherry Creek neighborhoods.	utensils
2	10	69d4233c1e8d53068ff3153b	Retail & E-Commerce	Same-day delivery for retail orders across Denver's neighborhoods and shopping districts.	shopping-bag
3	10	69d4233c1e8d53068ff3153c	Floral & Gifts	Deliver flowers and gifts across Denver neighborhoods even in mountain weather.	flower
4	10	69d4233c1e8d53068ff3153d	Large Item & Furniture	Move furniture and appliances through Denver homes and offices with experienced drivers.	truck
1	11	69d4233c1e8d53068ff31548	Restaurant & Catering	Handle Philadelphia's diverse restaurant scenes with reliable delivery across neighborhoods.	utensils
2	11	69d4233c1e8d53068ff31549	Retail & E-Commerce	Same-day delivery for retail orders across Philadelphia's neighborhoods and shopping districts.	shopping-bag
3	11	69d4233c1e8d53068ff3154a	Floral & Gifts	Deliver flowers and gifts across Philadelphia neighborhoods with care and reliability.	flower
4	11	69d4233c1e8d53068ff3154b	Large Item & Furniture	Move furniture and appliances through Philadelphia's historic neighborhoods with professional drivers.	truck
1	12	69d4233c1e8d53068ff31556	Restaurant & Catering	Hot food delivered hot, catering setups handled with care. From campus lunch orders to corporate events downtown.	utensils
2	12	69d4233c1e8d53068ff31557	Retail & E-Commerce	Same-day delivery for local retailers competing with Amazon's convenience. Your products, your packaging, your brand.	shopping-bag
3	12	69d4233c1e8d53068ff31558	Floral & Gifts	Careful handling for arrangements and gifts. Time-sensitive deliveries for birthdays, holidays, and corporate occasions.	flower
4	12	69d4233c1e8d53068ff31559	Large Item & Furniture	Vehicles from sedans to box trucks for oversized deliveries. White-glove service available for furniture and appliances.	truck
1	13	69d4233c1e8d53068ff31564	Restaurant & Catering	Keep Dallas's restaurants and catering businesses moving with reliable delivery across neighborhoods.	utensils
2	13	69d4233c1e8d53068ff31565	Retail & E-Commerce	Same-day delivery for retail orders across Dallas's neighborhoods and business districts.	shopping-bag
3	13	69d4233c1e8d53068ff31566	Floral & Gifts	Deliver flowers and gifts across Dallas neighborhoods with reliability and care.	flower
4	13	69d4233c1e8d53068ff31567	Large Item & Furniture	Move furniture and appliances across Dallas with experienced, professional drivers.	truck
1	14	69d4233c1e8d53068ff31572	Restaurant & Catering	Handle LA's sprawling restaurant scene with reliable delivery across neighborhoods and distances.	utensils
2	14	69d4233c1e8d53068ff31573	Retail & E-Commerce	Same-day delivery for retail orders across LA's diverse neighborhoods and shopping districts.	shopping-bag
3	14	69d4233c1e8d53068ff31574	Floral & Gifts	Deliver flowers and gifts across LA neighborhoods with reliability and Southern California style.	flower
4	14	69d4233c1e8d53068ff31575	Large Item & Furniture	Move furniture and appliances across LA's sprawling geography with experienced drivers.	truck
1	15	69d4233c1e8d53068ff31580	Restaurant & Catering	Keep Austin's famous food scene moving with reliable delivery across neighborhoods.	utensils
2	15	69d4233c1e8d53068ff31581	Retail & E-Commerce	Same-day delivery for retail orders across Austin's growing neighborhoods and districts.	shopping-bag
3	15	69d4233c1e8d53068ff31582	Floral & Gifts	Deliver flowers and gifts across Austin with reliability and Austin creativity.	flower
4	15	69d4233c1e8d53068ff31583	Large Item & Furniture	Move furniture and appliances across Austin with professional, friendly drivers.	truck
1	16	69d4233c1e8d53068ff3158e	Restaurant & Catering	Keep San Antonio's restaurant scene moving with reliable delivery across neighborhoods.	utensils
2	16	69d4233c1e8d53068ff3158f	Retail & E-Commerce	Same-day delivery for retail orders across San Antonio's distinctive neighborhoods.	shopping-bag
3	16	69d4233c1e8d53068ff31590	Floral & Gifts	Deliver flowers and gifts across San Antonio with care and local understanding.	flower
4	16	69d4233c1e8d53068ff31591	Large Item & Furniture	Move furniture and appliances across San Antonio homes and businesses professionally.	truck
1	17	69d4233c1e8d53068ff3159c	Restaurant & Catering	Keep Boston's restaurant scene moving with reliable delivery across neighborhoods.	utensils
2	17	69d4233c1e8d53068ff3159d	Retail & E-Commerce	Same-day delivery for retail orders across Boston's historic and growing neighborhoods.	shopping-bag
3	17	69d4233c1e8d53068ff3159e	Floral & Gifts	Deliver flowers and gifts across Boston neighborhoods with New England reliability.	flower
4	17	69d4233c1e8d53068ff3159f	Large Item & Furniture	Move furniture and appliances through Boston's historic buildings and neighborhoods.	truck
1	18	69d4233c1e8d53068ff315aa	Restaurant & Catering	Keep Mobile's restaurants moving with reliable delivery across the city and neighborhoods.	utensils
2	18	69d4233c1e8d53068ff315ab	Retail & E-Commerce	Same-day delivery for retail orders across Mobile's growing business districts.	shopping-bag
3	18	69d4233c1e8d53068ff315ac	Floral & Gifts	Deliver flowers and gifts across Mobile neighborhoods with care and Southern hospitality.	flower
4	18	69d4233c1e8d53068ff315ad	Large Item & Furniture	Move furniture and appliances across Mobile with professional, community-focused drivers.	truck
1	19	69d4233c1e8d53068ff315b8	Restaurant & Catering	Keep New Orleans' legendary food culture moving with reliable delivery across neighborhoods.	utensils
2	19	69d4233c1e8d53068ff315b9	Retail & E-Commerce	Same-day delivery for retail orders across New Orleans' distinctive neighborhoods and districts.	shopping-bag
3	19	69d4233c1e8d53068ff315ba	Floral & Gifts	Deliver flowers and gifts across New Orleans with Southern grace and cultural understanding.	flower
4	19	69d4233c1e8d53068ff315bb	Large Item & Furniture	Move furniture and appliances through New Orleans neighborhoods with professional, respectful service.	truck
1	20	69d4233c1e8d53068ff315c6	Restaurant & Catering	Keep San Diego's restaurant scene moving with reliable delivery across neighborhoods and beach towns.	utensils
2	20	69d4233c1e8d53068ff315c7	Retail & E-Commerce	Same-day delivery for retail orders across San Diego's neighborhoods and shopping districts.	shopping-bag
3	20	69d4233c1e8d53068ff315c8	Floral & Gifts	Deliver flowers and gifts across San Diego neighborhoods with Southern California reliability.	flower
4	20	69d4233c1e8d53068ff315c9	Large Item & Furniture	Move furniture and appliances across San Diego with professional drivers who handle coastal logistics.	truck
\.


--
-- Data for Name: city_pages_faqs; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.city_pages_faqs (_order, _parent_id, id, question, answer) FROM stdin;
1	2	69d4233b1e8d53068ff314d2	Can you deliver to all San Francisco neighborhoods?	We cover the Mission, Marina, Financial District, SoMa, Castro, Noe Valley, and other major neighborhoods. Some outlying residential areas may require discussion.
2	2	69d4233b1e8d53068ff314d3	How do you handle San Francisco's traffic and parking?	Our drivers are SF natives or long-term residents. They know side streets, parking realities, and timing. We build realistic windows into delivery promises.
3	2	69d4233b1e8d53068ff314d4	What's the typical delivery time in the city?	Within most neighborhoods, 45 minutes to 90 minutes depending on load and starting point. Peak hours may extend that window slightly.
4	2	69d4233b1e8d53068ff314d5	Do you deliver during fog or rain?	Absolutely. San Francisco weather is normal to us. Our drivers and vehicles are equipped to handle any condition.
5	2	69d4233b1e8d53068ff314d6	Can you handle office furniture and large items on steep streets?	Yes. We have experience navigating San Francisco's terrain with larger vehicles. Many tech offices and retailers use us for furniture moves.
6	2	69d4233b1e8d53068ff314d7	How much cheaper is UniHop than restaurant delivery apps?	Most restaurants save 20-30% monthly by switching from apps to our service. Cost depends on volume, but we offer flat-rate contracts with no surge pricing.
1	3	69d4233b1e8d53068ff314e0	Do you deliver throughout Chicago, including the Loop?	Yes. We cover downtown, all major neighborhoods (Wicker Park, Pilsen, Lincoln Park, Hyde Park, etc.), and suburban areas. Some far-north or far-south locations may require confirmation.
2	3	69d4233b1e8d53068ff314e1	How do you handle Chicago winters?	Winter is our normal. Our drivers and vehicles are prepared for snow, ice, and cold. We maintain delivery schedules year-round.
3	3	69d4233b1e8d53068ff314e2	What's the average delivery time in Chicago?	Within Chicago proper, expect 45 minutes to 2 hours depending on neighborhood and traffic. Loop deliveries during lunch rush take longer by nature.
4	3	69d4233b1e8d53068ff314e3	Can you handle large catering orders for corporate offices downtown?	Absolutely. We specialize in bulk food delivery to office buildings in the Loop and throughout downtown Chicago.
5	3	69d4233b1e8d53068ff314e4	Do you work with furniture stores and movers?	Yes. Many furniture retailers and moving companies partner with us for customer delivery and large-item moves across Chicago.
6	3	69d4233b1e8d53068ff314e5	How much can I save switching from DoorDash or Uber Eats?	Most Chicago restaurants save 25-35% annually by switching from apps. We offer competitive monthly rates with zero surge pricing.
1	4	69d4233b1e8d53068ff314ee	Can you deliver in Miami's heat without damaging food or flowers?	Yes. Our vehicles have temperature control, and our drivers understand heat management. Food arrives hot or cold as intended.
2	4	69d4233b1e8d53068ff314ef	How quickly can you deliver across Miami?	Most Miami deliveries complete in 45 minutes to 90 minutes depending on distance and traffic. Peak rush hours may extend windows slightly.
3	4	69d4233b1e8d53068ff314f0	Do you service Wynwood, Brickell, and Coral Gables?	All of it. We also cover Midtown, Design District, and most of Miami-Dade. Ask about service in specific neighborhoods.
4	4	69d4233b1e8d53068ff314f1	How do you handle seasonal tourism surges?	Our capacity scales for peak season. Winter months don't trigger price hikes—we maintain flat rates regardless of demand.
5	4	69d4233b1e8d53068ff314f2	Do you have drivers who speak Spanish?	Most of our Miami driver base is bilingual (English/Spanish). Important for our community and for customer service.
6	4	69d4233b1e8d53068ff314f3	What's the cost advantage over Uber Eats or DoorDash in Miami?	Miami restaurants typically save 25-30% switching to our service. We eliminate high platform commissions and surge pricing.
1	5	69d4233b1e8d53068ff314fc	Do you deliver 24/7 in Las Vegas?	Yes. We offer around-the-clock delivery for hotels, restaurants, and retail. Late-night or early-morning orders are our specialty.
2	5	69d4233b1e8d53068ff314fd	Can you deliver to hotel rooms and convention centers?	Absolutely. Many of our Las Vegas customers are hotels and convention operators. Our drivers understand hospitality logistics.
3	5	69d4233b1e8d53068ff314fe	What areas of Las Vegas do you service?	The Strip, downtown, Summerlin, Henderson, and most of greater Las Vegas. Contact us to confirm exact service areas.
4	5	69d4233b1e8d53068ff314ff	How do you handle convention season surges?	We scale capacity for CES, boxing, and other events. Your pricing stays the same—no surge charges when demand peaks.
5	5	69d4233b1e8d53068ff31500	Can you deliver restaurant food during peak hours?	Yes. High-volume restaurant delivery is our core service. We handle lunch rushes, dinner service, and late-night orders.
6	5	69d4233b1e8d53068ff31501	What's faster and cheaper—using you or UberEats?	We're typically faster (because our drivers specialize in your area) and much cheaper. Most restaurants save 25-30% with us.
1	6	69d4233b1e8d53068ff3150a	Do you deliver throughout Tampa including Ybor City?	Yes. We service Ybor, downtown, Hyde Park, South Tampa, and most of greater Tampa Bay area.
2	6	69d4233b1e8d53068ff3150b	How quickly do you deliver in Tampa?	Most Tampa deliveries complete in 45 minutes to 90 minutes depending on distance. Heavy traffic periods may extend windows.
3	6	69d4233b1e8d53068ff3150c	Can you handle restaurant delivery during lunch and dinner rushes?	Absolutely. High-volume restaurant delivery is core to our service. We specialize in peak-hour reliability.
4	6	69d4233b1e8d53068ff3150d	How do you handle Tampa's summer heat and humidity?	Our vehicles have climate control, and drivers understand food and flower preservation in Florida heat.
5	6	69d4233b1e8d53068ff3150e	Do you work with furniture stores and home delivery?	Yes. We handle furniture delivery and other large items across Tampa for retailers and moving companies.
6	6	69d4233b1e8d53068ff3150f	How much can restaurants save switching from DoorDash?	Most Tampa restaurants save 20-25% monthly by switching to our flat-rate service with no surge pricing.
1	7	69d4233b1e8d53068ff31518	Do you deliver across all of Houston and surrounding areas?	Yes. We cover Montrose, Midtown, Energy Corridor, Med Center, Heights, and most of greater Houston. Outlying areas require discussion.
2	7	69d4233b1e8d53068ff31519	How long does delivery take in Houston?	Within Houston, expect 60-90 minutes depending on distance and traffic. Further routes scale accordingly.
3	7	69d4233b1e8d53068ff3151a	Can you handle large catering orders for corporate offices?	Absolutely. We specialize in bulk delivery to Energy Corridor offices, medical facilities, and convention venues.
4	7	69d4233b1e8d53068ff3151b	How do you manage Houston summer heat?	Our vehicles have climate control and drivers are trained in heat management. Food and flowers arrive in perfect condition.
5	7	69d4233b1e8d53068ff3151c	Do you work with restaurants or only corporate clients?	Both. We serve everything from small neighborhood restaurants to large catering operations and corporate clients.
6	7	69d4233b1e8d53068ff3151d	What's cheaper—UniHop or third-party delivery apps?	Most Houston restaurants save 25-30% by switching to us. We eliminate high app commissions and surge pricing.
1	8	69d4233b1e8d53068ff31526	Do you deliver across all of Atlanta?	Yes. We cover Midtown, Virginia Highland, East Atlanta, Downtown, Buckhead, and most of greater Atlanta. Ask about specific areas.
2	8	69d4233b1e8d53068ff31527	How quickly can you deliver in Atlanta?	Most Atlanta deliveries complete in 45-90 minutes depending on distance and traffic conditions.
3	8	69d4233b1e8d53068ff31528	Can you handle restaurant delivery during weeknight and weekend peaks?	Yes. We specialize in high-volume restaurant delivery. Weekend dinner service and peak hours are our specialty.
4	8	69d4233b1e8d53068ff31529	Do you deliver to hotels and convention centers Downtown?	Absolutely. Many of our Atlanta customers are hotels, convention operators, and corporate catering services.
5	8	69d4233b1e8d53068ff3152a	How much cheaper is UniHop than DoorDash for restaurants?	Most Atlanta restaurants save 20-25% monthly by switching to our service with flat rates and no surge pricing.
6	8	69d4233b1e8d53068ff3152b	Can you handle furniture delivery and large items?	Yes. We provide furniture delivery, appliance moves, and large-item logistics across Atlanta.
1	9	69d4233b1e8d53068ff31534	Do you deliver throughout Manhattan and Brooklyn?	Yes. We cover all of Manhattan, Brooklyn, Queens, and parts of the Bronx. Some outer areas may require discussion.
2	9	69d4233b1e8d53068ff31535	How quickly do you deliver in New York?	Within most neighborhoods, 30-60 minutes. Manhattan office delivery often faster. Brooklyn deliveries depend on distance.
3	9	69d4233b1e8d53068ff31536	Can you navigate Manhattan's restricted delivery zones and hours?	Absolutely. Our drivers know restrictions by zone and time of day. We work within rules and maximize efficiency.
4	9	69d4233b1e8d53068ff31537	Do you handle large catering orders for offices?	Yes. We specialize in bulk food delivery to office buildings, corporate events, and catering operations.
5	9	69d4233b1e8d53068ff31538	How much can New York restaurants save switching from DoorDash?	Most New York restaurants save 30-35% monthly. We eliminate app commissions and surge pricing.
6	9	69d4233b1e8d53068ff31539	Can you move furniture through New York apartments?	Yes. We have experience with New York building logistics, elevator coordination, and apartment deliveries.
1	10	69d4233c1e8d53068ff31542	Do you deliver across all of Denver including LoDo and Cherry Creek?	Yes. We cover LoDo, Cherry Creek, Capitol Hill, South Denver, and most of greater Denver.
2	10	69d4233c1e8d53068ff31543	How quickly can you deliver in Denver?	Most Denver deliveries complete in 45-75 minutes depending on distance and neighborhood.
3	10	69d4233c1e8d53068ff31544	Can you handle Denver's snow and mountain weather?	Yes. Our drivers and vehicles are equipped for Colorado weather. Winter doesn't disrupt our service.
4	10	69d4233c1e8d53068ff31545	Do you work with tech startups and growing companies?	Absolutely. Many Denver tech companies use us for employee lunch delivery, supply runs, and office logistics.
5	10	69d4233c1e8d53068ff31546	How much can Denver restaurants save switching from DoorDash?	Most restaurants save 20-25% monthly. Our flat-rate service eliminates app commissions and surge pricing.
6	10	69d4233c1e8d53068ff31547	Can you handle furniture delivery and large items?	Yes. We provide furniture delivery for retailers and customers across Denver neighborhoods.
1	11	69d4233c1e8d53068ff31550	Do you deliver across Philadelphia neighborhoods?	Yes. We cover Center City, Fishtown, Old City, University City, Rittenhouse Square, and most of Philadelphia.
2	11	69d4233c1e8d53068ff31551	How do you navigate Philadelphia's old street layout?	Our drivers know the one-way streets, parking realities, and traffic patterns. Experience beats GPS alone.
3	11	69d4233c1e8d53068ff31552	How quickly can you deliver?	Most Philadelphia deliveries complete in 45-75 minutes depending on distance and neighborhood.
4	11	69d4233c1e8d53068ff31553	Can you handle restaurant delivery during peak hours?	Yes. High-volume restaurant delivery is our core service, especially during lunch and dinner peaks.
5	11	69d4233c1e8d53068ff31554	How much cheaper is UniHop than DoorDash?	Most Philadelphia restaurants save 25-30% monthly by switching to our flat-rate service.
6	11	69d4233c1e8d53068ff31555	Do you work with university catering and offices?	Absolutely. We serve academic institutions, corporate offices, and event catering across Philadelphia.
1	12	69d4233c1e8d53068ff3155e	How much does delivery cost in Columbus?	Standard deliveries start at $14.99 with no hidden fees or commissions. Longer distances and large-vehicle deliveries are priced higher. We'll provide a custom quote based on your typical order profile.
2	12	69d4233c1e8d53068ff3155f	What areas of Columbus do you cover?	We cover all of Columbus and the surrounding metro area, including Dublin, Westerville, Gahanna, Grove City, and beyond. There's no delivery radius — we go wherever your customers are.
3	12	69d4233c1e8d53068ff31560	How fast can you pick up an order?	Pickups can happen as quickly as 5 minutes after you request one. You can also schedule deliveries in advance for a specific date and time.
4	12	69d4233c1e8d53068ff31561	Do prices go up during Ohio State game days?	No. UniHop doesn't use surge pricing. Your rate stays the same whether it's a quiet Tuesday or the biggest game weekend of the year.
5	12	69d4233c1e8d53068ff31562	Can you handle catering deliveries for corporate events?	Absolutely. We regularly handle catering for corporate offices in the Arena District and Downtown. Our drivers can set up food stations, manage multiple drop-off points, and handle large orders with care.
6	12	69d4233c1e8d53068ff31563	Do you deliver on weekends and holidays?	Yes. UniHop operates 24 hours a day, 7 days a week, 365 days a year — including holidays.
1	13	69d4233c1e8d53068ff3156c	Do you deliver across all of Dallas?	Yes. We cover Downtown, Uptown, Bishop Arts, Deep Ellum, and most of greater Dallas.
2	13	69d4233c1e8d53068ff3156d	How quickly can you deliver in Dallas?	Most Dallas deliveries complete in 45-90 minutes depending on distance and traffic patterns.
3	13	69d4233c1e8d53068ff3156e	Can you handle large catering orders for corporations?	Absolutely. Corporate catering and bulk delivery to office buildings is a core service.
4	13	69d4233c1e8d53068ff3156f	Do you work with restaurants and bars?	Yes. We specialize in restaurant delivery and can handle peak lunch, dinner, and late-night hours.
5	13	69d4233c1e8d53068ff31570	How much cheaper is UniHop than DoorDash or Uber Eats?	Most Dallas restaurants save 25-30% monthly by switching to our flat-rate service with no surge pricing.
6	13	69d4233c1e8d53068ff31571	Can you move furniture and large items?	Yes. We handle furniture delivery, appliance moves, and large-item logistics across Dallas.
1	14	69d4233c1e8d53068ff3157a	Do you deliver across all of Los Angeles?	We cover Santa Monica, Downtown LA, West Hollywood, the San Fernando Valley, and most of greater LA. Some outlying areas require discussion.
2	14	69d4233c1e8d53068ff3157b	How quickly can you deliver across LA's sprawl?	Within neighborhood zones, 45-75 minutes. Cross-LA deliveries (Santa Monica to Valley, etc.) take 90-120 minutes depending on distance.
3	14	69d4233c1e8d53068ff3157c	How do you handle LA traffic?	Our drivers know LA traffic patterns, side streets, and timing. Real experience beats GPS predictions.
4	14	69d4233c1e8d53068ff3157d	Can you handle restaurant delivery during peak hours?	Yes. We specialize in high-volume restaurant delivery during lunch and dinner peaks.
5	14	69d4233c1e8d53068ff3157e	How much cheaper is UniHop than DoorDash or UberEats?	Most LA restaurants save 25-30% monthly by switching to our service with flat rates and no surge pricing.
6	14	69d4233c1e8d53068ff3157f	Do you handle entertainment industry catering and events?	Absolutely. We serve production companies, event planners, and entertainment venues across LA.
1	15	69d4233c1e8d53068ff31588	Do you deliver across all of Austin?	Yes. We cover Downtown, East Austin, South Austin, West Austin, the tech corridor, and growing suburbs.
2	15	69d4233c1e8d53068ff31589	How quickly can you deliver in Austin?	Most Austin deliveries complete in 30-75 minutes depending on neighborhood and distance.
3	15	69d4233c1e8d53068ff3158a	Can you handle food truck delivery and non-traditional restaurants?	Absolutely. Austin's food culture is our culture. We work with trucks, small restaurants, and experimental food.
4	15	69d4233c1e8d53068ff3158b	Do you deliver to tech startup offices?	Yes. Lunch delivery and office supply runs to downtown and tech corridor offices are regular work for us.
5	15	69d4233c1e8d53068ff3158c	How much cheaper is UniHop than DoorDash?	Most Austin restaurants save 20-25% monthly. Our flat rates eliminate app commissions eating your margins.
6	15	69d4233c1e8d53068ff3158d	Can you handle late-night and early-morning deliveries?	Yes. Austin never sleeps, and neither do we. We support food trucks and restaurants at any hour.
1	16	69d4233c1e8d53068ff31596	Do you deliver across all of San Antonio?	Yes. We cover the River Walk, Southtown, Alamo Heights, Downtown, and most of San Antonio.
2	16	69d4233c1e8d53068ff31597	How quickly can you deliver in San Antonio?	Most San Antonio deliveries complete in 45-75 minutes depending on distance and neighborhood.
3	16	69d4233c1e8d53068ff31598	Can you handle River Walk restaurant delivery during peak tourist season?	Absolutely. Peak season doesn't trigger price hikes. Our costs stay flat year-round.
4	16	69d4233c1e8d53068ff31599	Do you work with arts and cultural venues in Southtown?	Yes. We serve cafés, galleries, and cultural businesses throughout Southtown and the arts district.
5	16	69d4233c1e8d53068ff3159a	How much cheaper is UniHop than DoorDash or Uber Eats?	Most San Antonio restaurants save 20-25% monthly by switching to our flat-rate service.
6	16	69d4233c1e8d53068ff3159b	Can you deliver to multiple locations or handle bulk orders?	Yes. We specialize in multi-stop delivery and bulk catering orders for events and venues.
1	17	69d4233c1e8d53068ff315a4	Do you deliver across Boston and Cambridge?	Yes. We cover Back Bay, Beacon Hill, Seaport, Cambridge, and most of greater Boston.
2	17	69d4233c1e8d53068ff315a5	How do you handle Boston's historic streets and narrow neighborhoods?	Experience. Our drivers know parking challenges, one-way streets, and logistics of each neighborhood.
3	17	69d4233c1e8d53068ff315a6	How quickly can you deliver in Boston?	Most Boston deliveries complete in 45-90 minutes depending on distance and traffic conditions.
4	17	69d4233c1e8d53068ff315a7	Can you handle restaurant delivery during peak lunch and dinner rushes?	Yes. High-volume restaurant delivery during peak hours is core to our service.
5	17	69d4233c1e8d53068ff315a8	How much cheaper is UniHop than DoorDash or Uber Eats?	Most Boston restaurants save 25-30% monthly by switching to our flat-rate service.
6	17	69d4233c1e8d53068ff315a9	Do you work with universities and corporate catering?	Absolutely. Cambridge universities and corporate offices rely on us for catering and delivery logistics.
1	18	69d4233c1e8d53068ff315b2	Do you deliver across all of Mobile?	Yes. We cover downtown, the Beltline, neighborhoods throughout Mobile, and surrounding areas.
2	18	69d4233c1e8d53068ff315b3	How quickly can you deliver in Mobile?	Most Mobile deliveries complete in 30-60 minutes depending on distance and area.
3	18	69d4233c1e8d53068ff315b4	Can you handle restaurant delivery?	Absolutely. We specialize in restaurant delivery and understand food quality and timing requirements.
4	18	69d4233c1e8d53068ff315b5	Do you offer recurring daily delivery service?	Yes. Many Mobile restaurants, retailers, and service businesses use us for predictable daily routes.
5	18	69d4233c1e8d53068ff315b6	What's the advantage of UniHop versus national app platforms?	We're local and invested in your success. Our rates are fair, no surge pricing, and drivers care about quality.
6	18	69d4233c1e8d53068ff315b7	Can you handle furniture and large-item delivery?	Yes. We provide furniture delivery and large-item logistics across Mobile neighborhoods.
1	19	69d4233c1e8d53068ff315c0	Do you deliver throughout New Orleans and all neighborhoods?	Yes. We cover the French Quarter, Warehouse District, Marigny, Central Business District, and most of New Orleans.
2	19	69d4233c1e8d53068ff315c1	How do you navigate the French Quarter's tight streets?	Experience and local knowledge. We know parking, foot traffic, and optimal delivery windows for each Quarter location.
3	19	69d4233c1e8d53068ff315c2	How quickly can you deliver in New Orleans?	Most deliveries complete in 45-75 minutes depending on neighborhood and distance.
4	19	69d4233c1e8d53068ff315c3	Do you deliver during Mardi Gras and festival season?	Absolutely. Festival season doesn't disrupt service or trigger price spikes. We're prepared for seasonal demand.
5	19	69d4233c1e8d53068ff315c4	Can you handle restaurant delivery for local food culture?	Yes. We understand New Orleans food traditions and specialize in restaurant delivery that honors local authenticity.
6	19	69d4233c1e8d53068ff315c5	How much cheaper is UniHop versus national app platforms?	Most New Orleans restaurants save 20-25% by switching to our service with fair, predictable rates.
1	20	69d4233c1e8d53068ff315ce	Do you deliver across all of San Diego?	Yes. We cover downtown, Mission Beach, Pacific Beach, Gaslamp Quarter, North County, and most of San Diego.
2	20	69d4233c1e8d53068ff315cf	How quickly can you deliver across San Diego?	Most deliveries complete in 45-90 minutes depending on distance and location.
3	20	69d4233c1e8d53068ff315d0	How do you handle summer tourism surges?	Peak season doesn't trigger price spikes. Our costs stay flat whether it's slow season or busy summer.
4	20	69d4233c1e8d53068ff315d1	Can you handle restaurant delivery along the coast?	Absolutely. Beach restaurants and coastal businesses rely on us for consistent delivery service.
5	20	69d4233c1e8d53068ff315d2	How much cheaper is UniHop than DoorDash or UberEats?	Most San Diego restaurants save 25-30% monthly by switching to our flat-rate service.
6	20	69d4233c1e8d53068ff315d3	Can you move furniture and handle large items?	Yes. We provide furniture delivery and large-item logistics across San Diego neighborhoods.
\.


--
-- Data for Name: city_pages_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.city_pages_rels (id, "order", parent_id, path, industry_pages_id) FROM stdin;
1	1	2	relatedIndustries	1
2	2	2	relatedIndustries	4
3	3	2	relatedIndustries	6
4	1	3	relatedIndustries	1
5	2	3	relatedIndustries	2
6	3	3	relatedIndustries	4
7	1	4	relatedIndustries	1
8	2	4	relatedIndustries	4
9	3	4	relatedIndustries	2
10	1	5	relatedIndustries	1
11	2	5	relatedIndustries	2
12	3	5	relatedIndustries	4
13	1	6	relatedIndustries	1
14	2	6	relatedIndustries	4
15	3	6	relatedIndustries	2
16	1	7	relatedIndustries	1
17	2	7	relatedIndustries	2
18	3	7	relatedIndustries	4
19	1	8	relatedIndustries	1
20	2	8	relatedIndustries	2
21	3	8	relatedIndustries	4
22	1	9	relatedIndustries	1
23	2	9	relatedIndustries	2
24	3	9	relatedIndustries	4
25	1	10	relatedIndustries	1
26	2	10	relatedIndustries	4
27	3	10	relatedIndustries	2
28	1	11	relatedIndustries	1
29	2	11	relatedIndustries	2
30	3	11	relatedIndustries	4
31	1	12	relatedIndustries	1
32	2	12	relatedIndustries	2
33	3	12	relatedIndustries	4
34	1	13	relatedIndustries	1
35	2	13	relatedIndustries	2
36	3	13	relatedIndustries	4
37	1	14	relatedIndustries	1
38	2	14	relatedIndustries	2
39	3	14	relatedIndustries	4
40	1	15	relatedIndustries	1
41	2	15	relatedIndustries	2
42	3	15	relatedIndustries	4
43	1	16	relatedIndustries	1
44	2	16	relatedIndustries	2
45	3	16	relatedIndustries	4
46	1	17	relatedIndustries	1
47	2	17	relatedIndustries	2
48	3	17	relatedIndustries	4
49	1	18	relatedIndustries	1
50	2	18	relatedIndustries	4
51	3	18	relatedIndustries	2
52	1	19	relatedIndustries	1
53	2	19	relatedIndustries	2
54	3	19	relatedIndustries	4
55	1	20	relatedIndustries	1
56	2	20	relatedIndustries	4
57	3	20	relatedIndustries	2
\.


--
-- Data for Name: city_pages_why_uni_hop_points; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.city_pages_why_uni_hop_points (_order, _parent_id, id, title, description) FROM stdin;
1	2	69d4233b1e8d53068ff314ce	Drivers Who Know Every Neighborhood	SF's neighborhoods aren't just names—they're different worlds. Our drivers know the parking, foot traffic, and fastest routes in each.
2	2	69d4233b1e8d53068ff314cf	No Commission-Based Platform Fees	Restaurant owners lose 20-30% to third-party apps. We charge flat rates, protecting your margins on every order.
3	2	69d4233b1e8d53068ff314d0	Vehicle Options for Any Load	From compact cars for takeout to larger vehicles for office furniture, we match transport to need.
4	2	69d4233b1e8d53068ff314d1	Real Dispatch Intelligence	Our team understands SF traffic patterns, weather impacts, and neighborhood logistics. We adjust in real-time, not with delayed algorithms.
1	3	69d4233b1e8d53068ff314dc	Neighborhood Specialists, Not Algorithm Strangers	Our drivers know the Loop's one-way streets, Pilsen's shortcuts, and Lincoln Park's parking. Consistency beats randomness.
2	3	69d4233b1e8d53068ff314dd	No Surge Pricing in Peak Hours	Lunch rush doesn't trigger price hikes. Your cost stays the same whether it's 11:45 AM or 1:15 PM.
3	3	69d4233b1e8d53068ff314de	Winter-Ready Delivery	Chicago's weather stops unreliable drivers. UniHop's team keeps delivering safely and on schedule all year round.
4	3	69d4233b1e8d53068ff314df	Flexible Contracts, Real Economics	Scale with us as you grow. Monthly minimums, flat rates, no per-delivery surcharges eating margins.
1	4	69d4233b1e8d53068ff314ea	Heat-Proof Delivery	Our drivers and vehicles are equipped for Miami humidity. Food stays hot or cold. No sweat-damaged flowers or melted groceries.
2	4	69d4233b1e8d53068ff314eb	Bilingual Driver Base	Miami's Hispanic business community deserves drivers who speak and understand the culture. Most UniHop Miami drivers are bilingual.
3	4	69d4233b1e8d53068ff314ec	Predictable Pricing Year-Round	No surge pricing when tourism peaks. Your costs stay flat whether it's February's high season or September's slow season.
4	4	69d4233b1e8d53068ff314ed	Neighborhood Navigation Experts	Brickell to Wynwood to Coral Gables—we know each area's personality, traffic patterns, and customer expectations.
1	5	69d4233b1e8d53068ff314f8	24/7 Delivery, 24/7 Support	Your business doesn't close. Neither do we. We deliver overnight, around conventions, and during peak tourism.
2	5	69d4233b1e8d53068ff314f9	Strip-Savvy Drivers	Our drivers know hotel loading docks, convention centers, restricted zones, and where to park in the chaos.
3	5	69d4233b1e8d53068ff314fa	Predictable Pricing During Convention Season	When tourism surges, your costs don't. Flat-rate contracts keep you profitable even during CES, boxing, or major events.
4	5	69d4233b1e8d53068ff314fb	Vehicle Options for Hospitality Demands	Room service orders, bulk convention supplies, furniture moves—we have the vehicle and experience for it.
1	6	69d4233b1e8d53068ff31506	Ybor City to Downtown Specialists	We know every Tampa neighborhood—its parking quirks, traffic patterns, and customer expectations.
2	6	69d4233b1e8d53068ff31507	Florida Heat Management	Temperature-controlled vehicles and drivers trained in heat logistics keep your deliveries fresh and reliable.
3	6	69d4233b1e8d53068ff31508	Flat Rates, No Seasonal Surprises	Whether it's quiet June or busy tourist season, your per-delivery cost stays the same.
4	6	69d4233b1e8d53068ff31509	Predictable Logistics for Growing Businesses	As you expand, our service scales. Monthly contracts beat per-delivery variable costs.
1	7	69d4233b1e8d53068ff31514	Built for Houston's Sprawl	Montrose to Energy Corridor to Med Center—our drivers navigate Houston's size and distances efficiently.
2	7	69d4233b1e8d53068ff31515	No Surge Pricing in Heat or Traffic	Flat rates mean summer heat and rush-hour congestion don't trigger price hikes that kill your margins.
3	7	69d4233b1e8d53068ff31516	Dedicated Routes Save Time	Instead of algorithms, real drivers learn your patterns and optimize routes. You get faster delivery and consistency.
4	7	69d4233b1e8d53068ff31517	Medical, Corporate, and Retail Expertise	We serve Houston's Med Center hospitals, Energy Corridor offices, and neighborhood retailers with equal professionalism.
1	8	69d4233b1e8d53068ff31522	Neighborhood Experts Across the City	Midtown to Virginia Highland to East Atlanta—we know each area's character and delivery demands.
2	8	69d4233b1e8d53068ff31523	Corporate and Hospitality Specialists	We serve Midtown offices, Downtown hotels, and Convention Center operators with equal expertise and reliability.
3	8	69d4233b1e8d53068ff31524	Predictable Pricing for Scaling Businesses	As your business grows, our flat-rate service keeps costs manageable. No surge pricing squeezes your expansion.
4	8	69d4233b1e8d53068ff31525	Atlanta-Native Driver Base	Our drivers live here. They get Atlanta culture, traffic, neighborhoods, and what customers expect.
1	9	69d4233b1e8d53068ff31530	Manhattan and Brooklyn Street Expertise	One-way streets, bike lanes, pedestrian zones, restricted delivery hours—we know it all and route accordingly.
2	9	69d4233b1e8d53068ff31531	30-35% Savings vs. Third-Party Apps	Restaurants lose huge margins to DoorDash. We cut costs dramatically while maintaining delivery speed.
3	9	69d4233b1e8d53068ff31532	Midtown Office and Catering Specialists	Bulk office delivery, building restrictions, loading dock logistics—we handle Manhattan's corporate demands.
4	9	69d4233b1e8d53068ff31533	The Pace New York Demands	Your customers expect fast delivery. We deliver consistently without sacrificing reliability for speed.
1	10	69d4233c1e8d53068ff3153e	LoDo to Cherry Creek Specialists	We know Denver's distinctive neighborhoods and what drives customer expectations in each area.
2	10	69d4233c1e8d53068ff3153f	Tech-Forward, People-Focused Service	We understand Denver's startup culture—flexibility, reliability, and transparent economics matter.
3	10	69d4233c1e8d53068ff31540	Mountain Weather Ready	Snow, elevation, and weather don't stop us. Our drivers and vehicles are prepared year-round.
4	10	69d4233c1e8d53068ff31541	Sustainable Pricing for Growing Businesses	Flat rates let you scale confidently. Your delivery costs stay predictable as your business grows.
1	11	69d4233c1e8d53068ff3154c	Neighborhood Specialists	Center City to Fishtown to Old City—we know what drives customer expectations in each Philadelphia community.
2	11	69d4233c1e8d53068ff3154d	Historic Street Navigation	One-way streets, narrow lanes, and parking challenges are daily reality. Our drivers handle them efficiently.
3	11	69d4233c1e8d53068ff3154e	Save 25-30% vs. Third-Party Apps	Philadelphia's competitive market demands efficiency. We eliminate app commissions that drain margins.
4	11	69d4233c1e8d53068ff3154f	University City and Corporate Markets	We serve academic institutions, corporate catering, and office supply needs with equal expertise.
1	12	69d4233c1e8d53068ff3155a	Consistent drivers, not gig roulette	Your deliveries are handled by dedicated professionals who learn your business, your packaging, and your standards — not a revolving door of app workers.
2	12	69d4233c1e8d53068ff3155b	Flat pricing that doesn't spike on game days	No surge pricing during Ohio State games, festivals, or holiday rushes. The price you're quoted is the price you pay.
3	12	69d4233c1e8d53068ff3155c	Real people watching every delivery	Our dispatch team monitors deliveries in real time. If something goes wrong, we're already working on it before you even know.
4	12	69d4233c1e8d53068ff3155d	Every vehicle size you need	From a bicycle courier for a small package to a box truck for a furniture delivery, we match the right vehicle to every order.
1	13	69d4233c1e8d53068ff31568	Downtown to Uptown Specialists	We know Dallas neighborhoods and what drives customer expectations in each business district.
2	13	69d4233c1e8d53068ff31569	Scale as You Grow	Our flexible contracts grow with your business. Volume discounts and sustainable pricing support expansion.
3	13	69d4233c1e8d53068ff3156a	Corporate and Catering Expertise	Downtown office delivery, bulk catering, and event logistics are core to our service.
4	13	69d4233c1e8d53068ff3156b	Eliminate Platform Fee Burden	Flat rates free up 25-30% margins. Reinvest in quality instead of paying platform commissions.
1	14	69d4233c1e8d53068ff31576	Built for LA's Scale and Sprawl	Santa Monica to Downtown to the Valleys—our routes handle LA's distances and traffic efficiently.
2	14	69d4233c1e8d53068ff31577	No Commission Drain on Tight Margins	Save 25-30% by eliminating app commissions. Competitive LA market demands healthy margins.
3	14	69d4233c1e8d53068ff31578	Neighborhood Specialists	Santa Monica's beach culture, Downtown's growth, Valley diversity—we understand each area's character.
4	14	69d4233c1e8d53068ff31579	Entertainment Industry and Catering Expertise	We handle event catering, production company deliveries, and entertainment industry logistics.
1	15	69d4233c1e8d53068ff31584	Downtown, East Austin, and Tech Corridor Specialists	We know Austin's neighborhoods and what drives customer expectations in each culture and scene.
2	15	69d4233c1e8d53068ff31585	Support Austin's Entrepreneurial Energy	Startups, food trucks, and small restaurants get the same attention and expertise as larger operations.
3	15	69d4233c1e8d53068ff31586	Keep Costs Predictable as Austin Grows	Flat-rate pricing supports your growth. Your delivery costs stay manageable during rapid expansion.
4	15	69d4233c1e8d53068ff31587	Food Culture Champions	We understand Austin food—from trucks to high-end restaurants to late-night tacos.
1	16	69d4233c1e8d53068ff31592	River Walk, Southtown, and Alamo Heights Specialists	We know San Antonio neighborhoods, their character, and what drives customer expectations locally.
2	16	69d4233c1e8d53068ff31593	Cultural Respect and Local Commitment	San Antonio's culture matters. We're committed to serving local businesses with integrity.
3	16	69d4233c1e8d53068ff31594	Predictable Pricing for Local Growth	Flat rates support neighborhood businesses. Your costs stay manageable as you grow.
4	16	69d4233c1e8d53068ff31595	Food Culture Understanding	San Antonio's food traditions run deep. We understand what makes local restaurants special.
1	17	69d4233c1e8d53068ff315a0	Back Bay, Beacon Hill, Seaport, Cambridge Specialists	We know Boston's distinctive neighborhoods and their unique customer expectations.
2	17	69d4233c1e8d53068ff315a1	Historic Street Navigation	Narrow lanes, one-way streets, and parking challenges are daily reality. Our drivers handle them expertly.
3	17	69d4233c1e8d53068ff315a2	Eliminate Commission Drain	Save 25-30% by switching from apps. Competitive Boston market demands healthy margins.
4	17	69d4233c1e8d53068ff315a3	University and Corporate Expertise	Cambridge tech companies, corporate catering, academic institutions—we serve them all professionally.
1	18	69d4233c1e8d53068ff315ae	Locally Invested and Committed	We're part of Mobile's business community, not a faceless algorithm. Your success matters to us.
2	18	69d4233c1e8d53068ff315af	Fair Pricing, No Surprises	Transparent rates, no surge pricing, no hidden fees. We believe in honest, sustainable business.
3	18	69d4233c1e8d53068ff315b0	Neighborhood Knowledge	Our drivers know Mobile. We understand each area's character and customer expectations.
4	18	69d4233c1e8d53068ff315b1	Support Local Growth	As Mobile grows, we grow with you. Flexible contracts support your expansion.
1	19	69d4233c1e8d53068ff315bc	Cultural Respect and Local Investment	We celebrate New Orleans culture. Our service reflects respect for traditions and community values.
2	19	69d4233c1e8d53068ff315bd	French Quarter Navigation Experts	Historic streets, foot traffic, tourist dynamics—we handle French Quarter logistics expertly.
3	19	69d4233c1e8d53068ff315be	Festival Season Without Price Spikes	Mardi Gras and festival demand doesn't trigger surge pricing. Your costs stay predictable year-round.
4	19	69d4233c1e8d53068ff315bf	Food Culture Champions	New Orleans food traditions run deep. We understand what makes local restaurants special and authentic.
1	20	69d4233c1e8d53068ff315ca	Downtown to Beach Communities Specialists	We know San Diego's distinct neighborhoods from urban downtown to coastal communities to North County.
2	20	69d4233c1e8d53068ff315cb	Year-Round Service Consistency	Perfect weather doesn't mean perfect delivery—we maintain excellent service daily, summer tourism or not.
3	20	69d4233c1e8d53068ff315cc	Eliminate App Commission Drain	Save 25-30% by switching from apps. San Diego's competitive market demands healthy margins.
4	20	69d4233c1e8d53068ff315cd	Tourism and Local Service Expertise	We handle both tourist season service and neighborhood regular delivery with equal professionalism.
\.


--
-- Data for Name: comparison_pages; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.comparison_pages (id, competitor_name, slug, hero_headline, hero_subheadline, body_content, seo_meta_title, seo_meta_description, published, updated_at, created_at) FROM stdin;
1	GoPuff	unihop-vs-gopuff	UniHop vs GoPuff: Your Products, Your Customers	Stop competing for shelf space. Deliver what you sell, your way.	"<h2>GoPuff: A Retailer, Not a Delivery Partner</h2><p>GoPuff is a quick-commerce retailer that operates its own micro-fulfillment centers and delivers GoPuff's inventory to consumers. They're fundamentally different from UniHop: GoPuff is the seller and the delivery company. If you're a business looking to deliver your own products, GoPuff isn't an option—they only deliver what GoPuff stocks.</p><h2>Why This Matters for Your Business</h2><p>UniHop is designed for businesses that want to offer delivery of their own products without building a logistics operation. Whether you're a restaurant, retailer, caterer, or any B2B service, UniHop puts dedicated drivers in your pocket. You keep your customers, your brand, and your margins. GoPuff's model doesn't serve this use case at all.</p><h2>The Real Difference: You vs. Them</h2><p>With UniHop, you control the entire delivery experience—customers see your branding, your delivery updates, and your values. UniHop handles the logistics infrastructure (dispatch, routing, vehicle management) while you own the customer relationship. GoPuff, by contrast, owns both the product and the delivery—you'd be competing for shelf space in their app, not operating your own delivery network.</p><h2>When to Choose UniHop</h2><p>If you sell physical products or services and want a white-label, dedicated delivery network, UniHop is built for you. Nationwide coverage, human dispatch monitoring, and dedicated drivers eliminate the unpredictability of gig models. You'll never compete with thousands of other sellers on a marketplace—it's just you, your customers, and your dedicated team.</p>"	UniHop vs GoPuff: Deliver YOUR Products	GoPuff delivers GoPuff's products. UniHop delivers yours. See why white-label, dedicated delivery beats marketplace retail.	t	2026-04-06 21:18:53.018+00	2026-04-06 21:18:53.017+00
2	Instacart	unihop-vs-instacart	UniHop vs Instacart: Delivery Without the Grocery Marketplace	For businesses that prepare orders, not groceries.	"<h2>Instacart: A Grocery Shopping Service, Not a Delivery Partner</h2><p>Instacart is a marketplace where customers order grocery items from partner retailers. Instacart's shoppers go into stores, select items, and deliver them to customers. It's brilliant for grocery delivery, but it doesn't solve B2B delivery needs for restaurants, caterers, prepared-food businesses, or retail storefronts.</p><h2>The Fundamental Difference</h2><p>Instacart is about shopping; UniHop is about delivery. If you run a restaurant, catering company, or prepared-food business, Instacart shoppers aren't picking items off shelves—you're already preparing orders. You need drivers who pick up from your location and deliver. That's UniHop. With Instacart, you'd pay 30-40% commissions and share your customer relationship with a massive marketplace.</p><h2>Why UniHop Wins for Prepared Products</h2><p>UniHop's dedicated drivers are trained for your service and assigned to your account. They pick up ready-made orders and deliver them with your branding intact. No marketplace competition, no surge pricing, no shoppers fumbling through stores. For caterers, restaurants, bakeries, and prepared-food sellers, UniHop's flat-fee model and white-label delivery are far more efficient than Instacart's commission-based, shopper-dependent approach.</p><h2>Instacart Has Its Strengths</h2><p>If you're a grocery retailer wanting to extend delivery reach, Instacart's massive customer base and established grocery logistics are valuable. But if you're selling prepared goods, custom orders, or B2B services, you lose control over pricing, customer experience, and margins. UniHop gives you all three back.</p><h2>When to Choose UniHop</h2><p>Choose UniHop if you prepare products (food, retail items, boxes) and want to deliver them under your own brand with dedicated drivers and predictable costs. Choose Instacart if you're a grocery retailer wanting access to Instacart's shopper and customer network.</p>"	UniHop vs Instacart for Delivery	Instacart shops for groceries. UniHop delivers your prepared orders. Compare the right tool for prepared food and B2B delivery.	t	2026-04-06 21:18:53.096+00	2026-04-06 21:18:53.096+00
3	DoorDash	unihop-vs-doordash	UniHop vs DoorDash: Delivery Without the Marketplace	Dedicated drivers, no commission, no competitor restaurants on the same platform.	"<h2>DoorDash: The Marketplace Option vs. UniHop's Dedicated Model</h2><p>DoorDash is a massive consumer delivery marketplace where thousands of restaurants compete for visibility and orders. DoorDash Drive is their white-label offering for restaurant chains, but it still relies on gig workers and charges per-delivery fees. You gain access to DoorDash's customer base but lose control over driver reliability, pricing transparency, and customer relationship depth.</p><h2>The Core Problem: Gig Model Inconsistency</h2><p>DoorDash drivers accept or decline orders in real-time based on incentives. You never know if a driver will show up, how long it'll take, or if it's the same person next time. With UniHop, you have dedicated drivers assigned to your account who are trained on your operations, know your customers, and show up consistently. This matters enormously for B2B services, catering, and high-touch customer experiences.</p><h2>Commissions vs. Flat Fees: The Math</h2><p>DoorDash typically takes 15-30% of order value plus delivery fees. If you're doing $10,000/month in delivery orders, that's $1,500-$3,000 in pure commission. UniHop charges a flat monthly fee regardless of delivery volume—so as you scale, your unit economics improve, not worsen. Plus, surge pricing means customers pay more during peak hours, which affects your repeat business.</p><h2>Marketplace Visibility Isn't Free</h2><p>Yes, DoorDash has millions of active users. But you're one of thousands of restaurants in the app. UniHop flips this: your customers order directly from you, see your menu/products, and build loyalty to your brand—not to DoorDash. That's invaluable over time.</p><h2>DoorDash's Real Strength</h2><p>DoorDash excels at consumer reach and third-party restaurant delivery. If you want access to their massive user base without building your own delivery fleet, DoorDash Drive is a legitimate choice. But if you value driver consistency, transparent pricing, and building your own customer relationship, UniHop's dedicated model wins.</p>"	UniHop vs DoorDash: Dedicated Delivery	DoorDash charges 15-30% commission. UniHop offers flat fees and dedicated drivers. See the delivery model that scales better.	t	2026-04-06 21:18:53.172+00	2026-04-06 21:18:53.172+00
4	TaskRabbit	unihop-vs-taskrabbit	UniHop vs TaskRabbit: When You Need a Delivery System, Not a Task Marketplace	TaskRabbit is for ad-hoc tasks. UniHop is for serious delivery operations.	"<h2>TaskRabbit: A Task Marketplace, Not a Delivery Partner</h2><p>TaskRabbit is a general-purpose marketplace where customers can hire independent Taskers for dozens of jobs—moving, assembly, handyman work, yard work, and occasionally delivery. While you can technically book a Tasker to deliver something, TaskRabbit isn't optimized for delivery, doesn't have dispatch infrastructure, and treats delivery as a side task, not a core service.</p><h2>Why TaskRabbit Falls Short for Delivery</h2><p>TaskRabbit Taskers are generalists hired for ad-hoc work. They use personal vehicles, aren't trained for your business specifics, and have no accountability to a delivery operation. There's no dispatch team monitoring quality, no routing optimization, and no consistency between deliveries. If you're running a restaurant or catering company, TaskRabbit is like hiring strangers for each delivery—it works in a pinch, not as a business model.</p><h2>UniHop Is Purpose-Built for Delivery</h2><p>UniHop's entire platform is designed around delivery logistics: dedicated drivers, human dispatch monitoring, route optimization, delivery infrastructure, and white-label branding. You're not renting random Taskers—you're building a delivery operation with trained professionals on your team. This matters for customer experience, consistency, and scaling to serious delivery volume.</p><h2>The Economics Don't Compare</h2><p>TaskRabbit's per-task model becomes prohibitive as you scale deliveries. If you do 50 deliveries per month, TaskRabbit's individual task pricing explodes. UniHop's flat fee means you can do 500 deliveries per month at the same cost. For any serious delivery operation, UniHop's model is far more efficient.</p><h2>TaskRabbit's Value Proposition</h2><p>TaskRabbit is excellent for one-off tasks and sporadic help. But if delivery is central to your business, it's not the right tool. UniHop is the professional alternative that treats delivery as a core operation, not an afterthought.</p>"	UniHop vs TaskRabbit for Delivery	TaskRabbit is for one-off tasks. UniHop is for serious delivery operations. See why dedicated drivers beat general task marketplace.	t	2026-04-06 21:18:53.245+00	2026-04-06 21:18:53.245+00
5	Postmates	unihop-vs-postmates	UniHop vs Postmates: Delivery Without the Gig Model Chaos	Postmates merged into Uber Eats. UniHop offers what Postmates never did: dedicated delivery.	"<h2>Postmates: A Legacy Option That No Longer Exists</h2><p>Postmates was a gig delivery marketplace that Uber acquired and merged into Uber Eats in 2021. If you're considering Postmates for delivery, you're actually choosing Uber Eats. Postmates never offered dedicated drivers or white-label options—it was a consumer marketplace where gig workers delivered from thousands of merchant partners.</p><h2>Why Postmates Was Never Ideal for Serious Businesses</h2><p>Even at its peak, Postmates charged commissions, relied on gig workers, and offered no driver consistency or white-label branding. Your customers ordered through the Postmates app, not your platform. You competed with thousands of other merchants. If you're looking at Postmates as a delivery option, you're looking at the past—Uber Eats is the only option now, and it has the same limitations.</p><h2>UniHop Is What Postmates Should Have Been</h2><p>UniHop solves every problem Postmates had: dedicated drivers (not gig workers), white-label branding, flat transparent pricing (no commissions), dispatch monitoring, and no marketplace competition. Your customers order from you, not from a platform. Your drivers are trained, accountable, and consistent. This is the delivery model Postmates never offered.</p><h2>If You Were Using Postmates, Consider UniHop</h2><p>If Postmates' merger into Uber Eats disrupted your business, UniHop is the alternative you've been looking for. You get dedicated delivery infrastructure, complete brand control, and economics that improve as you scale—not worsen with commissions.</p>"	Postmates Alternative: Choose UniHop	Postmates merged into Uber Eats. UniHop offers dedicated drivers and white-label delivery without marketplace commissions.	t	2026-04-06 21:18:53.322+00	2026-04-06 21:18:53.322+00
6	Favor	unihop-vs-favor	UniHop vs Favor: National Scale vs Texas-Only Delivery	Favor is local. UniHop is nationwide. For serious B2B operations, the choice is clear.	"<h2>Favor: A Local Consumer Service, Not a B2B Platform</h2><p>Favor is a Texas-based delivery service owned by H-E-B (a regional grocery chain). It's a consumer app for quick errands and H-E-B grocery delivery. While Favor operates in a few Texas markets, it's fundamentally a local, consumer-focused gig delivery service—not a B2B logistics platform. If you're running a business outside Texas or need anything beyond consumer errands, Favor isn't an option.</p><h2>Geographic Limitations</h2><p>Favor operates only in Texas. UniHop serves businesses nationwide. If you're expanding your business to new markets or operate outside Texas, Favor doesn't scale with you. UniHop's nationwide network means you can offer dedicated delivery to customers anywhere in the country.</p><h2>Business Model Mismatch</h2><p>Favor is built for consumers ordering groceries or small items from local retailers. UniHop is built for B2B businesses—restaurants, caterers, retailers, service providers—that need reliable, white-label delivery of their own products. Favor's gig model and consumer focus don't serve B2B needs.</p><h2>Dedicated Drivers vs. Gig Workers</h2><p>Favor uses gig workers like other consumer delivery platforms. UniHop assigns dedicated drivers to your account who are trained on your operations, consistent, and accountable. For serious businesses, the difference in reliability and customer experience is night and day.</p><h2>UniHop Is the Nationwide Alternative</h2><p>If you're outside Texas or need B2B delivery at scale, Favor isn't viable. UniHop is built for the business you're running—dedicated drivers, white-label branding, flat economics, and nationwide coverage.</p>"	UniHop vs Favor: Nationwide Delivery	Favor is Texas-only consumer delivery. UniHop is nationwide B2B. See why dedicated drivers at scale matter.	t	2026-04-06 21:18:53.401+00	2026-04-06 21:18:53.401+00
7	Grubhub	unihop-vs-grubhub	UniHop vs Grubhub: Your Restaurant, Your Customers, Your Margins	Stop paying 15-30% commission. Own your delivery and your customers.	"<h2>Grubhub: The Marketplace Tax on Your Delivery</h2><p>Grubhub is a restaurant marketplace where customers browse and order from thousands of restaurants. Grubhub takes 15-30% commission per order, handles dispatch via gig workers, and owns the customer relationship. It's great for reaching new customers, but it's not a sustainable long-term delivery strategy for restaurants looking to build their own brand and margins.</p><h2>The Commission Problem Gets Worse at Scale</h2><p>If you're doing $20,000 in monthly Grubhub orders, you're paying $3,000-$6,000 in pure commission. That's 3-6% of your bottom line, gone. UniHop's flat monthly fee means as your delivery volume grows, your unit economics improve—not worsen. At scale, the savings are enormous.</p><h2>Grubhub's Invisibility Problem</h2><p>You're one of thousands of restaurants in the Grubhub app. Customers compare you to others, switch between restaurants easily, and aren't building loyalty to YOUR brand—they're loyal to Grubhub. With UniHop, customers order directly from you, build relationships with your restaurant, and return because they know you, not because they're scrolling a marketplace app.</p><h2>Driver Consistency and Quality</h2><p>Grubhub's gig drivers are unpredictable. You never know who's delivering, how long it takes, or if your food arrives hot. UniHop assigns dedicated drivers who are trained on your restaurant specifics, know your customers, and care about delivery quality because they're accountable to you.</p><h2>When to Use Grubhub vs. UniHop</h2><p>Grubhub is valuable for reaching new customers and supplementing your delivery. But for your core, repeat customer base, UniHop's dedicated model wins. Many restaurants use both: Grubhub for discovery, UniHop for loyal customers and better margins.</p>"	UniHop vs Grubhub for Restaurants	Grubhub charges 15-30% commission. UniHop offers flat fees, dedicated drivers, and customer ownership. Compare delivery models.	t	2026-04-06 21:18:53.483+00	2026-04-06 21:18:53.483+00
8	Shipt	unihop-vs-shipt	UniHop vs Shipt: Delivery Service vs. Shopping Service	Shipt shops in stores. UniHop delivers what you've prepared.	"<h2>Shipt: A Consumer Shopping Service, Not a Delivery Partner</h2><p>Shipt is a Target-owned same-day shopping and delivery service for consumers. Shipt shoppers go into partner retail stores (primarily Target and grocery partners), select items, and deliver them to customers. Like Instacart, Shipt is about shopping logistics, not delivery of your prepared products. If you're a restaurant, catering company, or retailer with pre-made inventory, Shipt doesn't solve your delivery problem.</p><h2>The Fundamental Model Difference</h2><p>Shipt's shoppers do shopping work (finding items, checking inventory, selecting from shelves). UniHop's drivers do delivery work (picking up pre-prepared orders, delivering efficiently, managing your customer relationship). If your products are already prepared and packaged, you don't need a shopper—you need a driver. That's UniHop.</p><h2>Why This Matters for B2B</h2><p>If you're a restaurant, your meals are already made. If you're a bakery, your goods are ready. If you're a catering company, orders are prepared. You need drivers who pick them up and deliver efficiently. Shipt's shopping model adds unnecessary cost and complexity. UniHop's direct delivery model is far more efficient.</p><h2>Target Ownership and Consumer Focus</h2><p>Shipt is optimized for Target's consumer shopping ecosystem. It's not built for B2B businesses or white-label partnerships. UniHop is purpose-built for businesses that want to offer delivery of their own products under their own brand.</p><h2>The Economics</h2><p>Shipt charges 15-20% commission on orders and relies on gig shoppers. UniHop charges a flat monthly fee with dedicated drivers. For B2B volume, UniHop's model is far more scalable and cost-effective.</p>"	UniHop vs Shipt for Delivery	Shipt shops in stores. UniHop delivers prepared orders. See why the right delivery model matters for B2B.	t	2026-04-06 21:18:53.566+00	2026-04-06 21:18:53.566+00
9	Uber Eats	unihop-vs-uber-eats	UniHop vs Uber Eats: Dedicated Drivers vs. Gig Model Economics	Stop paying commissions. Get drivers who know your business.	"<h2>Uber Eats: Scale and Discovery vs. Margins and Control</h2><p>Uber Eats is Uber's massive restaurant delivery marketplace where customers browse and order from thousands of restaurants. Uber Eats has incredible scale—hundreds of millions of users globally. But that scale comes with a cost: 15-30% commission per order, gig drivers with no consistency, and customers who are loyal to Uber Eats, not your restaurant.</p><h2>The Commission Problem Scales With Your Success</h2><p>Uber Eats is designed to take a percentage of every order. The more successful you become on the platform, the more you pay. If you're doing $50,000/month in Uber Eats orders, you're losing $7,500-$15,000 monthly in pure commission. UniHop's flat fee means as your delivery volume grows, your margins improve—the opposite of Uber's model.</p><h2>Gig Model Inconsistency</h2><p>Uber drivers accept or decline orders in real-time. You never know if an order will be picked up, how long it takes, or whether it arrives hot. Your food quality suffers, customers get frustrated, and you can't control the delivery experience. UniHop's dedicated drivers are trained, consistent, and accountable to you.</p><h2>You're Lost in the Crowd</h2><p>Uber Eats has thousands of restaurants in every market. You're competing for visibility, fighting algorithm changes, and watching customers compare you to dozens of alternatives every time they open the app. With UniHop, customers order directly from you—no algorithmic competition, no marketplace dynamics. They're coming back to your brand, not scrolling a sea of options.</p><h2>The Real Value of Uber Eats vs. UniHop</h2><p>Uber Eats excels at customer discovery and reaching people outside your existing base. That's valuable. But for your core, repeat customers and your long-term business health, UniHop's model is superior. Many restaurants use both: Uber Eats for new customer acquisition, UniHop for loyal customer retention and better margins.</p>"	UniHop vs Uber Eats for Restaurants	Uber Eats charges 15-30% commission. UniHop offers flat fees, dedicated drivers, and brand ownership. Compare delivery models.	t	2026-04-06 21:18:53.656+00	2026-04-06 21:18:53.656+00
\.


--
-- Data for Name: comparison_pages_comparison_features; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.comparison_pages_comparison_features (_order, _parent_id, id, feature, unihop_value, competitor_value) FROM stdin;
1	1	69d4233d1e8d53068ff315d4	Delivery Model	White-label delivery for YOUR products and brands	Delivers GoPuff's own inventory from micro-fulfillment centers
2	1	69d4233d1e8d53068ff315d5	Brand Control	Full branding and customer experience ownership	Customer sees GoPuff brand, not yours
3	1	69d4233d1e8d53068ff315d6	Driver Type	Dedicated drivers assigned to your account	Gig workers fulfilling GoPuff orders
4	1	69d4233d1e8d53068ff315d7	Pricing Model	Flat monthly fee, no commission per delivery	N/A—GoPuff is a retailer, not a delivery service partner
5	1	69d4233d1e8d53068ff315d8	Customer Relationship	Direct relationship with your customers	GoPuff owns the customer relationship
6	1	69d4233d1e8d53068ff315d9	Coverage	Nationwide B2B delivery network	Limited to GoPuff retail markets
7	1	69d4233d1e8d53068ff315da	Dispatch Monitoring	Human dispatch team tracks every delivery	Algorithm-based gig worker assignment
1	2	69d4233d1e8d53068ff315e0	Focus	Dedicated delivery for any prepared product (food, retail, B2B)	Grocery shopping and delivery through Instacart shoppers
2	2	69d4233d1e8d53068ff315e1	Order Source	Picks up pre-prepared orders from YOUR location	Shoppers select items in-store from partner retailers
3	2	69d4233d1e8d53068ff315e2	Driver Type	Dedicated drivers trained for your service	Gig shoppers (also handle selection, not just delivery)
4	2	69d4233d1e8d53068ff315e3	White-Label Option	Full white-label delivery under your brand	Instacart brand always visible to customers
5	2	69d4233d1e8d53068ff315e4	Commission/Fees	Flat monthly fee, no per-delivery percentage	30-40% commission on orders placed through Instacart
6	2	69d4233d1e8d53068ff315e5	Use Case Fit	Restaurants, caterers, prepared food, retail, B2B	Grocery shopping and convenience store items
7	2	69d4233d1e8d53068ff315e6	Surge Pricing	No surge pricing—flat rates year-round	Surge pricing during peak hours and bad weather
8	2	69d4233d1e8d53068ff315e7	Customer Relationship	Direct—customers see your brand and ordering channel	Instacart owns the customer relationship
1	3	69d4233d1e8d53068ff315ee	Driver Model	Dedicated drivers assigned to your account long-term	Gig workers accepting orders via app (inconsistent)
2	3	69d4233d1e8d53068ff315ef	White-Label Option	Full white-label delivery—your brand only	DoorDash Drive available, but still limited white-label
3	3	69d4233d1e8d53068ff315f0	Commission/Fees	Flat monthly fee, transparent pricing, no per-order commission	15-30% commission per order + delivery fees
4	3	69d4233d1e8d53068ff315f1	Marketplace Competition	No marketplace—you're the only seller on your platform	You compete with thousands of restaurants in DoorDash app
5	3	69d4233d1e8d53068ff315f2	Surge Pricing	No surge pricing—consistent rates year-round	Surge pricing during peak times (customers charged more)
6	3	69d4233d1e8d53068ff315f3	Driver Consistency	Same drivers build relationships with your team	Different gig workers every delivery (no consistency)
7	3	69d4233d1e8d53068ff315f4	Dispatch Monitoring	Human dispatch team manages every delivery	Algorithm-based routing, less human oversight
8	3	69d4233d1e8d53068ff315f5	Vehicle Flexibility	Bikes to box trucks (customizable for your needs)	Standard delivery vehicles only
1	4	69d4233d1e8d53068ff315fc	Service Type	Dedicated delivery logistics for your business	General task marketplace (moving, assembly, handyman, etc.)
2	4	69d4233d1e8d53068ff315fd	Use Case	Restaurants, retail, catering, B2B—recurring delivery	One-off tasks (delivery is rarely the focus)
3	4	69d4233d1e8d53068ff315fe	Driver Reliability	Dedicated drivers with training and consistency	Ad-hoc Taskers—no long-term relationship
4	4	69d4233d1e8d53068ff315ff	Dispatch System	Human-monitored dispatch with routing optimization	Customer books available Tasker (no professional dispatch)
5	4	69d4233d1e8d53068ff31600	Scale for Growth	Built for high-volume recurring delivery	Designed for sporadic, one-off tasks
6	4	69d4233d1e8d53068ff31601	Pricing Model	Flat monthly fee for unlimited deliveries	Per-task pricing (unpredictable at scale)
7	4	69d4233d1e8d53068ff31602	Vehicle Options	Bikes to box trucks (delivery-optimized fleet)	Taskers use personal vehicles
1	5	69d4233d1e8d53068ff31609	Current Status	Active and growing dedicated delivery platform	Merged into Uber Eats in 2021 (no longer independent)
2	5	69d4233d1e8d53068ff3160a	Driver Model	Dedicated drivers assigned to your account	Gig workers (now Uber Eats drivers)
3	5	69d4233d1e8d53068ff3160b	White-Label	Full white-label delivery under your brand	Uber Eats branding always visible
4	5	69d4233d1e8d53068ff3160c	Commission	Flat monthly fee, no per-order percentage	15-30% commission (Uber Eats standard)
5	5	69d4233d1e8d53068ff3160d	Driver Consistency	Same drivers, trained on your operations	Different drivers each time (gig model)
6	5	69d4233d1e8d53068ff3160e	Marketplace Competition	No marketplace—your customers stay with you	You compete with other merchants on Uber Eats
7	5	69d4233d1e8d53068ff3160f	Surge Pricing	No surge—flat, predictable rates	Surge pricing during peak times
1	6	69d4233d1e8d53068ff31615	Geographic Coverage	Nationwide B2B delivery network	Texas-only (owned by H-E-B, consumer-focused)
2	6	69d4233d1e8d53068ff31616	Business Model	B2B white-label delivery for any business	Consumer delivery from H-E-B and partner retailers
3	6	69d4233d1e8d53068ff31617	Driver Type	Dedicated drivers trained for your operations	Gig workers for consumer errands
4	6	69d4233d1e8d53068ff31618	White-Label	Full white-label under your brand	Favor branding only
5	6	69d4233d1e8d53068ff31619	Commission Model	Flat monthly fee for unlimited deliveries	Per-delivery gig pricing
6	6	69d4233d1e8d53068ff3161a	Use Case Focus	Restaurants, catering, retail, B2B services	Consumer 'anything delivery' and H-E-B orders
7	6	69d4233d1e8d53068ff3161b	Scaling Capability	Grows with your business (flat fee regardless of volume)	Limited to Texas market, consumer focus
1	7	69d4233d1e8d53068ff31621	Service Model	Your direct delivery operations with dedicated drivers	Restaurant marketplace with thousands of competitors
2	7	69d4233d1e8d53068ff31622	Commission	Flat monthly fee, no per-order commission	15-30% commission per order
3	7	69d4233d1e8d53068ff31623	Driver Type	Dedicated drivers trained for your restaurant	Gig workers accepting orders via app
4	7	69d4233d1e8d53068ff31624	Brand Control	Your brand front and center (full white-label)	One of thousands of restaurants on Grubhub
5	7	69d4233d1e8d53068ff31625	Customer Ownership	Direct relationship—customers order from you	Grubhub owns the customer relationship
6	7	69d4233d1e8d53068ff31626	Surge Pricing	No surge pricing—flat, predictable costs	Surge fees during peak hours
7	7	69d4233d1e8d53068ff31627	Repeat Customer Economics	Every order builds your direct customer base	Customers loyal to Grubhub, not your restaurant
8	7	69d4233d1e8d53068ff31628	Menu & Pricing Control	Complete control over pricing and menu	Grubhub controls menu display and fees structure
1	8	69d4233d1e8d53068ff3162f	Core Service	White-label delivery of pre-prepared orders	Same-day shopping and delivery from retail stores
2	8	69d4233d1e8d53068ff31630	Order Source	Picks up ready-made items from your location	Shoppers select items from partner retailer shelves
3	8	69d4233d1e8d53068ff31631	Business Model	B2B dedicated delivery for any prepared product business	Target-owned service for consumer grocery/retail shopping
4	8	69d4233d1e8d53068ff31632	Driver Type	Dedicated drivers assigned to your account	Gig shoppers (also handle item selection)
5	8	69d4233d1e8d53068ff31633	White-Label	Full white-label under your business brand	Shipt branding (owned by Target)
6	8	69d4233d1e8d53068ff31634	Use Case	Restaurants, catering, prepared food, retail	Consumer grocery and convenience shopping
7	8	69d4233d1e8d53068ff31635	Commission	Flat monthly fee, scales with you	15-20% commission on orders
1	9	69d4233d1e8d53068ff3163b	Driver Model	Dedicated drivers assigned to your account long-term	Gig workers accepting orders via Uber app
2	9	69d4233d1e8d53068ff3163c	Commission	Flat monthly fee, no per-order percentage	15-30% commission per order
3	9	69d4233d1e8d53068ff3163d	White-Label	Full white-label delivery under your brand	Uber Eats branding always visible
4	9	69d4233d1e8d53068ff3163e	Marketplace Competition	No marketplace—you own your delivery platform	You compete with thousands of restaurants in Uber Eats app
5	9	69d4233d1e8d53068ff3163f	Surge Pricing	No surge pricing—flat, predictable rates	Dynamic surge pricing during peak times
6	9	69d4233d1e8d53068ff31640	Driver Consistency	Same drivers, trained on your operations	Different drivers every time (gig model)
7	9	69d4233d1e8d53068ff31641	Dispatch Monitoring	Human dispatch team manages every delivery	Algorithm-based gig worker routing
8	9	69d4233d1e8d53068ff31642	Customer Loyalty	Direct customer relationship, repeat orders to you	Customers loyal to Uber, not your restaurant
\.


--
-- Data for Name: comparison_pages_faqs; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.comparison_pages_faqs (_order, _parent_id, id, question, answer) FROM stdin;
1	1	69d4233d1e8d53068ff315db	Can I use GoPuff to deliver my products?	No. GoPuff is a retailer that delivers its own inventory. UniHop, by contrast, is a white-label delivery partner that moves your products with your branding front and center.
2	1	69d4233d1e8d53068ff315dc	Is UniHop cheaper than GoPuff?	That's not the right comparison. GoPuff is a consumer retail app; UniHop is a B2B delivery logistics platform. They serve different business models entirely.
3	1	69d4233d1e8d53068ff315dd	Does GoPuff offer dedicated drivers?	No. GoPuff uses gig workers to fulfill orders from their fulfillment centers. UniHop assigns dedicated drivers to your account for consistent, monitored delivery.
4	1	69d4233d1e8d53068ff315de	Can I white-label GoPuff delivery?	No. GoPuff's branding and customer relationship are non-negotiable. UniHop is designed specifically for white-label, branded delivery experiences.
5	1	69d4233d1e8d53068ff315df	What if I want to deliver to consumers, not businesses?	UniHop serves B2B delivery well, but if you want consumer delivery at GoPuff scale, you'd need your own fleet or a consumer-focused delivery platform like DoorDash or Uber Eats.
1	2	69d4233d1e8d53068ff315e8	Can I use Instacart instead of UniHop for my restaurant?	Instacart is designed for grocery shopping, not restaurant delivery. Instacart shoppers select items from stores; you need drivers who pick up your prepared meals. UniHop is purpose-built for that.
2	2	69d4233d1e8d53068ff315e9	Is UniHop cheaper than Instacart?	For most prepared-food businesses, yes. Instacart charges 30-40% commission per order. UniHop charges a flat monthly fee regardless of delivery volume, so you save significantly as you scale.
3	2	69d4233d1e8d53068ff315ea	Does Instacart offer white-label delivery?	No. Instacart's branding is always visible to customers. UniHop delivers entirely under your brand—customers never see UniHop mentioned.
4	2	69d4233d1e8d53068ff315eb	Can I use Instacart for catering deliveries?	Instacart isn't designed for catering. Their shoppers select grocery items; they don't handle bulk orders, setup, or specialized catering logistics. UniHop partners often offer catering services with dedicated drivers.
5	2	69d4233d1e8d53068ff315ec	What about Instacart's customer base—does that matter?	Instacart has millions of users, but they're shopping through Instacart's app, not yours. With UniHop, your customers order directly from you, and you own that relationship indefinitely.
6	2	69d4233d1e8d53068ff315ed	Does Instacart have surge pricing like Uber?	Yes. Instacart's fees fluctuate based on demand. UniHop offers flat pricing year-round—no surprises during peak hours or bad weather.
1	3	69d4233d1e8d53068ff315f6	Is UniHop cheaper than DoorDash?	For most scenarios, yes. DoorDash charges 15-30% per order; UniHop charges a flat monthly fee. Once you hit moderate delivery volume, UniHop's unit economics are far better. Plus, no surge pricing surprises.
2	3	69d4233d1e8d53068ff315f7	Can DoorDash offer dedicated drivers like UniHop?	No. DoorDash relies on gig workers who accept/decline orders dynamically. UniHop assigns dedicated drivers to your account, ensuring consistency and reliability.
3	3	69d4233d1e8d53068ff315f8	Does DoorDash have a white-label option?	Yes—DoorDash Drive. But it's limited white-label, and you still pay per delivery. UniHop is full white-label with flat monthly pricing, giving you complete brand control and cost predictability.
4	3	69d4233d1e8d53068ff315f9	What about DoorDash's customer base—is that an advantage?	DoorDash has millions of users, which is valuable. But you compete with thousands of other restaurants in the app. UniHop keeps your customers on your platform, building long-term brand loyalty instead of relying on marketplace visibility.
5	3	69d4233d1e8d53068ff315fa	Does DoorDash have surge pricing?	Yes. DoorDash customers pay surge fees during peak times, which can hurt your repeat business. UniHop offers flat pricing year-round, creating better customer experience and predictable margins.
6	3	69d4233d1e8d53068ff315fb	Can I use both DoorDash and UniHop?	Absolutely. Many businesses use DoorDash for consumer reach and UniHop for dedicated B2B delivery or direct-to-customer fulfillment. The models are complementary.
1	4	69d4233d1e8d53068ff31603	Can I use TaskRabbit for regular deliveries?	Technically, yes—but it's not designed for it. TaskRabbit's Taskers are generalists, not delivery professionals. UniHop's entire platform is built for reliable, scalable delivery operations.
2	4	69d4233d1e8d53068ff31604	Is TaskRabbit cheaper than UniHop?	For one-off deliveries, maybe. For recurring deliveries at scale, no—TaskRabbit's per-task pricing becomes expensive fast. UniHop's flat monthly fee is far more economical for serious delivery volume.
3	4	69d4233d1e8d53068ff31605	Does TaskRabbit offer dedicated drivers?	No. TaskRabbit connects you to independent Taskers for specific jobs. UniHop assigns dedicated drivers to your account who are trained, monitored, and accountable.
4	4	69d4233d1e8d53068ff31606	Can I brand TaskRabbit deliveries with my company name?	Not really. Taskers use personal vehicles and aren't part of your brand operation. UniHop provides full white-label delivery under your branding.
5	4	69d4233d1e8d53068ff31607	What if I only need occasional deliveries?	For sporadic deliveries, TaskRabbit's ad-hoc model might work. But if you're running a delivery business (catering, restaurant, retail), UniHop is the professional solution.
6	4	69d4233d1e8d53068ff31608	Does TaskRabbit have dispatch monitoring?	No. You book a Tasker and they handle the job independently. UniHop's human dispatch team monitors every delivery for quality and real-time problem-solving.
1	5	69d4233d1e8d53068ff31610	Is Postmates still available?	No. Uber acquired and merged Postmates into Uber Eats in 2021. If you want Postmates-like delivery, you're actually choosing Uber Eats. UniHop offers a better alternative with dedicated drivers and no commissions.
2	5	69d4233d1e8d53068ff31611	Does UniHop offer what Postmates did?	UniHop offers what Postmates never did: dedicated drivers, white-label branding, and flat pricing instead of commissions. Postmates was a gig marketplace; UniHop is a dedicated delivery platform built for B2B.
3	5	69d4233d1e8d53068ff31612	Should I switch from Uber Eats (formerly Postmates) to UniHop?	If you want more control, better margins, and driver consistency, yes. Uber Eats takes 15-30% commission and offers no white-label option. UniHop gives you your own dedicated delivery team.
4	5	69d4233d1e8d53068ff31613	Will UniHop give me Postmates' massive customer base?	No, but you don't need it. UniHop keeps your customers on your platform, building direct loyalty. You'll grow a customer base that's yours, not dependent on a marketplace algorithm.
5	5	69d4233d1e8d53068ff31614	Can I use UniHop alongside Uber Eats?	Absolutely. Many businesses use multiple delivery channels. UniHop's dedicated model works great for loyal customers while Uber Eats reaches new ones.
1	6	69d4233d1e8d53068ff3161c	Does Favor operate outside Texas?	No. Favor is Texas-only. If you need delivery in other states, UniHop is the solution—nationwide B2B delivery network.
2	6	69d4233d1e8d53068ff3161d	Can I use Favor for my restaurant outside Texas?	No. Favor only operates in Texas. UniHop works nationwide for restaurants, caterers, and any B2B operation.
3	6	69d4233d1e8d53068ff3161e	Is Favor better than UniHop for Texas deliveries?	Favor is consumer-focused; UniHop is B2B-focused. For businesses (restaurants, retail, catering), UniHop's dedicated drivers and white-label model are far better than Favor's gig approach.
4	6	69d4233d1e8d53068ff3161f	Does Favor offer white-label delivery?	No. Favor customers see the Favor brand. UniHop delivers entirely under your branding.
5	6	69d4233d1e8d53068ff31620	What if I operate in both Texas and outside?	Favor only covers Texas. UniHop covers everywhere, so you can offer consistent, dedicated delivery across all your markets with one platform.
1	7	69d4233d1e8d53068ff31629	Is UniHop cheaper than Grubhub?	For most restaurants, yes. Grubhub charges 15-30% per order. Once you hit moderate delivery volume, UniHop's flat fee is far cheaper. Plus, no surge pricing.
2	7	69d4233d1e8d53068ff3162a	Does Grubhub offer dedicated drivers?	No. Grubhub connects you with gig workers who accept delivery orders. UniHop assigns dedicated drivers to your restaurant who are trained and consistent.
3	7	69d4233d1e8d53068ff3162b	Can I white-label Grubhub delivery?	No. Grubhub's branding is always visible. Customers see they're ordering from Grubhub, not your restaurant. UniHop delivers entirely under your brand.
4	7	69d4233d1e8d53068ff3162c	What about Grubhub's massive customer base?	Grubhub has millions of users—that's valuable for discovery. But those customers are loyal to Grubhub, not your restaurant. UniHop builds your own loyal customer base that stays with you.
5	7	69d4233d1e8d53068ff3162d	Should I leave Grubhub for UniHop?	Not necessarily. Many restaurants use both. Grubhub for new customer discovery, UniHop for repeat customers and better margins. The models complement each other.
6	7	69d4233d1e8d53068ff3162e	Does Grubhub have surge pricing?	Yes. Surge fees during peak hours increase your costs. UniHop offers flat, predictable pricing year-round.
1	8	69d4233d1e8d53068ff31636	Can I use Shipt to deliver my restaurant meals?	Technically Shipt shoppers could deliver prepared meals, but Shipt isn't designed for restaurant delivery. Their focus is grocery shopping. UniHop is purpose-built for prepared food and B2B delivery.
2	8	69d4233d1e8d53068ff31637	Is UniHop cheaper than Shipt?	For prepared-food and B2B delivery, yes. Shipt charges 15-20% commission on orders. UniHop charges a flat monthly fee, so your unit economics improve as you scale.
3	8	69d4233d1e8d53068ff31638	Does Shipt offer white-label delivery?	No. Shipt is owned by Target and operates under the Shipt brand. UniHop is fully white-label—customers never see UniHop, only your brand.
4	8	69d4233d1e8d53068ff31639	Can I use Shipt for catering deliveries?	Shipt isn't designed for catering. Their shoppers work in retail stores. UniHop offers catering-focused logistics with dedicated drivers trained for setup and service.
5	8	69d4233d1e8d53068ff3163a	What's the main difference between Shipt and UniHop?	Shipt shops in stores and delivers to consumers. UniHop picks up your pre-prepared orders and delivers them with white-label branding. Completely different services for different business models.
1	9	69d4233d1e8d53068ff31643	Is UniHop cheaper than Uber Eats?	For ongoing, repeat delivery, yes. Uber Eats charges 15-30% commission per order. UniHop charges a flat monthly fee, so your unit economics improve as you scale. Over time, the savings are massive.
2	9	69d4233d1e8d53068ff31644	Does Uber Eats offer dedicated drivers?	No. Uber Eats relies on gig workers who accept orders dynamically. UniHop assigns dedicated drivers to your account who are trained and consistent.
3	9	69d4233d1e8d53068ff31645	Can Uber Eats be white-labeled?	No. Uber Eats branding is always visible to customers. UniHop is fully white-label—your brand, your delivery experience, no Uber mention.
4	9	69d4233d1e8d53068ff31646	What about Uber Eats' massive customer base?	Uber Eats has hundreds of millions of users—great for discovery. But those customers are in the Uber ecosystem, not yours. UniHop builds your own customer base that stays loyal to your brand.
5	9	69d4233d1e8d53068ff31647	Can I use both Uber Eats and UniHop?	Absolutely. Most restaurants use multiple channels. Uber Eats for new customer reach, UniHop for repeat customers and better margins. The models complement each other.
6	9	69d4233d1e8d53068ff31648	Does Uber Eats have surge pricing?	Yes. Dynamic surge pricing during peak hours increases your delivery costs and customer costs. UniHop offers flat, transparent pricing year-round.
\.


--
-- Data for Name: footer; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.footer (id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: footer_nav_items; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.footer_nav_items (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label) FROM stdin;
\.


--
-- Data for Name: footer_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.footer_rels (id, "order", parent_id, path, pages_id, posts_id) FROM stdin;
\.


--
-- Data for Name: form_submissions; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.form_submissions (id, form_id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: form_submissions_submission_data; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.form_submissions_submission_data (_order, _parent_id, id, field, value) FROM stdin;
\.


--
-- Data for Name: forms; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms (id, title, submit_button_label, confirmation_type, confirmation_message, redirect_url, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: forms_blocks_checkbox; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_checkbox (_order, _parent_id, _path, id, name, label, width, required, default_value, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_country; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_country (_order, _parent_id, _path, id, name, label, width, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_email; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_email (_order, _parent_id, _path, id, name, label, width, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_message; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_message (_order, _parent_id, _path, id, message, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_number; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_number (_order, _parent_id, _path, id, name, label, width, default_value, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_select; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_select (_order, _parent_id, _path, id, name, label, width, default_value, placeholder, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_select_options; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_select_options (_order, _parent_id, id, label, value) FROM stdin;
\.


--
-- Data for Name: forms_blocks_state; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_state (_order, _parent_id, _path, id, name, label, width, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_text; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_text (_order, _parent_id, _path, id, name, label, width, default_value, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_blocks_textarea; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_blocks_textarea (_order, _parent_id, _path, id, name, label, width, default_value, required, block_name) FROM stdin;
\.


--
-- Data for Name: forms_emails; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.forms_emails (_order, _parent_id, id, email_to, cc, bcc, reply_to, email_from, subject, message) FROM stdin;
\.


--
-- Data for Name: header; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.header (id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: header_nav_items; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.header_nav_items (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label) FROM stdin;
\.


--
-- Data for Name: header_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.header_rels (id, "order", parent_id, path, pages_id, posts_id) FROM stdin;
\.


--
-- Data for Name: industry_pages; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.industry_pages (id, industry_name, slug, hero_headline, hero_subheadline, hero_hero_image_id, hero_cta_text, hero_cta_link, problem_headline, problem_description, solution_headline, differentiators_headline, social_proof_testimonial_quote, social_proof_testimonial_author, social_proof_testimonial_company, final_cta_headline, final_cta_subheadline, final_cta_cta_text, final_cta_cta_link, seo_meta_title, seo_meta_description, published, updated_at, created_at) FROM stdin;
1	Restaurant	restaurant-delivery	Delivery That Does Your Food Justice	Your kitchen works hard to create amazing food. The last mile shouldn't undo that. UniHop gives restaurants a delivery partner that treats every order like it matters — because to your customer, it does.	\N	Get a Free Quote	/business/contact	Third-Party Platforms Take Your Margin and Your Customer	"When you hand your deliveries to a marketplace like DoorDash or Uber Eats, you lose 15-30% of every order in commission fees. You lose control over the delivery experience. And worst of all, you lose the customer relationship — they become the platform's customer, not yours. Meanwhile, the gig driver juggling three apps has no reason to care whether your signature dish arrives at the right temperature."	How UniHop Works for Restaurants	Why Restaurants Switch from Gig Platforms to UniHop	We switched from DoorDash Drive to UniHop and immediately noticed the difference. Our food arrives hot, our customers are happier, and we're not giving away 30% of every order anymore.	Restaurant Owner	UniHop Customer	Ready to Take Back Your Delivery?	Stop paying commissions and start delivering on your terms. Get a free quote and see what UniHop can do for your restaurant.	Get a Free Quote	/business/contact	Restaurant Delivery Service | UniHop for Business	Reliable restaurant delivery without the commission fees. Dedicated drivers, real-time tracking, and catering-ready logistics. Get a free quote.	t	2026-04-06 21:18:50.716+00	2026-04-06 21:18:50.716+00
2	Catering	catering-delivery	Catering Delivery That Shows Up Ready	A 200-person corporate lunch doesn't get a second chance. UniHop provides the drivers, vehicles, and coordination to deliver your catering orders on time, intact, and set up exactly how your client expects.	\N	Get a Free Quote	/business/contact	One Late Delivery Can Cost You the Account	"Catering is high-stakes. Your client has a room full of people waiting, a tight schedule, and zero tolerance for cold food or a no-show driver. Most delivery platforms aren't built for this — they optimize for speed on small orders, not reliability on large ones. And when something goes wrong, there's no one to call. You're left apologizing to your best customer for something you couldn't control."	How UniHop Handles Catering Delivery	Why Caterers Trust UniHop Over Gig Platforms	We do corporate catering for some of the biggest companies in our city. UniHop is the only delivery service we trust with those orders. They show up on time, set up properly, and our clients never know we didn't deliver it ourselves.	Catering Business Owner	UniHop Customer	Stop Worrying About the Last Mile	Your food is too good to risk on an unreliable driver. Let UniHop handle the delivery so you can focus on the cooking.	Get a Free Quote	/business/contact	Catering Delivery Service | UniHop for Business	Professional catering delivery with setup, real-time tracking, and right-sized vehicles. From small trays to 200-person events. Get a free quote.	t	2026-04-06 21:18:50.807+00	2026-04-06 21:18:50.807+00
3	Florist	florist-delivery	Flower Delivery That Arrives as Beautiful as It Left	You spent hours creating the perfect arrangement. The delivery should honor that work. UniHop provides careful, timely flower delivery that protects your artistry and your reputation.	\N	Get a Free Quote	/business/contact	A Crushed Arrangement Is a Lost Customer	"Flowers are fragile, time-sensitive, and deeply personal to the recipient. When a gig driver tosses your arrangement in a trunk next to three other deliveries, you're gambling with your reputation on every order. Late deliveries miss the moment entirely — a birthday surprise that arrives after the party isn't a surprise anymore. And when the customer is upset, they blame your shop, not the driver they never met."	How UniHop Delivers for Florists	Why Florists Choose UniHop	We tried three different delivery services before UniHop. They're the only ones who treat our arrangements with the same care we put into making them.	Florist Owner	UniHop Customer	Your Arrangements Deserve Better Delivery	Stop risking your reputation on careless drivers. Let UniHop deliver your flowers the way you'd deliver them yourself.	Get a Free Quote	/business/contact	Florist Delivery Service | UniHop for Business	Careful, on-time flower delivery for florists. No commissions, dedicated drivers, and real-time tracking. Protect your artistry. Get a free quote.	t	2026-04-06 21:18:50.899+00	2026-04-06 21:18:50.899+00
4	Retail	retail-delivery	Same-Day Delivery That Keeps Your Customers Coming Back	Your customers want their purchase today, not in 3-5 business days. UniHop turns your store into a same-day delivery powerhouse — no warehouse, no shipping labels, no marketplace fees.	\N	Get a Free Quote	/business/contact	Amazon Trained Your Customers to Expect Speed. Can You Keep Up?	"Today's shoppers expect fast delivery. If you can't offer it, they'll buy from someone who can — usually a marketplace that takes a cut of your sale and owns the customer relationship. Building your own delivery fleet is expensive and complicated. And using gig platforms means inconsistent service that doesn't represent your brand well. You need a middle ground: reliable, professional delivery without the overhead of doing it yourself."	How UniHop Works for Retail	How UniHop Compares to the Alternatives	We're a small boutique competing with online retailers. UniHop lets us offer same-day delivery that the big guys can't match — and our customers love it.	Retail Store Owner	UniHop Customer	Give Your Customers a Reason to Buy Local	Same-day delivery from your store. No marketplace fees, no shipping delays, no lost customers. See how UniHop can work for your retail business.	Get a Free Quote	/business/contact	Retail Delivery Service | UniHop for Business	Same-day delivery for retail stores. No commissions, professional drivers, real-time tracking. Compete with online giants. Get a free quote.	t	2026-04-06 21:18:50.98+00	2026-04-06 21:18:50.98+00
5	Grocery	grocery-delivery	Grocery Delivery Your Customers Can Count On	Fresh produce, frozen goods, and heavy bags — grocery delivery has unique challenges. UniHop handles them all with careful drivers, proper transport, and the reliability your shoppers expect.	\N	Get a Free Quote	/business/contact	Bad Substitutions and Bruised Produce Aren't Just Inconveniences — They're Lost Trust	"Grocery delivery is personal. When a customer orders fresh strawberries and gets a bag of mushy ones picked by a rushed gig worker, they don't blame the driver — they blame your store. Marketplace platforms prioritize speed over care, and their drivers are incentivized to grab and go, not to select the best produce or handle frozen items properly. Your store's reputation rides on every bag that reaches the door."	How UniHop Works for Grocery Stores	Why Grocery Stores Choose UniHop	Our customers trust us for fresh, quality groceries. UniHop lets us extend that trust all the way to their front door.	Grocery Store Manager	UniHop Customer	Deliver Fresh, Every Time	Your groceries deserve better than a distracted gig worker. Get reliable, careful delivery that protects your products and your reputation.	Get a Free Quote	/business/contact	Grocery Delivery Service | UniHop for Business	Grocery delivery done right. Your team picks, we deliver — fresh, on time, with insulated transport. No commissions. Get a free quote.	t	2026-04-06 21:18:51.064+00	2026-04-06 21:18:51.064+00
6	Furniture	furniture-delivery	Furniture Delivery Without the Headaches	Heavy, bulky, fragile, and expensive — furniture delivery is hard to get right. UniHop provides the right vehicle, the right crew, and the careful handling your products demand.	\N	Get a Free Quote	/business/contact	One Scratch on a $2,000 Sofa and You've Lost More Than a Delivery Fee	"Furniture is the highest-stakes delivery category. A damaged piece means a return, a refund, an angry review, and a customer who never comes back. Standard gig drivers don't have the vehicle, the crew, or the training to move a sectional sofa up three flights of stairs. And building your own delivery operation means trucks, insurance, employees, and overhead that most furniture businesses can't justify."	How UniHop Delivers Furniture	Why Furniture Businesses Choose UniHop	We sell high-end furniture and needed a delivery partner that wouldn't embarrass us. UniHop's two-person crews are professional, careful, and our customers consistently give great feedback.	Furniture Store Owner	UniHop Customer	Deliver the Experience Your Furniture Deserves	Your customers invested in quality furniture. Make sure the delivery matches. Professional crews, right-sized vehicles, in-home placement.	Get a Free Quote	/business/contact	Furniture Delivery Service | UniHop for Business	Professional furniture delivery with two-person crews, box trucks, and in-home placement. Insured and careful. Get a free quote.	t	2026-04-06 21:18:51.143+00	2026-04-06 21:18:51.143+00
7	Pharmacy	pharmacy-delivery	Pharmacy Delivery That Puts Patients First	When someone needs their medication, they need it now — not tomorrow. UniHop provides fast, reliable pharmacy delivery so your patients get what they need, when they need it.	\N	Get a Free Quote	/business/contact	Your Patients Shouldn't Have to Choose Between Their Health and a Trip to the Store	"Elderly patients, people recovering from surgery, busy parents, rural customers — many of your patients can't easily get to the pharmacy. Mailing prescriptions takes days. Gig delivery platforms aren't designed for the care and discretion that pharmacy items require. Your patients deserve a delivery experience that's as reliable as the care you provide at the counter."	How UniHop Works for Pharmacies	Why Pharmacies Trust UniHop	Many of our patients are elderly or homebound. UniHop gets their prescriptions to them the same day, every time. It's made a real difference in our patient care.	Pharmacy Manager	UniHop Customer	Better Care Doesn't Stop at the Counter	Extend your pharmacy's reach with fast, reliable delivery. Your patients will thank you.	Get a Free Quote	/business/contact	Pharmacy Delivery Service | UniHop for Business	Fast, discreet pharmacy delivery for independent and retail pharmacies. Same-day service, real-time tracking. Get a free quote.	t	2026-04-06 21:18:51.22+00	2026-04-06 21:18:51.219+00
\.


--
-- Data for Name: industry_pages_differentiators_points; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.industry_pages_differentiators_points (_order, _parent_id, id, title, description) FROM stdin;
1	1	69d4233a1e8d53068ff31461	Keep 100% of your menu price	No commission fees. No markup on your food. Your customers pay what you charge, and you keep what you earn.
2	1	69d4233a1e8d53068ff31462	Drivers who know your restaurant	Dedicated drivers, not random gig workers. They learn your packaging, your timing, and how to represent your brand on the doorstep.
3	1	69d4233a1e8d53068ff31463	Human-monitored dispatch	A real team watches every delivery. If a driver hits traffic or an order runs late, we're already on it — not waiting for a complaint.
4	1	69d4233a1e8d53068ff31464	Catering-ready	From a single lunch order to a 200-person corporate event, we have the vehicles and crew to handle it. Hot bags, setup, the works.
1	2	69d4233a1e8d53068ff31471	Drivers who handle setup	Our drivers don't just drop and go. For catering orders, they set up according to your instructions — trays arranged, labels visible, utensils in place.
2	2	69d4233a1e8d53068ff31472	Right-sized vehicles	From sedans for small orders to cargo vans and box trucks for large events. We match the vehicle to the job, not the other way around.
3	2	69d4233a1e8d53068ff31473	Live dispatch monitoring	A real person tracks your delivery timeline. If anything changes — traffic, a kitchen delay, a venue access issue — we adapt in real time.
4	2	69d4233a1e8d53068ff31474	Multi-stop coordination	Delivering to three offices in one morning? We route it efficiently and keep each drop-off on schedule.
1	3	69d4233a1e8d53068ff31481	Careful handling	Our drivers are briefed on fragile delivery. Arrangements ride upright, secured, and delivered with the care your work deserves.
2	3	69d4233a1e8d53068ff31482	Time-sensitive delivery	Birthdays, anniversaries, funerals — timing matters. Our dispatch team coordinates to ensure on-time arrival for every occasion.
3	3	69d4233a1e8d53068ff31483	No commission fees	You keep 100% of your sale. No marketplace commission eating into your margins on every delivery.
4	3	69d4233a1e8d53068ff31484	White-label experience	The customer sees your brand, not ours. We deliver as an extension of your shop, not a third-party platform.
1	4	69d4233a1e8d53068ff31490	vs. In-House Delivery	No vehicles to maintain, no drivers to employ, no insurance headaches. Just reliable delivery when you need it.
2	4	69d4233a1e8d53068ff31491	vs. Gig Platforms	Professional drivers who represent your brand, not random gig workers juggling multiple apps. Plus human dispatch monitoring on every delivery.
3	4	69d4233a1e8d53068ff31492	vs. No Delivery at All	Don't lose sales to Amazon and big-box competitors. Offer same-day delivery from your store without the infrastructure cost.
4	4	69d4233a1e8d53068ff31493	Any size order	From a small gift bag to a piece of furniture, we match the right vehicle — sedan, SUV, van, or box truck with a two-person crew.
1	5	69d4233b1e8d53068ff314a0	Your staff picks, we deliver	Unlike Instacart or Shipt, your team handles order fulfillment. We just handle the last mile. Better quality, fewer complaints.
2	5	69d4233b1e8d53068ff314a1	Temperature-controlled transport	Insulated bags for cold and frozen items. Your customer's ice cream arrives frozen, not melted.
3	5	69d4233b1e8d53068ff314a2	No platform commissions	Keep 100% of the sale. No 15-30% marketplace fee eating into already-thin grocery margins.
4	5	69d4233b1e8d53068ff314a3	Heavy-load capable	Multiple cases of water? A full weekly shop? Our drivers handle heavy loads without complaint — and without damage to your products.
1	6	69d4233b1e8d53068ff314af	Two-person crews	Heavy items need two people. We provide crews who work together to load, transport, and place furniture safely.
2	6	69d4233b1e8d53068ff314b0	Right-sized vehicles	Cargo vans and box trucks available for oversized items. No trying to fit a mattress in a sedan.
3	6	69d4233b1e8d53068ff314b1	In-home placement	Our crews don't just deliver to the curb. They bring items inside and place them in the room your customer specifies.
4	6	69d4233b1e8d53068ff314b2	Insured and careful	Every delivery is insured. Our crews use moving blankets and straps to protect your merchandise in transit.
1	7	69d4233b1e8d53068ff314be	Fast and reliable	Pickups in minutes, not hours. When a patient needs medication urgently, speed matters.
2	7	69d4233b1e8d53068ff314bf	Discreet delivery	No branded bags, no logos. Your patient's privacy is respected.
3	7	69d4233b1e8d53068ff314c0	Human-monitored	Our dispatch team watches every delivery. If something comes up, we handle it before the patient has to call.
4	7	69d4233b1e8d53068ff314c1	No technology burden	No app to install, no integration required. Just request a delivery when an order is ready.
\.


--
-- Data for Name: industry_pages_faqs; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.industry_pages_faqs (_order, _parent_id, id, question, answer) FROM stdin;
1	1	69d4233a1e8d53068ff31468	How much does restaurant delivery cost with UniHop?	Standard deliveries start at $14.99 with no item markups or service fees. For longer distances (over 15 miles), pricing increases by $1 per mile. Catering and large-vehicle deliveries start at $29.99. We'll give you a custom quote based on your typical order profile.
2	1	69d4233a1e8d53068ff31469	Can UniHop handle catering deliveries?	Yes. We handle everything from single-bag lunch orders to full catering setups for 200+ people. Our drivers use insulated bags, and we can coordinate multi-stop deliveries with setup at the destination.
3	1	69d4233a1e8d53068ff3146a	Do I need a contract or subscription?	No contracts, no subscriptions, no minimums. You use UniHop when you need us, and you stop when you don't. Most restaurants stick with us because the service speaks for itself.
4	1	69d4233a1e8d53068ff3146b	How is UniHop different from DoorDash Drive or Uber Direct?	Those platforms use gig workers who may be juggling multiple apps at once. UniHop assigns dedicated, professional drivers and has a live dispatch team monitoring every delivery. You also keep 100% of your menu price — no commission fees.
5	1	69d4233a1e8d53068ff3146c	How fast can you pick up an order?	Pickups can happen in as little as 60 seconds after requesting. For most restaurant orders, a driver arrives within 15-20 minutes.
6	1	69d4233a1e8d53068ff3146d	What hours are available for restaurant delivery?	24 hours a day, 7 days a week, 365 days a year. Whether it's a late-night order or an early morning catering setup, we're available.
1	2	69d4233a1e8d53068ff31478	Can UniHop deliver large catering orders?	Yes. We handle orders from small lunch trays to full-service events for 200+ people. We'll match the right vehicle and crew size to your order.
2	2	69d4233a1e8d53068ff31479	Do your drivers set up catering orders at the venue?	Yes. Our drivers follow your setup instructions — arranging trays, placing labels, setting out utensils, and confirming the layout matches your specifications.
3	2	69d4233a1e8d53068ff3147a	How far in advance do I need to schedule a catering delivery?	You can schedule in advance or request same-day. For large events, we recommend scheduling at least 24 hours ahead so we can assign the right vehicle and crew.
4	2	69d4233a1e8d53068ff3147b	What vehicles are available for catering delivery?	Sedans, SUVs, cargo vans, and box trucks. For large events, we provide two-person crews who can help with loading, transport, and setup.
5	2	69d4233a1e8d53068ff3147c	How does pricing work for catering delivery?	Pricing depends on order size, distance, and whether setup is required. Standard deliveries start at $14.99. Large-vehicle and setup deliveries start at $29.99. Contact us for a custom quote.
6	2	69d4233a1e8d53068ff3147d	Can I schedule recurring catering deliveries?	Yes. Many of our catering clients have recurring weekly or monthly deliveries. We can set up a standing schedule with the same drivers who already know your requirements.
1	3	69d4233a1e8d53068ff31488	How does UniHop handle fragile flower deliveries?	Our drivers are briefed on fragile handling protocols. Arrangements are transported upright and secured. We don't stack orders or make multi-stop detours that risk damage.
2	3	69d4233a1e8d53068ff31489	Can I schedule deliveries for specific time windows?	Yes. You can schedule deliveries for a specific date and time, or request same-day delivery with estimated arrival windows. Our dispatch team coordinates timing for time-sensitive occasions.
3	3	69d4233a1e8d53068ff3148a	How much does flower delivery cost?	Standard deliveries start at $14.99 with no item upcharges. For longer distances, pricing increases by $1 per mile over 15 miles.
4	3	69d4233a1e8d53068ff3148b	Do you deliver on holidays and weekends?	Yes — 24/7, 365 days a year. We know holidays are your busiest days, and we're fully available for Valentine's Day, Mother's Day, and every occasion in between.
5	3	69d4233a1e8d53068ff3148c	Can UniHop handle high-volume days like Valentine's Day?	Yes. Let us know your expected volume in advance and we'll ensure enough drivers are available. We regularly handle surge periods for florists during peak holidays.
1	4	69d4233a1e8d53068ff31497	How quickly can UniHop pick up a retail order?	Pickups can happen in as little as 60 seconds. Most retail orders are picked up within 15-30 minutes of requesting.
2	4	69d4233a1e8d53068ff31498	Do I need to change my ordering process?	No. Customers order however they do today — your website, in-store, by phone. You just request a UniHop delivery when the order is ready.
3	4	69d4233a1e8d53068ff31499	Can you deliver large or heavy items like furniture?	Yes. We have vehicles from sedans to box trucks, and two-person crews for heavy items. Furniture, appliances, large electronics — we handle it all.
4	4	69d4233a1e8d53068ff3149a	How much does retail delivery cost?	Standard deliveries start at $14.99. Large-item deliveries requiring bigger vehicles start at $29.99. No hidden fees, no commissions on your sale.
5	4	69d4233a1e8d53068ff3149b	Can my customers track their delivery?	Yes. Every delivery includes real-time tracking that you can share with your customer. They'll see exactly where their order is and when it will arrive.
6	4	69d4233a1e8d53068ff3149c	Do you offer recurring or scheduled deliveries?	Yes. Whether you need daily route deliveries or on-demand same-day service, we can set up a schedule that matches your business.
1	5	69d4233b1e8d53068ff314a7	Does UniHop handle cold and frozen grocery items?	Yes. Our drivers use insulated bags for temperature-sensitive items. Cold stays cold, frozen stays frozen.
2	5	69d4233b1e8d53068ff314a8	Who picks the grocery order — UniHop or my staff?	Your staff. Unlike Instacart or Shipt, UniHop is delivery-only. Your team fulfills the order to your standards, and we handle the last mile.
3	5	69d4233b1e8d53068ff314a9	Can UniHop handle high-volume delivery days?	Yes. Let us know your expected volume and we'll ensure driver availability. We regularly handle surge periods for grocery clients.
4	5	69d4233b1e8d53068ff314aa	How much does grocery delivery cost?	Standard deliveries start at $14.99 with no item markups. Pricing is based on distance, not order size — so a full cart costs the same to deliver as a small bag.
5	5	69d4233b1e8d53068ff314ab	Do customers get tracking?	Yes. Every delivery includes real-time tracking from pickup to drop-off. You can share the tracking link with your customers.
1	6	69d4233b1e8d53068ff314b6	What size items can UniHop deliver?	Everything from small accent pieces to full bedroom sets, sectional sofas, and appliances. We have cargo vans and box trucks with two-person crews for large items.
2	6	69d4233b1e8d53068ff314b7	Do your drivers bring furniture inside the home?	Yes. Our crews handle in-home placement — up stairs, through hallways, into the room of your customer's choice. Not just dropped at the curb.
3	6	69d4233b1e8d53068ff314b8	How much does furniture delivery cost?	Large-item deliveries with a two-person crew start at $29.99. Pricing varies by distance and item count. Contact us for a custom quote for your business.
4	6	69d4233b1e8d53068ff314b9	Is furniture insured during delivery?	Yes. All deliveries are insured. Our crews use moving blankets and securing straps to protect merchandise during transport.
5	6	69d4233b1e8d53068ff314ba	Can I schedule recurring furniture deliveries?	Yes. If you have regular delivery days, we can set up a standing schedule with the same crews who know your products and processes.
1	7	69d4233b1e8d53068ff314c5	Can UniHop deliver prescription medications?	UniHop transports pharmacy-prepared packages. We handle the delivery logistics — your pharmacy handles the prescription fulfillment and compliance. We do not transport controlled substances.
2	7	69d4233b1e8d53068ff314c6	How quickly can a pharmacy delivery be picked up?	Pickups can happen in as little as 60 seconds. Most pharmacy orders are picked up within 15 minutes.
3	7	69d4233b1e8d53068ff314c7	Is pharmacy delivery available on weekends and holidays?	Yes. We deliver 24 hours a day, 7 days a week, 365 days a year.
4	7	69d4233b1e8d53068ff314c8	How much does pharmacy delivery cost?	Standard deliveries start at $14.99. Volume pricing is available for pharmacies with regular delivery needs.
5	7	69d4233b1e8d53068ff314c9	Do patients get tracking information?	Yes. Every delivery includes real-time tracking. You can share the tracking link with your patient so they know exactly when their order will arrive.
\.


--
-- Data for Name: industry_pages_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.industry_pages_rels (id, "order", parent_id, path, city_pages_id) FROM stdin;
\.


--
-- Data for Name: industry_pages_social_proof_stats; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.industry_pages_social_proof_stats (_order, _parent_id, id, value, label) FROM stdin;
1	1	69d4233a1e8d53068ff31465	4.98/5	Average delivery rating
2	1	69d4233a1e8d53068ff31466	100%	Pickup completion rate
3	1	69d4233a1e8d53068ff31467	24/7	Delivery availability
1	2	69d4233a1e8d53068ff31475	4.98/5	Average delivery rating
2	2	69d4233a1e8d53068ff31476	100%	Pickup completion rate
3	2	69d4233a1e8d53068ff31477	24/7	Delivery availability
1	3	69d4233a1e8d53068ff31485	4.98/5	Average delivery rating
2	3	69d4233a1e8d53068ff31486	100%	Pickup completion rate
3	3	69d4233a1e8d53068ff31487	24/7	Delivery availability
1	4	69d4233a1e8d53068ff31494	4.98/5	Average delivery rating
2	4	69d4233a1e8d53068ff31495	100%	Pickup completion rate
3	4	69d4233a1e8d53068ff31496	50 states	Delivery coverage
1	5	69d4233b1e8d53068ff314a4	4.98/5	Average delivery rating
2	5	69d4233b1e8d53068ff314a5	100%	Pickup completion rate
3	5	69d4233b1e8d53068ff314a6	24/7	Delivery availability
1	6	69d4233b1e8d53068ff314b3	4.98/5	Average delivery rating
2	6	69d4233b1e8d53068ff314b4	100%	Pickup completion rate
3	6	69d4233b1e8d53068ff314b5	Box trucks	Large vehicle fleet
1	7	69d4233b1e8d53068ff314c2	4.98/5	Average delivery rating
2	7	69d4233b1e8d53068ff314c3	100%	Pickup completion rate
3	7	69d4233b1e8d53068ff314c4	24/7	Delivery availability
\.


--
-- Data for Name: industry_pages_solution_steps; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.industry_pages_solution_steps (_order, _parent_id, id, step_number, title, description) FROM stdin;
1	1	69d4233a1e8d53068ff3145e	1	Tell us your delivery needs	Share your typical order volume, delivery radius, and any special requirements like catering setups or hot bag requirements.
2	1	69d4233a1e8d53068ff3145f	2	We build your delivery plan	You get dedicated drivers who learn your menu, your packaging, and your standards. We set up scheduling that matches your rush hours.
3	1	69d4233a1e8d53068ff31460	3	Your customers get a branded experience	Every delivery is tracked in real time. Our dispatch team monitors each order and handles issues before your customer ever notices.
1	2	69d4233a1e8d53068ff3146e	1	Share the event details	Tell us the headcount, delivery time, setup requirements, and any special instructions. We'll confirm vehicle type and crew size.
2	2	69d4233a1e8d53068ff3146f	2	We plan the logistics	Your order gets a dedicated driver (or two-person crew for large events), insulated transport, and a dispatch coordinator tracking the timeline.
3	2	69d4233a1e8d53068ff31470	3	Delivered, set up, confirmed	Your driver delivers on schedule, sets up according to your instructions, and our team confirms completion. You get real-time tracking the entire way.
1	3	69d4233a1e8d53068ff3147e	1	Share your delivery needs	Tell us your typical volume, delivery radius, and any handling requirements. We'll set up a plan that matches your shop's rhythm.
2	3	69d4233a1e8d53068ff3147f	2	We assign careful drivers	Your arrangements get dedicated drivers who understand fragile handling. No stacking, no trunk tossing, no multi-app juggling.
3	3	69d4233a1e8d53068ff31480	3	Delivered with care, on time	Real-time tracking for you and your customer. Our dispatch team monitors timing so the arrangement arrives at the right moment.
1	4	69d4233a1e8d53068ff3148d	1	Customer places an order	Through your website, in-store, or by phone — however your customers buy today.
2	4	69d4233a1e8d53068ff3148e	2	You request a UniHop pickup	Tell us when the order is ready and where it's going. Takes about 30 seconds.
3	4	69d4233a1e8d53068ff3148f	3	We deliver with your brand in mind	A professional driver picks up from your store and delivers to your customer with real-time tracking. They see a great experience; you keep the relationship.
1	5	69d4233b1e8d53068ff3149d	1	Your team fulfills the order	Your staff picks and packs the order to your standards. No random gig worker wandering your aisles making substitutions.
2	5	69d4233b1e8d53068ff3149e	2	Request a UniHop pickup	When the order is bagged and ready, request a driver. We'll be there fast — pickups can happen in minutes.
3	5	69d4233b1e8d53068ff3149f	3	Delivered fresh and on time	Our drivers use insulated bags for temperature-sensitive items. Your customer gets the same quality they'd get shopping in person.
1	6	69d4233b1e8d53068ff314ac	1	Tell us what's being delivered	Dimensions, weight, number of pieces, and delivery address. We'll match the right vehicle and crew size.
2	6	69d4233b1e8d53068ff314ad	2	We send the right team	Two-person crews with cargo vans or box trucks. They handle the loading, transport, stairs, and placement.
3	6	69d4233b1e8d53068ff314ae	3	Placed where your customer wants it	Not just left on the porch. Our crews bring furniture inside and place it in the room of your customer's choice.
1	7	69d4233b1e8d53068ff314bb	1	Prescription is ready for pickup	Your team prepares the order as usual. No changes to your fulfillment process.
2	7	69d4233b1e8d53068ff314bc	2	Request a UniHop delivery	Submit a delivery request with the patient's address. A driver is assigned within minutes.
3	7	69d4233b1e8d53068ff314bd	3	Delivered quickly and discreetly	Our driver picks up from your pharmacy and delivers directly to the patient. Real-time tracking lets them know exactly when to expect it.
\.


--
-- Data for Name: media; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.media (id, alt, caption, folder_id, updated_at, created_at, url, thumbnail_u_r_l, filename, mime_type, filesize, width, height, focal_x, focal_y, sizes_thumbnail_url, sizes_thumbnail_width, sizes_thumbnail_height, sizes_thumbnail_mime_type, sizes_thumbnail_filesize, sizes_thumbnail_filename, sizes_square_url, sizes_square_width, sizes_square_height, sizes_square_mime_type, sizes_square_filesize, sizes_square_filename, sizes_small_url, sizes_small_width, sizes_small_height, sizes_small_mime_type, sizes_small_filesize, sizes_small_filename, sizes_medium_url, sizes_medium_width, sizes_medium_height, sizes_medium_mime_type, sizes_medium_filesize, sizes_medium_filename, sizes_large_url, sizes_large_width, sizes_large_height, sizes_large_mime_type, sizes_large_filesize, sizes_large_filename, sizes_xlarge_url, sizes_xlarge_width, sizes_xlarge_height, sizes_xlarge_mime_type, sizes_xlarge_filesize, sizes_xlarge_filename, sizes_og_url, sizes_og_width, sizes_og_height, sizes_og_mime_type, sizes_og_filesize, sizes_og_filename) FROM stdin;
\.


--
-- Data for Name: pages; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages (id, title, hero_type, hero_rich_text, hero_media_id, meta_title, meta_image_id, meta_description, published_at, generate_slug, slug, updated_at, created_at, _status) FROM stdin;
1	\N	lowImpact	\N	\N	\N	\N	\N	\N	t	\N	2026-04-06 20:34:16.72+00	2026-04-06 20:34:16.72+00	draft
2	\N	lowImpact	\N	\N	\N	\N	\N	\N	t	\N	2026-04-08 02:05:27.255+00	2026-04-08 02:05:27.255+00	draft
\.


--
-- Data for Name: pages_blocks_archive; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_archive (_order, _parent_id, _path, id, intro_content, populate_by, relation_to, "limit", block_name) FROM stdin;
\.


--
-- Data for Name: pages_blocks_content; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_content (_order, _parent_id, _path, id, block_name) FROM stdin;
\.


--
-- Data for Name: pages_blocks_content_columns; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_content_columns (_order, _parent_id, id, size, rich_text, enable_link, link_type, link_new_tab, link_url, link_label, link_appearance) FROM stdin;
\.


--
-- Data for Name: pages_blocks_cta; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_cta (_order, _parent_id, _path, id, rich_text, block_name) FROM stdin;
\.


--
-- Data for Name: pages_blocks_cta_links; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_cta_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance) FROM stdin;
\.


--
-- Data for Name: pages_blocks_form_block; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_form_block (_order, _parent_id, _path, id, form_id, enable_intro, intro_content, block_name) FROM stdin;
\.


--
-- Data for Name: pages_blocks_media_block; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_blocks_media_block (_order, _parent_id, _path, id, media_id, block_name) FROM stdin;
\.


--
-- Data for Name: pages_hero_links; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_hero_links (_order, _parent_id, id, link_type, link_new_tab, link_url, link_label, link_appearance) FROM stdin;
\.


--
-- Data for Name: pages_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.pages_rels (id, "order", parent_id, path, pages_id, posts_id, categories_id) FROM stdin;
\.


--
-- Data for Name: payload_folders; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_folders (id, name, folder_id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: payload_folders_folder_type; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_folders_folder_type ("order", parent_id, value, id) FROM stdin;
\.


--
-- Data for Name: payload_jobs; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_jobs (id, input, completed_at, total_tried, has_error, error, task_slug, queue, wait_until, processing, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: payload_jobs_log; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_jobs_log (_order, _parent_id, id, executed_at, completed_at, task_slug, task_i_d, input, output, state, error) FROM stdin;
\.


--
-- Data for Name: payload_kv; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_kv (id, key, data) FROM stdin;
\.


--
-- Data for Name: payload_locked_documents; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_locked_documents (id, global_slug, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: payload_locked_documents_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_locked_documents_rels (id, "order", parent_id, path, pages_id, posts_id, media_id, categories_id, users_id, city_pages_id, industry_pages_id, comparison_pages_id, redirects_id, forms_id, form_submissions_id, search_id, payload_folders_id, testimonials_id) FROM stdin;
\.


--
-- Data for Name: payload_migrations; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_migrations (id, name, batch, updated_at, created_at) FROM stdin;
1	dev	-1	2026-04-09 03:01:25.74+00	2026-04-06 20:16:23.884+00
\.


--
-- Data for Name: payload_preferences; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_preferences (id, key, value, updated_at, created_at) FROM stdin;
4	browse-by-folder	{}	2026-04-06 20:19:37.206+00	2026-04-06 20:19:37.206+00
6	collection-categories	{}	2026-04-06 20:19:39.513+00	2026-04-06 20:19:39.513+00
11	collection-redirects	{}	2026-04-06 20:19:45.678+00	2026-04-06 20:19:45.678+00
3	nav	{"open": true, "groups": {"Collections": {"open": true}}}	2026-04-06 20:19:54.404+00	2026-04-06 20:19:35.62+00
13	global-site-settings	{"editViewType": "default"}	2026-04-06 20:20:24.629+00	2026-04-06 20:20:24.629+00
8	collection-city-pages	{"editViewType": "default"}	2026-04-06 20:24:02.089+00	2026-04-06 20:19:42.371+00
2	collection-posts	{"editViewType": "default"}	2026-04-06 20:34:22.067+00	2026-04-06 20:19:34.868+00
5	collection-media	{"editViewType": "default"}	2026-04-06 20:34:25.92+00	2026-04-06 20:19:38.865+00
9	collection-industry-pages	{"editViewType": "default"}	2026-04-06 20:34:37.091+00	2026-04-06 20:19:43.596+00
12	collection-forms	{"editViewType": "default"}	2026-04-06 20:35:02.751+00	2026-04-06 20:19:47.067+00
14	collection-search	{}	2026-04-06 20:35:06.799+00	2026-04-06 20:35:06.799+00
15	global-header	{"editViewType": "default"}	2026-04-06 20:35:09.069+00	2026-04-06 20:35:09.07+00
16	global-footer	{"editViewType": "default"}	2026-04-06 20:35:10.748+00	2026-04-06 20:35:10.749+00
17	collection-pages-2	{"fields": {"layout": {"collapsed": []}, "_index-1": {"tabIndex": 0}, "layout.0.columns": {"collapsed": []}}}	2026-04-08 02:08:37.668+00	2026-04-08 02:05:30.083+00
10	collection-comparison-pages	{"limit": 10, "columns": [{"active": true, "accessor": "competitorName"}, {"active": true, "accessor": "published"}, {"active": true, "accessor": "updatedAt"}, {"active": false, "accessor": "id"}, {"active": false, "accessor": "slug"}, {"active": false, "accessor": "hero.headline"}, {"active": false, "accessor": "hero.subheadline"}, {"active": false, "accessor": "comparisonFeatures"}, {"active": false, "accessor": "bodyContent"}, {"active": false, "accessor": "faqs"}, {"active": false, "accessor": "seo.metaTitle"}, {"active": false, "accessor": "seo.metaDescription"}, {"active": false, "accessor": "createdAt"}], "editViewType": "default"}	2026-04-08 02:46:15.785+00	2026-04-06 20:19:44.618+00
1	collection-pages	{"limit": 10, "columns": [{"active": true, "accessor": "title"}, {"active": true, "accessor": "slug"}, {"active": true, "accessor": "updatedAt"}, {"active": false, "accessor": "id"}, {"active": false, "accessor": "hero.type"}, {"active": false, "accessor": "hero.richText"}, {"active": false, "accessor": "hero.links"}, {"active": false, "accessor": "hero.media"}, {"active": false, "accessor": "layout"}, {"active": false, "accessor": "meta.overview"}, {"active": false, "accessor": "meta.title"}, {"active": false, "accessor": "meta.image"}, {"active": false, "accessor": "meta.description"}, {"active": false, "accessor": "meta.preview"}, {"active": false, "accessor": "publishedAt"}, {"active": false, "accessor": "createdAt"}, {"active": true, "accessor": "_status"}], "editViewType": "default"}	2026-04-08 13:21:57.778+00	2026-04-06 20:19:33.4+00
7	collection-users	{"limit": 10}	2026-04-08 14:47:48.204+00	2026-04-06 20:19:40.373+00
18	global-about-page	{"editViewType": "default"}	2026-04-08 19:43:13.4+00	2026-04-08 19:43:13.399+00
19	collection-testimonials	{}	2026-04-09 00:35:59.766+00	2026-04-09 00:35:59.766+00
\.


--
-- Data for Name: payload_preferences_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.payload_preferences_rels (id, "order", parent_id, path, users_id) FROM stdin;
5	\N	4	user	1
7	\N	6	user	1
12	\N	11	user	1
15	\N	3	user	1
16	\N	13	user	1
17	\N	8	user	1
19	\N	2	user	1
20	\N	5	user	1
21	\N	9	user	1
22	\N	12	user	1
23	\N	14	user	1
24	\N	15	user	1
25	\N	16	user	1
35	\N	17	user	1
39	\N	10	user	1
40	\N	1	user	1
41	\N	7	user	1
42	\N	18	user	1
43	\N	19	user	1
\.


--
-- Data for Name: posts; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.posts (id, title, hero_image_id, content, meta_title, meta_image_id, meta_description, published_at, generate_slug, slug, updated_at, created_at, _status) FROM stdin;
1	\N	\N	\N	\N	\N	\N	\N	t	\N	2026-04-06 20:34:21.792+00	2026-04-06 20:34:21.791+00	draft
\.


--
-- Data for Name: posts_populated_authors; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.posts_populated_authors (_order, _parent_id, id, name) FROM stdin;
\.


--
-- Data for Name: posts_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.posts_rels (id, "order", parent_id, path, posts_id, categories_id, users_id) FROM stdin;
\.


--
-- Data for Name: redirects; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.redirects (id, "from", to_type, to_url, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: redirects_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.redirects_rels (id, "order", parent_id, path, pages_id, posts_id) FROM stdin;
\.


--
-- Data for Name: search; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.search (id, title, priority, slug, meta_title, meta_description, meta_image_id, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: search_categories; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.search_categories (_order, _parent_id, id, relation_to, category_i_d, title) FROM stdin;
\.


--
-- Data for Name: search_rels; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.search_rels (id, "order", parent_id, path, posts_id) FROM stdin;
\.


--
-- Data for Name: site_settings; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.site_settings (id, default_cta_text, default_cta_link, shop_consumer_link, contact_page_link, updated_at, created_at) FROM stdin;
1	Start Delivering Today	https://portal.unihop.app	https://unihop.app	/business/contact	2026-04-06 20:23:42.463+00	2026-04-06 20:23:42.463+00
\.


--
-- Data for Name: site_settings_default_city_faqs; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.site_settings_default_city_faqs (_order, _parent_id, id, question, answer) FROM stdin;
\.


--
-- Data for Name: site_settings_default_delivery_types; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.site_settings_default_delivery_types (_order, _parent_id, id, title, description, icon) FROM stdin;
1	1	69d4164011c1724f5f140c01	\N	\N	\N
\.


--
-- Data for Name: site_settings_trust_stats; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.site_settings_trust_stats (_order, _parent_id, id, value, label) FROM stdin;
1	1	69d415eb11c1724f5f140bfb	99.2%	ontime rate
2	1	69d4161a11c1724f5f140bfd	24/7	Deliveries Available
3	1	69d4163011c1724f5f140bff	50	States covered
\.


--
-- Data for Name: testimonials; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.testimonials (id, quote, author, author_title, company, city_tag, company_logo_id, rating, featured, updated_at, created_at) FROM stdin;
\.


--
-- Data for Name: testimonials_delivery_style_tag; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.testimonials_delivery_style_tag ("order", parent_id, value, id) FROM stdin;
\.


--
-- Data for Name: testimonials_industry_tags; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.testimonials_industry_tags ("order", parent_id, value, id) FROM stdin;
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.users (id, name, updated_at, created_at, email, reset_password_token, reset_password_expiration, salt, hash, login_attempts, lock_until) FROM stdin;
1	Brandon	2026-04-06 20:18:03.084+00	2026-04-06 20:18:03.084+00	payload-local@mail.zartok.com	\N	\N	33ab17584b15701f4a18d1ea76eb529ccd91b646983c6de0987ff998f5659590	981cfd87b3ea1f64c13a420ff03e14728dddc3115245d20c6751c19a597c9044b9b851ae6fc48c8daebafaf15367852912aa4c0ffba36e91ee64ca67c17bdb2ca4f7c3e7fe31532419283bd1bd2aa79748338d39b5c3e90cf1a13cab97fb17cfa184c38d3cf3620d4966a3422fe52d0bdd0fe1e7e390f06932e378b0bad1e7621ee6962a0e81c4debe85b9f18115bcfb8555e6ee08f84427fabac5d0c4f8c4f9ac3698cbfc7a8bc8ef8613c66e8db6a4070b6d9aa62f84818c75f6ccc8e85dfbea05fc0dfdc31bfd7fd515d8c9aadb1194ea3e83f10718b5d3e05c8143d7dda242867358fcd4d557ec225ca254bc166de59dcf0a8732e378eca70d05b803022e1a67a2ab9c4e938bb7f92c1bef3a825a7b700b2b9837b3c1269ac317a86eaed16836e969898c74495110554344ffeb9bc487763e1d5a1c0fc6a644f4aeeaa91a8877f00731c16a996c997b953bf58b2e3bc1b3b2ab2cd518cf5c81b59a02ecee38d5e378d3bdca07f95f7873a8bf5b17e11dcb57aa2cb1c1c542d3519cdd20e75cb6dd7d2215bc36b003089f20d96fec434b6f5da4b5156fc4704f7d2a0b74877ccdfed12171bab60d732a6d103c4caef25259416c898c11c7c6b19e939a0e8e83d1274293a53fee182e65ac616e37a65b3826ada8663c5ee21c87cf972ab6c7c05dc5d831fefb185f67d8d7f92a4682a5fa4bf40d2d065db0835aa63eb7ae36	0	\N
\.


--
-- Data for Name: users_sessions; Type: TABLE DATA; Schema: public; Owner: payload
--

COPY public.users_sessions (_order, _parent_id, id, created_at, expires_at) FROM stdin;
1	1	0b8305b7-9f74-416d-8c3f-6386aa00a100	2026-04-09 02:48:00.126+00	2026-04-09 04:48:00.126+00
\.


--
-- Name: _pages_v_blocks_archive_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_archive_id_seq', 1, false);


--
-- Name: _pages_v_blocks_content_columns_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_content_columns_id_seq', 32, true);


--
-- Name: _pages_v_blocks_content_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_content_id_seq', 23, true);


--
-- Name: _pages_v_blocks_cta_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_cta_id_seq', 1, false);


--
-- Name: _pages_v_blocks_cta_links_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_cta_links_id_seq', 1, false);


--
-- Name: _pages_v_blocks_form_block_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_form_block_id_seq', 20, true);


--
-- Name: _pages_v_blocks_media_block_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_blocks_media_block_id_seq', 4, true);


--
-- Name: _pages_v_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_id_seq', 3, true);


--
-- Name: _pages_v_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_rels_id_seq', 1, false);


--
-- Name: _pages_v_version_hero_links_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._pages_v_version_hero_links_id_seq', 1, false);


--
-- Name: _posts_v_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._posts_v_id_seq', 1, true);


--
-- Name: _posts_v_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._posts_v_rels_id_seq', 1, false);


--
-- Name: _posts_v_version_populated_authors_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public._posts_v_version_populated_authors_id_seq', 1, false);


--
-- Name: about_page_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.about_page_id_seq', 1, false);


--
-- Name: about_page_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.about_page_rels_id_seq', 1, false);


--
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.categories_id_seq', 1, false);


--
-- Name: city_pages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.city_pages_id_seq', 20, true);


--
-- Name: city_pages_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.city_pages_rels_id_seq', 57, true);


--
-- Name: comparison_pages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.comparison_pages_id_seq', 9, true);


--
-- Name: footer_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.footer_id_seq', 1, false);


--
-- Name: footer_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.footer_rels_id_seq', 1, false);


--
-- Name: form_submissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.form_submissions_id_seq', 1, false);


--
-- Name: forms_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.forms_id_seq', 1, false);


--
-- Name: header_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.header_id_seq', 1, false);


--
-- Name: header_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.header_rels_id_seq', 1, false);


--
-- Name: industry_pages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.industry_pages_id_seq', 7, true);


--
-- Name: industry_pages_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.industry_pages_rels_id_seq', 1, false);


--
-- Name: media_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.media_id_seq', 1, false);


--
-- Name: pages_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.pages_id_seq', 2, true);


--
-- Name: pages_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.pages_rels_id_seq', 1, false);


--
-- Name: payload_folders_folder_type_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_folders_folder_type_id_seq', 1, false);


--
-- Name: payload_folders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_folders_id_seq', 1, false);


--
-- Name: payload_jobs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_jobs_id_seq', 1, false);


--
-- Name: payload_kv_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_kv_id_seq', 1, false);


--
-- Name: payload_locked_documents_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_locked_documents_id_seq', 5, true);


--
-- Name: payload_locked_documents_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_locked_documents_rels_id_seq', 8, true);


--
-- Name: payload_migrations_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_migrations_id_seq', 1, true);


--
-- Name: payload_preferences_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_preferences_id_seq', 19, true);


--
-- Name: payload_preferences_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.payload_preferences_rels_id_seq', 43, true);


--
-- Name: posts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.posts_id_seq', 1, true);


--
-- Name: posts_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.posts_rels_id_seq', 1, false);


--
-- Name: redirects_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.redirects_id_seq', 1, false);


--
-- Name: redirects_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.redirects_rels_id_seq', 1, false);


--
-- Name: search_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.search_id_seq', 1, false);


--
-- Name: search_rels_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.search_rels_id_seq', 1, false);


--
-- Name: site_settings_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.site_settings_id_seq', 1, true);


--
-- Name: testimonials_delivery_style_tag_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.testimonials_delivery_style_tag_id_seq', 1, false);


--
-- Name: testimonials_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.testimonials_id_seq', 1, false);


--
-- Name: testimonials_industry_tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.testimonials_industry_tags_id_seq', 1, false);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: payload
--

SELECT pg_catalog.setval('public.users_id_seq', 1, true);


--
-- Name: _pages_v_blocks_archive _pages_v_blocks_archive_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_archive
    ADD CONSTRAINT _pages_v_blocks_archive_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_content_columns _pages_v_blocks_content_columns_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_content_columns
    ADD CONSTRAINT _pages_v_blocks_content_columns_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_content _pages_v_blocks_content_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_content
    ADD CONSTRAINT _pages_v_blocks_content_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_cta_links _pages_v_blocks_cta_links_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_cta_links
    ADD CONSTRAINT _pages_v_blocks_cta_links_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_cta _pages_v_blocks_cta_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_cta
    ADD CONSTRAINT _pages_v_blocks_cta_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_form_block _pages_v_blocks_form_block_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_form_block
    ADD CONSTRAINT _pages_v_blocks_form_block_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_blocks_media_block _pages_v_blocks_media_block_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_media_block
    ADD CONSTRAINT _pages_v_blocks_media_block_pkey PRIMARY KEY (id);


--
-- Name: _pages_v _pages_v_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_rels _pages_v_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_version_hero_links _pages_v_version_hero_links_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_version_hero_links
    ADD CONSTRAINT _pages_v_version_hero_links_pkey PRIMARY KEY (id);


--
-- Name: _posts_v _posts_v_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_pkey PRIMARY KEY (id);


--
-- Name: _posts_v_rels _posts_v_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_pkey PRIMARY KEY (id);


--
-- Name: _posts_v_version_populated_authors _posts_v_version_populated_authors_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_version_populated_authors
    ADD CONSTRAINT _posts_v_version_populated_authors_pkey PRIMARY KEY (id);


--
-- Name: about_page_how_it_works_steps about_page_how_it_works_steps_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_how_it_works_steps
    ADD CONSTRAINT about_page_how_it_works_steps_pkey PRIMARY KEY (id);


--
-- Name: about_page about_page_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page
    ADD CONSTRAINT about_page_pkey PRIMARY KEY (id);


--
-- Name: about_page_rels about_page_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_rels
    ADD CONSTRAINT about_page_rels_pkey PRIMARY KEY (id);


--
-- Name: about_page_stats about_page_stats_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_stats
    ADD CONSTRAINT about_page_stats_pkey PRIMARY KEY (id);


--
-- Name: about_page_values about_page_values_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_values
    ADD CONSTRAINT about_page_values_pkey PRIMARY KEY (id);


--
-- Name: categories_breadcrumbs categories_breadcrumbs_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.categories_breadcrumbs
    ADD CONSTRAINT categories_breadcrumbs_pkey PRIMARY KEY (id);


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (id);


--
-- Name: city_pages_delivery_types city_pages_delivery_types_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_delivery_types
    ADD CONSTRAINT city_pages_delivery_types_pkey PRIMARY KEY (id);


--
-- Name: city_pages_faqs city_pages_faqs_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_faqs
    ADD CONSTRAINT city_pages_faqs_pkey PRIMARY KEY (id);


--
-- Name: city_pages city_pages_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages
    ADD CONSTRAINT city_pages_pkey PRIMARY KEY (id);


--
-- Name: city_pages_rels city_pages_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_rels
    ADD CONSTRAINT city_pages_rels_pkey PRIMARY KEY (id);


--
-- Name: city_pages_why_uni_hop_points city_pages_why_uni_hop_points_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_why_uni_hop_points
    ADD CONSTRAINT city_pages_why_uni_hop_points_pkey PRIMARY KEY (id);


--
-- Name: comparison_pages_comparison_features comparison_pages_comparison_features_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.comparison_pages_comparison_features
    ADD CONSTRAINT comparison_pages_comparison_features_pkey PRIMARY KEY (id);


--
-- Name: comparison_pages_faqs comparison_pages_faqs_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.comparison_pages_faqs
    ADD CONSTRAINT comparison_pages_faqs_pkey PRIMARY KEY (id);


--
-- Name: comparison_pages comparison_pages_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.comparison_pages
    ADD CONSTRAINT comparison_pages_pkey PRIMARY KEY (id);


--
-- Name: footer_nav_items footer_nav_items_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_nav_items
    ADD CONSTRAINT footer_nav_items_pkey PRIMARY KEY (id);


--
-- Name: footer footer_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer
    ADD CONSTRAINT footer_pkey PRIMARY KEY (id);


--
-- Name: footer_rels footer_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_pkey PRIMARY KEY (id);


--
-- Name: form_submissions form_submissions_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.form_submissions
    ADD CONSTRAINT form_submissions_pkey PRIMARY KEY (id);


--
-- Name: form_submissions_submission_data form_submissions_submission_data_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.form_submissions_submission_data
    ADD CONSTRAINT form_submissions_submission_data_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_checkbox forms_blocks_checkbox_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_checkbox
    ADD CONSTRAINT forms_blocks_checkbox_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_country forms_blocks_country_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_country
    ADD CONSTRAINT forms_blocks_country_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_email forms_blocks_email_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_email
    ADD CONSTRAINT forms_blocks_email_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_message forms_blocks_message_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_message
    ADD CONSTRAINT forms_blocks_message_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_number forms_blocks_number_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_number
    ADD CONSTRAINT forms_blocks_number_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_select_options forms_blocks_select_options_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_select_options
    ADD CONSTRAINT forms_blocks_select_options_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_select forms_blocks_select_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_select
    ADD CONSTRAINT forms_blocks_select_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_state forms_blocks_state_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_state
    ADD CONSTRAINT forms_blocks_state_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_text forms_blocks_text_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_text
    ADD CONSTRAINT forms_blocks_text_pkey PRIMARY KEY (id);


--
-- Name: forms_blocks_textarea forms_blocks_textarea_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_textarea
    ADD CONSTRAINT forms_blocks_textarea_pkey PRIMARY KEY (id);


--
-- Name: forms_emails forms_emails_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_emails
    ADD CONSTRAINT forms_emails_pkey PRIMARY KEY (id);


--
-- Name: forms forms_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms
    ADD CONSTRAINT forms_pkey PRIMARY KEY (id);


--
-- Name: header_nav_items header_nav_items_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_nav_items
    ADD CONSTRAINT header_nav_items_pkey PRIMARY KEY (id);


--
-- Name: header header_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header
    ADD CONSTRAINT header_pkey PRIMARY KEY (id);


--
-- Name: header_rels header_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_pkey PRIMARY KEY (id);


--
-- Name: industry_pages_differentiators_points industry_pages_differentiators_points_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_differentiators_points
    ADD CONSTRAINT industry_pages_differentiators_points_pkey PRIMARY KEY (id);


--
-- Name: industry_pages_faqs industry_pages_faqs_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_faqs
    ADD CONSTRAINT industry_pages_faqs_pkey PRIMARY KEY (id);


--
-- Name: industry_pages industry_pages_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages
    ADD CONSTRAINT industry_pages_pkey PRIMARY KEY (id);


--
-- Name: industry_pages_rels industry_pages_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_rels
    ADD CONSTRAINT industry_pages_rels_pkey PRIMARY KEY (id);


--
-- Name: industry_pages_social_proof_stats industry_pages_social_proof_stats_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_social_proof_stats
    ADD CONSTRAINT industry_pages_social_proof_stats_pkey PRIMARY KEY (id);


--
-- Name: industry_pages_solution_steps industry_pages_solution_steps_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_solution_steps
    ADD CONSTRAINT industry_pages_solution_steps_pkey PRIMARY KEY (id);


--
-- Name: media media_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.media
    ADD CONSTRAINT media_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_archive pages_blocks_archive_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_archive
    ADD CONSTRAINT pages_blocks_archive_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_content_columns pages_blocks_content_columns_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_content_columns
    ADD CONSTRAINT pages_blocks_content_columns_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_content pages_blocks_content_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_content
    ADD CONSTRAINT pages_blocks_content_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_cta_links pages_blocks_cta_links_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_cta_links
    ADD CONSTRAINT pages_blocks_cta_links_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_cta pages_blocks_cta_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_cta
    ADD CONSTRAINT pages_blocks_cta_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_form_block pages_blocks_form_block_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_form_block
    ADD CONSTRAINT pages_blocks_form_block_pkey PRIMARY KEY (id);


--
-- Name: pages_blocks_media_block pages_blocks_media_block_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_media_block
    ADD CONSTRAINT pages_blocks_media_block_pkey PRIMARY KEY (id);


--
-- Name: pages_hero_links pages_hero_links_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_hero_links
    ADD CONSTRAINT pages_hero_links_pkey PRIMARY KEY (id);


--
-- Name: pages pages_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_pkey PRIMARY KEY (id);


--
-- Name: pages_rels pages_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_pkey PRIMARY KEY (id);


--
-- Name: payload_folders_folder_type payload_folders_folder_type_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_folders_folder_type
    ADD CONSTRAINT payload_folders_folder_type_pkey PRIMARY KEY (id);


--
-- Name: payload_folders payload_folders_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_folders
    ADD CONSTRAINT payload_folders_pkey PRIMARY KEY (id);


--
-- Name: payload_jobs_log payload_jobs_log_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_jobs_log
    ADD CONSTRAINT payload_jobs_log_pkey PRIMARY KEY (id);


--
-- Name: payload_jobs payload_jobs_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_jobs
    ADD CONSTRAINT payload_jobs_pkey PRIMARY KEY (id);


--
-- Name: payload_kv payload_kv_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_kv
    ADD CONSTRAINT payload_kv_pkey PRIMARY KEY (id);


--
-- Name: payload_locked_documents payload_locked_documents_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents
    ADD CONSTRAINT payload_locked_documents_pkey PRIMARY KEY (id);


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_pkey PRIMARY KEY (id);


--
-- Name: payload_migrations payload_migrations_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_migrations
    ADD CONSTRAINT payload_migrations_pkey PRIMARY KEY (id);


--
-- Name: payload_preferences payload_preferences_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_preferences
    ADD CONSTRAINT payload_preferences_pkey PRIMARY KEY (id);


--
-- Name: payload_preferences_rels payload_preferences_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_pkey PRIMARY KEY (id);


--
-- Name: posts posts_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_pkey PRIMARY KEY (id);


--
-- Name: posts_populated_authors posts_populated_authors_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_populated_authors
    ADD CONSTRAINT posts_populated_authors_pkey PRIMARY KEY (id);


--
-- Name: posts_rels posts_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_pkey PRIMARY KEY (id);


--
-- Name: redirects redirects_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects
    ADD CONSTRAINT redirects_pkey PRIMARY KEY (id);


--
-- Name: redirects_rels redirects_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_pkey PRIMARY KEY (id);


--
-- Name: search_categories search_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search_categories
    ADD CONSTRAINT search_categories_pkey PRIMARY KEY (id);


--
-- Name: search search_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search
    ADD CONSTRAINT search_pkey PRIMARY KEY (id);


--
-- Name: search_rels search_rels_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search_rels
    ADD CONSTRAINT search_rels_pkey PRIMARY KEY (id);


--
-- Name: site_settings_default_city_faqs site_settings_default_city_faqs_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings_default_city_faqs
    ADD CONSTRAINT site_settings_default_city_faqs_pkey PRIMARY KEY (id);


--
-- Name: site_settings_default_delivery_types site_settings_default_delivery_types_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings_default_delivery_types
    ADD CONSTRAINT site_settings_default_delivery_types_pkey PRIMARY KEY (id);


--
-- Name: site_settings site_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings
    ADD CONSTRAINT site_settings_pkey PRIMARY KEY (id);


--
-- Name: site_settings_trust_stats site_settings_trust_stats_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings_trust_stats
    ADD CONSTRAINT site_settings_trust_stats_pkey PRIMARY KEY (id);


--
-- Name: testimonials_delivery_style_tag testimonials_delivery_style_tag_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials_delivery_style_tag
    ADD CONSTRAINT testimonials_delivery_style_tag_pkey PRIMARY KEY (id);


--
-- Name: testimonials_industry_tags testimonials_industry_tags_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials_industry_tags
    ADD CONSTRAINT testimonials_industry_tags_pkey PRIMARY KEY (id);


--
-- Name: testimonials testimonials_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials
    ADD CONSTRAINT testimonials_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: users_sessions users_sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.users_sessions
    ADD CONSTRAINT users_sessions_pkey PRIMARY KEY (id);


--
-- Name: _pages_v_autosave_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_autosave_idx ON public._pages_v USING btree (autosave);


--
-- Name: _pages_v_blocks_archive_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_archive_order_idx ON public._pages_v_blocks_archive USING btree (_order);


--
-- Name: _pages_v_blocks_archive_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_archive_parent_id_idx ON public._pages_v_blocks_archive USING btree (_parent_id);


--
-- Name: _pages_v_blocks_archive_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_archive_path_idx ON public._pages_v_blocks_archive USING btree (_path);


--
-- Name: _pages_v_blocks_content_columns_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_content_columns_order_idx ON public._pages_v_blocks_content_columns USING btree (_order);


--
-- Name: _pages_v_blocks_content_columns_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_content_columns_parent_id_idx ON public._pages_v_blocks_content_columns USING btree (_parent_id);


--
-- Name: _pages_v_blocks_content_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_content_order_idx ON public._pages_v_blocks_content USING btree (_order);


--
-- Name: _pages_v_blocks_content_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_content_parent_id_idx ON public._pages_v_blocks_content USING btree (_parent_id);


--
-- Name: _pages_v_blocks_content_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_content_path_idx ON public._pages_v_blocks_content USING btree (_path);


--
-- Name: _pages_v_blocks_cta_links_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_cta_links_order_idx ON public._pages_v_blocks_cta_links USING btree (_order);


--
-- Name: _pages_v_blocks_cta_links_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_cta_links_parent_id_idx ON public._pages_v_blocks_cta_links USING btree (_parent_id);


--
-- Name: _pages_v_blocks_cta_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_cta_order_idx ON public._pages_v_blocks_cta USING btree (_order);


--
-- Name: _pages_v_blocks_cta_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_cta_parent_id_idx ON public._pages_v_blocks_cta USING btree (_parent_id);


--
-- Name: _pages_v_blocks_cta_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_cta_path_idx ON public._pages_v_blocks_cta USING btree (_path);


--
-- Name: _pages_v_blocks_form_block_form_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_form_block_form_idx ON public._pages_v_blocks_form_block USING btree (form_id);


--
-- Name: _pages_v_blocks_form_block_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_form_block_order_idx ON public._pages_v_blocks_form_block USING btree (_order);


--
-- Name: _pages_v_blocks_form_block_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_form_block_parent_id_idx ON public._pages_v_blocks_form_block USING btree (_parent_id);


--
-- Name: _pages_v_blocks_form_block_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_form_block_path_idx ON public._pages_v_blocks_form_block USING btree (_path);


--
-- Name: _pages_v_blocks_media_block_media_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_media_block_media_idx ON public._pages_v_blocks_media_block USING btree (media_id);


--
-- Name: _pages_v_blocks_media_block_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_media_block_order_idx ON public._pages_v_blocks_media_block USING btree (_order);


--
-- Name: _pages_v_blocks_media_block_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_media_block_parent_id_idx ON public._pages_v_blocks_media_block USING btree (_parent_id);


--
-- Name: _pages_v_blocks_media_block_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_blocks_media_block_path_idx ON public._pages_v_blocks_media_block USING btree (_path);


--
-- Name: _pages_v_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_created_at_idx ON public._pages_v USING btree (created_at);


--
-- Name: _pages_v_latest_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_latest_idx ON public._pages_v USING btree (latest);


--
-- Name: _pages_v_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_parent_idx ON public._pages_v USING btree (parent_id);


--
-- Name: _pages_v_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_rels_categories_id_idx ON public._pages_v_rels USING btree (categories_id);


--
-- Name: _pages_v_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_rels_order_idx ON public._pages_v_rels USING btree ("order");


--
-- Name: _pages_v_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_rels_pages_id_idx ON public._pages_v_rels USING btree (pages_id);


--
-- Name: _pages_v_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_rels_parent_idx ON public._pages_v_rels USING btree (parent_id);


--
-- Name: _pages_v_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_rels_path_idx ON public._pages_v_rels USING btree (path);


--
-- Name: _pages_v_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_rels_posts_id_idx ON public._pages_v_rels USING btree (posts_id);


--
-- Name: _pages_v_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_updated_at_idx ON public._pages_v USING btree (updated_at);


--
-- Name: _pages_v_version_hero_links_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_hero_links_order_idx ON public._pages_v_version_hero_links USING btree (_order);


--
-- Name: _pages_v_version_hero_links_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_hero_links_parent_id_idx ON public._pages_v_version_hero_links USING btree (_parent_id);


--
-- Name: _pages_v_version_hero_version_hero_media_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_hero_version_hero_media_idx ON public._pages_v USING btree (version_hero_media_id);


--
-- Name: _pages_v_version_meta_version_meta_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_meta_version_meta_image_idx ON public._pages_v USING btree (version_meta_image_id);


--
-- Name: _pages_v_version_version__status_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_version__status_idx ON public._pages_v USING btree (version__status);


--
-- Name: _pages_v_version_version_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_version_created_at_idx ON public._pages_v USING btree (version_created_at);


--
-- Name: _pages_v_version_version_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_version_slug_idx ON public._pages_v USING btree (version_slug);


--
-- Name: _pages_v_version_version_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _pages_v_version_version_updated_at_idx ON public._pages_v USING btree (version_updated_at);


--
-- Name: _posts_v_autosave_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_autosave_idx ON public._posts_v USING btree (autosave);


--
-- Name: _posts_v_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_created_at_idx ON public._posts_v USING btree (created_at);


--
-- Name: _posts_v_latest_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_latest_idx ON public._posts_v USING btree (latest);


--
-- Name: _posts_v_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_parent_idx ON public._posts_v USING btree (parent_id);


--
-- Name: _posts_v_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_rels_categories_id_idx ON public._posts_v_rels USING btree (categories_id);


--
-- Name: _posts_v_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_rels_order_idx ON public._posts_v_rels USING btree ("order");


--
-- Name: _posts_v_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_rels_parent_idx ON public._posts_v_rels USING btree (parent_id);


--
-- Name: _posts_v_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_rels_path_idx ON public._posts_v_rels USING btree (path);


--
-- Name: _posts_v_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_rels_posts_id_idx ON public._posts_v_rels USING btree (posts_id);


--
-- Name: _posts_v_rels_users_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_rels_users_id_idx ON public._posts_v_rels USING btree (users_id);


--
-- Name: _posts_v_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_updated_at_idx ON public._posts_v USING btree (updated_at);


--
-- Name: _posts_v_version_meta_version_meta_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_meta_version_meta_image_idx ON public._posts_v USING btree (version_meta_image_id);


--
-- Name: _posts_v_version_populated_authors_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_populated_authors_order_idx ON public._posts_v_version_populated_authors USING btree (_order);


--
-- Name: _posts_v_version_populated_authors_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_populated_authors_parent_id_idx ON public._posts_v_version_populated_authors USING btree (_parent_id);


--
-- Name: _posts_v_version_version__status_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_version__status_idx ON public._posts_v USING btree (version__status);


--
-- Name: _posts_v_version_version_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_version_created_at_idx ON public._posts_v USING btree (version_created_at);


--
-- Name: _posts_v_version_version_hero_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_version_hero_image_idx ON public._posts_v USING btree (version_hero_image_id);


--
-- Name: _posts_v_version_version_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_version_slug_idx ON public._posts_v USING btree (version_slug);


--
-- Name: _posts_v_version_version_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX _posts_v_version_version_updated_at_idx ON public._posts_v USING btree (version_updated_at);


--
-- Name: about_page_how_it_works_steps_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_how_it_works_steps_order_idx ON public.about_page_how_it_works_steps USING btree (_order);


--
-- Name: about_page_how_it_works_steps_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_how_it_works_steps_parent_id_idx ON public.about_page_how_it_works_steps USING btree (_parent_id);


--
-- Name: about_page_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_rels_order_idx ON public.about_page_rels USING btree ("order");


--
-- Name: about_page_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_rels_parent_idx ON public.about_page_rels USING btree (parent_id);


--
-- Name: about_page_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_rels_path_idx ON public.about_page_rels USING btree (path);


--
-- Name: about_page_rels_testimonials_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_rels_testimonials_id_idx ON public.about_page_rels USING btree (testimonials_id);


--
-- Name: about_page_stats_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_stats_order_idx ON public.about_page_stats USING btree (_order);


--
-- Name: about_page_stats_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_stats_parent_id_idx ON public.about_page_stats USING btree (_parent_id);


--
-- Name: about_page_values_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_values_order_idx ON public.about_page_values USING btree (_order);


--
-- Name: about_page_values_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX about_page_values_parent_id_idx ON public.about_page_values USING btree (_parent_id);


--
-- Name: categories_breadcrumbs_doc_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX categories_breadcrumbs_doc_idx ON public.categories_breadcrumbs USING btree (doc_id);


--
-- Name: categories_breadcrumbs_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX categories_breadcrumbs_order_idx ON public.categories_breadcrumbs USING btree (_order);


--
-- Name: categories_breadcrumbs_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX categories_breadcrumbs_parent_id_idx ON public.categories_breadcrumbs USING btree (_parent_id);


--
-- Name: categories_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX categories_created_at_idx ON public.categories USING btree (created_at);


--
-- Name: categories_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX categories_parent_idx ON public.categories USING btree (parent_id);


--
-- Name: categories_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX categories_slug_idx ON public.categories USING btree (slug);


--
-- Name: categories_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX categories_updated_at_idx ON public.categories USING btree (updated_at);


--
-- Name: city_pages_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_created_at_idx ON public.city_pages USING btree (created_at);


--
-- Name: city_pages_delivery_types_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_delivery_types_order_idx ON public.city_pages_delivery_types USING btree (_order);


--
-- Name: city_pages_delivery_types_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_delivery_types_parent_id_idx ON public.city_pages_delivery_types USING btree (_parent_id);


--
-- Name: city_pages_faqs_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_faqs_order_idx ON public.city_pages_faqs USING btree (_order);


--
-- Name: city_pages_faqs_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_faqs_parent_id_idx ON public.city_pages_faqs USING btree (_parent_id);


--
-- Name: city_pages_rels_industry_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_rels_industry_pages_id_idx ON public.city_pages_rels USING btree (industry_pages_id);


--
-- Name: city_pages_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_rels_order_idx ON public.city_pages_rels USING btree ("order");


--
-- Name: city_pages_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_rels_parent_idx ON public.city_pages_rels USING btree (parent_id);


--
-- Name: city_pages_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_rels_path_idx ON public.city_pages_rels USING btree (path);


--
-- Name: city_pages_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX city_pages_slug_idx ON public.city_pages USING btree (slug);


--
-- Name: city_pages_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_updated_at_idx ON public.city_pages USING btree (updated_at);


--
-- Name: city_pages_why_uni_hop_points_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_why_uni_hop_points_order_idx ON public.city_pages_why_uni_hop_points USING btree (_order);


--
-- Name: city_pages_why_uni_hop_points_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX city_pages_why_uni_hop_points_parent_id_idx ON public.city_pages_why_uni_hop_points USING btree (_parent_id);


--
-- Name: comparison_pages_comparison_features_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX comparison_pages_comparison_features_order_idx ON public.comparison_pages_comparison_features USING btree (_order);


--
-- Name: comparison_pages_comparison_features_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX comparison_pages_comparison_features_parent_id_idx ON public.comparison_pages_comparison_features USING btree (_parent_id);


--
-- Name: comparison_pages_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX comparison_pages_created_at_idx ON public.comparison_pages USING btree (created_at);


--
-- Name: comparison_pages_faqs_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX comparison_pages_faqs_order_idx ON public.comparison_pages_faqs USING btree (_order);


--
-- Name: comparison_pages_faqs_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX comparison_pages_faqs_parent_id_idx ON public.comparison_pages_faqs USING btree (_parent_id);


--
-- Name: comparison_pages_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX comparison_pages_slug_idx ON public.comparison_pages USING btree (slug);


--
-- Name: comparison_pages_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX comparison_pages_updated_at_idx ON public.comparison_pages USING btree (updated_at);


--
-- Name: footer_nav_items_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_nav_items_order_idx ON public.footer_nav_items USING btree (_order);


--
-- Name: footer_nav_items_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_nav_items_parent_id_idx ON public.footer_nav_items USING btree (_parent_id);


--
-- Name: footer_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_rels_order_idx ON public.footer_rels USING btree ("order");


--
-- Name: footer_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_rels_pages_id_idx ON public.footer_rels USING btree (pages_id);


--
-- Name: footer_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_rels_parent_idx ON public.footer_rels USING btree (parent_id);


--
-- Name: footer_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_rels_path_idx ON public.footer_rels USING btree (path);


--
-- Name: footer_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX footer_rels_posts_id_idx ON public.footer_rels USING btree (posts_id);


--
-- Name: form_submissions_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX form_submissions_created_at_idx ON public.form_submissions USING btree (created_at);


--
-- Name: form_submissions_form_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX form_submissions_form_idx ON public.form_submissions USING btree (form_id);


--
-- Name: form_submissions_submission_data_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX form_submissions_submission_data_order_idx ON public.form_submissions_submission_data USING btree (_order);


--
-- Name: form_submissions_submission_data_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX form_submissions_submission_data_parent_id_idx ON public.form_submissions_submission_data USING btree (_parent_id);


--
-- Name: form_submissions_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX form_submissions_updated_at_idx ON public.form_submissions USING btree (updated_at);


--
-- Name: forms_blocks_checkbox_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_checkbox_order_idx ON public.forms_blocks_checkbox USING btree (_order);


--
-- Name: forms_blocks_checkbox_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_checkbox_parent_id_idx ON public.forms_blocks_checkbox USING btree (_parent_id);


--
-- Name: forms_blocks_checkbox_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_checkbox_path_idx ON public.forms_blocks_checkbox USING btree (_path);


--
-- Name: forms_blocks_country_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_country_order_idx ON public.forms_blocks_country USING btree (_order);


--
-- Name: forms_blocks_country_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_country_parent_id_idx ON public.forms_blocks_country USING btree (_parent_id);


--
-- Name: forms_blocks_country_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_country_path_idx ON public.forms_blocks_country USING btree (_path);


--
-- Name: forms_blocks_email_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_email_order_idx ON public.forms_blocks_email USING btree (_order);


--
-- Name: forms_blocks_email_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_email_parent_id_idx ON public.forms_blocks_email USING btree (_parent_id);


--
-- Name: forms_blocks_email_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_email_path_idx ON public.forms_blocks_email USING btree (_path);


--
-- Name: forms_blocks_message_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_message_order_idx ON public.forms_blocks_message USING btree (_order);


--
-- Name: forms_blocks_message_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_message_parent_id_idx ON public.forms_blocks_message USING btree (_parent_id);


--
-- Name: forms_blocks_message_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_message_path_idx ON public.forms_blocks_message USING btree (_path);


--
-- Name: forms_blocks_number_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_number_order_idx ON public.forms_blocks_number USING btree (_order);


--
-- Name: forms_blocks_number_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_number_parent_id_idx ON public.forms_blocks_number USING btree (_parent_id);


--
-- Name: forms_blocks_number_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_number_path_idx ON public.forms_blocks_number USING btree (_path);


--
-- Name: forms_blocks_select_options_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_select_options_order_idx ON public.forms_blocks_select_options USING btree (_order);


--
-- Name: forms_blocks_select_options_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_select_options_parent_id_idx ON public.forms_blocks_select_options USING btree (_parent_id);


--
-- Name: forms_blocks_select_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_select_order_idx ON public.forms_blocks_select USING btree (_order);


--
-- Name: forms_blocks_select_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_select_parent_id_idx ON public.forms_blocks_select USING btree (_parent_id);


--
-- Name: forms_blocks_select_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_select_path_idx ON public.forms_blocks_select USING btree (_path);


--
-- Name: forms_blocks_state_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_state_order_idx ON public.forms_blocks_state USING btree (_order);


--
-- Name: forms_blocks_state_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_state_parent_id_idx ON public.forms_blocks_state USING btree (_parent_id);


--
-- Name: forms_blocks_state_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_state_path_idx ON public.forms_blocks_state USING btree (_path);


--
-- Name: forms_blocks_text_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_text_order_idx ON public.forms_blocks_text USING btree (_order);


--
-- Name: forms_blocks_text_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_text_parent_id_idx ON public.forms_blocks_text USING btree (_parent_id);


--
-- Name: forms_blocks_text_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_text_path_idx ON public.forms_blocks_text USING btree (_path);


--
-- Name: forms_blocks_textarea_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_textarea_order_idx ON public.forms_blocks_textarea USING btree (_order);


--
-- Name: forms_blocks_textarea_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_textarea_parent_id_idx ON public.forms_blocks_textarea USING btree (_parent_id);


--
-- Name: forms_blocks_textarea_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_blocks_textarea_path_idx ON public.forms_blocks_textarea USING btree (_path);


--
-- Name: forms_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_created_at_idx ON public.forms USING btree (created_at);


--
-- Name: forms_emails_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_emails_order_idx ON public.forms_emails USING btree (_order);


--
-- Name: forms_emails_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_emails_parent_id_idx ON public.forms_emails USING btree (_parent_id);


--
-- Name: forms_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX forms_updated_at_idx ON public.forms USING btree (updated_at);


--
-- Name: header_nav_items_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_nav_items_order_idx ON public.header_nav_items USING btree (_order);


--
-- Name: header_nav_items_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_nav_items_parent_id_idx ON public.header_nav_items USING btree (_parent_id);


--
-- Name: header_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_rels_order_idx ON public.header_rels USING btree ("order");


--
-- Name: header_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_rels_pages_id_idx ON public.header_rels USING btree (pages_id);


--
-- Name: header_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_rels_parent_idx ON public.header_rels USING btree (parent_id);


--
-- Name: header_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_rels_path_idx ON public.header_rels USING btree (path);


--
-- Name: header_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX header_rels_posts_id_idx ON public.header_rels USING btree (posts_id);


--
-- Name: industry_pages_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_created_at_idx ON public.industry_pages USING btree (created_at);


--
-- Name: industry_pages_differentiators_points_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_differentiators_points_order_idx ON public.industry_pages_differentiators_points USING btree (_order);


--
-- Name: industry_pages_differentiators_points_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_differentiators_points_parent_id_idx ON public.industry_pages_differentiators_points USING btree (_parent_id);


--
-- Name: industry_pages_faqs_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_faqs_order_idx ON public.industry_pages_faqs USING btree (_order);


--
-- Name: industry_pages_faqs_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_faqs_parent_id_idx ON public.industry_pages_faqs USING btree (_parent_id);


--
-- Name: industry_pages_hero_hero_hero_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_hero_hero_hero_image_idx ON public.industry_pages USING btree (hero_hero_image_id);


--
-- Name: industry_pages_rels_city_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_rels_city_pages_id_idx ON public.industry_pages_rels USING btree (city_pages_id);


--
-- Name: industry_pages_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_rels_order_idx ON public.industry_pages_rels USING btree ("order");


--
-- Name: industry_pages_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_rels_parent_idx ON public.industry_pages_rels USING btree (parent_id);


--
-- Name: industry_pages_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_rels_path_idx ON public.industry_pages_rels USING btree (path);


--
-- Name: industry_pages_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX industry_pages_slug_idx ON public.industry_pages USING btree (slug);


--
-- Name: industry_pages_social_proof_stats_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_social_proof_stats_order_idx ON public.industry_pages_social_proof_stats USING btree (_order);


--
-- Name: industry_pages_social_proof_stats_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_social_proof_stats_parent_id_idx ON public.industry_pages_social_proof_stats USING btree (_parent_id);


--
-- Name: industry_pages_solution_steps_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_solution_steps_order_idx ON public.industry_pages_solution_steps USING btree (_order);


--
-- Name: industry_pages_solution_steps_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_solution_steps_parent_id_idx ON public.industry_pages_solution_steps USING btree (_parent_id);


--
-- Name: industry_pages_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX industry_pages_updated_at_idx ON public.industry_pages USING btree (updated_at);


--
-- Name: media_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_created_at_idx ON public.media USING btree (created_at);


--
-- Name: media_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX media_filename_idx ON public.media USING btree (filename);


--
-- Name: media_folder_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_folder_idx ON public.media USING btree (folder_id);


--
-- Name: media_sizes_large_sizes_large_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_large_sizes_large_filename_idx ON public.media USING btree (sizes_large_filename);


--
-- Name: media_sizes_medium_sizes_medium_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_medium_sizes_medium_filename_idx ON public.media USING btree (sizes_medium_filename);


--
-- Name: media_sizes_og_sizes_og_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_og_sizes_og_filename_idx ON public.media USING btree (sizes_og_filename);


--
-- Name: media_sizes_small_sizes_small_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_small_sizes_small_filename_idx ON public.media USING btree (sizes_small_filename);


--
-- Name: media_sizes_square_sizes_square_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_square_sizes_square_filename_idx ON public.media USING btree (sizes_square_filename);


--
-- Name: media_sizes_thumbnail_sizes_thumbnail_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_thumbnail_sizes_thumbnail_filename_idx ON public.media USING btree (sizes_thumbnail_filename);


--
-- Name: media_sizes_xlarge_sizes_xlarge_filename_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_sizes_xlarge_sizes_xlarge_filename_idx ON public.media USING btree (sizes_xlarge_filename);


--
-- Name: media_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX media_updated_at_idx ON public.media USING btree (updated_at);


--
-- Name: pages__status_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages__status_idx ON public.pages USING btree (_status);


--
-- Name: pages_blocks_archive_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_archive_order_idx ON public.pages_blocks_archive USING btree (_order);


--
-- Name: pages_blocks_archive_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_archive_parent_id_idx ON public.pages_blocks_archive USING btree (_parent_id);


--
-- Name: pages_blocks_archive_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_archive_path_idx ON public.pages_blocks_archive USING btree (_path);


--
-- Name: pages_blocks_content_columns_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_content_columns_order_idx ON public.pages_blocks_content_columns USING btree (_order);


--
-- Name: pages_blocks_content_columns_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_content_columns_parent_id_idx ON public.pages_blocks_content_columns USING btree (_parent_id);


--
-- Name: pages_blocks_content_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_content_order_idx ON public.pages_blocks_content USING btree (_order);


--
-- Name: pages_blocks_content_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_content_parent_id_idx ON public.pages_blocks_content USING btree (_parent_id);


--
-- Name: pages_blocks_content_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_content_path_idx ON public.pages_blocks_content USING btree (_path);


--
-- Name: pages_blocks_cta_links_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_cta_links_order_idx ON public.pages_blocks_cta_links USING btree (_order);


--
-- Name: pages_blocks_cta_links_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_cta_links_parent_id_idx ON public.pages_blocks_cta_links USING btree (_parent_id);


--
-- Name: pages_blocks_cta_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_cta_order_idx ON public.pages_blocks_cta USING btree (_order);


--
-- Name: pages_blocks_cta_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_cta_parent_id_idx ON public.pages_blocks_cta USING btree (_parent_id);


--
-- Name: pages_blocks_cta_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_cta_path_idx ON public.pages_blocks_cta USING btree (_path);


--
-- Name: pages_blocks_form_block_form_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_form_block_form_idx ON public.pages_blocks_form_block USING btree (form_id);


--
-- Name: pages_blocks_form_block_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_form_block_order_idx ON public.pages_blocks_form_block USING btree (_order);


--
-- Name: pages_blocks_form_block_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_form_block_parent_id_idx ON public.pages_blocks_form_block USING btree (_parent_id);


--
-- Name: pages_blocks_form_block_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_form_block_path_idx ON public.pages_blocks_form_block USING btree (_path);


--
-- Name: pages_blocks_media_block_media_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_media_block_media_idx ON public.pages_blocks_media_block USING btree (media_id);


--
-- Name: pages_blocks_media_block_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_media_block_order_idx ON public.pages_blocks_media_block USING btree (_order);


--
-- Name: pages_blocks_media_block_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_media_block_parent_id_idx ON public.pages_blocks_media_block USING btree (_parent_id);


--
-- Name: pages_blocks_media_block_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_blocks_media_block_path_idx ON public.pages_blocks_media_block USING btree (_path);


--
-- Name: pages_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_created_at_idx ON public.pages USING btree (created_at);


--
-- Name: pages_hero_hero_media_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_hero_hero_media_idx ON public.pages USING btree (hero_media_id);


--
-- Name: pages_hero_links_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_hero_links_order_idx ON public.pages_hero_links USING btree (_order);


--
-- Name: pages_hero_links_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_hero_links_parent_id_idx ON public.pages_hero_links USING btree (_parent_id);


--
-- Name: pages_meta_meta_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_meta_meta_image_idx ON public.pages USING btree (meta_image_id);


--
-- Name: pages_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_rels_categories_id_idx ON public.pages_rels USING btree (categories_id);


--
-- Name: pages_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_rels_order_idx ON public.pages_rels USING btree ("order");


--
-- Name: pages_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_rels_pages_id_idx ON public.pages_rels USING btree (pages_id);


--
-- Name: pages_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_rels_parent_idx ON public.pages_rels USING btree (parent_id);


--
-- Name: pages_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_rels_path_idx ON public.pages_rels USING btree (path);


--
-- Name: pages_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_rels_posts_id_idx ON public.pages_rels USING btree (posts_id);


--
-- Name: pages_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX pages_slug_idx ON public.pages USING btree (slug);


--
-- Name: pages_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX pages_updated_at_idx ON public.pages USING btree (updated_at);


--
-- Name: payload_folders_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_folders_created_at_idx ON public.payload_folders USING btree (created_at);


--
-- Name: payload_folders_folder_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_folders_folder_idx ON public.payload_folders USING btree (folder_id);


--
-- Name: payload_folders_folder_type_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_folders_folder_type_order_idx ON public.payload_folders_folder_type USING btree ("order");


--
-- Name: payload_folders_folder_type_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_folders_folder_type_parent_idx ON public.payload_folders_folder_type USING btree (parent_id);


--
-- Name: payload_folders_name_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_folders_name_idx ON public.payload_folders USING btree (name);


--
-- Name: payload_folders_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_folders_updated_at_idx ON public.payload_folders USING btree (updated_at);


--
-- Name: payload_jobs_completed_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_completed_at_idx ON public.payload_jobs USING btree (completed_at);


--
-- Name: payload_jobs_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_created_at_idx ON public.payload_jobs USING btree (created_at);


--
-- Name: payload_jobs_has_error_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_has_error_idx ON public.payload_jobs USING btree (has_error);


--
-- Name: payload_jobs_log_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_log_order_idx ON public.payload_jobs_log USING btree (_order);


--
-- Name: payload_jobs_log_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_log_parent_id_idx ON public.payload_jobs_log USING btree (_parent_id);


--
-- Name: payload_jobs_processing_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_processing_idx ON public.payload_jobs USING btree (processing);


--
-- Name: payload_jobs_queue_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_queue_idx ON public.payload_jobs USING btree (queue);


--
-- Name: payload_jobs_task_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_task_slug_idx ON public.payload_jobs USING btree (task_slug);


--
-- Name: payload_jobs_total_tried_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_total_tried_idx ON public.payload_jobs USING btree (total_tried);


--
-- Name: payload_jobs_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_updated_at_idx ON public.payload_jobs USING btree (updated_at);


--
-- Name: payload_jobs_wait_until_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_jobs_wait_until_idx ON public.payload_jobs USING btree (wait_until);


--
-- Name: payload_kv_key_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX payload_kv_key_idx ON public.payload_kv USING btree (key);


--
-- Name: payload_locked_documents_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_created_at_idx ON public.payload_locked_documents USING btree (created_at);


--
-- Name: payload_locked_documents_global_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_global_slug_idx ON public.payload_locked_documents USING btree (global_slug);


--
-- Name: payload_locked_documents_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_categories_id_idx ON public.payload_locked_documents_rels USING btree (categories_id);


--
-- Name: payload_locked_documents_rels_city_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_city_pages_id_idx ON public.payload_locked_documents_rels USING btree (city_pages_id);


--
-- Name: payload_locked_documents_rels_comparison_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_comparison_pages_id_idx ON public.payload_locked_documents_rels USING btree (comparison_pages_id);


--
-- Name: payload_locked_documents_rels_form_submissions_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_form_submissions_id_idx ON public.payload_locked_documents_rels USING btree (form_submissions_id);


--
-- Name: payload_locked_documents_rels_forms_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_forms_id_idx ON public.payload_locked_documents_rels USING btree (forms_id);


--
-- Name: payload_locked_documents_rels_industry_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_industry_pages_id_idx ON public.payload_locked_documents_rels USING btree (industry_pages_id);


--
-- Name: payload_locked_documents_rels_media_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_media_id_idx ON public.payload_locked_documents_rels USING btree (media_id);


--
-- Name: payload_locked_documents_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_order_idx ON public.payload_locked_documents_rels USING btree ("order");


--
-- Name: payload_locked_documents_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_pages_id_idx ON public.payload_locked_documents_rels USING btree (pages_id);


--
-- Name: payload_locked_documents_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_parent_idx ON public.payload_locked_documents_rels USING btree (parent_id);


--
-- Name: payload_locked_documents_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_path_idx ON public.payload_locked_documents_rels USING btree (path);


--
-- Name: payload_locked_documents_rels_payload_folders_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_payload_folders_id_idx ON public.payload_locked_documents_rels USING btree (payload_folders_id);


--
-- Name: payload_locked_documents_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_posts_id_idx ON public.payload_locked_documents_rels USING btree (posts_id);


--
-- Name: payload_locked_documents_rels_redirects_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_redirects_id_idx ON public.payload_locked_documents_rels USING btree (redirects_id);


--
-- Name: payload_locked_documents_rels_search_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_search_id_idx ON public.payload_locked_documents_rels USING btree (search_id);


--
-- Name: payload_locked_documents_rels_testimonials_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_testimonials_id_idx ON public.payload_locked_documents_rels USING btree (testimonials_id);


--
-- Name: payload_locked_documents_rels_users_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_rels_users_id_idx ON public.payload_locked_documents_rels USING btree (users_id);


--
-- Name: payload_locked_documents_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_locked_documents_updated_at_idx ON public.payload_locked_documents USING btree (updated_at);


--
-- Name: payload_migrations_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_migrations_created_at_idx ON public.payload_migrations USING btree (created_at);


--
-- Name: payload_migrations_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_migrations_updated_at_idx ON public.payload_migrations USING btree (updated_at);


--
-- Name: payload_preferences_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_created_at_idx ON public.payload_preferences USING btree (created_at);


--
-- Name: payload_preferences_key_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_key_idx ON public.payload_preferences USING btree (key);


--
-- Name: payload_preferences_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_rels_order_idx ON public.payload_preferences_rels USING btree ("order");


--
-- Name: payload_preferences_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_rels_parent_idx ON public.payload_preferences_rels USING btree (parent_id);


--
-- Name: payload_preferences_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_rels_path_idx ON public.payload_preferences_rels USING btree (path);


--
-- Name: payload_preferences_rels_users_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_rels_users_id_idx ON public.payload_preferences_rels USING btree (users_id);


--
-- Name: payload_preferences_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX payload_preferences_updated_at_idx ON public.payload_preferences USING btree (updated_at);


--
-- Name: posts__status_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts__status_idx ON public.posts USING btree (_status);


--
-- Name: posts_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_created_at_idx ON public.posts USING btree (created_at);


--
-- Name: posts_hero_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_hero_image_idx ON public.posts USING btree (hero_image_id);


--
-- Name: posts_meta_meta_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_meta_meta_image_idx ON public.posts USING btree (meta_image_id);


--
-- Name: posts_populated_authors_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_populated_authors_order_idx ON public.posts_populated_authors USING btree (_order);


--
-- Name: posts_populated_authors_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_populated_authors_parent_id_idx ON public.posts_populated_authors USING btree (_parent_id);


--
-- Name: posts_rels_categories_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_rels_categories_id_idx ON public.posts_rels USING btree (categories_id);


--
-- Name: posts_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_rels_order_idx ON public.posts_rels USING btree ("order");


--
-- Name: posts_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_rels_parent_idx ON public.posts_rels USING btree (parent_id);


--
-- Name: posts_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_rels_path_idx ON public.posts_rels USING btree (path);


--
-- Name: posts_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_rels_posts_id_idx ON public.posts_rels USING btree (posts_id);


--
-- Name: posts_rels_users_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_rels_users_id_idx ON public.posts_rels USING btree (users_id);


--
-- Name: posts_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX posts_slug_idx ON public.posts USING btree (slug);


--
-- Name: posts_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX posts_updated_at_idx ON public.posts USING btree (updated_at);


--
-- Name: redirects_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_created_at_idx ON public.redirects USING btree (created_at);


--
-- Name: redirects_from_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX redirects_from_idx ON public.redirects USING btree ("from");


--
-- Name: redirects_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_rels_order_idx ON public.redirects_rels USING btree ("order");


--
-- Name: redirects_rels_pages_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_rels_pages_id_idx ON public.redirects_rels USING btree (pages_id);


--
-- Name: redirects_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_rels_parent_idx ON public.redirects_rels USING btree (parent_id);


--
-- Name: redirects_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_rels_path_idx ON public.redirects_rels USING btree (path);


--
-- Name: redirects_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_rels_posts_id_idx ON public.redirects_rels USING btree (posts_id);


--
-- Name: redirects_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX redirects_updated_at_idx ON public.redirects USING btree (updated_at);


--
-- Name: search_categories_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_categories_order_idx ON public.search_categories USING btree (_order);


--
-- Name: search_categories_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_categories_parent_id_idx ON public.search_categories USING btree (_parent_id);


--
-- Name: search_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_created_at_idx ON public.search USING btree (created_at);


--
-- Name: search_meta_meta_image_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_meta_meta_image_idx ON public.search USING btree (meta_image_id);


--
-- Name: search_rels_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_rels_order_idx ON public.search_rels USING btree ("order");


--
-- Name: search_rels_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_rels_parent_idx ON public.search_rels USING btree (parent_id);


--
-- Name: search_rels_path_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_rels_path_idx ON public.search_rels USING btree (path);


--
-- Name: search_rels_posts_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_rels_posts_id_idx ON public.search_rels USING btree (posts_id);


--
-- Name: search_slug_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_slug_idx ON public.search USING btree (slug);


--
-- Name: search_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX search_updated_at_idx ON public.search USING btree (updated_at);


--
-- Name: site_settings_default_city_faqs_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX site_settings_default_city_faqs_order_idx ON public.site_settings_default_city_faqs USING btree (_order);


--
-- Name: site_settings_default_city_faqs_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX site_settings_default_city_faqs_parent_id_idx ON public.site_settings_default_city_faqs USING btree (_parent_id);


--
-- Name: site_settings_default_delivery_types_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX site_settings_default_delivery_types_order_idx ON public.site_settings_default_delivery_types USING btree (_order);


--
-- Name: site_settings_default_delivery_types_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX site_settings_default_delivery_types_parent_id_idx ON public.site_settings_default_delivery_types USING btree (_parent_id);


--
-- Name: site_settings_trust_stats_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX site_settings_trust_stats_order_idx ON public.site_settings_trust_stats USING btree (_order);


--
-- Name: site_settings_trust_stats_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX site_settings_trust_stats_parent_id_idx ON public.site_settings_trust_stats USING btree (_parent_id);


--
-- Name: testimonials_company_logo_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_company_logo_idx ON public.testimonials USING btree (company_logo_id);


--
-- Name: testimonials_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_created_at_idx ON public.testimonials USING btree (created_at);


--
-- Name: testimonials_delivery_style_tag_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_delivery_style_tag_order_idx ON public.testimonials_delivery_style_tag USING btree ("order");


--
-- Name: testimonials_delivery_style_tag_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_delivery_style_tag_parent_idx ON public.testimonials_delivery_style_tag USING btree (parent_id);


--
-- Name: testimonials_industry_tags_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_industry_tags_order_idx ON public.testimonials_industry_tags USING btree ("order");


--
-- Name: testimonials_industry_tags_parent_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_industry_tags_parent_idx ON public.testimonials_industry_tags USING btree (parent_id);


--
-- Name: testimonials_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX testimonials_updated_at_idx ON public.testimonials USING btree (updated_at);


--
-- Name: users_created_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX users_created_at_idx ON public.users USING btree (created_at);


--
-- Name: users_email_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE UNIQUE INDEX users_email_idx ON public.users USING btree (email);


--
-- Name: users_sessions_order_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX users_sessions_order_idx ON public.users_sessions USING btree (_order);


--
-- Name: users_sessions_parent_id_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX users_sessions_parent_id_idx ON public.users_sessions USING btree (_parent_id);


--
-- Name: users_updated_at_idx; Type: INDEX; Schema: public; Owner: payload
--

CREATE INDEX users_updated_at_idx ON public.users USING btree (updated_at);


--
-- Name: _pages_v_blocks_archive _pages_v_blocks_archive_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_archive
    ADD CONSTRAINT _pages_v_blocks_archive_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_content_columns _pages_v_blocks_content_columns_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_content_columns
    ADD CONSTRAINT _pages_v_blocks_content_columns_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_content(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_content _pages_v_blocks_content_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_content
    ADD CONSTRAINT _pages_v_blocks_content_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_cta_links _pages_v_blocks_cta_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_cta_links
    ADD CONSTRAINT _pages_v_blocks_cta_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v_blocks_cta(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_cta _pages_v_blocks_cta_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_cta
    ADD CONSTRAINT _pages_v_blocks_cta_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_form_block _pages_v_blocks_form_block_form_id_forms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_form_block
    ADD CONSTRAINT _pages_v_blocks_form_block_form_id_forms_id_fk FOREIGN KEY (form_id) REFERENCES public.forms(id) ON DELETE SET NULL;


--
-- Name: _pages_v_blocks_form_block _pages_v_blocks_form_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_form_block
    ADD CONSTRAINT _pages_v_blocks_form_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_blocks_media_block _pages_v_blocks_media_block_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_media_block
    ADD CONSTRAINT _pages_v_blocks_media_block_media_id_media_id_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _pages_v_blocks_media_block _pages_v_blocks_media_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_blocks_media_block
    ADD CONSTRAINT _pages_v_blocks_media_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v _pages_v_parent_id_pages_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_parent_id_pages_id_fk FOREIGN KEY (parent_id) REFERENCES public.pages(id) ON DELETE SET NULL;


--
-- Name: _pages_v_rels _pages_v_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: _pages_v_rels _pages_v_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: _pages_v_rels _pages_v_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v_rels _pages_v_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_rels
    ADD CONSTRAINT _pages_v_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: _pages_v_version_hero_links _pages_v_version_hero_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v_version_hero_links
    ADD CONSTRAINT _pages_v_version_hero_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._pages_v(id) ON DELETE CASCADE;


--
-- Name: _pages_v _pages_v_version_hero_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_hero_media_id_media_id_fk FOREIGN KEY (version_hero_media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _pages_v _pages_v_version_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._pages_v
    ADD CONSTRAINT _pages_v_version_meta_image_id_media_id_fk FOREIGN KEY (version_meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _posts_v _posts_v_parent_id_posts_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_parent_id_posts_id_fk FOREIGN KEY (parent_id) REFERENCES public.posts(id) ON DELETE SET NULL;


--
-- Name: _posts_v_rels _posts_v_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: _posts_v_rels _posts_v_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public._posts_v(id) ON DELETE CASCADE;


--
-- Name: _posts_v_rels _posts_v_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: _posts_v_rels _posts_v_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_rels
    ADD CONSTRAINT _posts_v_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: _posts_v _posts_v_version_hero_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_version_hero_image_id_media_id_fk FOREIGN KEY (version_hero_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _posts_v _posts_v_version_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v
    ADD CONSTRAINT _posts_v_version_meta_image_id_media_id_fk FOREIGN KEY (version_meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: _posts_v_version_populated_authors _posts_v_version_populated_authors_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public._posts_v_version_populated_authors
    ADD CONSTRAINT _posts_v_version_populated_authors_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public._posts_v(id) ON DELETE CASCADE;


--
-- Name: about_page_how_it_works_steps about_page_how_it_works_steps_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_how_it_works_steps
    ADD CONSTRAINT about_page_how_it_works_steps_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.about_page(id) ON DELETE CASCADE;


--
-- Name: about_page_rels about_page_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_rels
    ADD CONSTRAINT about_page_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.about_page(id) ON DELETE CASCADE;


--
-- Name: about_page_rels about_page_rels_testimonials_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_rels
    ADD CONSTRAINT about_page_rels_testimonials_fk FOREIGN KEY (testimonials_id) REFERENCES public.testimonials(id) ON DELETE CASCADE;


--
-- Name: about_page_stats about_page_stats_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_stats
    ADD CONSTRAINT about_page_stats_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.about_page(id) ON DELETE CASCADE;


--
-- Name: about_page_values about_page_values_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.about_page_values
    ADD CONSTRAINT about_page_values_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.about_page(id) ON DELETE CASCADE;


--
-- Name: categories_breadcrumbs categories_breadcrumbs_doc_id_categories_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.categories_breadcrumbs
    ADD CONSTRAINT categories_breadcrumbs_doc_id_categories_id_fk FOREIGN KEY (doc_id) REFERENCES public.categories(id) ON DELETE SET NULL;


--
-- Name: categories_breadcrumbs categories_breadcrumbs_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.categories_breadcrumbs
    ADD CONSTRAINT categories_breadcrumbs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: categories categories_parent_id_categories_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.categories
    ADD CONSTRAINT categories_parent_id_categories_id_fk FOREIGN KEY (parent_id) REFERENCES public.categories(id) ON DELETE SET NULL;


--
-- Name: city_pages_delivery_types city_pages_delivery_types_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_delivery_types
    ADD CONSTRAINT city_pages_delivery_types_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.city_pages(id) ON DELETE CASCADE;


--
-- Name: city_pages_faqs city_pages_faqs_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_faqs
    ADD CONSTRAINT city_pages_faqs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.city_pages(id) ON DELETE CASCADE;


--
-- Name: city_pages_rels city_pages_rels_industry_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_rels
    ADD CONSTRAINT city_pages_rels_industry_pages_fk FOREIGN KEY (industry_pages_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: city_pages_rels city_pages_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_rels
    ADD CONSTRAINT city_pages_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.city_pages(id) ON DELETE CASCADE;


--
-- Name: city_pages_why_uni_hop_points city_pages_why_uni_hop_points_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.city_pages_why_uni_hop_points
    ADD CONSTRAINT city_pages_why_uni_hop_points_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.city_pages(id) ON DELETE CASCADE;


--
-- Name: comparison_pages_comparison_features comparison_pages_comparison_features_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.comparison_pages_comparison_features
    ADD CONSTRAINT comparison_pages_comparison_features_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.comparison_pages(id) ON DELETE CASCADE;


--
-- Name: comparison_pages_faqs comparison_pages_faqs_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.comparison_pages_faqs
    ADD CONSTRAINT comparison_pages_faqs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.comparison_pages(id) ON DELETE CASCADE;


--
-- Name: footer_nav_items footer_nav_items_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_nav_items
    ADD CONSTRAINT footer_nav_items_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.footer(id) ON DELETE CASCADE;


--
-- Name: footer_rels footer_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: footer_rels footer_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.footer(id) ON DELETE CASCADE;


--
-- Name: footer_rels footer_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.footer_rels
    ADD CONSTRAINT footer_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: form_submissions form_submissions_form_id_forms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.form_submissions
    ADD CONSTRAINT form_submissions_form_id_forms_id_fk FOREIGN KEY (form_id) REFERENCES public.forms(id) ON DELETE SET NULL;


--
-- Name: form_submissions_submission_data form_submissions_submission_data_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.form_submissions_submission_data
    ADD CONSTRAINT form_submissions_submission_data_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.form_submissions(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_checkbox forms_blocks_checkbox_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_checkbox
    ADD CONSTRAINT forms_blocks_checkbox_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_country forms_blocks_country_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_country
    ADD CONSTRAINT forms_blocks_country_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_email forms_blocks_email_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_email
    ADD CONSTRAINT forms_blocks_email_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_message forms_blocks_message_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_message
    ADD CONSTRAINT forms_blocks_message_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_number forms_blocks_number_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_number
    ADD CONSTRAINT forms_blocks_number_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_select_options forms_blocks_select_options_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_select_options
    ADD CONSTRAINT forms_blocks_select_options_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms_blocks_select(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_select forms_blocks_select_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_select
    ADD CONSTRAINT forms_blocks_select_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_state forms_blocks_state_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_state
    ADD CONSTRAINT forms_blocks_state_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_text forms_blocks_text_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_text
    ADD CONSTRAINT forms_blocks_text_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_blocks_textarea forms_blocks_textarea_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_blocks_textarea
    ADD CONSTRAINT forms_blocks_textarea_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: forms_emails forms_emails_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.forms_emails
    ADD CONSTRAINT forms_emails_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: header_nav_items header_nav_items_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_nav_items
    ADD CONSTRAINT header_nav_items_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.header(id) ON DELETE CASCADE;


--
-- Name: header_rels header_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: header_rels header_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.header(id) ON DELETE CASCADE;


--
-- Name: header_rels header_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.header_rels
    ADD CONSTRAINT header_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: industry_pages_differentiators_points industry_pages_differentiators_points_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_differentiators_points
    ADD CONSTRAINT industry_pages_differentiators_points_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: industry_pages_faqs industry_pages_faqs_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_faqs
    ADD CONSTRAINT industry_pages_faqs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: industry_pages industry_pages_hero_hero_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages
    ADD CONSTRAINT industry_pages_hero_hero_image_id_media_id_fk FOREIGN KEY (hero_hero_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: industry_pages_rels industry_pages_rels_city_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_rels
    ADD CONSTRAINT industry_pages_rels_city_pages_fk FOREIGN KEY (city_pages_id) REFERENCES public.city_pages(id) ON DELETE CASCADE;


--
-- Name: industry_pages_rels industry_pages_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_rels
    ADD CONSTRAINT industry_pages_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: industry_pages_social_proof_stats industry_pages_social_proof_stats_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_social_proof_stats
    ADD CONSTRAINT industry_pages_social_proof_stats_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: industry_pages_solution_steps industry_pages_solution_steps_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.industry_pages_solution_steps
    ADD CONSTRAINT industry_pages_solution_steps_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: media media_folder_id_payload_folders_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.media
    ADD CONSTRAINT media_folder_id_payload_folders_id_fk FOREIGN KEY (folder_id) REFERENCES public.payload_folders(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_archive pages_blocks_archive_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_archive
    ADD CONSTRAINT pages_blocks_archive_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_content_columns pages_blocks_content_columns_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_content_columns
    ADD CONSTRAINT pages_blocks_content_columns_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_content(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_content pages_blocks_content_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_content
    ADD CONSTRAINT pages_blocks_content_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_cta_links pages_blocks_cta_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_cta_links
    ADD CONSTRAINT pages_blocks_cta_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages_blocks_cta(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_cta pages_blocks_cta_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_cta
    ADD CONSTRAINT pages_blocks_cta_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_form_block pages_blocks_form_block_form_id_forms_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_form_block
    ADD CONSTRAINT pages_blocks_form_block_form_id_forms_id_fk FOREIGN KEY (form_id) REFERENCES public.forms(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_form_block pages_blocks_form_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_form_block
    ADD CONSTRAINT pages_blocks_form_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_blocks_media_block pages_blocks_media_block_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_media_block
    ADD CONSTRAINT pages_blocks_media_block_media_id_media_id_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages_blocks_media_block pages_blocks_media_block_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_blocks_media_block
    ADD CONSTRAINT pages_blocks_media_block_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_hero_links pages_hero_links_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_hero_links
    ADD CONSTRAINT pages_hero_links_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages pages_hero_media_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_hero_media_id_media_id_fk FOREIGN KEY (hero_media_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages pages_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages
    ADD CONSTRAINT pages_meta_image_id_media_id_fk FOREIGN KEY (meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: pages_rels pages_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: pages_rels pages_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.pages_rels
    ADD CONSTRAINT pages_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: payload_folders payload_folders_folder_id_payload_folders_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_folders
    ADD CONSTRAINT payload_folders_folder_id_payload_folders_id_fk FOREIGN KEY (folder_id) REFERENCES public.payload_folders(id) ON DELETE SET NULL;


--
-- Name: payload_folders_folder_type payload_folders_folder_type_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_folders_folder_type
    ADD CONSTRAINT payload_folders_folder_type_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_folders(id) ON DELETE CASCADE;


--
-- Name: payload_jobs_log payload_jobs_log_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_jobs_log
    ADD CONSTRAINT payload_jobs_log_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.payload_jobs(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_city_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_city_pages_fk FOREIGN KEY (city_pages_id) REFERENCES public.city_pages(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_comparison_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_comparison_pages_fk FOREIGN KEY (comparison_pages_id) REFERENCES public.comparison_pages(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_form_submissions_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_form_submissions_fk FOREIGN KEY (form_submissions_id) REFERENCES public.form_submissions(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_forms_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_forms_fk FOREIGN KEY (forms_id) REFERENCES public.forms(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_industry_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_industry_pages_fk FOREIGN KEY (industry_pages_id) REFERENCES public.industry_pages(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_media_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_media_fk FOREIGN KEY (media_id) REFERENCES public.media(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_locked_documents(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_payload_folders_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_payload_folders_fk FOREIGN KEY (payload_folders_id) REFERENCES public.payload_folders(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_redirects_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_redirects_fk FOREIGN KEY (redirects_id) REFERENCES public.redirects(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_search_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_search_fk FOREIGN KEY (search_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_testimonials_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_testimonials_fk FOREIGN KEY (testimonials_id) REFERENCES public.testimonials(id) ON DELETE CASCADE;


--
-- Name: payload_locked_documents_rels payload_locked_documents_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_locked_documents_rels
    ADD CONSTRAINT payload_locked_documents_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: payload_preferences_rels payload_preferences_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.payload_preferences(id) ON DELETE CASCADE;


--
-- Name: payload_preferences_rels payload_preferences_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.payload_preferences_rels
    ADD CONSTRAINT payload_preferences_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: posts posts_hero_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_hero_image_id_media_id_fk FOREIGN KEY (hero_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: posts posts_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts
    ADD CONSTRAINT posts_meta_image_id_media_id_fk FOREIGN KEY (meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: posts_populated_authors posts_populated_authors_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_populated_authors
    ADD CONSTRAINT posts_populated_authors_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_categories_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_categories_fk FOREIGN KEY (categories_id) REFERENCES public.categories(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: posts_rels posts_rels_users_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.posts_rels
    ADD CONSTRAINT posts_rels_users_fk FOREIGN KEY (users_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: redirects_rels redirects_rels_pages_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_pages_fk FOREIGN KEY (pages_id) REFERENCES public.pages(id) ON DELETE CASCADE;


--
-- Name: redirects_rels redirects_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.redirects(id) ON DELETE CASCADE;


--
-- Name: redirects_rels redirects_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.redirects_rels
    ADD CONSTRAINT redirects_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: search_categories search_categories_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search_categories
    ADD CONSTRAINT search_categories_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: search search_meta_image_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search
    ADD CONSTRAINT search_meta_image_id_media_id_fk FOREIGN KEY (meta_image_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: search_rels search_rels_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search_rels
    ADD CONSTRAINT search_rels_parent_fk FOREIGN KEY (parent_id) REFERENCES public.search(id) ON DELETE CASCADE;


--
-- Name: search_rels search_rels_posts_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.search_rels
    ADD CONSTRAINT search_rels_posts_fk FOREIGN KEY (posts_id) REFERENCES public.posts(id) ON DELETE CASCADE;


--
-- Name: site_settings_default_city_faqs site_settings_default_city_faqs_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings_default_city_faqs
    ADD CONSTRAINT site_settings_default_city_faqs_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.site_settings(id) ON DELETE CASCADE;


--
-- Name: site_settings_default_delivery_types site_settings_default_delivery_types_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings_default_delivery_types
    ADD CONSTRAINT site_settings_default_delivery_types_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.site_settings(id) ON DELETE CASCADE;


--
-- Name: site_settings_trust_stats site_settings_trust_stats_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.site_settings_trust_stats
    ADD CONSTRAINT site_settings_trust_stats_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.site_settings(id) ON DELETE CASCADE;


--
-- Name: testimonials testimonials_company_logo_id_media_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials
    ADD CONSTRAINT testimonials_company_logo_id_media_id_fk FOREIGN KEY (company_logo_id) REFERENCES public.media(id) ON DELETE SET NULL;


--
-- Name: testimonials_delivery_style_tag testimonials_delivery_style_tag_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials_delivery_style_tag
    ADD CONSTRAINT testimonials_delivery_style_tag_parent_fk FOREIGN KEY (parent_id) REFERENCES public.testimonials(id) ON DELETE CASCADE;


--
-- Name: testimonials_industry_tags testimonials_industry_tags_parent_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.testimonials_industry_tags
    ADD CONSTRAINT testimonials_industry_tags_parent_fk FOREIGN KEY (parent_id) REFERENCES public.testimonials(id) ON DELETE CASCADE;


--
-- Name: users_sessions users_sessions_parent_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: payload
--

ALTER TABLE ONLY public.users_sessions
    ADD CONSTRAINT users_sessions_parent_id_fk FOREIGN KEY (_parent_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict CTwSNkzoByeZN0ddcNa3kYKinGOvnEDgsp9sdRUDMRpbXKwVJmr4UvgDBcV0Woc


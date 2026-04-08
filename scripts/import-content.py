#!/usr/bin/env python3
"""
Import pre-written content into Payload CMS.

Usage:
    python3 scripts/import-content.py --email you@example.com --password yourpassword --dry-run
    python3 scripts/import-content.py --email you@example.com --password yourpassword --all
    python3 scripts/import-content.py --email you@example.com --password yourpassword --collection industry-pages
    python3 scripts/import-content.py --email you@example.com --password yourpassword --collection city-pages
    python3 scripts/import-content.py --email you@example.com --password yourpassword --collection comparison-pages
    python3 scripts/import-content.py --email you@example.com --password yourpassword --base-url http://localhost:3001
"""

import argparse
import json
import os
import sys
import time
from pathlib import Path

import requests

# Load .env from project root
_env_path = Path(__file__).parent.parent / ".env"
if _env_path.exists():
    for line in _env_path.read_text().splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, _, v = line.partition("=")
            os.environ.setdefault(k.strip(), v.strip())

CONTENT_DIR = Path(__file__).parent.parent / "content"

# ── Auth ──────────────────────────────────────────────────────────────────────

def login(base_url: str, email: str, password: str) -> str:
    try:
        r = requests.post(f"{base_url}/api/users/login", json={"email": email, "password": password}, timeout=10)
    except requests.ConnectionError:
        print(f"ERROR: Cannot reach Payload at {base_url}. Is pnpm dev running?")
        sys.exit(1)
    if r.status_code != 200:
        print(f"Login failed ({r.status_code}): {r.text[:300]}")
        sys.exit(1)
    token = r.json().get("token")
    if not token:
        print("Login response had no token:", r.text[:300])
        sys.exit(1)
    print(f"✓ Logged in as {email}")
    return token


# ── API helpers ───────────────────────────────────────────────────────────────

def get_all(base_url: str, collection: str, token: str) -> list[dict]:
    r = requests.get(
        f"{base_url}/api/{collection}",
        params={"limit": 500, "depth": 0},
        headers={"Authorization": f"JWT {token}"},
        timeout=15,
    )
    r.raise_for_status()
    return r.json().get("docs", [])


def slug_to_id_map(base_url: str, collection: str, token: str) -> dict[str, str]:
    docs = get_all(base_url, collection, token)
    return {doc["slug"]: doc["id"] for doc in docs if "slug" in doc}


def create_record(base_url: str, collection: str, data: dict, token: str) -> dict | None:
    r = requests.post(
        f"{base_url}/api/{collection}",
        json=data,
        headers={"Authorization": f"JWT {token}", "Content-Type": "application/json"},
        timeout=15,
    )
    if r.status_code in (200, 201):
        return r.json().get("doc") or r.json()
    return None


def create_error(base_url: str, collection: str, data: dict, token: str) -> str:
    r = requests.post(
        f"{base_url}/api/{collection}",
        json=data,
        headers={"Authorization": f"JWT {token}", "Content-Type": "application/json"},
        timeout=15,
    )
    try:
        body = r.json()
        if "errors" in body:
            return json.dumps(body["errors"], indent=2)
        return json.dumps(body, indent=2)[:400]
    except Exception:
        return r.text[:400]


# ── Import logic ──────────────────────────────────────────────────────────────

def run_import(base_url: str, collection: str, records: list[dict], token: str, dry_run: bool) -> tuple[int, int, int]:
    ok = skip = fail = 0

    # Build existing slug set to detect duplicates
    if not dry_run:
        existing = {doc["slug"] for doc in get_all(base_url, collection, token) if "slug" in doc}
    else:
        existing = set()

    for i, record in enumerate(records, 1):
        slug = record.get("slug", f"item-{i}")
        name = record.get("cityName") or record.get("industryName") or record.get("competitorName") or slug

        if dry_run:
            print(f"  [{i}/{len(records)}] Would import: {name} ({slug})")
            ok += 1
            continue

        if slug in existing:
            print(f"  [{i}/{len(records)}] SKIP (exists): {slug}")
            skip += 1
            continue

        result = create_record(base_url, collection, record, token)
        if result:
            print(f"  [{i}/{len(records)}] ✓ {name} ({slug})")
            ok += 1
        else:
            err = create_error(base_url, collection, record, token)
            print(f"  [{i}/{len(records)}] ✗ FAILED: {name} ({slug})")
            print(f"      {err[:300]}")
            fail += 1

        time.sleep(0.05)

    return ok, skip, fail


# ── Collection-specific loaders ───────────────────────────────────────────────

def load_industry_pages() -> list[dict]:
    with open(CONTENT_DIR / "payload_industry_pages.json") as f:
        return json.load(f)


def load_comparison_pages() -> list[dict]:
    with open(CONTENT_DIR / "payload_comparison_pages.json") as f:
        return json.load(f)


def load_city_pages(industry_slug_map: dict[str, str]) -> list[dict]:
    with open(CONTENT_DIR / "payload_city_pages.json") as f:
        pages = json.load(f)

    skipped_slugs: list[str] = []
    for page in pages:
        raw = page.get("relatedIndustries", [])
        resolved = []
        for slug in raw:
            if slug in industry_slug_map:
                resolved.append(industry_slug_map[slug])
            else:
                skipped_slugs.append(slug)
        page["relatedIndustries"] = resolved

    if skipped_slugs:
        print(f"  NOTE: {len(skipped_slugs)} relatedIndustries slug(s) not found in DB and were skipped: {set(skipped_slugs)}")

    return pages


# ── Main ──────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Import UniHop content into Payload CMS")
    parser.add_argument("--email", default=os.environ.get("PAYLOAD_ADMIN_EMAIL"))
    parser.add_argument("--password", default=os.environ.get("PAYLOAD_ADMIN_PASSWORD"))
    parser.add_argument("--base-url", default="http://localhost:3000/business")
    parser.add_argument("--collection", choices=["industry-pages", "city-pages", "comparison-pages"])
    parser.add_argument("--all", action="store_true", dest="import_all")
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()

    if not args.collection and not args.import_all:
        parser.error("Specify --collection <name> or --all")
    if not args.dry_run and not args.email:
        parser.error("--email is required (or set PAYLOAD_ADMIN_EMAIL in .env)")
    if not args.dry_run and not args.password:
        parser.error("--password is required (or set PAYLOAD_ADMIN_PASSWORD in .env)")

    token = None if args.dry_run else login(args.base_url, args.email, args.password)
    totals = {"ok": 0, "skip": 0, "fail": 0}

    def do_import(collection: str, records: list[dict]):
        print(f"\n{'[DRY RUN] ' if args.dry_run else ''}--- {collection} ({len(records)} records) ---")
        ok, skip, fail = run_import(args.base_url, collection, records, token, args.dry_run)
        totals["ok"] += ok
        totals["skip"] += skip
        totals["fail"] += fail
        print(f"  → {ok} imported, {skip} skipped, {fail} failed")

    # Industry pages must come before city pages (city pages reference industry IDs)
    if args.import_all or args.collection == "industry-pages":
        do_import("industry-pages", load_industry_pages())

    if args.import_all or args.collection == "city-pages":
        # Resolve industry slugs → IDs (or empty map for dry run)
        industry_map = slug_to_id_map(args.base_url, "industry-pages", token) if not args.dry_run else {}
        if not args.dry_run:
            print(f"  (resolved {len(industry_map)} industry slugs for relationship fields)")
        do_import("city-pages", load_city_pages(industry_map))

    if args.import_all or args.collection == "comparison-pages":
        do_import("comparison-pages", load_comparison_pages())

    if args.import_all:
        print("\nNOTE: payload_homepage.json was not imported — no matching Homepage global or collection exists yet.")
        print("      Visit the Globals menu in Payload admin to create one, or ask Claude to set it up.")

    print(f"\n{'='*40}")
    print(f"TOTAL: {totals['ok']} imported, {totals['skip']} skipped, {totals['fail']} failed")


if __name__ == "__main__":
    main()

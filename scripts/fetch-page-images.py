#!/usr/bin/env python3
"""
Download, compress, and upload images to Payload CMS for city/industry pages.

Prerequisites:
    pip install Pillow requests

Usage:
    # Download images to staging folder (for review before upload)
    python3 scripts/fetch-page-images.py --stage

    # Upload staged images to Payload (requires dev server running)
    python3 scripts/fetch-page-images.py --upload

    # Do both in one step
    python3 scripts/fetch-page-images.py --stage --upload

    # Override default credentials (or set in .env)
    python3 scripts/fetch-page-images.py --stage --upload --base-url http://localhost:3000

Image sources are defined in the IMAGES dict below. Add entries as needed.
All images are compressed to JPEG, max 1200px wide, quality 80.
"""

import argparse
import json
import os
import sys
from pathlib import Path
from io import BytesIO

import requests
from PIL import Image

# ── Load .env ────────────────────────────────────────────────────────────────
_env_path = Path(__file__).parent.parent / ".env"
if _env_path.exists():
    for line in _env_path.read_text().splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            k, _, v = line.partition("=")
            os.environ.setdefault(k.strip(), v.strip())

STAGING_DIR = Path(__file__).parent.parent / "media-staging"

# ── Image Definitions ────────────────────────────────────────────────────────
# Add images here. Each entry needs:
#   name: filename (without extension)
#   url: direct URL to a free-to-use image (Unsplash, Pexels, etc.)
#   alt: alt text for accessibility/SEO
#   page: which page this image is for (used to associate with Payload docs)
#   field: which field to set (heroImage, etc.)

IMAGES = [
    # ── Baton Rouge ──
    {
        "name": "baton-rouge-downtown",
        "url": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80",
        "alt": "Downtown Baton Rouge skyline with Mississippi River",
        "page": "baton-rouge-louisiana",
        "collection": "city-pages",
        "field": "heroImage",
    },
    # ── Generic delivery images (reusable across pages) ──
    {
        "name": "delivery-driver-package",
        "url": "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&q=80",
        "alt": "Delivery driver carrying a package to a doorstep",
        "page": None,
        "collection": None,
        "field": None,
    },
    {
        "name": "restaurant-kitchen-prep",
        "url": "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=1200&q=80",
        "alt": "Restaurant kitchen preparing food for delivery",
        "page": "restaurant-delivery",
        "collection": "industry-pages",
        "field": None,
    },
]

# ── Image Processing ─────────────────────────────────────────────────────────

MAX_WIDTH = 1200
JPEG_QUALITY = 80


def download_and_compress(url: str, output_path: Path) -> tuple[bool, str]:
    """Download an image, resize to max width, compress as JPEG."""
    try:
        r = requests.get(url, timeout=30)
        if r.status_code != 200:
            return False, f"HTTP {r.status_code}"

        img = Image.open(BytesIO(r.content))

        # Resize if wider than max
        if img.width > MAX_WIDTH:
            ratio = MAX_WIDTH / img.width
            img = img.resize((MAX_WIDTH, int(img.height * ratio)), Image.LANCZOS)

        # Convert to RGB for JPEG
        if img.mode in ("RGBA", "P", "LA"):
            img = img.convert("RGB")

        img.save(output_path, "JPEG", quality=JPEG_QUALITY, optimize=True)
        size_kb = output_path.stat().st_size / 1024
        return True, f"{img.width}x{img.height}, {size_kb:.0f}KB"
    except Exception as e:
        return False, str(e)


# ── Payload Upload ───────────────────────────────────────────────────────────

def login(base_url: str, email: str, password: str) -> str:
    r = requests.post(f"{base_url}/api/users/login", json={"email": email, "password": password}, timeout=10)
    if r.status_code != 200:
        print(f"Login failed ({r.status_code})")
        sys.exit(1)
    return r.json()["token"]


def upload_to_media(base_url: str, token: str, filepath: Path, alt_text: str) -> dict | None:
    """Upload an image to Payload's media collection."""
    with open(filepath, "rb") as f:
        r = requests.post(
            f"{base_url}/api/media",
            files={"file": (filepath.name, f, "image/jpeg")},
            data={"alt": alt_text},
            headers={"Authorization": f"JWT {token}"},
            timeout=30,
        )
    if r.status_code in (200, 201):
        doc = r.json().get("doc") or r.json()
        print(f"  ✓ Uploaded {filepath.name} → media ID: {doc['id']}")
        return doc
    print(f"  ✗ Upload failed for {filepath.name}: {r.text[:300]}")
    return None


def set_page_image(base_url: str, token: str, collection: str, page_slug: str, field: str, media_id: str):
    """Set an image field on a page document."""
    # Find the page by slug
    r = requests.get(
        f"{base_url}/api/{collection}",
        params={"where[slug][equals]": page_slug, "limit": 1},
        headers={"Authorization": f"JWT {token}"},
        timeout=10,
    )
    docs = r.json().get("docs", [])
    if not docs:
        print(f"  ⚠ Page not found: {page_slug} in {collection}")
        return

    page_id = docs[0]["id"]
    r = requests.patch(
        f"{base_url}/api/{collection}/{page_id}",
        json={field: media_id},
        headers={"Authorization": f"JWT {token}", "Content-Type": "application/json"},
        timeout=10,
    )
    if r.status_code in (200, 201):
        print(f"  ✓ Set {field} on {page_slug}")
    else:
        print(f"  ✗ Failed to set {field} on {page_slug}: {r.text[:200]}")


# ── Main ─────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Fetch and upload page images to Payload CMS")
    parser.add_argument("--stage", action="store_true", help="Download and compress images to media-staging/")
    parser.add_argument("--upload", action="store_true", help="Upload staged images to Payload and set on pages")
    parser.add_argument("--email", default=os.environ.get("PAYLOAD_ADMIN_EMAIL"))
    parser.add_argument("--password", default=os.environ.get("PAYLOAD_ADMIN_PASSWORD"))
    parser.add_argument("--base-url", default="http://localhost:3000")
    args = parser.parse_args()

    if not args.stage and not args.upload:
        parser.error("Specify --stage, --upload, or both")

    if args.stage:
        STAGING_DIR.mkdir(exist_ok=True)
        print(f"Downloading images to {STAGING_DIR}/\n")
        for img in IMAGES:
            output = STAGING_DIR / f"{img['name']}.jpg"
            ok, info = download_and_compress(img["url"], output)
            status = "✓" if ok else "✗"
            print(f"  {status} {img['name']}.jpg — {info}")
        print(f"\nStaged {len(IMAGES)} images. Review them before uploading.")

    if args.upload:
        if not args.email or not args.password:
            parser.error("--email and --password required for upload (or set in .env)")

        token = login(args.base_url, args.email, args.password)
        print(f"\nUploading images to Payload...\n")

        # Upload each staged image and optionally set on page
        for img in IMAGES:
            filepath = STAGING_DIR / f"{img['name']}.jpg"
            if not filepath.exists():
                print(f"  ⚠ Not staged: {img['name']}.jpg (run --stage first)")
                continue

            doc = upload_to_media(args.base_url, token, filepath, img.get("alt", ""))
            if doc and img.get("page") and img.get("collection") and img.get("field"):
                set_page_image(args.base_url, token, img["collection"], img["page"], img["field"], doc["id"])

        print("\nDone.")


if __name__ == "__main__":
    main()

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

    # Use a custom manifest file
    python3 scripts/fetch-page-images.py --stage --upload --manifest content/phase1_page_image_sources.json

Image sources can be defined in the IMAGES list below or loaded from a JSON manifest.
All images are compressed to JPEG, max 1200px wide, quality 80.
"""

import argparse
import json
import os
import re
import sys
from urllib.parse import urlparse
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
# Each entry needs:
#   name: filename (without extension)
#   downloadUrl: direct URL to a free-to-use image download
#   alt: alt text for accessibility/SEO
#   slug: which page this image is for (used to associate with Payload docs)
#   collection: which collection the page lives in
#   field: which field to set (supports dot paths like "hero.heroImage")

IMAGES = [
    # ── Baton Rouge ──
    {
        "name": "baton-rouge-downtown",
        "downloadUrl": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80",
        "alt": "Downtown Baton Rouge skyline with Mississippi River",
        "slug": "baton-rouge-louisiana",
        "collection": "city-pages",
        "field": "heroImage",
    },
    # ── Generic delivery images (reusable across pages) ──
    {
        "name": "delivery-driver-package",
        "downloadUrl": "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&q=80",
        "alt": "Delivery driver carrying a package to a doorstep",
        "slug": None,
        "collection": None,
        "field": None,
    },
    {
        "name": "restaurant-kitchen-prep",
        "downloadUrl": "https://images.unsplash.com/photo-1526367790999-0150786686a2?w=1200&q=80",
        "alt": "Restaurant kitchen preparing food for delivery",
        "slug": "restaurant-delivery",
        "collection": "industry-pages",
        "field": "hero.heroImage",
    },
]

# ── Image Processing ─────────────────────────────────────────────────────────

MAX_WIDTH = 1200
JPEG_QUALITY = 80


def resolve_image_url(url: str, headers: dict[str, str]) -> tuple[str, bytes] | tuple[None, str]:
    response = requests.get(url, timeout=30, headers=headers, allow_redirects=True)
    if response.status_code != 200:
        return None, f"HTTP {response.status_code}"

    content_type = response.headers.get("Content-Type", "")
    if content_type.startswith("image/"):
        return response.url, response.content

    if "text/html" in content_type:
        html = response.text
        match = re.search(r'<meta[^>]+property=["\\\']og:image["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']', html, re.IGNORECASE)
        if not match:
            return None, "No image found in HTML page metadata"

        image_url = match.group(1).replace("&amp;", "&")
        image_response = requests.get(image_url, timeout=30, headers=headers, allow_redirects=True)
        if image_response.status_code != 200:
            return None, f"Resolved image HTTP {image_response.status_code}"
        return image_response.url, image_response.content

    return None, f"Unsupported content type: {content_type}"


def download_and_compress(url: str, output_path: Path) -> tuple[bool, str]:
    """Download an image, resize to max width, compress as JPEG."""
    try:
        parsed = urlparse(url)
        referer = f"{parsed.scheme}://{parsed.netloc}/" if parsed.scheme and parsed.netloc else None
        headers = {
            "User-Agent": (
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/124.0.0.0 Safari/537.36"
            ),
            "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
            "Accept-Language": "en-US,en;q=0.9",
        }
        if referer:
            headers["Referer"] = referer

        resolved_url, content = resolve_image_url(url, headers)
        if not resolved_url:
            return False, str(content)

        img = Image.open(BytesIO(content))

        # Resize if wider than max
        if img.width > MAX_WIDTH:
            ratio = MAX_WIDTH / img.width
            img = img.resize((MAX_WIDTH, int(img.height * ratio)), Image.LANCZOS)

        # Convert to RGB for JPEG
        if img.mode in ("RGBA", "P", "LA"):
            img = img.convert("RGB")

        img.save(output_path, "JPEG", quality=JPEG_QUALITY, optimize=True)
        size_kb = output_path.stat().st_size / 1024
        source_note = " (resolved from page)" if resolved_url != url else ""
        return True, f"{img.width}x{img.height}, {size_kb:.0f}KB{source_note}"
    except Exception as e:
        return False, str(e)


def load_manifest(path: Path | None) -> list[dict]:
    if path is None:
        return IMAGES

    with open(path) as f:
        data = json.load(f)

    if not isinstance(data, list):
        raise ValueError(f"Expected a JSON array in {path}")

    return data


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


def build_nested_payload(field_path: str, value: str) -> dict:
    parts = field_path.split(".")
    payload: dict = value
    for key in reversed(parts):
        payload = {key: payload}
    return payload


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
    patch_data = build_nested_payload(field, media_id)
    r = requests.patch(
        f"{base_url}/api/{collection}/{page_id}",
        json=patch_data,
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
    parser.add_argument(
        "--manifest",
        default=None,
        help="Optional JSON manifest file. Defaults to the built-in IMAGES list.",
    )
    args = parser.parse_args()

    if not args.stage and not args.upload:
        parser.error("Specify --stage, --upload, or both")

    manifest = load_manifest(Path(args.manifest) if args.manifest else None)

    if args.stage:
        STAGING_DIR.mkdir(exist_ok=True)
        print(f"Downloading images to {STAGING_DIR}/\n")
        staged_ok = 0
        staged_fail = 0
        for img in manifest:
            output = STAGING_DIR / f"{img['name']}.jpg"
            ok, info = download_and_compress(img["downloadUrl"], output)
            status = "✓" if ok else "✗"
            print(f"  {status} {img['name']}.jpg — {info}")
            if ok:
                staged_ok += 1
            else:
                staged_fail += 1
        print(f"\nStage complete: {staged_ok} succeeded, {staged_fail} failed.")
        if staged_ok:
            print("Review the staged files in media-staging/ before uploading.")
        else:
            print("No images were staged successfully, so upload will not attach anything.")

    if args.upload:
        if not args.email or not args.password:
            parser.error("--email and --password required for upload (or set in .env)")

        token = login(args.base_url, args.email, args.password)
        print(f"\nUploading images to Payload...\n")

        # Upload each staged image and optionally set on page
        for img in manifest:
            filepath = STAGING_DIR / f"{img['name']}.jpg"
            if not filepath.exists():
                print(f"  ⚠ Not staged: {img['name']}.jpg (run --stage first)")
                continue

            doc = upload_to_media(args.base_url, token, filepath, img.get("alt", ""))
            if doc and img.get("slug") and img.get("collection") and img.get("field"):
                set_page_image(args.base_url, token, img["collection"], img["slug"], img["field"], doc["id"])

        print("\nDone.")


if __name__ == "__main__":
    main()

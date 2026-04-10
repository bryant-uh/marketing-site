"""
UniHop Shopify Data Export — READ-ONLY
Pulls pages, products, and blogs via Admin API and saves as JSON.
Run: python3 shopify_export.py
"""

import urllib.request, json, os, time

# ── Config ──────────────────────────────────────────────────────────
STORE = "unihop.myshopify.com"
TOKEN = "SHOPIFY_API_KEY_PLACEHOLDER"
API_VERSION = "2024-01"
BASE = f"https://{STORE}/admin/api/{API_VERSION}"
HEADERS = {
    "X-Shopify-Access-Token": TOKEN,
    "Content-Type": "application/json",
}
OUT_DIR = os.path.dirname(os.path.abspath(__file__))  # same folder as this script


def api_get(endpoint, params=None):
    """GET request with automatic pagination."""
    all_items = []
    url = f"{BASE}/{endpoint}"
    if params:
        url += "?" + "&".join(f"{k}={v}" for k, v in params.items())

    while url:
        req = urllib.request.Request(url, headers=HEADERS)
        resp = urllib.request.urlopen(req, timeout=30)
        data = json.loads(resp.read())

        # Shopify returns { "pages": [...] } or { "products": [...] } etc.
        key = list(data.keys())[0]
        all_items.extend(data[key])

        # Check for next page via Link header
        link = resp.headers.get("Link", "")
        url = None
        if 'rel="next"' in link:
            for part in link.split(","):
                if 'rel="next"' in part:
                    url = part.split("<")[1].split(">")[0]

        # Respect rate limits
        time.sleep(0.5)

    return all_items


def save(name, data):
    path = os.path.join(OUT_DIR, f"shopify_{name}.json")
    with open(path, "w") as f:
        json.dump(data, f, indent=2, default=str)
    print(f"  ✓ {name}: {len(data)} items → {path}")


def main():
    print("UniHop Shopify Export (read-only)\n")

    # 1. Shop info (sanity check)
    print("1. Testing connection...")
    req = urllib.request.Request(f"{BASE}/shop.json", headers=HEADERS)
    resp = urllib.request.urlopen(req, timeout=15)
    shop = json.loads(resp.read())["shop"]
    print(f"  ✓ Connected to: {shop['name']} ({shop['domain']})\n")

    # 2. Pages — title, handle, body_html, published_at, updated_at
    print("2. Fetching pages...")
    pages = api_get("pages.json", {"limit": "250"})
    save("pages", pages)

    # 3. Products — title, handle, body_html, tags, status, variants, images
    print("\n3. Fetching products...")
    products = api_get("products.json", {"limit": "250", "status": "active"})
    save("products_active", products)

    products_draft = api_get("products.json", {"limit": "250", "status": "draft"})
    save("products_draft", products_draft)

    # 4. Blogs & Articles
    print("\n4. Fetching blogs & articles...")
    blogs = api_get("blogs.json")
    save("blogs", blogs)
    all_articles = []
    for blog in blogs:
        articles = api_get(f"blogs/{blog['id']}/articles.json", {"limit": "250"})
        all_articles.extend(articles)
    save("articles", all_articles)

    # 5. Redirects
    print("\n5. Fetching redirects...")
    redirects = api_get("redirects.json", {"limit": "250"})
    save("redirects", redirects)

    # 6. Collections (custom + smart)
    print("\n6. Fetching collections...")
    custom = api_get("custom_collections.json", {"limit": "250"})
    smart = api_get("smart_collections.json", {"limit": "250"})
    save("collections_custom", custom)
    save("collections_smart", smart)

    # 7. Metaobjects / Themes (for SEO meta tags)
    print("\n7. Fetching themes list...")
    themes = api_get("themes.json")
    save("themes", themes)

    print("\n✅ Done! All files saved to:", OUT_DIR)
    print("\nNext step: share this folder with Claude for analysis.")


if __name__ == "__main__":
    main()

"""
UniHop Shopify Cleanup Script
Reads the action plan spreadsheet and executes approved automated changes.

Usage:
  python3 shopify_cleanup.py --dry-run          # Preview what would happen (SAFE)
  python3 shopify_cleanup.py --execute pages     # Unpublish flagged pages
  python3 shopify_cleanup.py --execute products  # Draft flagged products + noindex option sets
  python3 shopify_cleanup.py --execute all       # Execute all automated actions

The script reads UniHop_Shopify_Cleanup_Actions.xlsx for the action plan.
Only rows marked "AUTOMATED" in the Execution column will be touched.
"""

import json, urllib.request, time, sys, os
from openpyxl import load_workbook

# ── Config ──
STORE = "unihop.myshopify.com"
TOKEN = "SHOPIFY_API_KEY_PLACEHOLDER"
API_VERSION = "2024-01"
BASE = f"https://{STORE}/admin/api/{API_VERSION}"
HEADERS = {
    "X-Shopify-Access-Token": TOKEN,
    "Content-Type": "application/json",
}

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SPREADSHEET = os.path.join(SCRIPT_DIR, "UniHop_Shopify_Cleanup_Actions.xlsx")

# ── API helpers ──
def api_put(endpoint, data):
    url = f"{BASE}/{endpoint}"
    payload = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(url, data=payload, headers=HEADERS, method="PUT")
    resp = urllib.request.urlopen(req, timeout=30)
    return json.loads(resp.read())

def api_post(endpoint, data):
    url = f"{BASE}/{endpoint}"
    payload = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(url, data=payload, headers=HEADERS, method="POST")
    resp = urllib.request.urlopen(req, timeout=30)
    return json.loads(resp.read())


def load_page_actions():
    """Load page actions from spreadsheet."""
    wb = load_workbook(SPREADSHEET, data_only=True)
    ws = wb["Pages — Actions"]
    actions = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is None:
            continue
        page_id, handle, title, url, cat, wc, pub, action, execution, notes = row[:10]
        if execution == "AUTOMATED":
            actions.append({
                "id": page_id,
                "handle": handle,
                "title": title,
                "action": action,
                "category": cat,
            })
    return actions


def load_product_actions():
    """Load product actions from spreadsheet."""
    wb = load_workbook(SPREADSHEET, data_only=True)
    ws = wb["Products — Actions"]
    actions = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is None:
            continue
        prod_id, handle, title, url, cat, ptype, tags, wc, imgs, pub, action, execution, notes = row[:13]
        if execution == "AUTOMATED":
            actions.append({
                "id": prod_id,
                "handle": handle,
                "title": title,
                "action": action,
                "category": cat,
            })
    return actions


def unpublish_page(page_id, dry_run=True):
    """Unpublish a page by setting published=false."""
    if dry_run:
        return True
    try:
        api_put(f"pages/{page_id}.json", {"page": {"id": page_id, "published": False}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def draft_product(product_id, dry_run=True):
    """Set a product to draft status."""
    if dry_run:
        return True
    try:
        api_put(f"products/{product_id}.json", {"product": {"id": product_id, "status": "draft"}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def noindex_product(product_id, dry_run=True):
    """Add noindex metafield to a product (for option sets)."""
    if dry_run:
        return True
    try:
        api_post(f"products/{product_id}/metafields.json", {
            "metafield": {
                "namespace": "seo",
                "key": "hidden",
                "value": "1",
                "type": "number_integer"
            }
        })
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def run_pages(dry_run=True):
    """Execute page cleanup actions."""
    actions = load_page_actions()
    unpublish = [a for a in actions if a["action"] == "Unpublish"]

    print(f"\n{'DRY RUN — ' if dry_run else ''}PAGES: {len(unpublish)} to unpublish")
    print("-" * 60)

    success = 0
    failed = 0
    for i, a in enumerate(unpublish, 1):
        status = "WOULD unpublish" if dry_run else "Unpublishing"
        print(f"  [{i}/{len(unpublish)}] {status}: /pages/{a['handle']} ({a['category']})")
        if unpublish_page(a["id"], dry_run):
            success += 1
        else:
            failed += 1
        if not dry_run:
            time.sleep(0.5)  # Rate limit

    print(f"\n  {'Would process' if dry_run else 'Processed'}: {success} succeeded, {failed} failed")
    return success, failed


def run_products(dry_run=True):
    """Execute product cleanup actions."""
    actions = load_product_actions()
    to_draft = [a for a in actions if a["action"] == "Set to Draft"]
    to_noindex = [a for a in actions if a["action"] == "Noindex via Metafield"]

    print(f"\n{'DRY RUN — ' if dry_run else ''}PRODUCTS: {len(to_draft)} to draft, {len(to_noindex)} to noindex")
    print("-" * 60)

    success = 0
    failed = 0

    for i, a in enumerate(to_draft, 1):
        status = "WOULD draft" if dry_run else "Drafting"
        print(f"  [{i}/{len(to_draft)}] {status}: /products/{a['handle']}")
        if draft_product(a["id"], dry_run):
            success += 1
        else:
            failed += 1
        if not dry_run:
            time.sleep(0.5)

    for i, a in enumerate(to_noindex, 1):
        status = "WOULD noindex" if dry_run else "Noindexing"
        print(f"  [{i}/{len(to_noindex)}] {status}: /products/{a['handle']} (Option Set)")
        if noindex_product(a["id"], dry_run):
            success += 1
        else:
            failed += 1
        if not dry_run:
            time.sleep(0.5)

    print(f"\n  {'Would process' if dry_run else 'Processed'}: {success} succeeded, {failed} failed")
    return success, failed


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return

    if not os.path.exists(SPREADSHEET):
        print(f"ERROR: Spreadsheet not found at {SPREADSHEET}")
        print("Run the analysis first to generate it.")
        return

    mode = sys.argv[1]

    if mode == "--dry-run":
        print("=" * 60)
        print("DRY RUN — No changes will be made")
        print("=" * 60)
        run_pages(dry_run=True)
        run_products(dry_run=True)

    elif mode == "--execute":
        target = sys.argv[2] if len(sys.argv) > 2 else "all"
        print("=" * 60)
        print(f"EXECUTING CHANGES — target: {target}")
        print("=" * 60)
        print("\n⚠️  This will modify your Shopify store. Press Ctrl+C within 5 seconds to cancel.")
        time.sleep(5)

        if target in ("pages", "all"):
            run_pages(dry_run=False)
        if target in ("products", "all"):
            run_products(dry_run=False)

        print("\n✅ Done! Changes have been applied to your Shopify store.")

    else:
        print(f"Unknown mode: {mode}")
        print(__doc__)


if __name__ == "__main__":
    main()

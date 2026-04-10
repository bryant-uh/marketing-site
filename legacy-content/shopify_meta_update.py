"""
UniHop Shopify Meta Title & Description Updater
Updates ONLY meta titles and meta descriptions via the Shopify metafields API.
Does NOT touch body_html, templates, Fillout forms, or page structure.

Usage:
  python3 shopify_meta_update.py --dry-run              # Preview all changes (SAFE)
  python3 shopify_meta_update.py --execute pages         # Push page meta updates
  python3 shopify_meta_update.py --execute products      # Push product meta updates
  python3 shopify_meta_update.py --execute unpublish     # Unpublish flagged pages
  python3 shopify_meta_update.py --execute draft         # Draft flagged products
  python3 shopify_meta_update.py --execute noindex       # Noindex option-set products
  python3 shopify_meta_update.py --execute all           # Execute everything

Reads from: UniHop_Shopify_Meta_Updates.xlsx
Only rows with Execution='AUTOMATED' are processed.
"""

import json, urllib.request, time, sys, os
from openpyxl import load_workbook

STORE = "unihop.myshopify.com"
TOKEN = "SHOPIFY_API_KEY_PLACEHOLDER"
API_VERSION = "2024-01"
BASE = f"https://{STORE}/admin/api/{API_VERSION}"
HEADERS = {"X-Shopify-Access-Token": TOKEN, "Content-Type": "application/json"}
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SPREADSHEET = os.path.join(SCRIPT_DIR, "UniHop_Shopify_Meta_Updates.xlsx")


def api_put(endpoint, data):
    url = f"{BASE}/{endpoint}"
    req = urllib.request.Request(url, data=json.dumps(data).encode("utf-8"), headers=HEADERS, method="PUT")
    return json.loads(urllib.request.urlopen(req, timeout=30).read())

def api_post(endpoint, data):
    url = f"{BASE}/{endpoint}"
    req = urllib.request.Request(url, data=json.dumps(data).encode("utf-8"), headers=HEADERS, method="POST")
    return json.loads(urllib.request.urlopen(req, timeout=30).read())


def load_page_rows():
    wb = load_workbook(SPREADSHEET, data_only=True)
    ws = wb["Pages — Meta Updates"]
    rows = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is None: continue
        rows.append({
            "id": row[0], "handle": row[1], "title": row[2], "category": row[4],
            "action": row[9], "execution": row[10],
            "new_meta_title": row[11] or "", "new_meta_desc": row[13] or "",
        })
    return rows

def load_product_rows():
    wb = load_workbook(SPREADSHEET, data_only=True)
    ws = wb["Products — Meta Updates"]
    rows = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is None: continue
        rows.append({
            "id": row[0], "handle": row[1], "title": row[2], "category": row[4],
            "action": row[12], "execution": row[13],
            "new_meta_title": row[14] or "", "new_meta_desc": row[16] or "",
        })
    return rows


def set_page_meta(page_id, meta_title, meta_desc, dry_run=True):
    """Set meta title and description for a page via metafields."""
    if dry_run: return True
    try:
        metafields = []
        if meta_title:
            metafields.append({
                "namespace": "global", "key": "title_tag",
                "value": meta_title, "type": "single_line_text_field"
            })
        if meta_desc:
            metafields.append({
                "namespace": "global", "key": "description_tag",
                "value": meta_desc, "type": "single_line_text_field"
            })
        if metafields:
            api_put(f"pages/{page_id}.json", {"page": {"id": page_id, "metafields": metafields}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False

def set_product_meta(product_id, meta_title, meta_desc, dry_run=True):
    """Set meta title and description for a product via metafields."""
    if dry_run: return True
    try:
        metafields = []
        if meta_title:
            metafields.append({
                "namespace": "global", "key": "title_tag",
                "value": meta_title, "type": "single_line_text_field"
            })
        if meta_desc:
            metafields.append({
                "namespace": "global", "key": "description_tag",
                "value": meta_desc, "type": "single_line_text_field"
            })
        if metafields:
            api_put(f"products/{product_id}.json", {"product": {"id": product_id, "metafields": metafields}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False

def unpublish_page(page_id, dry_run=True):
    if dry_run: return True
    try:
        api_put(f"pages/{page_id}.json", {"page": {"id": page_id, "published": False}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False

def draft_product(product_id, dry_run=True):
    if dry_run: return True
    try:
        api_put(f"products/{product_id}.json", {"product": {"id": product_id, "status": "draft"}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False

def noindex_product(product_id, dry_run=True):
    if dry_run: return True
    try:
        api_post(f"products/{product_id}/metafields.json", {
            "metafield": {"namespace": "seo", "key": "hidden", "value": "1", "type": "number_integer"}
        })
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def run_page_meta(dry_run=True):
    rows = load_page_rows()
    updates = [r for r in rows if r["action"] == "Update Meta" and r["execution"] == "AUTOMATED"
               and (r["new_meta_title"] or r["new_meta_desc"])]
    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}PAGE META UPDATES: {len(updates)} pages")
    print("-" * 70)
    ok = fail = 0
    for i, r in enumerate(updates, 1):
        status = "WOULD update" if dry_run else "Updating"
        print(f"  [{i}/{len(updates)}] {status}: /pages/{r['handle']} — \"{r['new_meta_title'][:50]}...\"")
        if set_page_meta(r["id"], r["new_meta_title"], r["new_meta_desc"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run: time.sleep(0.6)
    print(f"\n  Result: {ok} succeeded, {fail} failed")

def run_product_meta(dry_run=True):
    rows = load_product_rows()
    updates = [r for r in rows if r["action"] == "Update Meta" and r["execution"] == "AUTOMATED"
               and (r["new_meta_title"] or r["new_meta_desc"])]
    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}PRODUCT META UPDATES: {len(updates)} products")
    print("-" * 70)
    ok = fail = 0
    for i, r in enumerate(updates, 1):
        status = "WOULD update" if dry_run else "Updating"
        print(f"  [{i}/{len(updates)}] {status}: /products/{r['handle']} — \"{r['new_meta_title'][:50]}...\"")
        if set_product_meta(r["id"], r["new_meta_title"], r["new_meta_desc"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run: time.sleep(0.6)
    print(f"\n  Result: {ok} succeeded, {fail} failed")

def run_unpublish(dry_run=True):
    rows = load_page_rows()
    targets = [r for r in rows if r["action"] == "Unpublish" and r["execution"] == "AUTOMATED"]
    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}UNPUBLISH: {len(targets)} pages")
    print("-" * 70)
    ok = fail = 0
    for i, r in enumerate(targets, 1):
        status = "WOULD unpublish" if dry_run else "Unpublishing"
        print(f"  [{i}/{len(targets)}] {status}: /pages/{r['handle']} ({r['category']})")
        if unpublish_page(r["id"], dry_run): ok += 1
        else: fail += 1
        if not dry_run: time.sleep(0.5)
    print(f"\n  Result: {ok} succeeded, {fail} failed")

def run_draft(dry_run=True):
    rows = load_product_rows()
    targets = [r for r in rows if r["action"] == "Set to Draft" and r["execution"] == "AUTOMATED"]
    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}DRAFT: {len(targets)} products")
    print("-" * 70)
    ok = fail = 0
    for i, r in enumerate(targets, 1):
        status = "WOULD draft" if dry_run else "Drafting"
        print(f"  [{i}/{len(targets)}] {status}: /products/{r['handle']}")
        if draft_product(r["id"], dry_run): ok += 1
        else: fail += 1
        if not dry_run: time.sleep(0.5)
    print(f"\n  Result: {ok} succeeded, {fail} failed")

def run_noindex(dry_run=True):
    rows = load_product_rows()
    targets = [r for r in rows if r["action"] == "Noindex" and r["execution"] == "AUTOMATED"]
    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}NOINDEX: {len(targets)} products")
    print("-" * 70)
    ok = fail = 0
    for i, r in enumerate(targets, 1):
        status = "WOULD noindex" if dry_run else "Noindexing"
        print(f"  [{i}/{len(targets)}] {status}: /products/{r['handle']}")
        if noindex_product(r["id"], dry_run): ok += 1
        else: fail += 1
        if not dry_run: time.sleep(0.5)
    print(f"\n  Result: {ok} succeeded, {fail} failed")


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return
    if not os.path.exists(SPREADSHEET):
        print(f"ERROR: Spreadsheet not found at {SPREADSHEET}")
        return

    mode = sys.argv[1]
    if mode == "--dry-run":
        print("=" * 70)
        print("DRY RUN — No changes will be made")
        print("=" * 70)
        run_page_meta(True); run_product_meta(True)
        run_unpublish(True); run_draft(True); run_noindex(True)

    elif mode == "--execute":
        target = sys.argv[2] if len(sys.argv) > 2 else "all"
        print("=" * 70)
        print(f"EXECUTING — target: {target}")
        print("=" * 70)
        print("\n⚠️  This will modify your Shopify store. Ctrl+C within 5 seconds to cancel.")
        time.sleep(5)

        if target in ("pages", "all"): run_page_meta(False)
        if target in ("products", "all"): run_product_meta(False)
        if target in ("unpublish", "all"): run_unpublish(False)
        if target in ("draft", "all"): run_draft(False)
        if target in ("noindex", "all"): run_noindex(False)

        print("\n✅ Done! Check a few pages in your browser to verify.")
    else:
        print(f"Unknown mode: {mode}")
        print(__doc__)

if __name__ == "__main__":
    main()

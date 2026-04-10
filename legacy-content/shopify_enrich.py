"""
UniHop Shopify Enrichment Script
Reads the enrichment plan spreadsheet and pushes content to Shopify via Admin API.

Usage:
  python3 shopify_enrich.py --dry-run              # Preview all changes (SAFE)
  python3 shopify_enrich.py --execute pages         # Push page content + metadata
  python3 shopify_enrich.py --execute products      # Push product content + metadata
  python3 shopify_enrich.py --execute unpublish     # Unpublish flagged pages only
  python3 shopify_enrich.py --execute draft         # Draft flagged products only
  python3 shopify_enrich.py --execute noindex       # Noindex option-set products only
  python3 shopify_enrich.py --execute all           # Execute everything

Reads from: UniHop_Shopify_Enrichment_Plan.xlsx
Only rows with Execution='AUTOMATED' are touched.
You can edit the spreadsheet before running to customize any content.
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
SPREADSHEET = os.path.join(SCRIPT_DIR, "UniHop_Shopify_Enrichment_Plan.xlsx")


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


# ── Load spreadsheet data ──

def load_page_rows():
    wb = load_workbook(SPREADSHEET, data_only=True)
    ws = wb["Pages — Enrichment Plan"]
    rows = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is None:
            continue
        rows.append({
            "id": row[0],
            "handle": row[1],
            "title": row[2],
            "category": row[4],
            "action": row[11],
            "execution": row[12],
            "new_meta_title": row[13] or "",
            "new_meta_desc": row[14] or "",
            "new_body": row[15] or "",
        })
    return rows


def load_product_rows():
    wb = load_workbook(SPREADSHEET, data_only=True)
    ws = wb["Products — Enrichment Plan"]
    rows = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is None:
            continue
        rows.append({
            "id": row[0],
            "handle": row[1],
            "title": row[2],
            "category": row[4],
            "action": row[13],
            "execution": row[14],
            "new_meta_title": row[15] or "",
            "new_meta_desc": row[16] or "",
            "new_body": row[17] or "",
        })
    return rows


# ── Action handlers ──

def enrich_page(page_id, body_html, meta_title, meta_desc, dry_run=True):
    """Update a page's body_html and SEO metadata."""
    if dry_run:
        return True
    try:
        # Update body
        update = {"page": {"id": page_id}}
        if body_html:
            update["page"]["body_html"] = body_html
        api_put(f"pages/{page_id}.json", update)

        # Update meta title and description via metafields
        if meta_title:
            api_put(f"pages/{page_id}.json", {
                "page": {
                    "id": page_id,
                    "metafields": [{
                        "namespace": "global",
                        "key": "title_tag",
                        "value": meta_title,
                        "type": "single_line_text_field"
                    }]
                }
            })
        if meta_desc:
            api_put(f"pages/{page_id}.json", {
                "page": {
                    "id": page_id,
                    "metafields": [{
                        "namespace": "global",
                        "key": "description_tag",
                        "value": meta_desc,
                        "type": "single_line_text_field"
                    }]
                }
            })
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def enrich_product(product_id, body_html, meta_title, meta_desc, dry_run=True):
    """Update a product's body_html and SEO metadata."""
    if dry_run:
        return True
    try:
        update = {"product": {"id": product_id}}
        if body_html:
            update["product"]["body_html"] = body_html
        api_put(f"products/{product_id}.json", update)

        if meta_title:
            api_put(f"products/{product_id}.json", {
                "product": {
                    "id": product_id,
                    "metafields": [{
                        "namespace": "global",
                        "key": "title_tag",
                        "value": meta_title,
                        "type": "single_line_text_field"
                    }]
                }
            })
        if meta_desc:
            api_put(f"products/{product_id}.json", {
                "product": {
                    "id": product_id,
                    "metafields": [{
                        "namespace": "global",
                        "key": "description_tag",
                        "value": meta_desc,
                        "type": "single_line_text_field"
                    }]
                }
            })
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def unpublish_page(page_id, dry_run=True):
    if dry_run:
        return True
    try:
        api_put(f"pages/{page_id}.json", {"page": {"id": page_id, "published": False}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def draft_product(product_id, dry_run=True):
    if dry_run:
        return True
    try:
        api_put(f"products/{product_id}.json", {"product": {"id": product_id, "status": "draft"}})
        return True
    except Exception as e:
        print(f"    ERROR: {e}")
        return False


def noindex_product(product_id, dry_run=True):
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


# ── Execution functions ──

def run_page_enrichment(dry_run=True):
    rows = load_page_rows()
    enrich = [r for r in rows if r["action"] == "Enrich" and r["execution"] == "AUTOMATED"]

    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}PAGE ENRICHMENT: {len(enrich)} pages to enrich")
    print("-" * 70)

    ok = fail = 0
    for i, r in enumerate(enrich, 1):
        status = "WOULD enrich" if dry_run else "Enriching"
        body_wc = len(r["new_body"].split()) if r["new_body"] else 0
        print(f"  [{i}/{len(enrich)}] {status}: /pages/{r['handle']} ({r['category']}) — {body_wc} words")
        if enrich_page(r["id"], r["new_body"], r["new_meta_title"], r["new_meta_desc"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run:
            time.sleep(0.6)

    print(f"\n  Result: {ok} succeeded, {fail} failed")
    return ok, fail


def run_product_enrichment(dry_run=True):
    rows = load_product_rows()
    enrich = [r for r in rows if r["action"] == "Enrich" and r["execution"] == "AUTOMATED"]

    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}PRODUCT ENRICHMENT: {len(enrich)} products to enrich")
    print("-" * 70)

    ok = fail = 0
    for i, r in enumerate(enrich, 1):
        status = "WOULD enrich" if dry_run else "Enriching"
        body_wc = len(r["new_body"].split()) if r["new_body"] else 0
        print(f"  [{i}/{len(enrich)}] {status}: /products/{r['handle']} ({r['category']}) — {body_wc} words")
        if enrich_product(r["id"], r["new_body"], r["new_meta_title"], r["new_meta_desc"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run:
            time.sleep(0.6)

    print(f"\n  Result: {ok} succeeded, {fail} failed")
    return ok, fail


def run_unpublish(dry_run=True):
    rows = load_page_rows()
    to_unpub = [r for r in rows if r["action"] == "Unpublish" and r["execution"] == "AUTOMATED"]

    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}UNPUBLISH: {len(to_unpub)} pages")
    print("-" * 70)

    ok = fail = 0
    for i, r in enumerate(to_unpub, 1):
        status = "WOULD unpublish" if dry_run else "Unpublishing"
        print(f"  [{i}/{len(to_unpub)}] {status}: /pages/{r['handle']} ({r['category']})")
        if unpublish_page(r["id"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run:
            time.sleep(0.5)

    print(f"\n  Result: {ok} succeeded, {fail} failed")
    return ok, fail


def run_draft(dry_run=True):
    rows = load_product_rows()
    to_draft = [r for r in rows if r["action"] == "Set to Draft" and r["execution"] == "AUTOMATED"]

    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}DRAFT: {len(to_draft)} products")
    print("-" * 70)

    ok = fail = 0
    for i, r in enumerate(to_draft, 1):
        status = "WOULD draft" if dry_run else "Drafting"
        print(f"  [{i}/{len(to_draft)}] {status}: /products/{r['handle']}")
        if draft_product(r["id"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run:
            time.sleep(0.5)

    print(f"\n  Result: {ok} succeeded, {fail} failed")
    return ok, fail


def run_noindex(dry_run=True):
    rows = load_product_rows()
    to_noindex = [r for r in rows if r["action"] == "Noindex" and r["execution"] == "AUTOMATED"]

    label = "DRY RUN — " if dry_run else ""
    print(f"\n{label}NOINDEX: {len(to_noindex)} products")
    print("-" * 70)

    ok = fail = 0
    for i, r in enumerate(to_noindex, 1):
        status = "WOULD noindex" if dry_run else "Noindexing"
        print(f"  [{i}/{len(to_noindex)}] {status}: /products/{r['handle']} (Option Set)")
        if noindex_product(r["id"], dry_run):
            ok += 1
        else:
            fail += 1
        if not dry_run:
            time.sleep(0.5)

    print(f"\n  Result: {ok} succeeded, {fail} failed")
    return ok, fail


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
        print("DRY RUN — No changes will be made to Shopify")
        print("=" * 70)
        run_page_enrichment(dry_run=True)
        run_product_enrichment(dry_run=True)
        run_unpublish(dry_run=True)
        run_draft(dry_run=True)
        run_noindex(dry_run=True)

    elif mode == "--execute":
        target = sys.argv[2] if len(sys.argv) > 2 else "all"

        print("=" * 70)
        print(f"EXECUTING — target: {target}")
        print("=" * 70)
        print("\n⚠️  This will modify your Shopify store.")
        print("Press Ctrl+C within 5 seconds to cancel...")
        time.sleep(5)

        if target in ("pages", "all"):
            run_page_enrichment(dry_run=False)
        if target in ("products", "all"):
            run_product_enrichment(dry_run=False)
        if target in ("unpublish", "all"):
            run_unpublish(dry_run=False)
        if target in ("draft", "all"):
            run_draft(dry_run=False)
        if target in ("noindex", "all"):
            run_noindex(dry_run=False)

        print("\n✅ Done! Changes applied to Shopify.")
        print("Tip: Check a few pages in your browser to verify the content looks good.")

    else:
        print(f"Unknown mode: {mode}")
        print(__doc__)


if __name__ == "__main__":
    main()

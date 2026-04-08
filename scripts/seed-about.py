"""
Seed the About Page global in Payload CMS.

Usage:
  python scripts/seed-about.py

Prerequisites:
  - npm run dev is running (default: http://localhost:3000)
  - You have created an admin user in Payload

The script will prompt for your admin email + password, then POST the
pre-written About page content to the Payload REST API.
"""

import json
import sys
import getpass
import urllib.request
import urllib.error

BASE_URL = "http://localhost:3000"

ABOUT_DATA = {
    "hero": {
        "headline": "Delivery, Managed.",
        "subheadline": "UniHop is a monitored last-mile delivery service for businesses that need more than just a courier app.",
        "ctaText": "See How It Works",
        "ctaLink": "/business/how-it-works",
    },
    "missionStatement": "We believe every local business deserves a delivery partner that actually shows up.",
    "story": (
        "UniHop was founded in 2021 with a simple belief: local businesses deserve a delivery partner "
        "that actually shows up — not just a driver who might, and not just a courier app with no accountability.\n\n"
        "From the beginning, UniHop built delivery management around human oversight. While automated platforms "
        "match a driver and hope for the best, UniHop's dispatch team monitors every delivery in real time. "
        "When a driver runs late, a pickup is missed, or a delivery needs special attention, we're already on it "
        "— before your customer knows there was a problem.\n\n"
        "Today, UniHop serves businesses across all 50 states — from restaurants and retailers to healthcare "
        "providers and law firms. We deliver everything from restaurant orders and retail packages to legal "
        "documents, catering setups, and medical supplies. However your business delivers, we can handle it."
    ),
    "howItWorks": {
        "headline": "Monitored Delivery — Not Just a Courier App",
        "steps": [
            {
                "stepNumber": 1,
                "title": "You place an order",
                "description": "Request delivery via our platform, API, or Shopify integration — ASAP or scheduled.",
            },
            {
                "stepNumber": 2,
                "title": "We dispatch and monitor",
                "description": "Our dispatch team selects the best driver for the job and watches the delivery in real time from pickup to drop-off.",
            },
            {
                "stepNumber": 3,
                "title": "We step in when needed",
                "description": "If something goes wrong, we catch it and fix it — before your customer knows there was an issue.",
            },
            {
                "stepNumber": 4,
                "title": "You get confirmation",
                "description": "GPS tracking, SMS updates, and delivery photos so you always know the status.",
            },
        ],
    },
    "values": [
        {
            "title": "Reliability over promises",
            "description": "We track every delivery and intervene when things go sideways — so your customer experience doesn't depend on luck.",
            "icon": "ShieldCheck",
        },
        {
            "title": "Transparency at every step",
            "description": "Real-time GPS, SMS updates, and delivery photos. No guessing, no \"it's on the way.\"",
            "icon": "Eye",
        },
        {
            "title": "Operational respect",
            "description": "We know delivery is a reflection of your business. We treat every order like it matters — because to your customers, it does.",
            "icon": "Award",
        },
        {
            "title": "Flexibility by design",
            "description": "Standard, scheduled, special handling, bulk routes — delivery works differently for every business, and we're built for all of it.",
            "icon": "Settings",
        },
    ],
    "stats": [
        {"value": "4.98/5", "label": "Customer Rating"},
        {"value": "2021", "label": "Founded"},
        {"value": "All 50 States", "label": "US Coverage"},
        {"value": "5 AM–Midnight", "label": "Dispatch Hours, 7 Days"},
    ],
    "finalCta": {
        "headline": "Ready to simplify your delivery operation?",
        "subheadline": "Get a free quote in minutes. No contracts, no minimums.",
        "ctaText": "Get a Free Quote",
        "ctaLink": "/business/contact",
    },
    "seo": {
        "metaTitle": "About UniHop — Monitored Last-Mile Delivery",
        "metaDescription": "UniHop is a monitored last-mile delivery service for local businesses. Founded in 2021. Available in all 50 states. 4.98/5 customer rating.",
    },
}


def post(url, data, headers=None):
    body = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(url, data=body, headers=headers or {}, method="POST")
    req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req) as resp:
            return json.loads(resp.read().decode("utf-8")), resp.status
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8")
        return json.loads(body) if body else {}, e.code


def patch(url, data, headers=None):
    body = json.dumps(data).encode("utf-8")
    req = urllib.request.Request(url, data=body, headers=headers or {}, method="PATCH")
    req.add_header("Content-Type", "application/json")
    if headers:
        for k, v in headers.items():
            req.add_header(k, v)
    try:
        with urllib.request.urlopen(req) as resp:
            return json.loads(resp.read().decode("utf-8")), resp.status
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8")
        return json.loads(body) if body else {}, e.code


def main():
    print("=== UniHop About Page Seed ===\n")
    email = input("Payload admin email: ").strip()
    password = getpass.getpass("Payload admin password: ")

    # Login
    print("\nLogging in...")
    resp, status = post(f"{BASE_URL}/api/users/login", {"email": email, "password": password})
    if status != 200 or "token" not in resp:
        print(f"Login failed (HTTP {status}): {resp.get('errors') or resp.get('message') or resp}")
        sys.exit(1)

    token = resp["token"]
    headers = {"Authorization": f"JWT {token}"}
    print("Logged in.\n")

    # Seed the About Page global
    print("Seeding About Page global...")
    resp, status = patch(f"{BASE_URL}/api/globals/about-page", ABOUT_DATA, headers=headers)

    if status in (200, 201):
        print(f"✓ About Page seeded successfully (HTTP {status})")
        print("\nVisit your site at http://localhost:3000/about to see the result.")
        print("You can edit the content anytime at http://localhost:3000/admin/globals/about-page")
    else:
        print(f"✗ Failed (HTTP {status}):")
        print(json.dumps(resp, indent=2))
        sys.exit(1)


if __name__ == "__main__":
    main()

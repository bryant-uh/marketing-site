"""
Seed the Contact / Quote Request Form in Payload CMS.

This creates a form titled "Contact Form" in the `forms` collection.
The form is used by /contact#quote-form to let prospects request a quote.
On submit, Payload sends a confirmation email to the prospect and a
notification to the sales inbox.

Usage:
  python scripts/seed-contact-form.py

Prerequisites:
  - npm run dev is running (default: http://localhost:3000)
  - You have created an admin user in Payload

The script checks whether the form already exists before creating it,
so it's safe to run more than once.
"""

import json
import sys
import getpass
import urllib.request
import urllib.error

BASE_URL = "http://localhost:3000"

# ---------------------------------------------------------------------------
# Form definition
# ---------------------------------------------------------------------------

FORM_DATA = {
    "title": "Contact Form",
    "fields": [
        {
            "blockType": "text",
            "name": "fullName",
            "label": "Your Name",
            "required": True,
            "width": 50,
        },
        {
            "blockType": "email",
            "name": "email",
            "label": "Work Email",
            "required": True,
            "width": 50,
        },
        {
            "blockType": "text",
            "name": "phone",
            "label": "Phone Number",
            "required": False,
            "width": 50,
        },
        {
            "blockType": "text",
            "name": "businessName",
            "label": "Business Name",
            "required": True,
            "width": 50,
        },
        {
            "blockType": "select",
            "name": "businessType",
            "label": "Business Type",
            "required": False,
            "width": 50,
            "options": [
                {"label": "Restaurant / Food Service", "value": "restaurant"},
                {"label": "Retail", "value": "retail"},
                {"label": "Florist / Floral", "value": "floral"},
                {"label": "Bakery / Cafe", "value": "bakery"},
                {"label": "Catering", "value": "catering"},
                {"label": "Pharmacy / Healthcare", "value": "healthcare"},
                {"label": "Grocery / Meal Prep", "value": "grocery"},
                {"label": "Legal / Professional Services", "value": "legal"},
                {"label": "E-commerce / Retail", "value": "ecommerce"},
                {"label": "Other", "value": "other"},
            ],
        },
        {
            "blockType": "select",
            "name": "deliveryVolume",
            "label": "Estimated Monthly Deliveries",
            "required": False,
            "width": 50,
            "options": [
                {"label": "Under 50", "value": "under-50"},
                {"label": "50–200", "value": "50-200"},
                {"label": "200–500", "value": "200-500"},
                {"label": "500–2,000", "value": "500-2000"},
                {"label": "2,000+", "value": "2000-plus"},
            ],
        },
        {
            "blockType": "textarea",
            "name": "message",
            "label": "Tell us about your delivery needs",
            "required": False,
            "width": 100,
        },
    ],
    "submitButtonLabel": "Request a Quote",
    "confirmationType": "message",
    "confirmationMessage": {
        "root": {
            "children": [
                {
                    "children": [
                        {
                            "detail": 0,
                            "format": 0,
                            "mode": "normal",
                            "style": "",
                            "text": "Thanks — we'll be in touch within one business day. In the meantime, you can create an account and start sending orders right away.",
                            "type": "text",
                            "version": 1,
                        }
                    ],
                    "direction": "ltr",
                    "format": "",
                    "indent": 0,
                    "type": "paragraph",
                    "version": 1,
                }
            ],
            "direction": "ltr",
            "format": "",
            "indent": 0,
            "type": "root",
            "version": 1,
        }
    },
    "emails": [
        {
            "emailTo": "sales@unihop.app",
            "emailFrom": "noreply@unihop.app",
            "subject": "New Quote Request: {{fullName}} from {{businessName}}",
            "message": {
                "root": {
                    "children": [
                        {
                            "children": [
                                {
                                    "text": "Name: {{fullName}}\nEmail: {{email}}\nPhone: {{phone}}\nBusiness: {{businessName}}\nType: {{businessType}}\nVolume: {{deliveryVolume}}\n\nMessage:\n{{message}}",
                                    "type": "text",
                                    "version": 1,
                                }
                            ],
                            "type": "paragraph",
                            "version": 1,
                        }
                    ],
                    "type": "root",
                    "version": 1,
                }
            },
            "replyTo": "{{email}}",
        },
        {
            "emailTo": "{{email}}",
            "emailFrom": "noreply@unihop.app",
            "subject": "We got your quote request — UniHop",
            "message": {
                "root": {
                    "children": [
                        {
                            "children": [
                                {
                                    "text": "Hi {{fullName}},\n\nThanks for reaching out. We'll review your delivery needs and get back to you within one business day.\n\nIn the meantime, you can create a free account at portal.unihop.app/register and start sending orders right away.\n\n— The UniHop Team",
                                    "type": "text",
                                    "version": 1,
                                }
                            ],
                            "type": "paragraph",
                            "version": 1,
                        }
                    ],
                    "type": "root",
                    "version": 1,
                }
            },
        },
    ],
}

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def api(method: str, path: str, data=None, token: str | None = None):
    url = BASE_URL + path
    body = json.dumps(data).encode() if data else None
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = f"JWT {token}"
    req = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req) as resp:
            return json.loads(resp.read())
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        print(f"HTTP {e.code} on {method} {path}: {body[:400]}")
        sys.exit(1)


def login(email: str, password: str) -> str:
    resp = api("POST", "/api/users/login", {"email": email, "password": password})
    token = resp.get("token")
    if not token:
        print("Login failed — check credentials.")
        sys.exit(1)
    print("Logged in.")
    return token


def form_exists(token: str) -> bool:
    resp = api("GET", "/api/forms?where[title][equals]=Contact%20Form&limit=1", token=token)
    return (resp.get("totalDocs") or 0) > 0


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------


def main():
    print("=== UniHop — Seed Contact Form ===\n")
    email = input("Payload admin email: ").strip()
    password = getpass.getpass("Password: ")

    token = login(email, password)

    if form_exists(token):
        print('\n✅ A form titled "Contact Form" already exists. Nothing to do.')
        return

    print("\nCreating Contact Form...")
    resp = api("POST", "/api/forms", FORM_DATA, token=token)
    form_id = resp.get("doc", {}).get("id") or resp.get("id")
    if form_id:
        print(f"✅ Contact Form created (id: {form_id})")
        print(
            "\nNext: the form will appear automatically at /contact#quote-form once the page reloads.\n"
            "Make sure SMTP is configured in your Payload env vars for email notifications:\n"
            "  SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS"
        )
    else:
        print("Unexpected response:", json.dumps(resp, indent=2))


if __name__ == "__main__":
    main()

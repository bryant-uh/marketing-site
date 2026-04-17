#!/usr/bin/env python3
"""
Generate Phase 1 content-audit deliverables for UniHop's existing Payload content.

Outputs:
  - content/payload_city_pages_phase1_audit_updates.json
  - content/payload_industry_pages_phase1_audit_updates.json
  - content/payload_comparison_pages_phase1_audit_updates.json
  - content/payload_about_page_phase1_update.json
  - guides/PHASE1_CONTENT_AUDIT.md
  - content/phase1_page_image_sources.json
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "content"
GUIDES_DIR = ROOT / "guides"


DELIVERY_TYPES = [
    {
        "title": "Restaurant & Catering",
        "description": "Standard delivery works well for everyday restaurant orders. For catering, Special Handling assigns a dedicated driver from pickup through delivery.",
        "icon": "utensils",
    },
    {
        "title": "Retail & E-Commerce",
        "description": "Same-day delivery for local retail orders with GPS tracking, status updates, and delivery confirmation.",
        "icon": "shopping-bag",
    },
    {
        "title": "Floral & Gifts",
        "description": "Presentation-sensitive deliveries handled with care, with Special Handling available for fragile or time-specific orders.",
        "icon": "flower",
    },
    {
        "title": "Large Item & Furniture",
        "description": "SUVs, pickup trucks, cargo vans, and box trucks available when the job needs more than a sedan.",
        "icon": "truck",
    },
]


def city_why(city_name: str) -> dict:
    return {
        "headline": f"Why {city_name} Businesses Choose UniHop",
        "points": [
            {
                "title": "Every Delivery Is Monitored",
                "description": "A dispatch team watches each order from pickup to drop-off from 5 AM to midnight, seven days a week, and steps in when something needs attention.",
                "icon": "eye",
            },
            {
                "title": "No Contracts or Minimums",
                "description": "Use UniHop when delivery makes sense for your operation, whether that is daily volume, overflow coverage, or a new same-day offering.",
                "icon": "file-check",
            },
            {
                "title": "Your Brand Stays Front and Center",
                "description": "Customers see your business name on the tracking link and in delivery updates instead of being pushed into a marketplace relationship.",
                "icon": "palette",
            },
            {
                "title": "Multiple Delivery Styles",
                "description": "Choose the delivery style that fits the order, from standard courier coverage to Special Handling, routed schedules, and oversize vehicles.",
                "icon": "truck",
            },
        ],
    }


CITIES = [
    {
        "city": "Baton Rouge",
        "state": "Louisiana",
        "abbr": "LA",
        "slug": "baton-rouge-louisiana",
        "hook": "Baton Rouge businesses juggle campus demand, government offices, and long suburban routes in the same day.",
        "detail_a": "Mid City",
        "detail_b": "Perkins Road",
        "detail_c": "downtown near the Capitol",
        "corridor": "I-10, I-12, and Airline Highway",
        "areas": "Denham Springs, Gonzales, Zachary, Central, and Baker",
        "use_cases": "restaurants, retail shops, florists, caterers, and furniture stores",
    },
    {
        "city": "San Francisco",
        "state": "California",
        "abbr": "CA",
        "slug": "san-francisco-california",
        "hook": "San Francisco deliveries have to move through dense neighborhoods, steep streets, and narrow service windows.",
        "detail_a": "SoMa",
        "detail_b": "the Mission",
        "detail_c": "the Financial District",
        "corridor": "US-101, I-80, and the Bay Bridge approaches",
        "areas": "Daly City, South San Francisco, Oakland, and Berkeley",
        "use_cases": "restaurants, retailers, floral shops, meal prep brands, and pharmacy operators",
    },
    {
        "city": "Chicago",
        "state": "Illinois",
        "abbr": "IL",
        "slug": "chicago-illinois",
        "hook": "Chicago businesses need delivery that can handle dense downtown traffic and broad neighborhood coverage.",
        "detail_a": "the Loop",
        "detail_b": "River North",
        "detail_c": "the West Loop",
        "corridor": "I-90/I-94, Lake Shore Drive, and the near-west corridor",
        "areas": "Evanston, Oak Park, Skokie, and nearby inner-ring suburbs",
        "use_cases": "restaurants, retailers, florists, pharmacies, and furniture companies",
    },
    {
        "city": "Miami",
        "state": "Florida",
        "abbr": "FL",
        "slug": "miami-florida",
        "hook": "Miami deliveries often mean crossing busy commercial districts, causeways, and wide suburban service areas.",
        "detail_a": "Brickell",
        "detail_b": "Wynwood",
        "detail_c": "Miami Beach",
        "corridor": "I-95, the Dolphin Expressway, and east-west connector routes",
        "areas": "Coral Gables, Doral, Hialeah, and Aventura",
        "use_cases": "restaurants, retail brands, floral shops, caterers, and grocery operators",
    },
    {
        "city": "Las Vegas",
        "state": "Nevada",
        "abbr": "NV",
        "slug": "las-vegas-nevada",
        "hook": "Las Vegas delivery volume swings between the Strip, downtown, and fast-growing suburban neighborhoods.",
        "detail_a": "the Strip",
        "detail_b": "Downtown Las Vegas",
        "detail_c": "Summerlin",
        "corridor": "I-15, US-95, and major resort-area connectors",
        "areas": "Henderson, North Las Vegas, Spring Valley, and Paradise",
        "use_cases": "restaurants, floral studios, retail stores, caterers, and event-driven businesses",
    },
    {
        "city": "Tampa",
        "state": "Florida",
        "abbr": "FL",
        "slug": "tampa-florida",
        "hook": "Tampa businesses need delivery that can move between the urban core, bridges, and spread-out suburbs without losing visibility.",
        "detail_a": "Downtown Tampa",
        "detail_b": "Ybor City",
        "detail_c": "Westshore",
        "corridor": "I-275, the Selmon Expressway, and bridge traffic across the bay",
        "areas": "St. Petersburg, Brandon, Clearwater, and Wesley Chapel",
        "use_cases": "restaurants, retailers, grocers, florists, and furniture stores",
    },
    {
        "city": "Houston",
        "state": "Texas",
        "abbr": "TX",
        "slug": "houston-texas",
        "hook": "Houston delivery is a coverage problem as much as a speed problem because the market is so spread out.",
        "detail_a": "Downtown Houston",
        "detail_b": "the Galleria",
        "detail_c": "the Texas Medical Center",
        "corridor": "I-10, I-45, US-59, and Beltway 8",
        "areas": "Sugar Land, Katy, Pearland, and The Woodlands",
        "use_cases": "restaurants, retail chains, pharmacies, caterers, and furniture businesses",
    },
    {
        "city": "Atlanta",
        "state": "Georgia",
        "abbr": "GA",
        "slug": "atlanta-georgia",
        "hook": "Atlanta businesses need delivery that can stay accountable even when traffic turns a short route into a long one.",
        "detail_a": "Midtown",
        "detail_b": "Buckhead",
        "detail_c": "Downtown Atlanta",
        "corridor": "I-75, I-85, I-285, and major north-south commuter routes",
        "areas": "Sandy Springs, Decatur, Brookhaven, and Marietta",
        "use_cases": "restaurants, retailers, florists, caterers, and grocery brands",
    },
    {
        "city": "New York",
        "state": "New York",
        "abbr": "NY",
        "slug": "new-york-new-york",
        "hook": "New York delivery depends on tight scheduling, borough-to-borough coordination, and clear communication after pickup.",
        "detail_a": "Midtown Manhattan",
        "detail_b": "Brooklyn",
        "detail_c": "Queens",
        "corridor": "the FDR, the BQE, and core crosstown routes",
        "areas": "Long Island City, Williamsburg, Lower Manhattan, Jersey City, and Hoboken",
        "use_cases": "restaurants, retail brands, florists, pharmacies, and specialty grocery operators",
    },
    {
        "city": "Denver",
        "state": "Colorado",
        "abbr": "CO",
        "slug": "denver-colorado",
        "hook": "Denver businesses need delivery that can cover both the urban core and fast-growing front-range suburbs.",
        "detail_a": "LoDo",
        "detail_b": "RiNo",
        "detail_c": "Cherry Creek",
        "corridor": "I-25, I-70, and key east-west commuter routes",
        "areas": "Aurora, Lakewood, Englewood, and Westminster",
        "use_cases": "restaurants, retailers, florists, meal prep operators, and furniture businesses",
    },
    {
        "city": "Philadelphia",
        "state": "Pennsylvania",
        "abbr": "PA",
        "slug": "philadelphia-pennsylvania",
        "hook": "Philadelphia businesses need delivery that can stay reliable across dense city routes and nearby suburban stops.",
        "detail_a": "Center City",
        "detail_b": "University City",
        "detail_c": "Fishtown",
        "corridor": "I-76, I-95, and the Schuylkill corridor",
        "areas": "King of Prussia, the Main Line, South Jersey, and nearby riverfront suburbs",
        "use_cases": "restaurants, retail stores, florists, pharmacies, and caterers",
    },
    {
        "city": "Columbus",
        "state": "Ohio",
        "abbr": "OH",
        "slug": "columbus-ohio",
        "hook": "Columbus delivery means serving a growing metro where business districts and residential demand keep expanding outward.",
        "detail_a": "the Short North",
        "detail_b": "Downtown Columbus",
        "detail_c": "Easton",
        "corridor": "I-70, I-71, and the outerbelt loop",
        "areas": "Dublin, Westerville, Hilliard, and Grove City",
        "use_cases": "restaurants, retail operators, florists, meal prep brands, and grocery stores",
    },
    {
        "city": "Dallas",
        "state": "Texas",
        "abbr": "TX",
        "slug": "dallas-texas",
        "hook": "Dallas businesses need delivery that can cover a wide metro without forcing you to build an in-house logistics team.",
        "detail_a": "Uptown",
        "detail_b": "Deep Ellum",
        "detail_c": "Downtown Dallas",
        "corridor": "I-35E, US-75, and the LBJ Freeway",
        "areas": "Plano, Irving, Richardson, and Garland",
        "use_cases": "restaurants, retailers, pharmacies, florists, and furniture stores",
    },
    {
        "city": "Los Angeles",
        "state": "California",
        "abbr": "CA",
        "slug": "los-angeles-california",
        "hook": "Los Angeles delivery is all about route discipline across distance, traffic, and neighborhood density.",
        "detail_a": "Downtown LA",
        "detail_b": "Hollywood",
        "detail_c": "Santa Monica",
        "corridor": "I-10, I-405, US-101, and major east-west connectors",
        "areas": "Pasadena, Glendale, Burbank, and Long Beach",
        "use_cases": "restaurants, retailers, florists, pharmacies, and oversize delivery businesses",
    },
    {
        "city": "Austin",
        "state": "Texas",
        "abbr": "TX",
        "slug": "austin-texas",
        "hook": "Austin businesses need delivery that can keep up with growth, traffic, and a customer base spread across the metro.",
        "detail_a": "Downtown Austin",
        "detail_b": "South Congress",
        "detail_c": "the Domain",
        "corridor": "I-35, MoPac, and north-south commuter corridors",
        "areas": "Round Rock, Cedar Park, Pflugerville, and South Austin",
        "use_cases": "restaurants, retail stores, florists, grocery brands, and meal prep businesses",
    },
    {
        "city": "San Antonio",
        "state": "Texas",
        "abbr": "TX",
        "slug": "san-antonio-texas",
        "hook": "San Antonio delivery often means balancing downtown density with long suburban runs around the loop.",
        "detail_a": "Downtown San Antonio",
        "detail_b": "the Pearl District",
        "detail_c": "the Medical Center",
        "corridor": "I-10, I-35, and Loop 1604",
        "areas": "Alamo Heights, Stone Oak, Schertz, and New Braunfels",
        "use_cases": "restaurants, caterers, retailers, florists, and furniture stores",
    },
    {
        "city": "Boston",
        "state": "Massachusetts",
        "abbr": "MA",
        "slug": "boston-massachusetts",
        "hook": "Boston businesses need delivery that can move through dense streets, campuses, and nearby urban suburbs with a clear plan.",
        "detail_a": "Back Bay",
        "detail_b": "the Seaport",
        "detail_c": "Cambridge",
        "corridor": "I-90, Storrow Drive, and inner urban connectors",
        "areas": "Somerville, Brookline, Quincy, and Newton",
        "use_cases": "restaurants, retailers, florists, pharmacies, and grocery operators",
    },
    {
        "city": "Mobile",
        "state": "Alabama",
        "abbr": "AL",
        "slug": "mobile-alabama",
        "hook": "Mobile delivery often mixes downtown orders, suburban routes, and cross-bay service on the same schedule.",
        "detail_a": "Downtown Mobile",
        "detail_b": "Spring Hill",
        "detail_c": "Airport Boulevard",
        "corridor": "I-10, Government Boulevard, and key bay-area connectors",
        "areas": "Daphne, Fairhope, Saraland, and Spanish Fort",
        "use_cases": "restaurants, retailers, florists, caterers, and grocery stores",
    },
    {
        "city": "New Orleans",
        "state": "Louisiana",
        "abbr": "LA",
        "slug": "new-orleans-louisiana",
        "hook": "New Orleans businesses need delivery that can stay reliable across tight streets, event traffic, and a broad metro footprint.",
        "detail_a": "the French Quarter",
        "detail_b": "the Warehouse District",
        "detail_c": "Metairie",
        "corridor": "I-10, Claiborne, and major cross-parish routes",
        "areas": "Kenner, Metairie, Gretna, and the West Bank",
        "use_cases": "restaurants, caterers, florists, retailers, and grocery operators",
    },
    {
        "city": "San Diego",
        "state": "California",
        "abbr": "CA",
        "slug": "san-diego-california",
        "hook": "San Diego delivery means covering distinct neighborhoods and long north-south corridors without losing order visibility.",
        "detail_a": "Downtown San Diego",
        "detail_b": "Mission Valley",
        "detail_c": "La Jolla",
        "corridor": "I-5, I-8, and CA-163",
        "areas": "Chula Vista, El Cajon, Carlsbad, and North County communities",
        "use_cases": "restaurants, retailers, florists, pharmacies, and meal prep brands",
    },
]


INDUSTRIES = [
    {
        "industry_name": "Restaurant",
        "slug": "restaurant-delivery",
        "hero_headline": "Restaurant Delivery That Protects the Guest Experience",
        "hero_subheadline": "Restaurant delivery should extend your operation, not create more customer service work. UniHop gives you monitored delivery with multiple styles that fit both everyday orders and higher-touch catering jobs.",
        "problem_headline": "What Makes Restaurant Delivery Hard to Manage?",
        "problem_description": "Restaurants need delivery that is fast enough for individual orders, careful enough for presentation, and accountable enough that the front-of-house team does not spend the shift chasing down missing orders. Marketplace apps can create reach, but they also create brand confusion, inconsistent handoff quality, and limited control once the food leaves the kitchen.",
        "solution_headline": "How Does UniHop Work for Restaurants?",
        "steps": [
            "Tell us how delivery fits your operation, including order volume, delivery radius, and where you need more control.",
            "Choose the delivery style that fits the job, whether that is standard coverage for routine orders or Special Handling for catering and fragile setups.",
            "Let the dispatch team monitor each order and step in when something needs attention before it becomes your staff's problem.",
        ],
        "points": [
            ("Use the Right Delivery Style", "Standard delivery works well for everyday restaurant orders, while Special Handling is better for catering, setup, and presentation-sensitive jobs."),
            ("Keep the Experience Branded", "Customers see your business name on tracking and status updates instead of being pulled into a marketplace relationship."),
            ("Get Human Monitoring", "The dispatch team monitors every order from 5 AM to midnight, seven days a week, and responds when a route needs attention."),
            ("Add Coverage Without Adding Headcount", "Use UniHop as overflow capacity, as a supplement to in-house drivers, or as a way to launch delivery without managing a larger team."),
        ],
        "faq_prefix": "restaurant",
        "meta_title": "Restaurant Delivery for Local Businesses | UniHop",
        "meta_description": "Monitored restaurant delivery for local businesses. Use standard delivery for routine orders and Special Handling for catering and higher-touch jobs.",
    },
    {
        "industry_name": "Catering",
        "slug": "catering-delivery",
        "hero_headline": "Catering Delivery That Shows Up Prepared",
        "hero_subheadline": "Catering orders have more at stake than a typical drop-off. UniHop gives caterers monitored delivery with Special Handling for time-specific, presentation-sensitive jobs.",
        "problem_headline": "Why Is Catering Delivery So High Stakes?",
        "problem_description": "Catering deliveries are scheduled, presentation-sensitive, and often tied to a hard event start time. A late arrival, poor handoff, or unclear communication can damage the relationship with a client long before anyone talks about the food itself. Businesses need a delivery partner that treats catering like an operational handoff, not just another courier stop.",
        "solution_headline": "How Does UniHop Work for Catering?",
        "steps": [
            "Share the event timing, delivery window, setup expectations, and any notes the driver should know before arrival.",
            "Use Special Handling so a dedicated driver stays with the order from pickup through delivery instead of handing it off midstream.",
            "Track the order in real time while the dispatch team monitors the route and helps keep the handoff on schedule.",
        ],
        "points": [
            ("Built for Time-Specific Orders", "Scheduled delivery windows and monitored routes are a better fit for catering than a generic on-demand workflow."),
            ("Dedicated Driver for the Job", "Special Handling assigns a dedicated driver to the order from pickup through delivery."),
            ("Clear Communication Before Arrival", "The dispatch team can monitor timing and respond when an order needs extra coordination en route."),
            ("Better for Setup-Sensitive Deliveries", "Use UniHop when the order needs careful transport, on-time arrival, and a clean client-facing handoff."),
        ],
        "faq_prefix": "catering",
        "meta_title": "Catering Delivery for Events and Offices | UniHop",
        "meta_description": "Monitored catering delivery with Special Handling for time-specific, presentation-sensitive orders. Dedicated driver from pickup through delivery.",
    },
    {
        "industry_name": "Floral",
        "slug": "florist-delivery",
        "hero_headline": "Floral Delivery That Protects Presentation and Timing",
        "hero_subheadline": "Florists need delivery that respects timing, presentation, and customer expectations. UniHop gives you monitored delivery for bouquets, arrangements, and event work without forcing you to manage every route yourself.",
        "problem_headline": "What Makes Floral Delivery Different?",
        "problem_description": "Floral delivery is presentation-sensitive and often tied to a meaningful deadline. Businesses are not just moving an item from point A to point B. They are delivering a gift, an event piece, or a customer promise that needs careful handling and a reliable handoff. Generic courier coverage can work for some routes, but many floral orders benefit from tighter oversight and more context around the delivery.",
        "solution_headline": "How Does UniHop Work for Florists?",
        "steps": [
            "Tell us what the order requires, including delivery timing, presentation notes, and whether the job is routine or event-specific.",
            "Choose the delivery style that fits the arrangement, with Special Handling available for fragile or high-touch orders.",
            "Track the order from dispatch to delivery while the dispatch team monitors the route and helps protect the handoff.",
        ],
        "points": [
            ("Better Fit for Presentation-Sensitive Orders", "Use Special Handling when the arrangement, timing, or client expectations call for more attention."),
            ("Clear Delivery Visibility", "GPS tracking, status updates, and monitored delivery help your team stay informed without constant back-and-forth."),
            ("Works for Everyday Orders and Event Work", "Use UniHop for daily bouquet delivery, overflow capacity, or higher-touch event-related jobs."),
            ("Branded Customer Experience", "Customers interact with your business brand on the tracking link instead of being redirected into a marketplace experience."),
        ],
        "faq_prefix": "floral",
        "meta_title": "Floral and Florist Delivery for Local Shops | UniHop",
        "meta_description": "Monitored floral delivery for local shops and event florists. Special Handling is available for fragile, presentation-sensitive orders.",
    },
    {
        "industry_name": "Retail",
        "slug": "retail-delivery",
        "hero_headline": "Retail Delivery That Extends Your Local Fulfillment",
        "hero_subheadline": "Retail delivery should feel like part of your operation, not a separate brand experience. UniHop helps local and multi-location retailers offer same-day delivery with monitored execution.",
        "problem_headline": "Why Is Retail Delivery Hard to Scale Internally?",
        "problem_description": "Retail delivery sounds simple until store teams start handling route questions, customer updates, and oversized orders on top of normal in-store work. Businesses need a way to offer same-day local fulfillment without building a larger delivery operation, buying vehicles, or pulling staff away from the sales floor.",
        "solution_headline": "How Does UniHop Work for Retail?",
        "steps": [
            "Tell us what you need to deliver, how often orders go out, and whether delivery is part of your everyday operation or peak-time overflow.",
            "Use standard coverage for routine orders, or step up to oversize or higher-touch delivery styles when the item requires it.",
            "Keep your store team focused on sales while the dispatch team monitors delivery progress and helps keep customers informed.",
        ],
        "points": [
            ("Same-Day Local Fulfillment", "Offer local delivery without hiring a larger in-house team or forcing store staff to run routes."),
            ("Vehicle Options When Orders Grow", "Standard, Special Handling, and oversize options make it easier to match the job to the item."),
            ("More Brand Control Than a Marketplace", "Customers see your business brand on the delivery experience instead of being routed through a consumer marketplace."),
            ("Useful for Overflow and New Programs", "Use UniHop to supplement in-house drivers, cover peak periods, or test delivery in a new market."),
        ],
        "faq_prefix": "retail",
        "meta_title": "Retail Delivery for Stores and Ecommerce Brands | UniHop",
        "meta_description": "Monitored retail delivery for local stores and ecommerce brands. Offer same-day local fulfillment without building a larger in-house delivery team.",
    },
    {
        "industry_name": "Grocery",
        "slug": "grocery-delivery",
        "hero_headline": "Grocery Delivery With Better Oversight After Pickup",
        "hero_subheadline": "Grocery delivery involves timing, order accuracy, and a customer who often needs the order the same day. UniHop helps grocery operators offer monitored delivery without turning the store into a dispatch desk.",
        "problem_headline": "Why Does Grocery Delivery Create Operational Drag?",
        "problem_description": "Grocery delivery is volume-heavy, time-sensitive, and often built around narrow customer windows. Store teams already manage substitutions, fulfillment, and front-end operations. When delivery becomes their problem too, the result is more interruptions, more status questions, and less control over the customer experience after pickup.",
        "solution_headline": "How Does UniHop Work for Grocery Delivery?",
        "steps": [
            "Map out your order flow, delivery radius, and where delivery is creating extra work for store staff.",
            "Choose the right delivery style for routine baskets, recurring routes, or more complex handoffs.",
            "Use tracked, monitored delivery so your team has visibility without spending the day answering delivery-status questions.",
        ],
        "points": [
            ("Useful for Store-Led Delivery Programs", "Offer local grocery delivery without building a separate routing operation inside the store."),
            ("Monitoring Helps Reduce Escalations", "The dispatch team watches the order after pickup and responds when timing or route issues need attention."),
            ("Works for Same-Day and Scheduled Jobs", "Use UniHop for same-day grocery orders, overflow coverage, or scheduled recurring deliveries."),
            ("Better Fit for Your Brand", "Customers interact with your business brand on the delivery journey rather than being pushed into a consumer marketplace brand."),
        ],
        "faq_prefix": "grocery",
        "meta_title": "Grocery Delivery for Store-Led Programs | UniHop",
        "meta_description": "Monitored grocery delivery for store-led programs and local operators. Add delivery without turning store staff into a dispatch team.",
    },
    {
        "industry_name": "Furniture",
        "slug": "furniture-delivery",
        "hero_headline": "Furniture Delivery That Matches the Job to the Vehicle",
        "hero_subheadline": "Furniture delivery needs more planning than a small parcel route. UniHop helps businesses book the right vehicle and delivery style for oversized, heavier, and more coordination-heavy jobs.",
        "problem_headline": "Why Is Furniture Delivery Harder Than Standard Courier Work?",
        "problem_description": "Furniture deliveries are larger, harder to route, and more expensive to get wrong. Businesses often need more than a sedan, and customers usually expect tighter coordination because the order takes up space, requires time at the destination, or has a higher perceived value than a routine package.",
        "solution_headline": "How Does UniHop Work for Furniture Delivery?",
        "steps": [
            "Share the item size, pickup and drop-off needs, and whether the job is scheduled, recurring, or one-off.",
            "Match the order to the right vehicle, from SUVs and pickup trucks to cargo vans and box trucks.",
            "Track the order while the dispatch team monitors timing and helps keep the handoff organized.",
        ],
        "points": [
            ("Vehicle Options for Bigger Jobs", "Oversize delivery is designed for orders that need more capacity than a standard car."),
            ("Better for Scheduled Coordination", "Furniture deliveries often work best when the route and handoff are planned in advance."),
            ("Useful for Stores, Showrooms, and Overflow", "Use UniHop as a supplement to your own operation or as a way to launch delivery without building one from scratch."),
            ("Tracked and Monitored", "Customers and internal teams can follow the job without relying on scattered text updates and phone calls."),
        ],
        "faq_prefix": "furniture",
        "meta_title": "Furniture Delivery With Oversize Vehicle Options | UniHop",
        "meta_description": "Furniture delivery with oversize vehicle options, monitored execution, and scheduling support for stores, showrooms, and local businesses.",
    },
    {
        "industry_name": "Pharmacy",
        "slug": "pharmacy-delivery",
        "hero_headline": "Pharmacy Delivery With Better Visibility and Fewer Hand-Off Questions",
        "hero_subheadline": "Pharmacy teams need delivery that feels accountable after pickup. UniHop helps local pharmacy operators add monitored delivery for eligible orders without building a larger delivery operation.",
        "problem_headline": "What Makes Pharmacy Delivery Sensitive?",
        "problem_description": "Pharmacy delivery requires clear communication, reliable handoff expectations, and a customer who is often counting on the order the same day. Teams need delivery coverage that reduces follow-up work instead of creating more of it. That means visibility after pickup, a process that fits the order, and realistic customer communication about timing.",
        "solution_headline": "How Does UniHop Work for Pharmacy Delivery?",
        "steps": [
            "Define what kinds of deliveries you want to offer, your service area, and any internal rules the delivery process needs to follow.",
            "Choose the delivery style that fits the order, whether that is routine same-day coverage or a more controlled handoff.",
            "Track the order in real time while the dispatch team monitors progress and helps address issues during dispatch hours.",
        ],
        "points": [
            ("More Visibility After Pickup", "GPS tracking and monitored delivery help reduce the uncertainty that leads to status calls and follow-up work."),
            ("Useful for Local Pharmacy Programs", "Add delivery without hiring and managing a larger driver team."),
            ("Better Communication for Patients and Staff", "Customers receive status updates while internal teams have a clearer view of what is happening after pickup."),
            ("Flexible Enough for Different Order Types", "Use the delivery style that fits the order instead of forcing every delivery into the same workflow."),
        ],
        "faq_prefix": "pharmacy",
        "meta_title": "Pharmacy Delivery for Local Operators | UniHop",
        "meta_description": "Monitored pharmacy delivery for local operators. Add same-day delivery for eligible orders with better visibility after pickup.",
    },
]


COMPARISONS = [
    {
        "competitor": "DoorDash",
        "slug": "unihop-vs-doordash",
        "subheadline": "DoorDash is built around marketplace demand and platform-based delivery workflows. UniHop is built for businesses that want monitored delivery attached to their own operation.",
        "competitor_model": "Marketplace and platform delivery tools",
    },
    {
        "competitor": "GoPuff",
        "slug": "unihop-vs-gopuff",
        "subheadline": "GoPuff is a consumer retail platform with its own inventory model. UniHop is a delivery-management layer for businesses that want to move their own orders.",
        "competitor_model": "Consumer retail platform with owned inventory",
    },
    {
        "competitor": "Grubhub",
        "slug": "unihop-vs-grubhub",
        "subheadline": "Grubhub is a consumer ordering marketplace. UniHop is a monitored delivery partner for businesses that want delivery to sit under their own brand.",
        "competitor_model": "Consumer marketplace for restaurant ordering",
    },
    {
        "competitor": "Instacart",
        "slug": "unihop-vs-instacart",
        "subheadline": "Instacart is built around consumer marketplace shopping. UniHop is built for businesses that want local delivery support under their own brand and workflow.",
        "competitor_model": "Consumer marketplace for store and grocery shopping",
    },
    {
        "competitor": "Postmates",
        "slug": "unihop-vs-postmates",
        "subheadline": "Postmates is designed around consumer-facing, app-led ordering. UniHop is designed for businesses that need managed delivery without giving up the customer relationship.",
        "competitor_model": "Consumer on-demand delivery platform",
    },
    {
        "competitor": "Shipt",
        "slug": "unihop-vs-shipt",
        "subheadline": "Shipt is centered on consumer shopping and delivery. UniHop is a monitored delivery layer for businesses that want a brand-forward experience and multiple delivery styles.",
        "competitor_model": "Consumer membership and delivery platform",
    },
    {
        "competitor": "TaskRabbit",
        "slug": "unihop-vs-taskrabbit",
        "subheadline": "TaskRabbit is a task marketplace. UniHop is a delivery-management service for businesses that want a repeatable, monitored delivery workflow.",
        "competitor_model": "Task marketplace for local help and errands",
    },
    {
        "competitor": "Uber Eats",
        "slug": "unihop-vs-uber-eats",
        "subheadline": "Uber Eats is built around consumer demand and platform-led ordering. UniHop is built for businesses that want managed delivery under their own brand.",
        "competitor_model": "Consumer marketplace and platform delivery tools",
    },
    {
        "competitor": "Favor",
        "slug": "unihop-vs-favor",
        "subheadline": "Favor is an on-demand consumer delivery platform. UniHop is a monitored delivery option for businesses that want delivery to feel like part of their own operation.",
        "competitor_model": "Consumer on-demand delivery platform",
    },
]


IMAGE_SOURCES = [
    {
        "collection": "city-pages",
        "slug": "baton-rouge-louisiana",
        "field": "heroImage",
        "name": "baton-rouge-downtown",
        "downloadUrl": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80",
        "alt": "Downtown Baton Rouge skyline with the Mississippi River",
    },
    {
        "collection": "industry-pages",
        "slug": "restaurant-delivery",
        "field": "hero.heroImage",
        "name": "restaurant-kitchen-prep",
        "downloadUrl": "https://unsplash.com/photos/a-restaurant-kitchen-with-a-lot-of-food-on-the-counter-o8rcucNmLwE/download?force=true&w=1200",
        "alt": "Busy restaurant kitchen preparing food for service",
    },
    {
        "collection": "industry-pages",
        "slug": "florist-delivery",
        "field": "hero.heroImage",
        "name": "floral-shop-counter",
        "downloadUrl": "https://unsplash.com/photos/flower-shop-retail-blooming-plant-store-FkjqOhaPKLw/download?force=true&w=1200",
        "alt": "Flower shop counter with bouquets and arrangements",
    },
    {
        "collection": "city-pages",
        "slug": "las-vegas-nevada",
        "field": "heroImage",
        "name": "las-vegas-skyline",
        "downloadUrl": "https://unsplash.com/photos/las-vegas-skyline-with-arch-bridge-and-buildings-FNZg1GgRIzk/download?force=true&w=1200",
        "alt": "Las Vegas skyline with palm trees in the foreground",
    },
]


def city_record(city: dict) -> dict:
    city_name = city["city"]
    state_name = city["state"]
    abbr = city["abbr"]
    slug = city["slug"]
    first = city["hook"]
    second = (
        f"UniHop helps {city_name} businesses run delivery with more accountability. "
        f"Orders are accepted 24/7, and a dispatch team monitors each delivery from 5 AM to midnight, seven days a week. "
        f"You can use standard delivery for routine local orders, Special Handling for higher-touch jobs, or routed schedules for recurring stops."
    )
    third = (
        f"That makes UniHop a practical fit for {city['use_cases']} moving through {city['detail_a']}, {city['detail_b']}, "
        f"and {city['detail_c']}, with coverage that can extend through {city['areas']} along {city['corridor']}."
    )
    faq_city = [
        {
            "question": f"Does UniHop deliver in {city_name}?",
            "answer": f"Yes. UniHop provides same-day delivery across {city_name} and the surrounding area, including {city['areas']}. Coverage can extend beyond the core city depending on the route.",
        },
        {
            "question": f"How much does delivery cost in {city_name}?",
            "answer": 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on the delivery style, distance, and region. <a href="/pricing">See our pricing</a> for the current structure.',
        },
        {
            "question": f"How quickly can UniHop pick up an order in {city_name}?",
            "answer": "For ASAP orders, a driver can be dispatched within minutes. Actual pickup and delivery time depend on distance, traffic, and the delivery style you choose.",
        },
        {
            "question": f"What kinds of businesses use UniHop in {city_name}?",
            "answer": f"UniHop is used by {city['use_cases']} that want local delivery without managing every route internally.",
        },
        {
            "question": f"Can UniHop deliver outside downtown {city_name}?",
            "answer": f"Yes. UniHop is not limited to the urban core. Many businesses use it to reach neighborhoods and surrounding communities like {city['areas']}.",
        },
    ]
    return {
        "cityName": city_name,
        "stateName": state_name,
        "slug": slug,
        "hero": {
            "headline": f"Same-Day Delivery for {city_name} Businesses",
            "subheadline": f"From {city['detail_a']} to {city['detail_b']}, {city_name} businesses need delivery that stays accountable after pickup. UniHop gives you monitored delivery with no contracts and no minimums.",
            "ctaText": "Get a Free Quote",
            "ctaLink": "/contact",
        },
        "cityDescription": f"<p>{first}</p><p>{second}</p><p>{third}</p>",
        "deliveryTypes": DELIVERY_TYPES,
        "whyUniHop": city_why(city_name),
        "faqs": faq_city,
        "seo": {
            "metaTitle": f"Same-Day Delivery in {city_name}, {abbr} | UniHop",
            "metaDescription": f"Monitored same-day delivery for {city_name} businesses. Local coverage, flexible delivery styles, and no contracts or minimums.",
        },
        "contentStatus": "needs-review",
        "published": True,
    }


def industry_faqs(prefix: str) -> list[dict]:
    common = {
        "restaurant": [
            ("Does UniHop work for everyday restaurant orders or only catering?", "Both. Standard delivery is a practical fit for everyday restaurant orders, while Special Handling is better for catering and presentation-sensitive jobs."),
            ("Can UniHop help if we already have some in-house drivers?", "Yes. Many businesses use UniHop as overflow coverage, for peak periods, or for zones their in-house team does not cover efficiently."),
            ("How much does restaurant delivery cost?", 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on delivery style, distance, and region. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Does UniHop replace marketplace apps?", "It can, but it does not have to. Some businesses use UniHop instead of a marketplace, while others use it to supplement existing channels and keep more control over delivery."),
        ],
        "catering": [
            ("Is UniHop a good fit for event and office catering?", "Yes. Catering orders are a strong fit for Special Handling because the job often needs a dedicated driver, real-time visibility, and a more careful handoff."),
            ("Can the driver stay with the order from pickup through delivery?", "Yes. Special Handling is designed for that higher-touch workflow, so the driver stays with the order instead of handing it off midstream."),
            ("How much does catering delivery cost?", 'Pricing depends on distance, region, and delivery style. UniHop uses a base fee plus per-mile model. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Can UniHop work alongside our own catering team?", "Yes. Some caterers use UniHop as overflow support, while others use it as their primary delivery layer for scheduled events."),
        ],
        "floral": [
            ("Is UniHop a good fit for flower delivery?", "Yes. Florists use UniHop for everyday bouquet routes, overflow coverage, and higher-touch jobs where timing and presentation matter."),
            ("Should floral shops use Standard delivery or Special Handling?", "It depends on the order. Standard delivery can work for routine routes, while Special Handling is a better fit for fragile, event-related, or especially time-sensitive arrangements."),
            ("How much does florist delivery cost?", 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on the delivery style, route, and region. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Can UniHop help during holiday spikes?", "Yes. UniHop can be used as overflow support during holidays and other peak periods when floral volume jumps."),
        ],
        "retail": [
            ("Can retail stores use UniHop for same-day local delivery?", "Yes. UniHop is a fit for stores that want same-day local fulfillment without building a larger delivery team."),
            ("Does UniHop work for ecommerce orders too?", "Yes. UniHop can support local ecommerce orders, store-based fulfillment, and overflow delivery for multi-location operators."),
            ("How much does retail delivery cost?", 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on the delivery style, route, and region. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Can UniHop supplement our in-house drivers?", "Yes. Many retailers use UniHop to cover peak periods, larger delivery zones, or routes that do not make sense for the in-house team."),
        ],
        "grocery": [
            ("Is UniHop a fit for store-led grocery delivery?", "Yes. UniHop can support grocery operators that want local delivery without forcing store teams to manage delivery logistics all day."),
            ("Can UniHop handle scheduled grocery routes?", "Yes. UniHop can support same-day and scheduled delivery depending on how the program is set up."),
            ("How much does grocery delivery cost?", 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on the route, delivery style, and region. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Can UniHop work as overflow support?", "Yes. Grocery operators often use UniHop during high-volume periods or in areas where internal coverage is thin."),
        ],
        "furniture": [
            ("Can UniHop handle oversized furniture deliveries?", "Yes. Oversize delivery can use SUVs, pickup trucks, cargo vans, or box trucks depending on the job."),
            ("Is UniHop only for one-off furniture jobs?", "No. UniHop can be used for one-off deliveries, overflow support, or recurring local delivery coverage."),
            ("How much does furniture delivery cost?", 'Pricing depends on the vehicle needed, the route, and the region. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Can UniHop supplement our showroom or warehouse team?", "Yes. Many businesses use UniHop so internal teams do not have to absorb every delivery route themselves."),
        ],
        "pharmacy": [
            ("Can pharmacies use UniHop for local delivery?", "Yes. UniHop can support eligible local pharmacy deliveries where the business wants better visibility after pickup."),
            ("Does UniHop work for scheduled deliveries?", "Yes. UniHop can support scheduled and same-day delivery depending on how the pharmacy wants the program set up."),
            ("How much does pharmacy delivery cost?", 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on route, delivery style, and region. <a href="/pricing">See our pricing</a> for the current structure.'),
            ("Can UniHop supplement our existing process?", "Yes. Pharmacies can use UniHop as overflow support or as a delivery layer that reduces the need to manage additional drivers internally."),
        ],
    }
    return [{"question": q, "answer": a} for q, a in common[prefix]]


def industry_record(industry: dict) -> dict:
    return {
        "industryName": industry["industry_name"],
        "slug": industry["slug"],
        "hero": {
            "headline": industry["hero_headline"],
            "subheadline": industry["hero_subheadline"],
            "ctaText": "Get a Free Quote",
            "ctaLink": "/contact",
        },
        "problem": {
            "headline": industry["problem_headline"],
            "description": industry["problem_description"],
        },
        "solution": {
            "headline": industry["solution_headline"],
            "steps": [
                {
                    "stepNumber": idx + 1,
                    "title": title,
                    "description": desc,
                }
                for idx, (title, desc) in enumerate(
                    [
                        ("Plan the workflow", industry["steps"][0]),
                        ("Choose the right delivery style", industry["steps"][1]),
                        ("Stay informed after pickup", industry["steps"][2]),
                    ]
                )
            ],
        },
        "differentiators": {
            "headline": f"Why Do {industry['industry_name']} Businesses Use UniHop?",
            "points": [
                {"title": title, "description": desc}
                for title, desc in industry["points"]
            ],
        },
        "socialProof": {
            "stats": [],
            "testimonial": {
                "quote": "",
                "author": "",
                "company": "",
            },
        },
        "faqs": industry_faqs(industry["faq_prefix"]),
        "finalCta": {
            "headline": f"Ready to improve your {industry['industry_name'].lower()} delivery workflow?",
            "subheadline": "Whether you are replacing a marketplace, supplementing in-house drivers, or adding delivery for the first time, UniHop can help you build a better local operation.",
            "ctaText": "Get a Free Quote",
            "ctaLink": "/contact",
        },
        "seo": {
            "metaTitle": industry["meta_title"],
            "metaDescription": industry["meta_description"],
        },
        "published": True,
    }


def comparison_record(item: dict) -> dict:
    competitor = item["competitor"]
    slug = item["slug"]
    return {
        "competitorName": competitor,
        "slug": slug,
        "hero": {
            "headline": f"UniHop vs {competitor}: Which Fits Your Delivery Model?",
            "subheadline": item["subheadline"],
        },
        "comparisonFeatures": [
            {
                "feature": "Primary model",
                "unihopValue": "Managed delivery for your business",
                "competitorValue": item["competitor_model"],
            },
            {
                "feature": "Customer relationship",
                "unihopValue": "Your business keeps the direct relationship",
                "competitorValue": "Often shaped by the platform's customer flow",
            },
            {
                "feature": "Branding on delivery touchpoints",
                "unihopValue": "Your brand on tracking and status updates",
                "competitorValue": "Varies by platform and product",
            },
            {
                "feature": "Human delivery monitoring",
                "unihopValue": "Dispatch team monitors deliveries 5 AM to midnight, 7 days",
                "competitorValue": "Primarily platform-driven workflow",
            },
            {
                "feature": "Delivery styles",
                "unihopValue": "Standard, Hybrid, Special Handling, Routed, and Oversize",
                "competitorValue": "Varies by platform offer",
            },
            {
                "feature": "Best fit",
                "unihopValue": "Businesses that want white-label, monitored delivery",
                "competitorValue": "Businesses prioritizing a consumer platform workflow",
            },
        ],
        "bodyContent": (
            f"<h2>What is {competitor} built for?</h2>"
            f"<p>{competitor} is best understood as {item['competitor_model'].lower()}. That can make sense for some merchants, especially when the goal is to participate in a platform-led customer journey rather than own the delivery experience end to end.</p>"
            f"<h2>How is UniHop different?</h2>"
            f"<p>UniHop is built for businesses that want delivery to feel like part of their own operation. The customer relationship stays with your business, the delivery experience stays branded to your business, and a dispatch team monitors orders from 5 AM to midnight, seven days a week. Businesses can use UniHop to replace a marketplace workflow, supplement in-house drivers, or launch delivery without building a larger team.</p>"
            f"<h2>When should a business choose UniHop instead?</h2>"
            f"<p>UniHop is the better fit when you want more control over branding, more visibility after pickup, and more flexibility in how orders are handled. That includes everyday local delivery, higher-touch Special Handling, routed schedules, and oversize jobs. If the goal is operational control rather than marketplace exposure, UniHop is usually the more direct answer.</p>"
            f"<h2>Review note</h2>"
            f"<p>Last reviewed on April 10, 2026. Before publishing, confirm competitor positioning and product language against current public materials for {competitor}.</p>"
        ),
        "faqs": [
            {
                "question": f"Is UniHop a marketplace like {competitor}?",
                "answer": f"No. UniHop is not a consumer marketplace. It is a monitored delivery service for businesses that want delivery attached to their own brand and workflow.",
            },
            {
                "question": f"When is UniHop a better fit than {competitor}?",
                "answer": f"UniHop is usually the better fit when you want a brand-forward delivery experience, more visibility after pickup, and a workflow that supports your own customer relationship.",
            },
            {
                "question": f"Does UniHop offer multiple delivery styles?",
                "answer": "Yes. UniHop supports standard delivery, Hybrid, Special Handling, routed schedules, and oversize delivery options depending on the job.",
            },
            {
                "question": "How much does UniHop cost?",
                "answer": 'UniHop uses a base fee plus per-mile pricing. Exact cost depends on the delivery style, route, and region. <a href="/pricing">See our pricing</a> for the current structure.',
            },
        ],
        "seo": {
            "metaTitle": f"UniHop vs {competitor} | Delivery Comparison",
            "metaDescription": f"Compare UniHop and {competitor} for business delivery. See the differences in branding, monitoring, delivery styles, and operational fit.",
        },
        "published": True,
    }


ABOUT_PAGE = {
    "hero": {
        "headline": "Delivery, Managed.",
        "subheadline": "UniHop helps businesses run local delivery with more accountability after pickup. It is delivery plus active human monitoring, not just another courier app.",
        "ctaText": "See How It Works",
        "ctaLink": "/how-it-works",
    },
    "missionStatement": "UniHop exists to make delivery feel less chaotic for the businesses that depend on it.",
    "story": (
        "UniHop launched in 2021 around a simple operational problem: delivery was becoming a bigger part of local business, but too many merchants were stuck between expensive marketplaces, inconsistent courier experiences, and the burden of managing delivery themselves.\n\n"
        "Instead of trying to be just another app, UniHop focused on the operational layer that businesses were missing. Orders are accepted 24/7, while a dispatch team monitors deliveries from 5 AM to midnight, seven days a week, and steps in when something needs attention.\n\n"
        "Today, UniHop supports businesses across all 50 states with multiple delivery styles, from routine local orders to higher-touch, scheduled, and oversize jobs. The goal is the same as it was at the beginning: give businesses a delivery workflow they can trust without forcing them to build one alone."
    ),
    "howItWorks": {
        "headline": "How Does UniHop Work?",
        "steps": [
            {
                "stepNumber": 1,
                "title": "You decide how delivery fits your operation",
                "description": "Use UniHop for overflow coverage, to replace a marketplace workflow, or to launch delivery for the first time.",
            },
            {
                "stepNumber": 2,
                "title": "The right delivery style is matched to the job",
                "description": "Standard, Hybrid, Special Handling, routed schedules, and oversize delivery all support different business needs.",
            },
            {
                "stepNumber": 3,
                "title": "The dispatch team monitors the order",
                "description": "From 5 AM to midnight, seven days a week, UniHop actively monitors delivery progress and helps address issues during dispatch hours.",
            },
            {
                "stepNumber": 4,
                "title": "Your business stays informed without chasing updates",
                "description": "Tracking links, status updates, and delivery confirmation give your team better visibility after pickup.",
            },
        ],
    },
    "values": [
        {
            "title": "Operational calm",
            "description": "Delivery should remove friction from a business, not create more of it.",
            "icon": "ShieldCheck",
        },
        {
            "title": "Clear communication",
            "description": "Customers and internal teams both need a delivery experience that stays understandable after pickup.",
            "icon": "Eye",
        },
        {
            "title": "Flexibility without chaos",
            "description": "Different orders need different delivery styles, and the workflow should adapt without becoming harder to manage.",
            "icon": "Settings",
        },
        {
            "title": "Respect for the business brand",
            "description": "Delivery should feel like an extension of the merchant's operation, not an interruption by another brand.",
            "icon": "Award",
        },
    ],
    "stats": [
        {"value": "4.98/5", "label": "Customer Rating"},
        {"value": "2021", "label": "Founded"},
        {"value": "All 50 States", "label": "US Coverage"},
        {"value": "5 AM-Midnight", "label": "Dispatch Hours, 7 Days"},
    ],
    "finalCta": {
        "headline": "Ready to simplify your delivery operation?",
        "subheadline": "Whether you are replacing a marketplace, supplementing in-house drivers, or adding delivery for the first time, UniHop can help.",
        "ctaText": "Get a Free Quote",
        "ctaLink": "/contact",
    },
    "seo": {
        "metaTitle": "About UniHop | Monitored Delivery Management",
        "metaDescription": "Learn how UniHop helps businesses run local delivery with monitored execution, flexible delivery styles, and nationwide coverage.",
    },
}


REPORT = """# Phase 1 Content Audit

Generated on April 10, 2026.

## Service URL Recommendation

Use root-level URLs for the core service pages.

Recommended examples:

- `/managed-delivery`
- `/local-business-delivery`
- `/same-day-business-delivery`
- `/scheduled-business-delivery`
- `/routed-deliveries`
- `/special-handling-delivery`
- `/oversize-delivery`
- `/white-label-delivery`
- `/delivery-integrations`

### Why

- The migration guide already treats these as root-level commercial pages.
- Root-level URLs make the architecture clearer to search engines and keep your highest-intent pages one level closer to the homepage.
- UniHop's public marketing site is already moving away from `/business/...`, so adding `/services/...` would create another avoidable URL pattern to maintain.
- Organization can still happen in navigation, XML sitemaps, internal linking, and Payload grouping without pushing the service pages deeper in the URL.

### Tracker note

The migration tracker still lists service pages under `/services/...`, but the migration guide points to root-level pages. The guide is the better direction to follow for launch.

## What This Audit Covers

These generated JSON files rewrite the existing Phase 1 Payload-backed pages so they align more closely with the current content rules:

- `content/payload_city_pages_phase1_audit_updates.json`
- `content/payload_industry_pages_phase1_audit_updates.json`
- `content/payload_comparison_pages_phase1_audit_updates.json`
- `content/payload_about_page_phase1_update.json`

## Phase 1 Status Snapshot

### Already represented in Payload

- 20 city pages in `city-pages`
- 7 industry pages in `industry-pages`
- 9 comparison pages in `comparison-pages`
- 1 About global in `about-page`

### Still missing for the Phase 1 launch list

- `/`
- `/managed-delivery`
- `/local-business-delivery`
- `/same-day-business-delivery`
- `/scheduled-business-delivery`
- `/routed-deliveries`
- `/special-handling-delivery`
- `/oversize-delivery`
- `/white-label-delivery`
- `/delivery-integrations`
- `/contact`
- `/how-it-works`
- `/pricing`
- `/industries/meal-prep-delivery`
- `/industries/bakery-delivery`
- `/blog/what-is-same-day-delivery`
- `/blog/restaurant-delivery-guide`
- `/blog/doordash-vs-dedicated-delivery`

### Needs a slug decision

- Payload currently has `/industries/florist-delivery`
- The tracker expects `/industries/floral-delivery`

## Main Issues Found In Existing Content

### City pages

- Many pages still link to `/business/contact` instead of `/contact`.
- Several pages promise specific timing or use language that implies guaranteed speed.
- Several pages use disallowed phrases such as "our drivers," "dedicated drivers" for all delivery types, or "no surge pricing."
- Some pages overclaim local cultural knowledge instead of sticking to geographic specificity.

### Industry pages

- Several pages imply that dedicated drivers apply to every order when that is only true for Special Handling or certain routed work.
- Several pages include hard pricing or margin claims that should live on the pricing page or be framed more carefully.
- Some pages rely on generic or obviously placeholder testimonials that should not remain on launch pages.

### Comparison pages

- Existing comparison copy contains risky pricing claims and platform comparisons that need stronger sourcing before publication.
- Several pages present UniHop benefits too categorically instead of framing them as model differences.
- Comparison pages should be reviewed before going live because competitor language changes often.

### About page

- Content can be tightened to better match the current brand voice.
- CTA links should move to root-level routes.
- The frontend route currently still references `/business/about` in canonical and JSON-LD output and should be corrected separately in code.

## Important Launch Notes

- The `florist-delivery` slug is still live in Payload, while the tracker expects `floral-delivery`. This is a slug decision to resolve before launch.
- The generated update files are written as import-ready JSON. They are meant to be reviewed, then applied with the existing import/update workflow.
- Hero-image source suggestions live in `content/phase1_page_image_sources.json`. The current list is a starter manifest, not a fully complete image pass.
"""


def main() -> None:
    city_payload = [city_record(city) for city in CITIES]
    industry_payload = [industry_record(item) for item in INDUSTRIES]
    comparison_payload = [comparison_record(item) for item in COMPARISONS]

    (CONTENT_DIR / "payload_city_pages_phase1_audit_updates.json").write_text(
        json.dumps(city_payload, indent=2) + "\n"
    )
    (CONTENT_DIR / "payload_industry_pages_phase1_audit_updates.json").write_text(
        json.dumps(industry_payload, indent=2) + "\n"
    )
    (CONTENT_DIR / "payload_comparison_pages_phase1_audit_updates.json").write_text(
        json.dumps(comparison_payload, indent=2) + "\n"
    )
    (CONTENT_DIR / "payload_about_page_phase1_update.json").write_text(
        json.dumps(ABOUT_PAGE, indent=2) + "\n"
    )
    (CONTENT_DIR / "phase1_page_image_sources.json").write_text(
        json.dumps(IMAGE_SOURCES, indent=2) + "\n"
    )
    (GUIDES_DIR / "PHASE1_CONTENT_AUDIT.md").write_text(REPORT)

    print("Generated Phase 1 content audit files.")


if __name__ == "__main__":
    main()

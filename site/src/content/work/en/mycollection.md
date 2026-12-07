---
title: "MyCollection storefront"
slug: "mycollection"
locale: "en"
category: "Websites"
summary: "A product showcase for a small fashion and accessories collection, with WhatsApp checkout and a lightweight self-hosted click-tracking service."
role: "Sole developer"
period: "2025-05 – 2025-05"
client: "MyCollection"
stack: ["Nuxt 3", "Vue 3", "Tailwind CSS", "Nuxt UI", "Node.js", "Express", "SQLite", "Docker"]
featured: false
order: 14
cover: "../../../assets/work/mycollection/01-hero.webp"
highlights:
  - "Product grid and per-product pages at /produto/[id] with image zoom"
  - "\"Buy on WhatsApp\" routes each product to its own shop's number"
  - "Tracks visits, product views and WhatsApp clicks without third-party analytics"
  - "Small Express + SQLite tracking API with an origin allow-list"
screens:
  - file: "../../../assets/work/mycollection/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/mycollection/02-scroll.webp"
    caption: "Home page, second screen"
  - file: "../../../assets/work/mycollection/03-scroll.webp"
    caption: "Home page, third screen"
  - file: "../../../assets/work/mycollection/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
MyCollection brings together products from a few small local shops (accessories, footwear and clothing) on one page. There is no cart or payment. Visitors browse, open a product and finish the purchase in a WhatsApp conversation with the seller.

## What I built
- A Nuxt 3 site with a hero, a product showcase grid and a dynamic product page (`/produto/[id]`) showing price, launch-promotion price, attributes, source shop and an image gallery with click-to-zoom.
- Product data kept in a single composable, so the catalog can be edited without touching components.
- A "Buy on WhatsApp" button that opens a chat with the shop that sells the item, pre-filled with the product name and a link back to its page.
- A tracking utility on the client that records a first visit (once per browser, using localStorage), each product view and each WhatsApp click.
- A separate tracking service in Node.js/Express with three POST endpoints that write the event, product ID, IP and user agent to SQLite. CORS origins come from configuration.
- Dockerfiles for the Nuxt app (multi-stage build) and the tracking service.

## Architecture
The storefront runs as its own Nuxt server. The browser calls the tracking API directly, and that API stores events in a local SQLite file. The two parts only share the HTTP contract (`/api/track-visit`, `/api/track-product-view`, `/api/track-whatsapp-click`).

## Key decisions
**WhatsApp as the checkout.** The site presents products and hands the sale to the shop's own WhatsApp, which avoids building a cart, checkout and payments for a small catalog.

**Own tracking instead of an analytics suite.** A three-table SQLite service answers the questions that matter here (which products get views and which lead to a WhatsApp click), with no third-party scripts on the page.

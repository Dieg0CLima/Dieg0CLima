---
title: "MyCollection storefront"
slug: "mycollection"
locale: "en"
category: "Websites"
summary: "A fashion and accessories storefront where visitors pick a product and close the purchase on WhatsApp, with its own click counter and no third-party tools."
role: "Sole developer"
period: "2025-05 – 2025-05"
client: "MyCollection"
stack: ["Nuxt 3", "Vue 3", "Tailwind CSS", "Nuxt UI", "Node.js", "Express", "SQLite", "Docker"]
featured: false
order: 14
cover: "../../../assets/work/mycollection/01-hero.webp"
highlights:
  - "The \"Buy on WhatsApp\" button opens a chat with the shop that sells that product"
  - "Records visits, products viewed and WhatsApp clicks without third-party analytics"
  - "Products live in a single, easy-to-edit data file"
screens:
  - file: "../../../assets/work/mycollection/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/mycollection/02-scroll.webp"
    caption: "Home page, second screen."
  - file: "../../../assets/work/mycollection/03-scroll.webp"
    caption: "Home page, third screen."
  - file: "../../../assets/work/mycollection/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
MyCollection shows fashion products on one page: accessories, shoes and clothing. There is no cart and no payment. Visitors browse, open a product and close the purchase in a WhatsApp chat with the seller.

## What I did
I built the site and the click counter on my own.

- The site in Nuxt 3: opening, product grid and a page for each product, with price, launch discount price, features, the shop it comes from and zoomable photos.
- The products in a single data file, so the catalog can be edited without touching the screens.
- The "Buy on WhatsApp" button, which opens a chat with the shop selling the item, with the product name and a link back to its page already filled in.
- A record of each browser's first visit, of every product viewed and of every WhatsApp click.
- A small service of its own that stores those records in a simple database: the event type, the product, the IP address and the browser of the visitor. It keeps a list of the sites allowed to call it.

## Decisions
**WhatsApp is the checkout.** The site shows the products and hands the sale to the shop's WhatsApp. For a small catalog, that avoids building a cart, a checkout and payments.

**Count clicks in-house.** A small service with a simple database answers the questions that matter here: which products get viewed and which lead to a WhatsApp click. The page loads no third-party scripts.

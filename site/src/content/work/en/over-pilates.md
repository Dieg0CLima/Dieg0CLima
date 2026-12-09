---
title: "Over Pilates website"
slug: "over-pilates"
locale: "en"
category: "Websites"
summary: "A multi-page website for a Pilates and physiotherapy studio, with service pages and WhatsApp booking links."
role: "Front-end developer"
period: "2026-04 – 2026-06"
client: "Over Pilates"
status: "In production"
live: "https://www.overpilates.com.br"
stack: ["Nuxt 4", "Vue 3", "Nuxt UI", "Tailwind CSS 4", "TypeScript", "Node.js hosting"]
featured: false
order: 11
cover: "../../../assets/work/over-pilates/01-hero.webp"
highlights:
  - "Service pages for Pilates, physiotherapy, massage therapy and nutrition"
  - "WhatsApp calls to action with pre-filled messages"
  - "Server-generated sitemap.xml and robots.txt"
screens:
  - file: "../../../assets/work/over-pilates/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/over-pilates/02-scroll.webp"
    caption: "Home page, second screen"
  - file: "../../../assets/work/over-pilates/03-scroll.webp"
    caption: "Home page, third screen"
  - file: "../../../assets/work/over-pilates/05-scroll.webp"
    caption: "Home page, further down"
  - file: "../../../assets/work/over-pilates/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
A studio offering Pilates, physiotherapy, massage therapy and nutrition needed a website that explains each service and moves visitors to a conversation on WhatsApp. The site is in Portuguese and aimed at people looking for a studio near them.

## What I built
- The initial site structure: Nuxt app layout, navbar, header, footer, hero section and the home sections (services, differentials, brand story, location).
- The service pages (Pilates, physiotherapy, massage therapy, nutrition), plus about and contact pages, built on a shared internal-page hero component.
- Server routes that generate `sitemap.xml` and `robots.txt` for the production domain.
- Image work (hero images in WebP) and favicons for several platforms and devices.
- The Node.js deploy setup on the hosting provider, and polish on the navigation.

## Key decisions
**Nuxt UI on Nuxt 4.** Starting from the Nuxt UI template gave ready, accessible components and Tailwind 4 theming, so the work could focus on content and layout.

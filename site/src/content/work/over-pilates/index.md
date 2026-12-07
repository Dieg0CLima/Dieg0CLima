---
title: "Over Pilates website"
summary: "A multi-page website for a Pilates and physiotherapy studio, with service pages and WhatsApp booking links."
category: "Websites"
role: "Front-end developer"
period: "2026-04 – 2026-06"
client: "Over Pilates"
status: "In production"
url: "https://www.overpilates.com.br"
stack: ["Nuxt 4", "Vue 3", "Nuxt UI", "Tailwind CSS 4", "TypeScript", "Node.js hosting"]
highlights:
  - "Service pages for Pilates, physiotherapy, massage therapy and nutrition"
  - "WhatsApp calls to action with pre-filled messages"
  - "Server-generated sitemap.xml and robots.txt"
order: 2
showClient: true
featured: true
cover: ./01-hero.webp
coverAlt: "Home page hero on desktop"
gallery:
  - src: ./01-hero.webp
    alt: "Home page hero on desktop"
    caption: "Home page, first screen on desktop."
  - src: ./02-scroll.webp
    alt: "Home page, second screen"
  - src: ./03-scroll.webp
    alt: "Home page, third screen"
  - src: ./05-scroll.webp
    alt: "Home page, further down"
  - src: ./10-mobile.webp
    alt: "Home page on a 390px-wide phone screen"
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

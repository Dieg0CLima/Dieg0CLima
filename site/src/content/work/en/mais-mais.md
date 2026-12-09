---
title: "Mais Mais landing page"
slug: "mais-mais"
locale: "en"
category: "Websites"
summary: "Prototype of the landing page for a regional internet provider's brand, with a city picker, plans and an animated carousel at the top."
role: "Sole developer"
period: "2025-05 – 2025-05"
client: "Mais Mais"
status: "Prototype"
stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Pinia", "GSAP (ScrollTrigger)", "Lucide icons"]
featured: false
order: 15
cover: "../../../assets/work/mais-mais/01-hero.webp"
highlights:
  - "An opening carousel with a pause button and a ring that shows how long until the next slide"
  - "The city picked in the menu is kept so other sections can use it later"
  - "Animations that follow the page scroll"
screens:
  - file: "../../../assets/work/mais-mais/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/mais-mais/03-scroll.webp"
    caption: "Home page, third screen."
  - file: "../../../assets/work/mais-mais/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
Mais Mais is an internet provider brand that serves a few cities in one region. The brand blends internet with lifestyle, and its copy sells fast, stable Wi-Fi with personality. The page introduces the brand, lists its plans (basic, turbo and business) and leads visitors to contact, the customer area and sign-up.

## What I did
I built the prototype on my own, in Nuxt 3.

- A single page with a menu and opening, products, about and contact sections.
- The opening carousel, built from scratch: slides that fade from one to the next, dots, previous and next buttons, and a pause button with a ring that moves on every seven seconds and stops when the mouse is over it.
- The city picker in the menu, kept in a shared place so other sections can use it.
- A section animated along with the scroll.
- The brand colors, with the fonts shipped alongside the site.

## Decisions
**A carousel of my own.** I chose a small component of my own over a carousel library, so the progress ring, pausing on hover and restarting after manual navigation would work together.

**The city in a shared place.** The chosen city is not locked inside the menu. It is kept where other sections can read it, so the page can show plans and offers by city.

**Animation loaded only in the browser.** The page is built on the server without the animation library, which only loads once the page reaches the visitor's browser.

## Where it stands
It is a prototype.

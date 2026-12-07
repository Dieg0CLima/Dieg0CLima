---
title: "Mais Mais landing page"
slug: "mais-mais"
locale: "en"
category: "Websites"
summary: "A landing page prototype for a regional internet provider's brand, with a city selector, plan cards and an animated hero carousel."
role: "Sole developer"
period: "2025-05 – 2025-05"
client: "Mais Mais"
status: "Prototype"
stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Pinia", "GSAP (ScrollTrigger)", "Lucide icons"]
featured: false
order: 15
cover: "../../../assets/work/mais-mais/01-hero.webp"
highlights:
  - "Hero carousel with a circular progress play/pause button"
  - "City selector in the navbar backed by a Pinia store"
  - "Scroll-driven infinite layout animated with GSAP ScrollTrigger"
  - "Plan section for basic, turbo and business plans"
screens:
  - file: "../../../assets/work/mais-mais/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/mais-mais/03-scroll.webp"
    caption: "Home page, third screen"
  - file: "../../../assets/work/mais-mais/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
Mais Mais is an internet-provider brand that serves a few towns in the same region. Its positioning combines connectivity with lifestyle, and the copy pitches fast, stable Wi-Fi with personality. The landing page introduces the brand, lists its plans and points visitors to contact, the customer area and sign-up.

## What I built
- A Nuxt 3 single-page landing with a navbar, hero, products, about and contact sections.
- A hero carousel built from scratch: slides are swapped as dynamic components with a fade transition, bullets and previous/next buttons, and a play/pause button with a circular progress ring that advances the slide every seven seconds and pauses on hover.
- A city selector in the navbar. The selected city lives in a small Pinia store, so other sections can react to the visitor's location later.
- A scroll section animated with GSAP ScrollTrigger, registered through a client-only Nuxt plugin.
- A Tailwind theme with brand colors and self-hosted fonts.

## Key decisions
**Custom carousel instead of a library.** Swiper was installed, but the hero uses its own small component so the progress ring, pause-on-hover and reset on manual navigation work together.

**Location as shared state.** Keeping the city in Pinia rather than in the navbar prepares the page for showing plans and offers per city.

**Client-only animation.** GSAP is loaded in a `.client` plugin, so server rendering does not touch browser-only APIs.

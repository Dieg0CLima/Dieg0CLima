---
title: "Life Link website"
slug: "life-link"
locale: "en"
category: "Websites"
summary: "The institutional landing page of a software and integration consultancy, with a documented design system and a Resend-backed contact form."
role: "Sole developer, in-house"
period: "2026-03 – 2026-03"
client: "Life Link (employer)"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS 4", "Reka UI", "VueUse", "Resend"]
featured: false
order: 13
cover: "../../../assets/work/life-link/01-hero.webp"
highlights:
  - "Single-page landing built from reusable section and UI-kit components"
  - "Design tokens and section patterns documented in the repo"
  - "Contact form sent server-side through Resend, with validation and a honeypot"
  - "Per-page SEO composable and schema.org Organization data"
screens:
  - file: "../../../assets/work/life-link/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/life-link/02-scroll.webp"
    caption: "Home page, second screen"
  - file: "../../../assets/work/life-link/03-scroll.webp"
    caption: "Home page, third screen"
  - file: "../../../assets/work/life-link/04-scroll.webp"
    caption: "Home page, fourth screen"
  - file: "../../../assets/work/life-link/05-scroll.webp"
    caption: "Home page, further down"
  - file: "../../../assets/work/life-link/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
Life Link, the company I work for, builds digital platforms, process automation, system integrations, cloud infrastructure and applied AI for other businesses. It needed a landing page that presents these services, shows partner and client logos, and turns visitors into diagnosis requests.

## What I built
- A Nuxt 4 landing with hero, about, services, partners, clients, call-to-action and contact sections, plus a shared header and footer.
- A small UI kit (Button, Card, Badge, Input, Section, SectionHeader, Container, LogoCarousel) on top of Tailwind 4 theme tokens, so every section is assembled from the same pieces.
- A CSS logo marquee that pauses on hover.
- Scroll-reveal animations driven by a composable that uses the IntersectionObserver API.
- A contact endpoint (`server/api/contact.post.ts`) that validates the fields and the e-mail format, drops bot submissions through a hidden honeypot field and sends the message through the Resend API, using sender and recipient addresses from runtime config.
- A `usePageSeo` composable, a `pt-BR` head setup with title template and icons, and JSON-LD organization data in the footer.

## Key decisions
**Write the design system down first.** The `docs/` folder defines the semantic color tokens, type scale, spacing, states, section structure, responsiveness and accessibility rules (visible focus rings, contrast). The components follow those rules instead of one-off styles.

**Send e-mail from the server.** The form posts to a Nuxt server route, so the e-mail provider key stays on the server and the front end only sees success or validation errors.

**Cheap motion.** Reveal effects use IntersectionObserver and CSS transitions instead of a heavy animation runtime, in line with the performance notes in the UI/UX guidelines.

---
title: "ABA Uniformes website"
slug: "aba-uniformes"
locale: "en"
category: "Websites"
summary: "A static, multi-page catalog site for a uniform manufacturer that turns visitors into quote requests over WhatsApp."
role: "Sole developer"
period: "2026-10 – 2026-10"
client: "ABA Uniformes"
status: "In development"
stack: ["Astro", "TypeScript", "Tailwind CSS 4", "React (islands)", "Playwright", "axe-core", "Vitest", "Vercel"]
featured: false
order: 12
cover: "../../../assets/work/aba-uniformes/01-hero.webp"
highlights:
  - "Static Astro site with React used only for interactive islands"
  - "Catalog, model pages and portfolio built from schema-validated JSON content"
  - "Every quote link built by one helper that pre-fills a WhatsApp message"
  - "Playwright + axe end-to-end tests, contrast tests on design tokens"
  - "Release checks for placeholders and SEO; strict CSP and security headers"
screens:
  - file: "../../../assets/work/aba-uniformes/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/aba-uniformes/03-scroll.webp"
    caption: "Home page, third screen"
  - file: "../../../assets/work/aba-uniformes/04-scroll.webp"
    caption: "Home page, fourth screen"
  - file: "../../../assets/work/aba-uniformes/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
A uniform manufacturer wanted a proper website to replace a single WordPress landing page. The only business goal is to get visitors to ask for a quote on WhatsApp. There is no shop, login, backend or contact form.

## What I built
- A multi-page static site: home, a uniform catalog filtered by segment, a detail page per model, a portfolio with a carousel, folders and an image viewer, plus about, contact, privacy policy (LGPD) and 404 pages.
- Content collections in JSON (models, portfolio, testimonials) validated by schemas, so the client's content can change without touching components.
- A single config file for business name, contacts and hours, and one `buildWhatsAppUrl` helper that builds every quote link with a pre-filled message.
- A small script that redirects anchors from the old page (such as `#modelos`) to the new routes and keeps query strings like UTM tags.
- Design tokens limited to the brand colors, with unit tests that check text/background contrast ratios.

## Key decisions
**Astro with React only as islands.** Pages and layouts are `.astro` and ship as plain HTML. React loads only where a component needs interaction, which keeps JavaScript small and lets the site run under a strict `script-src 'self'` policy.

**Guardrails in the build.** A placeholder scan fails a release build if sample content or a WhatsApp link not built by the helper is left in. An SEO check validates robots, sitemap and redirects in the output.

**Tests as the spec.** Playwright tests, including axe accessibility checks, were written per requirement before the implementation, along with Vitest unit tests for the pure helpers.

**Self-hosted fonts and a locked-down CSP.** Fonts are bundled, so the page makes no third-party requests. `vercel.json` sets the CSP, `nosniff`, a referrer policy and a permissions policy.

---
title: "Regional ISP website and plan builder"
slug: "mcd-telecom-site"
locale: "en"
category: "Websites"
summary: "Public website for a regional fiber ISP: plans by state, a plan builder with add-ons that hands off to WhatsApp, a coverage map and campaign landing pages."
role: "Sole developer"
period: "2024-09 – 2026-11"
client: "MCD Telecom"
status: "In production"
live: "https://mcdtelecom.com.br"
stack: ["Vue 3", "Vite", "PrimeVue", "Tailwind CSS", "Pinia", "Leaflet", "Docker", "Nginx", "GitHub Actions"]
featured: true
order: 9
cover: "../../../assets/work/mcd-telecom-site/01-hero.webp"
highlights:
  - "Plan builder: pick a plan, add value-added services, see the monthly total"
  - "Hands the chosen plan, add-ons and total to WhatsApp as a pre-filled message"
  - "Coverage map of served cities built with Leaflet and GeoJSON"
  - "Cookie consent that loads the tag manager only after opt-in"
  - "Docker image published to GHCR on every push to main"
screens:
  - file: "../../../assets/work/mcd-telecom-site/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/mcd-telecom-site/02-scroll.webp"
    caption: "Home page, second screen"
  - file: "../../../assets/work/mcd-telecom-site/03-scroll.webp"
    caption: "Home page, third screen"
  - file: "../../../assets/work/mcd-telecom-site/04-scroll.webp"
    caption: "Home page, fourth screen"
  - file: "../../../assets/work/mcd-telecom-site/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
A regional fiber internet provider sells residential and business plans in several cities across more than one state. Its website is where people check coverage, compare plans and start a sale, which the commercial team then closes over WhatsApp.

## What I built
- A Vue 3 + Vite single-page site with home, company, services, business and legal pages.
- A city and state selector backed by a Pinia store. Plans load from per-state JSON files, so each region shows its own catalog and prices.
- A plan builder: plan cards open a dialog where the visitor adds value-added services (add-ons). The dialog shows the monthly total with add-ons and builds a WhatsApp message listing the plan, included services, chosen add-ons and estimated total.
- A coverage map with Leaflet that plots served cities from a GeoJSON file, with custom markers and popups.
- Campaign landing pages under `/lp` (a fiber landing page, later rebuilt) and an opening-event page. The site-wide chat widget is hidden on these routes so the pages stay focused.
- A cookie banner with categories. The analytics tag manager script is injected only after the visitor accepts that category.
- A Dockerfile that serves the build with Nginx and a GitHub Actions workflow that builds and pushes the image to GHCR on pushes to `main` and version tags.

## Key decisions
**WhatsApp as the checkout.** Sales are closed by people, so the site does not take orders. It sends a structured message with everything the seller needs: plan, add-ons and estimated total.

**Static JSON per state instead of a backend.** Plans and coverage change rarely, so they ship as JSON files fetched by region. This keeps the site a static bundle served by Nginx.

**Consent before tracking.** Analytics scripts are not in the initial HTML. They load only after opt-in through the cookie banner.

---
title: "Regional ISP website and plan builder"
slug: "mcd-telecom-site"
locale: "en"
category: "Websites"
summary: "Website for a regional fiber provider where visitors check coverage in their city, build a plan with add-ons and send the finished order to the sales team on WhatsApp."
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
  - "Visitors build a plan with add-ons, see the monthly total and send it all to WhatsApp as a ready-made message"
  - "Each state shows its own plans and prices"
  - "Visitor analytics scripts only load after the visitor accepts cookies"
screens:
  - file: "../../../assets/work/mcd-telecom-site/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/mcd-telecom-site/02-scroll.webp"
    caption: "Home page, second screen."
  - file: "../../../assets/work/mcd-telecom-site/03-scroll.webp"
    caption: "Home page, third screen."
  - file: "../../../assets/work/mcd-telecom-site/04-scroll.webp"
    caption: "Home page, fourth screen."
  - file: "../../../assets/work/mcd-telecom-site/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
A regional fiber internet provider sells home and business plans in several cities across more than one state. The website is where people check whether the provider serves their city, compare plans and start a purchase. In Brazil, WhatsApp is how many businesses talk to customers, and here the sales team closes each sale there.

## What I did
I built the site on my own, in Vue 3.

- The home, company, services, business and legal pages.
- City and state selection. Plans and prices change with the chosen region.
- The plan builder: opening a plan lets the visitor add extra services and see the monthly total. The site then writes a WhatsApp message with the plan, what it includes, the chosen add-ons and the estimated total.
- The coverage map with the cities served, with custom markers and pop-ups.
- Campaign pages (one of them, for fiber, was later rebuilt) and a page for an opening event. On those pages the site's chat window stays hidden so it does not pull attention away.
- The cookie notice, by category.
- Automatic publishing: every update to the main version of the code produces a package ready to go live.

## Decisions
**The site prepares the chat, and a salesperson closes.** A person closes the sale, so the site takes no orders. It hands the salesperson a message with the plan, the add-ons and the estimated total, so they do not have to ask again what the customer picked.

**Plans in files, no server.** Plans and coverage rarely change, so they live in data files per state that the site fetches by region. The site stays a set of ready-made files that is simple to host.

**Visitor analytics only with consent.** The visitor analytics code is not part of the page. It only loads after the visitor accepts that category in the cookie notice.

## Where it stands
Live at mcdtelecom.com.br.

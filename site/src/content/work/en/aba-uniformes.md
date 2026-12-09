---
title: "ABA Uniformes website"
slug: "aba-uniformes"
locale: "en"
category: "Websites"
summary: "Catalog website for a uniform maker, built to replace an old landing page and lead visitors to ask for a quote on WhatsApp."
role: "Sole developer"
period: "2026-10 – present"
client: "ABA Uniformes"
status: "In development"
stack: ["Astro", "TypeScript", "Tailwind CSS 4", "React (islands)", "Playwright", "axe-core", "Vitest", "Vercel"]
featured: false
order: 12
cover: "../../../assets/work/aba-uniformes/01-hero.webp"
highlights:
  - "Every quote link is built in one place, so the number and the message never differ between pages"
  - "Publishing fails if sample text or a hand-made WhatsApp link is left behind"
  - "In-browser accessibility tests written before the code, and contrast tests for the brand colors"
screens:
  - file: "../../../assets/work/aba-uniformes/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/aba-uniformes/03-scroll.webp"
    caption: "Home page, third screen."
  - file: "../../../assets/work/aba-uniformes/04-scroll.webp"
    caption: "Home page, fourth screen."
  - file: "../../../assets/work/aba-uniformes/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
A uniform maker wanted a real website in place of a single WordPress landing page. There is one goal: get visitors to ask for a quote on WhatsApp. There is no shop, no login and no contact form.

## What I did
I built the site on my own, in Astro.

- The pages: home, a uniform catalog filtered by sector, a page for each model, a portfolio with a carousel and photo gallery, about, contact, privacy policy and an error page.
- The client's content (models, portfolio, testimonials) in data files that are checked automatically. Text and models can change without touching the layout.
- A single file with the company name, contacts and opening hours, and a single function that builds every quote link with the message already written.
- A small script that sends links from the old page to the new pages without losing campaign parameters.
- The brand colors set in one place, with tests that make sure text stays readable on them.

## Decisions
**Ready-made pages, JavaScript only where needed.** Pages are generated ready-made at publish time, and only the clickable parts load code. The site stays light and works under a security rule that forbids any outside script.

**The build blocks content mistakes.** If sample text is left over, or a WhatsApp link did not go through the central function, publishing fails. Another check covers the sitemap and redirects.

**Tests before code.** I wrote the browser tests, accessibility checks included, from each requirement and before the implementation.

**Nothing from third parties.** Fonts ship with the site, so the page makes no requests to other servers, and the hosting sends the security headers.

## Where it stands
In development.

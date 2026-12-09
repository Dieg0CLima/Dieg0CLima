---
title: "Life Link website"
slug: "life-link"
locale: "en"
category: "Websites"
summary: "The website of the company I work for, a software and integration consultancy, built on visual rules documented before the code."
role: "Sole developer, in-house"
period: "2026-03 – 2026-03"
client: "Life Link, where I work"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS 4", "Reka UI", "VueUse", "Resend"]
featured: false
order: 13
cover: "../../../assets/work/life-link/01-hero.webp"
highlights:
  - "Rules for color, type, spacing and accessibility written before the components"
  - "A contact form that sends through the server, keeps the email service key hidden and stops bots"
  - "Each page with its own title and description for Google, and the company details shared with search engines"
screens:
  - file: "../../../assets/work/life-link/01-hero.webp"
    caption: "Home page, first screen on desktop."
  - file: "../../../assets/work/life-link/02-scroll.webp"
    caption: "Home page, second screen."
  - file: "../../../assets/work/life-link/03-scroll.webp"
    caption: "Home page, third screen."
  - file: "../../../assets/work/life-link/04-scroll.webp"
    caption: "Home page, fourth screen."
  - file: "../../../assets/work/life-link/05-scroll.webp"
    caption: "Home page, further down."
  - file: "../../../assets/work/life-link/10-mobile.webp"
    caption: "The same page on a phone."
    mobile: true
---
## Context
Life Link, the company I work for, builds digital platforms, process automation, system integrations, cloud infrastructure and applied AI for other companies. It needed a page that presented those services, showed partner and client logos and led visitors to request an assessment.

## What I did
I built the page on my own, in Nuxt 4.

- The opening, about, services, partners, clients, call-to-action and contact sections, with header and footer.
- A small kit of reusable components, so every section is put together from the same pieces.
- A strip of logos that scrolls by itself and stops when the mouse is over it.
- Animations that start when each section comes into view.
- The contact form: it checks the fields and the email address, drops bot submissions with a hidden field and sends the message through Resend, an email service.
- Each page's own title and description, and the company details in a format search engines can read.

## Decisions
**Document the visual rules first.** Before the components, I wrote down the rules for color, type, spacing, states, section structure, screen sizes and accessibility, such as visible focus and contrast. The components follow those rules instead of each having its own loose style.

**Email goes out through the server.** The form sends its data to the site's server, and the server talks to the email service. That service's key never reaches the browser.

**Light animation.** The animations use features built into the browser, with no heavy animation library.

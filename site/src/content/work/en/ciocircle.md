---
title: "CIOCIRCLE"
slug: "ciocircle"
locale: "en"
category: "Websites"
summary: "Website, members area and admin panel for an association of IT leaders, where the team builds its own forms and checks people into events with QR code tickets."
role: "Sole developer"
period: "2026-03 – 2026-12"
client: "CIOCIRCLE"
status: "In development"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Nuxt UI", "IBM Carbon (web components)", "Ruby on Rails 8.1", "PostgreSQL", "Devise + JWT", "Active Storage / S3", "Kamal"]
featured: true
order: 10
cover: "../../../assets/work/ciocircle/01-home.webp"
highlights:
  - "The team creates new sign-up, application and survey forms without a developer"
  - "Passwordless login with a code sent by email"
  - "QR code tickets with a digital signature and no personal data inside"
screens:
  - file: "../../../assets/work/ciocircle/01-home.webp"
    caption: "Public site home."
  - file: "../../../assets/work/ciocircle/02-about.webp"
    caption: "About."
  - file: "../../../assets/work/ciocircle/03-events.webp"
    caption: "Events."
  - file: "../../../assets/work/ciocircle/04-event-calendar.webp"
    caption: "Event calendar."
  - file: "../../../assets/work/ciocircle/05-journey.webp"
    caption: "Annual journey of events."
  - file: "../../../assets/work/ciocircle/09-join.webp"
    caption: "Membership application, with the consent Brazil's data protection law (LGPD) requires."
  - file: "../../../assets/work/ciocircle/11-admin.webp"
    caption: "Admin dashboard."
  - file: "../../../assets/work/ciocircle/12-admin-events.webp"
    caption: "Admin: events."
  - file: "../../../assets/work/ciocircle/13-admin-surveys.webp"
    caption: "Admin: surveys."
  - file: "../../../assets/work/ciocircle/14-admin-members.webp"
    caption: "Admin: membership requests."
  - file: "../../../assets/work/ciocircle/15-admin-messages.webp"
    caption: "Admin: messages from the contact form."
  - file: "../../../assets/work/ciocircle/10-login.webp"
    caption: "Members area login."
---
## Context
CIOCIRCLE is an association of IT leaders in Brazil. It needed a website and a place to run its day-to-day work: events and yearly journeys, membership applications, photo galleries, surveys and media kit requests. The project has a public site, an area for members and a panel where the team publishes content and handles what comes in. On top of that, a new area called the Hub is being built for initiatives, organizations, guests and tickets.

Almost everything at the association runs through forms, and the forms change all the time: applications, event sign-ups, evaluations, surveys. Coding each one by hand would never keep up. The Hub raised the bar on security and personal data: login without passwords, several member profiles with different access, tickets that could not be forged, and rules for keeping, anonymizing and deleting guests' data, as required by LGPD, Brazil's data protection law. None of it could touch the public site, which was closed to changes while the Hub was being built.

## What I did
I work on the project alone, from the server to the screens.

- The public site in Nuxt 4: about, services, partner benefits, events with a calendar, journeys, galleries, surveys, contact, media kit and membership application.
- The admin panel for events and sign-ups, galleries and photos, journeys, form templates, surveys and answers, users and messages.
- Forms built from templates stored on the server, with several steps and a progress bar.
- The Ruby on Rails server, with separate areas for the public, for login and for administration.
- Login with a code sent by email. The code is never written to a queue or a log, and attempts are limited.
- The Hub features: member sign-up and profiles, organizations, initiatives, invitations, QR code tickets and check-in at the door.
- A record of who did what, and automatic tasks that delete guests' data when the retention period ends.
- A demo of the whole site that opens without a server, with made-up data.

## Decisions
**A form is data, not a page.** Sign-ups, evaluations, applications and surveys are templates with sections and fields stored on the server. The team creates a new form in the admin panel and the site renders any of them the same way. No new release is needed.

**Drop passwords.** I chose login with a six-digit code sent by email only. There is a single attempt counter per email, reserved before the code is checked, so two simultaneous tries cannot get around the limit. Nobody can use the login to find out whether an email is registered.

**New design only in the new area.** The Hub uses IBM Carbon, IBM's set of interface components. The public site and the admin panel keep what they already had. That keeps the change to the new screens and leaves the existing site untouched.

**Signed tickets with no personal data.** A ticket's QR code carries a digital signature, so a fake ticket cannot be made, and it holds no name, email or ID number. Every invalid ticket gets the same generic message, and the signing keys can be replaced with every ticket reissued at once.

## Where it stands
In development. The public site, the members area and the admin panel are built, and the Hub is being built on top of them.

---
title: "CIOCIRCLE"
summary: "Public website, member area and admin back office for an association of IT leaders, with events, forms, galleries and a growing member hub."
category: "Websites"
role: "Sole developer"
period: "2026-03 – 2026-12"
client: "CONFRATIC (CIOCIRCLE)"
status: "In development"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Nuxt UI", "IBM Carbon (web components)", "Ruby on Rails 8.1", "PostgreSQL", "Devise + JWT", "Active Storage / S3", "Kamal"]
highlights:
  - "Public site, member area and admin back office on one Nuxt app and one Rails API"
  - "Template-driven forms for applications, event registration and surveys"
  - "Passwordless login with one-time e-mail codes and atomic attempt limits"
  - "Ed25519-signed QR tickets with key rotation, revocation and check-in"
  - "Single-file static demo of the whole site with a simulated API in the browser"
order: 2
showClient: true
featured: true
cover: ./01-home.webp
coverAlt: "Association home page hero"
gallery:
  - src: ./01-home.webp
    alt: "Association home page hero"
    caption: "Public site home."
  - src: ./02-about.webp
    alt: "About page with mission, vision and values"
    caption: "About."
  - src: ./03-events.webp
    alt: "Events list with highlight cards"
    caption: "Events."
  - src: ./04-event-calendar.webp
    alt: "Events calendar grouped by month"
    caption: "Event calendar."
  - src: ./05-journey.webp
    alt: "Annual journey page with stops and counters"
    caption: "Annual journey of events."
  - src: ./09-join.webp
    alt: "Membership application form with consent checkbox"
    caption: "Membership application with LGPD consent."
  - src: ./11-admin.webp
    alt: "Admin dashboard with content and inbox counters"
    caption: "Admin dashboard."
  - src: ./12-admin-events.webp
    alt: "Admin events table"
    caption: "Admin: events."
  - src: ./13-admin-surveys.webp
    alt: "Admin surveys table"
    caption: "Admin: surveys."
  - src: ./14-admin-members.webp
    alt: "Admin membership requests"
    caption: "Admin: membership requests."
  - src: ./15-admin-messages.webp
    alt: "Admin contact messages"
    caption: "Admin: contact inbox."
  - src: ./10-login.webp
    alt: "Members area login"
    caption: "Members area login."
---

## Context
An association of IT leaders in Brazil needed a public presence and a place to run its activities. These include events and annual journeys, membership applications, photo galleries, surveys and media-kit requests. The product has three faces: a public institutional website, a member area, and an admin back office where staff publish content and handle incoming requests. A newer "Hub" area is being built on top of it for initiatives, organizations, guests and tickets.

## The problem
The association's activity depends on forms that change often: membership applications, event registration and evaluation, and surveys. Hard-coding each one would not keep up, so forms had to be defined as data. The Hub then raised the bar on security and personal data. It needed login without passwords, role-based access for several member profiles, signed tickets for check-in, and retention and anonymization rules for guests under Brazil's data protection law (LGPD). All of this had to be added without breaking the public site, which the plan treats as frozen.

## What I built
- The public site in Nuxt 4: about pages, services, agreements, events with a calendar, journeys, galleries, surveys, contact, media kit and membership application.
- An admin back office for events (with registrations), galleries and photo uploads, journeys, form templates, surveys and responses, users, messages and media-kit requests.
- A dynamic forms layer (`useDynamicForm` and `FieldRenderer`) driven by templates served by the API, with multi-step progress.
- A Rails 8.1 API with `public`, `auth` and `admin` namespaces, thin controllers, one service per flow, and a uniform `{success, data, meta, errors}` envelope.
- Passwordless login by e-mail code. The code is generated inside the background job and never passes through the queue or logs, with an atomic attempt counter per e-mail and rate limiting via rack-attack.
- Hub features: membership and profile registration ("Participe"), organizations, initiatives, guests and invitations, tickets with QR codes, and check-in.
- An audit log, a transactional domain-events outbox, and retention and purge jobs for guest data.

## Architecture
The Nuxt app talks to the Rails API only through `useApi`. It sends a Devise JWT in the `Authorization` header (allowlisted, so logout revokes it), and route middleware (`guest`, `auth`, `member`, `admin`) guards pages. On the Hub routes, composables and pages never call `$fetch` directly. They go through injected service factories, so tests can swap in a fake API.
- **Web:** Nuxt UI and Tailwind v4 for the site and admin. IBM Carbon web components, wrapped in Vue `Hub*` components, are used only under `/hub/*` and for check-in.
- **API:** PostgreSQL, Solid Queue/Cache/Cable (no Redis), Pundit for authorization, Active Storage on S3 in production and local disk in development.
- **Deploy:** the API ships as a Docker image with Kamal and Thruster, with a separate staging configuration. The repo also has an AWS Amplify build file for the web.

## Key decisions
**Forms as data, not pages.** Registration, evaluation, application and survey forms are templates with sections and fields stored in the API. Admins create new forms without a deploy, and the front end renders them generically.

**Login only by code.** The ADR removes passwords in favour of six-digit e-mail codes. It uses a single attempt counter per normalized e-mail, reserved before comparing to avoid race conditions, so the endpoint cannot be used to check whether an e-mail exists.

**Carbon only where it pays off.** The Hub adopts IBM Carbon through its web components, but the public site and the admin stay on Nuxt UI. This limits the change to new routes and leaves the existing site untouched.

**Signed, minimal ticket payloads.** QR tickets use a versioned format with canonical JSON and an Ed25519 signature, with no personal data inside. Every validation failure returns the same generic error, and the API supports key rotation and bulk re-issue.

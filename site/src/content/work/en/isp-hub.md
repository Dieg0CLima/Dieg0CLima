---
title: "ISP Hub"
slug: "isp-hub"
locale: "en"
category: "Management systems"
summary: "Prototype of a hub that walks each new customer of an internet provider through every step, from the coverage check to the technician's visit, and records what happened at each one."
role: "Sole developer"
period: "2026-03 – 2026-04"
status: "Prototype"
stack: ["Ruby on Rails 8", "PostgreSQL (JSONB)", "Solid Queue", "Vue 3", "TypeScript", "Vue Flow", "TanStack Table", "Tailwind CSS 4", "VitePress", "Docker"]
featured: false
order: 9
highlights:
  - "If the same request arrives twice, the customer is not signed up twice"
  - "Switching suppliers, such as the credit check provider, is just a settings change, with no new release"
  - "A refusal, such as no coverage, takes another path instead of becoming an error"
screens: []
---
## Context
For every new customer, an internet provider repeats the same sequence: qualify the lead, check coverage at the address, run a credit check, generate and sign the contract, schedule the installation and register the customer in the management system. Then come the technician's visit and the satisfaction surveys. ISP Hub is a prototype that brings those steps into one place, so a chatbot, the internal team or a partner can start the process and see where it stands.

Each step depends on a different outside service (credit check, e-signature, management system, coverage map), and each provider may use different suppliers. Without a shared way to run the steps, a retry can register the customer twice, it is hard to tell where a process got stuck, and changing suppliers means changing code and shipping a new version.

## What I did
I built the prototype alone: the Ruby on Rails server, the Vue 3 dashboard and the documentation.

- An engine that runs the sequences, such as "full sign-up", "credit check" or "technician arrival", right away or in the background.
- Retrying a failed process: it resumes from the first step that did not finish, without repeating the ones that worked.
- Installation tracking: technician arrival and departure, customer confirmation, a panic button the customer can use to call for help during the visit, a rating for the technician worked out from whether the agreed deadline was met, photos, a speed test, the customer's rating and a series of scheduled satisfaction surveys.
- Automatic notifications to other systems when a process moves forward. Each one is signed with a key shared by the two systems, so the receiver knows it really came from the Hub.
- Step sequences each provider can put together its own way, from a list of known steps.
- The dashboard, with each sequence drawn as a diagram.
- A simulation mode and a chat engine, to demo how a new customer is served from start to finish.
- A documentation site in Portuguese, with the architecture decisions and the API reference. When the code changes, an automated process drafts an update to the documentation, which waits for review before it goes in.

## Decisions
**One system, split into parts.** I chose a single system split into separate parts over several independent services. At this stage, several services would have cost too much to run and maintain.

**The same request never creates two sign-ups.** Every request carries an identifier. If it arrives again, the Hub returns the process that already exists, and the database blocks the duplicate even when both requests arrive at the same moment.

**When a step says no.** When a step refuses, for example because there is no coverage at the address, the process takes another path, such as adding the address to a waiting list, and finishes normally.

**Suppliers picked in the settings.** Which credit, signature or management system each provider uses is stored in the database. Switching suppliers is a settings change, with no new release.

**The simulation follows the real path.** The demo goes through the same path as real use and only swaps the outside services for simulators. It produces the same steps, events and records as a real process.

## Where it stands
It is a prototype. Most connections to outside services are still simulated; customer qualification can already read CSV or XLSX spreadsheets.

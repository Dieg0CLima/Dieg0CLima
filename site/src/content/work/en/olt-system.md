---
title: "OLT System"
slug: "olt-system"
locale: "en"
category: "Dashboards & platforms"
summary: "A product internet providers use to switch on and watch over each customer's fiber connection. It replaces, one piece at a time, the first version, which I also built."
role: "Sole developer"
period: "2026-08 – present"
client: "MCD Telecom"
status: "Partly in production"
stack: ["Elixir/OTP", "Phoenix", "PostgreSQL", "Oban", "SNMP", "Vue 3", "TypeScript", "IBM Carbon", "Docker"]
featured: false
order: 8
cover: "../../../assets/work/olt-system/06-ont-detail.webp"
highlights:
  - "Every change to the stored commands runs through a simulation, which never touches a production OLT"
  - "The old version is retired one function at a time, with both running side by side before each switch"
  - "Commands for each OLT brand and model live in the system and can change without a new release"
screens:
  - file: "../../../assets/work/olt-system/06-ont-detail.webp"
    caption: "ONT detail: optical signal, distance and traffic, with the history of each reading. Without a live reading from the OLT, the field says there is no reading."
  - file: "../../../assets/work/olt-system/05-topology-map.webp"
    caption: "Fiber network map for one area: points of presence, splice boxes and distribution boxes, with alerts."
  - file: "../../../assets/work/olt-system/02-olts.webp"
    caption: "OLT list, with fictitious equipment and addresses."
  - file: "../../../assets/work/olt-system/03-olt-detail.webp"
    caption: "OLT detail: ONT totals, readings and history."
  - file: "../../../assets/work/olt-system/04-onts.webp"
    caption: "Activated ONTs, each showing the stage it is in."
  - file: "../../../assets/work/olt-system/07-ctos.webp"
    caption: "Distribution boxes in one area, with free and used ports."
  - file: "../../../assets/work/olt-system/08-ceos.webp"
    caption: "Splice boxes linked to the OLT port their fiber comes from."
  - file: "../../../assets/work/olt-system/13-alerts.webp"
    caption: "Network alerts, with acknowledge and silence."
  - file: "../../../assets/work/olt-system/14-access-profiles.webp"
    caption: "Access profiles: who can see and do what."
  - file: "../../../assets/work/olt-system/15-audit.webp"
    caption: "A record of every change and who made it."
  - file: "../../../assets/work/olt-system/16-branding.webp"
    caption: "Each installation carries the provider's brand."
  - file: "../../../assets/work/olt-system/00-login.webp"
    caption: "Login."
---
## Context
A fiber internet provider connects every customer to a central piece of equipment called an OLT. At the customer's home sits the ONT, the small fiber box. Before the customer can get online, someone has to authorize that ONT on the OLT. After that, the team keeps an eye on signal, traffic and the physical path the fiber takes to the house. OLT System is the web application for that work, used by the network operations team (the NOC) and by field technicians. It is a product to sell to providers, and each one gets its own installation, under its own brand. Today it serves MCD Telecom.

The first version, which I also wrote, in Ruby on Rails, was already in use. It worked, but its structure had problems: two parallel ways of representing the same thing, permissions checked in only part of the system, and equipment commands tangled up with database writes. Replacing it in one go was risky: this code sends commands to real equipment, and a bug knocks customers offline.

## What I did
I wrote the whole new version, from the server to the screens. The server is in Elixir, a language built for systems that do many things at once and keep failures isolated, so a problem with one OLT does not take the others down.

- Talking to the OLTs in two ways: terminal commands (SSH or Telnet) to configure them, and SNMP, the standard protocol for reading network equipment, to measure signal and traffic.
- Background tasks: regular collection of readings, a check that what the system has on record matches what is actually on the OLT, and import of the virtual networks (VLANs) configured on it. They all start switched off, and operators turn them on, reschedule or trigger them from the screen.
- Its own login or the company directory (LDAP), profiles that limit each user to a region or a partner, and a log of every denied action.
- The Vue 3 dashboard: OLT and ONT screens, the authorization flow, the fiber network map, alerts and user management.
- A single-file installer that also checks the installation, upgrades, rolls back, and takes and restores backups.

## Decisions
**The switch happens one function at a time.** I chose to migrate one function at a time instead of switching everything over in a day. Each function goes through three stages: the old version answers; both run together so the results can be compared; the new one takes over. Functions that only read, such as signal readings and the map, move before the ones that change the equipment, and moving each function to the new version is done by a person, by hand, and recorded in the configuration.

**Commands are tested before they reach the equipment.** The commands for each OLT brand and model are stored in the system, and the provider can adjust them. That is why every change to those commands first goes through a simulation. The system checks that the command is well formed, shows what it looks like with the values filled in and, if the provider has a lab OLT, runs the command there. The simulation never uses a production OLT, so mistakes in the wording and the values show up before they reach a customer.

**When an activation stops halfway.** Activating an ONT takes several commands in a row, and sometimes one fails halfway. The system records exactly which steps finished. It only undoes them on its own when it knows what was applied; otherwise it flags the operation for someone to review.

**One piece of code for every OLT brand.** The part that talks to the OLTs is kept apart from the business rules. Instead of separate code for each brand there is a single piece, and what changes between brands is the stored commands. Every conversation with an OLT also has its own time limit: if one OLT hangs, only that operation fails, and the rest carry on.

## Where it stands
Already in production at MCD Telecom for activating customers and for mapping splice and distribution boxes. The rest is still in development, moving over function by function from the first version.

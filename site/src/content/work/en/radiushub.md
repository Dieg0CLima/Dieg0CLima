---
title: "RadiusHub"
slug: "radiushub"
locale: "en"
category: "Network & Telecom"
summary: "Controls who gets onto an internet provider's network and who administers its equipment, and brings the logs that equipment produces into one place so the team can investigate an incident."
role: "Full-stack developer"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "In development"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
featured: false
order: 4
highlights:
  - "An access change made in the dashboard takes effect at once, with no server reconfiguration"
  - "Search across device logs, including by IP address"
  - "Each customer is kept isolated from the others, and that isolation is checked and fixed in repeated code reviews"
screens: []
---
## Context
A network provider has to control two kinds of access. One is subscribers and staff getting onto the network through routers, switches and Wi-Fi access points; the standard for that is called RADIUS. The other is administrators logging into that equipment to configure it, governed by a standard called TACACS+. RadiusHub handles both. It is built for network operations (NOC) and security teams and serves several customers kept isolated from one another. Beyond access control, it gathers the logs the equipment emits, so the team can investigate what happened.

## How it was built
I worked as a full-stack developer on the product. The server is in Ruby on Rails and the dashboard in Vue 3, and the work included:

- The product specification: requirements and the first architecture decisions.
- The connection to FreeRADIUS, the RADIUS server, and to tac_plus-ng, the TACACS+ one. Both read users, groups and devices from the same database as the dashboard.
- The log path: devices send their logs, which are gathered in a dedicated search database (OpenSearch). Older logs are removed automatically, and there is an alert when a device stops sending logs.
- The investigation screens: log search, investigation by IP address, the result of each login attempt and an audit of what administrators did.
- The TACACS+ side: groups, users and the lists of commands each administrator may type on each device.
- Hardening the security of the servers and dependencies, including fixing data leaks between customers.
- The day-to-day for operators: the company's visual standard, a dashboard fully in Portuguese and a getting-started checklist.
- The catalog of equipment vendors, which moved out of configuration files and became editable on a screen.

## Decisions
**The dashboard and the access servers share one database.** FreeRADIUS and tac_plus-ng read straight from the data the dashboard writes. A change made in the dashboard takes effect at once, without regenerating configuration files.

**Logs from every device in one place.** Network and access logs go to the same search database. The team can match a login session with what the device recorded and investigate by IP address.

**Isolation between customers, checked again.** Since several customers share one installation, the code went through repeated reviews to make sure one customer cannot see another's data. Those reviews found leaks, which were fixed.

## Where it stands
In development.

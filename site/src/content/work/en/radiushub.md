---
title: "RadiusHub: RADIUS, TACACS+ and log observability for network operations"
slug: "radiushub"
locale: "en"
category: "Network & Telecom"
summary: "Multi-tenant RADIUS and TACACS+ access control with centralized log search, built for ISP network operations (NOC) and security teams."
role: "Full-stack developer"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "In development"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
featured: false
order: 4
highlights:
  - "Users, groups and NAS managed in the app, authenticated live by FreeRADIUS over SQL"
  - "TACACS+ device-admin AAA with per-command sets, backed by the same database"
  - "Syslog and AAA accounting ingested by Vector into OpenSearch, with IP investigation"
  - "Tenant isolation by realm, verified and fixed through repeated code audits"
screens: []
---
## What it is
Network providers need to control two kinds of access. One is subscribers and staff reaching the network through routers, switches and access points (RADIUS). The other is administrators logging into those devices (TACACS+). RadiusHub is a multi-tenant platform (serving several customers, isolated from one another) for both, aimed at NOC and security teams, and it combines AAA with search over the logs those devices emit.

## How it was built
A Rails API with PostgreSQL serves a Vue 3 console. FreeRADIUS reads NAS clients and user/group attributes from the same database through `rlm_sql`, so a change in the console takes effect without regenerating config. tac_plus-ng does the same for device administration through an external MAVIS adapter. NAS syslog and TACACS+ accounting go through Vector into OpenSearch. Rails queries OpenSearch for search and correlation, and Sidekiq runs scheduled jobs for log sources and alerts.

- **Product spec:** requirements and the first twelve ADRs (Rails API, Vue/PrimeVue, FreeRADIUS, PostgreSQL, OpenSearch, Vector, raw logs vs normalized events).
- **Log pipeline:** OpenSearch and Vector in Compose, index template and ISM bootstrap, log search, session-to-log correlation and an inactive-source job.
- **Investigation UI:** log search and IP investigation screens, a post-auth (radpostauth) view and an admin audit screen.
- **TACACS+ integration:** a tac_plus-ng image, an external MAVIS adapter that reads PostgreSQL directly, API and screens for device-admin groups, users and command sets, and accounting through a dedicated Vector pipeline.
- **Hardening:** fixes for cross-tenant leaks, non-root containers, Postgres/Redis bound to local interfaces, HSTS/CSP, GitHub Actions pinned by SHA, and dependency CVE fixes.
- **Operator experience:** company design system, a collapsible sidebar, a full PT-BR translation, a first-steps checklist, and a shared CRUD table/dialog abstraction with component tests.
- **RADIUS vendor catalogue:** moved from YAML into database tables, with its own admin screen.

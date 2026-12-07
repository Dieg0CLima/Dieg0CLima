---
title: "RadiusHub: RADIUS, TACACS+ and log observability for network operations"
summary: "Multi-tenant RADIUS and TACACS+ access control with centralized log search, built for ISP network operations (NOC) and security teams."
category: "Network & Telecom"
role: "Full-stack developer"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "In development"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
highlights:
  - "Users, groups and NAS managed in the app, authenticated live by FreeRADIUS over SQL"
  - "TACACS+ device-admin AAA with per-command sets, backed by the same database"
  - "Syslog and AAA accounting ingested by Vector into OpenSearch, with IP investigation"
  - "Tenant isolation by realm, verified and fixed through repeated code audits"
order: 4
showClient: true
---

## Context
Network providers need to control two kinds of access. One is subscribers and staff reaching the network through routers, switches and access points (RADIUS). The other is administrators logging into those devices (TACACS+). RadiusHub is a multi-tenant platform for both, aimed at NOC and security teams, and it combines AAA with search over the logs those devices emit.

## The problem
A NOC needs more than authentication: it needs to see what devices are logging, who changed what on a router and from which IP. Item-by-item audits of the existing code found no real FreeRADIUS integration, no tenant isolation enforced and almost no tests. My work was to write the product spec, fix those gaps, and add what operations still lacked: log search, device-admin AAA and security hardening.

## What I built
- **Product spec:** requirements and the first twelve ADRs (Rails API, Vue/PrimeVue, FreeRADIUS, PostgreSQL, OpenSearch, Vector, raw logs vs normalized events).
- **Log pipeline:** OpenSearch and Vector in Compose, index template and ISM bootstrap, log search, session-to-log correlation and an inactive-source job.
- **Investigation UI:** log search and IP investigation screens, a post-auth (radpostauth) view and an admin audit screen.
- **TACACS+ integration:** a tac_plus-ng image, an external MAVIS adapter that reads PostgreSQL directly, API and screens for device-admin groups, users and command sets, and accounting through a dedicated Vector pipeline.
- **Hardening:** fixes for cross-tenant leaks, non-root containers, Postgres/Redis bound to local interfaces, HSTS/CSP, GitHub Actions pinned by SHA, and dependency CVE fixes.
- **Operator experience:** company design system, a collapsible sidebar, a full PT-BR translation, a first-steps checklist, and a shared CRUD table/dialog abstraction with component tests.
- **RADIUS vendor catalogue:** moved from YAML into database tables, with its own admin screen.

## Architecture
A Rails API with PostgreSQL serves a Vue 3 console. FreeRADIUS reads NAS clients and user/group attributes from the same database through `rlm_sql`, so a change in the console takes effect without regenerating config. tac_plus-ng does the same for device administration through an external MAVIS adapter. NAS syslog and TACACS+ accounting go through Vector into OpenSearch. Rails queries OpenSearch for search and correlation, and Sidekiq runs scheduled jobs for log sources and alerts.

## Key decisions
**JWT with a denylist (ADR-0018).** Operators had always used JWT, even though an earlier ADR chose opaque tokens. The ADR records what actually runs: HS256 with a 15-minute TTL and revocation through a PostgreSQL denylist, so authentication does not depend on Redis.

**TACACS+ through a live database adapter (ADR-0021).** tac_plus-ng was chosen over classic tac_plus because it supports a dynamic backend, so no static config has to be generated. Testing against real infrastructure showed users from one organisation authenticating on another organisation's devices. The root cause was a shared MAVIS cache, fixed at the source, and a per-device tag check stays in place as a second layer. Accounting uses its own internal port, not the public syslog ports.

**Audits as a working practice.** Dated audits in `decisions/` re-check every earlier finding against the code, not the docs. One of them found that CI hadn't run for 32 commits.

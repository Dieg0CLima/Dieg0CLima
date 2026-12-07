# Brief: diegoclima.com.br, portfolio site redesign

> For Claude Design. Design the site first (layout, visual system, components, all pages and states). The approved design will then be implemented in code (Astro 7, static, GitHub Pages) by Claude Code, so please hand back something implementable (see "What to deliver" at the end).

## 1. Who and why

- **Owner:** Diego Costa Lima, Full Stack Developer, Brasília, DF, Brazil. Technologist degree in Systems Analysis and Development (ADS).
- **Positioning:** builds software that runs internet service providers (ISPs): from SNMP on the OLT to the screen in the NOC. Also business platforms and websites.
- **Goal of the site:** a real portfolio, **not an extension of the GitHub profile**. Visitors (tech leads, recruiters, ISP / business clients) should understand in one minute what Diego builds, then go deep into case studies with screens, architecture and decisions.
- **Language:** English (all copy below is final draft copy in English).
- **Domain:** https://diegoclima.com.br

## 2. Hard rules (content)

1. **Do not invent anything**: no metrics, results, testimonials, clients, logos, dates, job titles, links or contact channels beyond what is in this document. If a layout needs a number that doesn't exist, drop the element.
2. **Contact:** GitHub only (`https://github.com/Dieg0CLima`). No e-mail, phone, LinkedIn or form.
3. **Only Diego's own work** is shown. Co-authored parts were already removed from the copy; keep it that way.
4. **B2G Sales CRM is anonymous**: never show a client/brand name for it, and it has **no screenshots** (only text).
5. Clients may be named where this document names them (`Client:` field).
6. Screenshots were captured locally with **fictitious data**; the case study gallery says so ("Captured locally with fictitious data").
7. Some case studies have **no screenshots** (by design). Their cards and pages must look intentional without an image (e.g. typographic / diagram-style cover), not broken.

## 3. Visual direction (current system, keep or evolve)

- Inspired by **IBM Carbon**: g100 (dark) and white (light) themes. Black, dark blue and white, which are Diego's preferred colors.
- **Dark and light themes**, following the OS by default, with a manual toggle that persists. Both themes must pass WCAG AA contrast.
- Tokens currently in use:

| Token | Dark | Light |
|---|---|---|
| bg0 (page) | #000000 | #ffffff |
| bg1 (surface) | #161616 | #f4f4f4 |
| layer (cards) | #262626 | #e8e8e8 |
| border | #393939 | #c6c6c6 |
| primary | #0f62fe | #0f62fe |
| accent | #4589ff | #0f62fe |
| link | #78a9ff | #0043ce |
| text | #ffffff | #161616 |
| text2 | #c6c6c6 | #525252 |
| text3 | #8d8d8d | #525252 |
| success | #42be65 | #198038 |

- **Fonts:** IBM Plex Sans (400/600/700) and IBM Plex Mono (400), self-hosted.
- **Current motifs** (optional to keep): a subtle 32px grid background, a terminal-style block, a small animated OLT→splitter→ONT topology drawing in the hero, a painted penguin avatar (image provided by Diego), and "status lights" in the footer (ONT online · tests passing · coffee deserved).
- Motion must respect `prefers-reduced-motion`. No heavy JS; the site is static.
- Screenshots are 1440×900 desktop captures (some 390-wide mobile, 420-wide on Questbound) in light or dark UIs of the products themselves. The design must frame screenshots from very different products consistently (device frame, border, shadow, or similar).

## 4. Site map

1. **Home `/`**
   - Hero: name, tagline, support line, tech line, location, CTAs ("See my work" → /work/, "GitHub").
   - Selected work: 6 featured case studies (cards with cover, category, client if named, title, summary, top stack chips) and a link to all case studies.
   - About.
   - "From the OLT to the NOC" pipeline.
   - Principles.
   - Tech stack.
   - Contact.
   - Footer.
2. **Work index `/work/`**: all case studies grouped by category (Network & Telecom, Business platforms, Websites, Side projects), with jump links and counts.
3. **Case study `/work/<slug>/`**
   - Breadcrumb, title, summary.
   - Facts: Role, Period, Client (only if named), Status (only if set), Live link (only if set).
   - Stack chips, cover screenshot, highlights, body sections, "Screens" gallery with captions and a lightbox, previous/next navigation.
   - Pages without screenshots skip the cover and gallery.
4. A **404 page** (not designed yet).

States to design:
- dark and light themes;
- mobile (390px), tablet and desktop (1280–1440px);
- lightbox open;
- card hover/focus;
- keyboard focus.

## 5. Home content

**Name:** Diego Costa Lima  
**Tagline:** Full Stack Developer · Network & Telecom Software  
**Support line:** I build software that runs internet service providers: from SNMP on the OLT to the screen in the NOC.  
**Tech line:** Elixir · Ruby · TypeScript · Vue  
**Location:** Brasília, DF, Brazil  
**Education:** Technologist degree in Systems Analysis and Development (ADS)

### About (bullets)
- I build software for ISPs: GPON provisioning, OLT/ONT telemetry, fiber topology maps, DNS and RADIUS, all integrated with Zabbix.
- I work across the stack: Ruby on Rails APIs, Elixir/OTP services, Python microservices and Vue 3 / React frontends in TypeScript.
- I ship things people can install: Docker images on GHCR, one-command production installers and CI on GitHub Actions.
- I care about honest data: if a value doesn't exist, the screen says so instead of making up a number.
- In my spare time I build Questbound, an offline-first virtual tabletop for RPGs in Rust + Tauri + Vue.

### Focus areas
- **Network & Telecom:** GPON/OLT provisioning over SNMP, Zabbix integration, DNS (Knot, BIND, RPZ) and FreeRADIUS
- **Backend:** Ruby on Rails APIs, Elixir/OTP services with Oban, FastAPI/Flask microservices, PostgreSQL
- **Frontend:** Vue 3 + TypeScript, Nuxt, React, Astro and design systems (IBM Carbon)
- **Delivery:** Docker, one-command production installers, GHCR images and GitHub Actions

### From the OLT to the NOC (pipeline, 5 steps)
1. **SOURCE**: OLT / ONT (GPON · SNMP)
2. **COLLECT**: Elixir/OTP + Oban (provisioning · telemetry)
3. **MONITOR**: Zabbix (live status · traffic)
4. **SERVE**: Rails (APIs · multi-tenant)
5. **OPERATE**: NOC map (Vue 3 + TypeScript)
Lead: "The path most of my work lives on: from the fiber to the operator's screen."

### Principles
1. Never fabricate data: an honest empty state beats a fake number.
2. Scalable by default: pagination, queues and indexes from day one.
3. Architecture decisions become ADRs, not hallway memory.
4. Validate against real equipment, not just a green test.

### Tech stack
- **Languages:** Ruby, Elixir, TypeScript, JavaScript, Python, Rust, Shell
- **Frameworks:** Ruby on Rails, Phoenix, FastAPI, Flask, Fastify, Vue.js, Nuxt, React, Astro, Vite, Tailwind CSS, IBM Carbon, Leaflet, Tauri, Godot, OpenCV
- **Data & infra:** PostgreSQL, Redis, Sidekiq, Oban, Docker, Nginx, Caddy, GitHub Actions
- **Network:** GPON, OLT/ONT, SNMP, Zabbix, Knot DNS, Knot Resolver, BIND, RPZ, FreeRADIUS

### Contact
- GitHub: https://github.com/Dieg0CLima
- Public repositories: [olt_installer](https://github.com/Dieg0CLima/olt_installer), [zabbix-map-api](https://github.com/Dieg0CLima/zabbix-map-api)

### Footer
"If the ONT is online and the tests are green, the coffee is well deserved." · status lights: ONT online · tests passing · coffee deserved

### Selected work (featured on Home, in this order)
1. OLT System
2. NOC Network Map
3. Regional ISP website and plan builder
4. CIOCIRCLE
5. Over Pilates website
6. Questbound

## 6. Case studies (final draft copy)

All 16, in display order. Screenshot files are in the attached `portfolio-design-assets.zip`, under `<slug>/`.


---

### OLT System

- **Slug:** `olt-system`  
- **Category:** Network & Telecom  
- **Summary:** GPON management platform for ISPs: provisions and monitors ONTs across OLTs, replacing an earlier Rails service flow by flow.  
- **Role:** Sole developer  
- **Period:** 2026-08 – 2026-11
- **Status:** In development
- **Stack:** Elixir/OTP, Phoenix, PostgreSQL, Oban, SNMP, Vue 3, TypeScript, IBM Carbon, Docker
- **Featured on Home:** yes
- **Highlights:**
  - ONT provisioning on OLTs via CLI templates stored as validated YAML, with dry-run
  - Native SNMP telemetry, ONT discovery and drift reconciliation against real equipment
  - Strangler-fig migration from the v1 service, routed per business flow (v1/shadow/v2)
  - Neutral-network model: partners, scoped RBAC with fine-grained actions, audit log
  - Self-contained production installer with doctor, upgrade, backup and restore
- **Cover:** `olt-system/05-topology-map.webp`
- **Screens (11):**
  - `olt-system/05-topology-map.webp`: Topology map: POPs, CEOs and CTOs of one locality, with alert legend.
  - `olt-system/02-olts.webp`: OLT inventory (fictitious OLTs on documentation IPs).
  - `olt-system/03-olt-detail.webp`: OLT detail: ONT totals, telemetry cards and history. Empty values stay empty instead of being made up.
  - `olt-system/04-onts.webp`: Provisioned ONTs with their state machine status.
  - `olt-system/07-ctos.webp`: CTOs of a locality with splitter and port occupancy.
  - `olt-system/08-ceos.webp`: Splice closures (CEOs) linked to OLT slot/PON.
  - `olt-system/13-alerts.webp`: Network alerts with acknowledge and silence flows.
  - `olt-system/14-access-profiles.webp`: Fine-grained access profiles (RBAC).
  - `olt-system/15-audit.webp`: Audit trail of every change.
  - `olt-system/16-branding.webp`: White-label branding per installation.
  - `olt-system/00-login.webp`: Login.

#### Context
ISPs running GPON networks manage optical line terminals (OLTs) and the customer ONTs attached to them: authorizing ONTs, reading optical levels, tracking where each fiber goes. OLT System is a single-tenant, white-label platform for that work, meant to be installed once per provider, with a web console for NOC operators and field teams.

#### The problem
An earlier Rails service already provisioned and monitored ONTs in production, but its own design review lists the debts: two parallel domain models, three different ways of deciding an OLT's vendor, authorization applied to only a few endpoints, database transactions wrapped around Telnet commands, and SNMP done by shelling out to CLI tools. Replacing it in one cutover was risky: the code controls physical equipment, so a regression disconnects customers in the field.

#### What I built
- An Elixir umbrella API (10 OTP apps) with a pure domain core, an ONT state machine and use cases behind ports.
- A generic CLI driver that runs vendor/model-specific command sets and templates (YAML, database as source of truth) over SSH/Telnet, with a per-OLT lock and declarative output parsing.
- An SNMP adapter on OTP's native `:snmp` for telemetry, ONT discovery and position lookup, driven by a per-vendor OID catalog.
- Background jobs on Oban: periodic telemetry collection, drift reconciliation between the database and the real OLT, VLAN import; all automations start disabled and are toggled, rescheduled or triggered from the UI.
- A migration app that reads the v1 database by polling and routes each business flow as `:v1`, `:shadow` or `:v2`.
- Own authentication (Bcrypt, opaque tokens stored only as SHA-256 hashes), LDAP login, roles with geographic/partner scopes, fine-grained access profiles and audited denials.
- A Vue 3 + IBM Carbon console: OLT and ONT screens, ONT authorization flow, outside-plant topology on a Leaflet map (closures, splitters, terminal boxes), alerts with silences and history, automation and queue panels, partner and user admin, white-label branding.
- Docker dev environment, `mix release` production images and a single-file installer with doctor, upgrade/rollback, backup and restore.

#### Architecture
The backend follows a hexagonal layout enforced by the umbrella: `core` holds entities, use cases and ports and depends on nothing else; adapters (`persistence`, `auth`, `queue`, `snmp_adapter`, `device_drivers`, `web`) implement those ports and are wired by configuration. Phoenix runs API-only: REST/JSON plus Channels for live alerts, PON diagnostics and telemetry.

- `web` (Phoenix/Bandit) -> `core` use cases -> ports
- `device_drivers` (SSH/Telnet CLI) and `snmp_adapter` (SNMP v2c) talk to the OLTs
- `persistence`, `auth`, `queue` each use their own Ecto repo on a dedicated PostgreSQL
- `migration` reads the v1 PostgreSQL read-only and syncs OLTs by their v1 id
- `olt_web` (Vue 3, Pinia, Carbon, Leaflet) consumes the API and channels

#### Key decisions
**Strangler fig instead of a rewrite cutover.** Each business flow migrates on its own: read flows (telemetry, topology) before writes to equipment, a shadow period running alongside v1, and promotion only by a manual decision recorded in config (ADR 0012).

**Hexagonal umbrella on Elixir/OTP.** Ports in a pure core and one OTP app per adapter make the dependency rule a compile-time boundary, and OTP supervision gives per-operation timeouts and fault isolation when talking to OLTs (ADRs 0001-0003, 0013).

**Command sets as configuration, with a mandatory dry-run.** Vendor commands live as versioned YAML in the database, editable per installation; a three-level dry-run (structure, variable substitution, lab OLT when available) must pass before a change applies, and never runs against production OLTs (ADRs 0014, 0016, 0017).

**Partial failures classified, not guessed.** Drivers return exactly which steps completed; the core compensates automatically only when every executed step had a deterministic answer, otherwise it flags the operation for a human (ADRs 0013, 0018).

**One generic driver, templates carry the vendor difference.** Instead of a driver per vendor, templates are keyed by vendor, OLT model and action, with a compatibility guard between template and OLT (ADR 0028).


---

### NOC Network Map

- **Slug:** `noc-zabbix-map`  
- **Category:** Network & Telecom  
- **Summary:** Network map and inventory for an ISP's NOC: fiber routes, sites and devices drawn on a map, with live Zabbix status on every link.  
- **Role:** Sole developer  
- **Period:** 2026-02 – 2026-10
- **Client:** MCD Telecom
- **Status:** In production
- **Stack:** Ruby on Rails, Vue 3, TypeScript, PostgreSQL, Zabbix API, Action Cable, IBM Carbon, Leaflet, Playwright, Docker
- **Featured on Home:** yes
- **Highlights:**
  - Map editor for sites, devices and fiber cables, with live Zabbix metrics on each link
  - Link classification from Zabbix items: traffic level, port down, CRC/error alerts
  - Fiber splice (fusion) diagrams per cable with draft, validation, publish and snapshots
  - KMZ/KML import through a provider pipeline with preview before apply
  - Multiple Zabbix connections via JSON-RPC API or direct read on its database
- **Cover:** `noc-zabbix-map/03-map-editor.webp`
- **Screens (8):**
  - `noc-zabbix-map/03-map-editor.webp`: Map editor: POPs and fiber cables of a fictitious metro backbone.
  - `noc-zabbix-map/03b-site-inspector.webp`: Selecting a POP opens an inspector with its devices and live ICMP status.
  - `noc-zabbix-map/02-network-maps.webp`: Maps are visual workspaces, with KMZ import.
  - `noc-zabbix-map/04-sites.webp`: Sites inventory, the source of truth for the map.
  - `noc-zabbix-map/06-devices.webp`: Devices inventory linked to sites and Zabbix hosts.
  - `noc-zabbix-map/07-device-detail.webp`: Device detail with interfaces and Zabbix monitoring tabs.
  - `noc-zabbix-map/08-zabbix-connections.webp`: Zabbix connections (API or database).
  - `noc-zabbix-map/05-site-detail.webp`: Site detail.

#### Context
A regional ISP's network operations center watches its backbone in Zabbix, but Zabbix does not know where the fiber physically runs or which cable connects which site. This project gives the NOC a single map of the network: points of presence, devices and fiber routes on a geographic map, each one tied to the Zabbix hosts and items that describe its health.

#### The problem
The operational picture was split between the monitoring system and whatever documented the physical plant. Operators had no view that answered "which link is saturated or down, and where is it" in one place. The map also had to accept existing outside-plant drawings (KMZ files), authenticate against the company's Active Directory, and keep working on an internal network without external CDNs for fonts and assets.

#### What I built
- A Rails 8 API (`/api/v1`) with JWT auth, LDAP/Active Directory login with local fallback, and admin/editor/viewer roles.
- A network model of maps, sites (POPs), nodes, cables with polyline points, devices and device interfaces.
- Zabbix connections per organization in API, database or hybrid mode, with a local cache of hosts and items and direct reads on PostgreSQL or MySQL Zabbix databases.
- Cable monitoring: Zabbix items bound to a cable by role (bandwidth in/out, status, errors, CRC) and turned into an operational state, traffic level and alert level.
- Real-time map updates over Action Cable: a channel per map, with payload builders for node metrics, cable metrics and recent events.
- Fiber splice diagrams per cable, edited as a draft, validated, published and versioned with snapshots.
- KMZ/KML import with a provider registry, archive/KML parsing, input guards and a choice of new or existing map as destination.
- A Vue 3 + TypeScript front with a Leaflet map editor, inventory pages, device dashboards and a custom fusion-diagram layout and routing engine, migrated to IBM Carbon web components, with Playwright end-to-end tests for the main flows.

Alongside the map, I also built a companion **report service** (Rails, with Python/pandas/matplotlib/fpdf2 called through PyCall) and a small Nuxt front for it: it links customers from the ISP's ERP systems to Zabbix interfaces and generates PDF traffic, equipment and DDoS reports from Zabbix trends.

#### Architecture
The API keeps controllers thin and puts logic in service objects grouped by domain, with a `Zabbix::` layer for the JSON-RPC client and the database fetchers. The front is organized by domain (maps, inventory, monitoring, Zabbix) with services injected through a plugin rather than created ad hoc.

- `zabbix-map-front` (Vue 3, Pinia, Carbon, Leaflet) -> REST `/api/v1` + Action Cable `MapChannel`
- `zabbix-map-api` (Rails 8, Devise-JWT, Solid Queue/Cable) -> PostgreSQL
- `Zabbix::*` fetchers -> Zabbix JSON-RPC API or Zabbix database (read-only)
- `MapMetricsBroadcastJob` -> pushes node/cable metrics and events to subscribed maps
- Deploy: Docker images on GHCR, composed with PostgreSQL

#### Key decisions
**Two ways to reach Zabbix.** Each connection can use the JSON-RPC API, read the Zabbix database directly, or both, with a local host/item cache so map rendering does not hammer Zabbix.

**Link health derived on the server.** The API classifies each cable from its bound items (traffic level, port down, physical alert) and sends a normalized payload, so the front only renders state.

**Import through a canonical format.** Providers (KMZ first) translate to an internal versioned contract; the import engine never knows the source format, and every run supports preview before apply and produces a report.

**Single tenant per installation.** The API was built multi-organization, and is being moved behind a tenancy resolver (`TENANCY_MODE`) toward one customer per deploy, keeping the multi mode compatible during the transition.

**Carbon web components, self-hosted fonts.** The front moved from PrimeVue to IBM Carbon in phases, with IBM Plex bundled locally because production runs on an internal network.


---

### FB DNS: managed Knot DNS for ISPs

- **Slug:** `dns-for-isps`  
- **Category:** Network & Telecom  
- **Summary:** A licensed, centrally managed DNS appliance for ISPs: Knot Resolver or Knot DNS nodes, a local admin UI, and a multi-tenant central.  
- **Role:** Full-stack developer (central and local management layer)  
- **Period:** 2025-11 – 2026-10
- **Client:** FB Consultoria
- **Stack:** Ruby on Rails, FastAPI, Vue 3, PrimeVue, Go, Knot Resolver, Knot DNS, PostgreSQL, Sidekiq, Docker
- **Highlights:**
  - Multi-tenant central that licenses installations through a signed handshake
  - Per-node appliance API that runs Knot Resolver or Knot DNS (authoritative)
  - Authoritative zones with AXFR/IXFR, NOTIFY, TSIG, ACLs and DNSSEC key rollover
  - Front end that enables screens from runtime capabilities, not API versions
  - One-file installer with dry-run, doctor, upgrade, backup, restore and rollback
- **Screens:** none (text only)

#### What it is
A network consultancy sells DNS to regional internet providers as a packaged product. Each provider runs one or more DNS nodes on its own network, either as a recursive resolver for subscribers or as an authoritative server for its zones. The consultancy manages licences, resolver policy and RPZ blocklists for all of those providers from one central system.

#### How it was built
Two tiers. The central tier is a Rails API with PostgreSQL and Sidekiq (scheduled RPZ sync and compliance jobs), with its own Vue admin UI. Every provider node runs a Docker stack in host network mode: the Knot engine, the Go local agent, the FastAPI local API and the Vue local front end. The local API talks to the central over HTTPS with an installation token. It reaches the Knot engine only through the agent.

- **Central API (Rails 8):** tenants, users, licences, installations, bootstrap tokens, resolver configs, upstream resolvers and RPZ profiles/zones.
- **Licensing:** handshake that evaluates licence state (active, grace period, suspended, revoked, expired), installation limits and a score-based machine fingerprint match, and records every decision as a licence event.
- **Central front end (Vue 3, PrimeVue):** tenant details, users, resolver configs, the RPZ catalogue and an RPZ zone admin screen.
- **Local API (FastAPI, SQLite):** a per-node appliance for bootstrap, local auth, resolver config apply/validate, RPZ, metrics, events, and authoritative zone management (primary/secondary zones, transfer profiles, NOTIFY, ACL policies, DNSSEC keys, DS export).
- **Local front end (Vue 3):** typed DNS config form, Monaco editor, config diffs, dashboards and zone observability.
- **Local agent (Go):** a minimal HTTP service that lets the local API restart containers and run allow-listed `kresctl`/`knotc` commands.
- **Installer (bash):** `fb-dns-install.sh` with `install`, `doctor`, `upgrade`, `backup`, `restore` and `uninstall`, and the Compose files embedded in the script.


---

### RadiusHub: RADIUS, TACACS+ and log observability for network operations

- **Slug:** `radiushub`  
- **Category:** Network & Telecom  
- **Summary:** Multi-tenant RADIUS and TACACS+ access control with centralized log search, built for ISP network operations (NOC) and security teams.  
- **Role:** Full-stack developer  
- **Period:** 2026-06 – 2026-10
- **Client:** FB Consultoria
- **Status:** In development
- **Stack:** Ruby on Rails, Vue 3, PrimeVue, FreeRADIUS, tac_plus-ng (TACACS+), PostgreSQL, OpenSearch, Vector, Sidekiq, Docker Compose
- **Highlights:**
  - Users, groups and NAS managed in the app, authenticated live by FreeRADIUS over SQL
  - TACACS+ device-admin AAA with per-command sets, backed by the same database
  - Syslog and AAA accounting ingested by Vector into OpenSearch, with IP investigation
  - Tenant isolation by realm, verified and fixed through repeated code audits
- **Screens:** none (text only)

#### What it is
Network providers need to control two kinds of access. One is subscribers and staff reaching the network through routers, switches and access points (RADIUS). The other is administrators logging into those devices (TACACS+). RadiusHub is a multi-tenant platform for both, aimed at NOC and security teams, and it combines AAA with search over the logs those devices emit.

#### How it was built
A Rails API with PostgreSQL serves a Vue 3 console. FreeRADIUS reads NAS clients and user/group attributes from the same database through `rlm_sql`, so a change in the console takes effect without regenerating config. tac_plus-ng does the same for device administration through an external MAVIS adapter. NAS syslog and TACACS+ accounting go through Vector into OpenSearch. Rails queries OpenSearch for search and correlation, and Sidekiq runs scheduled jobs for log sources and alerts.

- **Product spec:** requirements and the first twelve ADRs (Rails API, Vue/PrimeVue, FreeRADIUS, PostgreSQL, OpenSearch, Vector, raw logs vs normalized events).
- **Log pipeline:** OpenSearch and Vector in Compose, index template and ISM bootstrap, log search, session-to-log correlation and an inactive-source job.
- **Investigation UI:** log search and IP investigation screens, a post-auth (radpostauth) view and an admin audit screen.
- **TACACS+ integration:** a tac_plus-ng image, an external MAVIS adapter that reads PostgreSQL directly, API and screens for device-admin groups, users and command sets, and accounting through a dedicated Vector pipeline.
- **Hardening:** fixes for cross-tenant leaks, non-root containers, Postgres/Redis bound to local interfaces, HSTS/CSP, GitHub Actions pinned by SHA, and dependency CVE fixes.
- **Operator experience:** company design system, a collapsible sidebar, a full PT-BR translation, a first-steps checklist, and a shared CRUD table/dialog abstraction with component tests.
- **RADIUS vendor catalogue:** moved from YAML into database tables, with its own admin screen.


---

### Network backup compliance engine

- **Slug:** `network-backup-compliance`  
- **Category:** Network & Telecom  
- **Summary:** A Rust service that parses network device config backups from nine vendors and returns security compliance and firmware status to local agents.  
- **Role:** Sole developer  
- **Period:** 2026-09 – 2026-09
- **Client:** FB Consultoria
- **Status:** In development
- **Stack:** Rust, axum, serde, SQLite (rusqlite), Oxidized
- **Highlights:**
  - Config parsers for nine vendors: MikroTik, Huawei, Juniper, Cisco, A10 and others
  - Compliance scan for insecure settings and missing protections, scored 0–100
  - Firmware inventory read from the backup itself, compared with the rest of the fleet
  - Per-installation token auth with hashed tokens and constant-time comparison
- **Screens:** none (text only)

#### Context
Network providers back up the running configuration of their routers, switches, OLTs and firewalls with Oxidized. This service is the central part of a backup product: agents at customer sites send it the configs they collect, and it explains what those configs mean for security and maintenance.

#### The problem
A raw config backup only tells you that something changed. Operators also want to know whether a device is exposed (telnet on, default SNMP community, management reachable from the WAN), whether it lacks basic protections (no border drop rule, no NTP, no AAA), and whether its firmware is behind. Every vendor writes its config differently, so that analysis needs a real parser for each one. This logic is the most valuable part of the product, so it had to live separately from the agent that runs at customer sites.

#### What I built
- **`fb-backup-parse-intel`:** pure functions over config text, with parsers for MikroTik RouterOS, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom and ZTE, all mapped to one `Device` model.
- **Compliance engine:** rules for insecure settings and for missing protections. Matched lines are kept as evidence with passwords, secrets and SNMP communities redacted, and each device gets a 0–100 score.
- **Firmware inventory:** reads the hardware model and software version from the backup. A device counts as outdated against the newest version of the same vendor and release train in the fleet, or against a curated baseline that shows its review date.
- **`fb-backup-contract`:** a types-only crate shared by the agent and the central, so neither side carries the other's logic.
- **`fb-backup-central-api` (axum):** `POST /v1/analyze`, `POST /v1/assess-fleet` and a health check, behind installation-ID and token headers. Installations are registered in SQLite through an admin CLI.

#### Architecture
It is a Cargo workspace with three crates. The parser crate has no network, git or database dependencies, so the local agent can still use it as a git dependency. The HTTP service is stateless apart from the installations table. Change classification (what changed in a diff) moved back to the local engine, and the central handles full-config analysis and fleet-level firmware assessment.

#### Key decisions
**Split the analysis out of the agent's repository.** Parsing and compliance became their own repo, so the central service's deploy secrets and access are kept apart from the agent's, and fewer people need to see the parsing code.

**Parsers as pure functions.** Taking text in and returning a `Device` out keeps the parsers easy to test with sample configs and reusable on both sides of the split.

**Two definitions of "outdated firmware".** Comparing against the fleet itself never goes stale and is easy to check. A curated baseline catches the case where every device is on the same old version, and the UI shows the baseline's review date so analysts know how far to trust it.

**One compliance engine.** All posture scoring lives in this engine, after two screens scoring the same device separately showed contradictory grades.


---

### ISP Hub

- **Slug:** `isp-hub`  
- **Category:** Network & Telecom  
- **Summary:** A multi-tenant integration hub that orchestrates ISP onboarding and field-installation workflows as audited, idempotent flows.  
- **Role:** Sole developer  
- **Period:** 2026-03 – 2026-04
- **Status:** Prototype
- **Stack:** Ruby on Rails 8, PostgreSQL (JSONB), Solid Queue, Vue 3, TypeScript, Vue Flow, TanStack Table, Tailwind CSS 4, VitePress, Docker
- **Highlights:**
  - Flow engine with per-step records, classified events and audit trail
  - Idempotent flow creation keyed on idempotency key + tenant scope
  - Conditional branches: rejections run handling steps instead of failing
  - Provider selection per capability and tenant at runtime, no redeploy
  - Sandbox simulations and a chat engine to demo onboarding end to end
- **Screens:** none (text only)

#### Context
Internet service providers run the same sequence for every new customer: qualify the lead, check address coverage, run a credit check, generate and sign a contract, schedule the installation and register the customer in the ERP. After that comes the field visit and follow-up surveys. ISP Hub is a platform that puts these steps behind one versioned API so chatbots, back-office tools and partners can trigger and track them.

#### The problem
Each step depends on a different external system (credit bureau, e-signature, ERP, coverage data), and each provider may use different vendors. Without a common execution model, retries cause duplicate side effects, failures are hard to trace across systems, and switching a vendor means a code change and a deploy. The architecture docs also call out the risk of business rules spreading through controllers and models as more capabilities are added.

#### What I built
- **hub_api**: a Rails 8 API-only app with `/api/v1` resources for flows, customers, contracts, appointments, provider configs, webhooks and analytics.
- A flow engine (`StartFlow`, `EnqueueFlow`, `FlowOrchestrator`, `ProviderResolver`) that runs named pipelines such as `full_onboarding`, `credit_check` or `installation_checkin`, either inline or in the background with Solid Queue.
- Retry and replay of failed flows: a retry rebuilds the context from completed steps and resumes from the first step that did not finish, linked to the parent flow.
- Installation workflows: technician check-in/check-out, customer confirmation, a panic button for the customer during the visit, an installer score based on SLA time, photos, speed test and customer rating, and a sequence of satisfaction surveys scheduled with delayed jobs.
- Signed outbound notifications: per-flow callbacks and registered webhook endpoints, both signed with HMAC-SHA256 over timestamp and body.
- Flow templates stored in the database, so a tenant can define its own step sequence from a registry of known steps.
- **hub_ui**: a Vue 3 + TypeScript console (dashboards, flows, customers, funnel, installers, surveys, settings) with pipeline graphs drawn in Vue Flow.
- **integration-hub-docs**: a VitePress site in Portuguese with architecture docs, nine ADRs and an API reference rendered from an OpenAPI file with vitepress-openapi.

#### Architecture
The API is a modular monolith. A request to `POST /api/v1/flows` is authenticated (optional bearer token per API consumer), validated against a canonical contract and handed to `StartFlow`. `StartFlow` checks idempotency, creates the `Flow`, picks a pipeline for the `flow_type` and runs it. Each step writes a `FlowStep` with its input and output in JSONB and emits a `FlowEvent` classified as domain, integration or audit event, tagged with request, flow, lead and tenant IDs. Steps call capabilities (credit, address, contract, scheduling, network, ERP, customer qualification) through ports, and a provider factory picks the adapter from the database config. Most adapters are still simulators. Customer qualification can already read from CSV or XLSX files.

- `hub_ui` calls `hub_api` over REST.
- `hub_api` CI sends a `repository_dispatch` event to the docs repo, where a workflow drafts documentation updates and opens a pull request.

#### Key decisions
**Modular monolith over microservices.** Capabilities are separated into `application/domain/ports/adapters` folders inside one Rails app. The reorganization plan rejected microservices as too costly at this stage.

**Idempotency on a composite key.** Flows are unique on `idempotency_key` (from `X-Idempotency-Key` or the request ID) plus a tenant scope. A duplicate request returns the existing flow, and a database constraint covers the race condition (ADR-0003).

**Business halts are outcomes, not failures.** A step can return `halt: :reason`. The orchestrator then runs the branch for that reason, for example adding the address to a coverage waitlist, and the flow still completes (ADR-0008, ADR-0009).

**Provider choice in the database.** `ProviderConfig` replaced environment variables, so a provider can be switched per capability and per tenant without a deploy (ADR-0009).

**Simulation reuses the real pipeline.** The sandbox injects simulator adapters into the same `StartFlow` path, so simulated runs produce the same steps, events and audit trail as real ones (ADR-0008).


---

### B2G Sales CRM

- **Slug:** `crm-b2g`  
- **Category:** Business platforms  
- **Summary:** A sales CRM for a company that sells software to public-sector bodies, covering the deal from lead and pricing to tender, contract and after-sale.  
- **Role:** Back-end developer and planning lead  
- **Period:** 2026-08 – 2026-11
- **Status:** In development
- **Stack:** Ruby on Rails 8 (API-only), PostgreSQL, Devise + JWT, Pundit, AASM, GoodJob, rswag / OpenAPI, Active Storage (S3), Kamal
- **Highlights:**
  - Sales funnel as a state machine, with a business-rule guard on every stage transition
  - Approval levels stored as data: one polymorphic approval flow for four kinds of record
  - Pricing engine: markup, reverse calculation, price floor, readjustment projection
  - In-house e-signature with SHA-256 document hashes and a public verification page
  - Clients for Brazilian public procurement APIs, with retries, logs and feature flags
- **Screens:** none (text only)

#### Context
This is a B2G sales CRM for a company that sells software to public-sector bodies in Brazil. Its users are the company's own teams (sales, pre-sales, legal, finance, technical and admin). They track public bodies and their contacts, qualify tenders, price bids, take part in procurement sessions and manage the contracts that come out of them.

#### The problem
Selling to government follows procurement law, not a generic sales pipeline. A deal has to move through qualification, bid/no-bid, pricing, proposal, dispute session, ranking, award follow-up and contract. Each step has its own documents, deadlines and approvals, and the pricing work had been done in spreadsheets. I broke the original requirements matrix into about 160 atomic, testable requirements before choosing a stack.

#### What I built
- The planning repository: requirements breakdown, data model, roles and approval matrix, phased roadmap, acceptance criteria and launch/rollback runbooks.
- A Rails 8 API covering public bodies and contacts, leads, qualification scoring, opportunities, pricing scenarios, proposals and dispute sessions with bids.
- The later stages in the same API: ranking, award follow-up (price registration records, purchase orders), contracts and amendments, and dashboards with CSV/XLSX/PDF export.
- A pricing engine with cost composition, taxes, markup, reverse calculation, price floor, below-cost detection and contract readjustment projection.
- Authentication hardening: JWT only in the `Authorization` header, account lockout, login rate limiting, and TOTP MFA for users who can approve.
- Background jobs with GoodJob for deadline alerts and for syncing with PNCP, Compras.gov.br, Portal da Transparência and TCU. All syncs are off by default behind environment flags.

#### Architecture
The system has a planning repo that is the source of truth for decisions and a Rails API-only backend. A separate single-page app consumes the API through an OpenAPI contract generated from RSpec request specs (rswag).
- **API:** PostgreSQL, Devise + devise-jwt, Pundit policies per resource, AASM on `Oportunidade`, Alba serializers, Active Storage on S3, and GoodJob for jobs and cron on Postgres, so there is no Redis.
- **Deploy:** a Kamal config with separate web and job roles behind a TLS proxy.

#### Key decisions
**Two kinds of access, kept separate.** Each user has a job role (which modules they work in) and an approval level (which value and margin bands they can approve). Hard-coded rules like "only directors approve X" are avoided. Approval bands live in a `regras_alcada` table, so changing a band needs no deploy.

**Permissions computed on the backend, two layers deep.** Coarse permissions come once with `/me`. Per-record permissions come in each record's JSON as `permitted_actions`, computed by Pundit. Clients only read them to decide what to show; Pundit enforces them on every request.

**Guards on funnel transitions.** Each stage change in the AASM funnel checks a business condition first. For example, a proposal needs an approved pricing scenario, and a dispute needs an approved proposal. Users outside a deal's portfolio get a 404 rather than a 403.

**External risk isolated in the last phase.** The roadmap makes the system fully usable with manual data entry before any government API is switched on, because those sources were checked by hand and found to be unstable or incomplete.

**Build a simple e-signature in-house.** A polymorphic `Signature` stores a server-side SHA-256 hash, the signer, the server time and the version of the consent text, with a public verification page. Its legal limit (simple, not qualified, signature) is shown in the UI.


---

### NFS-e Invoicing Platform

- **Slug:** `nfse-invoicing`  
- **Category:** Business platforms  
- **Summary:** A multi-tenant platform that automates Brazilian service-invoice (NFS-e) issuing from ERP and database sources to municipal and national tax systems.  
- **Role:** Sole developer  
- **Period:** 2026-06 – 2026-11
- **Client:** MCD Telecom
- **Status:** In development
- **Stack:** Ruby on Rails, PostgreSQL, Solid Queue, Savon (SOAP), Nokogiri / XSD validation, Vue 3, TypeScript, Pinia, Docker, Caddy
- **Highlights:**
  - Hexagonal Rails core: domain, use cases and adapters, decisions kept in 16 ADRs
  - Routes by note type, then by provider: municipal SOAP (Ginfes) and national NFS-e API
  - Versioned automations: source, mapping, canonical document, preview, dispatch
  - Inbound API for the ERP with scoped, rotatable API keys and rate limits
  - Single-file installer: TLS via Caddy, Postgres backups, upgrade and rollback
- **Screens:** none (text only)

#### Context
In Brazil, a company that sells services, such as an internet provider billing monthly plans, has to issue an electronic service invoice (NFS-e) for each charge. The invoice goes to a municipal tax system or to the national NFS-e system, and each one has its own protocol, XML schema and rules. This platform sits between the company's billing data and those systems, and lets operators set up and run invoice issuing for one or more tenants.

#### The problem
The starting point was a Rails service where controllers called concrete integration classes directly, with one municipal provider hard-wired into the flow (ADR 0001). Adding tenants, the national system and new document types would have added more coupling. Invoice data also lives in different places: an ERP, a SQL database or spreadsheets. A missing required field only showed up when the provider rejected the document, which was too late for the operator to fix the mapping (ADR 0013).

#### What I built
- **invoice_service**: a Rails API to send, query and cancel NFS-e batches, plus tenant management with a separate per-tenant configuration (provider, certificate reference, credentials, fiscal rules).
- Provider adapters for a municipal SOAP web service (Ginfes, via Savon) and for the national NFS-e system, with canonical-payload translators and XML validation against versioned XSD schemas.
- An automation engine: versioned automation definitions, data-source profiles (PostgreSQL query, XLSX, CSV, manual list, ERP), field mapping into a canonical fiscal document, a dry-run preview and execution cycles run as background jobs.
- A mapping coverage checker that lists the required fields the mapping does not fill before a cycle is dispatched.
- An inbound integration API so the ISP's ERP (HubSoft) can request invoices directly, authenticated by machine API keys tied to one tenant, one automation and one environment.
- **invoice_front**: a Vue 3 + TypeScript SPA for batches, invoices, tenants, data sources, automation definitions and cycles, provider profiles and inbound integrations.
- **invoice_platform** and **invoice_installer**: Docker Compose stacks for dev and production, and a self-contained Bash installer with `install`, `doctor`, `upgrade`, `backup`, `restore` and `uninstall`.

#### Architecture
The backend follows a hexagonal layout: `app/domain` (entities, policies, ports), `app/use_cases` (auth, batches, invoices, tenants, automations, inbound integrations) and `app/adapters` (inbound sources and API middleware, outbound providers, documents, persistence, auth). Rails controllers stay where Rails expects them and act as thin inbound adapters. An automation cycle runs as a chain of Solid Queue jobs: materialize source records, validate them, process each record, dispatch to the provider, query its status and finalize.

- In production, Caddy serves the built front-end and proxies `/api/*` to the Rails backend on the same domain, so no CORS is needed.
- Postgres holds the primary, cache and queue databases. Images are published to GHCR.
- The installer embeds the production compose file and supports Let's Encrypt TLS or an "edge" mode where an external proxy terminates TLS.

#### Key decisions
**Incremental hexagonal slices.** The first port, use case and adapter wrapped the legacy batch dispatcher instead of a big-bang rewrite (ADR 0001). Explicit registries then replaced the dispatcher for sending, querying and cancelling (ADR 0007, 0008).

**Route by document type, then by provider.** `note_type` is stored on batches and RPS records, and a document layer resolves the type before the provider, so new document types do not require rewriting provider code (ADR 0009, 0010).

**Keep controllers in Rails.** Moving controllers into an adapters folder would have added structural cost with little benefit, so the hexagonal boundary covers domain, use cases and adapters only (ADR 0011).

**Generic data-source profiles.** Sources are `source_type` plus JSON config plus encrypted credentials, with a preview endpoint that tests the connection. Credentials are accepted on write but never returned (ADR 0012).

**Scoped machine credentials for inbound calls.** ERP API keys are prefixed and hashed, bound to a fixed tenant and environment, rotated with a 7-day grace period, write-managed only by platform admins and throttled on authentication failures (ADR 0015).


---

### Regional ISP website and plan builder

- **Slug:** `mcd-telecom-site`  
- **Category:** Websites  
- **Summary:** Public website for a regional fiber ISP: plans by state, a plan builder with add-ons that hands off to WhatsApp, a coverage map and campaign landing pages.  
- **Role:** Sole developer  
- **Period:** 2024-09 – 2026-11
- **Client:** MCD Telecom
- **Status:** In production
- **Live:** https://mcdtelecom.com.br
- **Stack:** Vue 3, Vite, PrimeVue, Tailwind CSS, Pinia, Leaflet, Docker, Nginx, GitHub Actions
- **Featured on Home:** yes
- **Highlights:**
  - Plan builder: pick a plan, add value-added services, see the monthly total
  - Hands the chosen plan, add-ons and total to WhatsApp as a pre-filled message
  - Coverage map of served cities built with Leaflet and GeoJSON
  - Cookie consent that loads the tag manager only after opt-in
  - Docker image published to GHCR on every push to main
- **Cover:** `mcd-telecom-site/01-hero.webp`
- **Screens (5):**
  - `mcd-telecom-site/01-hero.webp`: Home page, first screen on desktop.
  - `mcd-telecom-site/02-scroll.webp`: Home page, second screen
  - `mcd-telecom-site/03-scroll.webp`: Home page, third screen
  - `mcd-telecom-site/04-scroll.webp`: Home page, fourth screen
  - `mcd-telecom-site/10-mobile.webp` (mobile): The same page on a phone.

#### Context
A regional fiber internet provider sells residential and business plans in several cities across more than one state. Its website is where people check coverage, compare plans and start a sale, which the commercial team then closes over WhatsApp.

#### What I built
- A Vue 3 + Vite single-page site with home, company, services, business and legal pages.
- A city and state selector backed by a Pinia store. Plans load from per-state JSON files, so each region shows its own catalog and prices.
- A plan builder: plan cards open a dialog where the visitor adds value-added services (add-ons). The dialog shows the monthly total with add-ons and builds a WhatsApp message listing the plan, included services, chosen add-ons and estimated total.
- A coverage map with Leaflet that plots served cities from a GeoJSON file, with custom markers and popups.
- Campaign landing pages under `/lp` (a fiber landing page, later rebuilt) and an opening-event page. The site-wide chat widget is hidden on these routes so the pages stay focused.
- A cookie banner with categories. The analytics tag manager script is injected only after the visitor accepts that category.
- A Dockerfile that serves the build with Nginx and a GitHub Actions workflow that builds and pushes the image to GHCR on pushes to `main` and version tags.

#### Key decisions
**WhatsApp as the checkout.** Sales are closed by people, so the site does not take orders. It sends a structured message with everything the seller needs: plan, add-ons and estimated total.

**Static JSON per state instead of a backend.** Plans and coverage change rarely, so they ship as JSON files fetched by region. This keeps the site a static bundle served by Nginx.

**Consent before tracking.** Analytics scripts are not in the initial HTML. They load only after opt-in through the cookie banner.


---

### CIOCIRCLE

- **Slug:** `ciocircle`  
- **Category:** Websites  
- **Summary:** Public website, member area and admin back office for an association of IT leaders, with events, forms, galleries and a growing member hub.  
- **Role:** Sole developer  
- **Period:** 2026-03 – 2026-12
- **Client:** CIOCIRCLE
- **Status:** In development
- **Stack:** Nuxt 4, Vue 3, TypeScript, Nuxt UI, IBM Carbon (web components), Ruby on Rails 8.1, PostgreSQL, Devise + JWT, Active Storage / S3, Kamal
- **Featured on Home:** yes
- **Highlights:**
  - Public site, member area and admin back office on one Nuxt app and one Rails API
  - Template-driven forms for applications, event registration and surveys
  - Passwordless login with one-time e-mail codes and atomic attempt limits
  - Ed25519-signed QR tickets with key rotation, revocation and check-in
  - Single-file static demo of the whole site with a simulated API in the browser
- **Cover:** `ciocircle/01-home.webp`
- **Screens (12):**
  - `ciocircle/01-home.webp`: Public site home.
  - `ciocircle/02-about.webp`: About.
  - `ciocircle/03-events.webp`: Events.
  - `ciocircle/04-event-calendar.webp`: Event calendar.
  - `ciocircle/05-journey.webp`: Annual journey of events.
  - `ciocircle/09-join.webp`: Membership application with LGPD consent.
  - `ciocircle/11-admin.webp`: Admin dashboard.
  - `ciocircle/12-admin-events.webp`: Admin: events.
  - `ciocircle/13-admin-surveys.webp`: Admin: surveys.
  - `ciocircle/14-admin-members.webp`: Admin: membership requests.
  - `ciocircle/15-admin-messages.webp`: Admin: contact inbox.
  - `ciocircle/10-login.webp`: Members area login.

#### Context
An association of IT leaders in Brazil needed a public presence and a place to run its activities. These include events and annual journeys, membership applications, photo galleries, surveys and media-kit requests. The product has three faces: a public institutional website, a member area, and an admin back office where staff publish content and handle incoming requests. A newer "Hub" area is being built on top of it for initiatives, organizations, guests and tickets.

#### The problem
The association's activity depends on forms that change often: membership applications, event registration and evaluation, and surveys. Hard-coding each one would not keep up, so forms had to be defined as data. The Hub then raised the bar on security and personal data. It needed login without passwords, role-based access for several member profiles, signed tickets for check-in, and retention and anonymization rules for guests under Brazil's data protection law (LGPD). All of this had to be added without breaking the public site, which the plan treats as frozen.

#### What I built
- The public site in Nuxt 4: about pages, services, agreements, events with a calendar, journeys, galleries, surveys, contact, media kit and membership application.
- An admin back office for events (with registrations), galleries and photo uploads, journeys, form templates, surveys and responses, users, messages and media-kit requests.
- A dynamic forms layer (`useDynamicForm` and `FieldRenderer`) driven by templates served by the API, with multi-step progress.
- A Rails 8.1 API with `public`, `auth` and `admin` namespaces, thin controllers, one service per flow, and a uniform `{success, data, meta, errors}` envelope.
- Passwordless login by e-mail code. The code is generated inside the background job and never passes through the queue or logs, with an atomic attempt counter per e-mail and rate limiting via rack-attack.
- Hub features: membership and profile registration ("Participe"), organizations, initiatives, guests and invitations, tickets with QR codes, and check-in.
- An audit log, a transactional domain-events outbox, and retention and purge jobs for guest data.

#### Architecture
The Nuxt app talks to the Rails API only through `useApi`. It sends a Devise JWT in the `Authorization` header (allowlisted, so logout revokes it), and route middleware (`guest`, `auth`, `member`, `admin`) guards pages. On the Hub routes, composables and pages never call `$fetch` directly. They go through injected service factories, so tests can swap in a fake API.
- **Web:** Nuxt UI and Tailwind v4 for the site and admin. IBM Carbon web components, wrapped in Vue `Hub*` components, are used only under `/hub/*` and for check-in.
- **API:** PostgreSQL, Solid Queue/Cache/Cable (no Redis), Pundit for authorization, Active Storage on S3 in production and local disk in development.
- **Deploy:** the API ships as a Docker image with Kamal and Thruster, with a separate staging configuration. The repo also has an AWS Amplify build file for the web.

#### Key decisions
**Forms as data, not pages.** Registration, evaluation, application and survey forms are templates with sections and fields stored in the API. Admins create new forms without a deploy, and the front end renders them generically.

**Login only by code.** The ADR removes passwords in favour of six-digit e-mail codes. It uses a single attempt counter per normalized e-mail, reserved before comparing to avoid race conditions, so the endpoint cannot be used to check whether an e-mail exists.

**Carbon only where it pays off.** The Hub adopts IBM Carbon through its web components, but the public site and the admin stay on Nuxt UI. This limits the change to new routes and leaves the existing site untouched.

**Signed, minimal ticket payloads.** QR tickets use a versioned format with canonical JSON and an Ed25519 signature, with no personal data inside. Every validation failure returns the same generic error, and the API supports key rotation and bulk re-issue.


---

### Over Pilates website

- **Slug:** `over-pilates`  
- **Category:** Websites  
- **Summary:** A multi-page website for a Pilates and physiotherapy studio, with service pages and WhatsApp booking links.  
- **Role:** Front-end developer  
- **Period:** 2026-04 – 2026-06
- **Client:** Over Pilates
- **Status:** In production
- **Live:** https://www.overpilates.com.br
- **Stack:** Nuxt 4, Vue 3, Nuxt UI, Tailwind CSS 4, TypeScript, Node.js hosting
- **Featured on Home:** yes
- **Highlights:**
  - Service pages for Pilates, physiotherapy, massage therapy and nutrition
  - WhatsApp calls to action with pre-filled messages
  - Server-generated sitemap.xml and robots.txt
- **Cover:** `over-pilates/01-hero.webp`
- **Screens (5):**
  - `over-pilates/01-hero.webp`: Home page, first screen on desktop.
  - `over-pilates/02-scroll.webp`: Home page, second screen
  - `over-pilates/03-scroll.webp`: Home page, third screen
  - `over-pilates/05-scroll.webp`: Home page, further down
  - `over-pilates/10-mobile.webp` (mobile): The same page on a phone.

#### Context
A studio offering Pilates, physiotherapy, massage therapy and nutrition needed a website that explains each service and moves visitors to a conversation on WhatsApp. The site is in Portuguese and aimed at people looking for a studio near them.

#### What I built
- The initial site structure: Nuxt app layout, navbar, header, footer, hero section and the home sections (services, differentials, brand story, location).
- The service pages (Pilates, physiotherapy, massage therapy, nutrition), plus about and contact pages, built on a shared internal-page hero component.
- Server routes that generate `sitemap.xml` and `robots.txt` for the production domain.
- Image work (hero images in WebP) and favicons for several platforms and devices.
- The Node.js deploy setup on the hosting provider, and polish on the navigation.

#### Key decisions
**Nuxt UI on Nuxt 4.** Starting from the Nuxt UI template gave ready, accessible components and Tailwind 4 theming, so the work could focus on content and layout.


---

### ABA Uniformes website

- **Slug:** `aba-uniformes`  
- **Category:** Websites  
- **Summary:** A static, multi-page catalog site for a uniform manufacturer that turns visitors into quote requests over WhatsApp.  
- **Role:** Sole developer  
- **Period:** 2026-10 – 2026-10
- **Client:** ABA Uniformes
- **Status:** In development
- **Stack:** Astro, TypeScript, Tailwind CSS 4, React (islands), Playwright, axe-core, Vitest, Vercel
- **Highlights:**
  - Static Astro site with React used only for interactive islands
  - Catalog, model pages and portfolio built from schema-validated JSON content
  - Every quote link built by one helper that pre-fills a WhatsApp message
  - Playwright + axe end-to-end tests, contrast tests on design tokens
  - Release checks for placeholders and SEO; strict CSP and security headers
- **Cover:** `aba-uniformes/01-hero.webp`
- **Screens (4):**
  - `aba-uniformes/01-hero.webp`: Home page, first screen on desktop.
  - `aba-uniformes/03-scroll.webp`: Home page, third screen
  - `aba-uniformes/04-scroll.webp`: Home page, fourth screen
  - `aba-uniformes/10-mobile.webp` (mobile): The same page on a phone.

#### Context
A uniform manufacturer wanted a proper website to replace a single WordPress landing page. The only business goal is to get visitors to ask for a quote on WhatsApp. There is no shop, login, backend or contact form.

#### What I built
- A multi-page static site: home, a uniform catalog filtered by segment, a detail page per model, a portfolio with a carousel, folders and an image viewer, plus about, contact, privacy policy (LGPD) and 404 pages.
- Content collections in JSON (models, portfolio, testimonials) validated by schemas, so the client's content can change without touching components.
- A single config file for business name, contacts and hours, and one `buildWhatsAppUrl` helper that builds every quote link with a pre-filled message.
- A small script that redirects anchors from the old page (such as `#modelos`) to the new routes and keeps query strings like UTM tags.
- Design tokens limited to the brand colors, with unit tests that check text/background contrast ratios.

#### Key decisions
**Astro with React only as islands.** Pages and layouts are `.astro` and ship as plain HTML. React loads only where a component needs interaction, which keeps JavaScript small and lets the site run under a strict `script-src 'self'` policy.

**Guardrails in the build.** A placeholder scan fails a release build if sample content or a WhatsApp link not built by the helper is left in. An SEO check validates robots, sitemap and redirects in the output.

**Tests as the spec.** Playwright tests, including axe accessibility checks, were written per requirement before the implementation, along with Vitest unit tests for the pure helpers.

**Self-hosted fonts and a locked-down CSP.** Fonts are bundled, so the page makes no third-party requests. `vercel.json` sets the CSP, `nosniff`, a referrer policy and a permissions policy.


---

### Life Link website

- **Slug:** `life-link`  
- **Category:** Websites  
- **Summary:** The institutional landing page of a software and integration consultancy, with a documented design system and a Resend-backed contact form.  
- **Role:** Sole developer, in-house  
- **Period:** 2026-03 – 2026-03
- **Client:** Life Link (employer)
- **Stack:** Nuxt 4, Vue 3, TypeScript, Tailwind CSS 4, Reka UI, VueUse, Resend
- **Highlights:**
  - Single-page landing built from reusable section and UI-kit components
  - Design tokens and section patterns documented in the repo
  - Contact form sent server-side through Resend, with validation and a honeypot
  - Per-page SEO composable and schema.org Organization data
- **Cover:** `life-link/01-hero.webp`
- **Screens (6):**
  - `life-link/01-hero.webp`: Home page, first screen on desktop.
  - `life-link/02-scroll.webp`: Home page, second screen
  - `life-link/03-scroll.webp`: Home page, third screen
  - `life-link/04-scroll.webp`: Home page, fourth screen
  - `life-link/05-scroll.webp`: Home page, further down
  - `life-link/10-mobile.webp` (mobile): The same page on a phone.

#### Context
Life Link, the company I work for, builds digital platforms, process automation, system integrations, cloud infrastructure and applied AI for other businesses. It needed a landing page that presents these services, shows partner and client logos, and turns visitors into diagnosis requests.

#### What I built
- A Nuxt 4 landing with hero, about, services, partners, clients, call-to-action and contact sections, plus a shared header and footer.
- A small UI kit (Button, Card, Badge, Input, Section, SectionHeader, Container, LogoCarousel) on top of Tailwind 4 theme tokens, so every section is assembled from the same pieces.
- A CSS logo marquee that pauses on hover.
- Scroll-reveal animations driven by a composable that uses the IntersectionObserver API.
- A contact endpoint (`server/api/contact.post.ts`) that validates the fields and the e-mail format, drops bot submissions through a hidden honeypot field and sends the message through the Resend API, using sender and recipient addresses from runtime config.
- A `usePageSeo` composable, a `pt-BR` head setup with title template and icons, and JSON-LD organization data in the footer.

#### Key decisions
**Write the design system down first.** The `docs/` folder defines the semantic color tokens, type scale, spacing, states, section structure, responsiveness and accessibility rules (visible focus rings, contrast). The components follow those rules instead of one-off styles.

**Send e-mail from the server.** The form posts to a Nuxt server route, so the e-mail provider key stays on the server and the front end only sees success or validation errors.

**Cheap motion.** Reveal effects use IntersectionObserver and CSS transitions instead of a heavy animation runtime, in line with the performance notes in the UI/UX guidelines.


---

### MyCollection storefront

- **Slug:** `mycollection`  
- **Category:** Websites  
- **Summary:** A product showcase for a small fashion and accessories collection, with WhatsApp checkout and a lightweight self-hosted click-tracking service.  
- **Role:** Sole developer  
- **Period:** 2025-05 – 2025-05
- **Client:** MyCollection
- **Stack:** Nuxt 3, Vue 3, Tailwind CSS, Nuxt UI, Node.js, Express, SQLite, Docker
- **Highlights:**
  - Product grid and per-product pages at /produto/[id] with image zoom
  - \"Buy on WhatsApp\" routes each product to its own shop's number
  - Tracks visits, product views and WhatsApp clicks without third-party analytics
  - Small Express + SQLite tracking API with an origin allow-list
- **Cover:** `mycollection/01-hero.webp`
- **Screens (4):**
  - `mycollection/01-hero.webp`: Home page, first screen on desktop.
  - `mycollection/02-scroll.webp`: Home page, second screen
  - `mycollection/03-scroll.webp`: Home page, third screen
  - `mycollection/10-mobile.webp` (mobile): The same page on a phone.

#### Context
MyCollection brings together products from a few small local shops (accessories, footwear and clothing) on one page. There is no cart or payment. Visitors browse, open a product and finish the purchase in a WhatsApp conversation with the seller.

#### What I built
- A Nuxt 3 site with a hero, a product showcase grid and a dynamic product page (`/produto/[id]`) showing price, launch-promotion price, attributes, source shop and an image gallery with click-to-zoom.
- Product data kept in a single composable, so the catalog can be edited without touching components.
- A "Buy on WhatsApp" button that opens a chat with the shop that sells the item, pre-filled with the product name and a link back to its page.
- A tracking utility on the client that records a first visit (once per browser, using localStorage), each product view and each WhatsApp click.
- A separate tracking service in Node.js/Express with three POST endpoints that write the event, product ID, IP and user agent to SQLite. CORS origins come from configuration.
- Dockerfiles for the Nuxt app (multi-stage build) and the tracking service.

#### Architecture
The storefront runs as its own Nuxt server. The browser calls the tracking API directly, and that API stores events in a local SQLite file. The two parts only share the HTTP contract (`/api/track-visit`, `/api/track-product-view`, `/api/track-whatsapp-click`).

#### Key decisions
**WhatsApp as the checkout.** The site presents products and hands the sale to the shop's own WhatsApp, which avoids building a cart, checkout and payments for a small catalog.

**Own tracking instead of an analytics suite.** A three-table SQLite service answers the questions that matter here (which products get views and which lead to a WhatsApp click), with no third-party scripts on the page.


---

### Mais Mais landing page

- **Slug:** `mais-mais`  
- **Category:** Websites  
- **Summary:** A landing page prototype for a regional internet provider's brand, with a city selector, plan cards and an animated hero carousel.  
- **Role:** Sole developer  
- **Period:** 2025-05 – 2025-05
- **Client:** Mais Mais
- **Status:** Prototype
- **Stack:** Nuxt 3, Vue 3, TypeScript, Tailwind CSS, Pinia, GSAP (ScrollTrigger), Lucide icons
- **Highlights:**
  - Hero carousel with a circular progress play/pause button
  - City selector in the navbar backed by a Pinia store
  - Scroll-driven infinite layout animated with GSAP ScrollTrigger
  - Plan section for basic, turbo and business plans
- **Cover:** `mais-mais/01-hero.webp`
- **Screens (3):**
  - `mais-mais/01-hero.webp`: Home page, first screen on desktop.
  - `mais-mais/03-scroll.webp`: Home page, third screen
  - `mais-mais/10-mobile.webp` (mobile): The same page on a phone.

#### Context
Mais Mais is an internet-provider brand that serves a few towns in the same region. Its positioning combines connectivity with lifestyle, and the copy pitches fast, stable Wi-Fi with personality. The landing page introduces the brand, lists its plans and points visitors to contact, the customer area and sign-up.

#### What I built
- A Nuxt 3 single-page landing with a navbar, hero, products, about and contact sections.
- A hero carousel built from scratch: slides are swapped as dynamic components with a fade transition, bullets and previous/next buttons, and a play/pause button with a circular progress ring that advances the slide every seven seconds and pauses on hover.
- A city selector in the navbar. The selected city lives in a small Pinia store, so other sections can react to the visitor's location later.
- A scroll section animated with GSAP ScrollTrigger, registered through a client-only Nuxt plugin.
- A Tailwind theme with brand colors and self-hosted fonts.

#### Key decisions
**Custom carousel instead of a library.** Swiper was installed, but the hero uses its own small component so the progress ring, pause-on-hover and reset on manual navigation work together.

**Location as shared state.** Keeping the city in Pinia rather than in the navbar prepares the page for showing plans and offers per city.

**Client-only animation.** GSAP is loaded in a `.client` plugin, so server rendering does not touch browser-only APIs.


---

### Questbound

- **Slug:** `questbound`  
- **Category:** Side projects  
- **Summary:** An offline-first, plugin-first desktop virtual tabletop for RPGs, with a Rust core, sandboxed mods and LAN multiplayer.  
- **Role:** Sole developer  
- **Period:** 2026-06 – 2026-10
- **Status:** In development
- **Stack:** Rust, Tauri 2, Vue 3, TypeScript, SQLite, QuickJS (rquickjs), PixiJS, Tokio / WebSockets, JSON Schema, Vitest
- **Featured on Home:** yes
- **Highlights:**
  - Authoritative Rust core with a protocol generated from a single JSON Schema
  - Mods run in a QuickJS sandbox with per-extension permissions and user consent
  - One SQLite database per campaign, with versioned migrations, backup and export
  - LAN multiplayer over WebSockets with invite links that expire and can be revoked
  - Data-driven character sheets; Tormenta20 and Cairn shipped as system modules
- **Cover:** `questbound/01-home.webp`
- **Screens (11):**
  - `questbound/01-home.webp`: Home: continue the last campaign, pending tasks, campaigns.
  - `questbound/02-campaign-overview.webp`: Campaign overview.
  - `questbound/03-scene-board.webp`: Scene editor: grid, tokens, fog of war.
  - `questbound/04-scene.webp`: A scene during play.
  - `questbound/05-character-wizard.webp`: Character creation, driven by the system module.
  - `questbound/06-character-sheet.webp`: Character sheet.
  - `questbound/07-mods.webp`: Mods: system modules are plugins.
  - `questbound/08-light-theme.webp`: Light theme.
  - `questbound/09-high-contrast.webp`: High-contrast theme.
  - `questbound/10-mobile-overview.webp` (mobile): Narrow layout.
  - `questbound/11-mobile-scene.webp` (mobile): Scene on a narrow layout.

#### Context
Questbound is a desktop virtual tabletop (VTT) for running tabletop RPG campaigns: a game master hosts a session, players join, and everyone shares scenes, tokens, character sheets, journals, compendiums and chat. It is my own side project. The product rules are that the app must be fully usable without the internet and without mods, while game systems, automations and extra UI come in as extensions.

#### The problem
Most VTTs either keep the core small and push everything into community plugins with little isolation, or hard-code one game system. I wanted a small, stable core in which game systems are just modules, and where a third-party mod cannot quietly read or change data it was never granted. The design docs list the constraints: offline-first, campaign data owned and exportable by the user, safe extensibility with versioned contracts, and good performance on modest hardware.

#### What I built
- A Tauri 2 desktop shell in Vue 3 with a campaign library, a campaign workspace (scenes, sheets, journals, compendium, chat, session, modules) and a custom title bar.
- Campaign lifecycle: create, open, archive, restore, clone, backup and export, each campaign stored in its own SQLite file.
- A sheet runtime: definitions registered by modules, instances, derived values, validation rules and a declarative character-creation wizard.
- A mod runtime embedding QuickJS, with a `quest.*` SDK (tokens, scenes, compendium, rolls, events) and hooks and UI surfaces.
- A module library: install from a local `.zip` or an HTTPS URL with a SHA-256 hash, with activation and consent per campaign.
- LAN multiplayer: the host is authoritative and enforces role-based rules for token ownership, GM-only commands and fog of war.
- 2D scenes with PixiJS, including fog of war in which the map background is masked on the host before it reaches players.
- Two system modules in separate repos: Cairn (sheets, rules, demo content) and Tormenta20 (point-buy attributes, 14 classes, 17 races, creation wizard).

#### Architecture
A Cargo workspace holds the authoritative core (`crates/core`), the two built-in official modules (campaigns and sheets), the mod runtime (`crates/modding`) and the multiplayer host and client (`crates/multiplayer`). The Vue app talks to the core only through a TypeScript SDK (`packages/sdk`). Both sides use types generated from `schemas/core-protocol.schema.json`.
- **UI → core:** Tauri IPC carrying typed `CoreCommand`/`CoreResult` messages. Errors are typed with `code`, `message` and `details`.
- **Core → mods:** an actor thread owns the QuickJS runtime, and callers send requests over a channel and get answers on a oneshot.
- **Host ↔ clients:** a WebSocket protocol (`ClientFrame`/`HostFrame`) kept separate from the core protocol. The host filters what each role receives and broadcasts domain events.
- **Persistence:** one SQLite database per campaign, versioned with `PRAGMA user_version` and a migrations log.

#### Key decisions
**Schema-first core protocol.** One JSON Schema generates both the Rust contracts and the TypeScript protocol, and a check script fails when they drift (ADR 0005). The multiplayer wire protocol is kept out of the generator on purpose, so it can change on its own schedule (ADR 0010).

**Sandboxed mods with deny-by-default permissions.** Mods declare capabilities, but declaring grants nothing. The user consents when enabling the mod, and every SDK call checks permissions keyed by extension identity, which the script cannot change (ADRs 0003, 0022).

**SQLite per campaign.** The campaign is the unit of isolation, backup and portability, and user data lives outside the app bundle so reinstalling never deletes campaigns (ADRs 0002, 0009, 0020).

**Fail closed on fog of war.** For players in a fogged scene, the host re-composes the map PNG with unrevealed pixels blacked out. If it cannot mask the image, it refuses to send it rather than sending the original (ADR 0018).

**Invites with secrets, expiry and revocation.** Invite links carry a 64-character token checked at handshake. Revoking an invite disconnects the players who joined with it, while reconnecting within the grace period needs no token (ADRs 0019, 0024).


---

## 7. What to deliver (handoff back to Claude Code)

Implementation will be Astro 7 static pages with plain CSS (custom properties) and no UI framework. To make that direct, please hand back:

1. **Design tokens:** the color tokens for both themes, the type scale (sizes, line heights, weights), spacing scale, radii, shadows, borders and breakpoints.
2. **Pages:** Home, Work index, Case study (one page with screenshots and one without), and 404. Each in dark and light, at desktop and mobile.
3. **Components** with their states:
   - header and nav, including mobile behavior;
   - theme toggle;
   - work card, with and without a cover image;
   - facts row, chips, highlights box;
   - screenshot frame (desktop and mobile variants), gallery grid, lightbox;
   - pipeline, terminal/principles block, stack rows, pager, footer.
4. **Behavior notes:** hover/focus, animations (and their reduced-motion fallback), what is sticky, lazy loading.
5. Ideally, **HTML/CSS for each page** (or a single HTML prototype) using the real copy above, so the build can match it closely.
6. Anything in the copy you think should change: flag it rather than rewriting silently, since every fact was verified against the code.

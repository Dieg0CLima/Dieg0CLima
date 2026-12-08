---
title: "OLT System"
slug: "olt-system"
locale: "en"
category: "Network & Telecom"
summary: "GPON management platform for ISPs: provisions and monitors ONTs across OLTs, replacing an earlier Rails service flow by flow."
role: "Sole developer"
period: "2026-08 – 2026-11"
status: "In development"
stack: ["Elixir/OTP", "Phoenix", "PostgreSQL", "Oban", "SNMP", "Vue 3", "TypeScript", "IBM Carbon", "Docker"]
featured: true
order: 1
cover: "../../../assets/work/olt-system/06-ont-detail.webp"
highlights:
  - "ONT provisioning on OLTs via CLI templates stored as validated YAML, with dry-run"
  - "Native SNMP telemetry, ONT discovery and drift reconciliation against real equipment"
  - "Strangler-fig migration from the v1 service, routed per business flow (v1/shadow/v2)"
  - "Neutral-network model: partners, scoped RBAC with fine-grained actions, audit log"
  - "Self-contained production installer with doctor, upgrade, backup and restore"
screens:
  - file: "../../../assets/work/olt-system/06-ont-detail.webp"
    caption: "ONT detail: optical power, optical distance and traffic, with history per metric. Without a live reading from the OLT, the status fields say so instead of being made up."
  - file: "../../../assets/work/olt-system/05-topology-map.webp"
    caption: "Topology map: POPs, CEOs and CTOs of one locality, with alert legend."
  - file: "../../../assets/work/olt-system/02-olts.webp"
    caption: "OLT inventory (fictitious OLTs on documentation IPs)."
  - file: "../../../assets/work/olt-system/03-olt-detail.webp"
    caption: "OLT detail: ONT totals, telemetry cards and history. Empty values stay empty instead of being made up."
  - file: "../../../assets/work/olt-system/04-onts.webp"
    caption: "Provisioned ONTs with their state machine status."
  - file: "../../../assets/work/olt-system/07-ctos.webp"
    caption: "CTOs of a locality with splitter and port occupancy."
  - file: "../../../assets/work/olt-system/08-ceos.webp"
    caption: "Splice closures (CEOs) linked to OLT slot/PON."
  - file: "../../../assets/work/olt-system/13-alerts.webp"
    caption: "Network alerts with acknowledge and silence flows."
  - file: "../../../assets/work/olt-system/14-access-profiles.webp"
    caption: "Fine-grained access profiles (RBAC)."
  - file: "../../../assets/work/olt-system/15-audit.webp"
    caption: "Audit trail of every change."
  - file: "../../../assets/work/olt-system/16-branding.webp"
    caption: "White-label branding per installation."
  - file: "../../../assets/work/olt-system/00-login.webp"
    caption: "Login."
---
## Context
ISPs running GPON networks manage optical line terminals (OLTs) and the customer ONTs attached to them: authorizing ONTs, reading optical levels, tracking where each fiber goes. OLT System is a platform for that work, with a web console for NOC operators and field teams. It is single-tenant (one installation per provider) and white-label (each installation carries the provider's own branding).

## The problem
An earlier Rails service already provisioned and monitored ONTs in production, but its own design review lists the debts: two parallel domain models, three different ways of deciding an OLT's vendor, authorization applied to only a few endpoints, database transactions wrapped around Telnet commands, and SNMP done by shelling out to CLI tools. Replacing it in one cutover was risky: the code controls physical equipment, so a regression disconnects customers in the field.

## What I built
- An Elixir umbrella API (10 OTP apps) with a pure domain core, an ONT state machine and use cases behind ports.
- A generic CLI driver that runs vendor/model-specific command sets and templates (YAML, database as source of truth) over SSH/Telnet, with a per-OLT lock and declarative output parsing.
- An SNMP adapter on OTP's native `:snmp` for telemetry, ONT discovery and position lookup, driven by a per-vendor OID catalog.
- Background jobs on Oban: periodic telemetry collection, drift reconciliation between the database and the real OLT, VLAN import; all automations start disabled and are toggled, rescheduled or triggered from the UI.
- A migration app that reads the v1 database by polling and routes each business flow as `:v1`, `:shadow` (v2 runs alongside v1) or `:v2`.
- Own authentication (Bcrypt, opaque tokens stored only as SHA-256 hashes), LDAP login, roles with geographic/partner scopes, fine-grained access profiles and audited denials.
- A Vue 3 + IBM Carbon console: OLT and ONT screens, ONT authorization flow, outside-plant topology on a Leaflet map (closures, splitters, terminal boxes), alerts with silences and history, automation and queue panels, partner and user admin, white-label branding.
- Docker dev environment, `mix release` production images and a single-file installer with doctor, upgrade/rollback, backup and restore.

## Architecture
The backend follows a hexagonal layout enforced by the umbrella: `core` holds entities, use cases and ports and depends on nothing else; adapters (`persistence`, `auth`, `queue`, `snmp_adapter`, `device_drivers`, `web`) implement those ports and are wired by configuration. Phoenix runs API-only: REST/JSON plus Channels for live alerts, PON diagnostics and telemetry.

- `web` (Phoenix/Bandit) -> `core` use cases -> ports
- `device_drivers` (SSH/Telnet CLI) and `snmp_adapter` (SNMP v2c) talk to the OLTs
- `persistence`, `auth`, `queue` each use their own Ecto repo on a dedicated PostgreSQL
- `migration` reads the v1 PostgreSQL read-only and syncs OLTs by their v1 id
- `olt_web` (Vue 3, Pinia, Carbon, Leaflet) consumes the API and channels

## Key decisions
**Strangler fig (replacing the old system gradually, flow by flow) instead of a rewrite cutover.** Each business flow migrates on its own: read flows (telemetry, topology) before writes to equipment, a shadow period running alongside v1, and promotion only by a manual decision recorded in config (ADR 0012).

**Hexagonal umbrella on Elixir/OTP.** Ports in a pure core and one OTP app per adapter make the dependency rule a compile-time boundary, and OTP supervision gives per-operation timeouts and fault isolation when talking to OLTs (ADRs 0001-0003, 0013).

**Command sets as configuration, with a mandatory dry-run (a simulation before applying).** Vendor commands live as versioned YAML in the database, editable per installation; a three-level dry-run (structure, variable substitution, lab OLT when available) must pass before a change applies, and never runs against production OLTs (ADRs 0014, 0016, 0017).

**Partial failures classified, not guessed.** Drivers return exactly which steps completed; the core compensates automatically only when every executed step had a deterministic answer, otherwise it flags the operation for a human (ADRs 0013, 0018).

**One generic driver, templates carry the vendor difference.** Instead of a driver per vendor, templates are keyed by vendor, OLT model and action, with a compatibility guard between template and OLT (ADR 0028).

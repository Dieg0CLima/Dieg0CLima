---
title: "Network backup compliance engine"
slug: "network-backup-compliance"
locale: "en"
category: "Network & Telecom"
summary: "A Rust service that parses network device config backups from nine vendors and returns security compliance and firmware status to local agents."
role: "Sole developer"
period: "2026-09 – 2026-09"
client: "FB Consultoria"
status: "In development"
stack: ["Rust", "axum", "serde", "SQLite (rusqlite)", "Oxidized"]
featured: false
order: 5
highlights:
  - "Config parsers for nine vendors: MikroTik, Huawei, Juniper, Cisco, A10 and others"
  - "Compliance scan for insecure settings and missing protections, scored 0–100"
  - "Firmware inventory read from the backup itself, compared with the rest of the fleet"
  - "Per-installation token auth with hashed tokens and constant-time comparison"
screens: []
---
## Context
Network providers back up the running configuration of their routers, switches, OLTs and firewalls with Oxidized. This service is the central part of a backup product: agents at customer sites send it the configs they collect, and it explains what those configs mean for security and maintenance.

## The problem
A raw config backup only tells you that something changed. Operators also want to know whether a device is exposed (telnet on, default SNMP community, management reachable from the WAN), whether it lacks basic protections (no border drop rule, no NTP, no AAA), and whether its firmware is behind. Every vendor writes its config differently, so that analysis needs a real parser for each one. This logic is the most valuable part of the product, so it had to live separately from the agent that runs at customer sites.

## What I built
- **`fb-backup-parse-intel`:** pure functions over config text, with parsers for MikroTik RouterOS, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom and ZTE, all mapped to one `Device` model.
- **Compliance engine:** rules for insecure settings and for missing protections. Matched lines are kept as evidence with passwords, secrets and SNMP communities redacted, and each device gets a 0–100 score.
- **Firmware inventory:** reads the hardware model and software version from the backup. A device counts as outdated against the newest version of the same vendor and release train in the fleet, or against a curated baseline that shows its review date.
- **`fb-backup-contract`:** a types-only crate shared by the agent and the central, so neither side carries the other's logic.
- **`fb-backup-central-api` (axum):** `POST /v1/analyze`, `POST /v1/assess-fleet` and a health check, behind installation-ID and token headers. Installations are registered in SQLite through an admin CLI.

## Architecture
It is a Cargo workspace with three crates. The parser crate has no network, git or database dependencies, so the local agent can still use it as a git dependency. The HTTP service is stateless apart from the installations table. Change classification (what changed in a diff) moved back to the local engine, and the central handles full-config analysis and fleet-level firmware assessment.

## Key decisions
**Split the analysis out of the agent's repository.** Parsing and compliance became their own repo, so the central service's deploy secrets and access are kept apart from the agent's, and fewer people need to see the parsing code.

**Parsers as pure functions.** Taking text in and returning a `Device` out keeps the parsers easy to test with sample configs and reusable on both sides of the split.

**Two definitions of "outdated firmware".** Comparing against the fleet itself never goes stale and is easy to check. A curated baseline catches the case where every device is on the same old version, and the UI shows the baseline's review date so analysts know how far to trust it.

**One compliance engine.** All posture scoring lives in this engine, after two screens scoring the same device separately showed contradictory grades.

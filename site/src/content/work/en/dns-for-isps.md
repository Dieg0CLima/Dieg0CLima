---
title: "FB DNS: managed Knot DNS for ISPs"
slug: "dns-for-isps"
locale: "en"
category: "Network & Telecom"
summary: "A licensed, centrally managed DNS appliance for ISPs: Knot Resolver or Knot DNS nodes, a local admin UI, and a multi-tenant central."
role: "Full-stack developer (central and local management layer)"
period: "2025-11 – 2026-10"
client: "FB Consultoria"
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Knot Resolver", "Knot DNS", "PostgreSQL", "Sidekiq", "Docker"]
featured: false
order: 3
highlights:
  - "Multi-tenant central that licenses installations through a signed handshake"
  - "Per-node appliance API that runs Knot Resolver or Knot DNS (authoritative)"
  - "Authoritative zones with AXFR/IXFR, NOTIFY, TSIG, ACLs and DNSSEC key rollover"
  - "Front end that enables screens from runtime capabilities, not API versions"
  - "One-file installer with dry-run, doctor, upgrade, backup, restore and rollback"
screens: []
---
## What it is
A network consultancy sells DNS to regional internet providers as a packaged product. Each provider runs one or more DNS nodes on its own network, either as a recursive resolver for subscribers or as an authoritative server for its zones. The consultancy manages licences, resolver policy and RPZ blocklists for all of those providers from one central system.

## How it was built
Two tiers. The central tier is a Rails API with PostgreSQL and Sidekiq (scheduled RPZ sync and compliance jobs), with its own Vue admin UI. Every provider node runs a Docker stack in host network mode: the Knot engine, the Go local agent, the FastAPI local API and the Vue local front end. The local API talks to the central over HTTPS with an installation token. It reaches the Knot engine only through the agent.

- **Central API (Rails 8):** tenants, users, licences, installations, bootstrap tokens, resolver configs, upstream resolvers and RPZ profiles/zones.
- **Licensing:** handshake that evaluates licence state (active, grace period, suspended, revoked, expired), installation limits and a score-based machine fingerprint match, and records every decision as a licence event.
- **Central front end (Vue 3, PrimeVue):** tenant details, users, resolver configs, the RPZ catalogue and an RPZ zone admin screen.
- **Local API (FastAPI, SQLite):** a per-node appliance for bootstrap, local auth, resolver config apply/validate, RPZ, metrics, events, and authoritative zone management (primary/secondary zones, transfer profiles, NOTIFY, ACL policies, DNSSEC keys, DS export).
- **Local front end (Vue 3):** typed DNS config form, Monaco editor, config diffs, dashboards and zone observability.
- **Local agent (Go):** a minimal HTTP service that lets the local API restart containers and run allow-listed `kresctl`/`knotc` commands.
- **Installer (bash):** `fb-dns-install.sh` with `install`, `doctor`, `upgrade`, `backup`, `restore` and `uninstall`, and the Compose files embedded in the script.

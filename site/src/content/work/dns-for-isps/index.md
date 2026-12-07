---
title: "FB DNS: managed Knot DNS for ISPs"
summary: "A licensed, centrally managed DNS appliance for ISPs: Knot Resolver or Knot DNS nodes, a local admin UI, and a multi-tenant central."
category: "Network & Telecom"
role: "Full-stack developer, main author of the central and local management layer; another developer built the resolver core and RPZ feeds"
period: "2025-11 – 2026-10"
client: "FB Consultoria"
status: null
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Rust", "Knot Resolver", "Knot DNS", "PostgreSQL", "ClickHouse"]
highlights:
  - "Multi-tenant central that licenses installations through a signed handshake"
  - "Per-node appliance API that runs Knot Resolver or Knot DNS (authoritative)"
  - "Authoritative zones with AXFR/IXFR, NOTIFY, TSIG, ACLs and DNSSEC key rollover"
  - "Front end that enables screens from runtime capabilities, not API versions"
  - "One-file installer with dry-run, doctor, upgrade, backup, restore and rollback"
order: 3
showClient: true
---

## Context
A network consultancy sells DNS to regional internet providers as a packaged product. Each provider runs one or more DNS nodes on its own network, either as a recursive resolver for subscribers or as an authoritative server for its zones. The consultancy manages licences, resolver policy and RPZ blocklists for all of those providers from one central system.

## The problem
The earlier generation was built on BIND and managed each server on its own. The new version had to move to Knot (Resolver and authoritative DNS), license each installation, and give each provider a local admin UI that keeps working when the central can't be reached. It also had to be installable by an analyst over SSH on a VM the provider owns, and reinstalls and upgrades had to be routine.

## What I built
- **Central API (Rails 8):** tenants, users, licences, installations, bootstrap tokens, resolver configs, upstream resolvers and RPZ profiles/zones.
- **Licensing:** handshake that evaluates licence state (active, grace period, suspended, revoked, expired), installation limits and a score-based machine fingerprint match, and records every decision as a licence event.
- **Central front end (Vue 3, PrimeVue):** tenant details, users, resolver configs, the RPZ catalogue and an RPZ zone admin screen.
- **Local API (FastAPI, SQLite):** a per-node appliance for bootstrap, local auth, resolver config apply/validate, RPZ, metrics, events, and authoritative zone management (primary/secondary zones, transfer profiles, NOTIFY, ACL policies, DNSSEC keys, DS export).
- **Local front end (Vue 3):** typed DNS config form, Monaco editor, config diffs, dashboards and zone observability.
- **Local agent (Go):** a minimal HTTP service that lets the local API restart containers and run allow-listed `kresctl`/`knotc` commands.
- **Installer (bash):** `fb-dns-install.sh` with `install`, `doctor`, `upgrade`, `backup`, `restore` and `uninstall`, and the Compose files embedded in the script.

## Architecture
Two tiers. The central tier is a Rails API with PostgreSQL and Sidekiq (scheduled RPZ sync from GitHub and compliance jobs), with its own Vue admin UI. Every provider node runs a Docker stack in host network mode: the Knot engine, the Go local agent, the FastAPI local API and the Vue local front end. The local API talks to the central over HTTPS with an installation token. It reaches the Knot engine only through the agent. On resolver nodes, a Rust collector reads dnstap into ClickHouse.

## Key decisions
**Local node as an appliance, not a cluster.** The local API is designed as one installation administering one Knot instance. State survives restarts on local disk or SQLite, and there is no distributed locking or replication. The central stays the authority for licences and config, but it is not a shared datastore.

**Licence decisions as signed tokens, failing closed.** The central returns an RS256-signed licence decision with reason codes. The local API verifies it and treats a missing token as a denial.

**Fingerprint matching by score, not exact hash.** With an exact hash, a single changed field (a NIC swap, a VM migration) made the server look like a different machine. Each field is now scored against a stored baseline with a per-licence threshold. The baseline only advances on an exact match, so nobody can drift it away one field at a time.

**Capability-driven front end.** At boot the local UI reads `/system/status` and `/system/capabilities` and enables resolver or authoritative screens from that. One front-end build serves both engines, and the same image runs in every environment because the API URL is injected at runtime.

**Least-privilege agent.** Container control and Knot commands go through a small Go service with allow-lists, path checks and timeouts, so the Python API never gets Docker access.

**Static Compose, idempotent installer.** The installer never generates YAML from conditional logic. It keeps existing secrets on reinstall, refuses Compose v1, frees port 53 from systemd-resolved and offers a rollback when upgrade validation fails (docs/INSTALLER_KB.md).

History: earlier versions ran on BIND, with an API and front ends mostly written by another developer.

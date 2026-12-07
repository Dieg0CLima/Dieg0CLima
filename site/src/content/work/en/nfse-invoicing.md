---
title: "NFS-e Invoicing Platform"
slug: "nfse-invoicing"
locale: "en"
category: "Business platforms"
summary: "A multi-tenant platform that automates Brazilian service-invoice (NFS-e) issuing from ERP and database sources to municipal and national tax systems."
role: "Sole developer"
period: "2026-06 – 2026-11"
client: "MCD Telecom"
status: "In development"
stack: ["Ruby on Rails", "PostgreSQL", "Solid Queue", "Savon (SOAP)", "Nokogiri / XSD validation", "Vue 3", "TypeScript", "Pinia", "Docker", "Caddy"]
featured: false
order: 8
highlights:
  - "Hexagonal Rails core: domain, use cases and adapters, decisions kept in 16 ADRs"
  - "Routes by note type, then by provider: municipal SOAP (Ginfes) and national NFS-e API"
  - "Versioned automations: source, mapping, canonical document, preview, dispatch"
  - "Inbound API for the ERP with scoped, rotatable API keys and rate limits"
  - "Single-file installer: TLS via Caddy, Postgres backups, upgrade and rollback"
screens: []
---
## Context
In Brazil, a company that sells services, such as an internet provider billing monthly plans, has to issue an electronic service invoice (NFS-e) for each charge. The invoice goes to a municipal tax system or to the national NFS-e system, and each one has its own protocol, XML schema and rules. This platform sits between the company's billing data and those systems, and lets operators set up and run invoice issuing for one or more tenants.

## The problem
The starting point was a Rails service where controllers called concrete integration classes directly, with one municipal provider hard-wired into the flow (ADR 0001). Adding tenants, the national system and new document types would have added more coupling. Invoice data also lives in different places: an ERP, a SQL database or spreadsheets. A missing required field only showed up when the provider rejected the document, which was too late for the operator to fix the mapping (ADR 0013).

## What I built
- **invoice_service**: a Rails API to send, query and cancel NFS-e batches, plus tenant management with a separate per-tenant configuration (provider, certificate reference, credentials, fiscal rules).
- Provider adapters for a municipal SOAP web service (Ginfes, via Savon) and for the national NFS-e system, with canonical-payload translators and XML validation against versioned XSD schemas.
- An automation engine: versioned automation definitions, data-source profiles (PostgreSQL query, XLSX, CSV, manual list, ERP), field mapping into a canonical fiscal document, a dry-run preview and execution cycles run as background jobs.
- A mapping coverage checker that lists the required fields the mapping does not fill before a cycle is dispatched.
- An inbound integration API so the ISP's ERP (HubSoft) can request invoices directly, authenticated by machine API keys tied to one tenant, one automation and one environment.
- **invoice_front**: a Vue 3 + TypeScript SPA for batches, invoices, tenants, data sources, automation definitions and cycles, provider profiles and inbound integrations.
- **invoice_platform** and **invoice_installer**: Docker Compose stacks for dev and production, and a self-contained Bash installer with `install`, `doctor`, `upgrade`, `backup`, `restore` and `uninstall`.

## Architecture
The backend follows a hexagonal layout: `app/domain` (entities, policies, ports), `app/use_cases` (auth, batches, invoices, tenants, automations, inbound integrations) and `app/adapters` (inbound sources and API middleware, outbound providers, documents, persistence, auth). Rails controllers stay where Rails expects them and act as thin inbound adapters. An automation cycle runs as a chain of Solid Queue jobs: materialize source records, validate them, process each record, dispatch to the provider, query its status and finalize.

- In production, Caddy serves the built front-end and proxies `/api/*` to the Rails backend on the same domain, so no CORS is needed.
- Postgres holds the primary, cache and queue databases. Images are published to GHCR.
- The installer embeds the production compose file and supports Let's Encrypt TLS or an "edge" mode where an external proxy terminates TLS.

## Key decisions
**Incremental hexagonal slices.** The first port, use case and adapter wrapped the legacy batch dispatcher instead of a big-bang rewrite (ADR 0001). Explicit registries then replaced the dispatcher for sending, querying and cancelling (ADR 0007, 0008).

**Route by document type, then by provider.** `note_type` is stored on batches and RPS records, and a document layer resolves the type before the provider, so new document types do not require rewriting provider code (ADR 0009, 0010).

**Keep controllers in Rails.** Moving controllers into an adapters folder would have added structural cost with little benefit, so the hexagonal boundary covers domain, use cases and adapters only (ADR 0011).

**Generic data-source profiles.** Sources are `source_type` plus JSON config plus encrypted credentials, with a preview endpoint that tests the connection. Credentials are accepted on write but never returned (ADR 0012).

**Scoped machine credentials for inbound calls.** ERP API keys are prefixed and hashed, bound to a fixed tenant and environment, rotated with a 7-day grace period, write-managed only by platform admins and throttled on authentication failures (ADR 0015).

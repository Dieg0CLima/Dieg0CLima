---
title: "B2G Sales CRM"
slug: "crm-b2g"
locale: "en"
category: "Business platforms"
summary: "A sales CRM for a company that sells software to public-sector bodies, covering the deal from lead and pricing to tender, contract and after-sale."
role: "Back-end developer and planning lead"
period: "2026-08 – 2026-11"
status: "In development"
stack: ["Ruby on Rails 8 (API-only)", "PostgreSQL", "Devise + JWT", "Pundit", "AASM", "GoodJob", "rswag / OpenAPI", "Active Storage (S3)", "Kamal"]
featured: false
order: 7
highlights:
  - "Sales funnel as a state machine, with a business-rule guard on every stage transition"
  - "Approval levels stored as data: one polymorphic approval flow for four kinds of record"
  - "Pricing engine: markup, reverse calculation, price floor, readjustment projection"
  - "In-house e-signature with SHA-256 document hashes and a public verification page"
  - "Clients for Brazilian public procurement APIs, with retries, logs and feature flags"
screens: []
---
## Context
This is a B2G sales CRM for a company that sells software to public-sector bodies in Brazil. Its users are the company's own teams (sales, pre-sales, legal, finance, technical and admin). They track public bodies and their contacts, qualify tenders, price bids, take part in procurement sessions and manage the contracts that come out of them.

## The problem
Selling to government follows procurement law, not a generic sales pipeline. A deal has to move through qualification, bid/no-bid, pricing, proposal, dispute session, ranking, award follow-up and contract. Each step has its own documents, deadlines and approvals, and the pricing work had been done in spreadsheets. I broke the original requirements matrix into about 160 atomic, testable requirements before choosing a stack.

## What I built
- The planning repository: requirements breakdown, data model, roles and approval matrix, phased roadmap, acceptance criteria and launch/rollback runbooks.
- A Rails 8 API covering public bodies and contacts, leads, qualification scoring, opportunities, pricing scenarios, proposals and dispute sessions with bids.
- The later stages in the same API: ranking, award follow-up (price registration records, purchase orders), contracts and amendments, and dashboards with CSV/XLSX/PDF export.
- A pricing engine with cost composition, taxes, markup, reverse calculation, price floor, below-cost detection and contract readjustment projection.
- Authentication hardening: JWT only in the `Authorization` header, account lockout, login rate limiting, and TOTP MFA for users who can approve.
- Background jobs with GoodJob for deadline alerts and for syncing with PNCP, Compras.gov.br, Portal da Transparência and TCU. All syncs are off by default behind environment flags.

## Architecture
The system has a planning repo that is the source of truth for decisions and a Rails API-only backend. A separate single-page app consumes the API through an OpenAPI contract generated from RSpec request specs (rswag).
- **API:** PostgreSQL, Devise + devise-jwt, Pundit policies per resource, AASM on `Oportunidade`, Alba serializers, Active Storage on S3, and GoodJob for jobs and cron on Postgres, so there is no Redis.
- **Deploy:** a Kamal config with separate web and job roles behind a TLS proxy.

## Key decisions
**Two kinds of access, kept separate.** Each user has a job role (which modules they work in) and an approval level (which value and margin bands they can approve). Hard-coded rules like "only directors approve X" are avoided. Approval bands live in a `regras_alcada` table, so changing a band needs no deploy.

**Permissions computed on the backend, two layers deep.** Coarse permissions come once with `/me`. Per-record permissions come in each record's JSON as `permitted_actions`, computed by Pundit. Clients only read them to decide what to show; Pundit enforces them on every request.

**Guards on funnel transitions.** Each stage change in the AASM funnel checks a business condition first. For example, a proposal needs an approved pricing scenario, and a dispute needs an approved proposal. Users outside a deal's portfolio get a 404 rather than a 403.

**External risk isolated in the last phase.** The roadmap makes the system fully usable with manual data entry before any government API is switched on, because those sources were checked by hand and found to be unstable or incomplete.

**Build a simple e-signature in-house.** A polymorphic `Signature` stores a server-side SHA-256 hash, the signer, the server time and the version of the consent text, with a public verification page. Its legal limit (simple, not qualified, signature) is shown in the UI.

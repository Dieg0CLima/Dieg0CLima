---
title: "ISP Hub"
slug: "isp-hub"
locale: "en"
category: "Network & Telecom"
summary: "A multi-tenant integration hub that orchestrates ISP onboarding and field-installation workflows as audited, idempotent flows."
role: "Sole developer"
period: "2026-03 – 2026-04"
status: "Prototype"
stack: ["Ruby on Rails 8", "PostgreSQL (JSONB)", "Solid Queue", "Vue 3", "TypeScript", "Vue Flow", "TanStack Table", "Tailwind CSS 4", "VitePress", "Docker"]
featured: false
order: 6
highlights:
  - "Flow engine with per-step records, classified events and audit trail"
  - "Idempotent flow creation keyed on idempotency key + tenant scope"
  - "Conditional branches: rejections run handling steps instead of failing"
  - "Provider selection per capability and tenant at runtime, no redeploy"
  - "Sandbox simulations and a chat engine to demo onboarding end to end"
screens: []
---
## Context
Internet service providers run the same sequence for every new customer: qualify the lead, check address coverage, run a credit check, generate and sign a contract, schedule the installation and register the customer in the ERP. After that comes the field visit and follow-up surveys. ISP Hub is a platform that puts these steps behind one versioned API so chatbots, back-office tools and partners can trigger and track them.

## The problem
Each step depends on a different external system (credit bureau, e-signature, ERP, coverage data), and each provider may use different vendors. Without a common execution model, retries cause duplicate side effects, failures are hard to trace across systems, and switching a vendor means a code change and a deploy. The architecture docs also call out the risk of business rules spreading through controllers and models as more capabilities are added.

## What I built
- **hub_api**: a Rails 8 API-only app with `/api/v1` resources for flows, customers, contracts, appointments, provider configs, webhooks and analytics.
- A flow engine (`StartFlow`, `EnqueueFlow`, `FlowOrchestrator`, `ProviderResolver`) that runs named pipelines such as `full_onboarding`, `credit_check` or `installation_checkin`, either inline or in the background with Solid Queue.
- Retry and replay of failed flows: a retry rebuilds the context from completed steps and resumes from the first step that did not finish, linked to the parent flow.
- Installation workflows: technician check-in/check-out, customer confirmation, a panic button for the customer during the visit, an installer score based on SLA time, photos, speed test and customer rating, and a sequence of satisfaction surveys scheduled with delayed jobs.
- Signed outbound notifications: per-flow callbacks and registered webhook endpoints, both signed with HMAC-SHA256 over timestamp and body.
- Flow templates stored in the database, so a tenant can define its own step sequence from a registry of known steps.
- **hub_ui**: a Vue 3 + TypeScript console (dashboards, flows, customers, funnel, installers, surveys, settings) with pipeline graphs drawn in Vue Flow.
- **integration-hub-docs**: a VitePress site in Portuguese with architecture docs, nine ADRs and an API reference rendered from an OpenAPI file with vitepress-openapi.

## Architecture
The API is a modular monolith. A request to `POST /api/v1/flows` is authenticated (optional bearer token per API consumer), validated against a canonical contract and handed to `StartFlow`. `StartFlow` checks idempotency (whether the same request already created a flow), creates the `Flow`, picks a pipeline for the `flow_type` and runs it. Each step writes a `FlowStep` with its input and output in JSONB and emits a `FlowEvent` classified as domain, integration or audit event, tagged with request, flow, lead and tenant IDs. Steps call capabilities (credit, address, contract, scheduling, network, ERP, customer qualification) through ports, and a provider factory picks the adapter from the database config. Most adapters are still simulators. Customer qualification can already read from CSV or XLSX files.

- `hub_ui` calls `hub_api` over REST.
- `hub_api` CI sends a `repository_dispatch` event to the docs repo, where a workflow drafts documentation updates and opens a pull request.

## Key decisions
**Modular monolith over microservices.** Capabilities are separated into `application/domain/ports/adapters` folders inside one Rails app. The reorganization plan rejected microservices as too costly at this stage.

**Idempotency on a composite key.** Flows are unique on `idempotency_key` (from `X-Idempotency-Key` or the request ID) plus a tenant scope. A duplicate request returns the existing flow, and a database constraint covers the race condition (ADR-0003).

**Business halts are outcomes, not failures.** A step can return `halt: :reason`. The orchestrator then runs the branch for that reason, for example adding the address to a coverage waitlist, and the flow still completes (ADR-0008, ADR-0009).

**Provider choice in the database.** `ProviderConfig` replaced environment variables, so a provider can be switched per capability and per tenant without a deploy (ADR-0009).

**Simulation reuses the real pipeline.** The sandbox injects simulator adapters into the same `StartFlow` path, so simulated runs produce the same steps, events and audit trail as real ones (ADR-0008).

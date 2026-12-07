---
title: "NOC Network Map"
summary: "Network map and inventory for an ISP's NOC: fiber routes, sites and devices drawn on a map, with live Zabbix status on every link."
category: "Network & Telecom"
role: "Sole developer"
period: "2026-02 – 2026-10"
client: "MCD Telecom"
status: "In production"
stack: ["Ruby on Rails", "Vue 3", "TypeScript", "PostgreSQL", "Zabbix API", "Action Cable", "IBM Carbon", "Leaflet", "Playwright", "Docker"]
highlights:
  - "Map editor for sites, devices and fiber cables, with live Zabbix metrics on each link"
  - "Link classification from Zabbix items: traffic level, port down, CRC/error alerts"
  - "Fiber splice (fusion) diagrams per cable with draft, validation, publish and snapshots"
  - "KMZ/KML import through a provider pipeline with preview before apply"
  - "Multiple Zabbix connections via JSON-RPC API or direct read on its database"
order: 2
showClient: true
featured: true
cover: ./03-map-editor.webp
coverAlt: "Network map editor showing a metro fiber backbone with POP markers and cables"
gallery:
  - src: ./03-map-editor.webp
    alt: "Network map editor showing a metro fiber backbone with POP markers and cables"
    caption: "Map editor: POPs and fiber cables of a fictitious metro backbone."
  - src: ./03b-site-inspector.webp
    alt: "Map with a selected POP and an inspector panel listing its devices and ICMP status"
    caption: "Selecting a POP opens an inspector with its devices and live ICMP status."
  - src: ./02-network-maps.webp
    alt: "List of network maps with KMZ import"
    caption: "Maps are visual workspaces, with KMZ import."
  - src: ./04-sites.webp
    alt: "Sites inventory table"
    caption: "Sites inventory, the source of truth for the map."
  - src: ./06-devices.webp
    alt: "Devices inventory with role, status, vendor, management IP and site"
    caption: "Devices inventory linked to sites and Zabbix hosts."
  - src: ./07-device-detail.webp
    alt: "Device detail form with tabs for interfaces and monitoring"
    caption: "Device detail with interfaces and Zabbix monitoring tabs."
  - src: ./08-zabbix-connections.webp
    alt: "Zabbix connections management"
    caption: "Zabbix connections (API or database)."
  - src: ./05-site-detail.webp
    alt: "Site detail form with coordinates"
    caption: "Site detail."
---

## Context
A regional ISP's network operations center watches its backbone in Zabbix, but Zabbix does not know where the fiber physically runs or which cable connects which site. This project gives the NOC a single map of the network: points of presence, devices and fiber routes on a geographic map, each one tied to the Zabbix hosts and items that describe its health.

## The problem
The operational picture was split between the monitoring system and whatever documented the physical plant. Operators had no view that answered "which link is saturated or down, and where is it" in one place. The map also had to accept existing outside-plant drawings (KMZ files), authenticate against the company's Active Directory, and keep working on an internal network without external CDNs for fonts and assets.

## What I built
- A Rails 8 API (`/api/v1`) with JWT auth, LDAP/Active Directory login with local fallback, and admin/editor/viewer roles.
- A network model of maps, sites (POPs), nodes, cables with polyline points, devices and device interfaces.
- Zabbix connections per organization in API, database or hybrid mode, with a local cache of hosts and items and direct reads on PostgreSQL or MySQL Zabbix databases.
- Cable monitoring: Zabbix items bound to a cable by role (bandwidth in/out, status, errors, CRC) and turned into an operational state, traffic level and alert level.
- Real-time map updates over Action Cable: a channel per map, with payload builders for node metrics, cable metrics and recent events.
- Fiber splice diagrams per cable, edited as a draft, validated, published and versioned with snapshots.
- KMZ/KML import with a provider registry, archive/KML parsing, input guards and a choice of new or existing map as destination.
- A Vue 3 + TypeScript front with a Leaflet map editor, inventory pages, device dashboards and a custom fusion-diagram layout and routing engine, migrated to IBM Carbon web components, with Playwright end-to-end tests for the main flows.

Alongside the map, I also built a companion **report service** (Rails, with Python/pandas/matplotlib/fpdf2 called through PyCall) and a small Nuxt front for it: it links customers from the ISP's ERP systems to Zabbix interfaces and generates PDF traffic, equipment and DDoS reports from Zabbix trends.

## Architecture
The API keeps controllers thin and puts logic in service objects grouped by domain, with a `Zabbix::` layer for the JSON-RPC client and the database fetchers. The front is organized by domain (maps, inventory, monitoring, Zabbix) with services injected through a plugin rather than created ad hoc.

- `zabbix-map-front` (Vue 3, Pinia, Carbon, Leaflet) -> REST `/api/v1` + Action Cable `MapChannel`
- `zabbix-map-api` (Rails 8, Devise-JWT, Solid Queue/Cable) -> PostgreSQL
- `Zabbix::*` fetchers -> Zabbix JSON-RPC API or Zabbix database (read-only)
- `MapMetricsBroadcastJob` -> pushes node/cable metrics and events to subscribed maps
- Deploy: Docker images on GHCR, composed with PostgreSQL

## Key decisions
**Two ways to reach Zabbix.** Each connection can use the JSON-RPC API, read the Zabbix database directly, or both, with a local host/item cache so map rendering does not hammer Zabbix.

**Link health derived on the server.** The API classifies each cable from its bound items (traffic level, port down, physical alert) and sends a normalized payload, so the front only renders state.

**Import through a canonical format.** Providers (KMZ first) translate to an internal versioned contract; the import engine never knows the source format, and every run supports preview before apply and produces a report.

**Single tenant per installation.** The API was built multi-organization, and is being moved behind a tenancy resolver (`TENANCY_MODE`) toward one customer per deploy, keeping the multi mode compatible during the transition.

**Carbon web components, self-hosted fonts.** The front moved from PrimeVue to IBM Carbon in phases, with IBM Plex bundled locally because production runs on an internal network.

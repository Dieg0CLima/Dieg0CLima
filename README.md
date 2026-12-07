<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
    <img src="assets/banner-dark.svg" width="100%" alt="Banner for Diego Costa Lima, Full Stack Developer for network and telecom software, with a painted penguin avatar typing on an old computer and a blue fiber topology from an OLT to five ONTs">
  </picture>
</p>

## About me

📍 Brasília, DF, Brazil

- I build software for ISPs: GPON provisioning, OLT/ONT telemetry, fiber topology maps, DNS and RADIUS, all integrated with Zabbix.
- I work across the stack: Ruby on Rails APIs, Elixir/OTP services, Python microservices and Vue 3 / React frontends in TypeScript.
- I ship things people can install: Docker images on GHCR, one-command production installers and CI on GitHub Actions.
- I care about honest data: if a value doesn't exist, the screen says so instead of making up a number.
- In my spare time I build Questbound, an offline-first virtual tabletop for RPGs in Rust + Tauri + Vue.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/separator-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/separator-light.svg">
    <img src="assets/separator-dark.svg" width="100%" alt="Section divider drawn as a fiber line">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/pipeline-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/pipeline-light.svg">
    <img src="assets/pipeline-dark.svg" width="100%" alt="Pipeline from the OLT to the NOC in five stages: OLT/ONT over GPON and SNMP, Elixir/OTP + Oban for provisioning and telemetry, Zabbix for live status and traffic, Rails multi-tenant APIs, and the NOC map in Vue 3 + TypeScript">
  </picture>
</p>

<p align="center">
  <img src="assets/terminal.svg" width="100%" alt="Animated terminal running whoami, cat focus.txt and cat principles.txt, showing focus areas and engineering principles such as never fabricating data and validating against real equipment">
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/separator-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/separator-light.svg">
    <img src="assets/separator-dark.svg" width="100%" alt="Section divider drawn as a fiber line">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/domains-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/domains-light.svg">
    <img src="assets/domains-dark.svg" width="100%" alt="Eight experience cards: GPON/OLT management, NOC and monitoring, DNS for ISPs, RADIUS and network ops, business platforms, computer vision at the edge, websites and landing pages, and side projects, each with a short description and its stack">
  </picture>
</p>

<details>
<summary>Experience by domain, as text</summary>

Most of this work lives in private repositories built for clients and products, so it is described here instead of linked.

| Domain | What I built | Stack |
| --- | --- | --- |
| GPON / OLT management | Multi-vendor platform to provision ONTs, collect OLT/ONT telemetry over SNMP, map the fiber plant (OLTs, splitters, CTOs) and audit every change, with RBAC and LDAP login. Ships with a one-command production installer. | Elixir/OTP umbrella, Phoenix, Oban, PostgreSQL, Vue 3 + IBM Carbon, Leaflet, Docker |
| NOC & monitoring | Multi-organization network topology map editor on top of Zabbix (live status, traffic, KMZ/KML import), a service that graphs monitored interfaces per customer contract, and a browser extension that shows Zabbix problems in real time. | Ruby on Rails, Vue 3 + TypeScript, Zabbix API, Sidekiq, Redis |
| DNS for ISPs | Management stack for recursive and authoritative DNS with RPZ filtering: a central control plane plus a local appliance per site (API, agent and UI) packaged as Docker images with a production installer. | Rails, FastAPI, Knot DNS / Knot Resolver, BIND, Vue 3, React, Docker |
| RADIUS & network operations | ISP management on FreeRADIUS (authentication, accounting, billing) and a central engine for network device config backups that parses configs, checks compliance and tracks firmware inventory. | Rails API, Vue.js, FreeRADIUS, Rust |
| Business platforms | Electronic invoice (NF-e) issuing API with a layered domain / use case / adapter design and its installer (Caddy TLS, scheduled backups); a B2G sales CRM (110 requirements across 12 modules); a multi-tenant municipal portal; a multi-tenant integration hub for ISP workflows. | Rails 8, Devise JWT, Pundit, AASM, GoodJob, Hotwire, React, TanStack, PostgreSQL |
| Computer vision at the edge | License plate recognition for Brazilian plates running on edge devices, with a worker pipeline and a local UI. | Python, YOLO (Ultralytics), OpenCV, fast-alpr |
| Websites & landing pages | Institutional sites and landing pages with a focus on performance and accessibility. | Astro, Nuxt, Tailwind CSS |
| Side projects | Questbound, a modular plugin-first virtual tabletop with system modules for Tormenta20 and Cairn; a GitHub → Discord notification bot; an RPG prototype in Godot 4. | Rust, Tauri, Vue 3, TypeScript, Fastify, BullMQ, Godot |

</details>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stack-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/stack-light.svg">
    <img src="assets/stack-dark.svg" width="100%" alt="Tech stack. Languages: Ruby, Elixir, TypeScript, JavaScript, Python, Rust, Shell. Frameworks: Ruby on Rails, Phoenix, FastAPI, Flask, Fastify, Vue.js, Nuxt, React, Astro, Vite, Tailwind CSS, IBM Carbon, Leaflet, Tauri, Godot, OpenCV. Data and infra: PostgreSQL, Redis, Sidekiq, Oban, Docker, Nginx, Caddy, GitHub Actions. Network: GPON, OLT/ONT, SNMP, Zabbix, Knot DNS, Knot Resolver, BIND, RPZ, FreeRADIUS">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/separator-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/separator-light.svg">
    <img src="assets/separator-dark.svg" width="100%" alt="Section divider drawn as a fiber line">
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/questbound-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/questbound-light.svg">
    <img src="assets/questbound-dark.svg" width="100%" alt="Questbound, a side project: a modular, plugin-first, offline-first virtual tabletop for RPGs built with Rust, Tauri, Vue 3 and TypeScript, with system modules for Tormenta20 and Cairn">
  </picture>
</p>

## Featured public projects

| Project | Tech | Description |
| --- | --- | --- |
| [olt_installer](https://github.com/Dieg0CLima/olt_installer) | Shell · Docker | Production installer for the OLT System (backend + frontend + optional Postgres) |
| [zabbix-map-api](https://github.com/Dieg0CLima/zabbix-map-api) | Ruby on Rails | Authentication, multi-organization and network maps API integrated with Zabbix |

## GitHub stats

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/stats-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/stats-light.svg">
    <img src="assets/stats-dark.svg" width="49%" alt="GitHub activity card with last-year commits, public pull requests, public issues, stars earned and rank">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/languages-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/languages-light.svg">
    <img src="assets/languages-dark.svg" width="49%" alt="Languages card with the most used languages across public repositories, by code size">
  </picture>
</p>

> The stats cards are rebuilt by a GitHub Action once a day from the GitHub API, so they are a periodic snapshot, not live data.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/separator-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/separator-light.svg">
    <img src="assets/separator-dark.svg" width="100%" alt="Section divider drawn as a fiber line">
  </picture>
</p>

## Contact

GitHub: [github.com/Dieg0CLima](https://github.com/Dieg0CLima)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/footer-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/footer-light.svg">
    <img src="assets/footer-dark.svg" width="100%" alt="Footer with a steaming coffee mug and the sentence: If the ONT is online and the tests are green, the coffee is well deserved. Status lights read ONT online, tests passing, coffee deserved">
  </picture>
</p>

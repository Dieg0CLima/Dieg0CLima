---
title: "Managed DNS for ISPs"
slug: "dns-for-isps"
locale: "en"
category: "Dashboards & platforms"
summary: "DNS sold to internet providers as a ready-made product: each provider runs its own server, and a central system handles licenses and blocklists for all of them."
role: "Sole developer"
period: "2025-11 – 2026-10"
client: "A network consultancy"
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Knot Resolver", "Knot DNS", "PostgreSQL", "Sidekiq", "Docker"]
featured: false
order: 11
highlights:
  - "Each installation proves to the central system that it holds a valid license, and every license decision is recorded"
  - "Each server's dashboard shows only what that server can do"
  - "Only a small agent, with a closed list of commands, can touch the DNS server"
screens: []
---
## Context
DNS is the internet's directory: it turns a name, such as a website address, into the number of the server behind it. Every internet provider needs DNS servers. Some answer lookups from the provider's own subscribers; others hold the provider's own names.

A network consultancy sells this DNS to regional providers as a ready-made product. Each provider runs one or more servers on its own network, and the consultancy manages everyone's licenses, server rules and domain blocklists from one place. The blocklists are applied in the DNS itself, in a format called RPZ.

## What I did
I built both management layers on my own: the central one the consultancy uses, and the local one that runs at each provider. The DNS lookups themselves are answered by Knot, an open source server; the rest is mine:

- The central system, in Ruby on Rails: customers, users, licenses, installations, server settings and the blocklist catalog, with automatic tasks that keep those lists in sync.
- Licensing: when an installation connects, the central system checks whether the license is active, in its grace period, suspended, revoked or expired, whether the installation limit is respected and whether it is the same machine, through a scored comparison that tolerates small differences. Every decision is recorded.
- The central dashboard, in Vue 3.
- The local API, in Python, which runs on each provider server: first-time setup, local login, applying and checking the DNS configuration, blocklists, metrics, and management of the provider's own names, including secure copies between servers and DNS signing (DNSSEC) with regular key rotation.
- The local dashboard, with a form for the DNS configuration, a text editor for those who prefer to write it by hand, a comparison between versions and charts.
- The local agent, in Go, and a single-file installer that installs, checks, upgrades, takes and restores backups, rolls back and uninstalls.

## Decisions
**The DNS server sits behind an agent.** The local API never touches the DNS directly. It asks a small agent, which can only restart the services and run commands from a closed list. Even if the local API had a flaw, it could do nothing on the server beyond restarting the services and running the commands on the list.

**One dashboard for servers on different versions.** Each server reports the features it has, and the dashboard shows only the matching screens, without needing to know which version of the system each provider has installed.

**A license tied to the machine, with some tolerance.** The central system compares the machine with the registered one using a score, not an exact match, so a small difference does not break the license.

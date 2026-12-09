---
title: "Network backup compliance engine"
slug: "network-backup-compliance"
locale: "en"
category: "Network & Telecom"
summary: "Reads configuration backups from routers, switches and other network equipment from nine vendors and says what is exposed, what is unprotected and which firmware is out of date."
role: "Sole developer"
period: "2026-09 – 2026-09"
client: "FB Consultoria"
status: "In development"
stack: ["Rust", "axum", "serde", "SQLite (rusqlite)", "Oxidized"]
featured: false
order: 5
highlights:
  - "Understands the configuration of nine vendors, including MikroTik, Huawei, Juniper and Cisco"
  - "Gives each device a security score from 0 to 100, with the configuration lines as evidence and passwords hidden"
  - "Flags outdated firmware by comparing against the other devices in the fleet"
screens: []
---
## Context
Network providers keep copies of the configuration of their routers, switches, OLTs and firewalls with Oxidized, an open source backup tool. This service is the central part of a backup product: agents installed on each customer's network send it the configurations they collect, and it explains what those configurations mean for security and upkeep.

A backup on its own only says that something changed. The people running the network want to know more. Is the device exposed, for example with unencrypted access (telnet) switched on, a factory-default SNMP password, or management open to the internet? Is a basic protection missing, such as filtering rules at the edge, a synced clock or login control? Is the firmware old? Every vendor writes configuration its own way, so answering those questions takes a dedicated reader for each one. That analysis had to live apart from the agent running on customers' networks.

## What I did
I wrote the service on my own, in Rust.

- Configuration readers for nine vendors (MikroTik, Huawei, Juniper, Cisco, A10, Hillstone, FiberHome, Datacom and ZTE), all converting to a single device format.
- Security rules for dangerous settings and for missing protections. Matching lines are kept as evidence, with passwords and secrets hidden, and each device gets a score from 0 to 100.
- The firmware inventory, read from the backup itself: device model and software version.
- A package holding only the format agreed between the agent and the central service, so neither side carries the other's logic.
- The central service itself, which receives a configuration and returns the analysis, or assesses a whole fleet of devices. Only registered installations, each with its own key, can use it.

## Decisions
**Analysis in a repository apart from the agent.** Reading configurations and the security rules moved into a project of their own. The central service's access and secrets stay separate from the agent's, and fewer people need to see that code.

**Readers that take text and return data.** A reader depends on neither the network nor a database. That makes the readers easy to test with sample configurations and lets both sides, the agent and the central service, use them.

**Two ways to call firmware old.** One compares a device with the newest version from the same vendor and release line in the same fleet; that comparison never goes stale and is easy to check. The other uses a hand-maintained list of recommended versions, which catches the case where every device is on the same old version. The screen shows when that list was last reviewed, so the analyst knows how far to trust it.

**One score, worked out in one place.** All security scoring lives in this service. That decision came after two screens, each scoring the same device its own way, showed different scores.

## Where it stands
In development.

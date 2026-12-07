---
title: "Questbound"
slug: "questbound"
locale: "en"
category: "Side projects"
summary: "An offline-first, plugin-first desktop virtual tabletop for RPGs, with a Rust core, sandboxed mods and LAN multiplayer."
role: "Sole developer"
period: "2026-06 – 2026-10"
status: "In development"
stack: ["Rust", "Tauri 2", "Vue 3", "TypeScript", "SQLite", "QuickJS (rquickjs)", "PixiJS", "Tokio / WebSockets", "JSON Schema", "Vitest"]
featured: true
order: 16
cover: "../../../assets/work/questbound/01-home.webp"
highlights:
  - "Authoritative Rust core with a protocol generated from a single JSON Schema"
  - "Mods run in a QuickJS sandbox with per-extension permissions and user consent"
  - "One SQLite database per campaign, with versioned migrations, backup and export"
  - "LAN multiplayer over WebSockets with invite links that expire and can be revoked"
  - "Data-driven character sheets; Tormenta20 and Cairn shipped as system modules"
screens:
  - file: "../../../assets/work/questbound/01-home.webp"
    caption: "Home: continue the last campaign, pending tasks, campaigns."
  - file: "../../../assets/work/questbound/02-campaign-overview.webp"
    caption: "Campaign overview."
  - file: "../../../assets/work/questbound/03-scene-board.webp"
    caption: "Scene editor: grid, tokens, fog of war."
  - file: "../../../assets/work/questbound/04-scene.webp"
    caption: "A scene during play."
  - file: "../../../assets/work/questbound/05-character-wizard.webp"
    caption: "Character creation, driven by the system module."
  - file: "../../../assets/work/questbound/06-character-sheet.webp"
    caption: "Character sheet."
  - file: "../../../assets/work/questbound/07-mods.webp"
    caption: "Mods: system modules are plugins."
  - file: "../../../assets/work/questbound/08-light-theme.webp"
    caption: "Light theme."
  - file: "../../../assets/work/questbound/09-high-contrast.webp"
    caption: "High-contrast theme."
  - file: "../../../assets/work/questbound/10-mobile-overview.webp"
    caption: "Narrow layout."
    mobile: true
  - file: "../../../assets/work/questbound/11-mobile-scene.webp"
    caption: "Scene on a narrow layout."
    mobile: true
---
## Context
Questbound is a desktop virtual tabletop (VTT) for running tabletop RPG campaigns: a game master hosts a session, players join, and everyone shares scenes, tokens, character sheets, journals, compendiums and chat. It is my own side project. The product rules are that the app must be fully usable without the internet and without mods, while game systems, automations and extra UI come in as extensions.

## The problem
Most VTTs either keep the core small and push everything into community plugins with little isolation, or hard-code one game system. I wanted a small, stable core in which game systems are just modules, and where a third-party mod cannot quietly read or change data it was never granted. The design docs list the constraints: offline-first, campaign data owned and exportable by the user, safe extensibility with versioned contracts, and good performance on modest hardware.

## What I built
- A Tauri 2 desktop shell in Vue 3 with a campaign library, a campaign workspace (scenes, sheets, journals, compendium, chat, session, modules) and a custom title bar.
- Campaign lifecycle: create, open, archive, restore, clone, backup and export, each campaign stored in its own SQLite file.
- A sheet runtime: definitions registered by modules, instances, derived values, validation rules and a declarative character-creation wizard.
- A mod runtime embedding QuickJS, with a `quest.*` SDK (tokens, scenes, compendium, rolls, events) and hooks and UI surfaces.
- A module library: install from a local `.zip` or an HTTPS URL with a SHA-256 hash, with activation and consent per campaign.
- LAN multiplayer: the host is authoritative and enforces role-based rules for token ownership, GM-only commands and fog of war.
- 2D scenes with PixiJS, including fog of war in which the map background is masked on the host before it reaches players.
- Two system modules in separate repos: Cairn (sheets, rules, demo content) and Tormenta20 (point-buy attributes, 14 classes, 17 races, creation wizard).

## Architecture
A Cargo workspace holds the authoritative core (`crates/core`), the two built-in official modules (campaigns and sheets), the mod runtime (`crates/modding`) and the multiplayer host and client (`crates/multiplayer`). The Vue app talks to the core only through a TypeScript SDK (`packages/sdk`). Both sides use types generated from `schemas/core-protocol.schema.json`.
- **UI → core:** Tauri IPC carrying typed `CoreCommand`/`CoreResult` messages. Errors are typed with `code`, `message` and `details`.
- **Core → mods:** an actor thread owns the QuickJS runtime, and callers send requests over a channel and get answers on a oneshot.
- **Host ↔ clients:** a WebSocket protocol (`ClientFrame`/`HostFrame`) kept separate from the core protocol. The host filters what each role receives and broadcasts domain events.
- **Persistence:** one SQLite database per campaign, versioned with `PRAGMA user_version` and a migrations log.

## Key decisions
**Schema-first core protocol.** One JSON Schema generates both the Rust contracts and the TypeScript protocol, and a check script fails when they drift (ADR 0005). The multiplayer wire protocol is kept out of the generator on purpose, so it can change on its own schedule (ADR 0010).

**Sandboxed mods with deny-by-default permissions.** Mods declare capabilities, but declaring grants nothing. The user consents when enabling the mod, and every SDK call checks permissions keyed by extension identity, which the script cannot change (ADRs 0003, 0022).

**SQLite per campaign.** The campaign is the unit of isolation, backup and portability, and user data lives outside the app bundle so reinstalling never deletes campaigns (ADRs 0002, 0009, 0020).

**Fail closed on fog of war.** For players in a fogged scene, the host re-composes the map PNG with unrevealed pixels blacked out. If it cannot mask the image, it refuses to send it rather than sending the original (ADR 0018).

**Invites with secrets, expiry and revocation.** Invite links carry a 64-character token checked at handshake. Revoking an invite disconnects the players who joined with it, while reconnecting within the grace period needs no token (ADRs 0019, 0024).

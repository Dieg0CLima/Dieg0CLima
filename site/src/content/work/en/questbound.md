---
title: "Questbound"
slug: "questbound"
locale: "en"
category: "Side projects"
summary: "A desktop virtual tabletop for role-playing games that works without internet, where every game system is an extension."
role: "Sole developer"
period: "2026-06 – present"
status: "In development"
stack: ["Rust", "Tauri 2", "Vue 3", "TypeScript", "SQLite", "QuickJS (rquickjs)", "PixiJS", "Tokio / WebSockets", "JSON Schema", "Vitest"]
featured: true
order: 16
cover: "../../../assets/work/questbound/01-home.webp"
highlights:
  - "An extension can only reach what the user allowed when turning it on"
  - "Each campaign is its own file, easy to copy, back up and move to another computer"
  - "Tormenta20 and Cairn already run as game-system modules, with their own sheets and rules"
screens:
  - file: "../../../assets/work/questbound/01-home.webp"
    caption: "Home: pick up the last campaign, pending tasks, campaigns."
  - file: "../../../assets/work/questbound/02-campaign-overview.webp"
    caption: "Campaign overview."
  - file: "../../../assets/work/questbound/03-scene-board.webp"
    caption: "Scene editor: grid, tokens on the map and fog of war."
  - file: "../../../assets/work/questbound/04-scene.webp"
    caption: "A scene during play."
  - file: "../../../assets/work/questbound/05-character-wizard.webp"
    caption: "Character creation, guided by the game-system module."
  - file: "../../../assets/work/questbound/06-character-sheet.webp"
    caption: "Character sheet."
  - file: "../../../assets/work/questbound/07-mods.webp"
    caption: "Extensions: game systems are extensions too."
  - file: "../../../assets/work/questbound/08-light-theme.webp"
    caption: "Light theme."
  - file: "../../../assets/work/questbound/09-high-contrast.webp"
    caption: "High-contrast theme."
  - file: "../../../assets/work/questbound/10-mobile-overview.webp"
    caption: "Narrow layout."
    mobile: true
  - file: "../../../assets/work/questbound/11-mobile-scene.webp"
    caption: "A scene in a narrow layout."
    mobile: true
---
## Context
Questbound is a personal project. The idea came from a friend, and I build it. In a tabletop role-playing game, a group plays through a story together: the game master runs the narrative, and each player plays a character, following the rules of a game system. Questbound is a virtual tabletop, a program that brings that table to the computer. The game master opens a session, the players join, and everyone shares the scenes with their map and tokens, the character sheets, the campaign notes and the chat.

Existing virtual tabletops tend to lean one of two ways. Either they hand almost everything to community extensions, which run with little control over what they can do, or they hard-code a single game system. The aim is something in between: a small, stable core where each game system is just a module, and where a third-party extension cannot read or change anything it was not given access to. There are also a few rules from day one. The app has to work without internet and with no extensions installed, campaign data belongs to the user and leaves with them, and it has to run well on a modest computer.

## What I did
I do all of it myself: the core in Rust, the interface in Vue 3 and the desktop app in Tauri.

- The campaign library: create, open, archive, clone, back up and export.
- Character sheets defined by the modules, with calculated values, validation rules and a character creation wizard.
- The extension system, with a library that installs modules from a file or a web address. The app checks that a downloaded file has not been tampered with, and each campaign turns on and authorizes its own modules.
- Play over a local network: the game master's computer is in charge and enforces who can move each token and what only the game master can do.
- 2D scenes with fog of war, the part of the map the players have not discovered yet.
- Two game systems as separate modules: Cairn, an RPG with short rules, and Tormenta20, a Brazilian RPG, the latter with 14 classes, 17 races, point-buy attributes and a creation wizard.

## Decisions
**Extensions only do what the user allowed.** An extension states what it needs, but asking grants nothing. The user authorizes it when turning it on, and every call it makes is checked against that permission. The app knows which extension made each call, so one extension cannot pass itself off as another to get more access.

**Campaigns that are easy to back up and move.** Each campaign has its own database, stored outside the program folder. That makes backups and moving to a new computer easy, and reinstalling the app never deletes a campaign.

**What is hidden never reaches the players.** Before the game master's computer sends a scene image to the players, it paints the hidden parts black. If for some reason it cannot, it does not send the image at all. Sending the original would give everything away.

**The two halves of the app stay in step.** The two parts of the app, the Rust core and the TypeScript interface, are written in different languages. The messages they exchange follow a format described in a single file, and an automated check warns when either side drifts from it. That way, a change on one side cannot break the other without anyone noticing.

**Invites that expire.** A session invite link expires and can be revoked. Revoking an invite disconnects whoever joined with it.

## Where it stands
In development, and so far only tested internally. Both game systems already work as modules, and local network play already runs with invites. The plan is to release it.

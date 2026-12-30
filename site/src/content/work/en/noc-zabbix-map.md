---
title: "NOC Network Map"
slug: "noc-zabbix-map"
locale: "en"
category: "Dashboards & platforms"
summary: "A map that lets the NOC, an internet provider's network monitoring team, see, in one place, where each fiber runs and which link is saturated or down."
role: "Sole developer"
period: "2026-02 – present"
client: "MCD Telecom"
status: "In production"
stack: ["Ruby on Rails", "Vue 3", "TypeScript", "PostgreSQL", "Zabbix API", "Action Cable", "IBM Carbon", "Leaflet", "Playwright", "Docker"]
featured: true
order: 3
cover: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
highlights:
  - "The state of each fiber cable on the map (traffic, outage, errors) comes from Zabbix readings"
  - "Imports the network the provider already had in KMZ files, the Google Earth format, with a preview before applying"
  - "Runs inside the provider's internal network without fetching anything from the internet"
screens:
  - file: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
    caption: "Map editor: points of presence and fiber cables of a fictitious metro network."
  - file: "../../../assets/work/noc-zabbix-map/03b-site-inspector.webp"
    caption: "Clicking a point of presence shows its equipment and whether each device answers on the network right now."
  - file: "../../../assets/work/noc-zabbix-map/02-network-maps.webp"
    caption: "Working maps, with import of Google Earth files (KMZ)."
  - file: "../../../assets/work/noc-zabbix-map/04-sites.webp"
    caption: "The list of network sites that feeds the map."
  - file: "../../../assets/work/noc-zabbix-map/06-devices.webp"
    caption: "Equipment at each site, linked to what Zabbix monitors."
  - file: "../../../assets/work/noc-zabbix-map/07-device-detail.webp"
    caption: "Device detail, with its ports and Zabbix monitoring."
  - file: "../../../assets/work/noc-zabbix-map/08-zabbix-connections.webp"
    caption: "Connections to Zabbix, through its API or straight from its database."
  - file: "../../../assets/work/noc-zabbix-map/05-site-detail.webp"
    caption: "Site detail."
---
## Context
The NOC is the team that watches over an internet provider's network. At this regional provider, the NOC followed the network in Zabbix, a monitoring tool that measures traffic and raises an alarm when a device goes down. But Zabbix has no idea where the fiber runs down the street, or which cable connects one building to another. That lived somewhere else. When a link went down or filled up, there was no single screen that answered both questions: what is wrong, and where is it.

There were three requirements. The map had to accept the network drawings the provider already kept in KMZ files, the Google Earth format, use the company's existing login, and work inside the internal network without fetching anything from the internet.

## What I did
I built the whole system: the Ruby on Rails server and the Vue 3 interface.

- The network inventory: points of presence (the buildings or shelters that hold the provider's equipment), devices, ports and fiber cables, all drawn on a map.
- The link to Zabbix: each cable is tied to the Zabbix readings that say how it is doing (traffic in and out, port down, transmission errors). The map updates itself without a page reload.
- Splice diagrams, which show which fiber in one cable is joined to which fiber in the next. They are edited as drafts, checked, published and kept as versions. I wrote the drawing of these diagrams from scratch.
- Import of Google Earth files, with a preview of what will change before it is applied.
- Login through the company's Active Directory, with a local fallback, and three permission levels: admin, edit and view only.
- Automated tests that open the system in a real browser and walk through the main flows.

Alongside the map, I built a reporting service: it matches each customer in the provider's management system to the ports that serve them in Zabbix, and produces PDF reports on traffic, equipment and denial-of-service (DDoS) attacks.

## Decisions
**Two ways into Zabbix.** Each connection can use the official Zabbix API, read its database directly, or both. A local copy of the device and reading lists keeps the map from overloading Zabbix every time someone opens it.

**Work out cable health on the server.** The server decides whether each cable is fine, busy or in trouble and sends the answer ready to draw. The screen only shows the result, so the rule lives in one place.

**Google Earth files go through a translator.** A Google Earth file is translated into the system's own format before it reaches the map. If another file type shows up later, it only needs a new translator; nothing else changes.

**Everything ships in the package.** Production runs on an internal network, so everything the interface uses, fonts included, goes into the installation. The move of the component library from PrimeVue to IBM Carbon happened in stages.

## Where it stands
In use at MCD Telecom's NOC since early 2026, and the PDF reports are in use there too. The system started out serving several companies from one installation and is being adjusted to one installation per customer, keeping the old mode working during the transition.

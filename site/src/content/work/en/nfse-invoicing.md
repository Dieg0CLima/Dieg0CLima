---
title: "NFS-e Invoicing Platform"
slug: "nfse-invoicing"
locale: "en"
category: "Business platforms"
summary: "Issues a company's Brazilian service invoices from the data it already has, such as its management system or spreadsheets, and checks each one before sending it to the tax system."
role: "Sole developer"
period: "2026-06 – present"
client: "MCD Telecom"
status: "In development"
stack: ["Ruby on Rails", "PostgreSQL", "Solid Queue", "Savon (SOAP)", "Nokogiri / XSD validation", "Vue 3", "TypeScript", "Pinia", "Docker", "Caddy"]
featured: true
order: 8
highlights:
  - "Flags missing required fields before sending, not after the tax system rejects the invoice"
  - "Talks to city invoicing systems and to Brazil's national NFS-e system"
  - "The provider's management system can request invoices on its own, with a dedicated, limited access key"
screens: []
---
## Context
In Brazil, every company that sells a service has to issue an electronic service invoice, the NFS-e, for each charge. An internet provider, for example, issues one for every monthly bill. The invoice goes to the city's tax system or to the national NFS-e system, and each one has its own format and rules. This platform sits between the company's billing data and those systems: an operator sets up where the data comes from, reviews it and issues the invoices.

The starting point was a Ruby on Rails service tied to a single municipal invoicing system. Adding another company, the national system or a new kind of invoice would have meant changes across many parts of the code. There was also an everyday problem. Invoice data came from different places (the provider's management system, a database, spreadsheets), and a blank required field only showed up when the tax system rejected the invoice. By then it was too late for the operator to fix the setup.

## What I did
I restructured the service and built what was missing, from the server to the screens.

- Issuing, checking and cancelling invoices in batches, with separate settings for each company served: digital certificate, credentials and tax rules.
- The connection to Ginfes, an invoicing system used by many Brazilian cities, and to the national NFS-e system. Every invoice is checked against the official format before it is sent.
- Automations: the operator picks a source (a database query, a spreadsheet, a manual list or the management system), maps each column to an invoice field and sees a preview before issuing. After that, the batch runs on its own: fetch the data, check it, send it, poll for the result.
- A checker that lists, before sending, the required fields the setup leaves empty.
- An entry point for the provider's management system, HubSoft, to request invoices by itself.
- The Vue 3 dashboard, and a single-file installer that installs, checks, upgrades, rolls back, takes and restores backups, and uninstalls.

## Decisions
**Restructure without rewriting everything.** The service was already in use, so I chose not to rewrite it in one go. I first placed the old sending code inside the new structure, working as before. Then I replaced the parts one at a time, starting with sending, checking and cancelling.

**A new invoice type leaves the integrations alone.** The system first works out what kind of document it is issuing and only then picks which tax system it goes to. In practice, supporting a new type of invoice does not force changes to the tax-system integrations.

**Data sources set up on screen.** Operators choose where the data comes from. Databases, spreadsheets and the management system are registered as sources, with a connection test. Credentials are stored encrypted: accepted when saved and never shown again.

**A separate key for each integration.** The key the management system uses is valid for one company and one environment only. The system keeps only a scrambled version of the key that cannot be reversed, so not even someone with access to the database can read it. Failed attempts are rate-limited, and when it is replaced the old one keeps working for 7 days so the integration does not drop mid-change.

## Where it stands
In development, built for MCD Telecom.

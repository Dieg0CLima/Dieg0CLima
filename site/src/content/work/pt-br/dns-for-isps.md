---
title: "FB DNS: Knot DNS gerenciado para provedores de internet"
slug: "dns-for-isps"
locale: "pt-br"
category: "Network & Telecom"
summary: "Um appliance de DNS licenciado e gerenciado centralmente para provedores: nós Knot Resolver ou Knot DNS, UI de administração local e uma central multi-tenant."
role: "Desenvolvedor full stack (camada de gestão central e local)"
period: "2025-11 – 2026-10"
client: "FB Consultoria"
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Knot Resolver", "Knot DNS", "PostgreSQL", "Sidekiq", "Docker"]
featured: false
order: 3
highlights:
  - "Central multi-tenant que licencia instalações por meio de um handshake assinado"
  - "API de appliance por nó que executa Knot Resolver ou Knot DNS (autoritativo)"
  - "Zonas autoritativas com AXFR/IXFR, NOTIFY, TSIG, ACLs e rollover de chaves DNSSEC"
  - "Front end que habilita telas a partir de capacidades em tempo de execução, não de versões da API"
  - "Instalador de arquivo único com dry-run, doctor, upgrade, backup, restore e rollback"
screens: []
---
## O que é
Uma consultoria de redes vende DNS para provedores de internet regionais como um produto empacotado. Cada provedor roda um ou mais nós DNS em sua própria rede, seja como resolvedor recursivo para os assinantes, seja como servidor autoritativo para suas zonas. A consultoria gerencia licenças, políticas de resolvedor e blocklists RPZ de todos esses provedores a partir de um sistema central.

## Como foi construído
Duas camadas. A camada central é uma API Rails com PostgreSQL e Sidekiq (sincronização agendada de RPZ e jobs de conformidade), com sua própria UI de administração em Vue. Cada nó de provedor roda uma stack Docker em modo de rede host: o motor Knot, o agente local em Go, a API local em FastAPI e o front end local em Vue. A API local conversa com a central via HTTPS com um token de instalação. Ela só chega ao motor Knot por meio do agente.

- **API central (Rails 8):** tenants, usuários, licenças, instalações, tokens de bootstrap, configurações de resolvedor, resolvedores upstream e perfis/zonas RPZ.
- **Licenciamento:** handshake que avalia o estado da licença (ativa, período de carência, suspensa, revogada, expirada), os limites de instalação e uma correspondência de fingerprint da máquina baseada em pontuação, e registra cada decisão como um evento de licença.
- **Front end central (Vue 3, PrimeVue):** detalhes do tenant, usuários, configurações de resolvedor, o catálogo RPZ e uma tela de administração de zonas RPZ.
- **API local (FastAPI, SQLite):** um appliance por nó para bootstrap, autenticação local, aplicação/validação da configuração do resolvedor, RPZ, métricas, eventos e gestão de zonas autoritativas (zonas primárias/secundárias, perfis de transferência, NOTIFY, políticas de ACL, chaves DNSSEC, exportação de DS).
- **Front end local (Vue 3):** formulário tipado de configuração de DNS, editor Monaco, diffs de configuração, dashboards e observabilidade de zonas.
- **Agente local (Go):** um serviço HTTP mínimo que permite à API local reiniciar containers e executar comandos `kresctl`/`knotc` de uma allow-list.
- **Instalador (bash):** `fb-dns-install.sh` com `install`, `doctor`, `upgrade`, `backup`, `restore` e `uninstall`, e os arquivos Compose embutidos no script.

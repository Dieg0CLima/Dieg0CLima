---
title: "RadiusHub: RADIUS, TACACS+ e observabilidade de logs para operações de rede"
slug: "radiushub"
locale: "pt-br"
category: "Network & Telecom"
summary: "Controle de acesso RADIUS e TACACS+ multi-tenant com busca centralizada de logs, feito para as equipes de operações de rede (NOC) e de segurança de provedores de internet."
role: "Desenvolvedor full stack"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "Em desenvolvimento"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
featured: false
order: 4
highlights:
  - "Usuários, grupos e NAS gerenciados no app, autenticados ao vivo pelo FreeRADIUS via SQL"
  - "AAA de administração de dispositivos via TACACS+ com conjuntos de comandos, apoiado no mesmo banco de dados"
  - "Syslog e accounting AAA ingeridos pelo Vector no OpenSearch, com investigação por IP"
  - "Isolamento de tenants por realm, verificado e corrigido em auditorias de código repetidas"
screens: []
---
## O que é
Provedores de rede precisam controlar dois tipos de acesso. Um é o de assinantes e funcionários chegando à rede por roteadores, switches e access points (RADIUS). O outro é o de administradores fazendo login nesses dispositivos (TACACS+). O RadiusHub é uma plataforma multi-tenant (atende vários clientes isolados entre si) para ambos, voltada a equipes de NOC e de segurança, e combina AAA com busca nos logs que esses dispositivos emitem.

## Como foi construído
Uma API Rails com PostgreSQL serve um console em Vue 3. O FreeRADIUS lê os clientes NAS e os atributos de usuários/grupos do mesmo banco de dados via `rlm_sql`, então uma alteração no console tem efeito sem regenerar configuração. O tac_plus-ng faz o mesmo para administração de dispositivos por meio de um adaptador MAVIS externo. O syslog dos NAS e o accounting TACACS+ passam pelo Vector até o OpenSearch. O Rails consulta o OpenSearch para busca e correlação, e o Sidekiq roda jobs agendados para fontes de log e alertas.

- **Especificação do produto:** requisitos e as doze primeiras ADRs (API Rails, Vue/PrimeVue, FreeRADIUS, PostgreSQL, OpenSearch, Vector, logs brutos vs eventos normalizados).
- **Pipeline de logs:** OpenSearch e Vector no Compose, bootstrap de index template e ISM, busca de logs, correlação entre sessões e logs e um job de fontes inativas.
- **UI de investigação:** telas de busca de logs e de investigação por IP, uma visão pós-autenticação (radpostauth) e uma tela de auditoria administrativa.
- **Integração TACACS+:** uma imagem do tac_plus-ng, um adaptador MAVIS externo que lê o PostgreSQL diretamente, API e telas para grupos, usuários e conjuntos de comandos de administração de dispositivos, e accounting por um pipeline dedicado do Vector.
- **Hardening:** correções de vazamentos entre tenants, containers sem root, Postgres/Redis vinculados a interfaces locais, HSTS/CSP, GitHub Actions fixadas por SHA e correções de CVEs em dependências.
- **Experiência do operador:** design system da empresa, sidebar recolhível, tradução completa para PT-BR, um checklist de primeiros passos e uma abstração compartilhada de tabela/diálogo de CRUD com testes de componentes.
- **Catálogo de fabricantes RADIUS:** migrado de YAML para tabelas no banco de dados, com sua própria tela de administração.

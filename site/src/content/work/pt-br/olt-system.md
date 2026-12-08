---
title: "OLT System"
slug: "olt-system"
locale: "pt-br"
category: "Network & Telecom"
summary: "Plataforma de gestão GPON para provedores de internet: provisiona e monitora ONTs em OLTs, substituindo um serviço Rails anterior fluxo a fluxo."
role: "Desenvolvedor único"
period: "2026-08 – 2026-11"
status: "Em desenvolvimento"
stack: ["Elixir/OTP", "Phoenix", "PostgreSQL", "Oban", "SNMP", "Vue 3", "TypeScript", "IBM Carbon", "Docker"]
featured: true
order: 1
cover: "../../../assets/work/olt-system/06-ont-detail.webp"
highlights:
  - "Provisionamento de ONTs em OLTs via templates de CLI armazenados como YAML validado, com dry-run"
  - "Telemetria SNMP nativa, descoberta de ONTs e reconciliação de drift contra o equipamento real"
  - "Migração strangler fig a partir do serviço v1, roteada por fluxo de negócio (v1/shadow/v2)"
  - "Modelo de rede neutra: parceiros, RBAC com escopo e ações granulares, log de auditoria"
  - "Instalador de produção autocontido com doctor, upgrade, backup e restore"
screens:
  - file: "../../../assets/work/olt-system/06-ont-detail.webp"
    caption: "Detalhe da ONT: potência óptica, distância óptica e tráfego, com histórico por métrica. Sem leitura ao vivo da OLT, os campos de status dizem isso em vez de inventar um valor."
  - file: "../../../assets/work/olt-system/05-topology-map.webp"
    caption: "Mapa de topologia: POPs, CEOs e CTOs de uma localidade, com legenda de alertas."
  - file: "../../../assets/work/olt-system/02-olts.webp"
    caption: "Inventário de OLTs (OLTs fictícias em IPs de documentação)."
  - file: "../../../assets/work/olt-system/03-olt-detail.webp"
    caption: "Detalhe da OLT: totais de ONTs, cards de telemetria e histórico. Valores vazios ficam vazios em vez de serem inventados."
  - file: "../../../assets/work/olt-system/04-onts.webp"
    caption: "ONTs provisionadas com o status da sua máquina de estados."
  - file: "../../../assets/work/olt-system/07-ctos.webp"
    caption: "CTOs de uma localidade com ocupação de splitters e portas."
  - file: "../../../assets/work/olt-system/08-ceos.webp"
    caption: "Caixas de emenda (CEOs) vinculadas a slot/PON da OLT."
  - file: "../../../assets/work/olt-system/13-alerts.webp"
    caption: "Alertas de rede com fluxos de reconhecimento e silenciamento."
  - file: "../../../assets/work/olt-system/14-access-profiles.webp"
    caption: "Perfis de acesso granulares (RBAC)."
  - file: "../../../assets/work/olt-system/15-audit.webp"
    caption: "Trilha de auditoria de cada alteração."
  - file: "../../../assets/work/olt-system/16-branding.webp"
    caption: "Identidade visual white-label por instalação."
  - file: "../../../assets/work/olt-system/00-login.webp"
    caption: "Login."
---
## Contexto
Provedores de internet que operam redes GPON gerenciam terminais de linha óptica (OLTs) e as ONTs dos clientes ligadas a eles: autorizar ONTs, ler níveis ópticos, rastrear para onde vai cada fibra. O OLT System é uma plataforma para esse trabalho, com um console web para operadores de NOC e equipes de campo. É single-tenant (uma instalação por provedor) e white-label (cada instalação leva a identidade visual do provedor).

## O problema
Um serviço Rails anterior já provisionava e monitorava ONTs em produção, mas a própria revisão de design dele lista as dívidas: dois modelos de domínio paralelos, três formas diferentes de determinar o fabricante de uma OLT, autorização aplicada a apenas alguns endpoints, transações de banco de dados envolvendo comandos Telnet e SNMP feito chamando ferramentas de CLI pelo shell. Substituí-lo em uma única virada era arriscado: o código controla equipamento físico, então uma regressão desconecta clientes em campo.

## O que construí
- Uma API em umbrella Elixir (10 apps OTP) com um núcleo de domínio puro, uma máquina de estados de ONT e casos de uso atrás de portas.
- Um driver de CLI genérico que executa conjuntos de comandos e templates específicos por fabricante/modelo (YAML, com o banco de dados como fonte da verdade) via SSH/Telnet, com lock por OLT e parsing declarativo da saída.
- Um adaptador SNMP sobre o `:snmp` nativo do OTP para telemetria, descoberta de ONTs e consulta de posição, guiado por um catálogo de OIDs por fabricante.
- Jobs em segundo plano no Oban: coleta periódica de telemetria, reconciliação de drift entre o banco de dados e a OLT real, importação de VLANs; todas as automações começam desativadas e são ativadas, reagendadas ou disparadas pela UI.
- Um app de migração que lê o banco de dados da v1 por polling e roteia cada fluxo de negócio como `:v1`, `:shadow` (a v2 roda ao lado da v1) ou `:v2`.
- Autenticação própria (Bcrypt, tokens opacos armazenados apenas como hashes SHA-256), login LDAP, papéis com escopos geográficos/de parceiro, perfis de acesso granulares e negações auditadas.
- Um console em Vue 3 + IBM Carbon: telas de OLT e ONT, fluxo de autorização de ONT, topologia da rede externa em um mapa Leaflet (caixas de emenda, splitters, caixas terminais), alertas com silenciamentos e histórico, painéis de automação e de filas, administração de parceiros e usuários, identidade visual white-label.
- Ambiente de desenvolvimento em Docker, imagens de produção com `mix release` e um instalador de arquivo único com doctor, upgrade/rollback, backup e restore.

## Arquitetura
O backend segue um layout hexagonal imposto pelo umbrella: `core` contém entidades, casos de uso e portas e não depende de mais nada; os adaptadores (`persistence`, `auth`, `queue`, `snmp_adapter`, `device_drivers`, `web`) implementam essas portas e são conectados por configuração. O Phoenix roda apenas como API: REST/JSON mais Channels para alertas ao vivo, diagnósticos de PON e telemetria.

- `web` (Phoenix/Bandit) -> casos de uso do `core` -> portas
- `device_drivers` (CLI via SSH/Telnet) e `snmp_adapter` (SNMP v2c) conversam com as OLTs
- `persistence`, `auth`, `queue` usam cada um seu próprio repo Ecto em um PostgreSQL dedicado
- `migration` lê o PostgreSQL da v1 em modo somente leitura e sincroniza as OLTs pelo id da v1
- `olt_web` (Vue 3, Pinia, Carbon, Leaflet) consome a API e os channels

## Decisões-chave
**Strangler fig (substituir o sistema antigo aos poucos, fluxo a fluxo) em vez de uma reescrita com virada única.** Cada fluxo de negócio migra por conta própria: fluxos de leitura (telemetria, topologia) antes de escritas no equipamento, um período shadow rodando ao lado da v1 e promoção apenas por uma decisão manual registrada em configuração (ADR 0012).

**Umbrella hexagonal em Elixir/OTP.** Portas em um núcleo puro e um app OTP por adaptador transformam a regra de dependência em uma fronteira de tempo de compilação, e a supervisão do OTP dá timeouts por operação e isolamento de falhas na comunicação com as OLTs (ADRs 0001-0003, 0013).

**Conjuntos de comandos como configuração, com dry-run (simulação antes de aplicar) obrigatório.** Os comandos de cada fabricante ficam como YAML versionado no banco de dados, editáveis por instalação; um dry-run em três níveis (estrutura, substituição de variáveis, OLT de laboratório quando disponível) precisa passar antes de uma alteração ser aplicada, e nunca roda contra OLTs de produção (ADRs 0014, 0016, 0017).

**Falhas parciais classificadas, não adivinhadas.** Os drivers retornam exatamente quais etapas foram concluídas; o núcleo só compensa automaticamente quando todas as etapas executadas tiveram uma resposta determinística; caso contrário, sinaliza a operação para um humano (ADRs 0013, 0018).

**Um driver genérico, os templates carregam a diferença entre fabricantes.** Em vez de um driver por fabricante, os templates são indexados por fabricante, modelo de OLT e ação, com uma verificação de compatibilidade entre template e OLT (ADR 0028).

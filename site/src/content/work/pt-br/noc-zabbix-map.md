---
title: "Mapa de rede para NOC"
slug: "noc-zabbix-map"
locale: "pt-br"
category: "Network & Telecom"
summary: "Mapa e inventário de rede para o NOC de um provedor de internet: rotas de fibra, sites e dispositivos desenhados em um mapa, com status ao vivo do Zabbix em cada enlace."
role: "Desenvolvedor único"
period: "2026-02 – 2026-10"
client: "MCD Telecom"
status: "Em produção"
stack: ["Ruby on Rails", "Vue 3", "TypeScript", "PostgreSQL", "Zabbix API", "Action Cable", "IBM Carbon", "Leaflet", "Playwright", "Docker"]
featured: true
order: 2
cover: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
highlights:
  - "Editor de mapa para sites, dispositivos e cabos de fibra, com métricas ao vivo do Zabbix em cada enlace"
  - "Classificação de enlaces a partir de itens do Zabbix: nível de tráfego, porta down, alertas de CRC/erros"
  - "Diagramas de fusão de fibra por cabo com rascunho, validação, publicação e snapshots"
  - "Importação de KMZ/KML por um pipeline de provedores com pré-visualização antes de aplicar"
  - "Múltiplas conexões Zabbix via API JSON-RPC ou leitura direta no banco de dados dele"
screens:
  - file: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
    caption: "Editor de mapa: POPs e cabos de fibra de um backbone metropolitano fictício."
  - file: "../../../assets/work/noc-zabbix-map/03b-site-inspector.webp"
    caption: "Selecionar um POP abre um inspetor com seus dispositivos e o status ICMP ao vivo."
  - file: "../../../assets/work/noc-zabbix-map/02-network-maps.webp"
    caption: "Os mapas são espaços de trabalho visuais, com importação de KMZ."
  - file: "../../../assets/work/noc-zabbix-map/04-sites.webp"
    caption: "Inventário de sites, a fonte da verdade do mapa."
  - file: "../../../assets/work/noc-zabbix-map/06-devices.webp"
    caption: "Inventário de dispositivos vinculados a sites e hosts do Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/07-device-detail.webp"
    caption: "Detalhe do dispositivo com abas de interfaces e monitoramento Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/08-zabbix-connections.webp"
    caption: "Conexões Zabbix (API ou banco de dados)."
  - file: "../../../assets/work/noc-zabbix-map/05-site-detail.webp"
    caption: "Detalhe do site."
---
## Contexto
O centro de operações de rede de um provedor de internet regional acompanha seu backbone no Zabbix, mas o Zabbix não sabe por onde a fibra passa fisicamente nem qual cabo conecta qual site. Este projeto dá ao NOC um único mapa da rede: pontos de presença, dispositivos e rotas de fibra em um mapa geográfico, cada um vinculado aos hosts e itens do Zabbix que descrevem sua saúde.

## O problema
O panorama operacional estava dividido entre o sistema de monitoramento e o que quer que documentasse a planta física. Os operadores não tinham uma visão que respondesse "qual enlace está saturado ou caído, e onde ele está" em um só lugar. O mapa também precisava aceitar desenhos de rede externa já existentes (arquivos KMZ), autenticar no Active Directory da empresa e continuar funcionando em uma rede interna sem CDNs externas para fontes e assets.

## O que construí
- Uma API em Rails 8 (`/api/v1`) com autenticação JWT, login LDAP/Active Directory com fallback local e papéis admin/editor/viewer.
- Um modelo de rede com mapas, sites (POPs), nós, cabos com pontos de polilinha, dispositivos e interfaces de dispositivos.
- Conexões Zabbix por organização em modo API, banco de dados ou híbrido, com cache local de hosts e itens e leitura direta em bancos Zabbix PostgreSQL ou MySQL.
- Monitoramento de cabos: itens do Zabbix vinculados a um cabo por papel (banda de entrada/saída, status, erros, CRC) e convertidos em estado operacional, nível de tráfego e nível de alerta.
- Atualizações do mapa em tempo real via Action Cable: um channel por mapa, com builders de payload para métricas de nós, métricas de cabos e eventos recentes.
- Diagramas de fusão de fibra por cabo, editados como rascunho, validados, publicados e versionados com snapshots.
- Importação de KMZ/KML com um registro de provedores, parsing de arquivo compactado/KML, proteções de entrada e escolha entre mapa novo ou existente como destino.
- Um front em Vue 3 + TypeScript com editor de mapa em Leaflet, páginas de inventário, dashboards de dispositivos e um motor próprio de layout e roteamento de diagramas de fusão, migrado para web components do IBM Carbon, com testes end-to-end em Playwright para os fluxos principais.

Junto com o mapa, também construí um **serviço de relatórios** complementar (Rails, com Python/pandas/matplotlib/fpdf2 chamados via PyCall) e um pequeno front em Nuxt para ele: ele vincula clientes dos sistemas ERP do provedor a interfaces do Zabbix e gera relatórios em PDF de tráfego, equipamentos e DDoS a partir dos trends do Zabbix.

## Arquitetura
A API mantém os controllers enxutos e coloca a lógica em service objects agrupados por domínio, com uma camada `Zabbix::` para o cliente JSON-RPC e os fetchers de banco de dados. O front é organizado por domínio (mapas, inventário, monitoramento, Zabbix), com serviços injetados por um plugin em vez de criados ad hoc.

- `zabbix-map-front` (Vue 3, Pinia, Carbon, Leaflet) -> REST `/api/v1` + Action Cable `MapChannel`
- `zabbix-map-api` (Rails 8, Devise-JWT, Solid Queue/Cable) -> PostgreSQL
- Fetchers `Zabbix::*` -> API JSON-RPC do Zabbix ou banco de dados do Zabbix (somente leitura)
- `MapMetricsBroadcastJob` -> envia métricas de nós/cabos e eventos para os mapas inscritos
- Deploy: imagens Docker no GHCR, compostas com PostgreSQL

## Decisões-chave
**Duas formas de chegar ao Zabbix.** Cada conexão pode usar a API JSON-RPC, ler o banco de dados do Zabbix diretamente ou ambos, com um cache local de hosts/itens para que a renderização do mapa não sobrecarregue o Zabbix.

**Saúde do enlace calculada no servidor.** A API classifica cada cabo a partir dos itens vinculados (nível de tráfego, porta down, alerta físico) e envia um payload normalizado, então o front apenas renderiza o estado.

**Importação por um formato canônico.** Os provedores (KMZ primeiro) traduzem para um contrato interno versionado; o motor de importação nunca conhece o formato de origem, e toda execução permite pré-visualização antes de aplicar e gera um relatório.

**Single-tenant por instalação.** A API foi construída como multiorganização e está sendo colocada atrás de um resolvedor de tenancy (`TENANCY_MODE`) rumo a um cliente por deploy, mantendo o modo multi compatível durante a transição.

**Web components do Carbon, fontes auto-hospedadas.** O front migrou do PrimeVue para o IBM Carbon em fases, com o IBM Plex empacotado localmente porque a produção roda em uma rede interna.

---
title: "Mapa de red para NOC"
slug: "noc-zabbix-map"
locale: "es"
category: "Network & Telecom"
summary: "Mapa e inventario de red para el NOC de un proveedor de internet: rutas de fibra, sitios y equipos en un mapa, con estado de Zabbix en vivo en cada enlace."
role: "Desarrollador único"
period: "2026-02 – 2026-10"
client: "MCD Telecom"
status: "En producción"
stack: ["Ruby on Rails", "Vue 3", "TypeScript", "PostgreSQL", "Zabbix API", "Action Cable", "IBM Carbon", "Leaflet", "Playwright", "Docker"]
featured: true
order: 2
cover: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
highlights:
  - "Editor de mapas para sitios, equipos y cables de fibra, con métricas de Zabbix en vivo en cada enlace"
  - "Clasificación de enlaces a partir de ítems de Zabbix: nivel de tráfico, puerto caído, alertas de CRC/errores"
  - "Diagramas de empalme (fusión) de fibra por cable con borrador, validación, publicación y snapshots"
  - "Importación de KMZ/KML mediante un pipeline de proveedores con vista previa antes de aplicar"
  - "Múltiples conexiones a Zabbix vía API JSON-RPC o lectura directa de su base de datos"
screens:
  - file: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
    caption: "Editor de mapas: POPs y cables de fibra de un backbone metropolitano ficticio."
  - file: "../../../assets/work/noc-zabbix-map/03b-site-inspector.webp"
    caption: "Al seleccionar un POP se abre un inspector con sus equipos y el estado ICMP en vivo."
  - file: "../../../assets/work/noc-zabbix-map/02-network-maps.webp"
    caption: "Los mapas son espacios de trabajo visuales, con importación de KMZ."
  - file: "../../../assets/work/noc-zabbix-map/04-sites.webp"
    caption: "Inventario de sitios, la fuente de verdad del mapa."
  - file: "../../../assets/work/noc-zabbix-map/06-devices.webp"
    caption: "Inventario de equipos vinculado a sitios y hosts de Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/07-device-detail.webp"
    caption: "Detalle del equipo con pestañas de interfaces y monitoreo de Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/08-zabbix-connections.webp"
    caption: "Conexiones a Zabbix (API o base de datos)."
  - file: "../../../assets/work/noc-zabbix-map/05-site-detail.webp"
    caption: "Detalle del sitio."
---
## Contexto
El centro de operaciones de red de un proveedor de internet regional vigila su backbone en Zabbix, pero Zabbix no sabe por dónde pasa físicamente la fibra ni qué cable conecta qué sitio. Este proyecto le da al NOC un único mapa de la red: puntos de presencia, equipos y rutas de fibra sobre un mapa geográfico, cada uno vinculado a los hosts e ítems de Zabbix que describen su salud.

## El problema
El panorama operativo estaba dividido entre el sistema de monitoreo y lo que sea que documentaba la planta física. Los operadores no tenían ninguna vista que respondiera en un solo lugar "qué enlace está saturado o caído, y dónde está". El mapa además tenía que aceptar dibujos existentes de planta externa (archivos KMZ), autenticar contra el Active Directory de la empresa y seguir funcionando en una red interna sin CDNs externos para fuentes y assets.

## Qué construí
- Una API en Rails 8 (`/api/v1`) con autenticación JWT, login LDAP/Active Directory con respaldo local y roles admin/editor/viewer.
- Un modelo de red de mapas, sitios (POPs), nodos, cables con puntos de polilínea, equipos e interfaces de equipos.
- Conexiones a Zabbix por organización en modo API, base de datos o híbrido, con una caché local de hosts e ítems y lecturas directas sobre bases de datos de Zabbix en PostgreSQL o MySQL.
- Monitoreo de cables: ítems de Zabbix vinculados a un cable por rol (ancho de banda de entrada/salida, estado, errores, CRC) y convertidos en un estado operativo, un nivel de tráfico y un nivel de alerta.
- Actualizaciones del mapa en tiempo real con Action Cable: un canal por mapa, con constructores de payload para métricas de nodos, métricas de cables y eventos recientes.
- Diagramas de empalme de fibra por cable, editados como borrador, validados, publicados y versionados con snapshots.
- Importación de KMZ/KML con un registro de proveedores, parseo de archivos comprimidos/KML, protecciones sobre la entrada y la opción de un mapa nuevo o existente como destino.
- Un front en Vue 3 + TypeScript con un editor de mapas en Leaflet, páginas de inventario, dashboards de equipos y un motor propio de layout y ruteo para diagramas de fusión, migrado a web components de IBM Carbon, con pruebas end-to-end en Playwright para los flujos principales.

Junto al mapa, también construí un **servicio de reportes** complementario (Rails, con Python/pandas/matplotlib/fpdf2 invocados mediante PyCall) y un pequeño front en Nuxt para él: vincula clientes de los sistemas ERP del proveedor de internet con interfaces de Zabbix y genera reportes en PDF de tráfico, equipos y DDoS a partir de los trends de Zabbix.

## Arquitectura
La API mantiene los controllers delgados y pone la lógica en service objects agrupados por dominio, con una capa `Zabbix::` para el cliente JSON-RPC y los fetchers de base de datos. El front está organizado por dominio (mapas, inventario, monitoreo, Zabbix) con servicios inyectados a través de un plugin en lugar de crearse ad hoc.

- `zabbix-map-front` (Vue 3, Pinia, Carbon, Leaflet) -> REST `/api/v1` + Action Cable `MapChannel`
- `zabbix-map-api` (Rails 8, Devise-JWT, Solid Queue/Cable) -> PostgreSQL
- Fetchers `Zabbix::*` -> API JSON-RPC de Zabbix o base de datos de Zabbix (solo lectura)
- `MapMetricsBroadcastJob` -> envía métricas de nodos/cables y eventos a los mapas suscritos
- Deploy: imágenes Docker en GHCR, orquestadas con PostgreSQL

## Decisiones clave
**Dos formas de llegar a Zabbix.** Cada conexión puede usar la API JSON-RPC, leer directamente la base de datos de Zabbix o ambas cosas, con una caché local de hosts/ítems para que el renderizado del mapa no sobrecargue Zabbix.

**Salud de los enlaces calculada en el servidor.** La API clasifica cada cable a partir de sus ítems vinculados (nivel de tráfico, puerto caído, alerta física) y envía un payload normalizado, así que el front solo renderiza el estado.

**Importación a través de un formato canónico.** Los proveedores (primero KMZ) traducen a un contrato interno versionado; el motor de importación nunca conoce el formato de origen, y cada ejecución permite una vista previa antes de aplicar y produce un reporte.

**Single tenant por instalación.** La API se construyó multiorganización y se está llevando detrás de un resolvedor de tenancy (`TENANCY_MODE`) hacia un cliente por deploy, manteniendo compatible el modo multi durante la transición.

**Web components de Carbon, fuentes autoalojadas.** El front pasó de PrimeVue a IBM Carbon por fases, con IBM Plex empaquetado localmente porque producción corre en una red interna.

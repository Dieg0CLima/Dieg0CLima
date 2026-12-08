---
title: "OLT System"
slug: "olt-system"
locale: "es"
category: "Network & Telecom"
summary: "Plataforma de gestión GPON para proveedores de internet: aprovisiona y monitorea ONTs en las OLTs, reemplazando un servicio Rails anterior flujo por flujo."
role: "Desarrollador único"
period: "2026-08 – 2026-11"
status: "En desarrollo"
stack: ["Elixir/OTP", "Phoenix", "PostgreSQL", "Oban", "SNMP", "Vue 3", "TypeScript", "IBM Carbon", "Docker"]
featured: true
order: 1
cover: "../../../assets/work/olt-system/06-ont-detail.webp"
highlights:
  - "Aprovisionamiento de ONTs en OLTs mediante plantillas CLI almacenadas como YAML validado, con dry-run"
  - "Telemetría SNMP nativa, descubrimiento de ONTs y reconciliación de drift contra el equipo real"
  - "Migración strangler fig desde el servicio v1, enrutada por flujo de negocio (v1/shadow/v2)"
  - "Modelo de red neutra: socios, RBAC con alcance y acciones granulares, registro de auditoría"
  - "Instalador de producción autocontenido con doctor, upgrade, backup y restore"
screens:
  - file: "../../../assets/work/olt-system/06-ont-detail.webp"
    caption: "Detalle de la ONT: potencia óptica, distancia óptica y tráfico, con historial por métrica. Sin lectura en vivo de la OLT, los campos de estado lo dicen en lugar de inventar un valor."
  - file: "../../../assets/work/olt-system/05-topology-map.webp"
    caption: "Mapa de topología: POPs, CEOs y CTOs de una localidad, con leyenda de alertas."
  - file: "../../../assets/work/olt-system/02-olts.webp"
    caption: "Inventario de OLTs (OLTs ficticias en IPs de documentación)."
  - file: "../../../assets/work/olt-system/03-olt-detail.webp"
    caption: "Detalle de la OLT: totales de ONTs, tarjetas de telemetría e historial. Los valores vacíos se quedan vacíos en lugar de inventarse."
  - file: "../../../assets/work/olt-system/04-onts.webp"
    caption: "ONTs aprovisionadas con el estado de su máquina de estados."
  - file: "../../../assets/work/olt-system/07-ctos.webp"
    caption: "CTOs de una localidad con ocupación de splitters y puertos."
  - file: "../../../assets/work/olt-system/08-ceos.webp"
    caption: "Cajas de empalme (CEOs) vinculadas a slot/PON de la OLT."
  - file: "../../../assets/work/olt-system/13-alerts.webp"
    caption: "Alertas de red con flujos de reconocimiento y silenciamiento."
  - file: "../../../assets/work/olt-system/14-access-profiles.webp"
    caption: "Perfiles de acceso granulares (RBAC)."
  - file: "../../../assets/work/olt-system/15-audit.webp"
    caption: "Rastro de auditoría de cada cambio."
  - file: "../../../assets/work/olt-system/16-branding.webp"
    caption: "Marca white-label por instalación."
  - file: "../../../assets/work/olt-system/00-login.webp"
    caption: "Inicio de sesión."
---
## Contexto
Los proveedores de internet que operan redes GPON gestionan terminales de línea óptica (OLTs) y las ONTs de los clientes conectadas a ellas: autorizar ONTs, leer niveles ópticos, rastrear a dónde va cada fibra. OLT System es una plataforma para ese trabajo, con una consola web para operadores del NOC y equipos de campo. Es single-tenant (una instalación por proveedor) y white-label (cada instalación lleva la identidad visual del proveedor).

## El problema
Un servicio Rails anterior ya aprovisionaba y monitoreaba ONTs en producción, pero su propia revisión de diseño enumera las deudas: dos modelos de dominio paralelos, tres formas distintas de determinar el fabricante de una OLT, autorización aplicada solo a unos pocos endpoints, transacciones de base de datos envolviendo comandos Telnet y SNMP hecho invocando herramientas CLI desde el shell. Reemplazarlo en un único corte era riesgoso: el código controla equipos físicos, así que una regresión desconecta clientes en campo.

## Qué construí
- Una API umbrella en Elixir (10 apps OTP) con un núcleo de dominio puro, una máquina de estados de ONT y casos de uso detrás de puertos.
- Un driver CLI genérico que ejecuta conjuntos de comandos y plantillas específicos por fabricante/modelo (YAML, con la base de datos como fuente de verdad) sobre SSH/Telnet, con un lock por OLT y parseo declarativo de la salida.
- Un adaptador SNMP sobre el `:snmp` nativo de OTP para telemetría, descubrimiento de ONTs y búsqueda de posición, guiado por un catálogo de OIDs por fabricante.
- Jobs en segundo plano con Oban: recolección periódica de telemetría, reconciliación de drift entre la base de datos y la OLT real, importación de VLANs; todas las automatizaciones arrancan desactivadas y se activan, reprograman o disparan desde la UI.
- Una app de migración que lee la base de datos v1 por polling y enruta cada flujo de negocio como `:v1`, `:shadow` (v2 se ejecuta junto a v1) o `:v2`.
- Autenticación propia (Bcrypt, tokens opacos almacenados solo como hashes SHA-256), login LDAP, roles con alcances geográficos/por socio, perfiles de acceso granulares y denegaciones auditadas.
- Una consola en Vue 3 + IBM Carbon: pantallas de OLTs y ONTs, flujo de autorización de ONTs, topología de planta externa en un mapa Leaflet (cajas de empalme, splitters, cajas terminales), alertas con silenciamientos e historial, paneles de automatizaciones y colas, administración de socios y usuarios, marca white-label.
- Entorno de desarrollo en Docker, imágenes de producción con `mix release` y un instalador de un solo archivo con doctor, upgrade/rollback, backup y restore.

## Arquitectura
El backend sigue una disposición hexagonal impuesta por el umbrella: `core` contiene entidades, casos de uso y puertos y no depende de nada más; los adaptadores (`persistence`, `auth`, `queue`, `snmp_adapter`, `device_drivers`, `web`) implementan esos puertos y se conectan por configuración. Phoenix funciona solo como API: REST/JSON más Channels para alertas en vivo, diagnóstico de PON y telemetría.

- `web` (Phoenix/Bandit) -> casos de uso de `core` -> puertos
- `device_drivers` (CLI por SSH/Telnet) y `snmp_adapter` (SNMP v2c) se comunican con las OLTs
- `persistence`, `auth`, `queue` usan cada uno su propio repo Ecto sobre un PostgreSQL dedicado
- `migration` lee el PostgreSQL de v1 en modo solo lectura y sincroniza las OLTs por su id de v1
- `olt_web` (Vue 3, Pinia, Carbon, Leaflet) consume la API y los channels

## Decisiones clave
**Strangler fig (reemplazar el sistema anterior poco a poco, flujo por flujo) en lugar de un corte con reescritura.** Cada flujo de negocio migra por separado: los flujos de lectura (telemetría, topología) antes que las escrituras en equipos, un período shadow ejecutándose junto a v1 y promoción solo por una decisión manual registrada en la configuración (ADR 0012).

**Umbrella hexagonal sobre Elixir/OTP.** Puertos en un núcleo puro y una app OTP por adaptador convierten la regla de dependencias en una frontera en tiempo de compilación, y la supervisión de OTP da timeouts por operación y aislamiento de fallas al comunicarse con las OLTs (ADRs 0001-0003, 0013).

**Conjuntos de comandos como configuración, con dry-run (simulación antes de aplicar) obligatorio.** Los comandos de cada fabricante viven como YAML versionado en la base de datos, editable por instalación; un dry-run de tres niveles (estructura, sustitución de variables, OLT de laboratorio cuando la hay) debe pasar antes de que un cambio se aplique, y nunca se ejecuta contra OLTs de producción (ADRs 0014, 0016, 0017).

**Fallas parciales clasificadas, no adivinadas.** Los drivers devuelven exactamente qué pasos se completaron; el núcleo compensa automáticamente solo cuando cada paso ejecutado tuvo una respuesta determinista; de lo contrario, marca la operación para que la revise una persona (ADRs 0013, 0018).

**Un driver genérico; las plantillas cargan la diferencia entre fabricantes.** En lugar de un driver por fabricante, las plantillas se indexan por fabricante, modelo de OLT y acción, con una verificación de compatibilidad entre plantilla y OLT (ADR 0028).

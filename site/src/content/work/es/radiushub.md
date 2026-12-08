---
title: "RadiusHub: RADIUS, TACACS+ y observabilidad de logs para operaciones de red"
slug: "radiushub"
locale: "es"
category: "Network & Telecom"
summary: "Control de acceso RADIUS y TACACS+ multi-tenant con búsqueda centralizada de logs, hecho para equipos de operaciones de red (NOC) y seguridad de proveedores de internet."
role: "Desarrollador full stack"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "En desarrollo"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
featured: false
order: 4
highlights:
  - "Usuarios, grupos y NAS gestionados en la app, autenticados en vivo por FreeRADIUS vía SQL"
  - "AAA de administración de dispositivos con TACACS+ y conjuntos de comandos, sobre la misma base de datos"
  - "Syslog y accounting AAA ingeridos por Vector en OpenSearch, con investigación por IP"
  - "Aislamiento de tenants por realm, verificado y corregido mediante auditorías de código repetidas"
screens: []
---
## Qué es
Los proveedores de red necesitan controlar dos tipos de acceso. Uno es el de suscriptores y personal que llegan a la red a través de routers, switches y access points (RADIUS). El otro es el de administradores que inician sesión en esos dispositivos (TACACS+). RadiusHub es una plataforma multi-tenant (atiende a varios clientes aislados entre sí) para ambos, dirigida a equipos de NOC y de seguridad, y combina AAA con búsqueda sobre los logs que emiten esos dispositivos.

## Cómo se construyó
Una API en Rails con PostgreSQL sirve a una consola en Vue 3. FreeRADIUS lee los clientes NAS y los atributos de usuarios/grupos de la misma base de datos a través de `rlm_sql`, así que un cambio en la consola surte efecto sin regenerar configuración. tac_plus-ng hace lo mismo para la administración de dispositivos mediante un adaptador MAVIS externo. El syslog de los NAS y el accounting de TACACS+ pasan por Vector hacia OpenSearch. Rails consulta OpenSearch para búsqueda y correlación, y Sidekiq ejecuta jobs programados para fuentes de logs y alertas.

- **Especificación del producto:** requisitos y los primeros doce ADRs (API en Rails, Vue/PrimeVue, FreeRADIUS, PostgreSQL, OpenSearch, Vector, logs crudos vs eventos normalizados).
- **Pipeline de logs:** OpenSearch y Vector en Compose, index template y bootstrap de ISM, búsqueda de logs, correlación de sesiones con logs y un job de fuentes inactivas.
- **UI de investigación:** pantallas de búsqueda de logs e investigación por IP, una vista post-auth (radpostauth) y una pantalla de auditoría de administración.
- **Integración TACACS+:** una imagen de tac_plus-ng, un adaptador MAVIS externo que lee PostgreSQL directamente, API y pantallas para grupos, usuarios y conjuntos de comandos de administración de dispositivos, y accounting mediante un pipeline de Vector dedicado.
- **Hardening:** correcciones de fugas entre tenants, contenedores sin root, Postgres/Redis enlazados a interfaces locales, HSTS/CSP, GitHub Actions fijadas por SHA y correcciones de CVEs en dependencias.
- **Experiencia del operador:** design system de la empresa, una barra lateral colapsable, una traducción completa a PT-BR, un checklist de primeros pasos y una abstracción compartida de tabla/diálogo CRUD con pruebas de componentes.
- **Catálogo de fabricantes RADIUS:** pasó de YAML a tablas de base de datos, con su propia pantalla de administración.

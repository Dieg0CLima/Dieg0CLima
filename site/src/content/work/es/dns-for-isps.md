---
title: "FB DNS: Knot DNS gestionado para proveedores de internet"
slug: "dns-for-isps"
locale: "es"
category: "Network & Telecom"
summary: "Un appliance DNS licenciado y gestionado centralmente para proveedores de internet: nodos Knot Resolver o Knot DNS, una UI de administración local y una central multi-tenant."
role: "Desarrollador full stack (capa de gestión central y local)"
period: "2025-11 – 2026-10"
client: "FB Consultoria"
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Knot Resolver", "Knot DNS", "PostgreSQL", "Sidekiq", "Docker"]
featured: false
order: 3
highlights:
  - "Central multi-tenant que licencia instalaciones mediante un handshake firmado"
  - "API de appliance por nodo que ejecuta Knot Resolver o Knot DNS (autoritativo)"
  - "Zonas autoritativas con AXFR/IXFR, NOTIFY, TSIG, ACLs y rotación de claves DNSSEC"
  - "Frontend que habilita pantallas según capacidades en tiempo de ejecución, no según versiones de la API"
  - "Instalador de un solo archivo con dry-run, doctor, upgrade, backup, restore y rollback"
screens: []
---
## Qué es
Una consultora de redes vende DNS a proveedores de internet regionales como un producto empaquetado. Cada proveedor ejecuta uno o más nodos DNS en su propia red, ya sea como resolvedor recursivo para sus suscriptores o como servidor autoritativo para sus zonas. La consultora gestiona las licencias, la política de los resolvedores y las listas de bloqueo RPZ de todos esos proveedores desde un único sistema central.

## Cómo se construyó
Dos capas. La capa central es una API en Rails con PostgreSQL y Sidekiq (sincronización programada de RPZ y jobs de cumplimiento), con su propia UI de administración en Vue. Cada nodo de proveedor ejecuta un stack Docker en modo de red host: el motor Knot, el agente local en Go, la API local en FastAPI y el frontend local en Vue. La API local se comunica con la central por HTTPS con un token de instalación. Solo llega al motor Knot a través del agente.

- **API central (Rails 8):** tenants, usuarios, licencias, instalaciones, tokens de bootstrap, configuraciones de resolvedor, resolvedores upstream y perfiles/zonas RPZ.
- **Licenciamiento:** handshake que evalúa el estado de la licencia (activa, período de gracia, suspendida, revocada, vencida), los límites de instalaciones y una coincidencia de huella de la máquina basada en puntaje, y registra cada decisión como un evento de licencia.
- **Frontend central (Vue 3, PrimeVue):** detalles de tenants, usuarios, configuraciones de resolvedor, el catálogo RPZ y una pantalla de administración de zonas RPZ.
- **API local (FastAPI, SQLite):** un appliance por nodo para bootstrap, autenticación local, aplicación/validación de la configuración del resolvedor, RPZ, métricas, eventos y gestión de zonas autoritativas (zonas primarias/secundarias, perfiles de transferencia, NOTIFY, políticas de ACL, claves DNSSEC, exportación de DS).
- **Frontend local (Vue 3):** formulario tipado de configuración DNS, editor Monaco, diffs de configuración, dashboards y observabilidad de zonas.
- **Agente local (Go):** un servicio HTTP mínimo que permite a la API local reiniciar contenedores y ejecutar comandos `kresctl`/`knotc` de una lista permitida.
- **Instalador (bash):** `fb-dns-install.sh` con `install`, `doctor`, `upgrade`, `backup`, `restore` y `uninstall`, y los archivos de Compose embebidos en el script.

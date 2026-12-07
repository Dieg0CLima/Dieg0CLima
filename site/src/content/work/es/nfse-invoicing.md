---
title: "Plataforma de facturación NFS-e"
slug: "nfse-invoicing"
locale: "es"
category: "Business platforms"
summary: "Una plataforma multi-tenant que automatiza la emisión de facturas de servicios brasileñas (NFS-e) desde ERP y bases de datos hacia los sistemas fiscales municipales y nacional."
role: "Desarrollador único"
period: "2026-06 – 2026-11"
client: "MCD Telecom"
status: "En desarrollo"
stack: ["Ruby on Rails", "PostgreSQL", "Solid Queue", "Savon (SOAP)", "Nokogiri / XSD validation", "Vue 3", "TypeScript", "Pinia", "Docker", "Caddy"]
featured: false
order: 8
highlights:
  - "Núcleo Rails hexagonal: dominio, casos de uso y adaptadores, con las decisiones registradas en 16 ADRs"
  - "Enruta por tipo de nota y luego por proveedor: SOAP municipal (Ginfes) y API nacional de NFS-e"
  - "Automatizaciones versionadas: fuente, mapeo, documento canónico, vista previa, envío"
  - "API de entrada para el ERP con API keys con alcance, rotables y con límites de tasa"
  - "Instalador de un solo archivo: TLS vía Caddy, backups de Postgres, upgrade y rollback"
screens: []
---
## Contexto
En Brasil, una empresa que vende servicios, como un proveedor de internet que factura planes mensuales, tiene que emitir una factura electrónica de servicios (NFS-e) por cada cobro. La factura va a un sistema fiscal municipal o al sistema nacional de NFS-e, y cada uno tiene su propio protocolo, esquema XML y reglas. Esta plataforma se ubica entre los datos de facturación de la empresa y esos sistemas, y permite a los operadores configurar y ejecutar la emisión de facturas para uno o más tenants.

## El problema
El punto de partida era un servicio Rails en el que los controllers llamaban directamente a clases de integración concretas, con un proveedor municipal cableado en el flujo (ADR 0001). Agregar tenants, el sistema nacional y nuevos tipos de documento habría sumado más acoplamiento. Los datos de las facturas además viven en lugares distintos: un ERP, una base de datos SQL o planillas. Un campo obligatorio faltante solo aparecía cuando el proveedor rechazaba el documento, lo que era demasiado tarde para que el operador corrigiera el mapeo (ADR 0013).

## Qué construí
- **invoice_service**: una API en Rails para enviar, consultar y cancelar lotes de NFS-e, además de gestión de tenants con una configuración separada por tenant (proveedor, referencia del certificado, credenciales, reglas fiscales).
- Adaptadores de proveedor para un web service SOAP municipal (Ginfes, vía Savon) y para el sistema nacional de NFS-e, con traductores de payload canónico y validación de XML contra esquemas XSD versionados.
- Un motor de automatizaciones: definiciones de automatización versionadas, perfiles de fuentes de datos (consulta PostgreSQL, XLSX, CSV, lista manual, ERP), mapeo de campos hacia un documento fiscal canónico, una vista previa en dry-run y ciclos de ejecución corridos como jobs en segundo plano.
- Un verificador de cobertura del mapeo que lista los campos obligatorios que el mapeo no completa antes de que se despache un ciclo.
- Una API de integración de entrada para que el ERP del proveedor de internet (HubSoft) pueda solicitar facturas directamente, autenticada con API keys de máquina vinculadas a un tenant, una automatización y un entorno.
- **invoice_front**: una SPA en Vue 3 + TypeScript para lotes, facturas, tenants, fuentes de datos, definiciones y ciclos de automatización, perfiles de proveedores e integraciones de entrada.
- **invoice_platform** e **invoice_installer**: stacks de Docker Compose para desarrollo y producción, y un instalador Bash autocontenido con `install`, `doctor`, `upgrade`, `backup`, `restore` y `uninstall`.

## Arquitectura
El backend sigue una disposición hexagonal: `app/domain` (entidades, políticas, puertos), `app/use_cases` (autenticación, lotes, facturas, tenants, automatizaciones, integraciones de entrada) y `app/adapters` (fuentes de entrada y middleware de la API, proveedores de salida, documentos, persistencia, autenticación). Los controllers de Rails se quedan donde Rails los espera y actúan como adaptadores de entrada delgados. Un ciclo de automatización se ejecuta como una cadena de jobs de Solid Queue: materializar los registros de la fuente, validarlos, procesar cada registro, despacharlo al proveedor, consultar su estado y finalizar.

- En producción, Caddy sirve el front-end compilado y hace proxy de `/api/*` hacia el backend Rails en el mismo dominio, así que no se necesita CORS.
- Postgres aloja las bases de datos principal, de caché y de colas. Las imágenes se publican en GHCR.
- El instalador embebe el archivo compose de producción y admite TLS con Let's Encrypt o un modo "edge" en el que un proxy externo termina el TLS.

## Decisiones clave
**Rebanadas hexagonales incrementales.** El primer puerto, caso de uso y adaptador envolvieron el despachador de lotes legado en lugar de hacer una reescritura big-bang (ADR 0001). Luego, registros explícitos reemplazaron al despachador para envío, consulta y cancelación (ADR 0007, 0008).

**Enrutar por tipo de documento y luego por proveedor.** `note_type` se almacena en los lotes y en los registros RPS, y una capa de documentos resuelve el tipo antes que el proveedor, así que los nuevos tipos de documento no requieren reescribir código de proveedores (ADR 0009, 0010).

**Mantener los controllers en Rails.** Mover los controllers a una carpeta de adaptadores habría agregado costo estructural con poco beneficio, así que la frontera hexagonal cubre solo dominio, casos de uso y adaptadores (ADR 0011).

**Perfiles genéricos de fuentes de datos.** Las fuentes son `source_type` más configuración JSON más credenciales cifradas, con un endpoint de vista previa que prueba la conexión. Las credenciales se aceptan al escribir pero nunca se devuelven (ADR 0012).

**Credenciales de máquina con alcance para las llamadas entrantes.** Las API keys del ERP tienen prefijo y se almacenan hasheadas, están vinculadas a un tenant y un entorno fijos, se rotan con un período de gracia de 7 días, solo los administradores de la plataforma pueden crearlas o modificarlas y se limitan ante fallas de autenticación (ADR 0015).

---
title: "ISP Hub"
slug: "isp-hub"
locale: "es"
category: "Network & Telecom"
summary: "Un hub de integración multi-tenant que orquesta los flujos de alta de clientes e instalación en campo de proveedores de internet como flujos auditados e idempotentes."
role: "Desarrollador único"
period: "2026-03 – 2026-04"
status: "Prototipo"
stack: ["Ruby on Rails 8", "PostgreSQL (JSONB)", "Solid Queue", "Vue 3", "TypeScript", "Vue Flow", "TanStack Table", "Tailwind CSS 4", "VitePress", "Docker"]
featured: false
order: 6
highlights:
  - "Motor de flujos con registros por paso, eventos clasificados y rastro de auditoría"
  - "Creación idempotente de flujos con clave de idempotencia + alcance de tenant"
  - "Ramas condicionales: los rechazos ejecutan pasos de tratamiento en lugar de fallar"
  - "Selección de proveedor por capacidad y tenant en tiempo de ejecución, sin redeploy"
  - "Simulaciones sandbox y un motor de chat para demostrar el alta de clientes de punta a punta"
screens: []
---
## Contexto
Los proveedores de servicios de internet ejecutan la misma secuencia para cada cliente nuevo: calificar el lead, verificar la cobertura en la dirección, hacer una consulta de crédito, generar y firmar un contrato, agendar la instalación y registrar al cliente en el ERP. Después vienen la visita en campo y las encuestas de seguimiento. ISP Hub es una plataforma que pone estos pasos detrás de una única API versionada para que chatbots, herramientas de back office y socios puedan dispararlos y seguirlos.

## El problema
Cada paso depende de un sistema externo distinto (buró de crédito, firma electrónica, ERP, datos de cobertura), y cada proveedor puede usar fabricantes distintos. Sin un modelo de ejecución común, los reintentos causan efectos secundarios duplicados, las fallas son difíciles de rastrear entre sistemas y cambiar de fabricante implica un cambio de código y un deploy. La documentación de arquitectura también señala el riesgo de que las reglas de negocio se dispersen por controllers y modelos a medida que se agregan más capacidades.

## Qué construí
- **hub_api**: una app Rails 8 solo API con recursos `/api/v1` para flujos, clientes, contratos, citas, configuraciones de proveedores, webhooks y analítica.
- Un motor de flujos (`StartFlow`, `EnqueueFlow`, `FlowOrchestrator`, `ProviderResolver`) que ejecuta pipelines con nombre como `full_onboarding`, `credit_check` o `installation_checkin`, ya sea en línea o en segundo plano con Solid Queue.
- Reintento y replay de flujos fallidos: un reintento reconstruye el contexto a partir de los pasos completados y retoma desde el primer paso que no terminó, vinculado al flujo padre.
- Flujos de instalación: check-in/check-out del técnico, confirmación del cliente, un botón de pánico para el cliente durante la visita, un puntaje del instalador basado en el tiempo de SLA, fotos, test de velocidad y calificación del cliente, y una secuencia de encuestas de satisfacción programadas con jobs diferidos.
- Notificaciones salientes firmadas: callbacks por flujo y endpoints de webhook registrados, ambos firmados con HMAC-SHA256 sobre el timestamp y el cuerpo.
- Plantillas de flujo almacenadas en la base de datos, para que un tenant pueda definir su propia secuencia de pasos a partir de un registro de pasos conocidos.
- **hub_ui**: una consola en Vue 3 + TypeScript (dashboards, flujos, clientes, embudo, instaladores, encuestas, configuración) con grafos de pipeline dibujados en Vue Flow.
- **integration-hub-docs**: un sitio VitePress en portugués con documentación de arquitectura, nueve ADRs y una referencia de la API renderizada a partir de un archivo OpenAPI con vitepress-openapi.

## Arquitectura
La API es un monolito modular. Una solicitud a `POST /api/v1/flows` se autentica (bearer token opcional por consumidor de la API), se valida contra un contrato canónico y se entrega a `StartFlow`. `StartFlow` verifica la idempotencia (si la misma solicitud ya creó un flujo), crea el `Flow`, elige un pipeline para el `flow_type` y lo ejecuta. Cada paso escribe un `FlowStep` con su entrada y salida en JSONB y emite un `FlowEvent` clasificado como evento de dominio, de integración o de auditoría, etiquetado con los IDs de solicitud, flujo, lead y tenant. Los pasos llaman a capacidades (crédito, dirección, contrato, agenda, red, ERP, calificación de clientes) a través de puertos, y una factory de proveedores elige el adaptador según la configuración en la base de datos. La mayoría de los adaptadores todavía son simuladores. La calificación de clientes ya puede leer desde archivos CSV o XLSX.

- `hub_ui` llama a `hub_api` por REST.
- El CI de `hub_api` envía un evento `repository_dispatch` al repo de documentación, donde un workflow redacta actualizaciones de la documentación y abre un pull request.

## Decisiones clave
**Monolito modular en lugar de microservicios.** Las capacidades están separadas en carpetas `application/domain/ports/adapters` dentro de una sola app Rails. El plan de reorganización descartó los microservicios por ser demasiado costosos en esta etapa.

**Idempotencia sobre una clave compuesta.** Los flujos son únicos por `idempotency_key` (de `X-Idempotency-Key` o del ID de la solicitud) más un alcance de tenant. Una solicitud duplicada devuelve el flujo existente, y una restricción en la base de datos cubre la condición de carrera (ADR-0003).

**Las detenciones de negocio son resultados, no fallas.** Un paso puede devolver `halt: :reason`. Entonces el orquestador ejecuta la rama para ese motivo, por ejemplo agregar la dirección a una lista de espera de cobertura, y el flujo igual se completa (ADR-0008, ADR-0009).

**Elección de proveedor en la base de datos.** `ProviderConfig` reemplazó a las variables de entorno, así que un proveedor se puede cambiar por capacidad y por tenant sin un deploy (ADR-0009).

**La simulación reutiliza el pipeline real.** El sandbox inyecta adaptadores simuladores en el mismo camino de `StartFlow`, así que las ejecuciones simuladas producen los mismos pasos, eventos y rastro de auditoría que las reales (ADR-0008).

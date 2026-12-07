---
title: "CRM de ventas B2G"
slug: "crm-b2g"
locale: "es"
category: "Business platforms"
summary: "Un CRM de ventas para una empresa que vende software a organismos públicos, que cubre el negocio desde el lead y el precio hasta la licitación, el contrato y la posventa."
role: "Desarrollador backend y responsable de planificación"
period: "2026-08 – 2026-11"
status: "En desarrollo"
stack: ["Ruby on Rails 8 (API-only)", "PostgreSQL", "Devise + JWT", "Pundit", "AASM", "GoodJob", "rswag / OpenAPI", "Active Storage (S3)", "Kamal"]
featured: false
order: 7
highlights:
  - "Embudo de ventas como máquina de estados, con una validación de reglas de negocio en cada transición de etapa"
  - "Niveles de aprobación almacenados como datos: un flujo de aprobación polimórfico para cuatro tipos de registro"
  - "Motor de precios: markup, cálculo inverso, precio mínimo, proyección de reajuste"
  - "Firma electrónica propia con hashes SHA-256 de documentos y una página pública de verificación"
  - "Clientes para APIs de compras públicas de Brasil, con reintentos, logs y feature flags"
screens: []
---
## Contexto
Este es un CRM de ventas B2G para una empresa que vende software a organismos públicos en Brasil. Sus usuarios son los propios equipos de la empresa (ventas, preventa, legal, finanzas, técnico y administración). Hacen seguimiento de organismos públicos y sus contactos, califican licitaciones, ponen precio a las ofertas, participan en sesiones de compras públicas y gestionan los contratos que resultan de ellas.

## El problema
Venderle al gobierno sigue la ley de contrataciones públicas, no un pipeline de ventas genérico. Un negocio tiene que pasar por calificación, decisión de participar o no, definición de precio, propuesta, sesión de disputa, clasificación, seguimiento de la adjudicación y contrato. Cada paso tiene sus propios documentos, plazos y aprobaciones, y el trabajo de precios se hacía en planillas. Desglosé la matriz de requisitos original en unos 160 requisitos atómicos y verificables antes de elegir un stack.

## Qué construí
- El repositorio de planificación: desglose de requisitos, modelo de datos, matriz de roles y aprobaciones, roadmap por fases, criterios de aceptación y runbooks de lanzamiento/rollback.
- Una API en Rails 8 que cubre organismos públicos y contactos, leads, puntaje de calificación, oportunidades, escenarios de precios, propuestas y sesiones de disputa con ofertas.
- Las etapas posteriores en la misma API: clasificación, seguimiento de la adjudicación (actas de registro de precios, órdenes de compra), contratos y adendas, y dashboards con exportación a CSV/XLSX/PDF.
- Un motor de precios con composición de costos, impuestos, markup, cálculo inverso, precio mínimo, detección de precios por debajo del costo y proyección de reajuste del contrato.
- Endurecimiento de la autenticación: JWT solo en el header `Authorization`, bloqueo de cuenta, limitación de intentos de login y MFA con TOTP para los usuarios que pueden aprobar.
- Jobs en segundo plano con GoodJob para alertas de plazos y para sincronizar con PNCP, Compras.gov.br, Portal da Transparência y TCU. Todas las sincronizaciones están desactivadas por defecto detrás de flags de entorno.

## Arquitectura
El sistema tiene un repo de planificación que es la fuente de verdad de las decisiones y un backend Rails solo API. Una single-page app separada consume la API a través de un contrato OpenAPI generado a partir de request specs de RSpec (rswag).
- **API:** PostgreSQL, Devise + devise-jwt, políticas de Pundit por recurso, AASM en `Oportunidade`, serializers Alba, Active Storage en S3 y GoodJob para jobs y cron sobre Postgres, así que no hay Redis.
- **Deploy:** una configuración de Kamal con roles web y de jobs separados detrás de un proxy TLS.

## Decisiones clave
**Dos tipos de acceso, mantenidos por separado.** Cada usuario tiene un rol funcional (en qué módulos trabaja) y un nivel de aprobación (qué rangos de valor y margen puede aprobar). Se evitan reglas fijas en el código como "solo los directores aprueban X". Los rangos de aprobación viven en una tabla `regras_alcada`, así que cambiar un rango no requiere deploy.

**Permisos calculados en el backend, en dos capas.** Los permisos generales llegan una vez con `/me`. Los permisos por registro llegan en el JSON de cada registro como `permitted_actions`, calculados por Pundit. Los clientes solo los leen para decidir qué mostrar; Pundit los aplica en cada solicitud.

**Validaciones en las transiciones del embudo.** Cada cambio de etapa en el embudo AASM verifica primero una condición de negocio. Por ejemplo, una propuesta necesita un escenario de precios aprobado, y una disputa necesita una propuesta aprobada. Los usuarios fuera de la cartera de un negocio reciben un 404 en lugar de un 403.

**Riesgo externo aislado en la última fase.** El roadmap hace que el sistema sea completamente usable con carga manual de datos antes de que se active cualquier API del gobierno, porque esas fuentes se revisaron a mano y resultaron inestables o incompletas.

**Construir una firma electrónica simple propia.** Un `Signature` polimórfico almacena un hash SHA-256 calculado en el servidor, el firmante, la hora del servidor y la versión del texto de consentimiento, con una página pública de verificación. Su límite legal (firma simple, no calificada) se muestra en la UI.

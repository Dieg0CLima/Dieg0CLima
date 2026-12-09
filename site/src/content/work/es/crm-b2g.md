---
title: "CRM de ventas B2G"
slug: "crm-b2g"
locale: "es"
category: "Business platforms"
summary: "Sistema de ventas para una empresa que vende software al gobierno de Brasil, que sigue cada negocio desde el primer contacto hasta la licitación, el contrato y la posventa, y reemplaza las hojas de cálculo de precios."
role: "Desarrollador único"
period: "2026-08 – present"
status: "En desarrollo"
stack: ["Ruby on Rails 8 (API-only)", "PostgreSQL", "Devise + JWT", "Pundit", "AASM", "GoodJob", "rswag / OpenAPI", "Active Storage (S3)", "Kamal"]
featured: false
order: 7
highlights:
  - "Una venta solo avanza de etapa cuando cumple la regla de esa etapa, como tener el precio aprobado antes de la propuesta"
  - "Los límites de aprobación de cada persona son datos editables, no código"
  - "El sistema funciona con datos cargados a mano antes de depender de cualquier portal del gobierno"
screens: []
---
## Contexto
Esta empresa vende software a organismos públicos de Brasil, y quienes usan el sistema son sus propios equipos: ventas, preventa, legal, finanzas, técnico y administración. Siguen a los organismos y sus contactos, eligen en qué licitaciones participar, calculan el precio de las propuestas, compiten en las sesiones de puja y administran los contratos que resultan de ellas.

Venderle al gobierno sigue la ley de contrataciones públicas, no un embudo de ventas común. Un negocio pasa por la calificación, la decisión de competir o no, el precio, la propuesta, la sesión de puja, la clasificación, la adjudicación (cuando el organismo declara oficialmente al ganador y le asigna el objeto de la licitación) y el contrato. Cada etapa tiene sus propios documentos, plazos y aprobaciones, y el cálculo de precios se hacía en hojas de cálculo.

## Lo que hice
Trabajé solo en el proyecto, de la planificación al servidor. Antes de elegir cualquier tecnología, dividí la lista de requisitos original en unos 160 requisitos pequeños y verificables.

- La planificación: requisitos detallados, modelo de datos, quién puede hacer qué y aprobar hasta cuánto, una hoja de ruta por fases, criterios de aceptación y guías paso a paso para poner el sistema en marcha y para volver a la versión anterior si algo sale mal.
- El servidor en Ruby on Rails, que cubre organismos y contactos, posibles negocios con un puntaje que indica cuáles valen el esfuerzo, oportunidades, escenarios de precio, propuestas y sesiones de puja con ofertas.
- Las etapas después de la puja: clasificación, seguimiento de la adjudicación (las actas de registro de precios, documentos en los que el organismo registra los precios ganadores para compras futuras, y las órdenes de compra), contratos y adendas, y tableros con exportación a hoja de cálculo y PDF.
- El cálculo de precios: composición de costos, impuestos, markup (el recargo sobre el costo), cálculo a partir del precio deseado, precio mínimo, aviso de precio por debajo del costo y proyección del reajuste del contrato.
- Seguridad en el inicio de sesión: bloqueo tras errores repetidos, límite de intentos y código de una app autenticadora para quien aprueba montos.
- Alertas automáticas de plazos y la consulta de datos en PNCP, Compras.gov.br, el Portal da Transparência y el TCU, las fuentes públicas brasileñas de licitaciones y contratos. Cada consulta queda apagada hasta que alguien la activa.
- La documentación de la API, generada por las propias pruebas, para que no quede desactualizada.

## Decisiones
**Separar lo que la persona hace de cuánto puede aprobar.** Cada usuario tiene una función (en qué partes del sistema trabaja) y un límite de aprobación (hasta qué monto y margen). Evité reglas fijas en el código, como "solo un director aprueba". Los límites son datos, y cambiar uno no requiere una versión nueva.

**El servidor decide los permisos.** Las pantallas reciben del servidor lo que el usuario puede hacer con cada registro y solo lo usan para mostrar u ocultar botones. El control real ocurre en el servidor, en cada acción. Y quien no participa de una venta ni siquiera se entera de que existe.

**Cada etapa tiene su regla de paso.** Antes de que un negocio cambie de etapa, el sistema revisa una condición de negocio. Una propuesta necesita un precio aprobado, y una puja necesita una propuesta aprobada.

**Los portales del gobierno entran al final.** La hoja de ruta deja todo el sistema usable con datos cargados a mano antes de conectar cualquier portal del gobierno. Esas fuentes se revisaron a mano y resultaron inestables o incompletas.

**Firma electrónica propia, con el límite legal a la vista.** Cada firma guarda un código calculado a partir del contenido del documento, que cambia si el documento se altera, quién firmó, la hora del servidor y la versión del texto de consentimiento, y cualquiera puede verificarla en una página pública. La pantalla deja claro el límite legal: es una firma simple, no la calificada con certificado digital.

## Dónde está hoy
En desarrollo.

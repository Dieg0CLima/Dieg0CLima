---
title: "ISP Hub"
slug: "isp-hub"
locale: "es"
category: "Management systems"
summary: "Prototipo de una central que lleva a cada cliente nuevo de un proveedor de internet por todas las etapas, desde la consulta de cobertura hasta la visita del técnico, y registra lo que pasó en cada una."
role: "Desarrollador único"
period: "2026-03 – 2026-04"
status: "Prototipo"
stack: ["Ruby on Rails 8", "PostgreSQL (JSONB)", "Solid Queue", "Vue 3", "TypeScript", "Vue Flow", "TanStack Table", "Tailwind CSS 4", "VitePress", "Docker"]
featured: false
order: 9
highlights:
  - "Si el mismo pedido llega dos veces, el cliente no queda registrado dos veces"
  - "Cambiar de servicio externo, como el de análisis de crédito, es solo cambiar la configuración, sin versión nueva"
  - "Un rechazo, como la falta de cobertura, sigue otro camino en lugar de convertirse en error"
screens: []
---
## Contexto
Con cada cliente nuevo, un proveedor de internet repite la misma secuencia: calificar al interesado, revisar si hay cobertura en la dirección, analizar el crédito, generar y firmar el contrato, agendar la instalación y dar de alta al cliente en el sistema de gestión. Después vienen la visita del técnico y las encuestas de satisfacción. ISP Hub es un prototipo que reúne esas etapas en un solo lugar, para que un chatbot, el equipo interno o un socio puedan iniciar el proceso y ver en qué punto está.

Cada etapa depende de un servicio externo distinto (análisis de crédito, firma electrónica, sistema de gestión, mapa de cobertura), y cada proveedor puede usar empresas distintas. Sin una forma común de ejecutar las etapas, un reintento puede dar de alta al cliente dos veces, cuesta saber dónde se trabó un proceso y cambiar de proveedor obliga a tocar el código y publicar una versión nueva.

## Lo que hice
Construí el prototipo solo: el servidor en Ruby on Rails, el panel en Vue 3 y la documentación.

- Un motor que ejecuta las secuencias, como "alta completa", "análisis de crédito" o "llegada del técnico", en el momento o en segundo plano.
- El reintento de un proceso que falló: retoma desde la primera etapa que no terminó, sin repetir las que salieron bien.
- El seguimiento de la instalación: llegada y salida del técnico, confirmación del cliente, un botón de pánico para que el cliente pida ayuda durante la visita, una nota de evaluación del técnico calculada según el cumplimiento del plazo acordado, fotos, prueba de velocidad, calificación del cliente y una serie de encuestas de satisfacción programadas.
- Avisos automáticos a otros sistemas cuando un proceso avanza. Cada aviso va firmado con una clave acordada entre los dos sistemas, para que quien lo recibe sepa que viene realmente del Hub.
- Secuencias de etapas que cada proveedor puede armar a su manera, a partir de una lista de etapas conocidas.
- El panel, con cada secuencia dibujada como diagrama.
- Un modo de simulación y un motor de conversación por chat, para mostrar cómo se atiende a un cliente nuevo de principio a fin.
- Un sitio de documentación en portugués, con las decisiones de arquitectura y la referencia de la API. Cuando el código cambia, un proceso automático redacta una propuesta de actualización de la documentación, que queda esperando revisión antes de entrar.

## Decisiones
**Un solo sistema, dividido en partes.** Elegí un único sistema organizado en partes separadas en lugar de varios servicios independientes. En esta etapa, varios servicios habrían salido demasiado caros de mantener.

**El mismo pedido no crea dos altas.** Cada pedido lleva una identificación. Si llega de nuevo, el Hub devuelve el proceso que ya existe, y la base de datos bloquea el duplicado aunque los dos pedidos lleguen al mismo tiempo.

**Cuando una etapa dice que no.** Cuando una etapa rechaza, por ejemplo porque no hay cobertura en la dirección, el proceso sigue otro camino, como sumar la dirección a una lista de espera, y termina normalmente.

**El servicio externo se elige en la configuración.** Qué servicio de crédito, de firma o de sistema de gestión usa cada proveedor de internet queda guardado en la base de datos. Cambiar de servicio externo es cambiar la configuración, sin publicar una versión nueva.

**La simulación usa el camino real.** La demo recorre el mismo camino que el uso real y solo reemplaza los servicios externos por simuladores. Genera las mismas etapas, los mismos eventos y el mismo registro que un proceso real.

## Dónde está hoy
Es un prototipo. La mayor parte de las conexiones con servicios externos todavía es simulada; la calificación de clientes ya puede leer hojas de cálculo CSV o XLSX.

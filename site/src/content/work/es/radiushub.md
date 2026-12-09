---
title: "RadiusHub"
slug: "radiushub"
locale: "es"
category: "Network & Telecom"
summary: "Controla quién entra a la red de un proveedor de internet y quién administra sus equipos, y reúne en un solo lugar los registros que esos equipos generan para que el equipo investigue un incidente."
role: "Desarrollador full stack"
period: "2026-06 – 2026-10"
client: "FB Consultoria"
status: "En desarrollo"
stack: ["Ruby on Rails", "Vue 3", "PrimeVue", "FreeRADIUS", "tac_plus-ng (TACACS+)", "PostgreSQL", "OpenSearch", "Vector", "Sidekiq", "Docker Compose"]
featured: false
order: 4
highlights:
  - "Un cambio de acceso hecho en el panel vale al instante, sin reconfigurar servidores"
  - "Búsqueda en los registros de los equipos, incluso por dirección IP"
  - "Cada cliente queda aislado de los demás, y ese aislamiento se verifica y se corrige en revisiones de código repetidas"
screens: []
---
## Contexto
Un proveedor de red tiene que controlar dos tipos de acceso. Uno es el de abonados y empleados que entran a la red por routers, switches y puntos de Wi-Fi; el estándar para eso se llama RADIUS. El otro es el de los administradores que entran a esos mismos equipos para configurarlos, que se controla con el estándar TACACS+. RadiusHub se encarga de los dos. Está pensado para los equipos de operación de red (el NOC) y de seguridad, y atiende a varios clientes aislados entre sí. Además del control de acceso, reúne los registros que emiten los equipos, para que el equipo pueda investigar qué pasó.

## Cómo se construyó
Trabajé como desarrollador full stack en el producto. El servidor está en Ruby on Rails y el panel en Vue 3, y el trabajo incluyó:

- La especificación del producto: los requisitos y las primeras decisiones de arquitectura.
- La conexión con FreeRADIUS, el servidor de RADIUS, y con tac_plus-ng, el de TACACS+. Los dos leen usuarios, grupos y equipos de la misma base de datos del panel.
- El recorrido de los registros: los equipos envían sus registros, que se reúnen en una base dedicada a búsquedas (OpenSearch). Los más viejos se eliminan solos, y hay una alerta cuando un equipo deja de enviar registros.
- Las pantallas de investigación: búsqueda en los registros, investigación por dirección IP, el resultado de cada intento de inicio de sesión y la auditoría de lo que hicieron los administradores.
- La parte de TACACS+: grupos, usuarios y las listas de comandos que cada administrador puede escribir en cada equipo.
- El endurecimiento de la seguridad de los servidores y las dependencias, incluida la corrección de fugas de datos entre clientes.
- El día a día de quien opera: el estándar visual de la empresa, el panel completo en portugués y una guía de primeros pasos.
- El catálogo de fabricantes de equipos, que salió de archivos de configuración y pasó a editarse en una pantalla.

## Decisiones
**El panel y los servidores de acceso comparten la base de datos.** FreeRADIUS y tac_plus-ng leen directo los datos que guarda el panel. Un cambio hecho en el panel vale al instante, sin volver a generar archivos de configuración.

**Registros de todos los equipos en un solo lugar.** Los registros de red y de acceso van a la misma base de búsqueda. El equipo cruza una sesión de inicio de sesión con lo que registró el equipo y puede investigar por dirección IP.

**El aislamiento entre clientes se revisa otra vez.** Como varios clientes comparten la misma instalación, el código pasó por revisiones repetidas para asegurar que un cliente no vea los datos de otro. Esas revisiones encontraron fugas, que se corrigieron.

## Dónde está hoy
En desarrollo.

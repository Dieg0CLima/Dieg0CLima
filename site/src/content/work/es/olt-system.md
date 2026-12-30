---
title: "OLT System"
slug: "olt-system"
locale: "es"
category: "Dashboards & platforms"
summary: "Producto con el que los proveedores de internet activan y monitorean la fibra de cada cliente. Reemplaza de a poco la primera versión, que también hice yo."
role: "Desarrollador único"
period: "2026-08 – present"
client: "MCD Telecom"
status: "En producción parcial"
stack: ["Elixir/OTP", "Phoenix", "PostgreSQL", "Oban", "SNMP", "Vue 3", "TypeScript", "IBM Carbon", "Docker"]
featured: false
order: 8
cover: "../../../assets/work/olt-system/06-ont-detail.webp"
highlights:
  - "Todo cambio en los comandos guardados pasa por una simulación, que nunca toca una OLT en producción"
  - "La versión anterior sale función por función, con las dos corriendo en paralelo antes de cada cambio"
  - "Los comandos de cada marca y modelo de OLT se guardan en el sistema y cambian sin una versión nueva"
screens:
  - file: "../../../assets/work/olt-system/06-ont-detail.webp"
    caption: "Detalle de la ONT: señal óptica, distancia y tráfico, con el historial de cada medición. Sin lectura en vivo de la OLT, el campo avisa que no hay lectura."
  - file: "../../../assets/work/olt-system/05-topology-map.webp"
    caption: "Mapa de la red de fibra de una localidad: puntos de presencia, cajas de empalme y cajas de distribución, con las alertas."
  - file: "../../../assets/work/olt-system/02-olts.webp"
    caption: "Lista de OLTs, con equipos y direcciones ficticios."
  - file: "../../../assets/work/olt-system/03-olt-detail.webp"
    caption: "Detalle de la OLT: total de ONTs, mediciones e historial."
  - file: "../../../assets/work/olt-system/04-onts.webp"
    caption: "ONTs activadas, cada una con la etapa en la que está."
  - file: "../../../assets/work/olt-system/07-ctos.webp"
    caption: "Cajas de distribución de una localidad, con los puertos libres y ocupados."
  - file: "../../../assets/work/olt-system/08-ceos.webp"
    caption: "Cajas de empalme vinculadas al puerto de la OLT del que sale la fibra."
  - file: "../../../assets/work/olt-system/13-alerts.webp"
    caption: "Alertas de red, con reconocimiento y silenciamiento."
  - file: "../../../assets/work/olt-system/14-access-profiles.webp"
    caption: "Perfiles de acceso: quién puede ver y hacer qué."
  - file: "../../../assets/work/olt-system/15-audit.webp"
    caption: "Registro de cada cambio y de quién lo hizo."
  - file: "../../../assets/work/olt-system/16-branding.webp"
    caption: "Cada instalación lleva la marca del proveedor."
  - file: "../../../assets/work/olt-system/00-login.webp"
    caption: "Inicio de sesión."
---
## Contexto
Un proveedor de internet por fibra conecta a cada cliente con un equipo central, la OLT. En la casa del cliente está la ONT, el pequeño equipo de fibra. Para que el cliente pueda navegar, alguien tiene que autorizar esa ONT en la OLT. Después, el equipo de trabajo sigue la señal, el tráfico y el recorrido físico de la fibra hasta la casa. OLT System es el sistema web para esa tarea, que usan el centro de operaciones de red (el NOC) y los técnicos de campo. Es un producto para vender a proveedores, y cada uno tiene su propia instalación, con su propia marca. Hoy atiende a MCD Telecom.

La primera versión, que también hice yo en Ruby on Rails, ya estaba en uso. Funcionaba, pero tenía problemas de estructura: dos formas paralelas de representar lo mismo, permisos revisados solo en parte del sistema y comandos al equipo mezclados con escrituras en la base de datos. Cambiar todo de una vez era riesgoso: este código envía comandos a equipos reales, y un error deja clientes sin servicio.

## Lo que hice
Escribí toda la versión nueva, del servidor a las pantallas. El servidor está en Elixir, un lenguaje pensado para sistemas que hacen muchas cosas al mismo tiempo y aíslan las fallas, de modo que el problema de una OLT no tumba a las demás.

- La comunicación con las OLTs, por dos vías: comandos de terminal (SSH o Telnet) para configurarlas, y SNMP, el protocolo estándar para leer datos de equipos de red, para medir señal y tráfico.
- Tareas automáticas: recolección periódica de mediciones, verificación de que lo que el sistema tiene registrado coincide con lo que realmente está en la OLT, e importación de las redes virtuales (VLANs) configuradas en ella. Todas empiezan apagadas, y el operador las activa, reprograma o ejecuta desde la pantalla.
- Inicio de sesión propio o con el directorio de la empresa (LDAP), perfiles que limitan a cada usuario a una región o a un socio, y registro de cada acción denegada.
- El panel en Vue 3: pantallas de OLT y ONT, el flujo de autorización, el mapa de la red de fibra, las alertas y la administración de usuarios.
- Un instalador de un solo archivo que además revisa la instalación, actualiza, vuelve a la versión anterior, y hace y restaura respaldos.

## Decisiones
**El cambio se hace función por función.** Elegí migrar una función a la vez, en lugar de cambiar todo en un día. Cada función pasa por tres etapas: responde la versión anterior; las dos corren juntas para comparar resultados; la nueva toma el control. Las lecturas, como mediciones y mapa, migran antes que las acciones que modifican el equipo, y el paso de cada función a la versión nueva lo hace una persona, a mano, y queda registrado en la configuración.

**Los comandos se prueban antes de llegar al equipo.** Los comandos de cada marca y modelo de OLT se guardan en el sistema, y el proveedor puede ajustarlos. Por eso, todo cambio en esos comandos pasa antes por una simulación. El sistema verifica que el comando esté bien escrito, muestra cómo queda con los valores completados y, si el proveedor tiene una OLT de laboratorio, lo ejecuta en ella. La simulación nunca usa una OLT en producción, así que los errores de escritura y de valores aparecen antes de llegar a un cliente.

**Cuando una activación se corta a mitad de camino.** Activar una ONT implica varios comandos seguidos, y a veces uno falla a mitad de camino. El sistema registra exactamente qué pasos terminaron. Solo los deshace por su cuenta cuando sabe qué se aplicó; si no lo sabe, marca la operación para que alguien la revise.

**Un solo código para todas las marcas de OLT.** La parte que habla con las OLTs está separada de las reglas de negocio. En lugar de un código para cada marca hay uno solo, y lo que cambia de una marca a otra son los comandos guardados. Cada conversación con una OLT también tiene su propio tiempo límite: si una OLT se cuelga, solo falla esa operación, y las demás siguen.

## Dónde está hoy
Ya está en producción en MCD Telecom para la activación de clientes y el mapeo de las cajas de empalme y de distribución. El resto sigue en desarrollo, migrando función por función desde la primera versión.

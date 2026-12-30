---
title: "Mapa de red para NOC"
slug: "noc-zabbix-map"
locale: "es"
category: "Dashboards & platforms"
summary: "Un mapa para que el NOC, el equipo que monitorea la red de un proveedor de internet, vea en un solo lugar por dónde pasa cada fibra y qué enlace está saturado o caído."
role: "Desarrollador único"
period: "2026-02 – present"
client: "MCD Telecom"
status: "En producción"
stack: ["Ruby on Rails", "Vue 3", "TypeScript", "PostgreSQL", "Zabbix API", "Action Cable", "IBM Carbon", "Leaflet", "Playwright", "Docker"]
featured: true
order: 3
cover: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
highlights:
  - "El estado de cada cable de fibra en el mapa (tráfico, caída, errores) viene de las mediciones de Zabbix"
  - "Importa la red que el proveedor ya tenía en archivos KMZ, el formato de Google Earth, con vista previa antes de aplicar"
  - "Funciona dentro de la red interna del proveedor, sin descargar nada de internet"
screens:
  - file: "../../../assets/work/noc-zabbix-map/03-map-editor.webp"
    caption: "Editor del mapa: puntos de presencia y cables de fibra de una red metropolitana ficticia."
  - file: "../../../assets/work/noc-zabbix-map/03b-site-inspector.webp"
    caption: "Al hacer clic en un punto de presencia aparecen sus equipos y si cada uno responde en la red en este momento."
  - file: "../../../assets/work/noc-zabbix-map/02-network-maps.webp"
    caption: "Los mapas de trabajo, con importación de archivos de Google Earth (KMZ)."
  - file: "../../../assets/work/noc-zabbix-map/04-sites.webp"
    caption: "Registro de los sitios de la red, que alimenta el mapa."
  - file: "../../../assets/work/noc-zabbix-map/06-devices.webp"
    caption: "Equipos de cada sitio, vinculados a lo que monitorea Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/07-device-detail.webp"
    caption: "Detalle del equipo, con sus puertos y el monitoreo de Zabbix."
  - file: "../../../assets/work/noc-zabbix-map/08-zabbix-connections.webp"
    caption: "Conexiones con Zabbix, por su API o directo desde su base de datos."
  - file: "../../../assets/work/noc-zabbix-map/05-site-detail.webp"
    caption: "Detalle de un sitio."
---
## Contexto
El NOC es el equipo que vigila la red de un proveedor de internet. En este proveedor regional, el NOC seguía la red en Zabbix, una herramienta de monitoreo que mide el tráfico y avisa cuando un equipo se cae. Pero Zabbix no sabe por dónde pasa la fibra en la calle ni qué cable une un edificio con otro. Esa información estaba en otra parte. Cuando un enlace se caía o se saturaba, no había una pantalla que respondiera de una vez qué pasa y dónde.

Había tres requisitos. El mapa tenía que aceptar los dibujos de red que el proveedor ya tenía en archivos KMZ, el formato de Google Earth, usar el mismo inicio de sesión de la empresa y funcionar dentro de la red interna, sin descargar nada de internet.

## Lo que hice
Construí todo el sistema: el servidor en Ruby on Rails y la interfaz en Vue 3.

- El inventario de la red: puntos de presencia (los edificios o casetas con equipos del proveedor), equipos, puertos y cables de fibra, todo dibujado en un mapa.
- La conexión con Zabbix: cada cable se asocia a las mediciones de Zabbix que dicen cómo está (tráfico de entrada y salida, puerto caído, errores de transmisión). El mapa se actualiza solo, sin recargar la página.
- Los diagramas de empalme, que muestran qué fibra de un cable está empalmada con qué fibra del siguiente. Se editan como borrador, se revisan, se publican y se guardan por versión. El dibujo de estos diagramas lo escribí desde cero.
- La importación de archivos de Google Earth, con una vista previa de lo que va a cambiar antes de aplicarlo.
- Inicio de sesión con el Active Directory de la empresa, con acceso local de respaldo, y tres niveles de permiso: administrar, editar y solo ver.
- Pruebas automáticas que abren el sistema en un navegador real y recorren los flujos principales.

Junto con el mapa hice un servicio de reportes: vincula a cada cliente del sistema de gestión del proveedor con los puertos que lo atienden en Zabbix y genera PDFs de tráfico, de equipos y de ataques de denegación de servicio (DDoS).

## Decisiones
**Leer Zabbix por dos caminos.** Cada conexión puede usar la API oficial de Zabbix, leer directamente su base de datos o ambas cosas. Una copia local de la lista de equipos y mediciones evita que abrir el mapa sobrecargue a Zabbix.

**Calcular el estado del cable en el servidor.** El servidor decide si cada cable está bien, cargado o con problemas y envía el resultado listo. La pantalla solo muestra el resultado, así la regla queda en un solo lugar.

**Los archivos de Google Earth pasan por un traductor.** El archivo de Google Earth se traduce a un formato propio antes de entrar al mapa. Si mañana llega otro tipo de archivo, basta con un traductor nuevo; el resto no cambia.

**Todo viaja en el paquete.** La producción corre en una red interna, así que todo lo que usa la interfaz, incluidas las fuentes, va dentro de la instalación. El cambio de la biblioteca de componentes, de PrimeVue a IBM Carbon, se hizo por etapas.

## Dónde está hoy
En uso en el NOC de MCD Telecom desde principios de 2026, y los reportes en PDF también se usan ahí. El sistema nació para atender a varias empresas en una misma instalación y se está ajustando a una instalación por cliente, sin romper el modo anterior durante la transición.

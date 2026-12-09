---
title: "Sitio web y armador de planes para un proveedor de internet regional"
slug: "mcd-telecom-site"
locale: "es"
category: "Websites"
summary: "Sitio web de un proveedor de fibra regional donde el visitante revisa si hay cobertura en su ciudad, arma su plan con adicionales y envía el pedido listo al WhatsApp del equipo de ventas."
role: "Desarrollador único"
period: "2024-09 – 2026-11"
client: "MCD Telecom"
status: "En producción"
live: "https://mcdtelecom.com.br"
stack: ["Vue 3", "Vite", "PrimeVue", "Tailwind CSS", "Pinia", "Leaflet", "Docker", "Nginx", "GitHub Actions"]
featured: true
order: 9
cover: "../../../assets/work/mcd-telecom-site/01-hero.webp"
highlights:
  - "El visitante arma el plan con adicionales, ve el total mensual y lo envía todo por WhatsApp en un mensaje listo"
  - "Cada estado muestra sus propios planes y precios"
  - "Los scripts de análisis de visitas solo se cargan después de que el visitante acepta las cookies"
screens:
  - file: "../../../assets/work/mcd-telecom-site/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/mcd-telecom-site/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla."
  - file: "../../../assets/work/mcd-telecom-site/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla."
  - file: "../../../assets/work/mcd-telecom-site/04-scroll.webp"
    caption: "Página de inicio, cuarta pantalla."
  - file: "../../../assets/work/mcd-telecom-site/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Un proveedor de internet por fibra regional vende planes para hogares y empresas en varias ciudades de más de un estado de Brasil. El sitio es donde la gente revisa si el proveedor llega a su ciudad, compara planes y empieza la compra. La venta la cierra el equipo comercial por WhatsApp.

## Lo que hice
Construí el sitio solo, en Vue 3.

- Las páginas de inicio, de la empresa, de servicios, para empresas y las páginas legales.
- La elección de ciudad y estado. Los planes y precios cambian según la región elegida.
- El armador de planes: al abrir un plan, el visitante suma servicios extra y ve el total del mes. El sitio arma un mensaje de WhatsApp con el plan, lo que incluye, los adicionales elegidos y el total estimado.
- El mapa de cobertura con las ciudades atendidas, con marcadores y ventanas de información propios.
- Páginas de campaña (una de ellas, de fibra, se rehízo después) y una página para un evento de inauguración. En esas páginas la ventana de chat del sitio queda oculta para no distraer.
- El aviso de cookies por categoría.
- La publicación automática: cada actualización en la versión principal del código genera un paquete listo para publicar.

## Decisiones
**El sitio prepara la conversación, y el vendedor cierra.** La venta la cierra una persona, así que el sitio no recibe pedidos. Le entrega al vendedor un mensaje con el plan, los adicionales y el total estimado, y el vendedor no tiene que volver a preguntar qué eligió el cliente.

**Planes en archivos, sin servidor.** Los planes y la cobertura cambian poco, así que están en archivos de datos por estado que el sitio busca según la región. El sitio sigue siendo un conjunto de archivos listos, fácil de alojar.

**Análisis de visitas solo con consentimiento.** El código de análisis de visitas no viene en la página. Solo se carga después de que el visitante acepta esa categoría en el aviso de cookies.

## Dónde está hoy
Está publicado en mcdtelecom.com.br.

---
title: "Sitio web y armador de planes para un proveedor de internet regional"
slug: "mcd-telecom-site"
locale: "es"
category: "Websites"
summary: "Sitio público de un proveedor de fibra regional: planes por estado, un armador de planes con adicionales que deriva a WhatsApp, mapa de cobertura y landings de campaña."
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
  - "Armador de planes: elegir un plan, agregar servicios de valor agregado, ver el total mensual"
  - "Envía el plan elegido, los adicionales y el total a WhatsApp como mensaje prellenado"
  - "Mapa de cobertura de las ciudades atendidas hecho con Leaflet y GeoJSON"
  - "Consentimiento de cookies que carga el gestor de etiquetas solo después de la aceptación"
  - "Imagen Docker publicada en GHCR en cada push a main"
screens:
  - file: "../../../assets/work/mcd-telecom-site/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/mcd-telecom-site/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla"
  - file: "../../../assets/work/mcd-telecom-site/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla"
  - file: "../../../assets/work/mcd-telecom-site/04-scroll.webp"
    caption: "Página de inicio, cuarta pantalla"
  - file: "../../../assets/work/mcd-telecom-site/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Un proveedor regional de internet por fibra vende planes residenciales y empresariales en varias ciudades de más de un estado. Su sitio web es donde las personas verifican la cobertura, comparan planes e inician una venta, que el equipo comercial luego cierra por WhatsApp.

## Qué construí
- Un sitio single-page en Vue 3 + Vite con páginas de inicio, empresa, servicios, empresas y legales.
- Un selector de ciudad y estado respaldado por un store de Pinia. Los planes se cargan desde archivos JSON por estado, así que cada región muestra su propio catálogo y precios.
- Un armador de planes: las tarjetas de planes abren un diálogo donde el visitante agrega servicios de valor agregado (adicionales). El diálogo muestra el total mensual con los adicionales y arma un mensaje de WhatsApp que lista el plan, los servicios incluidos, los adicionales elegidos y el total estimado.
- Un mapa de cobertura con Leaflet que ubica las ciudades atendidas a partir de un archivo GeoJSON, con marcadores y popups personalizados.
- Landing pages de campaña bajo `/lp` (una landing de fibra, reconstruida más adelante) y una página de evento de inauguración. El widget de chat de todo el sitio se oculta en estas rutas para que las páginas se mantengan enfocadas.
- Un banner de cookies con categorías. El script del gestor de etiquetas de analítica se inyecta solo después de que el visitante acepta esa categoría.
- Un Dockerfile que sirve el build con Nginx y un workflow de GitHub Actions que construye y publica la imagen en GHCR en los pushes a `main` y en los tags de versión.

## Decisiones clave
**WhatsApp como checkout.** Las ventas las cierran personas, así que el sitio no toma pedidos. Envía un mensaje estructurado con todo lo que el vendedor necesita: plan, adicionales y total estimado.

**JSON estático por estado en lugar de un backend.** Los planes y la cobertura cambian poco, así que se publican como archivos JSON que se obtienen por región. Esto mantiene el sitio como un bundle estático servido por Nginx.

**Consentimiento antes del seguimiento.** Los scripts de analítica no están en el HTML inicial. Se cargan solo después de la aceptación a través del banner de cookies.

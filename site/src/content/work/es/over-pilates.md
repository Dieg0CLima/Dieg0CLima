---
title: "Sitio web de Over Pilates"
slug: "over-pilates"
locale: "es"
category: "Websites"
summary: "Un sitio web de varias páginas para un estudio de Pilates y fisioterapia, con páginas de servicios y enlaces de reserva por WhatsApp."
role: "Desarrollador frontend"
period: "2026-04 – 2026-06"
client: "Over Pilates"
status: "En producción"
live: "https://www.overpilates.com.br"
stack: ["Nuxt 4", "Vue 3", "Nuxt UI", "Tailwind CSS 4", "TypeScript", "Node.js hosting"]
featured: false
order: 11
cover: "../../../assets/work/over-pilates/01-hero.webp"
highlights:
  - "Páginas de servicios de Pilates, fisioterapia, masoterapia y nutrición"
  - "Llamadas a la acción de WhatsApp con mensajes prellenados"
  - "sitemap.xml y robots.txt generados en el servidor"
screens:
  - file: "../../../assets/work/over-pilates/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/over-pilates/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla"
  - file: "../../../assets/work/over-pilates/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla"
  - file: "../../../assets/work/over-pilates/05-scroll.webp"
    caption: "Página de inicio, más abajo"
  - file: "../../../assets/work/over-pilates/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Un estudio que ofrece Pilates, fisioterapia, masoterapia y nutrición necesitaba un sitio web que explicara cada servicio y llevara a los visitantes a una conversación por WhatsApp. El sitio está en portugués y está dirigido a personas que buscan un estudio cerca de ellas.

## Qué construí
- La estructura inicial del sitio: layout de la app Nuxt, navbar, header, footer, sección hero y las secciones de inicio (servicios, diferenciales, historia de la marca, ubicación).
- Las páginas de servicios (Pilates, fisioterapia, masoterapia, nutrición), además de las páginas de quiénes somos y contacto, construidas sobre un componente hero compartido para las páginas internas.
- Rutas de servidor que generan `sitemap.xml` y `robots.txt` para el dominio de producción.
- Trabajo de imágenes (imágenes hero en WebP) y favicons para varias plataformas y dispositivos.
- La configuración del deploy en Node.js en el proveedor de hosting y ajustes finos en la navegación.

## Decisiones clave
**Nuxt UI sobre Nuxt 4.** Partir de la plantilla de Nuxt UI dio componentes listos y accesibles y theming con Tailwind 4, así que el trabajo pudo enfocarse en el contenido y el layout.

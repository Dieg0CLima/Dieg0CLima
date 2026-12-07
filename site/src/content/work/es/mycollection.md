---
title: "Vitrina MyCollection"
slug: "mycollection"
locale: "es"
category: "Websites"
summary: "Una vitrina de productos para una pequeña colección de moda y accesorios, con checkout por WhatsApp y un servicio liviano y autoalojado de seguimiento de clics."
role: "Desarrollador único"
period: "2025-05 – 2025-05"
client: "MyCollection"
stack: ["Nuxt 3", "Vue 3", "Tailwind CSS", "Nuxt UI", "Node.js", "Express", "SQLite", "Docker"]
featured: false
order: 14
cover: "../../../assets/work/mycollection/01-hero.webp"
highlights:
  - "Grilla de productos y páginas por producto en /produto/[id] con zoom de imagen"
  - "\"Comprar por WhatsApp\" dirige cada producto al número de su propia tienda"
  - "Registra visitas, vistas de productos y clics en WhatsApp sin analítica de terceros"
  - "Pequeña API de seguimiento en Express + SQLite con una lista de orígenes permitidos"
screens:
  - file: "../../../assets/work/mycollection/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/mycollection/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla"
  - file: "../../../assets/work/mycollection/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla"
  - file: "../../../assets/work/mycollection/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
MyCollection reúne en una sola página productos de algunas pequeñas tiendas locales (accesorios, calzado y ropa). No hay carrito ni pago. Los visitantes navegan, abren un producto y concretan la compra en una conversación por WhatsApp con el vendedor.

## Qué construí
- Un sitio en Nuxt 3 con un hero, una grilla de vitrina de productos y una página de producto dinámica (`/produto/[id]`) que muestra el precio, el precio de promoción de lanzamiento, los atributos, la tienda de origen y una galería de imágenes con zoom al hacer clic.
- Datos de productos mantenidos en un único composable, para que el catálogo pueda editarse sin tocar componentes.
- Un botón "Comprar por WhatsApp" que abre un chat con la tienda que vende el artículo, prellenado con el nombre del producto y un enlace de vuelta a su página.
- Una utilidad de seguimiento en el cliente que registra la primera visita (una vez por navegador, usando localStorage), cada vista de producto y cada clic en WhatsApp.
- Un servicio de seguimiento separado en Node.js/Express con tres endpoints POST que escriben el evento, el ID del producto, la IP y el user agent en SQLite. Los orígenes de CORS vienen de la configuración.
- Dockerfiles para la app Nuxt (build multi-stage) y para el servicio de seguimiento.

## Arquitectura
La vitrina corre como su propio servidor Nuxt. El navegador llama directamente a la API de seguimiento, y esa API guarda los eventos en un archivo SQLite local. Las dos partes solo comparten el contrato HTTP (`/api/track-visit`, `/api/track-product-view`, `/api/track-whatsapp-click`).

## Decisiones clave
**WhatsApp como checkout.** El sitio presenta los productos y deriva la venta al WhatsApp de la propia tienda, lo que evita construir carrito, checkout y pagos para un catálogo pequeño.

**Seguimiento propio en lugar de una suite de analítica.** Un servicio SQLite de tres tablas responde las preguntas que importan aquí (qué productos reciben vistas y cuáles llevan a un clic en WhatsApp), sin scripts de terceros en la página.

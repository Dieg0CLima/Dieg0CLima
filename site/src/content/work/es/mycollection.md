---
title: "Vitrina MyCollection"
slug: "mycollection"
locale: "es"
category: "Websites"
summary: "Una vitrina de moda y accesorios donde el visitante elige el producto y cierra la compra por WhatsApp, con un contador de clics propio y sin herramientas de terceros."
role: "Desarrollador único"
period: "2025-05 – 2025-05"
client: "MyCollection"
stack: ["Nuxt 3", "Vue 3", "Tailwind CSS", "Nuxt UI", "Node.js", "Express", "SQLite", "Docker"]
featured: false
order: 14
cover: "../../../assets/work/mycollection/01-hero.webp"
highlights:
  - "El botón \"Comprar por WhatsApp\" abre la conversación con la tienda que vende ese producto"
  - "Registra visitas, productos vistos y clics en WhatsApp sin herramientas de análisis de terceros"
  - "Los productos están en un único archivo de datos, fácil de editar"
screens:
  - file: "../../../assets/work/mycollection/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/mycollection/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla."
  - file: "../../../assets/work/mycollection/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla."
  - file: "../../../assets/work/mycollection/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
MyCollection muestra en una página productos de moda: accesorios, calzado y ropa. No hay carrito ni pago. El visitante navega, abre un producto y cierra la compra en una conversación de WhatsApp con quien vende.

## Lo que hice
Hice el sitio y el contador de clics solo.

- El sitio en Nuxt 3: apertura, grilla de productos y una página para cada producto, con precio, precio promocional de lanzamiento, características, la tienda de origen y fotos con zoom.
- Los productos en un único archivo de datos, para editar el catálogo sin tocar las pantallas.
- El botón "Comprar por WhatsApp", que abre la conversación con la tienda que vende el artículo, ya con el nombre del producto y el enlace a su página.
- El registro de la primera visita de cada navegador, de cada producto visto y de cada clic en WhatsApp.
- Un pequeño servicio propio que guarda esos registros en una base de datos simple: el tipo de evento, el producto, la dirección IP y el navegador de quien entró. Tiene una lista de los sitios autorizados a llamarlo.

## Decisiones
**WhatsApp es la caja.** El sitio muestra los productos y pasa la venta al WhatsApp de la tienda. Para un catálogo chico, eso evita construir carrito, checkout y pagos.

**Contar los clics en casa.** Un servicio pequeño con una base de datos simple responde las preguntas que importan acá: qué productos se ven y cuáles llevan a un clic en WhatsApp. La página no carga ningún script de terceros.

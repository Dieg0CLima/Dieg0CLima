---
title: "Sitio web de ABA Uniformes"
slug: "aba-uniformes"
locale: "es"
category: "Websites"
summary: "Sitio catálogo de un fabricante de uniformes, hecho para reemplazar una landing page vieja y llevar al visitante a pedir presupuesto por WhatsApp."
role: "Desarrollador único"
period: "2026-10 – 2026-10"
client: "ABA Uniformes"
status: "En desarrollo"
stack: ["Astro", "TypeScript", "Tailwind CSS 4", "React (islands)", "Playwright", "axe-core", "Vitest", "Vercel"]
featured: false
order: 12
cover: "../../../assets/work/aba-uniformes/01-hero.webp"
highlights:
  - "Todos los enlaces de presupuesto se arman en un solo lugar, así que el número y el mensaje nunca cambian entre páginas"
  - "La publicación falla si queda texto de ejemplo o un enlace de WhatsApp armado a mano"
  - "Pruebas de accesibilidad en el navegador escritas antes del código, y pruebas de contraste de los colores de la marca"
screens:
  - file: "../../../assets/work/aba-uniformes/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/aba-uniformes/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla."
  - file: "../../../assets/work/aba-uniformes/04-scroll.webp"
    caption: "Página de inicio, cuarta pantalla."
  - file: "../../../assets/work/aba-uniformes/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Un fabricante de uniformes quería un sitio de verdad en lugar de una sola landing page en WordPress. El objetivo es uno: que el visitante pida presupuesto por WhatsApp. No hay tienda, ni inicio de sesión, ni formulario de contacto.

## Lo que hice
Hice el sitio solo, en Astro.

- Las páginas: inicio, catálogo de uniformes filtrado por rubro, una página para cada modelo, portafolio con carrusel y galería de fotos, quiénes somos, contacto, política de privacidad y página de error.
- El contenido del cliente (modelos, portafolio, testimonios) en archivos de datos que se verifican automáticamente. Se pueden cambiar textos y modelos sin tocar el diseño.
- Un único archivo con el nombre de la empresa, los contactos y los horarios, y una única función que arma todos los enlaces de presupuesto con el mensaje ya escrito.
- Un pequeño script que lleva los enlaces de la página vieja a las páginas nuevas sin perder los parámetros de campaña.
- Los colores de la marca definidos en un solo lugar, con pruebas que garantizan que el texto siga siendo legible sobre ellos.

## Decisiones
**Páginas listas, y JavaScript solo donde hace falta.** Las páginas se generan listas al publicar, y solo las partes en las que se hace clic cargan código. El sitio queda liviano y funciona con una regla de seguridad que prohíbe cualquier script externo.

**El build frena los errores de contenido.** Si queda texto de ejemplo o aparece un enlace de WhatsApp que no pasó por la función central, la publicación falla. Otra verificación revisa el mapa del sitio y las redirecciones.

**Pruebas antes del código.** Escribí las pruebas en el navegador, incluidas las de accesibilidad, a partir de cada requisito y antes de la implementación.

**Nada de terceros.** Las fuentes van con el sitio, así que la página no hace ninguna solicitud a otros servidores, y el hosting envía los encabezados de seguridad.

## Dónde está hoy
En desarrollo.

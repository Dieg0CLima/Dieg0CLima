---
title: "Sitio web de ABA Uniformes"
slug: "aba-uniformes"
locale: "es"
category: "Websites"
summary: "Un sitio catálogo estático de varias páginas para un fabricante de uniformes, que convierte visitantes en solicitudes de cotización por WhatsApp."
role: "Desarrollador único"
period: "2026-10 – 2026-10"
client: "ABA Uniformes"
status: "En desarrollo"
stack: ["Astro", "TypeScript", "Tailwind CSS 4", "React (islands)", "Playwright", "axe-core", "Vitest", "Vercel"]
featured: false
order: 12
cover: "../../../assets/work/aba-uniformes/01-hero.webp"
highlights:
  - "Sitio estático en Astro con React usado solo para islas interactivas"
  - "Catálogo, páginas de modelos y portafolio construidos a partir de contenido JSON validado por esquemas"
  - "Cada enlace de cotización lo arma un único helper que prellena un mensaje de WhatsApp"
  - "Pruebas end-to-end con Playwright + axe, pruebas de contraste sobre los design tokens"
  - "Verificaciones de release para placeholders y SEO; CSP estricta y headers de seguridad"
screens:
  - file: "../../../assets/work/aba-uniformes/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/aba-uniformes/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla"
  - file: "../../../assets/work/aba-uniformes/04-scroll.webp"
    caption: "Página de inicio, cuarta pantalla"
  - file: "../../../assets/work/aba-uniformes/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Un fabricante de uniformes quería un sitio web propiamente dicho para reemplazar una única landing page en WordPress. El único objetivo de negocio es lograr que los visitantes pidan una cotización por WhatsApp. No hay tienda, login, backend ni formulario de contacto.

## Qué construí
- Un sitio estático de varias páginas: inicio, un catálogo de uniformes filtrado por segmento, una página de detalle por modelo, un portafolio con carrusel, carpetas y visor de imágenes, además de páginas de quiénes somos, contacto, política de privacidad (LGPD) y 404.
- Colecciones de contenido en JSON (modelos, portafolio, testimonios) validadas por esquemas, para que el contenido del cliente pueda cambiar sin tocar componentes.
- Un único archivo de configuración para el nombre del negocio, contactos y horarios, y un helper `buildWhatsAppUrl` que arma cada enlace de cotización con un mensaje prellenado.
- Un pequeño script que redirige las anclas de la página anterior (como `#modelos`) a las nuevas rutas y conserva query strings como las etiquetas UTM.
- Design tokens limitados a los colores de la marca, con pruebas unitarias que verifican las relaciones de contraste entre texto y fondo.

## Decisiones clave
**Astro con React solo como islas.** Las páginas y los layouts son `.astro` y se entregan como HTML plano. React se carga solo donde un componente necesita interacción, lo que mantiene el JavaScript pequeño y permite que el sitio funcione bajo una política estricta `script-src 'self'`.

**Barandas en el build.** Un escaneo de placeholders hace fallar un build de release si queda contenido de ejemplo o un enlace de WhatsApp que no fue armado por el helper. Una verificación de SEO valida robots, sitemap y redirecciones en la salida.

**Las pruebas como especificación.** Las pruebas de Playwright, incluidas las verificaciones de accesibilidad con axe, se escribieron por requisito antes de la implementación, junto con pruebas unitarias en Vitest para los helpers puros.

**Fuentes autoalojadas y una CSP cerrada.** Las fuentes van empaquetadas, así que la página no hace solicitudes a terceros. `vercel.json` define la CSP, `nosniff`, una política de referrer y una política de permisos.

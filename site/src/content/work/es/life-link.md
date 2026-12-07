---
title: "Sitio web de Life Link"
slug: "life-link"
locale: "es"
category: "Websites"
summary: "La landing page institucional de una consultora de software e integración, con un design system documentado y un formulario de contacto respaldado por Resend."
role: "Desarrollador único, interno"
period: "2026-03 – 2026-03"
client: "Life Link (empleador)"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS 4", "Reka UI", "VueUse", "Resend"]
featured: false
order: 13
cover: "../../../assets/work/life-link/01-hero.webp"
highlights:
  - "Landing de una sola página construida con componentes reutilizables de secciones y de UI kit"
  - "Design tokens y patrones de secciones documentados en el repo"
  - "Formulario de contacto enviado desde el servidor a través de Resend, con validación y un honeypot"
  - "Composable de SEO por página y datos de Organization de schema.org"
screens:
  - file: "../../../assets/work/life-link/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/life-link/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla"
  - file: "../../../assets/work/life-link/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla"
  - file: "../../../assets/work/life-link/04-scroll.webp"
    caption: "Página de inicio, cuarta pantalla"
  - file: "../../../assets/work/life-link/05-scroll.webp"
    caption: "Página de inicio, más abajo"
  - file: "../../../assets/work/life-link/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Life Link, la empresa en la que trabajo, construye plataformas digitales, automatización de procesos, integraciones de sistemas, infraestructura en la nube e IA aplicada para otras empresas. Necesitaba una landing page que presentara estos servicios, mostrara logos de socios y clientes y convirtiera visitantes en solicitudes de diagnóstico.

## Qué construí
- Una landing en Nuxt 4 con secciones de hero, quiénes somos, servicios, socios, clientes, llamada a la acción y contacto, además de un header y un footer compartidos.
- Un pequeño UI kit (Button, Card, Badge, Input, Section, SectionHeader, Container, LogoCarousel) sobre los tokens de tema de Tailwind 4, para que cada sección se arme con las mismas piezas.
- Un marquee de logos en CSS que se pausa al pasar el cursor.
- Animaciones de aparición al hacer scroll guiadas por un composable que usa la API IntersectionObserver.
- Un endpoint de contacto (`server/api/contact.post.ts`) que valida los campos y el formato del e-mail, descarta los envíos de bots mediante un campo honeypot oculto y envía el mensaje a través de la API de Resend, usando direcciones de remitente y destinatario de la configuración de runtime.
- Un composable `usePageSeo`, una configuración del head en `pt-BR` con plantilla de título e íconos, y datos de organización en JSON-LD en el footer.

## Decisiones clave
**Escribir primero el design system.** La carpeta `docs/` define los tokens de color semánticos, la escala tipográfica, el espaciado, los estados, la estructura de las secciones, la responsividad y las reglas de accesibilidad (anillos de foco visibles, contraste). Los componentes siguen esas reglas en lugar de estilos aislados.

**Enviar el e-mail desde el servidor.** El formulario hace POST a una ruta de servidor de Nuxt, así que la clave del proveedor de e-mail se queda en el servidor y el frontend solo ve el éxito o los errores de validación.

**Movimiento barato.** Los efectos de aparición usan IntersectionObserver y transiciones CSS en lugar de un runtime de animación pesado, en línea con las notas de rendimiento de las guías de UI/UX.

---
title: "Sitio web de Life Link"
slug: "life-link"
locale: "es"
category: "Websites"
summary: "El sitio de la empresa donde trabajo, una consultora de software e integración, armado sobre reglas visuales documentadas antes del código."
role: "Desarrollador único, interno"
period: "2026-03 – 2026-03"
client: "Life Link, donde trabajo"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS 4", "Reka UI", "VueUse", "Resend"]
featured: false
order: 13
cover: "../../../assets/work/life-link/01-hero.webp"
highlights:
  - "Reglas de color, tipografía, espaciado y accesibilidad escritas antes de los componentes"
  - "Un formulario de contacto que envía por el servidor, no expone la clave del servicio de correo y frena a los bots"
  - "Cada página con su propio título y descripción para Google, y los datos de la empresa informados a los buscadores"
screens:
  - file: "../../../assets/work/life-link/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/life-link/02-scroll.webp"
    caption: "Página de inicio, segunda pantalla."
  - file: "../../../assets/work/life-link/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla."
  - file: "../../../assets/work/life-link/04-scroll.webp"
    caption: "Página de inicio, cuarta pantalla."
  - file: "../../../assets/work/life-link/05-scroll.webp"
    caption: "Página de inicio, más abajo."
  - file: "../../../assets/work/life-link/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Life Link, la empresa donde trabajo, desarrolla plataformas digitales, automatización de procesos, integración de sistemas, infraestructura en la nube e IA aplicada para otras empresas. Necesitaba una página que presentara esos servicios, mostrara los logos de socios y clientes y llevara al visitante a pedir un diagnóstico.

## Lo que hice
Hice la página solo, en Nuxt 4.

- Las secciones de apertura, quiénes somos, servicios, socios, clientes, llamada a la acción y contacto, con encabezado y pie de página.
- Un pequeño kit de componentes reutilizables, para que cada sección se arme con las mismas piezas.
- Una franja de logos que se desplaza sola y se detiene cuando el mouse pasa por encima.
- Animaciones que se activan cuando cada sección aparece en pantalla.
- El formulario de contacto: revisa los campos y el correo, descarta envíos de bots con un campo oculto y manda el mensaje por Resend, un servicio de correo.
- El título y la descripción propios de cada página, y los datos de la empresa en un formato que los buscadores pueden leer.

## Decisiones
**Documentar primero las reglas visuales.** Antes de los componentes, escribí las reglas de color, tipografía, espaciado, estados, estructura de las secciones, tamaños de pantalla y accesibilidad, como el foco visible y el contraste. Los componentes siguen esas reglas en lugar de tener cada uno un estilo suelto.

**El correo sale por el servidor.** El formulario envía los datos al servidor del sitio, y es el servidor el que habla con el servicio de correo. La clave de ese servicio nunca llega al navegador.

**Animación liviana.** Las animaciones usan recursos del propio navegador, sin una biblioteca de animación pesada.

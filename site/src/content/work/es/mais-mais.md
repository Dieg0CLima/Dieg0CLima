---
title: "Landing page de Mais Mais"
slug: "mais-mais"
locale: "es"
category: "Websites"
summary: "Un prototipo de landing page para la marca de un proveedor de internet regional, con selector de ciudad, tarjetas de planes y un carrusel hero animado."
role: "Desarrollador único"
period: "2025-05 – 2025-05"
client: "Mais Mais"
status: "Prototipo"
stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Pinia", "GSAP (ScrollTrigger)", "Lucide icons"]
featured: false
order: 15
cover: "../../../assets/work/mais-mais/01-hero.webp"
highlights:
  - "Carrusel hero con un botón de play/pausa con progreso circular"
  - "Selector de ciudad en la navbar respaldado por un store de Pinia"
  - "Layout infinito guiado por el scroll, animado con GSAP ScrollTrigger"
  - "Sección de planes básico, turbo y empresarial"
screens:
  - file: "../../../assets/work/mais-mais/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/mais-mais/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla"
  - file: "../../../assets/work/mais-mais/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Mais Mais es una marca de proveedor de internet que atiende algunas ciudades de una misma región. Su posicionamiento combina conectividad con estilo de vida, y el texto promociona un Wi-Fi rápido y estable con personalidad. La landing page presenta la marca, lista sus planes y dirige a los visitantes al contacto, al área de clientes y a la contratación.

## Qué construí
- Una landing single-page en Nuxt 3 con secciones de navbar, hero, productos, quiénes somos y contacto.
- Un carrusel hero construido desde cero: los slides se intercambian como componentes dinámicos con una transición de fundido, bullets y botones de anterior/siguiente, y un botón de play/pausa con un anillo de progreso circular que avanza el slide cada siete segundos y se pausa al pasar el cursor.
- Un selector de ciudad en la navbar. La ciudad seleccionada vive en un pequeño store de Pinia, para que otras secciones puedan reaccionar más adelante a la ubicación del visitante.
- Una sección de scroll animada con GSAP ScrollTrigger, registrada mediante un plugin de Nuxt solo para el cliente.
- Un tema de Tailwind con los colores de la marca y fuentes autoalojadas.

## Decisiones clave
**Carrusel propio en lugar de una librería.** Swiper estaba instalado, pero el hero usa su propio componente pequeño para que el anillo de progreso, la pausa al pasar el cursor y el reinicio con la navegación manual funcionen en conjunto.

**La ubicación como estado compartido.** Mantener la ciudad en Pinia en lugar de en la navbar prepara la página para mostrar planes y ofertas por ciudad.

**Animación solo en el cliente.** GSAP se carga en un plugin `.client`, así que el renderizado en el servidor no toca APIs exclusivas del navegador.

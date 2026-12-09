---
title: "Landing page de Mais Mais"
slug: "mais-mais"
locale: "es"
category: "Websites"
summary: "Prototipo de la página de presentación de la marca de un proveedor de internet regional, con selector de ciudad, planes y un carrusel animado en la apertura."
role: "Desarrollador único"
period: "2025-05 – 2025-05"
client: "Mais Mais"
status: "Prototipo"
stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind CSS", "Pinia", "GSAP (ScrollTrigger)", "Lucide icons"]
featured: false
order: 15
cover: "../../../assets/work/mais-mais/01-hero.webp"
highlights:
  - "Carrusel en la apertura con botón de pausa y un anillo que muestra cuánto falta para la siguiente diapositiva"
  - "La ciudad elegida en el menú queda guardada para que otras secciones puedan usarla más adelante"
  - "Animaciones que acompañan el desplazamiento de la página"
screens:
  - file: "../../../assets/work/mais-mais/01-hero.webp"
    caption: "Página de inicio, primera pantalla en escritorio."
  - file: "../../../assets/work/mais-mais/03-scroll.webp"
    caption: "Página de inicio, tercera pantalla."
  - file: "../../../assets/work/mais-mais/10-mobile.webp"
    caption: "La misma página en un teléfono."
    mobile: true
---
## Contexto
Mais Mais es una marca de proveedor de internet que atiende algunas ciudades de una misma región. La marca mezcla internet con estilo de vida, y su texto vende un Wi-Fi rápido y estable con personalidad. La página presenta la marca, muestra los planes (básico, turbo y empresarial) y lleva al visitante al contacto, al área de clientes y a la contratación.

## Lo que hice
Hice el prototipo solo, en Nuxt 3.

- Una página única con menú y secciones de apertura, productos, quiénes somos y contacto.
- El carrusel de la apertura, hecho desde cero: cambio de diapositivas con transición suave, indicadores, botones de anterior y siguiente, y un botón de pausa con un anillo que avanza cada siete segundos y se detiene cuando el mouse pasa por encima.
- El selector de ciudad en el menú, guardado en un lugar común para que otras secciones puedan usarlo.
- Una sección animada que acompaña el desplazamiento.
- Los colores de la marca, con las fuentes incluidas en el sitio.

## Decisiones
**Un carrusel propio.** Elegí un componente pequeño propio en lugar de una biblioteca de carrusel, para que el anillo de progreso, la pausa con el mouse y el reinicio al navegar manualmente funcionaran juntos.

**La ciudad en un lugar común.** La ciudad elegida no queda atada al menú. Se guarda donde las otras secciones pueden leerla, para que la página pueda mostrar planes y ofertas por ciudad.

**Animación cargada solo en el navegador.** La página se arma en el servidor sin la biblioteca de animación, que solo se carga cuando la página llega al navegador del visitante.

## Dónde está hoy
Es un prototipo.

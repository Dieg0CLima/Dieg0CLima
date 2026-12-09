---
title: "Questbound"
slug: "questbound"
locale: "es"
category: "Side projects"
summary: "Una mesa virtual de rol para computadora que funciona sin internet y en la que cada sistema de juego es una extensión."
role: "Desarrollador único"
period: "2026-06 – present"
status: "En desarrollo"
stack: ["Rust", "Tauri 2", "Vue 3", "TypeScript", "SQLite", "QuickJS (rquickjs)", "PixiJS", "Tokio / WebSockets", "JSON Schema", "Vitest"]
featured: true
order: 16
cover: "../../../assets/work/questbound/01-home.webp"
highlights:
  - "Una extensión solo accede a lo que el usuario autorizó al activarla"
  - "Cada campaña es un archivo propio, fácil de copiar, respaldar y llevar a otra computadora"
  - "Tormenta20 y Cairn ya funcionan como módulos de sistema, con sus propias hojas y reglas"
screens:
  - file: "../../../assets/work/questbound/01-home.webp"
    caption: "Inicio: retomar la última campaña, tareas pendientes, campañas."
  - file: "../../../assets/work/questbound/02-campaign-overview.webp"
    caption: "Vista general de la campaña."
  - file: "../../../assets/work/questbound/03-scene-board.webp"
    caption: "Editor de escenas: cuadrícula, fichas en el mapa y niebla de guerra."
  - file: "../../../assets/work/questbound/04-scene.webp"
    caption: "Una escena durante el juego."
  - file: "../../../assets/work/questbound/05-character-wizard.webp"
    caption: "Creación de personaje, guiada por el módulo del sistema de juego."
  - file: "../../../assets/work/questbound/06-character-sheet.webp"
    caption: "Hoja de personaje."
  - file: "../../../assets/work/questbound/07-mods.webp"
    caption: "Extensiones: los sistemas de juego también son extensiones."
  - file: "../../../assets/work/questbound/08-light-theme.webp"
    caption: "Tema claro."
  - file: "../../../assets/work/questbound/09-high-contrast.webp"
    caption: "Tema de alto contraste."
  - file: "../../../assets/work/questbound/10-mobile-overview.webp"
    caption: "Diseño angosto."
    mobile: true
  - file: "../../../assets/work/questbound/11-mobile-scene.webp"
    caption: "Una escena en un diseño angosto."
    mobile: true
---
## Contexto
Questbound es un proyecto personal. La idea vino de un amigo, y el desarrollo es mío. En un juego de rol de mesa, un grupo juega junto una historia: el director de juego conduce la narración, y cada jugador interpreta a un personaje, siguiendo las reglas de un sistema de juego. Questbound es una mesa virtual, un programa que lleva esa mesa a la computadora. El director de juego abre una sesión, los jugadores se unen y todos comparten las escenas con su mapa y sus fichas, las hojas de personaje, las notas de la campaña y el chat.

Las mesas virtuales que existen suelen ir hacia uno de dos lados. O dejan casi todo en manos de extensiones de la comunidad, que corren con poco control sobre lo que pueden hacer, o traen un único sistema de juego fijo en el código. La propuesta es un punto intermedio: un núcleo pequeño y estable donde cada sistema de juego sea solo un módulo, y donde una extensión de terceros no pueda leer ni cambiar nada a lo que no se le dio acceso. También hay algunas reglas desde el principio. La aplicación tiene que funcionar sin internet y sin ninguna extensión instalada, los datos de la campaña son del usuario y se van con él, y tiene que andar bien en una computadora modesta.

## Lo que hice
Hago todo yo: el núcleo en Rust, la interfaz en Vue 3 y la aplicación de escritorio en Tauri.

- La biblioteca de campañas: crear, abrir, archivar, clonar, respaldar y exportar.
- Hojas de personaje definidas por los módulos, con valores calculados, reglas de validación y un asistente de creación de personajes.
- El sistema de extensiones, con una biblioteca que instala módulos desde un archivo o una dirección web. La aplicación verifica que el archivo descargado no haya sido alterado, y cada campaña activa y autoriza sus propios módulos.
- El juego en red local: la computadora del director manda y aplica las reglas de quién puede mover cada ficha y qué puede hacer solo el director.
- Escenas en 2D con niebla de guerra, la parte del mapa que los jugadores todavía no descubrieron.
- Dos sistemas de juego como módulos separados: Cairn, un juego de rol de reglas breves, y Tormenta20, un juego de rol brasileño, este último con 14 clases, 17 razas, atributos por compra de puntos y un asistente de creación.

## Decisiones
**Las extensiones solo hacen lo que el usuario permitió.** Una extensión declara lo que necesita, pero pedir no da acceso a nada. El usuario la autoriza al activarla, y cada llamada que hace se compara con ese permiso. La aplicación sabe qué extensión hizo cada llamada, así que una extensión no puede hacerse pasar por otra para obtener más acceso.

**Campañas fáciles de respaldar y llevar.** Cada campaña tiene su propia base de datos, guardada fuera de la carpeta del programa. Eso facilita los respaldos y el cambio de computadora, y reinstalar la aplicación nunca borra una campaña.

**Lo que está oculto no llega a los jugadores.** Antes de enviar la imagen de una escena a los jugadores, la computadora del director pinta de negro lo que todavía está oculto. Si por algún motivo no puede pintarla, no envía la imagen. Enviar el mapa original revelaría todo.

**Las dos mitades de la aplicación no se desencuentran.** Las dos partes de la aplicación, el núcleo en Rust y la interfaz en TypeScript, están escritas en lenguajes distintos. Los mensajes que intercambian siguen un formato descrito en un único archivo, y una verificación automática avisa cuando alguno de los lados se aparta de él. Así, un cambio de un lado no rompe el otro sin que nadie lo note.

**Invitaciones que vencen.** El enlace de invitación a una sesión vence y se puede revocar. Revocar una invitación desconecta a quien entró con ella.

## Dónde está hoy
En desarrollo y, por ahora, solo con pruebas internas. Los dos sistemas de juego ya funcionan como módulos, y el juego en red local ya corre con invitaciones. El plan es lanzarlo.

---
title: "CIOCIRCLE"
slug: "ciocircle"
locale: "es"
category: "Websites"
summary: "Sitio web, área de miembros y panel de administración de una asociación de líderes de TI, donde el equipo crea sus propios formularios y controla el ingreso a los eventos con entradas en código QR."
role: "Desarrollador único"
period: "2026-03 – 2026-12"
client: "CIOCIRCLE"
status: "En desarrollo"
stack: ["Nuxt 4", "Vue 3", "TypeScript", "Nuxt UI", "IBM Carbon (web components)", "Ruby on Rails 8.1", "PostgreSQL", "Devise + JWT", "Active Storage / S3", "Kamal"]
featured: true
order: 10
cover: "../../../assets/work/ciocircle/01-home.webp"
highlights:
  - "El equipo crea formularios nuevos de inscripción, postulación y encuesta sin necesitar a un programador"
  - "Inicio de sesión sin contraseña, con un código enviado por correo"
  - "Entradas en código QR con firma digital y sin ningún dato personal adentro"
screens:
  - file: "../../../assets/work/ciocircle/01-home.webp"
    caption: "Inicio del sitio público."
  - file: "../../../assets/work/ciocircle/02-about.webp"
    caption: "Quiénes somos."
  - file: "../../../assets/work/ciocircle/03-events.webp"
    caption: "Eventos."
  - file: "../../../assets/work/ciocircle/04-event-calendar.webp"
    caption: "Calendario de eventos."
  - file: "../../../assets/work/ciocircle/05-journey.webp"
    caption: "Jornada anual de eventos."
  - file: "../../../assets/work/ciocircle/09-join.webp"
    caption: "Solicitud de membresía, con el consentimiento que exige la ley brasileña de protección de datos (LGPD)."
  - file: "../../../assets/work/ciocircle/11-admin.webp"
    caption: "Panel de administración."
  - file: "../../../assets/work/ciocircle/12-admin-events.webp"
    caption: "Administración: eventos."
  - file: "../../../assets/work/ciocircle/13-admin-surveys.webp"
    caption: "Administración: encuestas."
  - file: "../../../assets/work/ciocircle/14-admin-members.webp"
    caption: "Administración: solicitudes de membresía."
  - file: "../../../assets/work/ciocircle/15-admin-messages.webp"
    caption: "Administración: mensajes del formulario de contacto."
  - file: "../../../assets/work/ciocircle/10-login.webp"
    caption: "Inicio de sesión del área de miembros."
---
## Contexto
CIOCIRCLE es una asociación de líderes de TI en Brasil. Necesitaba un sitio web y un lugar para llevar su día a día: eventos y jornadas anuales, solicitudes de membresía, galerías de fotos, encuestas y pedidos de kit de prensa. El proyecto tiene un sitio público, un área para los miembros y un panel donde el equipo publica contenido y atiende lo que llega. Encima de eso se está construyendo el Hub, un área nueva para iniciativas, organizaciones, invitados y entradas.

Casi todo en la asociación pasa por formularios, y los formularios cambian todo el tiempo: postulaciones, inscripciones a eventos, evaluaciones, encuestas. Programar cada uno a mano no iba a seguir ese ritmo. El Hub subió la exigencia en seguridad y datos personales: inicio de sesión sin contraseña, varios perfiles de miembro con accesos distintos, entradas imposibles de falsificar y reglas para guardar, anonimizar y borrar los datos de los invitados, como pide la LGPD, la ley brasileña de protección de datos. Y nada de eso podía tocar el sitio público, que estaba cerrado a cambios mientras se construía el Hub.

## Lo que hice
Hago el proyecto solo, del servidor a las pantallas.

- El sitio público en Nuxt 4: quiénes somos, servicios, convenios, eventos con calendario, jornadas, galerías, encuestas, contacto, kit de prensa y solicitud de membresía.
- El panel de administración para eventos e inscripciones, galerías y fotos, jornadas, plantillas de formularios, encuestas y respuestas, usuarios y mensajes.
- Los formularios armados a partir de plantillas guardadas en el servidor, con varios pasos y barra de progreso.
- El servidor en Ruby on Rails, con áreas separadas para el público, el inicio de sesión y la administración.
- El inicio de sesión con un código enviado por correo. El código nunca queda escrito en una cola ni en un log, y los intentos están limitados.
- Las funciones del Hub: registro de miembros y perfiles, organizaciones, iniciativas, invitaciones, entradas en código QR y registro de ingreso en la puerta.
- Un registro de quién hizo qué, y tareas automáticas que borran los datos de los invitados cuando vence el plazo de conservación.
- Una demo del sitio completo que abre sin servidor, con datos de mentira.

## Decisiones
**Un formulario es un dato, no una página.** Inscripción, evaluación, postulación y encuesta son plantillas con secciones y campos guardadas en el servidor. El equipo crea un formulario nuevo desde el panel y el sitio muestra cualquiera de ellos de la misma manera. No hace falta publicar una versión nueva.

**Sacar las contraseñas.** Elegí que se entre solo con un código de seis dígitos enviado por correo. Hay un único contador de intentos por correo, reservado antes de comparar el código, así que dos intentos simultáneos no pueden saltarse el límite. Así, nadie puede usar el inicio de sesión para averiguar si un correo está registrado.

**El diseño nuevo solo en el área nueva.** El Hub usa IBM Carbon, el conjunto de componentes de interfaz de IBM. El sitio público y el panel siguen con lo que ya tenían. Así el cambio queda en las pantallas nuevas y el sitio existente no se toca.

**Entradas firmadas y sin datos personales.** El código QR de la entrada lleva una firma digital, así que no se puede fabricar una entrada falsa, y no incluye nombre, correo ni documento. Toda entrada inválida recibe el mismo mensaje genérico, y las claves de firma se pueden cambiar reemitiendo todas las entradas de una vez.

## Dónde está hoy
En desarrollo. El sitio público, el área de miembros y el panel están construidos, y el Hub se está construyendo sobre ellos.

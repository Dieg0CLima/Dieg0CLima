---
title: "DNS gestionado para proveedores"
slug: "dns-for-isps"
locale: "es"
category: "Dashboards & platforms"
summary: "DNS vendido a proveedores de internet como un producto listo: cada proveedor corre su propio servidor, y una central se encarga de las licencias y las listas de bloqueo de todos."
role: "Desarrollador único"
period: "2025-11 – 2026-10"
client: "Una consultora de redes"
stack: ["Ruby on Rails", "FastAPI", "Vue 3", "PrimeVue", "Go", "Knot Resolver", "Knot DNS", "PostgreSQL", "Sidekiq", "Docker"]
featured: false
order: 11
highlights:
  - "Cada instalación le demuestra a la central que tiene una licencia válida, y cada decisión sobre la licencia queda registrada"
  - "El panel de cada servidor muestra solo lo que ese servidor sabe hacer"
  - "Solo un pequeño agente, con una lista cerrada de comandos, puede tocar el servidor de DNS"
screens: []
---
## Contexto
El DNS es el directorio de internet: traduce un nombre, como la dirección de un sitio, al número del servidor que responde por él. Todo proveedor de internet necesita servidores de DNS. Algunos responden las consultas de sus propios abonados; otros guardan los nombres del propio proveedor.

Una consultora de redes vende este DNS a proveedores regionales como un producto listo. Cada proveedor corre uno o más servidores en su propia red, y la consultora administra desde un solo lugar las licencias, las reglas de los servidores y las listas de bloqueo de dominios de todos sus clientes. Esas listas se aplican en el propio DNS, en un formato llamado RPZ.

## Lo que hice
Construí solo las dos capas de gestión: la central, que usa la consultora, y la local, que corre en cada proveedor. Las consultas de DNS las responde Knot, un software libre; el resto es mío:

- La central, en Ruby on Rails: clientes, usuarios, licencias, instalaciones, configuración de los servidores y catálogo de listas de bloqueo, con tareas automáticas que sincronizan esas listas.
- El licenciamiento: cuando una instalación se conecta, la central revisa si la licencia está activa, en período de gracia, suspendida, revocada o vencida, si se respeta el límite de instalaciones y si la máquina es la misma, con una comparación por puntaje que tolera pequeñas diferencias. Cada decisión queda registrada.
- El panel de la central, en Vue 3.
- La API local, en Python, que corre en cada servidor del proveedor: primera instalación, inicio de sesión local, aplicación y verificación de la configuración del DNS, listas de bloqueo, métricas y la gestión de los nombres propios del proveedor, incluida la copia segura entre servidores y la firma digital del DNS (DNSSEC) con cambio periódico de claves.
- El panel local, con un formulario para la configuración del DNS, un editor de texto para quien prefiere escribirla a mano, la comparación entre versiones y gráficos.
- El agente local, en Go, y un instalador de un solo archivo que instala, revisa, actualiza, hace y restaura respaldos, vuelve a la versión anterior y desinstala.

## Decisiones
**El servidor de DNS queda detrás de un agente.** La API local nunca toca el DNS directamente. Le pide a un agente pequeño, que solo puede reiniciar los servicios y ejecutar comandos de una lista cerrada. Aunque la API local tuviera una falla, no podría hacer en el servidor nada más que reiniciar los servicios y ejecutar los comandos de la lista.

**Un solo panel para servidores en versiones distintas.** Cada servidor informa las funciones que tiene, y el panel muestra solo las pantallas que corresponden, sin necesidad de saber qué versión del sistema tiene instalada cada proveedor.

**Una licencia atada a la máquina, pero con tolerancia.** La central compara la máquina con la registrada usando un puntaje, no una coincidencia exacta, así que una pequeña diferencia no tumba la licencia.

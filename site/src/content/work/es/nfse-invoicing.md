---
title: "Plataforma de facturación NFS-e"
slug: "nfse-invoicing"
locale: "es"
category: "Business platforms"
summary: "Emite las facturas de servicios de una empresa brasileña a partir de los datos que ya tiene, como su sistema de gestión u hojas de cálculo, y revisa cada una antes de enviarla al sistema fiscal."
role: "Desarrollador único"
period: "2026-06 – present"
client: "MCD Telecom"
status: "En desarrollo"
stack: ["Ruby on Rails", "PostgreSQL", "Solid Queue", "Savon (SOAP)", "Nokogiri / XSD validation", "Vue 3", "TypeScript", "Pinia", "Docker", "Caddy"]
featured: true
order: 8
highlights:
  - "Señala los campos obligatorios que faltan antes del envío, y no después del rechazo del sistema fiscal"
  - "Se conecta con sistemas de facturación municipales y con el sistema nacional de NFS-e de Brasil"
  - "El sistema de gestión del proveedor puede pedir facturas por su cuenta, con una clave de acceso propia y limitada"
screens: []
---
## Contexto
En Brasil, quien vende un servicio emite una factura electrónica de servicios, la NFS-e, por cada cobro. Un proveedor de internet, por ejemplo, emite una por cada mensualidad. La factura va al sistema del municipio o al sistema nacional de NFS-e, y cada uno tiene su propio formato y sus propias reglas. Esta plataforma está entre los datos de cobro de la empresa y esos sistemas: el operador configura de dónde vienen los datos, los revisa y manda emitir.

El punto de partida era un servicio en Ruby on Rails atado a un solo sistema de facturación municipal. Sumar otra empresa, el sistema nacional o un tipo nuevo de factura habría obligado a tocar varias partes del código. Y había un problema cotidiano: los datos de las facturas venían de lugares distintos (el sistema de gestión del proveedor, una base de datos, hojas de cálculo), y un campo obligatorio vacío recién aparecía cuando el sistema fiscal rechazaba la factura. Para entonces ya era tarde para que el operador corrigiera la configuración.

## Lo que hice
Reorganicé el servicio y construí lo que faltaba, del servidor a las pantallas.

- La emisión, consulta y cancelación de facturas por lotes, con una configuración separada para cada empresa atendida: certificado digital, credenciales y reglas fiscales.
- La conexión con Ginfes, un sistema de facturación que usan muchos municipios brasileños, y con el sistema nacional de NFS-e. Cada factura se valida contra el formato oficial antes del envío.
- Las automatizaciones: el operador elige la fuente (una consulta a la base de datos, una hoja de cálculo, una lista manual o el sistema de gestión), indica qué columna corresponde a cada campo de la factura y ve una vista previa antes de emitir. Después, el lote corre solo: busca los datos, los revisa, los envía y consulta el resultado.
- Un verificador que lista, antes del envío, los campos obligatorios que la configuración deja vacíos.
- Una entrada para que el sistema de gestión del proveedor, HubSoft, pida facturas por su cuenta.
- El panel web en Vue 3 y un instalador de un solo archivo que instala, revisa, actualiza, vuelve a la versión anterior, hace y restaura respaldos y desinstala.

## Decisiones
**Reorganizar sin reescribir todo.** El servicio ya estaba en uso, así que elegí no reescribirlo de una vez. Primero puse el envío anterior dentro de la estructura nueva, funcionando como antes. Después reemplacé las partes una por una, empezando por el envío, la consulta y la cancelación.

**Un tipo nuevo de factura no toca las integraciones.** El sistema primero determina qué tipo de documento está emitiendo y recién entonces elige a qué sistema fiscal va. En la práctica, aceptar un tipo nuevo de factura no obliga a modificar las integraciones con los sistemas fiscales.

**Fuentes de datos registradas en pantalla.** El operador elige de dónde vienen los datos. Las bases de datos, las hojas de cálculo y el sistema de gestión se registran como fuentes, con una prueba de conexión. Las credenciales se guardan cifradas: se aceptan al registrarlas y nunca se vuelven a mostrar.

**Una clave propia para cada integración.** La clave que usa el sistema de gestión vale solo para una empresa y un entorno. El sistema guarda solo una versión codificada de la clave, que no se puede revertir, así que ni quien acceda a la base de datos puede leerla. La clave limita los intentos fallidos y, cuando se reemplaza, la anterior sigue funcionando 7 días para que la integración no se corte en medio del cambio.

## Dónde está hoy
En desarrollo, hecho para MCD Telecom.

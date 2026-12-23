---
lang: es
title: PROXIMA
order: 0
area: commerce
status: launch
group: project
featured: true
category: "Software para comercios"
tagline: "Un sistema de ventas que se entiende solo, con una tienda web hecha como las caras."
description: "PROXIMA le da a un negocio peruano su tienda web, su caja, su inventario y sus boletas electrónicas en un solo sistema. Está pensado para usarse sin capacitación y para hacer por el dueño todo el trabajo que pueda."
stack: [FastAPI, PostgreSQL, Astro, TypeScript, Tauri]
cover: proxima-catalog
media: [proxima-pos, proxima-store, proxima-receipt, proxima-today, proxima-ask, proxima-whatsapp]
links:
- { name: proxima.pe, url: "https://proxima.pe/" }
- { name: "Tienda de ejemplo", url: "https://celulares.proxima.pe/" }
facts:
- { label: Rol, value: "Fundador · ingeniería y producto" }
- { label: Para, value: "Negocios en Perú" }
- { label: Planes, value: "Gratis · Emprende S/ 69 al mes" }
- { label: Caja, value: "Windows y Mac" }
origin:
- "Los sistemas de ventas que conozco son muy difíciles de entender. Tienen miles de opciones y dependen de capacitaciones y soporte. Al final, el negocio los usa para vender y emitir comprobantes a SUNAT, y casi nada más."
- "Yo quería lo contrario: que PROXIMA fuera como un amigo que te resuelve las cosas. Que un negocio pueda empezar solo, sin llamar a nadie para que le explique, y que el sistema haga el trabajo pesado."
- "Y que además le deje una tienda web bien hecha, como si hubiera pagado miles de dólares por ella."
problem:
- "Imagina una tienda de cómputo en una galería de Lima. Recibe pedidos por WhatsApp, cobra en el mostrador, lleva su stock en un Excel y emite las boletas en otro programa. Cada venta se anota varias veces, a mano."
- "La tienda web queda siempre para después. Una buena cuesta mucho, y hay que cargar cientos de productos uno por uno, con foto y descripción."
solution:
- "El dueño pega su lista de productos, aunque solo tenga los nombres. PROXIMA propone la foto y las especificaciones de cada uno, y él revisa antes de publicar su tienda."
- "Desde ahí todo está conectado. Si vende un teclado en el local, deja de estar disponible en la web, y la boleta sale de esa misma venta."
- "No tiene que aprenderse los menús. Escribe con sus palabras lo que necesita y PROXIMA lo lleva a la pantalla correcta. Y en «Hoy» ve qué falta atender y qué conviene reponer."
capabilities:
- name: "Tienda web"
  text: "Lista para vender en <code>tunegocio.proxima.pe</code> o en tu propio dominio, con un diseño según el rubro."
- name: "Caja para el local"
  text: "Se instala en Windows o Mac y sigue cobrando aunque se corte internet."
- name: "Boletas y facturas electrónicas"
  text: "Se emiten ante SUNAT desde la misma venta, igual que las guías de remisión."
- name: "El negocio desde WhatsApp"
  text: "Desde un menú en su WhatsApp, el dueño consulta cuánto vendió, qué stock le queda y qué pedidos tiene. También puede sumar stock."
- name: "Inventario en varios almacenes"
  text: "Todos los pedidos, vengan de la web, de WhatsApp o del local, llegan a una sola bandeja."
- name: "Un resumen de cada día"
  text: "La pantalla «Hoy» muestra lo vendido, lo que está pendiente y lo que conviene reponer."
diagrams:
- id: proxima-platform
  title: "Todo entra al mismo lugar"
  text: "La web, la caja y WhatsApp no tienen cada uno su copia del stock. Leen y escriben en el mismo sistema, y por eso los números coinciden."
- id: proxima-offline
  title: "Qué pasa si se corta internet"
  text: "La caja guarda la venta en la computadora y puede imprimir una constancia para el cliente. Cuando vuelve la conexión, la venta se envía sola y se emite la boleta."
architecture:
- name: "Un solo backend para todos los canales"
  text: "Reservar una unidad o cerrar un pedido se programa una sola vez. Si cambio una regla, cambia en la web, en la caja y en WhatsApp al mismo tiempo."
- name: "Los datos de cada negocio, separados"
  text: "Todos los comercios usan la misma plataforma, hecha con FastAPI y PostgreSQL, pero cada uno ve únicamente lo suyo."
- name: "La IA propone y el dueño decide"
  text: "La IA completa fichas de productos y entiende preguntas. Las cifras salen de las ventas registradas, y por WhatsApp nada cambia hasta que el dueño toca «Confirmar»."
verified:
- name: "Puedes usarla hoy"
  text: "El registro está abierto en <a href=\"https://proxima.pe/\">proxima.pe</a>. Hay un plan gratis y uno de S/ 69 al mes, sin comisión por venta."
- name: "Puedes recorrer una tienda"
  text: "<a href=\"https://celulares.proxima.pe/\">celulares.proxima.pe</a> es una tienda de ejemplo, con pedidos de demostración."
limits:
- "Está pensada solo para Perú: soles, SUNAT y ventas por WhatsApp."
- "La app para celular todavía está en desarrollo."
- "Las capturas muestran un negocio ficticio, Cómputo Andino."
---

En [La última unidad del inventario](/writing/shared-inventory/) explico con código qué pasa cuando dos personas intentan comprar el último producto al mismo tiempo.

---
lang: es
title: PROXIMA
order: 0
area: commerce
status: launch
group: project
featured: true
category: "Software para comercios"
tagline: "Para que una tienda peruana venda en su local y por internet con un solo sistema."
description: "Los sistemas de ventas que conozco tienen miles de opciones que nadie entiende. En PROXIMA pegas tu lista de productos, te propone las fotos y las fichas, tú las revisas y publicas tu tienda web."
stack: [FastAPI, PostgreSQL, Astro, TypeScript, Tauri]
cover: proxima-today
media: [proxima-catalog, proxima-store, proxima-pos, proxima-receipt, proxima-ask, proxima-whatsapp]
links:
- { name: proxima.pe, url: "https://proxima.pe/" }
- { name: "Tienda de ejemplo", url: "https://celulares.proxima.pe/" }
facts:
- { label: Rol, value: "Fundador · ingeniería y producto" }
- { label: Para, value: "Negocios en Perú" }
- { label: Planes, value: "Gratis · Emprende S/ 69 al mes" }
- { label: Caja, value: "Windows y Mac" }
origin:
- "He visto varios sistemas de ventas y casi todos son difíciles de entender. Tienen miles de opciones, necesitas que alguien te capacite y, al final, el negocio los usa solo para vender y mandar los comprobantes a SUNAT."
- "Yo quería que PROXIMA fuera como un amigo que te ayuda con el negocio. Que entres, lo uses y no tengas que llamar a nadie para que te explique. Y que de paso te deje una tienda web bien hecha, como si hubieras pagado miles de dólares por ella."
solution:
- "Empiezas pegando tu lista de productos, así tengas solo los nombres. PROXIMA le busca foto y especificaciones a cada uno y tú revisas antes de publicar."
- "Después, lo que vendes en el local se descuenta también en la web, y la boleta sale de esa misma venta. Si no sabes dónde está algo, lo escribes con tus palabras y te lleva a la pantalla."
capabilities:
- "Tu tienda queda en <code>tunegocio.proxima.pe</code> o en tu propio dominio."
- "La caja se instala en Windows o Mac y sigue cobrando aunque se vaya el internet."
- "Emite boletas, facturas y guías de remisión ante SUNAT."
- "Desde tu WhatsApp puedes ver cuánto vendiste, qué pedidos tienes y cuánto stock queda. También puedes sumar stock."
- "Puedes manejar varios almacenes, y todos los pedidos te llegan a una sola bandeja."
- "Al entrar ves lo que vendiste hoy, qué te falta atender y qué te conviene reponer."
diagrams:
- id: proxima-platform
  title: "La web, la caja y WhatsApp usan el mismo stock"
  text: "Si vendes algo en el local, la web ya lo sabe. No tienes que actualizar nada en otro lado."
- id: proxima-offline
  title: "Qué pasa si se va el internet"
  text: "La venta se guarda en la computadora y le puedes dar una constancia al cliente. Cuando vuelve la conexión, la venta se envía sola y recién ahí sale la boleta."
architecture:
- "Está hecho con FastAPI y PostgreSQL. La web, la caja y WhatsApp pasan por el mismo backend, así que si cambio una regla, cambia para los tres."
- "Todos los negocios usan la misma plataforma, pero cada uno ve solo sus datos."
- "La IA completa las fichas y entiende lo que preguntas. Los números salen de tus ventas registradas, y por WhatsApp nada se mueve hasta que tocas «Confirmar»."
verified:
- "El registro ya está abierto en <a href=\"https://proxima.pe/\">proxima.pe</a>. Hay un plan gratis y otro de S/ 69 al mes, y no cobramos comisión por venta."
- "Si quieres ver cómo queda una tienda, entra a <a href=\"https://celulares.proxima.pe/\">celulares.proxima.pe</a>. Es de ejemplo y sus pedidos son de prueba."
limits:
- "Por ahora es solo para Perú."
- "La app para celular todavía la estamos haciendo."
- "Cómputo Andino, el negocio de las capturas, no existe. Lo usamos de ejemplo."
---

En [La última unidad del inventario](/writing/shared-inventory/) cuento, con código, qué pasa cuando dos personas quieren comprar el último producto a la vez.

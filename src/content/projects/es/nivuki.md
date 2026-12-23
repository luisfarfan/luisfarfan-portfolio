---
lang: es
title: NIVUKI
order: 70
area: creation
status: prototype
group: project
category: "Mundos 3D interactivos"
tagline: "Un juego para lives de TikTok que la gente juega desde el chat."
description: "Quería probar cómo se hace un juego interactivo dentro de un live. Es un puesto de anticuchos: alguien pide en el chat, aparece un cliente en la cola y Vivi le cocina."
stack: [Three.js, TypeScript, Godot, GDScript]
cover: nivuki-demo
media: []
links: []
facts:
- { label: Formato, value: "Vertical, para transmisiones en vivo" }
- { label: Código, value: "Privado" }
origin:
- "Quería probar cómo se hace un juego interactivo dentro de un live de TikTok, y que la gente pudiera jugar escribiendo en el chat. NIVUKI es esa prueba."
solution:
- "En el video se ve La Brasita, un puesto de anticuchos. Cuando alguien pide en el chat, llega un cliente, hace su cola y espera mientras Vivi cocina."
- "Si nadie escribe, igual siguen llegando clientes, para que el live no se quede parado."
diagrams:
- id: nivuki-loop
  title: "Del chat al puesto"
  text: "Los pedidos pueden venir de TikTok, que todavía es experimental, o de un simulador que uso para probar."
architecture:
- "La cocina y el chat van por separado. Si se cae la conexión con TikTok, el puesto sigue funcionando."
- "El simulador repite siempre los mismos pedidos. Así corrijo algo y lo vuelvo a ver igual."
- "La Brasita está hecha con Three.js. También estoy probando otra cocina, Little Burger Club, en Godot."
limits:
- "Es un prototipo y el código no es público."
- "Lo del video es una simulación. Todavía no hay gente real jugando."
- "La conexión con TikTok es experimental."
---

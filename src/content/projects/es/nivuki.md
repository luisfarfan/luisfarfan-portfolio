---
lang: es
title: NIVUKI
order: 70
area: creation
status: prototype
group: project
category: "Mundos 3D interactivos"
tagline: "Un juego en 3D para lives de TikTok, donde el público participa escribiendo en el chat."
description: "NIVUKI es un experimento: un juego que ocurre dentro de un live de TikTok. Los personajes viven su propia rutina y, cuando alguien pide algo en el chat, sucede en la escena."
stack: [Three.js, TypeScript, Godot, GDScript]
cover: nivuki-demo
media: []
links: []
facts:
- { label: Formato, value: "Vertical, para transmisiones en vivo" }
- { label: Código, value: "Privado" }
origin:
- "Quería probar cómo se hace un juego interactivo dentro de un live de TikTok: que la gente no solo mire, sino que juegue desde el chat."
- "NIVUKI nació como esa prueba."
problem:
- "En una transmisión, el público escribe y casi nunca pasa nada. El mensaje sube por la pantalla y desaparece."
- "Los juegos que responden al chat tienen el problema contrario: cuando nadie escribe, se quedan quietos y aburren."
solution:
- "En La Brasita, el puesto de anticuchos del video, un pedido del chat se convierte en un cliente que llega, hace cola y espera mientras Vivi cocina."
- "Si nadie escribe, el puesto sigue funcionando. Llegan clientes, Vivi cocina y la fila avanza. El chat le suma vida a un mundo que ya la tiene."
diagrams:
- id: nivuki-loop
  title: "De un mensaje a la escena"
  text: "Los pedidos llegan desde TikTok, todavía de forma experimental, o desde un simulador que uso para ensayar. La escena los trata igual."
architecture:
- name: "El mundo y el chat van por separado"
  text: "La cocina, la cola y los clientes avanzan solos. El chat solo agrega pedidos, así que si se corta la conexión, la escena sigue."
- name: "Se puede ensayar"
  text: "El simulador repite siempre la misma secuencia de pedidos, y así puedo corregir un detalle y volver a verlo."
- name: "Dos pruebas distintas"
  text: "La Brasita está hecha con Three.js. Little Burger Club, otra cocina, la estoy explorando en Godot."
limits:
- "Es un prototipo y el código no es público."
- "El video muestra una simulación, sin público real."
- "La conexión con TikTok es experimental."
---

---
lang: es
title: NIVUKI
order: 70
area: creation
status: prototype
group: project
category: "Mundos 3D interactivos"
tagline: "Un juego para lives de TikTok que la gente juega desde el chat."
description: "Quería probar cómo se hace un juego interactivo dentro de un live. Es un puesto de anticuchos: la gente pide por el chat, aparece en la cola con su nombre y Vivi le cocina, le conversa y le agradece."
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
- "En el video se ve La Brasita, un puesto de anticuchos en una esquina. Escribes «me das dos salchipapas porfa», el juego entiende el pedido, apareces con tu nombre en la cola y Vivi te lo prepara. Cada plato se cocina distinto, en la parrilla, la freidora o la olla."
- "Vivi también lee los comentarios. Cada cierto rato escoge uno y le contesta con su propia voz, sabiendo qué está pasando en el puesto. Y si nadie escribe, igual siguen llegando clientes, para que el live no se quede parado."
capabilities:
- "Los likes y los votos cambian el ambiente. Puede atardecer, hacerse de noche o empezar a llover."
- "Hay un gato, Michi. Cuando entre todos le llenan la barra, la parrilla lanza una llamarada."
- "Quien apoya más pasa antes, pero uno de cada seis turnos es para el que lleva más tiempo esperando."
- "Siempre se ve en pantalla que Vivi es una IA."
- "Después del live, con un comando saca clips de los mejores momentos."
diagrams:
- id: nivuki-loop
  title: "Del chat al puesto"
  text: "Los pedidos pueden venir de TikTok, que todavía es experimental, o de un simulador que uso para probar."
architecture:
- "La cocina y el chat van por separado. Si se cae la conexión con TikTok o la IA no responde, el puesto sigue funcionando y Vivi usa frases que ya tiene."
- "Para probarlo sin gente hice un público simulado que entra, conversa, pide y se va. Puede ser una noche tranquila de cinco personas o una de más de mil, y hasta con trolls. Se puede repetir igual, así corrijo algo y lo vuelvo a ver."
- "La Brasita está hecha con Three.js. También estoy probando otra cocina, Little Burger Club, en Godot."
limits:
- "Es un prototipo y el código no es público."
- "Lo del video es una simulación. Todavía no hay gente real jugando."
- "La conexión con TikTok es experimental."
---

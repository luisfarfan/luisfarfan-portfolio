---
lang: es
title: FORMA
order: 60
area: creation
status: pre-alpha
group: project
category: "Diseño tipográfico"
tagline: "Le das la imagen de un alfabeto y te saca la tipografía."
description: "Quería letras propias para los banners de PROXIMA. El editor que quería usar era de pago y dibujar una letra desde cero me costaba mucho. Con FORMA parto de una imagen y saco una fuente que se instala."
stack: [Rust, MCP, SQLite, fontc]
media: [forma-sheet, forma-neon, forma-claude, forma-codex]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/forma" }
- { name: "Conectar un agente", url: "https://github.com/luisfarfan/forma/blob/main/docs/guides/connect-agents.md" }
facts:
- { label: Versión, value: "0.0.1" }
- { label: Licencia, value: "MIT o Apache-2.0" }
- { label: Funciones para agentes, value: "62" }
- { label: Editor gráfico, value: "Todavía no" }
origin:
- "El editor de tipografías que quería usar era de pago, y crear una letra desde cero me resultaba muy difícil."
- "Justo estábamos haciendo Creative Lab, la parte de PROXIMA que crea los banners de las tiendas. Yo quería que tuvieran letras propias, de esas que sorprenden, y no las mismas de siempre. Por eso hice FORMA."
solution:
- "Le pasas la imagen con el alfabeto y FORMA saca cada letra. Con esas mismas letras arma las tildes y los signos que faltan, y ajusta el espacio entre ellas."
- "Después las revisas una por una y dices cuáles quedan. Si alguna no te gusta, la corriges tú o se lo pides a Claude Code o a Codex. Si el agente quiere cambiar algo que acabas de tocar, FORMA no lo deja."
capabilities:
- "Exporta en TTF y WOFF2, para instalar la fuente o usarla en una web."
- "Encuentra errores del dibujo que a simple vista no se ven, como un trazo abierto o un punto repetido, y los corrige."
- "Ajusta solo el espacio entre cada par de letras, como la A y la V."
- "Con las letras que ya tiene la fuente arma signos como ×, °, ™ y º."
- "Un agente también puede dibujar letras desde cero."
- "Queda anotado quién hizo cada cambio y lo puedes deshacer."
diagrams:
- id: forma-image
  title: "De la imagen a la fuente"
  text: "FORMA hace lo repetitivo y para cuando te toca revisar."
- id: forma-engine
  title: "Tú y el agente usan lo mismo"
  text: "Los dos pasan por las mismas reglas, y ninguno se las puede saltar."
architecture:
- "Si algo necesita tu aprobación, el programa no lo hace hasta que se la das, por más que el agente insista."
- "El agente solo entra a las carpetas que le permites."
verified:
- "El 21 de diciembre de 2026 hice Forma Neon con tres imágenes. Tiene 119 caracteres, con la Ñ, tildes y números. Tomó 29 minutos, sin contar las imágenes, y no tuve que redibujar ninguna letra."
- "También les pedí a Claude Code y a Codex que dibujaran la H, la O, la n y la o desde cero. A los dos les salió."
- "Las tres fuentes pasaron las revisiones de OTS, HarfBuzz y fontspector."
limits:
- "Está recién empezando y tienes que compilarlo tú."
- "Todavía no tiene ventana. Se usa desde la terminal o con un agente."
- "Las fuentes variables siguen en desarrollo."
---

---
lang: es
title: Rumia
order: 80
area: lab
status: experimental
group: lab
category: "Conocimiento personal"
tagline: "Para encontrar todo eso que guardas en redes y nunca ves."
description: "Veía algo bueno en TikTok o Instagram, me lo mandaba a mi WhatsApp para otro día y nunca lo veía. A Rumia se lo mandas por Telegram y después lo buscas con tus palabras."
stack: [Python, Next.js, PostgreSQL, Whisper]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/rumia" }
facts:
- { label: Entrada, value: "Un bot de Telegram" }
origin:
- "Veía algo bueno en TikTok, Instagram o donde sea y me lo mandaba a mi propio WhatsApp para verlo otro día. Pero nunca lo veía. Se iban juntando los enlaces y después ya ni me acordaba de qué eran."
- "Hice Rumia para organizar todo eso que apuntaba y me olvidaba de ver."
solution:
- "Le mandas un enlace, un video, una imagen o una nota de voz por Telegram. Si es un video, saca lo que dicen y lo que sale escrito en pantalla. Si es un artículo, saca el texto."
- "Después buscas algo como «esa receta con palta» y te aparece, aunque el título no lo diga. Siempre guarda el enlace original."
capabilities:
- "Le puedes hacer una pregunta y te responde con lo que guardaste, diciéndote de dónde lo sacó."
- "Si guardas una noticia, una opinión o un tutorial, busca en la web si lo que dice es cierto."
- "Une lo que se relaciona. Si dos videos hablan de la misma herramienta, los ves conectados."
- "Cuando no pudo leer algo completo, lo marca y te dice por qué."
architecture:
- "Busca por significado, así que no tienes que acordarte de la palabra exacta. Funciona en español y en inglés."
- "De YouTube, TikTok y Vimeo procesa el video. De Instagram, X y Threads solo llega a leer la vista previa. Nunca te pide tu cuenta."
- "El resumen lo escribe una IA y se puede equivocar. Si vas a citar algo, mira la fuente."
limits:
- "Para usarla tienes que instalar y configurar varios servicios."
- "Guarda los PDF, pero todavía no los lee. Con Reddit no funciona."
---

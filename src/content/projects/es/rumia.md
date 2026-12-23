---
lang: es
title: Rumia
order: 80
area: lab
status: experimental
group: lab
category: "Conocimiento personal"
tagline: "Para volver a encontrar todo eso que guardas en redes y nunca vuelves a ver."
description: "Rumia es una memoria personal. Le envías enlaces, videos, imágenes o notas de voz por Telegram, extrae lo que dicen y te deja buscarlos después con tus propias palabras."
stack: [Python, Next.js, PostgreSQL, Whisper]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/rumia" }
facts:
- { label: Entrada, value: "Un bot de Telegram" }
origin:
- "Veía algo bueno en TikTok, Instagram u otra red y me lo mandaba a mi propio WhatsApp para verlo otro día. Ese otro día nunca llegaba."
- "Se me iban juntando enlaces que ya ni recordaba. Rumia nació para organizar todo eso que apuntaba y me olvidaba de ver."
problem:
- "Guardar es fácil. Lo difícil es volver. Semanas después recuerdas la idea, pero no dónde la viste, y en tu chat hay cien enlaces que no dicen qué tienen dentro."
solution:
- "Rumia lee el contenido por ti. De un video transcribe el audio y el texto que aparece en pantalla, y de un artículo saca el texto limpio. Después puedes buscar «esa receta con palta» y encontrarla aunque el título no lo mencione."
- "Cada resultado conserva el enlace original. El resumen lo escribe una IA, así que conviene revisar la fuente antes de citarlo."
architecture:
- name: "Un tratamiento para cada tipo de enlace"
  text: "De YouTube, TikTok y Vimeo procesa el video. De Instagram, X y Threads solo alcanza a leer la vista previa. Nunca te pide iniciar sesión."
- name: "Busca por significado"
  text: "Compara ideas y no palabras exactas, en español y en inglés."
limits:
- "Para usarla hay que instalar y configurar varios servicios."
- "Guarda los PDF, pero todavía no los lee. Reddit no funciona."
---

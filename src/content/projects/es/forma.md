---
lang: es
title: FORMA
order: 60
area: creation
status: pre-alpha
group: project
category: "Diseño tipográfico"
tagline: "Le das la imagen de un alfabeto y te devuelve una tipografía completa."
description: "FORMA es un editor libre para crear tipografías con ayuda de la IA. Convierte las letras de una imagen en una fuente que puedes instalar, y tú decides qué letras se quedan."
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
- "Justo en ese momento estábamos haciendo Creative Lab, la parte de PROXIMA que crea banners para las tiendas. Yo quería que tuvieran tipografías propias, de esas que sorprenden, y no las mismas que usa todo el mundo."
- "De ahí nació FORMA: poder imaginar un alfabeto, tenerlo en una imagen y convertirlo en una tipografía de verdad."
problem:
- "Puedes tener un alfabeto precioso en una imagen y no poder escribir ni una palabra con él. Para usarlo hay que redibujar cada letra, agregar tildes, números y signos, y ajustar el espacio entre ellas."
- "Es un trabajo largo, que pide experiencia y programas especializados. Por eso casi todos terminamos usando las mismas fuentes."
solution:
- "FORMA reconoce las letras de la imagen y las convierte en trazos editables. Después completa las tildes y los signos que faltan a partir de las letras que ya tiene, y ajusta el espacio."
- "Tú revisas letra por letra y apruebas o rechazas. También puedes pedirle a un agente como Claude Code o Codex que dibuje o corrija. Si intenta cambiar algo que tú acabas de tocar, FORMA lo detiene."
capabilities:
- name: "De imagen a letras"
  text: "Convierte la imagen de un alfabeto en letras que puedes editar."
- name: "Completa lo que falta"
  text: "Arma tildes y signos con el mismo estilo de las letras que ya tiene."
- name: "Tú apruebas cada letra"
  text: "Ves lo que hizo y decides qué se queda."
- name: "Un agente puede dibujar"
  text: "Claude Code y Codex usan las mismas funciones que tú, con las mismas reglas."
- name: "Exporta fuentes reales"
  text: "TTF y WOFF2, listas para instalar o usar en una web."
- name: "Guarda el historial"
  text: "Sabes quién hizo cada cambio, tú o el agente, y puedes deshacerlo."
diagrams:
- id: "forma-image"
  title: "De una imagen a una tipografía"
  text: "FORMA hace el trabajo repetitivo y se detiene para que revises. Ninguna letra se da por buena hasta que la apruebas."
- id: "forma-engine"
  title: "Una sola puerta de entrada"
  text: "La terminal y el agente usan las mismas funciones y pasan por las mismas reglas. No hay un camino alternativo para saltárselas."
architecture:
- name: "Las reglas están en el motor"
  text: "No dependen de que el agente sea cuidadoso. Si algo requiere tu aprobación, el motor no lo ejecuta sin ella."
- name: "Solo ve lo que le muestras"
  text: "El agente trabaja únicamente en las carpetas que autorizas."
verified:
- name: "Una tipografía completa"
  text: "El 21 de diciembre de 2026 hice Forma Neon a partir de tres imágenes de letras y signos. Tiene 119 caracteres, con Ñ, tildes y números. Tomó 29 minutos, sin contar las imágenes, y no hubo que redibujar ninguna letra."
- name: "Dos agentes, el mismo encargo"
  text: "Les pedí a Claude Code y a Codex que dibujaran las letras H, O, n y o desde cero. Los dos lo lograron sin errores."
- name: "Fuentes que funcionan"
  text: "Las tres pasaron las pruebas de OTS, HarfBuzz y fontspector, que revisan si una fuente está bien hecha."
limits:
- "Está en una etapa muy temprana y hay que compilarlo desde el código."
- "Todavía no tiene ventana ni lienzo publicado: hoy se usa desde la terminal o a través de un agente."
- "Las fuentes variables siguen en desarrollo."
---

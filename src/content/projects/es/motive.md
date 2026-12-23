---
lang: es
title: MOTIVE
order: 50
area: creation
status: experimental
group: project
category: "Producción en directo"
tagline: "Una app de Mac para grabar y hacer lives."
description: "OBS me pareció muy complicado de manejar, y no está hecho para que lo use un agente de IA. En MOTIVE armas tus escenas, ves el chat de TikTok y le puedes pedir a tu agente que cambie de escena."
stack: [Rust, GPUI, GPUI Kit, libobs, VideoToolbox]
cover: motive-studio
media: [motive-program, motive-layouts]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/motive" }
- { name: "Historial de verificación", url: "https://github.com/luisfarfan/motive/blob/main/docs/verification-history.md" }
facts:
- { label: Etapa, value: "Vista previa para desarrolladores" }
- { label: Licencia, value: "GPL-3.0 o posterior" }
- { label: Plataforma, value: "macOS · Apple silicon" }
- { label: Motor de video, value: "OBS Studio 33.0.1" }
origin:
- "OBS era muy complicado de manejar. Y yo trabajo todos los días con agentes de IA, así que quería un programa que ellos también pudieran usar."
- "También quería tener el chat de TikTok y YouTube en la misma app, y que cada uno pudiera crear sus propios diseños y compartirlos. Eso es lo que estoy armando con MOTIVE."
solution:
- "Tú y el agente manejan la misma transmisión. Le dices «pasa a la entrevista» y ves cómo cambia la escena en tu pantalla. Si tú mueves algo, él también lo ve."
- "Lo que no puede hacer es ver tu clave de transmisión ni ponerte en vivo por su cuenta. Eso siempre lo confirmas tú."
capabilities:
- "Armas las escenas arrastrando tu pantalla, una ventana, la cámara, textos o imágenes."
- "Te llegan los mensajes, likes y regalos de TikTok, y con ellos puedes lanzar una alerta."
- "Puedes crear tus rótulos, alertas y cuentas regresivas."
- "El micrófono y el sonido de cada app tienen su propio volumen."
- "Sirve para video horizontal y vertical, hasta 1080p y 60 cuadros por segundo."
- "Si cortas la transmisión, la grabación sigue."
- "Puede enviar el mismo video a varios destinos a la vez, y si uno se cae, los otros continúan."
- "Si se pierde una cámara o una ventana, puede pasar solo a una escena de respaldo que tú elegiste."
diagrams:
- id: motive-live
  title: "Qué pasa con el chat"
  text: "Lo que escribe la gente te llega a MOTIVE. Lo lees ahí, puede salir una alerta en pantalla y tu agente también lo ve."
- id: motive-engine
  title: "Cómo se controla"
  text: "Puedes usar la app, la terminal o tu agente. Los tres mueven lo mismo."
architecture:
- "Por dentro usa libobs, el mismo motor de OBS Studio, para capturar y mezclar. Yo hago la app y los controles."
- "La app está hecha en Rust, no es una página web metida en una ventana."
- "Si se desconecta el micrófono o la cámara, te avisa y espera a que decidas qué hacer."
verified:
- "El 20 de noviembre de 2026 grabé y transmití a la vez durante una hora, con un juego en ventana. Los dos archivos salieron completos."
- "Lo que me falta arreglar es que a veces la imagen de una ventana se congela cuando cambias a otra app. Por eso todavía no saco la beta."
limits:
- "Es experimental y tienes que compilarla tú. Para una transmisión importante todavía no la usaría."
- "El chat funciona con TikTok, pero no de forma oficial, y esa parte aún no es pública. Twitch ya está conectado, aunque no lo he probado en un canal real. YouTube falta."
- "Lo de transmitir a varios destinos lo probé en mi máquina. Todavía no lo he usado con plataformas reales."
- "Los diseños ya se pueden empaquetar, pero todavía no se instalan desde la app."
- "Solo funciona en Mac con Apple silicon."
---

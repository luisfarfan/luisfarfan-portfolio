---
lang: es
title: MOTIVE
order: 50
area: creation
status: experimental
group: project
category: "Producción en directo"
tagline: "Un estudio para transmitir en vivo, fácil de usar y pensado también para tu agente de IA."
description: "MOTIVE es una app de Mac para grabar y transmitir en vivo. Reúne las escenas, el audio, los gráficos y el chat en un solo estudio, y lo manejas tú o se lo pides a tu agente de IA."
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
- "Quería transmitir y OBS me resultaba muy complicado de manejar. Tampoco está pensado para que lo controle un agente de IA, que es como yo trabajo todos los días."
- "Así nació MOTIVE: un estudio que un agente pueda manejar igual que yo. Y quise que fuera más completo. Que el chat de TikTok, YouTube y otras plataformas llegue a la misma app, y que cualquiera pueda crear sus diseños y compartirlos."
problem:
- "Para transmitir necesitas un programa para el video, otro para juntar los chats y otro para las alertas. Tienes que aprender a configurar cada uno y lograr que funcionen juntos."
- "Y ya en vivo, hablas, cambias de escena, cuidas el audio y lees los comentarios a la vez. Un agente podría ayudarte, pero esos programas no están hechos para él."
solution:
- "MOTIVE junta todo en una sola app: armas tus escenas, ves lo que escribe el público y creas tus propias alertas y rótulos."
- "En MOTIVE, el agente y tú manejan la misma producción. Si le pides «pasa a la escena de la entrevista», ves el cambio en tu ventana al instante. Y lo que haces tú, él también lo ve."
- "El agente no puede leer tu clave de transmisión. Para salir en vivo hacia fuera, siempre tienes que confirmarlo tú en la app."
capabilities:
- name: "Arma escenas"
  text: "Combina una ventana, tu pantalla, la cámara, textos e imágenes. Arrastra y ordena todo sobre el lienzo."
- name: "Recibe el chat"
  text: "Los mensajes, seguidores, likes y regalos de TikTok llegan al estudio y pueden activar una alerta. Twitch y YouTube vienen después."
- name: "Crea tus diseños"
  text: "Haz tus propios rótulos, alertas y cuentas regresivas, y guárdalos en un paquete para compartirlos."
- name: "Mezcla el audio"
  text: "Micrófono y sonido de las apps por separado, cada uno con su volumen y su medidor."
- name: "Horizontal o vertical"
  text: "Cada formato tiene su propia composición, hasta 1080p y 60 cuadros por segundo."
- name: "Graba y transmite a la vez"
  text: "Si detienes la transmisión, la grabación sigue."
diagrams:
- id: "motive-live"
  title: "El público entra al estudio"
  text: "Lo que pasa en el chat llega a MOTIVE. Tú lo lees ahí mismo, puede activar una alerta en pantalla y tu agente también lo ve."
- id: "motive-engine"
  title: "Tres formas de controlarlo, un solo estudio"
  text: "La app, la terminal y el agente cambian la misma producción. No hay versiones distintas que puedan desincronizarse."
architecture:
- name: "El motor de OBS por dentro"
  text: "La captura y la mezcla usan libobs, el motor de OBS Studio, que lleva años en uso. Lo mío es la app y el control por encima."
- name: "Nativa de Mac"
  text: "La interfaz está hecha en Rust, sin una página web por dentro."
- name: "Si algo falla, te lo dice"
  text: "Cuando se desconecta un micrófono o una cámara, MOTIVE avisa y espera tu decisión. No reinicia nada por su cuenta."
verified:
- name: "Una hora sin cortes"
  text: "El 20 de noviembre de 2026 probé grabar y transmitir a la vez durante una hora, con un juego en ventana. Los dos archivos quedaron completos."
- name: "Lo que falta resolver"
  text: "A veces la imagen de una ventana capturada se congela cuando cambias a otra app. Por eso todavía no publico una beta."
limits:
- "Es experimental: hay que compilarla desde el código. No la recomiendo todavía para una transmisión importante."
- "El chat funciona con TikTok, de forma no oficial, y ese complemento aún no es público. La conexión con Twitch está hecha, pero no la he probado en un canal real. La de YouTube falta hacerla."
- "Los diseños ya se pueden empaquetar, pero todavía no se instalan desde la app."
- "Funciona solo en Mac con Apple silicon."
---

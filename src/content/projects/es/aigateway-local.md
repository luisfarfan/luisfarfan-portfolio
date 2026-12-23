---
lang: es
title: aigateway-local
order: 90
area: lab
status: experimental
group: lab
category: "IA local"
tagline: "Pone en fila las tareas de IA de tu computadora para que no la saturen."
description: "aigateway-local es un servicio para usar modelos de IA instalados en tu propia máquina. Tus programas le envían tareas de texto, audio, imagen o video, y él decide cuándo corre cada una."
stack: [Python, FastAPI, PostgreSQL, Redis]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aigateway-local" }
facts:
- { label: API, value: "Compatible con OpenAI" }
problem:
- "Si en tu computadora pides a la vez transcribir un audio, generar una imagen y responder una pregunta, los tres modelos pelean por la misma memoria de video. Todo se vuelve lento o se cae."
solution:
- "aigateway-local recibe todas las tareas y las pone en cola según su prioridad. Por ejemplo, puede permitir una sola imagen a la vez. Tu programa no se queda esperando: ve el avance en vivo y recoge el resultado cuando está listo."
- "Si cambias un modelo por otro, lo cambias aquí una vez. Tus programas no se enteran."
architecture:
- name: "Compatible con OpenAI"
  text: "Un programa hecho para la API de OpenAI puede apuntar a tu máquina con pocos cambios."
- name: "Los resultados se guardan"
  text: "Los archivos generados quedan disponibles para recogerlos más tarde."
limits:
- "Es un experimento que tienes que instalar y mantener tú."
- "El repositorio todavía no declara una licencia."
---

---
lang: es
title: aigateway-local
order: 90
area: lab
status: experimental
group: lab
category: "IA local"
tagline: "Hace esperar su turno a los modelos de IA que corren en tu computadora."
description: "Si le pides a tu computadora un audio, una imagen y un texto a la vez, se pone lentísima o se cae. Con aigateway-local cada cosa espera su turno."
stack: [Python, FastAPI, PostgreSQL, Redis]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aigateway-local" }
facts:
- { label: API, value: "Compatible con OpenAI" }
problem:
- "Cuando corres varios modelos de IA en tu propia máquina, todos quieren la misma memoria de video. Si transcribes un audio mientras generas una imagen, todo se pone lento o se cae."
solution:
- "Tus programas le mandan las tareas y aigateway-local las pone en cola según la prioridad. Le puedes decir, por ejemplo, que haga una sola imagen a la vez. Mientras tanto ves el avance y recoges el resultado cuando está."
- "Si cambias de modelo, lo cambias solo aquí."
architecture:
- "Es compatible con la API de OpenAI, así que un programa hecho para OpenAI puede usarlo con pocos cambios."
- "Los archivos que genera se quedan guardados para recogerlos después."
limits:
- "Es un experimento, y lo tienes que instalar y mantener tú."
- "El repositorio todavía no tiene licencia."
---

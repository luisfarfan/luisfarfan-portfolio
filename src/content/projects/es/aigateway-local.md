---
lang: es
title: aigateway-local
order: 90
area: lab
status: experimental
group: lab
category: "IA local"
tagline: "Una sola puerta para todos los modelos de IA que usan mis proyectos."
description: "Es como un OpenRouter propio, instalado en mi máquina. Mis programas le piden texto, imágenes, voz o transcripciones, y aigateway-local decide qué modelo responde y cuándo."
stack: [Python, FastAPI, PostgreSQL, Redis]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aigateway-local" }
facts:
- { label: API, value: "Compatible con OpenAI" }
problem:
- "Cada proyecto terminaba conectado por su cuenta a un modelo distinto. Si se acababa la cuota de uno, ese programa dejaba de funcionar, y no había dónde ver cuánto gastaba cada proyecto."
- "Con los modelos que corren en tu propia máquina pasa otra cosa: todos quieren la misma memoria de video. Si transcribes un audio mientras generas una imagen, todo se pone lento o se cae."
solution:
- "Los programas se conectan solo a aigateway-local. Pueden pedir un modelo exacto o decirle qué necesitan, algo rápido, barato o más inteligente, y él escoge. Si ese modelo se quedó sin cuota o no responde, prueba con el siguiente y te avisa que cambió."
- "Las tareas pesadas van a una cola con prioridades. Le puedes decir, por ejemplo, que haga una sola imagen a la vez. Mientras tanto ves el avance y recoges el resultado cuando está."
capabilities:
- "Anota cuánto gastó cada proyecto y con qué modelo."
- "Si no queda ninguna opción en la nube, puede seguir con un modelo de tu computadora."
- "Si un proveedor empieza a fallar, lo deja descansar un rato y después vuelve a probarlo."
- "También edita fotos, por ejemplo para poner un producto en otro ambiente."
architecture:
- "Es compatible con la API de OpenAI, así que un programa hecho para OpenAI puede usarlo con pocos cambios."
- "Para agregar otro motor de IA se escribe una sola pieza, y los programas que ya lo usan no se enteran."
- "Los archivos que genera se quedan guardados para recogerlos después."
limits:
- "Es un experimento, y lo tienes que instalar y mantener tú."
- "El repositorio todavía no tiene licencia."
---

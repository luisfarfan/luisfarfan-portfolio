---
lang: es
title: aigateway-local
order: 70
status: experimental
group: lab
category: "IA local"
description: "Un experimento para enviar tareas de texto, audio, imagen y video a modelos locales sin que todas intenten usar la GPU al mismo tiempo."
stack: [Python, FastAPI, Redis]
architecture:
- name: "Una API para varias modalidades"
  text: "FastAPI recibe tareas de texto, audio, imagen y video con un contrato común."
- name: "Cola y concurrencia"
  text: "Los trabajos tienen prioridades y cada modalidad puede limitar cuántos avanzan a la vez."
- name: "Progreso y resultados"
  text: "La API publica eventos de progreso y conserva el archivo generado para recuperarlo después."
links:
- name: GitHub
  url: https://github.com/luisfarfan/aigateway-local
layout: essay
---

## Una API con recursos finitos

En una máquina local, transcribir audio, generar una imagen y pedirle una respuesta a un modelo pueden competir por la misma memoria. En aigateway-local exploro cómo darles una entrada común y decidir cuándo corre cada trabajo. Los clientes envían una tarea y pueden seguir su progreso sin quedarse bloqueados hasta que termine el modelo.

La cola permite separar prioridades y limitar la concurrencia por modalidad. El motor que procesa cada tarea está detrás de una interfaz de proveedor. Eso deja la decisión de cambiar de modelo del lado del servicio en lugar de repetirla en cada cliente. El [repositorio público](https://github.com/luisfarfan/aigateway-local) documenta la arquitectura y el entorno de desarrollo. Es un experimento para ejecutar por cuenta propia.

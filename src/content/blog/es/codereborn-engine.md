---
lang: "es"
title: "Antes de preguntarle al modelo, lee el repositorio"
description: "Lo que CodeReborn puede descubrir con un escaneo local y qué preguntas todavía requieren revisar cómo funciona el sistema."
date: "2026-04-20"
tags: ["engineering", "ai", "architecture"]
archive: true
repositories: [{"name": "CodeReborn Engine", "url": "https://github.com/luisfarfan/codereborn-engine"}]
series: deep-dives
---

Si un repositorio tiene un `package.json` con React, puedo detectarlo sin pedirle a un modelo que lea todo el árbol. Encontrar esa dependencia y saber qué papel cumple son preguntas diferentes. CodeReborn Engine empezó con la primera.

## Separar detección e interpretación

```mermaid
flowchart TD
  accTitle: Inspección previa al análisis con un modelo
  accDescr: La revisión pasa por inspección local. La evidencia resultante limita las preguntas al modelo.
  A[Revisión] --> B[Escaneo local]
  B --> C[Evidencia]
  C --> D[Consulta al modelo]
```

El detector usa `@specfy/stack-analyser` para encontrar lenguajes y frameworks. El motor en Python normaliza el resultado, estima el ámbito del proyecto y guarda un informe en PostgreSQL. Ese informe sirve de punto de partida para revisar los archivos que dieron origen a la detección.

Por ejemplo, ver React y FastAPI en un monorepo ayuda a ubicar qué revisar primero. Todavía queda por comprobar si ese frontend llama a esa API o si son dos aplicaciones independientes. Para contestar eso miraría los puntos de entrada, las llamadas del cliente y las pruebas que ejercitan el contrato.

## Estado del trabajo

El [repositorio archivado](https://github.com/luisfarfan/codereborn-engine#-pipeline-status) dejó el detector implementado. El mapa de sistemas y el análisis de deuda quedaron como ideas de la siguiente etapa. La decisión que conservaría para otra herramienta es empezar por una pregunta barata y repetible. Cada hallazgo concreto le da a la revisión posterior un lugar por donde entrar.

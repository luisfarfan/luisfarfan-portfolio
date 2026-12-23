---
lang: "es"
title: "Antes de preguntarle al modelo, lee el repositorio"
description: "Hay cosas de un repositorio que un programa puede ver sin gastar en un modelo de IA. Eso probé en CodeReborn, y hasta acá llegué."
date: "2026-04-20"
tags: ["engineering", "ai", "architecture"]
archive: true
repositories: [{"name": "CodeReborn Engine", "url": "https://github.com/luisfarfan/codereborn-engine"}]
series: deep-dives
---

Si un repositorio tiene un `package.json` con React, no necesito que un modelo de IA lea todo para saberlo. Lo puede ver un programa. Con esa idea empecé CodeReborn Engine.

## Primero lo que se puede ver sin IA

```mermaid
flowchart TD
  accTitle: Inspección previa al análisis con un modelo
  accDescr: La revisión pasa por inspección local. La evidencia resultante limita las preguntas al modelo.
  A[Revisión] --> B[Escaneo local]
  B --> C[Evidencia]
  C --> D[Consulta al modelo]
```

Uso `@specfy/stack-analyser` para detectar los lenguajes y los frameworks. Después, un motor en Python ordena el resultado, calcula más o menos de qué tamaño es el proyecto y guarda un informe en PostgreSQL.

Eso no responde todo. Si en un monorepo aparecen React y FastAPI, sé por dónde empezar a mirar, pero no sé si ese frontend usa esa API o si son dos cosas separadas. Para eso hay que ver los puntos de entrada, las llamadas y las pruebas.

## En qué quedó

El [repositorio está archivado](https://github.com/luisfarfan/codereborn-engine#-pipeline-status). El detector quedó hecho. El mapa de sistemas y el análisis de deuda técnica se quedaron en ideas. Si hiciera otra herramienta parecida, empezaría igual: primero lo barato y repetible, y después el modelo.

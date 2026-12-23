---
lang: "es"
title: "Un video se puede renderizar más de una vez"
description: "Cambiar la plantilla de un video no debería obligarte a generar la voz de nuevo. Así separé las partes en Auto-reel."
date: "2026-04-26"
tags: ["architecture", "ai"]
archive: true
repositories: [{"name": "Auto-reel", "url": "https://github.com/luisfarfan/auto-reel"}]
series: deep-dives
---

Digamos que ya tienes el guion, la voz y los subtítulos de un video. Pruebas la plantilla y el texto tapa el código. Quieres cambiar la plantilla sin generar la voz otra vez. Por eso en Auto-reel, que es una extensión de [MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2), separé preparar el material de armar el video.

## <span id="qué-cruza-cada-frontera"></span>Quién hace qué

| Parte | Qué entrega |
| --- | --- |
| Panel en React | La configuración del video y cómo va avanzando. |
| FastAPI y los workers | El guion, la voz, las imágenes y los tiempos de los subtítulos. |
| Remotion | El MP4, armado con ese material y una plantilla. |

Primero se genera la voz, después se saca en qué momento va cada palabra y recién ahí se arma el video. Está en el [flujo publicado](https://github.com/luisfarfan/auto-reel#tech-video-pipeline). Si cambias la plantilla, puedes usar todo lo anterior. Si cambias la voz, cambian las pausas y hay que calcular los tiempos de nuevo.

## <span id="hasta-dónde-llega-la-evidencia"></span>Lo que faltaría

Separar las partes no alcanza para que repetir salga barato. También hay que saber qué archivos guardaste, de qué guion salieron y cuáles ya no sirven. Y cuánto demora depende de los modelos y de la máquina que uses.

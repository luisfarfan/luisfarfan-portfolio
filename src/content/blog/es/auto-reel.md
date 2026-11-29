---
lang: "es"
title: "Un video se puede renderizar más de una vez"
description: "La separación entre preparar voz, imágenes y subtítulos y componer el MP4 en Auto-reel, con un ejemplo de qué trabajo conviene repetir."
date: "2026-04-26"
tags: ["architecture", "ai"]
archive: true
repositories: [{"name": "Auto-reel", "url": "https://github.com/luisfarfan/auto-reel"}]
series: deep-dives
---

Imagina que ya tienes el guion, la narración y los subtítulos de un video. Pruebas la plantilla y el texto tapa el código. Lo que quieres volver a ejecutar es la composición. En Auto-reel, una extensión del proyecto [MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2), separé esa parte del trabajo que prepara el material.

## <span id="qué-cruza-cada-frontera"></span>Qué le llega al render

| Parte | Qué entrega |
| --- | --- |
| Panel en React | La configuración del trabajo y una vista de su progreso. |
| FastAPI y los workers | El guion, la voz, las imágenes y los tiempos de los subtítulos. |
| Remotion | El MP4 que resulta de componer ese material con una plantilla. |

El [flujo publicado](https://github.com/luisfarfan/auto-reel#tech-video-pipeline) genera la narración y luego obtiene marcas de tiempo por palabra antes del render. Esa separación aclara qué repetir. Un cambio de plantilla puede reutilizar los insumos. Un cambio de voz puede mover las pausas y obliga a recalcular los tiempos antes de renderizar.

## <span id="hasta-dónde-llega-la-evidencia"></span>Qué deja este experimento

Separar servicios apenas es el comienzo. Para que un reintento sea barato, necesitas saber qué archivos guardaste, de qué versión del guion salieron y cuáles quedaron fuera de fecha. El repositorio muestra el reparto del trabajo. El costo y el tiempo dependen de los modelos y del equipo donde lo ejecutes.

---
lang: "es"
title: "Qué necesito ver antes de aceptar código de un agente"
description: "Un agente te dice que terminó. Estas son las tres cosas que miro antes de aceptar su cambio."
date: "2026-11-28"
tags: [ai, engineering, developer-tools]
format: note
series: agentic-engineering
projects: [rein]
---

Un agente termina y te dice «listo», con un resumen muy seguro de todo lo que hizo. Con el resumen no me alcanza. Hay tres cosas que quiero ver antes, y [REIN](/projects/rein/) lo estoy haciendo para que sea más fácil verlas.

## ¿Qué cambió?

«Mejoré la concurrencia» no me dice nada. Prefiero un caso. Digamos que en un editor yo muevo una capa y, justo después, el agente manda un cambio que preparó sobre la versión anterior. ¿Se rechaza? ¿La capa se queda donde la puse? Eso sí lo puedo comprobar.

## ¿La prueba sirve para eso?

Me fijo si esa prueba habría fallado antes del cambio. Si pasaba igual, no demuestra nada. En el ejemplo de la capa, la prueba tiene que hacer los dos cambios en ese orden. Comprobar que el editor abre no sirve.

También pido el comando y el resultado, para poder correrlo yo.

## ¿Lo que se revisó es lo que hay ahora?

Pasa que alguien aprueba un cambio y después se edita uno de los archivos. Esa aprobación era para otro código. REIN guarda qué versión se revisó y avisa cuando ya no es la misma. Hay un [ejemplo](https://github.com/luisfarfan/rein-agentic-kit#how-review-stays-attached-to-the-work) que puedes correr en tu máquina.

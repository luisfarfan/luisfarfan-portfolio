---
lang: "es"
title: "Qué necesito ver antes de aceptar código de un agente"
description: "Una forma de revisar un cambio de IA usando la conducta que cambió, la prueba que lo demuestra y la revisión que queda vigente."
date: "2026-11-28"
tags: [ai, engineering, developer-tools]
format: note
series: agentic-engineering
projects: [rein]
---

Cuando un agente dice «listo», lo útil es poder abrir el diff y saber qué comportamiento cambió. Estoy construyendo [REIN](/projects/rein/) alrededor de ese momento. Si la entrega consiste en una lista de archivos y un resumen seguro de sí mismo, la parte más difícil de la revisión todavía está por hacerse.

## ¿Qué comportamiento cambió?

En un editor de escenas, la prueba puede empezar con una situación concreta. El operador cambia una capa, y un agente envía después una edición con la revisión anterior. ¿La edición se rechaza? ¿Queda la capa tal como la dejó el operador? Son preguntas con respuestas observables. «Mejoré la concurrencia» queda abierto a interpretación.

## ¿Qué prueba distingue el resultado?

Vale la pena comprobar si la prueba habría fallado antes del cambio. En el ejemplo de la capa, editar desde la interfaz y desde el agente en dos revisiones distintas reproduce el orden del problema. Un test de que el editor abre sirve para otra cosa. Para la entrega pediría el comando, el resultado y el escenario que cubre, de manera que un revisor pueda repetirlo.

## ¿Quién revisó los supuestos?

Si después de la aprobación cambia un archivo revisado, la decisión corresponde a una versión anterior del código. REIN registra el estado al que se refiere la revisión y permite advertir cuando dejó de aplicar. El [ejemplo público de la revisión que caduca](https://github.com/luisfarfan/rein-agentic-kit#how-review-stays-attached-to-the-work) se puede ejecutar con pruebas locales.

El listón que me interesa es sencillo: que una persona que recién llega al cambio pueda decir qué conducta observó, cómo volver a verla y qué queda por resolver.

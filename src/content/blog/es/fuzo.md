---
lang: "es"
title: "FuZo: el marcador también tiene historia"
description: "Un ejercicio de producto sobre qué pasa con la tabla y el historial cuando corriges el resultado de un partido amateur."
date: "2026-04-18"
tags: ["product", "architecture"]
archive: true
format: experiment
---

Una convocatoria puede quedar en un chat y el marcador aparecer en otro. Para hacer la tabla al final del mes, alguien tiene que reconstruir qué partidos se jugaron y cuáles resultados quedaron confirmados. Esa era una de las preguntas que exploraba FuZo.

## Qué conviene guardar

Imagina que se anuncia un domingo a las 4, se presentan dos equipos y alguien registra un 3–1. Son tres cosas distintas: la convocatoria, el partido jugado y el resultado que acabará contando en la tabla. Cada una cambia por razones diferentes. Cancelar la convocatoria y corregir un gol tampoco tienen el mismo efecto.

## Qué probar primero

Tomaría un caso de prueba pequeño. El resultado confirmado fue 3–1, pero el equipo señala que era 2–1. En la tabla deben reflejarse los goles correctos y el historial debe permitir explicar cuándo se hizo la corrección. La asistencia y las estadísticas pueden construirse a partir de los mismos partidos. Las ideas de gamificación de la exploración tenían más sentido después de resolver ese registro básico.

Esta nota conserva la pregunta de diseño de un prototipo. Es un ejemplo de cómo una corrección corriente puede revelar qué información vale la pena guardar desde el comienzo.

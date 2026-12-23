---
lang: "es"
title: "FuZo: el marcador también tiene historia"
description: "Se jugó la pichanga, quedó 3–1 y un equipo dice que fue 2–1. Un prototipo para pensar qué guardar cuando se corrige un resultado."
date: "2026-04-18"
tags: ["product", "architecture"]
archive: true
format: experiment
---

La pichanga se arma en un chat y el resultado se queda en otro. A fin de mes alguien quiere la tabla y tiene que buscar qué partidos se jugaron y cómo quedaron. FuZo fue un prototipo para pensar cómo resolver eso.

## Qué guardar

Digamos que el partido es el domingo a las 4, juegan dos equipos y alguien anota 3–1. Ahí hay tres cosas: la convocatoria, el partido y el resultado que va a la tabla. Conviene guardarlas por separado, porque cancelar una convocatoria no es lo mismo que corregir un gol.

## Qué probaría primero

El resultado quedó 3–1, pero un equipo reclama que fue 2–1. La tabla tiene que mostrar los goles corregidos, y también tiene que quedar anotado cuándo se cambió.

La asistencia y las estadísticas pueden salir de esos mismos partidos. También había ideas de gamificación, pero eso lo dejaría para después de tener bien los resultados.

---
lang: es
title: "Cuando un test falla y cuando ni siquiera arrancó"
description: "Prueba con el código público de REIN cómo se distinguen una aserción fallida, un problema de entorno y un proceso que agotó el tiempo."
date: "2026-11-28"
tags: [engineering, developer-tools, ai]
format: tutorial
series: agentic-engineering
projects: [rein]
repositories: [{name: "REIN en GitHub", url: "https://github.com/luisfarfan/rein-agentic-kit"}]
---

Una prueba que falla te da una pista sobre el código. Un ejecutable que falta te da una pista sobre el entorno. Para quien recibe una tarea de un agente, perder esa diferencia puede significar corregir una implementación que todavía no se pudo poner a prueba. En [REIN](/projects/rein/) separé esos resultados antes de resumirlos para la revisión.

## Ejecutar las comprobaciones del repositorio

El ejemplo usa una revisión fija del repositorio y las pruebas de su módulo de verificación. Basta Python con `unittest`.

```sh
git clone https://github.com/luisfarfan/rein-agentic-kit.git
cd rein-agentic-kit
git checkout 1406c03bab627ff7a5ba8e07dc64c144048189ae
python3 -m unittest tests.test_verify_commands -v
```

El [verificador de esa revisión](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/plugins/rein/lib/verify.py) reconoce 126 y 127 como estados en los que el comando no pudo invocarse. Si se agota el tiempo, conserva ese resultado por separado. En una prueba que sí arrancó, la salida importa tanto como el número.

## Leer las señales que deja el comando

```mermaid
flowchart LR
  accTitle: Señales recogidas al verificar un comando
  accDescr: El ejecutor informa si el comando arrancó, si terminó y qué evidencia de fallo dejó.
  A["Comando configurado"] --> B["Ejecutor"]
  B --> C["Código de salida"]
  B --> D["Primeras líneas de salida"]
  B --> E["Tiempo agotado"]
  C --> F["Resultado de verificación"]
  D --> F
  E --> F
```

Piensa en `npm run` con un nombre de script que no existe. El ejecutable de npm funciona y devuelve un error, pero tu prueba jamás se ejecutó. REIN busca mensajes conocidos del wrapper, como `missing script:`. Esa señal es útil para ese caso. Si la herramienta cambia el texto o usa otro código, la salida aún requiere interpretación.

## Qué acredita cada comando

`rein verify` sirve para comprobar si los comandos de un proyecto se pueden ejecutar. `rein gate` responde otra pregunta: si las comprobaciones del cambio pasaron, fallaron o quedaron sin verificar. El [README de la revisión](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/README.md) documenta los códigos 0, 1 y 126 para esos resultados.

Cuando una entrega dice «falló el test», el primer paso práctico es mirar qué comando corrió y qué salida dejó. Ese detalle te dice si debes abrir el código de la prueba, revisar el entorno o repetirla con un límite apropiado.

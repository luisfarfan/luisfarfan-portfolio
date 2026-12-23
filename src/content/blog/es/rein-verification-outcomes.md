---
lang: es
title: "Cuando un test falla y cuando ni siquiera arrancó"
description: "Un agente te dice que falló el test y resulta que nunca corrió. Cómo darte cuenta, con un ejemplo que puedes ejecutar."
date: "2026-11-28"
tags: [engineering, developer-tools, ai]
format: tutorial
series: agentic-engineering
projects: [rein]
repositories: [{name: "REIN en GitHub", url: "https://github.com/luisfarfan/rein-agentic-kit"}]
---

Un agente te dice «falló el test». Vas a revisar el código, buscas un rato y no encuentras nada raro. Resulta que el test nunca corrió, porque faltaba instalar algo. Para que eso no pase, en [REIN](/projects/rein/) separo las dos cosas: cuando la prueba falla y cuando ni siquiera arrancó.

## Pruébalo tú

Este ejemplo usa una versión fija del repositorio. Solo necesitas Python.

```sh
git clone https://github.com/luisfarfan/rein-agentic-kit.git
cd rein-agentic-kit
git checkout 1406c03bab627ff7a5ba8e07dc64c144048189ae
python3 -m unittest tests.test_verify_commands -v
```

Cuando un comando no se puede ejecutar, la terminal suele devolver 126 o 127. El [verificador](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/plugins/rein/lib/verify.py) de esa versión reconoce esos dos números y también anota aparte cuando se acabó el tiempo.

## El número solo no alcanza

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

Por ejemplo, corres `npm run` con un script que no existe. npm sí arrancó y devolvió un error, así que por el número parece que falló la prueba. Pero tu prueba nunca corrió. Por eso REIN también lee la salida y busca mensajes conocidos, como `missing script:`.

No es infalible. Si la herramienta cambia ese mensaje, toca leer la salida y ver qué pasó.

## Qué hace cada comando

Con `rein verify` ves si los comandos de tu proyecto se pueden ejecutar. Con `rein gate` ves si las pruebas de tu cambio pasaron (0), fallaron (1) o quedaron sin comprobar (126). Está explicado en el [README](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/README.md) de esa versión.

Así que, si alguien te dice que falló el test, pídele primero qué comando corrió y qué salió en la terminal. Con eso ya sabes si toca revisar el código o tu instalación.

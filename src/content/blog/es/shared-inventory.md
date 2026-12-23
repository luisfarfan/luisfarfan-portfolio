---
lang: "es"
title: "La última unidad del inventario"
description: "Queda un solo producto y dos personas lo quieren al mismo tiempo, una en la web y otra en el local. Cómo evitar venderlo dos veces."
date: "2026-11-28"
tags: ["commerce", "engineering", "architecture"]
featured: true
series: building-proxima
projects: [proxima]
---

Queda un teclado. En la tienda web alguien lo añade al carrito mientras otra persona lo lleva a caja. Ambos canales vieron el mismo número. Solo una venta puede quedarse con esa unidad. Esta es una de las conversaciones entre producto y base de datos que aparecen cuando construyes [PROXIMA](/projects/proxima/).

## Una lectura y una reserva son operaciones distintas

El catálogo responde «¿qué hay?». Confirmar el pedido responde «¿se lo puedo prometer a esta persona?». Puede pasar tiempo entre esas dos preguntas. Leer el saldo y luego descontar la unidad en una operación separada crea una ventana en la que ambos pedidos podrían actuar sobre la misma lectura.

Este SQL es un ejemplo reducido, con una sola fila por comercio y SKU. La condición y el descuento ocurren en la misma escritura.

```sql
UPDATE inventory
SET available = available - 1
WHERE store_id = :store_id
  AND sku = :sku
  AND available > 0
RETURNING available;
```

Si el comando devuelve una fila, la operación descontó una unidad. Si devuelve cero, el canal necesita mostrar que la disponibilidad cambió. El pedido y su reserva deben guardar un resultado coherente. Si se aborta el pedido y el descuento ya quedó guardado aparte, tendremos una unidad que nadie compró y que nadie puede comprar.

## El reintento debe recuperar la decisión

Supongamos que la venta web sí obtuvo la unidad, pero que la conexión se cortó antes de que el navegador recibiera la respuesta. Si el cliente vuelve a enviar el pedido, el sistema debe reconocer su identidad y devolver la decisión previa. Un identificador por comercio y origen del pedido permite distinguir ese reintento de otra compra real.

La última unidad es un ejemplo fácil de visualizar. Un pedido con varias líneas añade otro problema: dos operaciones pueden intentar reservar las mismas variantes en orden opuesto. En PROXIMA hay pruebas que comprueban el orden al recorrer las reservas por depósito y variante, y que la visibilidad del catálogo se evalúa una vez para el lote. El ejercicio SQL ilustra el caso de una unidad.

## Tres pruebas para una sola unidad

| Escenario | Qué debería pasar |
| --- | --- |
| La caja y la web confirman dos pedidos distintos al mismo tiempo | Una sola operación se queda con la unidad. El otro canal recibe un resultado claro. |
| La web pierde la respuesta y reenvía el mismo pedido | El reintento recupera la decisión anterior y el saldo queda igual. |
| Un fallo aborta la transacción | La unidad sigue disponible y el pedido no queda confirmado. |

Cuando pruebes el ejemplo de abajo, empieza por la web, repite el mismo pedido y luego prueba con la caja. Los tres clics llegan desde dos canales y representan dos compras distintas. Esa diferencia es la que el sistema tiene que recordar.

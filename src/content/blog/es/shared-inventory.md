---
lang: "es"
title: "La última unidad del inventario"
description: "Queda un solo producto y dos personas lo quieren a la vez, una en la web y otra en el local. Así evito venderlo dos veces."
date: "2026-11-28"
tags: ["commerce", "engineering", "architecture"]
featured: true
series: building-proxima
projects: [proxima]
---

Queda un teclado. Alguien lo pone en su carrito en la web y, en ese mismo momento, otra persona lo lleva a la caja del local. Los dos vieron que quedaba uno, pero solo uno se lo puede llevar. Haciendo [PROXIMA](/projects/proxima/) me tocó resolver esto.

## Mirar el stock no es reservarlo

Lo primero que uno haría es leer cuánto queda y, si hay, restar uno. El problema es que entre leer y restar pasa un tiempo, aunque sea muy corto. Si dos pedidos leen «queda 1» a la vez, los dos creen que pueden vender.

La solución es hacer las dos cosas en la misma operación. Este SQL es un ejemplo simple, con una sola fila por comercio y producto:

```sql
UPDATE inventory
SET available = available - 1
WHERE store_id = :store_id
  AND sku = :sku
  AND available > 0
RETURNING available;
```

Si te devuelve una fila, la unidad es tuya. Si no devuelve nada, alguien llegó antes y tienes que avisarle al cliente que ya no hay.

El pedido y la reserva se tienen que guardar juntos. Si el pedido se cae pero el descuento ya quedó guardado, te queda una unidad que nadie compró y que nadie más puede comprar.

## ¿Y si se corta la conexión?

Digamos que la compra en la web sí salió, pero se fue el internet antes de que llegara la respuesta. El cliente no sabe qué pasó y vuelve a darle clic. Si el sistema lo toma como un pedido nuevo, le vendes dos veces.

Por eso cada pedido lleva un identificador. Si llega otra vez el mismo, el sistema lo reconoce y devuelve la respuesta de antes.

Con pedidos de varios productos aparece otro lío: dos pedidos pueden reservar los mismos productos en distinto orden y quedarse esperando el uno al otro. En PROXIMA las reservas siguen siempre el mismo orden, por almacén y por variante, y hay pruebas que lo revisan.

## Qué probaría

| Qué pasa | Qué debería salir |
| --- | --- |
| La caja y la web confirman a la vez dos pedidos distintos | Uno se lleva la unidad y al otro se le avisa que ya no hay. |
| La web no recibe la respuesta y manda otra vez el mismo pedido | Recibe la misma respuesta de antes y el stock no cambia. |
| Algo falla a la mitad | La unidad sigue disponible y el pedido no queda confirmado. |

Abajo lo puedes probar. Compra primero en la web, repite ese mismo pedido y después intenta con la caja.

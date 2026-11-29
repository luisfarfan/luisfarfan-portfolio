---
lang: es
title: PROXIMA
order: 0
status: launch
group: project
featured: true
category: "Software para comercios"
description: "La plataforma que estoy construyendo para que los negocios peruanos vendan por WhatsApp, en su tienda web y en el local, con la operación en un solo lugar."
stack:
- FastAPI
- PostgreSQL
- Astro
- TypeScript
architecture:
- name: "Un comercio, sus canales"
  text: "La tienda web, WhatsApp, la caja y el panel comparten catálogo, clientes, pedidos e inventario."
- name: "Una plataforma para muchos comercios"
  text: "FastAPI y PostgreSQL sostienen el backend multi-tenant. Cada comercio trabaja con sus datos y permisos dentro de una plataforma compartida."
- name: "Aplicaciones para distintos contextos"
  text: "El escaparate usa Astro, la caja de escritorio se apoya en Tauri y la aplicación móvil se desarrolla con Flutter. La infraestructura compartida corre en AWS."
- name: "Comprobantes e IA"
  text: "La facturación electrónica parte de la venta. El catálogo asistido por IA y las consultas por WhatsApp se apoyan en los datos del comercio."
media: []
links:
- name: proxima.pe
  url: https://proxima.pe/
cover: proxima
layout: feature
---

## <span id="un-inventario-que-cruza-canales"></span>El trabajo que hay detrás de una venta

Fundé PROXIMA para construir una plataforma comercial para pequeños y medianos negocios en Perú. Piensa en una tienda que ya toma pedidos por WhatsApp, cobra en un local y lleva parte del catálogo en Excel. Abrir una web añade un canal. El problema de fondo sigue siendo el mismo: mantener al día lo que se vende, lo que queda y lo que se le entrega al cliente.

En PROXIMA, el catálogo puede empezar con esa lista de Excel y terminar en una tienda con carrito y pago en línea. El dueño puede atender pedidos, ver el historial de un cliente y consultar ventas o stock bajo desde WhatsApp. La caja está pensada para el ritmo de un local y cuenta con flujos que pueden seguir sin conexión. Cuando corresponde emitir una boleta o una factura electrónica, el comprobante se prepara desde el pedido. La operación peruana, con soles y SUNAT, es parte del producto desde el principio.

## Dónde entra la IA

Uso IA para reducir trabajo repetitivo. Una lista de nombres de productos es un buen punto de partida para sugerir fichas que el comercio pueda revisar antes de publicar. Las cifras de ventas y stock salen de los registros del negocio. Las operaciones de escritura por WhatsApp incluyen una confirmación. Esa frontera importa porque ayudar a completar una descripción y cambiar el inventario tienen consecuencias distintas.

## <span id="decisión-de-producto"></span>Lo que comparten las aplicaciones

La web, la caja y el móvil tienen formas de uso distintas. El backend compartido reúne las reglas de catálogo, inventario y pedidos, con separación por comercio. La caja puede seguir atendiendo durante un corte de Internet, así que la sincronización forma parte del problema de producto. En [La última unidad del inventario](/writing/shared-inventory/) explico una parte concreta: dos pedidos compiten por el mismo producto y el sistema tiene que decidir cuál puede confirmarse.

## <span id="qué-estoy-preparando"></span>Dónde está hoy

El registro está abierto y el [sitio de PROXIMA](https://proxima.pe/precios/) detalla qué incluye cada plan y qué se agrega por módulo. La aplicación móvil es una línea separada de desarrollo. [214store](https://214store.proxima.pe/) es una tienda de demostración donde puedes recorrer un catálogo realista y ver el escaparate en funcionamiento.
